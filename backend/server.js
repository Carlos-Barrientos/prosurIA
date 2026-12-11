
/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */
import 'dotenv/config';
import express from 'express';
import { GoogleAuth } from 'google-auth-library';
import fetch from 'node-fetch';
import rateLimit from 'express-rate-limit';
import { WebSocketServer, WebSocket } from 'ws';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({limit: process?.env?.API_PAYLOAD_MAX_SIZE || "7mb"}));
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process?.env?.PORT || process?.env?.API_BACKEND_PORT || 5000;
const API_BACKEND_HOST = process?.env?.API_BACKEND_HOST || "0.0.0.0";

const GOOGLE_CLOUD_LOCATION = process?.env?.GOOGLE_CLOUD_LOCATION;
const GOOGLE_CLOUD_PROJECT = process?.env?.GOOGLE_CLOUD_PROJECT;
if (!GOOGLE_CLOUD_PROJECT || !GOOGLE_CLOUD_LOCATION) {
  console.error("Error: Environment variables GOOGLE_CLOUD_PROJECT and GOOGLE_CLOUD_LOCATION must be set.");
  process.exit(1);
}
const PROXY_HEADER = process?.env?.PROXY_HEADER;
if (!PROXY_HEADER) {
  console.error("Error: Environment variables PROXY_HEADER must be set.");
  process.exit(1);
}

app.set('trust proxy', 1 /* number of proxies between user and server */);

// IMPORTANT: Vertex AI Studio Rate Limiting
// This rate limiting configuration protects your backend APIs from abuse.
// Removing it exposes your service to DoS attacks and unexpected costs.
const proxyLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // Set ratelimit window at 15min (in ms)
    max: 100, // Limit each IP to 100 requests per window 
    standardHeaders: true, // Return rate limit info in the "RateLimit-*" headers
    legacyHeaders: false, // no "X-RateLimit-*" headers
    message: {
      error: 'Too many requests',
      message: 'You have exceed the request limit, please try again later.'
    },
});
// Apply the rate limiter to the /api-proxy route before the main proxy logic
app.use('/api-proxy', proxyLimiter);

const API_CLIENT_MAP = [
 {
    name: "VertexGenAi:generateContent",
    patternForProxy: "https://aiplatform.googleapis.com/{{version}}/publishers/google/models/{{model}}:generateContent",
    getApiEndpoint: (context, params) => {
      return `https://aiplatform.clients6.google.com/${params['version']}/projects/${context.projectId}/locations/${context.region}/publishers/google/models/${params['model']}:generateContent`;
    },
    isStreaming: false,
    transformFn: null,
  },
 {
    name: "VertexGenAi:predict",
    patternForProxy: "https://aiplatform.googleapis.com/{{version}}/publishers/google/models/{{model}}:predict",
    getApiEndpoint: (context, params) => {
      return `https://aiplatform.clients6.google.com/${params['version']}/projects/${context.projectId}/locations/${context.region}/publishers/google/models/${params['model']}:predict`;
    },
    isStreaming: false,
    transformFn: null,
  },
 {
    name: "VertexGenAi:streamGenerateContent",
    patternForProxy: "https://aiplatform.googleapis.com/{{version}}/publishers/google/models/{{model}}:streamGenerateContent",
    getApiEndpoint: (context, params) => {
      return `https://aiplatform.clients6.google.com/${params['version']}/projects/${context.projectId}/locations/${context.region}/publishers/google/models/${params['model']}:streamGenerateContent`;
    },
    isStreaming: true,
    transformFn: (response) => {
        let normalizedResponse = response.trim();
        while (normalizedResponse.startsWith(',') || normalizedResponse.startsWith('[')) {
          normalizedResponse = normalizedResponse.substring(1).trim();
        }
        while (normalizedResponse.endsWith(',') || normalizedResponse.endsWith(']')) {
          normalizedResponse = normalizedResponse.substring(0, normalizedResponse.length - 1).trim();
        }

        if (!normalizedResponse.length) {
          return {result: null, inProgress: false};
        }

        if (!normalizedResponse.endsWith('}')) {
          return {result: normalizedResponse, inProgress: true};
        }

        try {
          const parsedResponse = JSON.parse(`${normalizedResponse}`);
          const transformedResponse = `data: ${JSON.stringify(parsedResponse)}\n\n`;
          return {result: transformedResponse, inProgress: false};
        } catch (error) {
          throw new Error(`Failed to parse response: ${error}.`);
        }
    },
  },
].map((client) => ({ ...client, patternInfo: parsePattern(client.patternForProxy) }));

// IMPORTANT: Vertex AI Studio SSRF Protection
// The set below is the exhaustive allow-list of upstream hostnames this
// proxy may forward authenticated requests to. It is sourced at code
// generation time from the RestApiClient.getAllowedUpstreamHosts() of every
// client embedded in API_CLIENT_MAP. Removing, weakening, or widening this
// check (for example, by adding wildcards or computing entries from request
// data) re-introduces the SSRF vulnerability that allows the deployed
// service account's OAuth access token to be exfiltrated to an
// attacker-controlled host.
const ALLOWED_UPSTREAM_HOSTS = new Set([
  "aiplatform.clients6.google.com",
]);

// Uses Google Application Default Credentials (ADC).
// Users need to run "gcloud auth application-default login" in order to use the proxy.
const auth = new GoogleAuth({
  scopes: ['https://www.googleapis.com/auth/cloud-platform'],
});

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parsePattern(pattern) {
  const paramRegex = /\{\{(.*?)\}\}/g;
  const params = [];
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = paramRegex.exec(pattern)) !== null) {
    params.push(match[1]);
    const literalPart = pattern.substring(lastIndex, match.index);
    parts.push(escapeRegex(literalPart));
    parts.push(`(?<${match[1]}>[^/]+)`);
    lastIndex = paramRegex.lastIndex;
  }
  parts.push(escapeRegex(pattern.substring(lastIndex)));
  const regexString = parts.join('');

  return {regex: new RegExp(`^${regexString}$`), params};
}

function extractParams(patternInfo, url) {
  const match = url.match(patternInfo.regex);
  if (!match) return null;
  const params = {};
  patternInfo.params.forEach((paramName, index) => {
    params[paramName] = match[index + 1];
  });
  return params;
}

async function getAccessToken(res) {
  try {
    const authClient = await auth.getClient();
    const token = await authClient.getAccessToken();
    return token.token;
  } catch (error) {
    console.error('[Node Proxy] Authentication error:', error);
    if (!res) return null;
    if (error.code === 'ERR_GCLOUD_NOT_LOGGED_IN' || (error.message && error.message.includes('Could not load the default credentials'))) {
      res.status(401).json({
        error: 'Authentication Required',
        message: 'Google Cloud Application Default Credentials not found or invalid. Please run "gcloud auth application-default login" and try again.',
      });
    } else {
      res.status(500).json({ error: `Authentication failed: ${error.message}` });
    }
    return null;
  }
}

function getRequestHeaders(accessToken) {
  return {
    'Authorization': `Bearer ${accessToken}`,
    'X-Goog-User-Project': GOOGLE_CLOUD_PROJECT,
    'Content-Type': 'application/json',
  };
}

// --- Proxy Endpoint ---
app.post('/api-proxy', async (req, res) => {

  // Check for the custom header added by the shim
  if (req.headers['x-app-proxy'] !== PROXY_HEADER) {
    return res.status(403).send('Forbidden: Request must originate from the Vertex App shim.');
  }

  const { originalUrl, method, headers, body } = req.body;
  if (!originalUrl) {
    return res.status(400).send('Bad Request: originalUrl is required.');
  }

  // 1. Find the matching API client
  const apiClient = API_CLIENT_MAP.find(p => {
    // We store extractedParams on req for use later if needed, though getVertexUrl takes it as arg.
    req.extractedParams = extractParams(p.patternInfo, originalUrl);
    return req.extractedParams !== null;
  });

  if (!apiClient) {
    console.error(`[Node Proxy] No API client handler found for URL: ${originalUrl}`);
    return res.status(404).json({ error: `No proxy handler found for URL: ${originalUrl}` });
  }

  const extractedParams = req.extractedParams;
  console.log(`[Node Proxy] Matched API client: ${apiClient.name}`);
  try {
    // 2. Get authenticated access token
    const accessToken = await getAccessToken(res);
    if (!accessToken) return;

    // 3. Construct the full API URL using env-set GOOGLE_CLOUD_PROJECT/LOCATION and extracted params
    const context = {projectId: GOOGLE_CLOUD_PROJECT, region: GOOGLE_CLOUD_LOCATION};
    const apiUrl = apiClient.getApiEndpoint(context, extractedParams);

    // IMPORTANT: Vertex AI Studio SSRF Protection
    // Parse the constructed apiUrl with the standard URL parser (not a
    // regex) and require the resulting hostname to be in the hardcoded
    // ALLOWED_UPSTREAM_HOSTS set. This neutralizes attacks that smuggle a
    // URL-grammar delimiter (e.g. '#') into a pattern parameter to redirect
    // the authenticated upstream request to an attacker-controlled host.
    let parsedApiUrl;
    try {
      parsedApiUrl = new URL(apiUrl);
    } catch (e) {
      console.error(`[Node Proxy] Invalid API URL: ${apiUrl}`);
      return res.status(400).json({ error: 'Invalid API URL.' });
    }
    if (!ALLOWED_UPSTREAM_HOSTS.has(parsedApiUrl.hostname.toLowerCase())) {
      console.error(`[Node Proxy] Upstream host not allowed: ${parsedApiUrl.hostname}`);
      return res.status(400).json({ error: 'Upstream host not allowed.' });
    }
    console.log(`[Node Proxy] Forwarding to Vertex API: ${apiUrl}`);

    // 4. Prepare headers for the API call
    const apiHeaders = getRequestHeaders(accessToken);

    const apiFetchOptions = {
      method: method || 'POST',
      headers: {...apiHeaders, ...headers},
      body: body ? body : undefined,
    };

    // 5. Make the call to the API
    const apiResponse = await fetch(apiUrl, apiFetchOptions);

    // 6. Respond to the client based on stream type
    if (apiClient.isStreaming) {
      console.log(`[Node Proxy] Sending STREAMING response for ${apiClient.name}`);
      // Set headers for a streaming JSON response
      res.writeHead(apiResponse.status, {
        'Content-Type': 'text/event-stream',
        'Transfer-Encoding': 'chunked',
        'Connection': 'keep-alive',
      });
      // Immediately send headers
      res.flushHeaders();

      if (!apiResponse.body) {
        console.error('[Node Proxy] Streaming response has no body.');
        return res.end(JSON.stringify({ error: 'Streaming response body is null' }));
      }

      const decoder = new TextDecoder();
      let deltaChunk = '';
      apiResponse.body.on('data', (encodedChunk) => {
        if (res.writableEnded) return; // Prevent writing after res.end()

        try {
          if (!apiClient.transformFn) {
            res.write(encodedChunk);
          } else {
            const decodedChunk = decoder.decode(encodedChunk, { stream: true });
            deltaChunk = deltaChunk + decodedChunk;

            const {result, inProgress} = apiClient.transformFn(deltaChunk);
            if (result && !inProgress) {
              deltaChunk = '';
              res.write(new TextEncoder().encode(result));
            }
          }
        } catch (error) {
          console.error(`[Node Proxy] Error processing streaming response for ${apiClient.name}`);
          console.error(error);
        }
      });

      apiResponse.body.on('end', () => {
        deltaChunk = '';
        console.log(`[Node Proxy] Vertex stream finished and all data processed for ${apiClient.name}`);
        res.end();
      });

      apiResponse.body.on('error', (streamError) => {
        console.error('[Node Proxy] Error from Vertex stream:', streamError);
        if (!res.writableEnded) {
          res.end(JSON.stringify({ proxyError: 'Stream error from Vertex AI', details: streamError.message }));
        }
      });

      res.on('error', (resError) => {
        console.error('[Node Proxy] Error writing to client response:', resError);
        // The source stream might need to be destroyed if an error occurs here.
        if (apiResponse.body && typeof apiResponse.body.destroy === 'function') {
             apiResponse.body.destroy(resError);
        }
      });
    } else {
      // Non-streaming response handling
      console.log(`[Node Proxy] Sending JSON response for ${apiClient.name}`);
      const data = await apiResponse.json();
      res.status(apiResponse.status).json(data);
    }
  } catch (error) {
    console.error(`[Node Proxy] Error proxying request for ${apiClient.name}`);
    console.error(error)
    res.status(500).json({ error: error });
  }
});

const ADMIN_ACCESS_CODE = process?.env?.ADMIN_ACCESS_CODE || "ProsurAdmin2026";

function parseCSV(text) {
  const result = [];
  let row = [];
  let currentVal = '';
  let inQuotes = false;
  
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];
    
    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          currentVal += '"';
          i++; // skip next quote
        } else {
          inQuotes = false;
        }
      } else {
        currentVal += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        row.push(currentVal);
        currentVal = '';
      } else if (char === '\r') {
        // ignore
      } else if (char === '\n') {
        row.push(currentVal);
        result.push(row);
        row = [];
        currentVal = '';
      } else {
        currentVal += char;
      }
    }
  }
  
  if (row.length > 0 || currentVal) {
    row.push(currentVal);
    result.push(row);
  }
  
  return result;
}

function serializeCSV(rows) {
  return rows.map(row => {
    return row.map(val => {
      const stringVal = String(val);
      if (stringVal.includes('"') || stringVal.includes(',') || stringVal.includes('\n') || stringVal.includes('\r')) {
        return `"${stringVal.replace(/"/g, '""')}"`;
      }
      return stringVal;
    }).join(',');
  }).join('\n');
}

// --- Google Sheet Proxy Endpoint ---
app.get('/sheet-proxy', async (req, res) => {
  try {
    const csvUrl = "https://docs.google.com/spreadsheets/d/1EtwmDT0nwUhMTXTPTQsHRdWWi-ehLgib3dBwpXUp0Nc/export?format=csv&gid=362040753";
    console.log(`[Node Proxy] Fetching Google Sheet CSV from: ${csvUrl}`);
    const response = await fetch(csvUrl);
    if (!response.ok) throw new Error("HTTP error " + response.status);
    const csvText = await response.text();
    
    // Public access mode enabled: all users have full access to view project scopes
    const clientToken = req.query.token || req.headers['x-admin-token'];
    const isAdmin = true;
    
    let responseText = csvText;
    
    if (!isAdmin) {
      console.log("[Node Proxy] Non-admin access, censoring sensitive columns...");
      const parsedRows = parseCSV(csvText);
      const headerIndex = parsedRows.findIndex(row => row[0] && row[0].toLowerCase().includes("nombre del equipo"));
      
      if (headerIndex !== -1) {
        for (let i = headerIndex + 1; i < parsedRows.length; i++) {
          const row = parsedRows[i];
          if (!row[0] || !row[0].trim()) continue;
          
          // Censor sensitive fields only if they have content
          if (row.length > 1 && row[1] && row[1].trim()) row[1] = '[Protegido]';
          if (row.length > 4 && row[4] && row[4].trim()) row[4] = '[Protegido]';
          if (row.length > 5 && row[5] && row[5].trim()) row[5] = '[Protegido por confidencialidad]';
          if (row.length > 7 && row[7] && row[7].trim()) row[7] = '[Protegido por confidencialidad]';
          if (row.length > 8 && row[8] && row[8].trim()) row[8] = '[Protegido por confidencialidad]';
          if (row.length > 9 && row[9] && row[9].trim()) row[9] = '[Protegido por confidencialidad]';
        }
      }
      responseText = serializeCSV(parsedRows);
    } else {
      console.log("[Node Proxy] Admin access granted, returning full CSV dataset");
    }
    
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Expose-Headers', 'X-Is-Admin');
    res.setHeader('X-Is-Admin', isAdmin ? 'true' : 'false');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.send(responseText);
  } catch (error) {
    console.error("[Node Proxy] Error proxying Google Sheet:", error);
    res.status(500).json({ error: error.message });
  }
});


// ==========================================
// BLOG DE TENDENCIAS DE IA Y RED SOCIAL INTERNA
// ==========================================

const trendsFilePath = path.join(__dirname, 'data', 'trends.json');
const postsFilePath = path.join(__dirname, 'data', 'posts.json');
const chatHistoryFilePath = path.join(__dirname, 'data', 'chat_history.json');

const FALLBACK_TRENDS = [
  {
    id: 1,
    title: "Gemini 3.6 y la Nueva Era de Notebooks Interactivos de IA",
    category: "Modelos de Lenguaje & Analytics",
    summary: "Google presenta Gemini 3.6 integrado nativamente en Jupyter y Colab Notebooks, ofreciendo ejecución de código asistida, magics SQL/Python de BigQuery y generación de gráficos en tiempo real.",
    content: "Gemini 3.6 transforma la experiencia de análisis de datos y desarrollo de notebooks corporativos. Con la integración de comandos magics de nivel superior (como %bqsql y %ai), los analistas de datos y desarrolladores pueden consultar millones de registros de BigQuery mediante lenguaje natural y recibir gráficos interactivos listos para producción sin redactar código repetitivo.\n\nLa versión 3.6 introduce autorreparación automática de errores de sintaxis en celdas de Jupyter, análisis predictivo contextualizado al esquema de las tablas y redacción automática de resúmenes ejecutivos en Markdown. Esta evolución convierte a los cuadernos digitales en asistentes analíticos completos.",
    keyPoints: [
      "Integración nativa de Gemini 3.6 en Jupyter y Google Colab con soporte para comandos magics %bqsql.",
      "Autorreparación de código y sugerencias analíticas adaptadas al esquema de datos en tiempo real.",
      "Generación instantánea de dashboards y reportes ejecutivos directamente dentro del notebook."
    ],
    impact: "Aumento de más del 70% en la velocidad de exploración de datos y toma de decisiones analíticas para equipos de inteligencia de negocios.",
    author: "Comité de Innovación Prosur",
    readTime: "4 min de lectura",
    date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  },
  {
    id: 2,
    title: "GPT Sol, Terra y Luna: La Nueva Tríada Especializada de OpenAI",
    category: "Modelos de Lenguaje",
    summary: "OpenAI diversifica su ecosistema presentando GPT Sol (razonamiento lógico profundo), GPT Terra (visión de entorno y análisis de documentos) y GPT Luna (eficiencia extrema y respuesta ultrarrápida).",
    content: "OpenAI revoluciona su arquitectura de modelos presentando tres variantes especializadas diseñadas para cubrir distintos requerimientos empresariales. **GPT Sol** está optimizado para razonamiento matemático complejo, programación avanzada y arquitectura de sistemas de gran escala.\n\nPor su parte, **GPT Terra** se enfoca en visión por computadora, interpretación de diagramas técnicos, mapas y documentos escaneados. Finalmente, **GPT Luna** es un modelo ultra liviano diseñado para agentes de voz en tiempo real con latencia inferior a 100 ms, facilitando la atención al cliente automatizada e interactiva.",
    keyPoints: [
      "GPT Sol: potencia de cómputo y razonamiento avanzado para lógica compleja y desarrollo de código.",
      "GPT Terra: especialización multimodal para lectura de planos, visión geoespacial y documentos.",
      "GPT Luna: modelo ultrarrápido y liviano para experiencias conversacionales de voz en tiempo real."
    ],
    impact: "Permite seleccionar el modelo de IA idóneo según la prioridad de costo, latencia o complejidad técnica del proceso corporativo.",
    author: "División de TI Prosur",
    readTime: "5 min de lectura",
    date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  },
  {
    id: 3,
    title: "Fable 5: Motor de Simulación Narrativa y Agentes Autónomos",
    category: "Diseño y Creatividad",
    summary: "Se lanza Fable 5, la plataforma de IA capaz de simular universos narrativos, personajes virtuales interactivos con memoria a largo plazo y generación multimedia en tiempo real.",
    content: "Fable 5 establece un nuevo estándar en la simulación narrativa e interacción humana con IA. A diferencia de los generadores de contenido tradicionales, Fable 5 crea agentes virtuales con personalidades consistentes, memoria afectiva a largo plazo y capacidad de responder adaptativamente.\n\nEmpresas de capacitación y comunicación interna están utilizando Fable 5 para simulaciones inmersivas de atención al cliente, entrenando colaboradores frente a avatares virtuales que reaccionan con diferentes niveles de exigencia y empatía según el desenvolvimiento de la sesión.",
    keyPoints: [
      "Simulación de personajes interactivos con memoria persistente y coherencia de comportamiento.",
      "Generación simultánea de diálogos, expresiones de voz y secuencias de video responsivas.",
      "Aplicación directa en entornos de capacitación inmersiva de personal y desarrollo creativo."
    ],
    impact: "Transformación de los entrenamientos de servicio y ventas mediante simulaciones virtuales interactivas de alta fidelidad.",
    author: "Área de Capacitación y Talento Prosur",
    readTime: "4 min de lectura",
    date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  },
  {
    id: 4,
    title: "Agentes Autónomos en Procesos de Manufactura y Logística",
    category: "Agentes de Software",
    summary: "Los agentes basados en LLMs están automatizando flujos de trabajo complejos de compras y control de calidad corporativos, integrándose con ERPs locales.",
    content: "La adopción de agentes autónomos inteligentes está marcando el inicio de una nueva era industrial. A diferencia de las automatizaciones rígidas del pasado, estos agentes interpretan correos de clientes, verifican stock en tiempo real y toman decisiones adaptativas sobre compras de repuestos.\n\nEn operaciones logísticas complejas, los agentes coordinan dinámicamente con transportistas ante demoras climáticas, negociando alternativas basadas en costo e historial de entregas. Su capacidad de interactuar mediante APIs con ERPs existentes reduce procesos administrativos que tomaban días a solo minutos, eliminando el error humano de transcripción.",
    keyPoints: [
      "Interoperabilidad fluida con ERPs y bases de datos heredadas mediante APIs.",
      "Toma de decisiones lógicas basadas en variables dinámicas de precio y stock.",
      "Reducción demostrada de un 35% en tiempos de gestión operativa inicial."
    ],
    impact: "Se prevé que el 65% de las grandes manufactureras desplieguen agentes autónomos integrados en compras y planeamiento de insumos para el cierre de 2027.",
    author: "Comité de Innovación Prosur",
    readTime: "5 min de lectura",
    date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  },
  {
    id: 5,
    title: "Modelos Locales Eficientes (Edge AI) para Privacidad Absoluta",
    category: "IA en Negocios",
    summary: "Los nuevos Small Language Models (SLMs) ejecutables localmente abren la puerta a la adopción de IA corporativa sin exponer propiedad intelectual.",
    content: "La seguridad de los datos es el reto principal al incorporar IA en procesos clave. Los modelos de lenguaje pequeños (SLMs) ofrecen una solución a esta problemática, pues pueden ejecutarse en servidores locales corporativos o incluso computadoras de escritorio modernas con NPUs integradas.\n\nEste esquema evita el envío de información confidencial de clientes o finanzas a servidores en la nube de terceros. Su precisión en tareas enfocadas, como auditoría de contratos, análisis de nóminas y resúmenes de minutas internas, ya rivaliza con modelos comerciales gigantescos a una fracción del costo operativo.",
    keyPoints: [
      "Cumplimiento garantizado al procesar información confidencial in-house.",
      "Costos de infraestructura fijos y predecibles, eliminando tarifas por token.",
      "Optimización específica del modelo para terminología técnica de la empresa."
    ],
    impact: "Aumento drástico en la demanda de hardware de cómputo local con aceleración de IA dedicada y despliegues aislados en redes internas seguras.",
    author: "Área de Ciberseguridad Prosur",
    readTime: "4 min de lectura",
    date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  },
  {
    id: 6,
    title: "Generadores de Código e Interfaces de Usuario Express",
    category: "Productividad",
    summary: "Plataformas de programación generativa permiten a equipos de negocio crear herramientas internas personalizadas en horas en lugar de meses.",
    content: "El desarrollo de herramientas departamentales está viviendo un cambio fundamental. Gracias a generadores de UI impulsados por IA, analistas de negocio y coordinadores pueden estructurar dashboards, formularios de registro y gestores de solicitudes escribiendo simplemente lo que necesitan en español.\n\nEstas aplicaciones se configuran visualmente siguiendo paletas de colores corporativas y esquemas estándar. Esto reduce drásticamente el tiempo de desarrollo (backlog) de los equipos de tecnología, permitiendo un prototipado veloz y adaptativo a los requerimientos de la operación diaria.",
    keyPoints: [
      "Desarrollo ágil de soluciones departamentales a partir de lenguaje natural.",
      "Reducción del 50% en solicitudes menores de soporte y desarrollo a TI.",
      "Creación de interfaces web responsive y funcionales listas para uso interno."
    ],
    impact: "El empoderamiento de usuarios no técnicos (citizen developers) liderará la optimización de procesos pequeños pero críticos en las unidades de negocio.",
    author: "División de TI Prosur",
    readTime: "3 min de lectura",
    date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  }
];

function initDataStorage() {
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
    console.log(`[Data Storage] Created directory: ${dataDir}`);
  }
  
  if (!fs.existsSync(trendsFilePath)) {
    fs.writeFileSync(trendsFilePath, JSON.stringify([], null, 2), 'utf-8');
    console.log(`[Data Storage] Created empty file: ${trendsFilePath}`);
  }
  
  if (!fs.existsSync(postsFilePath)) {
    const initialPosts = [
      {
        id: "1",
        title: "Claude 3.5 Sonnet",
        url: "https://www.anthropic.com/claude",
        category: "Programación",
        description: "Modelo de lenguaje avanzado líder en codificación y razonamiento lógico.",
        utility: "Nos ayuda a generar scripts de automatización de datos de ventas de manera mucho más rápida e interactiva.",
        author: "Diego López Guzmán",
        likes: 12,
        likedBy: [],
        createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
        comments: [
          {
            id: "c1",
            author: "Oswaldo Rafael Hernández",
            text: "Totalmente de acuerdo, la velocidad de desarrollo ha mejorado significativamente.",
            createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString()
          }
        ]
      },
      {
        id: "2",
        title: "v0 by Vercel",
        url: "https://v0.dev",
        category: "Diseño y Creatividad",
        description: "Generador de interfaces de usuario React/HTML interactivo mediante lenguaje natural.",
        utility: "Permite a analistas armar prototipos visuales de pantallas internas en minutos sin escribir CSS desde cero.",
        author: "Carlos Barrientos",
        likes: 8,
        likedBy: [],
        createdAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
        comments: []
      }
    ];
    fs.writeFileSync(postsFilePath, JSON.stringify(initialPosts, null, 2), 'utf-8');
    console.log(`[Data Storage] Seeded social network file: ${postsFilePath}`);
  }

  if (!fs.existsSync(chatHistoryFilePath)) {
    const seedMessages = [
      {
        id: "m1",
        author: "Moderador Prosur",
        text: "¡Hola a todos! Bienvenidos al canal de chat en vivo de la comunidad de IA Prosur. Compartan cualquier duda o idea aquí en tiempo real.",
        createdAt: new Date(Date.now() - 3600000).toISOString()
      }
    ];
    fs.writeFileSync(chatHistoryFilePath, JSON.stringify(seedMessages, null, 2), 'utf-8');
    console.log(`[Data Storage] Seeded chat history file: ${chatHistoryFilePath}`);
  }
}

async function generateTrendsFromVertex() {
  const token = await getAccessToken();
  if (!token) {
    throw new Error("No Google Application Default Credentials available.");
  }
  const location = GOOGLE_CLOUD_LOCATION === 'global' ? 'us-central1' : GOOGLE_CLOUD_LOCATION;
  const apiUrl = `https://${location}-aiplatform.clients6.google.com/v1/projects/${GOOGLE_CLOUD_PROJECT}/locations/${location}/publishers/google/models/gemini-1.5-flash:generateContent`;

  const prompt = `Actúa como un analista experto en tecnología e Inteligencia Artificial corporativa.
Genera un array JSON de exactamente 3 artículos con tendencias actuales de IA para hoy (${new Date().toLocaleDateString('es-ES')}).
Cada objeto del artículo debe tener exactamente estas claves:
- "id": número único (1, 2, 3)
- "title": título corto y sumamente atractivo
- "category": categoría (ej. "Modelos de Lenguaje", "Agentes de Software", "Diseño y Creatividad", "Productividad", "IA en Negocios")
- "summary": resumen ejecutivo de 1 o 2 frases
- "content": artículo detallado con formato markdown básico (mínimo 2 párrafos de análisis tecnológico)
- "keyPoints": array con exactamente 3 puntos clave (strings)
- "impact": proyección del impacto de esta tendencia a 12 meses para empresas como Grupo Prosur
- "author": un nombre realista de analista (ej. "Comité de Innovación Prosur", "Analista de TI")
- "readTime": tiempo de lectura estimado (ej. "4 min de lectura")
- "date": fecha formateada en español (ej. "14 de Julio, 2026")

Importante: Devuelve ÚNICAMENTE el array de objetos JSON limpio, sin bloques de código markdown, sin \`\`\`json y sin texto introductorio o de cierre. Debe ser directamente parseable por JSON.parse.`;

  const requestBody = {
    contents: [
      {
        role: "user",
        parts: [
          { text: prompt }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.7
    }
  };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'X-Goog-User-Project': GOOGLE_CLOUD_PROJECT,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Vertex AI error status ${response.status}: ${errorText}`);
  }

  const result = await response.json();
  const responseText = result.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!responseText) {
    throw new Error("Empty response from Vertex AI");
  }

  const parsed = JSON.parse(responseText.trim());
  if (!Array.isArray(parsed)) {
    throw new Error("Response is not an array");
  }
  return parsed;
}

async function getOrUpdateTrends(force = false) {
  try {
    let shouldUpdate = force;
    if (!shouldUpdate) {
      if (!fs.existsSync(trendsFilePath)) {
        shouldUpdate = true;
      } else {
        const stats = fs.statSync(trendsFilePath);
        const fileAgeHours = (Date.now() - stats.mtimeMs) / (1000 * 60 * 60);
        const currentData = fs.readFileSync(trendsFilePath, 'utf-8');
        if (fileAgeHours >= 24 || currentData.trim() === '[]' || currentData.trim() === '') {
          shouldUpdate = true;
        }
      }
    }

    if (shouldUpdate) {
      console.log("[Trends Service] Trends are stale or missing, generating new trends...");
      try {
        const freshTrends = await generateTrendsFromVertex();
        fs.writeFileSync(trendsFilePath, JSON.stringify(freshTrends, null, 2), 'utf-8');
        console.log("[Trends Service] Successfully generated trends from Vertex AI.");
      } catch (err) {
        console.error("[Trends Service] Failed to call Vertex AI, using high-quality fallback trends:", err.message);
        // Write fallbacks only if current file is empty or missing
        const currentData = fs.existsSync(trendsFilePath) ? fs.readFileSync(trendsFilePath, 'utf-8') : '';
        if (currentData.trim() === '[]' || currentData.trim() === '') {
          fs.writeFileSync(trendsFilePath, JSON.stringify(FALLBACK_TRENDS, null, 2), 'utf-8');
        }
      }
    }
  } catch (error) {
    console.error("[Trends Service] Critical error updating trends:", error);
  }
}

// --- Endpoints del API de Tendencias (Blog) ---
app.get('/api/trends', async (req, res) => {
  try {
    await getOrUpdateTrends();
    const data = fs.readFileSync(trendsFilePath, 'utf-8');
    res.setHeader('Content-Type', 'application/json');
    res.send(data);
  } catch (error) {
    console.error("Error in GET /api/trends:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/trends/refresh', async (req, res) => {
  try {
    await getOrUpdateTrends(true);
    const data = fs.readFileSync(trendsFilePath, 'utf-8');
    res.setHeader('Content-Type', 'application/json');
    res.send(data);
  } catch (error) {
    console.error("Error in POST /api/trends/refresh:", error);
    res.status(500).json({ error: error.message });
  }
});

// --- Endpoints del API de la Red Social ---
app.get('/api/posts', (req, res) => {
  try {
    initDataStorage();
    if (!fs.existsSync(postsFilePath)) {
      const initialPosts = [
        {
          id: "1",
          title: "Claude 3.5 Sonnet",
          url: "https://www.anthropic.com/claude",
          category: "Programación",
          description: "Modelo de lenguaje avanzado líder en codificación y razonamiento lógico.",
          utility: "Nos ayuda a generar scripts de automatización de datos de ventas de manera mucho más rápida e interactiva.",
          author: "Diego López Guzmán",
          likes: 12,
          likedBy: [],
          createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
          comments: [
            {
              id: "c1",
              author: "Oswaldo Rafael Hernández",
              text: "Totalmente de acuerdo, la velocidad de desarrollo ha mejorado significativamente.",
              createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString()
            }
          ]
        },
        {
          id: "2",
          title: "v0 by Vercel",
          url: "https://v0.dev",
          category: "Diseño y Creatividad",
          description: "Generador de interfaces de usuario React/HTML interactivo mediante lenguaje natural.",
          utility: "Permite a analistas armar prototipos visuales de pantallas internas en minutos sin escribir CSS desde cero.",
          author: "Carlos Barrientos",
          likes: 8,
          likedBy: [],
          createdAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
          comments: []
        }
      ];
      fs.writeFileSync(postsFilePath, JSON.stringify(initialPosts, null, 2), 'utf-8');
    }
    const data = fs.readFileSync(postsFilePath, 'utf-8');
    res.setHeader('Content-Type', 'application/json');
    res.send(data);
  } catch (error) {
    console.error("Error in GET /api/posts:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts', (req, res) => {
  try {
    const { title, url, category, description, utility, author } = req.body;
    if (!title || !category || !description || !utility || !author) {
      return res.status(400).json({ error: "Missing required fields." });
    }

    const posts = JSON.parse(fs.readFileSync(postsFilePath, 'utf-8'));
    const newPost = {
      id: Date.now().toString(),
      title,
      url: url || "",
      category,
      description,
      utility,
      author,
      likes: 0,
      likedBy: [],
      createdAt: new Date().toISOString(),
      comments: []
    };

    posts.unshift(newPost); // Most recent first
    fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2), 'utf-8');
    res.status(201).json(newPost);
  } catch (error) {
    console.error("Error in POST /api/posts:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts/:id/like', (req, res) => {
  try {
    const { id } = req.params;
    const clientIp = req.ip || req.headers['x-forwarded-for'] || "127.0.0.1";
    const posts = JSON.parse(fs.readFileSync(postsFilePath, 'utf-8'));
    
    const postIndex = posts.findIndex(p => p.id === id);
    if (postIndex === -1) {
      return res.status(404).json({ error: "Post not found." });
    }

    const post = posts[postIndex];
    if (!post.likedBy) post.likedBy = [];

    if (post.likedBy.includes(clientIp)) {
      // Toggle off
      post.likes = Math.max(0, post.likes - 1);
      post.likedBy = post.likedBy.filter(ip => ip !== clientIp);
    } else {
      // Toggle on
      post.likes += 1;
      post.likedBy.push(clientIp);
    }

    fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2), 'utf-8');
    res.json(post);
  } catch (error) {
    console.error("Error in POST /api/posts/:id/like:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts/:id/comment', (req, res) => {
  try {
    const { id } = req.params;
    const { author, text } = req.body;
    if (!author || !text) {
      return res.status(400).json({ error: "Missing comment fields." });
    }

    const posts = JSON.parse(fs.readFileSync(postsFilePath, 'utf-8'));
    const postIndex = posts.findIndex(p => p.id === id);
    if (postIndex === -1) {
      return res.status(404).json({ error: "Post not found." });
    }

    const newComment = {
      id: Date.now().toString(),
      author,
      text,
      createdAt: new Date().toISOString()
    };

    posts[postIndex].comments.push(newComment);
    fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2), 'utf-8');
    res.status(201).json(newComment);
  } catch (error) {
    console.error("Error in POST /api/posts/:id/comment:", error);
    res.status(500).json({ error: error.message });
  }
});


// --- Endpoints del Chat en Vivo (HTTP Fallback) ---
app.get('/api/chat', (req, res) => {
  try {
    const history = JSON.parse(fs.readFileSync(chatHistoryFilePath, 'utf-8') || '[]');
    res.json(history.slice(-50));
  } catch (error) {
    console.error("Error in GET /api/chat:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/chat', (req, res) => {
  try {
    const { author, text } = req.body;
    if (!author || !text) {
      return res.status(400).json({ error: "Missing fields." });
    }
    const newMessage = {
      id: Date.now().toString() + '-' + Math.random().toString(36).substr(2, 4),
      author,
      text,
      createdAt: new Date().toISOString()
    };

    const history = JSON.parse(fs.readFileSync(chatHistoryFilePath, 'utf-8') || '[]');
    history.push(newMessage);
    if (history.length > 100) history.shift();
    fs.writeFileSync(chatHistoryFilePath, JSON.stringify(history, null, 2), 'utf-8');

    // Broadcast to any active WebSocket clients
    const broadcastData = JSON.stringify({ type: 'message', message: newMessage });
    for (const client of chatClients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(broadcastData);
      }
    }

    res.status(201).json(newMessage);
  } catch (error) {
    console.error("Error in POST /api/chat:", error);
    res.status(500).json({ error: error.message });
  }
});

// --- Endpoints del API de Proyectos ---
const projectsFilePath = path.join(__dirname, 'data', 'projects.json');

app.get('/api/projects', (req, res) => {
  try {
    initDataStorage();
    if (!fs.existsSync(projectsFilePath)) {
      fs.writeFileSync(projectsFilePath, '[]', 'utf-8');
    }
    const data = fs.readFileSync(projectsFilePath, 'utf-8');
    res.setHeader('Content-Type', 'application/json');
    res.send(data || '[]');
  } catch (error) {
    console.error("Error in GET /api/projects:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/projects', (req, res) => {
  try {
    initDataStorage();
    let projects = [];
    if (fs.existsSync(projectsFilePath)) {
      try {
        projects = JSON.parse(fs.readFileSync(projectsFilePath, 'utf-8') || '[]');
      } catch (e) {
        projects = [];
      }
    }
    const project = req.body;
    if (!project || !project.id) {
      return res.status(400).json({ error: "Missing project id." });
    }
    const idx = projects.findIndex(p => p.id === project.id);
    if (idx >= 0) {
      projects[idx] = { ...projects[idx], ...project, updatedAt: new Date().toISOString() };
    } else {
      projects.unshift({ ...project, updatedAt: new Date().toISOString() });
    }
    fs.writeFileSync(projectsFilePath, JSON.stringify(projects, null, 2), 'utf-8');
    res.status(200).json({ success: true, project });
  } catch (error) {
    console.error("Error in POST /api/projects:", error);
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/projects/:id', (req, res) => {
  try {
    if (!fs.existsSync(projectsFilePath)) {
      return res.status(200).json({ success: true });
    }
    let projects = JSON.parse(fs.readFileSync(projectsFilePath, 'utf-8') || '[]');
    projects = projects.filter(p => p.id !== req.params.id);
    fs.writeFileSync(projectsFilePath, JSON.stringify(projects, null, 2), 'utf-8');
    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Error in DELETE /api/projects/:id:", error);
    res.status(500).json({ error: error.message });
  }
});

// --- Autenticación segura (scrypt + tokens HMAC + 2FA por correo) ---
import { scryptSync, randomBytes, timingSafeEqual, createHmac, randomInt } from 'crypto';

const usersFilePath = path.join(__dirname, 'data', 'users.json');
const AUTH_SECRET = process.env.AUTH_SECRET || (() => {
  const secretFile = path.join(__dirname, 'data', '.auth_secret');
  try {
    initDataStorage();
    if (fs.existsSync(secretFile)) return fs.readFileSync(secretFile, 'utf-8').trim();
    const s = randomBytes(48).toString('hex');
    fs.writeFileSync(secretFile, s, 'utf-8');
    return s;
  } catch (e) {
    return randomBytes(48).toString('hex');
  }
})();
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;
const OTP_TTL_MS = 10 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;

function hashPassword(pw) {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(String(pw), salt, 64).toString('hex');
  return `scrypt$${salt}$${hash}`;
}
function safeEq(a, b) {
  const ba = Buffer.from(String(a)); const bb = Buffer.from(String(b));
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}
function isHashed(stored) { return typeof stored === 'string' && stored.startsWith('scrypt$'); }
function verifyPassword(pw, stored) {
  if (typeof pw !== 'string' || typeof stored !== 'string' || !stored) return false;
  if (isHashed(stored)) {
    const [, salt, hash] = stored.split('$');
    if (!salt || !hash) return false;
    const calc = scryptSync(pw, salt, 64);
    const ref = Buffer.from(hash, 'hex');
    return ref.length === calc.length && timingSafeEqual(calc, ref);
  }
  return safeEq(pw, stored); // contraseña legada en texto plano
}

const b64u = (b) => Buffer.from(b).toString('base64url');
function createToken(payload) {
  const body = b64u(JSON.stringify({ ...payload, exp: Date.now() + TOKEN_TTL_MS }));
  const sig = createHmac('sha256', AUTH_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}
function verifyToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const expected = createHmac('sha256', AUTH_SECRET).update(body).digest('base64url');
  if (!safeEq(sig || '', expected)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf-8'));
    if (!p.exp || p.exp < Date.now()) return null;
    return p;
  } catch { return null; }
}
function requireAuth(req, res, next) {
  const h = req.headers.authorization || '';
  const p = verifyToken(h.startsWith('Bearer ') ? h.slice(7) : '');
  if (!p) return res.status(401).json({ error: 'No autenticado o sesión expirada.' });
  req.auth = p;
  next();
}
function requireAdmin(req, res, next) {
  requireAuth(req, res, () => {
    if (req.auth.role !== 'admin') return res.status(403).json({ error: 'Se requieren permisos de administrador.' });
    next();
  });
}

// Administradores corporativos integrados (compatibles con las cuentas existentes)
const BUILTIN_ADMINS = [
  { id: 'user-carlos', email: 'gerencia.mejoracontinua@prosur.com.mx', name: 'Carlos Barrientos', role: 'admin', companyId: 'prosur', passwords: [process.env.ADMIN_PW_CARLOS || 'CarloZ369++--'] },
  { id: 'user-dario', email: 'dario.gonzalez@prosur.com.mx', name: 'Dario Gonzalez', role: 'admin', companyId: 'prosur', passwords: [process.env.ADMIN_PW_DARIO || 'Dario369++--'] },
  { id: 'user-juvencio', email: 'juvencio.trejo@blunk.com.mx', name: 'Juvencio Trejo', role: 'admin', companyId: 'prosur', passwords: ['Juvencio369++--', 'CarloZ369++--', 'Blunk369++--'] }
];
const normEmail = (e) => String(e || '').toLowerCase().trim();
const findBuiltin = (email) => BUILTIN_ADMINS.find(a => a.email === normEmail(email));

// --- Sincronización de usuarios con Supabase REST (respaldo ante reinicios de disco efímero) ---
const SUPABASE_URL = (process.env.SUPABASE_URL || 'https://xbgyceasmylqlgoipgsr.supabase.co').replace(/\/+$/, '');
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhiZ3ljZWFzbXlscWxnb2lwZ3NyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODg0NzI4MzQsImV4cCI6MjEwNDA0ODgzNH0.0Fex9khlz9KLUvM4wHVAliXi9N2e6wQSt4pPj2QkXHQ';
const SUPABASE_USERS_ENDPOINT = `${SUPABASE_URL}/rest/v1/registered_users`;

function sbHeaders(extra = {}) {
  return {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json',
    ...extra
  };
}
async function sbFetch(url, options = {}) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 4000);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } catch (e) {
    console.warn('[auth/supabase] Request failed:', e.message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}
function fromSupabaseUser(row) {
  if (!row || !row.email) return null;
  const email = normEmail(row.email);
  const rawTargets = Array.isArray(row.target_companies) ? row.target_companies : [];
  const pwEntry = rawTargets.find(t => typeof t === 'string' && t.startsWith('__pw__:'));
  const cleanTargets = rawTargets.filter(t => typeof t === 'string' && !t.startsWith('__pw__:'));
  const password = row.password_hash || (pwEntry ? pwEntry.slice(7) : undefined);
  return {
    id: row.id || ('user-' + email.replace(/[^a-zA-Z0-9]/g, '_')),
    email,
    name: row.name || email.split('@')[0],
    role: row.role || 'participant',
    companyId: row.company_id || 'prosur',
    ...(row.category_id ? { categoryId: row.category_id } : {}),
    ...(cleanTargets.length ? { targetCompanies: cleanTargets } : {}),
    ...(password ? { password } : {}),
    ...(typeof row.two_factor_enabled === 'boolean' ? { twoFactorEnabled: row.two_factor_enabled } : {}),
    ...(typeof row.email_verified === 'boolean' ? { emailVerified: row.email_verified } : {}),
    ...(row.avatar_url ? { avatar: row.avatar_url } : {}),
    registeredAt: row.registered_at || new Date().toISOString()
  };
}
function toSupabaseUser(u) {
  const email = normEmail(u.email);
  const cleanTargets = Array.isArray(u.targetCompanies)
    ? u.targetCompanies.filter(t => typeof t === 'string' && !t.startsWith('__pw__:'))
    : [];
  const row = {
    id: u.id || ('user-' + email.replace(/[^a-zA-Z0-9]/g, '_')),
    email,
    name: u.name || email.split('@')[0],
    role: u.role || 'participant',
    company_id: u.companyId || 'prosur',
    category_id: u.categoryId || null,
    target_companies: cleanTargets,
    registered_at: u.registeredAt || new Date().toISOString(),
    two_factor_enabled: u.role === 'admin' ? true : !!u.twoFactorEnabled,
    email_verified: !!u.emailVerified
  };
  if (u.password && isHashed(u.password)) row.password_hash = u.password;
  if (u.avatar !== undefined) row.avatar_url = u.avatar || null;
  return row;
}
function mergeUserRecords(local, remote) {
  if (!local) return remote;
  if (!remote) return local;
  const merged = { ...remote, ...local };
  if (remote.id && (!local.id || local.id.startsWith('user-'))) merged.id = remote.id;
  if (isHashed(local.password)) merged.password = local.password;
  else if (isHashed(remote.password)) merged.password = remote.password;
  else merged.password = local.password || remote.password;
  if (local.twoFactorEnabled === undefined && remote.twoFactorEnabled !== undefined) merged.twoFactorEnabled = remote.twoFactorEnabled;
  if (local.emailVerified === undefined && remote.emailVerified !== undefined) merged.emailVerified = remote.emailVerified;
  if (!local.avatar && remote.avatar) merged.avatar = remote.avatar;
  return merged;
}
async function fetchSupabaseUsers() {
  const res = await sbFetch(`${SUPABASE_USERS_ENDPOINT}?select=*`, { headers: sbHeaders() });
  if (!res || !res.ok) return null;
  try {
    const rows = await res.json();
    return Array.isArray(rows) ? rows.map(fromSupabaseUser).filter(Boolean) : null;
  } catch { return null; }
}
async function fetchSupabaseUserByEmail(email) {
  const em = normEmail(email);
  if (!em) return null;
  const res = await sbFetch(`${SUPABASE_USERS_ENDPOINT}?email=eq.${encodeURIComponent(em)}&select=*&limit=1`, { headers: sbHeaders() });
  if (!res || !res.ok) return null;
  try {
    const rows = await res.json();
    return Array.isArray(rows) && rows.length > 0 ? fromSupabaseUser(rows[0]) : null;
  } catch { return null; }
}
async function syncUserToSupabase(user) {
  if (!user || !user.email) return false;
  const payload = toSupabaseUser(user);
  const { id, ...patchBody } = payload;
  const patchRes = await sbFetch(`${SUPABASE_USERS_ENDPOINT}?email=eq.${encodeURIComponent(payload.email)}`, {
    method: 'PATCH',
    headers: sbHeaders({ Prefer: 'return=representation' }),
    body: JSON.stringify(patchBody)
  });
  if (patchRes && patchRes.ok) {
    try {
      const updated = await patchRes.json();
      if (Array.isArray(updated) && updated.length > 0) return true;
    } catch {}
  }
  const postRes = await sbFetch(`${SUPABASE_USERS_ENDPOINT}?on_conflict=id`, {
    method: 'POST',
    headers: sbHeaders({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
    body: JSON.stringify(payload)
  });
  return !!(postRes && postRes.ok);
}
async function deleteUserFromSupabase(idOrEmail) {
  if (!idOrEmail) return false;
  const filter = String(idOrEmail).includes('@')
    ? `email=eq.${encodeURIComponent(normEmail(idOrEmail))}`
    : `id=eq.${encodeURIComponent(idOrEmail)}`;
  const res = await sbFetch(`${SUPABASE_USERS_ENDPOINT}?${filter}`, {
    method: 'DELETE',
    headers: sbHeaders({ Prefer: 'return=minimal' })
  });
  return !!(res && res.ok);
}

function readUsers() {
  initDataStorage();
  if (!fs.existsSync(usersFilePath)) return [];
  try { return JSON.parse(fs.readFileSync(usersFilePath, 'utf-8') || '[]'); } catch { return []; }
}
function writeUsers(users) {
  initDataStorage();
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf-8');
}
async function readUsersAsync() {
  const local = readUsers();
  const remote = await fetchSupabaseUsers();
  if (!remote) return local;
  const byEmail = new Map();
  for (const r of remote) byEmail.set(normEmail(r.email), r);
  for (const l of local) {
    const em = normEmail(l.email);
    byEmail.set(em, mergeUserRecords(l, byEmail.get(em)));
  }
  const merged = Array.from(byEmail.values());
  writeUsers(merged);
  return merged;
}
function publicUser(u) {
  const { password, passwordOverride, ...rest } = u;
  return rest;
}
function sessionUser(u) {
  return { id: u.id, email: u.email, name: u.name, role: u.role, companyId: u.companyId || 'prosur',
    categoryId: u.categoryId, targetCompanies: u.targetCompanies,
    ...(u.avatar ? { avatar: u.avatar } : {}),
    twoFactorEnabled: u.role === 'admin' ? true : !!u.twoFactorEnabled, emailVerified: !!u.emailVerified };
}
// Obtiene el registro persistido (hidratando desde Supabase si falta o tiene campos más recientes)
function loadAccount(email) {
  const users = readUsers();
  const idx = users.findIndex(u => normEmail(u.email) === normEmail(email));
  return { users, idx, user: idx >= 0 ? users[idx] : null };
}
async function loadAccountAsync(email) {
  const users = readUsers();
  const em = normEmail(email);
  let idx = users.findIndex(u => normEmail(u.email) === em);
  const local = idx >= 0 ? users[idx] : null;
  const remote = await fetchSupabaseUserByEmail(em);
  if (remote) {
    const merged = mergeUserRecords(local, remote);
    if (idx >= 0) { users[idx] = merged; }
    else { users.unshift(merged); idx = 0; }
    writeUsers(users);
  }
  return { users, idx, user: idx >= 0 ? users[idx] : null };
}

// Retos OTP en memoria
const otpChallenges = new Map(); // challengeId -> {email, code, purpose, expires, attempts}
function createChallenge(email, purpose) {
  for (const [k, c] of otpChallenges) {
    if (c.expires < Date.now() || (c.email === email && c.purpose === purpose)) otpChallenges.delete(k);
  }
  const challengeId = randomBytes(16).toString('hex');
  const code = String(randomInt(0, 1000000)).padStart(6, '0');
  otpChallenges.set(challengeId, { email, code, purpose, expires: Date.now() + OTP_TTL_MS, attempts: 0, lastSent: Date.now() });
  return { challengeId, code };
}
function checkChallenge(challengeId, email, code, purpose) {
  const c = otpChallenges.get(challengeId);
  if (!c || c.email !== normEmail(email) || c.purpose !== purpose) return { ok: false, error: 'Código inválido o expirado.' };
  if (c.expires < Date.now()) { otpChallenges.delete(challengeId); return { ok: false, error: 'El código ha expirado.' }; }
  c.attempts++;
  if (c.attempts > OTP_MAX_ATTEMPTS) { otpChallenges.delete(challengeId); return { ok: false, error: 'Demasiados intentos. Solicita un nuevo código.' }; }
  if (!safeEq(String(code || '').trim(), c.code)) return { ok: false, error: 'Código incorrecto.' };
  otpChallenges.delete(challengeId);
  return { ok: true };
}
const SUBJECTS = {
  login: 'Código de verificación de acceso',
  register: 'Confirma tu correo electrónico',
  reset: 'Código para restablecer tu contraseña'
};
async function sendOtpEmail(email, code, purpose) {
  const transporter = createSmtpTransporter();
  if (!transporter) {
    console.warn(`[auth] SMTP no configurado; OTP (${purpose}) para ${email}: ${code}`);
    return false;
  }
  const fromName = process.env.SMTP_FROM_NAME || 'Gerencia de Mejora Continua - Grupo Prosur';
  await transporter.sendMail({
    from: `"${fromName}" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `${SUBJECTS[purpose] || 'Código de verificación'} - Portal Prosur`,
    text: `Tu código de verificación es: ${code}\nVence en 10 minutos. Si no lo solicitaste, ignora este mensaje.`,
    html: `<p>Tu código de verificación es:</p><h2 style="letter-spacing:4px">${code}</h2><p>Vence en 10 minutos. Si no lo solicitaste, ignora este mensaje.</p>`
  });
  return true;
}
async function issueChallenge(res, email, purpose, extra = {}) {
  const { challengeId, code } = createChallenge(email, purpose);
  try {
    await sendOtpEmail(email, code, purpose);
  } catch (e) {
    console.error('[auth] Error enviando OTP:', e.message);
    otpChallenges.delete(challengeId);
    return res.status(502).json({ error: 'No se pudo enviar el código por correo. Intenta más tarde.' });
  }
  return res.json({ challengeId, email, ...extra });
}

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 60, standardHeaders: true, legacyHeaders: false, message: { error: 'Demasiados intentos. Intenta más tarde.' } });
app.use('/api/auth', authLimiter);

app.post('/api/auth/login', async (req, res) => {
  try {
    const email = normEmail(req.body?.email);
    const password = req.body?.password;
    if (!email || typeof password !== 'string') return res.status(400).json({ error: 'Correo y contraseña requeridos.' });
    const { users, idx, user } = await loadAccountAsync(email);
    const builtin = findBuiltin(email);
    let account = null;
    if (user && user.password && verifyPassword(password, user.password)) {
      account = user;
      if (!isHashed(user.password)) { // hashing perezoso + sync a Supabase
        users[idx] = { ...user, password: hashPassword(password), passwordUpgradedAt: new Date().toISOString() };
        writeUsers(users);
        account = users[idx];
        await syncUserToSupabase(account);
      }
    } else if (builtin && builtin.passwords.some(p => safeEq(password, p))) {
      account = { ...(user || {}), id: user?.id || builtin.id, email: builtin.email, name: user?.name || builtin.name, role: 'admin', companyId: user?.companyId || builtin.companyId };
    }
    if (!account) {
      const exists = !!builtin || !!(user && user.password);
      return res.status(401).json({ error: 'Correo o contraseña incorrectos.', ...(exists ? { code: 'bad_password' } : {}) });
    }
    if (builtin) account = { ...account, role: 'admin' };
    const isAdmin = account.role === 'admin';
    if (isAdmin || account.twoFactorEnabled === true) {
      return issueChallenge(res, email, 'login', { requires2FA: true, role: account.role, isAdmin });
    }
    return res.json({ requires2FA: false, token: createToken({ email, role: account.role, id: account.id }), user: sessionUser(account) });
  } catch (error) {
    console.error('Error in POST /api/auth/login:', error);
    res.status(500).json({ error: 'Error interno de autenticación.' });
  }
});

app.post('/api/auth/verify-otp', async (req, res) => {
  try {
    const { email, code, challengeId } = req.body || {};
    const c = otpChallenges.get(challengeId);
    const purpose = c?.purpose;
    if (purpose !== 'login' && purpose !== 'register') return res.status(400).json({ error: 'Código inválido o expirado.' });
    const r = checkChallenge(challengeId, email, code, purpose);
    if (!r.ok) return res.status(401).json({ error: r.error });
    const em = normEmail(email);
    const { users, idx, user } = await loadAccountAsync(em);
    const builtin = findBuiltin(em);
    let account;
    if (user) {
      users[idx] = { ...user, emailVerified: true, updatedAt: new Date().toISOString() };
      writeUsers(users);
      account = users[idx];
      await syncUserToSupabase(account);
    } else if (builtin) {
      account = { id: builtin.id, email: builtin.email, name: builtin.name, role: 'admin', companyId: builtin.companyId, emailVerified: true };
    } else {
      return res.status(404).json({ error: 'Usuario no encontrado.' });
    }
    if (builtin) account = { ...account, role: 'admin' };
    res.json({ token: createToken({ email: em, role: account.role, id: account.id }), user: sessionUser(account) });
  } catch (error) {
    console.error('Error in POST /api/auth/verify-otp:', error);
    res.status(500).json({ error: 'Error interno de autenticación.' });
  }
});

app.post('/api/auth/resend-otp', async (req, res) => {
  try {
    const { email, challengeId } = req.body || {};
    const c = otpChallenges.get(challengeId);
    if (!c || c.email !== normEmail(email) || c.expires < Date.now()) return res.status(400).json({ error: 'Reto no activo. Inicia el proceso de nuevo.' });
    if (Date.now() - c.lastSent < 30 * 1000) return res.status(429).json({ error: 'Espera unos segundos antes de reenviar.' });
    c.code = String(randomInt(0, 1000000)).padStart(6, '0');
    c.attempts = 0;
    c.expires = Date.now() + OTP_TTL_MS;
    c.lastSent = Date.now();
    try { await sendOtpEmail(c.email, c.code, c.purpose); }
    catch (e) { return res.status(502).json({ error: 'No se pudo enviar el código por correo.' }); }
    res.json({ success: true, challengeId, email: c.email });
  } catch (error) {
    console.error('Error in POST /api/auth/resend-otp:', error);
    res.status(500).json({ error: 'Error interno.' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const email = normEmail(req.body?.email);
    const { password, name, companyId, categoryId, targetCompanies, avatar } = req.body || {};
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: 'Correo inválido.' });
    if (typeof password !== 'string' || password.length < 6) return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres.' });
    if (findBuiltin(email)) return res.status(409).json({ error: 'Este correo ya está registrado.' });
    const { users, idx, user } = await loadAccountAsync(email);
    if (user && user.emailVerified !== false && user.password) return res.status(409).json({ error: 'Este correo ya está registrado.' });
    const role = req.body?.role === 'guest' ? 'guest' : 'participant'; // nunca admin
    const record = {
      ...(user || {}),
      id: user?.id || 'user-' + Date.now(),
      email, name: name || user?.name || email.split('@')[0], role,
      companyId: companyId || user?.companyId || 'prosur',
      categoryId: categoryId || user?.categoryId,
      targetCompanies: targetCompanies || user?.targetCompanies,
      ...(avatar ? { avatar } : {}),
      password: hashPassword(password),
      emailVerified: false,
      twoFactorEnabled: !!user?.twoFactorEnabled,
      registeredAt: user?.registeredAt || new Date().toISOString()
    };
    if (idx >= 0) users[idx] = record; else users.unshift(record);
    writeUsers(users);
    await syncUserToSupabase(record);
    return issueChallenge(res, email, 'register', { requiresEmailVerification: true, role });
  } catch (error) {
    console.error('Error in POST /api/auth/register:', error);
    res.status(500).json({ error: 'Error interno de registro.' });
  }
});

app.post('/api/auth/toggle-2fa', requireAuth, async (req, res) => {
  try {
    const { users, idx, user } = await loadAccountAsync(req.auth.email);
    if (req.auth.role === 'admin') return res.json({ success: true, twoFactorEnabled: true, message: 'Los administradores siempre usan 2FA.' });
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado.' });
    const enabled = typeof req.body?.enabled === 'boolean' ? req.body.enabled : !user.twoFactorEnabled;
    users[idx] = { ...user, twoFactorEnabled: enabled, updatedAt: new Date().toISOString() };
    writeUsers(users);
    await syncUserToSupabase(users[idx]);
    res.json({ success: true, twoFactorEnabled: enabled, user: sessionUser(users[idx]) });
  } catch (error) {
    console.error('Error in POST /api/auth/toggle-2fa:', error);
    res.status(500).json({ error: 'Error interno.' });
  }
});

app.post('/api/auth/request-reset', async (req, res) => {
  try {
    const email = normEmail(req.body?.email);
    if (!email) return res.status(400).json({ error: 'Correo requerido.' });
    const { user } = await loadAccountAsync(email);
    if (!user || findBuiltin(email)) {
      // No revelar existencia de cuentas; reto falso
      return res.json({ challengeId: randomBytes(16).toString('hex'), email });
    }
    return issueChallenge(res, email, 'reset');
  } catch (error) {
    console.error('Error in POST /api/auth/request-reset:', error);
    res.status(500).json({ error: 'Error interno.' });
  }
});

app.post('/api/auth/confirm-reset', async (req, res) => {
  try {
    const { email, code, challengeId, newPassword } = req.body || {};
    if (typeof newPassword !== 'string' || newPassword.length < 6) return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres.' });
    const r = checkChallenge(challengeId, email, code, 'reset');
    if (!r.ok) return res.status(401).json({ error: r.error });
    const { users, idx, user } = await loadAccountAsync(email);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado.' });
    users[idx] = { ...user, password: hashPassword(newPassword), emailVerified: true, updatedAt: new Date().toISOString() };
    writeUsers(users);
    await syncUserToSupabase(users[idx]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error in POST /api/auth/confirm-reset:', error);
    res.status(500).json({ error: 'Error interno.' });
  }
});

// --- Endpoints del API de Usuarios Registrados ---
app.get('/api/users', requireAdmin, async (req, res) => {
  try {
    const users = await readUsersAsync();
    res.json(users.map(publicUser));
  } catch (error) {
    console.error("Error in GET /api/users:", error);
    res.status(500).json({ error: error.message });
  }
});

// Sincronización/alta heredada: nunca permite crear admins ni elevar roles; hashea contraseñas.
app.post('/api/users', async (req, res) => {
  try {
    const user = req.body;
    if (!user || (!user.email && !user.id)) {
      return res.status(400).json({ error: "Missing user email or id." });
    }
    const h = req.headers.authorization || '';
    const auth = verifyToken(h.startsWith('Bearer ') ? h.slice(7) : '');
    const isAdminCaller = auth?.role === 'admin';
    const email = normEmail(user.email);
    if (findBuiltin(email)) return res.status(403).json({ error: 'Cuenta reservada.' });
    const { users } = email ? await loadAccountAsync(email) : { users: readUsers() };
    const idx = users.findIndex(u => (u.email && normEmail(u.email) === email) || (u.id && u.id === user.id));
    const incoming = { ...user };
    if (email) incoming.email = email;
    if (incoming.avatar_url !== undefined && incoming.avatar === undefined) {
      incoming.avatar = incoming.avatar_url;
      delete incoming.avatar_url;
    }
    if (typeof incoming.password === 'string' && incoming.password && !isHashed(incoming.password)) {
      incoming.password = hashPassword(incoming.password);
    }
    if (!isAdminCaller) {
      if (incoming.role === 'admin') incoming.role = 'participant';
      delete incoming.twoFactorEnabled;
      delete incoming.emailVerified;
      if (idx >= 0 && !(auth && normEmail(auth.email) === normEmail(users[idx].email))) {
        return res.status(401).json({ error: 'Autenticación requerida para modificar usuarios existentes.' });
      }
      if (idx >= 0) { delete incoming.role; }
    }
    let saved;
    if (idx >= 0) {
      users[idx] = { ...users[idx], ...incoming, updatedAt: new Date().toISOString() };
      saved = users[idx];
    } else {
      saved = { ...incoming, id: incoming.id || 'user-' + Date.now(), registeredAt: new Date().toISOString() };
      users.unshift(saved);
    }
    writeUsers(users);
    await syncUserToSupabase(saved);
    res.status(200).json({ success: true, user: publicUser(saved) });
  } catch (error) {
    console.error("Error in POST /api/users:", error);
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/users/:id', requireAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    if (findBuiltin(id)) return res.status(403).json({ error: 'No se pueden eliminar administradores integrados.' });
    const current = readUsers();
    const target = current.find(u => u.id === id || normEmail(u.email) === normEmail(id));
    const users = current.filter(u => u.id !== id && normEmail(u.email) !== normEmail(id));
    writeUsers(users);
    await deleteUserFromSupabase(target?.email || id);
    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Error in DELETE /api/users/:id:", error);
    res.status(500).json({ error: error.message });
  }
});

// --- Endpoints de Envío de Correos Corporativos (SMTP) ---
function createSmtpTransporter() {
  const host = process.env.SMTP_HOST || 'mail.prosur.com.mx';
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const user = process.env.SMTP_USER || '';
  const pass = process.env.SMTP_PASS || '';
  if (!user || !pass) return null;

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    tls: { rejectUnauthorized: false }
  });
}

app.get('/api/email-status', (req, res) => {
  const configured = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
  res.json({
    configured,
    user: process.env.SMTP_USER || null,
    host: process.env.SMTP_HOST || 'mail.prosur.com.mx',
    port: parseInt(process.env.SMTP_PORT || '465', 10)
  });
});

app.post('/api/send-email', async (req, res) => {
  try {
    const { to, subject, text, html, cc, replyTo } = req.body || {};
    if (!to || !subject || (!text && !html)) {
      return res.status(400).json({ error: 'Faltan campos obligatorios (to, subject, text/html).' });
    }
    const transporter = createSmtpTransporter();
    if (!transporter) {
      return res.status(503).json({ error: 'El servidor SMTP no está configurado todavía (faltan SMTP_USER / SMTP_PASS).' });
    }
    const fromName = process.env.SMTP_FROM_NAME || 'Gerencia de Mejora Continua - Grupo Prosur';
    const fromEmail = process.env.SMTP_USER;
    const defaultCc = ['gerencia.mejoracontinua@prosur.com.mx', 'carlozbarr@gmail.com'];
    const mergedCc = cc
      ? Array.from(new Set([...(Array.isArray(cc) ? cc : String(cc).split(',').map(s => s.trim())), ...defaultCc])).filter(Boolean)
      : defaultCc;

    const info = await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to,
      cc: mergedCc.join(', '),
      replyTo: replyTo || fromEmail,
      subject,
      text: text || undefined,
      html: html || undefined
    });
    res.json({ success: true, messageId: info.messageId });
  } catch (error) {
    console.error('Error in POST /api/send-email:', error);
    res.status(500).json({ error: error.message });
  }
});

// Serve index.html for any other route if it exists (Single Page Application fallback)
app.get(/.*/, (req, res, next) => {
  if (req.path.startsWith('/api-proxy') || req.path.startsWith('/sheet-proxy') || req.path.startsWith('/ws-proxy') || req.path.startsWith('/api/')) {
    return next();
  }
  const indexPath = path.join(__dirname, 'public', 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).send('Not Found');
  }
});


const server = app.listen(PORT, API_BACKEND_HOST, () => {
  console.log(`Vertex AI Backend listening at http://localhost:${PORT}`);
  initDataStorage();
  // Inicialización de tendencias diaria de forma asíncrona
  getOrUpdateTrends();
});


const chatWss = new WebSocketServer({ noServer: true });
const wss = new WebSocketServer({ noServer: true });

// --- WebSocket Live Chat Server ---
const chatClients = new Set();

chatWss.on('connection', (ws) => {
  chatClients.add(ws);
  console.log(`[Chat WS] Client connected. Total clients: ${chatClients.size}`);
  
  try {
    const history = JSON.parse(fs.readFileSync(chatHistoryFilePath, 'utf-8') || '[]');
    ws.send(JSON.stringify({ type: 'history', messages: history.slice(-50) }));
  } catch (err) {
    console.error("[Chat WS] Error sending history:", err);
  }

  ws.on('message', (messageData) => {
    try {
      const data = JSON.parse(messageData.toString());
      if (data.type === 'message' && data.author && data.text) {
        const newMessage = {
          id: Date.now().toString() + '-' + Math.random().toString(36).substr(2, 4),
          author: data.author,
          text: data.text,
          createdAt: new Date().toISOString()
        };

        const history = JSON.parse(fs.readFileSync(chatHistoryFilePath, 'utf-8') || '[]');
        history.push(newMessage);
        if (history.length > 100) history.shift();
        fs.writeFileSync(chatHistoryFilePath, JSON.stringify(history, null, 2), 'utf-8');

        const broadcastData = JSON.stringify({ type: 'message', message: newMessage });
        for (const client of chatClients) {
          if (client.readyState === WebSocket.OPEN) {
            client.send(broadcastData);
          }
        }
      }
    } catch (err) {
      console.error("[Chat WS] Error broadcasting message:", err);
    }
  });

  ws.on('close', () => {
    chatClients.delete(ws);
    console.log(`[Chat WS] Client disconnected. Total clients: ${chatClients.size}`);
  });

  ws.on('error', (err) => {
    console.error("[Chat WS] Client error:", err);
    chatClients.delete(ws);
  });
});

server.on('upgrade', async (request, socket, head) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (url.pathname === '/ws-proxy') {
    
    let targetUrl = url.searchParams.get('target');
    if (!targetUrl) {
      console.log('[Node Proxy] Missing target URL');
      socket.destroy();
      return;
    }

    if (targetUrl === 'wss://aiplatform.googleapis.com//ws/google.cloud.aiplatform.v1beta1.LlmBidiService/BidiGenerateContent') {
      const location = GOOGLE_CLOUD_LOCATION === 'global' ? 'us-central1' : GOOGLE_CLOUD_LOCATION;
      targetUrl = `wss://${location}-aiplatform.googleapis.com//ws/google.cloud.aiplatform.v1beta1.LlmBidiService/BidiGenerateContent`;
    } else {
      console.log('[Node Proxy] Invalid target URL');
      socket.destroy();
      return;
    }

    let accessToken;

    try {
      accessToken = await getAccessToken();
      if (!accessToken) throw new Error('No token');
    } catch (err) {
      console.log('[Node Proxy] Authentication failed');
      socket.destroy();
      return;
    }

    console.log(`[Node Proxy] Initiating upstream connection to: ${targetUrl}`);

    let upstreamWs;

    try {
      upstreamWs = new WebSocket(targetUrl, {
        headers: getRequestHeaders(accessToken)
      });
    } catch (e) {
      console.error('[Node Proxy] Invalid Upstream URL');
      socket.destroy();
      return;
    }

    const initialErrorHandler = (error) => {
      console.error('[Node Proxy] Upstream connection failed:', error);
      upstreamWs.removeEventListener('open', onUpstreamOpen);

      if (socket.writable) {
        socket.write('HTTP/1.1 502 Bad Gateway\r\n\r\n');
        socket.destroy();
      }
    };

    upstreamWs.once('error', initialErrorHandler);

    // 5. Handle Successful Upstream Connection
    const onUpstreamOpen = () => {
      // Remove the "bootstrapping" error handler
      upstreamWs.removeListener('error', initialErrorHandler);

      // Perform the HTTP -> WebSocket upgrade for the Client
      wss.handleUpgrade(request, socket, head, (ws) => {

        upstreamWs.on('message', (data, isBinary) => {
          const logMsg = isBinary ? '<Binary Data>' : data.toString();
          console.log(`[Upstream -> Client] [${new Date().toISOString()}]: ${logMsg}`);

          if (ws.readyState === WebSocket.OPEN) {
            if (data === undefined || data === null) {
              console.warn('[Node Proxy] Attempted to send undefined/null data to client');
              return;
            }
            ws.send(data, { binary: isBinary });
          }
        });

        ws.on('message', (data, isBinary) => {
          const logMsg = isBinary ? '<Binary Data>' : data.toString();

          let dataJson = {};
          try {
            dataJson = JSON.parse(data.toString());
          } catch (error) {
            console.error('[Node Proxy] Failed to parse message from client:', error);
            ws.close(1011, 'Failed to parse message');
          }

          if (dataJson['setup']) {
            dataJson['setup']['model'] = `projects/${GOOGLE_CLOUD_PROJECT}/locations/${GOOGLE_CLOUD_LOCATION}/${dataJson['setup']['model']}`;
          }

          if (upstreamWs.readyState === WebSocket.OPEN) {
            upstreamWs.send(JSON.stringify(dataJson), { binary: false });
          }
        });

        upstreamWs.on('error', (error) => {
          console.error('[Node Proxy] Upstream error:', error);
          ws.close(1011, error.message);
        });

        upstreamWs.on('close', (code, reason) => {
          console.log(`[Node Proxy] Upstream closed: ${code} ${reason}`);
          if (ws.readyState === WebSocket.OPEN) {
            ws.close(code, reason);
          }
        });

        ws.on('error', (error) => {
          console.error('[Node Proxy] Client error:', error);
          upstreamWs.close(1011, error.message);
        });

        ws.on('close', (code, reason) => {
          console.log(`[Node Proxy] Client closed: ${code} ${reason}`);
          if (upstreamWs.readyState === WebSocket.OPEN) {
            upstreamWs.close(1000, reason);
          }
        });

        wss.emit('connection', ws, request);
      });
    };

    upstreamWs.once('open', onUpstreamOpen);

  } else if (url.pathname === '/ws-chat') {
    chatWss.handleUpgrade(request, socket, head, (ws) => {
      chatWss.emit('connection', ws, request);
    });
  } else {
    // Path did not match
    socket.destroy();
  }
});


