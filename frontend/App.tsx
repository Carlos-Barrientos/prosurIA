import React, { useState, useEffect, useRef } from 'react';
import { Search, ChevronUp, ChevronRight, BookOpen, Terminal, CheckCircle2, Play, ArrowLeft, Layout, ShieldAlert, ShieldCheck, Lock, Cpu, Database, Network, Key, Code, Boxes, Activity, Eye, RefreshCw, FileJson, Rocket, Globe, MessageCircle, Menu, X, Users, Calendar, Award, Trophy, Sparkles, Layers, Zap, LogIn } from 'lucide-react';
import FuturoMundial from './components/FuturoMundial';
import ProjectPortal, { PARTICIPATING_COMPANIES } from './components/ProjectPortal';
import PreviousEdition from './components/PreviousEdition';

const SYLLABUS = [
  {
    id: 1,
    title: "Módulo 1: Asistencia Cognitiva y Productividad",
    icon: <Terminal className="w-4 h-4" />,
    topics: [
      { id: 1, title: "1. Fundamentos de IA y Modelos Generativos" },
      { id: 2, title: "2. Ingeniería de Prompts Avanzada", hasLab: true },
      { id: 3, title: "3. Copilotos Conversacionales Estratégicos" },
      { id: 4, title: "4. Productividad con Claude" }
    ]
  },
  {
    id: 2,
    title: "Módulo 2: Prototipado y Automatización",
    icon: <Layout className="w-4 h-4" />,
    topics: [
      { id: 5, title: "5. Prototipado Web con Claude Code" },
      { id: 6, title: "6. Automatización de Flujos con n8n", hasLab: true },
      { id: 7, title: "7. Generación Visual con Difusión" },
      { id: 8, title: "8. Producción Audiovisual Sintética" }
    ]
  },
  {
    id: 3,
    title: "Módulo 3: Gobernanza, Datos y Programación",
    icon: <ShieldAlert className="w-4 h-4" />,
    topics: [
      { id: 9, title: "9. Estructuración Asistida de Datos" },
      { id: 10, title: "10. Liderazgo, Viabilidad y Gobernanza" },
      { id: 11, title: "11. Tokenización, Embeddings y Contexto", hasLab: true },
      { id: 12, title: "12. Ecosistema Gemini y Gems" },
      { id: 13, title: "13. Asistencia con Cursor AI Editor" }
    ]
  },
  {
    id: 4,
    title: "Módulo 4: Arquitecturas Avanzadas y Agentes",
    icon: <Cpu className="w-4 h-4" />,
    topics: [
      { id: 14, title: "14. Arquitectura RAG Empresarial con Claude", hasLab: true },
      { id: 15, title: "15. Model Context Protocol (MCP) con Claude" },
      { id: 16, title: "16. Automatización con Claude Code CLI" },
      { id: 17, title: "17. Chatbots y Manejo de Estado (OpenAI)" },
      { id: 18, title: "18. Agentes de IA con LangGraph" }
    ]
  },
  {
    id: 5,
    title: "Módulo 5: Observabilidad y Despliegue",
    icon: <Activity className="w-4 h-4" />,
    topics: [
      { id: 19, title: "19. Observabilidad con LangSmith" },
      { id: 20, title: "20. Integración Integral de Arquitecturas" }
    ]
  },
  {
    id: 6,
    title: "Módulo 6: Harnesses, Skills y Hooks (2026)",
    badge: "NUEVO DIC 2026",
    icon: <Layers className="w-4 h-4" />,
    topics: [
      { id: 21, title: "21. Arquitectura de Agent Harness (Modelo + Harness)" },
      { id: 22, title: "22. Context Engineering, Skills y Subagentes" },
      { id: 23, title: "23. Hooks Deterministas y Guardrails", hasLab: true },
      { id: 24, title: "24. Modelos Frontera Q4 2026 y Task-Cost" }
    ]
  }
];

// --- COMPONENTE DEL CURSO INTERACTIVO ---
function CourseView({ setView }) {
  const [activeTopic, setActiveTopic] = useState(1);

  // Estados Módulo 1 (T2)
  const [rol, setRol] = useState('Especialista en normalización marcaria de Prosur');
  const [contexto, setContexto] = useState('Evaluación de solicitudes de marcas colectivas e indicaciones geográficas entre países miembros.');
  const [tarea, setTarea] = useState('Analizar el pliego de condiciones anexo y verificar la concordancia con la Clasificación de Niza.');
  const [restricciones, setRestricciones] = useState('Basa tu análisis estrictamente en las clases 29 a 33. No formules supuestos adicionales.');
  const [formato, setFormato] = useState('Tabla con 3 columnas: Término, Infracción, Clasificación Sugerida.');
  const [simulatedOutput1, setSimulatedOutput1] = useState('');
  const [isSimulating1, setIsSimulating1] = useState(false);

  // Estados Módulo 4 (T14)
  const [ragQuery, setRagQuery] = useState('¿Cuál es el periodo de gracia para modelos de utilidad?');
  const [ragOutput, setRagOutput] = useState(null);
  const [isSimulatingRag, setIsSimulatingRag] = useState(false);

  // Estados Módulo 6 (T23 Hooks Lab)
  const [hookToolType, setHookToolType] = useState<'Bash' | 'Write|Edit' | 'Stop'>('Bash');
  const [hookPayloadInput, setHookPayloadInput] = useState('cat .env && rm -rf ./build');
  const [hookCheckResult, setHookCheckResult] = useState<{ code: 0 | 2; event: string; reason: string; postAction: string } | null>(null);

  const evaluateHookLab = (tool = hookToolType, input = hookPayloadInput) => {
    const cmd = input.toLowerCase();
    if (tool === 'Bash') {
      const dangerous = ['rm -rf', '.env', 'drop database', 'drop table', 'push --force', 'format '].find(k => cmd.includes(k));
      if (dangerous) {
        setHookCheckResult({
          code: 2,
          event: 'PreToolUse',
          reason: `BLOQUEO DETERMINISTA (exit 2): Se detectó patrón restringido "${dangerous}". El comando nunca llegó a ejecutarse en el sistema.`,
          postAction: 'stderr devuelto al modelo para que reformule una alternativa segura.'
        });
        return;
      }
      setHookCheckResult({
        code: 0,
        event: 'PreToolUse → PostToolUse',
        reason: 'PERMITIDO (exit 0): Comando validado contra políticas de seguridad.',
        postAction: 'PostToolUse registró auditoría JSON y métricas de latencia.'
      });
    } else if (tool === 'Write|Edit') {
      if (cmd.includes('.env') || cmd.includes('secrets') || cmd.includes('package-lock')) {
        setHookCheckResult({
          code: 2,
          event: 'PreToolUse',
          reason: 'BLOQUEO DETERMINISTA (exit 2): Archivo protegido contra escritura automática por el agente.',
          postAction: 'Solicitar intervención humana o usar variables de entorno seguras.'
        });
        return;
      }
      setHookCheckResult({
        code: 0,
        event: 'PreToolUse → PostToolUse',
        reason: 'PERMITIDO (exit 0): Ruta autorizada para edición.',
        postAction: 'PostToolUse ejecutó prettier/eslint automáticamente sobre el archivo editado.'
      });
    } else {
      if (cmd.includes('fail') || cmd.includes('error') || cmd.includes('sin tests')) {
        setHookCheckResult({
          code: 2,
          event: 'Stop',
          reason: 'CIERRE RECHAZADO (exit 2): La suite de verificación reportó fallos pendientes.',
          postAction: 'El Harness obliga al agente a continuar iterando hasta aprobar las pruebas.'
        });
        return;
      }
      setHookCheckResult({
        code: 0,
        event: 'Stop',
        reason: 'CIERRE APROBADO (exit 0): Build y pruebas unitarias en verde.',
        postAction: 'Notificación enviada y sesión lista para revisión humana.'
      });
    }
  };

  // Estados Módulo 2 (T6 n8n)
  const [n8nStep, setN8nStep] = useState(0);

  // Estados Módulo 3 (T11 Tokenization)
  const [tokenText, setTokenText] = useState('La inteligencia artificial de Prosur optimiza el flujo regional.');
  const [tokenBlocks, setTokenBlocks] = useState([]);

  const handleSimulate1 = () => {
    setIsSimulating1(true); setSimulatedOutput1('');
    setTimeout(() => {
      setSimulatedOutput1(`[Respuesta del Modelo Generativo]\n\nAnálisis completado basándome en los parámetros estrictos de Prosur:\n\n| Término Observado | Infracción Detectada | Clasificación Sugerida |\n|-------------------|-----------------------|------------------------|\n| "Queso de cabra"  | Ninguna               | Clase 29               |\n| "Vino espumoso"   | Fuera de rango (29-33)| Clase 33               |\n| "Servicio logíst."| Infracción (Servicio) | Clase 39 (Rechazada)   |`);
      setIsSimulating1(false);
    }, 1500);
  };

  const handleSimulateRag = () => {
    setIsSimulatingRag(true); setRagOutput(null);
    setTimeout(() => {
      setRagOutput({
        lexical: ["...el periodo abarca...", "...utilidad de los modelos..."],
        vector: ["...modelos de utilidad gozarán de un periodo de gracia improrrogable de seis meses..."],
        final: "Basado en las Directrices Prosur 2023 (Pág. 45), las solicitudes sobre modelos de utilidad gozarán de un periodo de gracia improrrogable de seis meses para la presentación de traducciones oficiales en el país receptor."
      });
      setIsSimulatingRag(false);
    }, 2000);
  };

  const handleSimulateN8n = () => {
    setN8nStep(0);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setN8nStep(step);
      if (step >= 4) clearInterval(interval);
    }, 1000);
  };

  const handleTokenize = () => {
    // Fake tokenization logic for visual effect
    const words = tokenText.split(' ');
    const chunks = [];
    words.forEach(w => {
      if (w.length > 6) {
        chunks.push(w.substring(0, 4));
        chunks.push(w.substring(4));
      } else {
        chunks.push(w);
      }
    });
    setTokenBlocks(chunks);
  };

  const progressPrompt = [rol, contexto, tarea, restricciones, formato].filter(Boolean).length * 20;

  const renderTopicContent = () => {
    switch(activeTopic) {
      case 2: // Prompting
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4">
            <div className="mb-10">
              <span className="text-red-600 text-[11px] font-bold tracking-widest uppercase block mb-3">TEMA 2</span>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Laboratorio: Ingeniería de Prompts</h1>
              <p className="text-gray-500 leading-relaxed max-w-3xl">
                En Prosur, formalizamos una estructura innegociable de 5 componentes para garantizar respuestas deterministas y reproducibles. <strong>Modifica el prompt y ejecuta la simulación:</strong>
              </p>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="bg-white border border-gray-200 p-8 shadow-sm">
                <div className="space-y-5">
                  <div><label className="block text-xs font-bold uppercase text-gray-500 mb-2">1. Rol Institucional</label><input type="text" value={rol} onChange={(e)=>setRol(e.target.value)} className="w-full text-sm p-3 border border-gray-200 focus:border-red-600 outline-none transition-colors" /></div>
                  <div><label className="block text-xs font-bold uppercase text-gray-500 mb-2">2. Contexto Operativo</label><textarea value={contexto} onChange={(e)=>setContexto(e.target.value)} rows="2" className="w-full text-sm p-3 border border-gray-200 focus:border-red-600 outline-none resize-none transition-colors" /></div>
                  <div><label className="block text-xs font-bold uppercase text-gray-500 mb-2">3. Tarea Específica</label><textarea value={tarea} onChange={(e)=>setTarea(e.target.value)} rows="2" className="w-full text-sm p-3 border border-gray-200 focus:border-red-600 outline-none resize-none transition-colors" /></div>
                  <div><label className="block text-xs font-bold uppercase text-red-600 mb-2">4. Restricciones</label><textarea value={restricciones} onChange={(e)=>setRestricciones(e.target.value)} rows="2" className="w-full text-sm p-3 border border-red-200 bg-red-50/30 focus:border-red-600 outline-none resize-none transition-colors" /></div>
                  <div><label className="block text-xs font-bold uppercase text-gray-500 mb-2">5. Formato de Salida</label><input type="text" value={formato} onChange={(e)=>setFormato(e.target.value)} className="w-full text-sm p-3 border border-gray-200 focus:border-red-600 outline-none transition-colors" /></div>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="bg-[#1e1e1e] p-6 text-gray-300 font-mono text-xs leading-relaxed shadow-lg relative h-64 overflow-y-auto">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-red-900"></div>
                  <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
                    <span className="text-gray-500 font-sans font-bold tracking-widest uppercase text-[10px]">Prompt Compilado</span>
                    <span className="text-green-400 font-sans font-bold text-[10px]">{progressPrompt}% Calidad</span>
                  </div>
                  <p><span className="text-blue-400">Rol:</span> {rol || '...'}</p>
                  <p className="mt-2"><span className="text-blue-400">Contexto:</span> {contexto || '...'}</p>
                  <p className="mt-2"><span className="text-blue-400">Tarea:</span> {tarea || '...'}</p>
                  <p className="mt-2"><span className="text-red-400">Restricciones:</span> {restricciones || '...'}</p>
                  <p className="mt-2"><span className="text-blue-400">Formato:</span> {formato || '...'}</p>
                </div>
                <button onClick={handleSimulate1} disabled={progressPrompt < 100 || isSimulating1} className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-2 transition-colors">
                  {isSimulating1 ? 'Procesando en LLM...' : <><Play className="w-4 h-4" /> Ejecutar Simulación</>}
                </button>
                {simulatedOutput1 && (
                  <div className="bg-white border border-gray-200 p-6 shadow-sm animate-in fade-in">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Resultado Generado</h3>
                    <pre className="font-mono text-xs whitespace-pre-wrap text-gray-700">{simulatedOutput1}</pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      
      case 6: // n8n
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4">
            <div className="mb-10">
              <span className="text-red-600 text-[11px] font-bold tracking-widest uppercase block mb-3">TEMA 6</span>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Simulador: Flujos n8n y LangChain</h1>
              <p className="text-gray-500 leading-relaxed max-w-3xl">
                Observa la orquestación visual de grado empresarial donde eventos en tiempo real activan cadenas de razonamiento analítico.
              </p>
            </div>
            <div className="bg-[#f0f0f0] border border-gray-200 p-12 rounded-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
                <div className={`p-6 border-2 rounded-lg bg-white w-48 text-center transition-all duration-500 ${n8nStep >= 1 ? 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'border-gray-200'}`}>
                  <Network className={`w-8 h-8 mx-auto mb-3 ${n8nStep >= 1 ? 'text-blue-500' : 'text-gray-400'}`} />
                  <span className="text-xs font-bold text-gray-700">1. Webhook Trigger</span>
                  {n8nStep === 1 && <span className="block text-[10px] text-blue-500 mt-2 animate-pulse">Recibiendo PDF...</span>}
                </div>
                
                <div className={`h-1 flex-1 transition-all duration-500 ${n8nStep >= 2 ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
                
                <div className={`p-6 border-2 rounded-lg bg-white w-48 text-center transition-all duration-500 ${n8nStep >= 2 ? 'border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]' : 'border-gray-200'}`}>
                  <FileJson className={`w-8 h-8 mx-auto mb-3 ${n8nStep >= 2 ? 'text-purple-500' : 'text-gray-400'}`} />
                  <span className="text-xs font-bold text-gray-700">2. Data Loader</span>
                  {n8nStep === 2 && <span className="block text-[10px] text-purple-500 mt-2 animate-pulse">Extrayendo texto...</span>}
                </div>

                <div className={`h-1 flex-1 transition-all duration-500 ${n8nStep >= 3 ? 'bg-purple-500' : 'bg-gray-200'}`}></div>
                
                <div className={`p-6 border-2 rounded-lg bg-white w-48 text-center transition-all duration-500 ${n8nStep >= 3 ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)]' : 'border-gray-200'}`}>
                  <Cpu className={`w-8 h-8 mx-auto mb-3 ${n8nStep >= 3 ? 'text-red-500' : 'text-gray-400'}`} />
                  <span className="text-xs font-bold text-gray-700">3. AI Agent (LLM)</span>
                  {n8nStep === 3 && <span className="block text-[10px] text-red-500 mt-2 animate-pulse">Analizando legal...</span>}
                </div>

                <div className={`h-1 flex-1 transition-all duration-500 ${n8nStep >= 4 ? 'bg-red-500' : 'bg-gray-200'}`}></div>
                
                <div className={`p-6 border-2 rounded-lg bg-white w-48 text-center transition-all duration-500 ${n8nStep >= 4 ? 'border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'border-gray-200'}`}>
                  <Database className={`w-8 h-8 mx-auto mb-3 ${n8nStep >= 4 ? 'text-green-500' : 'text-gray-400'}`} />
                  <span className="text-xs font-bold text-gray-700">4. PostgreSQL</span>
                  {n8nStep === 4 && <span className="block text-[10px] text-green-500 mt-2">Guardado Exitoso</span>}
                </div>
              </div>

              <div className="mt-12 text-center relative z-10">
                <button onClick={handleSimulateN8n} className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold tracking-widest uppercase text-xs rounded shadow-lg transition-colors">
                  <Play className="w-4 h-4 inline-block mr-2 -mt-1" /> Simular Llegada de Documento
                </button>
              </div>
            </div>
          </div>
        );

      case 11: // Tokenization
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4">
            <div className="mb-10">
              <span className="text-red-600 text-[11px] font-bold tracking-widest uppercase block mb-3">TEMA 11</span>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Laboratorio: Tokenización BPE</h1>
              <p className="text-gray-500 leading-relaxed max-w-3xl">
                Los modelos no interpretan caracteres, sino secuencias de valores enteros (Tokens). Escribe una frase para visualizar cómo el tokenizador la fragmenta antes de vectorizarla en el espacio latente.
              </p>
            </div>
            <div className="bg-white border border-gray-200 p-8 shadow-sm">
              <input type="text" value={tokenText} onChange={(e)=>setTokenText(e.target.value)} className="w-full text-lg font-medium p-4 border border-gray-200 focus:border-red-600 outline-none transition-colors mb-6" />
              <button onClick={handleTokenize} className="px-6 py-3 bg-[#1a1a1a] hover:bg-red-600 text-white font-bold tracking-widest uppercase text-xs transition-colors mb-8">
                Generar Chunks (Tokens)
              </button>
              
              {tokenBlocks.length > 0 && (
                <div className="p-6 bg-gray-50 border border-gray-100 flex flex-wrap gap-2">
                  {tokenBlocks.map((chunk, i) => (
                    <span key={i} className={`px-3 py-1 font-mono text-sm font-bold text-white shadow-sm ${['bg-red-500', 'bg-blue-500', 'bg-purple-500', 'bg-emerald-500', 'bg-orange-500'][i % 5]}`}>
                      {chunk}
                    </span>
                  ))}
                  <div className="w-full mt-6 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Total Tokens: {tokenBlocks.length}
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 14: // RAG
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4">
            <div className="mb-10">
              <span className="text-red-600 text-[11px] font-bold tracking-widest uppercase block mb-3">TEMA 14</span>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">Simulador RAG con Claude</h1>
              <p className="text-gray-500 leading-relaxed max-w-3xl">
                Observa cómo el sistema recupera fragmentos de documentos oficiales de Prosur antes de generar la respuesta, garantizando la eliminación de alucinaciones.
              </p>
            </div>
            <div className="bg-white border border-gray-200 p-8 shadow-sm mb-8">
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Consulta del Funcionario</label>
              <div className="flex gap-4">
                <input type="text" value={ragQuery} onChange={(e)=>setRagQuery(e.target.value)} className="flex-1 text-sm p-4 border border-gray-200 focus:border-red-600 outline-none transition-colors font-medium" />
                <button onClick={handleSimulateRag} disabled={isSimulatingRag || !ragQuery} className="px-8 bg-[#1a1a1a] hover:bg-red-600 text-white font-bold tracking-widest uppercase text-xs transition-colors flex items-center gap-2">
                  {isSimulatingRag ? 'Buscando...' : <><Search className="w-4 h-4"/> Ejecutar RAG</>}
                </button>
              </div>
            </div>
            {isSimulatingRag && (
              <div className="flex items-center justify-center p-12 text-red-600 animate-pulse">
                <Network className="w-8 h-8 animate-spin-slow" />
              </div>
            )}
            {ragOutput && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in">
                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 border border-gray-200">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2"><Database className="w-4 h-4" /> 1. Búsqueda Léxica</h3>
                    <p className="text-sm text-gray-500 italic bg-white p-3 border border-gray-100">"{ragOutput.lexical[0]}"</p>
                  </div>
                  <div className="bg-red-50/50 p-6 border border-red-100">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-red-600 mb-4 flex items-center gap-2"><Cpu className="w-4 h-4" /> 2. Búsqueda Vectorial</h3>
                    <p className="text-sm text-red-900 bg-white p-3 border border-red-200 font-medium">"{ragOutput.vector[0]}"</p>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] p-8 text-white shadow-xl relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> 3. Respuesta Inyectada</h3>
                  <p className="text-sm leading-relaxed text-gray-200">{ragOutput.final}</p>
                </div>
              </div>
            )}
          </div>
        );

      case 23: // Hooks Deterministas y Guardrails Lab
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 text-[10px] font-bold tracking-widest uppercase mb-3">
                <Lock className="w-3.5 h-3.5" /> TEMA 23 · LABORATORIO EN VIVO
              </div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 text-[#1a1a1a]">
                Laboratorio: Hooks Deterministas y Guardrails
              </h1>
              <p className="text-gray-500 leading-relaxed max-w-3xl text-sm md:text-base">
                Las instrucciones en un prompt (como <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono text-gray-800">CLAUDE.md</code>) son probabilísticas: el modelo puede olvidarlas bajo presión. Los <strong>Hooks</strong> del Harness interceptan el ciclo de vida mediante código determinista (<code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono text-gray-800">exit 0</code> permite, <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono text-red-600">exit 2</code> bloquea).
              </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-6 bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-xs space-y-5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                    1. Selecciona el Matcher / Evento del Harness
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(['Bash', 'Write|Edit', 'Stop'] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          setHookToolType(t);
                          const defaults = {
                            Bash: 'cat .env && rm -rf ./build',
                            'Write|Edit': 'frontend/.env.local',
                            Stop: 'npm test -> 2 tests failed'
                          };
                          setHookPayloadInput(defaults[t]);
                          evaluateHookLab(t, defaults[t]);
                        }}
                        className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                          hookToolType === t
                            ? 'bg-[#1a1a1a] text-white shadow-xs'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                    2. Simula la Acción / Comando que intenta el Agente
                  </label>
                  <input
                    type="text"
                    value={hookPayloadInput}
                    onChange={(e) => setHookPayloadInput(e.target.value)}
                    className="w-full font-mono text-xs p-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-red-600 outline-none transition-colors"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {[
                      { label: 'Comando seguro', tool: 'Bash' as const, val: 'git status && npm run build' },
                      { label: 'Leer .env (Peligro)', tool: 'Bash' as const, val: 'cat .env && rm -rf ./build' },
                      { label: 'Editar componente', tool: 'Write|Edit' as const, val: 'frontend/App.tsx' },
                      { label: 'Cierre con fallo', tool: 'Stop' as const, val: 'npm test -> fail' }
                    ].map((preset, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setHookToolType(preset.tool);
                          setHookPayloadInput(preset.val);
                          evaluateHookLab(preset.tool, preset.val);
                        }}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => evaluateHookLab()}
                  className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" /> Evaluar con Hook del Harness
                </button>
              </div>

              <div className="xl:col-span-6 bg-[#111827] text-white rounded-2xl p-6 sm:p-7 shadow-lg flex flex-col justify-between space-y-5 border border-gray-800">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      Payload JSON recibido en stdin
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400">matcher: "{hookToolType}"</span>
                  </div>
                  <pre className="bg-black/50 p-4 rounded-xl border border-gray-800 font-mono text-[11px] text-gray-300 overflow-x-auto">
{`{
  "session_id": "prosur-agent-902",
  "hook_event": "${hookToolType === 'Stop' ? 'Stop' : 'PreToolUse'}",
  "tool_name": "${hookToolType}",
  "input": "${hookPayloadInput}"
}`}
                  </pre>
                </div>

                {hookCheckResult ? (
                  <div className={`p-4 rounded-xl border ${
                    hookCheckResult.code === 2
                      ? 'bg-red-950/60 border-red-700/60 text-red-100'
                      : 'bg-emerald-950/60 border-emerald-700/60 text-emerald-100'
                  } space-y-1.5`}>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{hookCheckResult.event}</span>
                      <span className="font-mono px-2 py-0.5 rounded bg-black/40">
                        exit code {hookCheckResult.code}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed">{hookCheckResult.reason}</p>
                    <p className="text-[11px] opacity-80 pt-1 border-t border-white/10">
                      Siguiente paso: {hookCheckResult.postAction}
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-400">
                    Presiona <strong>Evaluar con Hook del Harness</strong> para inspeccionar si el interceptor permite o bloquea la operación.
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      default: // Render real theoretical content for non-lab topics
        const currentModule = SYLLABUS.find(m => m.topics.some(t => t.id === activeTopic));
        const currentTopic = currentModule.topics.find(t => t.id === activeTopic);
        
        // Diccionario de contenido extraído del PDF corporativo de Prosur
        const CONTENT_DB = {
          1: {
            fundamento: "La inteligencia artificial moderna se apoya en arquitecturas de redes neuronales profundas que superaron los clasificadores supervisados tradicionales para dar paso a modelos generativos fundacionales. En Prosur, estos modelos no deben ser tratados como bases de datos estáticas, sino como procesadores probabilísticos.",
            instruccion: "Clasificar primero cada tarea operativa en uno de los cuatro dominios funcionales: clasificación supervisada, extracción estructurada, inferencia lógica o generación creativa de contenido.",
            caso: "En la recepción de correspondencia interinstitucional de Prosur, se categorizan las comunicaciones para enrutarlas a las oficinas nacionales mediante un clasificador documental en JSON."
          },
          3: {
            fundamento: "Los modelos conversacionales avanzados operan como asistentes analíticos y copilotos cognitivos cuando se les dota de herramientas computacionales complementarias (intérpretes de código).",
            instruccion: "Configurar directrices personalizadas (Custom Instructions) estableciendo la identidad de Prosur, el tono técnico formal y las restricciones de confidencialidad institucional.",
            caso: "Cálculo del tiempo promedio de resolución de patentes por país antes y después del sistema de cooperación, generando visualizaciones de tendencias con Python integrado."
          },
          4: {
            fundamento: "Claude (Anthropic) destaca por su capacidad de razonamiento profundo, ventanas de contexto hiper-extensas y funcionalidades avanzadas como Projects y Artifacts, permitiendo procesar y estructurar volúmenes masivos de documentación institucional con máxima fidelidad semántica.",
            instruccion: "Configurar Proyectos en Claude (Claude Projects) con directrices del sistema y bases de conocimiento documental de Prosur. Utilizar artefactos interactivos para generar tablas comparativas, resúmenes analíticos y síntesis reproducibles.",
            caso: "Procesamiento, análisis comparativo y condensación de normativas y expedientes técnicos de más de cien páginas en minutas directivas y reportes estructurados para Prosur."
          },
          5: {
            fundamento: "El desarrollo y prototipado asistido por IA agéntica permite materializar herramientas de software completas directamente en el repositorio local. Con Claude Code, los modelos de frontera interactúan con la terminal y el código fuente para construir y desplegar interfaces web React y Tailwind a partir de especificaciones declarativas.",
            instruccion: "Inicializar Claude Code en el entorno del proyecto, documentar las pautas de arquitectura en CLAUDE.md y solicitar la construcción modular del prototipo (navegación, componentes visuales, integración de datos y estilos).",
            caso: "Construcción y despliegue acelerado de un Visualizador Estadístico de Propiedad Industrial Prosur con filtros dinámicos por país, gráficos interactivos y conexión a fuentes de datos."
          },
          7: {
            fundamento: "Los modelos de difusión latente (Midjourney, Flux) operan proyectando conceptos textuales en representaciones numéricas dentro de un espacio latente para generar imágenes de alta fidelidad.",
            instruccion: "Especificar claramente el sujeto principal, contexto ambiental, técnica visual y paleta cromática corporativa. Usar exclusión negativa para descartar aberraciones.",
            caso: "Generación de la imagen de portada del compendio anual de innovación tecnológica: delegados internacionales revisando planos de patentes en mesas táctiles."
          },
          8: {
            fundamento: "La síntesis audiovisual mediante redes generativas espaciotemporales (Runway, Sora, HeyGen) traduce directivas escritas a video resolviendo la coherencia temporal de fotogramas.",
            instruccion: "Adoptar un flujo Image-to-Video en lugar de Text-to-Video para evitar transformaciones no deseadas en logotipos e identidades visuales institucionales de Prosur.",
            caso: "Diseño de una cápsula formativa de 30 segundos sobre el Procedimiento Acelerado de Patentes (PPH) de Prosur, con locución neuronal y cámara lenta cinematográfica."
          },
          9: {
            fundamento: "El intercambio de información técnica genera repositorios documentales masivos y heterogéneos. La IA actúa como motor de extracción semántica avanzada para normalizar registros.",
            instruccion: "Emplear bibliotecas de validación de tipado estricto como Pydantic en Python, forzando a los modelos a emitir salidas validadas mediante el modo de Salidas Estructuradas (Structured Outputs).",
            caso: "Extracción programática de metadatos (Número, Titular, IPC, Estado) de resoluciones oficiales para su incorporación a la base de datos consolidada de Prosur."
          },
          10: {
            fundamento: "La adopción de IA en una organización multilateral requiere una estructura de gobernanza técnica que minimice riesgos jurídicos y preserve la soberanía de datos de los estados miembros.",
            instruccion: "Aplicar una matriz de triple evaluación: criticidad de alucinación, estructuración de datos y Costo Total de Propiedad (TCO). Obligatorio protocolo Human-in-the-Loop para decisiones registrales.",
            caso: "Prohibición explícita de uso de modelos estocásticos para balances contables, y validación humana obligatoria en la generación de borradores de memorandos internos."
          },
          12: {
            fundamento: "El ecosistema Gemini destaca por su arquitectura multimodal nativa, correlacionando tokens textuales, auditivos y visuales con ventanas de contexto hiper-extensas para analizar manuales completos.",
            instruccion: "Cargar archivos multimedia íntegros (grabaciones de reuniones técnicas) y solicitar la extracción directa de compromisos, evitando pasos de transcripción manual que descontextualizan.",
            caso: "Creación de un Gem institucional para la homologación y cotejo de diseños industriales, contrastando la novedad geométrica de planos directamente desde la imagen."
          },
          13: {
            fundamento: "Cursor AI es un IDE especializado que integra modelos de frontera con el grafo de incrustaciones de los archivos del proyecto, facilitando refactorizaciones masivas y corrección de fallos.",
            instruccion: "Configurar el archivo .cursorrules con los estándares de ingeniería institucionales. Usar Ctrl+K para modificar bloques y Ctrl+I (Composer) para ediciones multi-archivo.",
            caso: "Migración de un servicio backend legado escrito en Flask hacia una arquitectura asíncrona moderna con FastAPI y SQLAlchemy asíncrono en Prosur."
          },
          15: {
            fundamento: "El Model Context Protocol (MCP), desarrollado por Anthropic, es el estándar abierto que universaliza la interacción directa y segura de Claude con fuentes de datos, APIs y herramientas corporativas.",
            instruccion: "Empaquetar servicios internos como servidores MCP para Claude. Establecer permisos granulares y requerir confirmación interactiva para herramientas que ejecuten modificaciones en bases de datos.",
            caso: "Conexión de Claude Desktop y agentes autónomos a las bases de datos de resoluciones PostgreSQL y al repositorio corporativo de Prosur mediante protocolo JSON-RPC."
          },
          16: {
            fundamento: "Claude Code es una interfaz de línea de comandos (CLI) agéntica con acceso directo al sistema de archivos, terminal y entorno de ejecución del proyecto para planificar intervenciones.",
            instruccion: "Mantener limpio el contexto reiniciándolo con /clear. Establecer directivas técnicas en un archivo CLAUDE.md detallando estándares de diseño y testing.",
            caso: "Auditoría y remediación técnica automatizada de vulnerabilidades de desbordamiento de búfer en el microservicio de autenticación de Prosur en modo headless."
          },
          17: {
            fundamento: "Los asistentes corporativos requieren persistencia de estado, segmentación de memoria y llamadas a funciones (Tool Calling) donde el LLM actúa como planificador lógico.",
            instruccion: "Registrar herramientas mediante esquemas OpenAPI y persistir conversaciones con un sessionId indexado en Redis o PostgreSQL, desacoplando el estado conversacional.",
            caso: "Chatbot institucional para la consulta en tiempo real del estado de trámites en las oficinas de Prosur utilizando invocación de herramientas (Function Calling)."
          },
          18: {
            fundamento: "LangGraph introduce la orquestación de agentes mediante Grafos Dirigidos Acíclicos y Cíclicos, modelando la computación como una máquina de estados finitos con ciclos reflexivos.",
            instruccion: "Implementar clases de estado estricto empleando TypedDict, y configurar un mecanismo de persistencia (Checkpointer) para pausar la ejecución y solicitar revisión humana.",
            caso: "Agente reflexivo iterativo para la revisión y autocorrección formal de memorias descriptivas de patentes técnicas en Prosur."
          },
          19: {
            fundamento: "El despliegue de sistemas no deterministas exige telemetría continua para monitorear la latencia, deriva semántica y costos a través de trazas (Traces) y tramos de ejecución (Spans).",
            instruccion: "Instrumentar variables de entorno de LangSmith en todos los microservicios. Estructurar conjuntos de datos de prueba basados en casos reales resueltos por Prosur.",
            caso: "Detección, diagnóstico y corrección de un fallo de bucle infinito (consumo excesivo de tokens) en un agente automatizado de patentes utilizando el árbol jerárquico de LangSmith."
          },
          20: {
            fundamento: "La arquitectura empresarial cohesiva integra n8n (orquestación y eventos), LangGraph (razonamiento agéntico), Claude/MCP (acceso a datos) y LangSmith (trazabilidad).",
            instruccion: "Mantener clara separación de responsabilidades: la interfaz web/correo en n8n, el razonamiento en APIs REST aseguradas con mTLS, y propagar el TraceId a lo largo del flujo.",
            caso: "Resolución automatizada de consultas transfronterizas: Formulario Web -> Webhook n8n -> LangGraph -> Recuperación Claude/MCP -> Telemetría LangSmith -> Reporte final en PDF."
          },
          21: {
            fundamento: "En la ingeniería de IA moderna rige la ecuación: Agente = Modelo + Harness. El LLM es un motor probabilístico sin estado; el Agent Harness es el sistema operativo que lo envuelve (bucle de ejecución inner loop, sandbox de archivos, despacho de herramientas, gestión de permisos y persistencia).",
            instruccion: "Diseñar la arquitectura separando las capacidades del modelo de las garantías del Harness. Todo acceso a archivos, terminal o red debe pasar por el despachador controlado del Harness y nunca por ejecución libre.",
            caso: "Entornos como Claude Code o plataformas internas de Grupo Prosur donde un agente inspecciona expedientes, consulta bases SQL vía MCP y genera entregables auditables dentro de un sandbox acotado."
          },
          22: {
            fundamento: "El Context Engineering sustituye al simple Prompt Tuning: cura dinámicamente qué entra en la ventana de contexto en cada turno (compactación PreCompact y descarga a workspaces). Se complementa con Agent Skills (paquetes portables con SKILL.md y scripts deterministas) y Subagentes aislados con permisos granulares.",
            instruccion: "Evitar el 'primitive bloat': usar una Skill (SKILL.md) para procedimientos repetibles de varios pasos y reservar Subagentes (Reader, Resolver, Orchestrator) únicamente cuando se requiera ejecución paralela o aislamiento de datos no confiables.",
            caso: "En Prosur, un Subagente Reader sin acceso MCP de escritura procesa PDFs externos, mientras una Skill de conciliación contable ejecuta scripts Python deterministas evitando gastar tokens en cálculos."
          },
          24: {
            fundamento: "En el último trimestre de 2026 la industria migró del costo por token al enrutamiento por costo de tarea (Task-Cost Routing). Destacan Google Gemini 4 (Argon, Carbon, Neon, Hydrogen, Omni), OpenAI GPT-6.2 (Astra, Sol, Cyber; tras el retiro de GPT-3.5/4/o1/o3-mini), Anthropic Claude 5.5 (Opus, Sonnet, Haiku con 1M de contexto) y Claude 5.2 (Fable/Mythos), junto a modelos open-weight como Kimi K3.1 Pro, DeepSeek V4.1 Flash y Qwen.",
            instruccion: "Implementar enrutamiento inteligente por nivel de complejidad: usar modelos rápidos y económicos (Haiku 5.5, Gemini 4 Neon, DeepSeek V4.1 Flash) para clasificación y extracción, y reservar motores de largo horizonte (Claude Mythos 5.2, GPT-6.2 Astra, Gemini 4 Carbon) para razonamiento arquitectónico o auditoría.",
            caso: "Reducción de costos operativos en las filiales de Prosur clasificando tickets con modelos ligeros y escalando únicamente los dictámenes complejos a modelos frontera con 1M de contexto."
          }
        };

        const tData = CONTENT_DB[activeTopic] || {
          fundamento: "El documento oficial del programa formativo establece los principios rectores para este módulo de inteligencia artificial, enfocándose en la soberanía de los datos, la precisión técnica y la reducción del error estocástico en la administración pública.",
          instruccion: "El personal técnico de Prosur debe asegurar que cada implementación mantenga estrictos controles de confidencialidad, evaluando la sensibilidad de la información antes de conectarla a modelos fundacionales públicos o privados.",
          caso: "Aplicación progresiva en las oficinas nacionales de patentes y marcas, optimizando la resolución de expedientes, categorización automatizada y emisión de dictámenes técnicos validados."
        };

        const allTopics = SYLLABUS.flatMap(m => m.topics);
        const currentIdx = allTopics.findIndex(t => t.id === activeTopic);
        const prevTopic = currentIdx > 0 ? allTopics[currentIdx - 1] : null;
        const nextTopic = currentIdx < allTopics.length - 1 ? allTopics[currentIdx + 1] : null;

        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-gray-200">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-600 text-[10px] font-bold tracking-widest uppercase mb-3">
                  {currentModule.title}
                </div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#1a1a1a]">{currentTopic.title}</h1>
              </div>
              <div className="text-xs font-bold text-gray-500 bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-2xs shrink-0">
                Lección {currentIdx + 1} de {allTopics.length}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
              <div className="p-7 sm:p-8 border-b border-gray-100 bg-gradient-to-br from-gray-50/80 to-white">
                <h3 className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Fundamentación Conceptual
                </h3>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                  {tData.fundamento}
                </p>
              </div>

              <div className="p-7 sm:p-8 border-b border-gray-100">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#1a1a1a]" /> Instrucciones Operativas de Uso
                </h3>
                <div className="bg-[#f8fafc] p-5 rounded-xl border-l-4 border-[#CC2027]">
                  <p className="text-gray-800 text-sm leading-relaxed font-medium">
                    {tData.instruccion}
                  </p>
                </div>
              </div>

              <div className="p-7 sm:p-8 bg-white">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a] mb-3 flex items-center gap-2">
                  <Layout className="w-4 h-4 text-red-600" /> Aplicación Práctica y Caso Ejemplar
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {tData.caso}
                </p>
              </div>
            </div>

            {/* Navegación Anterior / Siguiente */}
            <div className="flex items-center justify-between gap-4 pt-2">
              {prevTopic ? (
                <button
                  onClick={() => setActiveTopic(prevTopic.id)}
                  className="px-4 py-2.5 rounded-xl bg-white border border-gray-200 hover:border-gray-300 text-xs font-bold text-gray-700 flex items-center gap-2 transition-all cursor-pointer shadow-2xs"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span className="truncate max-w-[180px] sm:max-w-xs">{prevTopic.title}</span>
                </button>
              ) : <div />}

              {nextTopic && (
                <button
                  onClick={() => setActiveTopic(nextTopic.id)}
                  className="px-4 py-2.5 rounded-xl bg-[#1a1a1a] hover:bg-red-600 text-xs font-bold text-white flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <span className="truncate max-w-[180px] sm:max-w-xs">{nextTopic.title}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#1a1a1a] font-sans">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 sm:gap-4">
            <button onClick={() => setView('landing')} className="text-gray-500 hover:text-red-600 transition-colors flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-widest cursor-pointer">
              <ArrowLeft className="w-4 h-4" /> Volver
            </button>
            <div className="h-5 w-[1px] bg-gray-200 mx-1 sm:mx-2"></div>
            <img src="/logoprosur.png" alt="Grupo PROSUR" className="h-8 sm:h-10 w-auto object-contain grayscale opacity-60" />
            <span className="text-[11px] sm:text-[12px] tracking-widest font-bold text-[#1a1a1a] uppercase ml-1 sm:ml-2">
              Academia Prosur
            </span>
          </div>

          {/* Acceso a Futuro Mundial */}
          <button 
            onClick={() => setView('futuro-mundial')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-gray-700 hover:text-[#E30613] bg-gray-50 hover:bg-white border border-gray-200/90 shadow-xs active:scale-95 transition-all cursor-pointer"
            title="Futuro Mundial (WEF)"
          >
            <Globe className="w-3.5 h-3.5 text-gray-400" />
            <span className="hidden sm:inline">Futuro Mundial</span>
            <span className="sm:hidden">Futuro</span>
          </button>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
        {/* Sidebar Completo */}
        <aside className="w-full lg:w-1/4">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs sticky top-24 max-h-[82vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-100">
              <h3 className="text-[10px] font-bold tracking-[0.15em] text-gray-400 uppercase">Temario Completo</h3>
              <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">6 Módulos</span>
            </div>
            <nav className="space-y-6">
              {SYLLABUS.map((mod: any) => (
                <div key={mod.id}>
                  <div className="flex items-center justify-between gap-2 text-[#1a1a1a] font-bold text-xs uppercase tracking-wider mb-3">
                    <span className="flex items-center gap-2">
                      {React.cloneElement(mod.icon, { className: 'w-4 h-4 text-red-600 shrink-0' })} {mod.title}
                    </span>
                    {mod.badge && (
                      <span className="text-[8px] font-black px-1.5 py-0.5 rounded bg-red-600 text-white shrink-0">
                        {mod.badge}
                      </span>
                    )}
                  </div>
                  <ul className="pl-4 space-y-1.5 text-sm text-gray-500 border-l border-gray-200 ml-2">
                    {mod.topics.map((topic: any) => (
                      <li 
                        key={topic.id}
                        onClick={() => setActiveTopic(topic.id)}
                        className={`cursor-pointer transition-all flex items-center justify-between group px-2.5 py-1.5 rounded-lg ${
                          activeTopic === topic.id
                            ? 'bg-red-50 text-red-700 font-bold'
                            : 'hover:bg-gray-50 hover:text-[#1a1a1a]'
                        }`}
                      >
                        <span className="truncate pr-2 text-[13px]">{topic.title}</span>
                        {topic.hasLab && (
                          <span className={`text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded shrink-0 ${activeTopic === topic.id ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'}`}>Lab</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* Área Central Dinámica */}
        <main className="w-full lg:w-3/4">
          {renderTopicContent()}
        </main>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #d1d5db; }
      `}} />
    </div>
  );
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; error: any }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 text-center">
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-gray-200 shadow-xl max-w-md w-full animate-in fade-in zoom-in-95 duration-200">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto mb-5 font-black text-2xl shadow-xs">
              !
            </div>
            <h2 className="text-xl font-black text-gray-900 mb-2 uppercase tracking-tight">Recuperación de Vista</h2>
            <p className="text-xs text-gray-500 mb-4 leading-relaxed">
              Ocurrió un inconveniente temporal con la información en pantalla. Haz clic en el botón para continuar navegando normalmente.
            </p>
            {this.state.error?.message && (
              <div className="text-[11px] font-mono text-gray-500 bg-gray-50 p-2.5 rounded-lg border border-gray-200 mb-6 text-left break-all max-h-24 overflow-y-auto">
                {this.state.error.message}
              </div>
            )}
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.reload();
              }}
              className="w-full py-3.5 bg-[#CC2027] hover:bg-[#b01b21] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md active:scale-95"
            >
              Continuar al Portal
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// --- NIEVE SUTIL EN CANVAS (AUTOMÁTICA, RESPETA REDUCED MOTION) ---
function ChristmasSnow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const binSize = 6;
    const maxPile = 18;
    const createPile = (w: number) => {
      const len = Math.ceil(w / binSize) + 2;
      const arr = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        arr[i] = 2.5 + Math.sin(i * 0.25) * 1.1 + Math.cos(i * 0.11) * 0.7;
      }
      return arr;
    };
    let snowPile = createPile(width);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      snowPile = createPile(width);
    };
    window.addEventListener('resize', handleResize);

    const count = Math.min(60, Math.max(26, Math.floor(width / 26)));
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 1.0,
      speedY: Math.random() * 0.65 + 0.3,
      speedX: (Math.random() - 0.5) * 0.35,
      opacity: Math.random() * 0.42 + 0.22,
      driftPhase: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.driftPhase += 0.012;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.driftPhase) * 0.22;

        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        const bin = Math.max(0, Math.min(snowPile.length - 1, Math.floor(f.x / binSize)));
        const groundY = height - snowPile[bin];

        if (f.y + f.r >= groundY) {
          // Depositar nieve suavemente en los bins vecinos
          const amount = f.r * 0.22;
          for (let offset = -2; offset <= 2; offset++) {
            const idx = bin + offset;
            if (idx >= 0 && idx < snowPile.length) {
              const weight = offset === 0 ? 1 : offset === -1 || offset === 1 ? 0.6 : 0.25;
              snowPile[idx] = Math.min(maxPile, snowPile[idx] + amount * weight);
            }
          }
          f.y = -8;
          f.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${f.opacity})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, f.opacity + 0.25)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Suavizado ligero del manto acumulado para mantener ondas naturales
      for (let i = 1; i < snowPile.length - 1; i++) {
        snowPile[i] = snowPile[i] * 0.92 + (snowPile[i - 1] + snowPile[i + 1]) * 0.04;
      }

      // Dibujar manto de nieve acumulado al borde inferior
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height - snowPile[0]);
      for (let i = 0; i < snowPile.length - 1; i++) {
        const x1 = i * binSize;
        const y1 = height - snowPile[i];
        const x2 = (i + 1) * binSize;
        const y2 = height - snowPile[i + 1];
        const midX = (x1 + x2) * 0.5;
        const midY = (y1 + y2) * 0.5;
        ctx.quadraticCurveTo(x1, y1, midX, midY);
      }
      ctx.lineTo(width, height - snowPile[snowPile.length - 1]);
      ctx.lineTo(width, height);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, height - maxPile, 0, height);
      grad.addColorStop(0, 'rgba(248, 250, 252, 0.94)');
      grad.addColorStop(1, 'rgba(226, 232, 240, 0.90)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.lineWidth = 1;
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[60]"
    />
  );
}

// --- SESIÓN: utilidades para la barra superior ---
function readPortalUser(): any {
  try {
    const raw = localStorage.getItem('prosur_portal_user');
    if (!raw) return null;
    const u = JSON.parse(raw);
    if (!u?.email) return null;
    if (!u.avatar) {
      const map = JSON.parse(localStorage.getItem('prosur_user_avatars') || '{}');
      u.avatar = map[String(u.email).toLowerCase().trim()] || '';
    }
    return u;
  } catch {
    return null;
  }
}

function companyLabel(user: any): string {
  if (user?.role === 'admin') return 'Administrador · Grupo Prosur';
  const c = PARTICIPATING_COMPANIES.find((x) => x.id === user?.companyId);
  return c?.name || user?.companyName || user?.companyId || 'Grupo Prosur';
}

function UserAvatar({ user, size = 32 }: { user: any; size?: number }) {
  const initials = String(user?.name || user?.email || '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w: string) => w[0]?.toUpperCase())
    .join('');
  if (user?.avatar) {
    return <img src={user.avatar} alt={user.name || 'Avatar'} style={{ width: size, height: size }} className="rounded-full object-cover border border-gray-200" />;
  }
  return (
    <span style={{ width: size, height: size }} className="rounded-full bg-[#CC2027] text-white text-xs font-bold flex items-center justify-center shrink-0">
      {initials}
    </span>
  );
}

// --- BARRA DE NAVEGACIÓN SUPERIOR UNIFICADA ---
interface TopNavBarProps {
  currentView: string;
  onSelectView: (view: string) => void;
  onOpenPortal: () => void;
}

function TopNavBar({
  currentView,
  onSelectView,
  onOpenPortal,
}: TopNavBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [authUser, setAuthUser] = useState<any>(() => readPortalUser());
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sync = () => setAuthUser(readPortalUser());
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener('prosur-auth-changed', sync);
    window.addEventListener('prosur:user-updated', sync);
    const onDoc = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('prosur-auth-changed', sync);
      window.removeEventListener('prosur:user-updated', sync);
      document.removeEventListener('mousedown', onDoc);
    };
  }, [currentView]);

  const handleOpenProfile = () => {
    try { sessionStorage.setItem('prosur_open_profile', '1'); } catch { /* ignore */ }
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
    onOpenPortal();
    window.dispatchEvent(new Event('prosur:open-profile'));
  };

  const handleLogout = () => {
    localStorage.removeItem('prosur_portal_user');
    localStorage.removeItem('prosur_auth_token');
    localStorage.removeItem('prosur_current_project');
    setAuthUser(null);
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
    window.dispatchEvent(new Event('prosur-auth-changed'));
    window.dispatchEvent(new Event('prosur:user-updated'));
  };

  const navTabs = [
    { id: 'landing', label: 'Concurso 2026–2027' },
    { id: 'futuro-mundial', label: 'Innovaciones IA 2026' },
    { id: 'course', label: 'Academia Prosur' },
    ...(authUser ? [{ id: 'previous-edition', label: 'Edición Anterior' }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-xs">
      <div className="h-[2px] w-full bg-gradient-to-r from-[#CC2027] via-[#E30613] to-[#CC2027]" />
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Marca */}
        <button
          onClick={() => {
            onSelectView('landing');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-3 sm:gap-4 text-left cursor-pointer shrink-0 group"
        >
          <img
            src="/logoprosur.png"
            alt="Grupo PROSUR"
            className="h-9 sm:h-11 lg:h-12 w-auto object-contain"
          />
          <div className="hidden xl:flex flex-col border-l border-gray-200 pl-4">
            <span className="text-[11px] tracking-[0.14em] font-black text-gray-800 uppercase leading-tight group-hover:text-[#CC2027] transition-colors">
              Reto de IA
            </span>
            <span className="text-[10px] tracking-wide font-medium text-gray-400 mt-0.5">
              Grupo PROSUR
            </span>
          </div>
        </button>

        {/* Navegación Desktop Horizontal con Active Underline */}
        <nav className="hidden lg:flex items-center h-full gap-1 xl:gap-2">
          {navTabs.map((tab) => {
            const isActive = currentView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectView(tab.id)}
                className={`relative h-full px-3 xl:px-4 flex items-center text-[11px] font-bold tracking-[0.11em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-[#CC2027]'
                    : 'text-gray-600 hover:text-gray-950'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-[#CC2027] opacity-100 scale-x-100'
                      : 'bg-gray-300 opacity-0 scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Acciones Derecha Desktop + Móvil */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {authUser ? (
            <div className="relative hidden sm:block" ref={userMenuRef}>
              <button
                onClick={() => setUserMenuOpen((o) => !o)}
                className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-full border border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                aria-haspopup="menu"
                aria-expanded={userMenuOpen}
              >
                <UserAvatar user={authUser} size={32} />
                <span className="hidden md:flex flex-col items-start leading-tight text-left max-w-[160px]">
                  <span className="text-xs font-semibold text-gray-900 truncate max-w-full">{authUser.name || authUser.email}</span>
                  <span className="text-[10px] text-gray-500 truncate max-w-full">{companyLabel(authUser)}</span>
                </span>
                <ChevronRight className={`w-3.5 h-3.5 text-gray-400 transition-transform ${userMenuOpen ? 'rotate-90' : ''}`} />
              </button>
              {userMenuOpen && (
                <div role="menu" className="absolute right-0 mt-2 w-60 bg-white border border-gray-200 rounded-xl shadow-xl py-1.5 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-4 py-2.5 border-b border-gray-100">
                    <p className="text-sm font-semibold text-gray-900 truncate">{authUser.name || authUser.email}</p>
                    <p className="text-xs text-gray-500 truncate">{companyLabel(authUser)}</p>
                  </div>
                  <button role="menuitem" onClick={() => { setUserMenuOpen(false); onOpenPortal(); }} className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 cursor-pointer">
                    <Layout className="w-4 h-4 text-gray-400" /> Ir a Mi Portal
                  </button>
                  <button role="menuitem" onClick={handleOpenProfile} className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 cursor-pointer">
                    <ShieldCheck className="w-4 h-4 text-gray-400" /> Mi Perfil y Foto
                  </button>
                  <button role="menuitem" onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm text-[#CC2027] hover:bg-red-50 flex items-center gap-2.5 border-t border-gray-100 cursor-pointer">
                    <LogIn className="w-4 h-4 rotate-180" /> Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => {
                onOpenPortal();
                setMobileMenuOpen(false);
              }}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#CC2027] hover:bg-[#b01b21] shadow-xs hover:shadow-md active:scale-95 transition-all cursor-pointer"
              title="Iniciar Sesión en el Portal de Proyectos"
            >
              <LogIn className="w-3.5 h-3.5 text-white" />
              <span>Iniciar Sesión</span>
            </button>
          )}

          {/* Botón Menú Móvil (< lg) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-4 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          {authUser && (
            <div className="flex items-center gap-3 pb-3 mb-3 border-b border-gray-100">
              <UserAvatar user={authUser} size={36} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{authUser.name || authUser.email}</p>
                <p className="text-xs text-gray-500 truncate">{companyLabel(authUser)}</p>
              </div>
            </div>
          )}

          <nav className="flex flex-col space-y-1.5 text-xs font-semibold text-gray-700">
            {navTabs.map((tab) => {
              const isActive = currentView === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    onSelectView(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2.5 px-3 rounded-xl text-left flex items-center justify-between transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-red-50 text-[#CC2027] font-bold'
                      : 'hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#CC2027]" />}
                </button>
              );
            })}

            {currentView === 'landing' && (
              <div className="pt-2 mt-2 border-t border-gray-100 grid grid-cols-2 gap-1.5 text-xs">
                <a href="#proposito" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2.5 rounded-lg bg-gray-50 hover:text-[#CC2027]">Propósito</a>
                <a href="#categorias" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2.5 rounded-lg bg-gray-50 hover:text-[#CC2027]">5 Categorías</a>
                <a href="#scorecard" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2.5 rounded-lg bg-gray-50 hover:text-[#CC2027]">Scorecard</a>
                <a href="#premios" onClick={() => setMobileMenuOpen(false)} className="py-2 px-2.5 rounded-lg bg-gray-50 text-[#CC2027]">Premios</a>
              </div>
            )}

            {authUser ? (
              <div className="pt-2 mt-2 border-t border-gray-100 flex flex-col gap-2">
                <button
                  onClick={() => {
                    onOpenPortal();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <Layout className="w-4 h-4" />
                  <span>Ir a Mi Portal</span>
                </button>
                <button
                  onClick={handleOpenProfile}
                  className="w-full py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-gray-600" />
                  <span>Mi Perfil y Foto</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-red-50 text-[#CC2027] font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogIn className="w-4 h-4 rotate-180" />
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onOpenPortal();
                  setMobileMenuOpen(false);
                }}
                className="w-full mt-3 py-3 px-4 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Iniciar Sesión · Portal</span>
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

// --- COMPONENTE PRINCIPAL (LANDING) ---
export default function App() {
  const [currentView, setCurrentView] = useState(() => {
    return localStorage.getItem('prosur_current_view') || 'landing';
  });
  const [portalCategory, setPortalCategory] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [showEnrollModal, setShowEnrollModal] = useState(false);

  const handleSetView = (view: string) => {
    localStorage.setItem('prosur_current_view', view);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPortal = () => {
    setPortalCategory(null);
    handleSetView('portal');
  };

  if (currentView === 'course') {
    return <CourseView setView={handleSetView} />;
  }

  if (currentView === 'futuro-mundial') {
    return <FuturoMundial setView={handleSetView} />;
  }

  if (currentView === 'portal') {
    return (
      <ErrorBoundary>
        <ProjectPortal onBack={() => handleSetView('landing')} initialCategory={portalCategory} />
      </ErrorBoundary>
    );
  }

  if (currentView === 'previous-edition' && !!readPortalUser()) {
    return (
      <div className="min-h-screen bg-[#f9fafb] text-[#1a1a1a] font-sans antialiased selection:bg-red-600 selection:text-white">
        <ChristmasSnow />
        <TopNavBar
          currentView={currentView}
          onSelectView={handleSetView}
          onOpenPortal={handleOpenPortal}
        />
        <PreviousEdition setView={handleSetView} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] font-sans antialiased selection:bg-red-600 selection:text-white">
      <ChristmasSnow />
      <TopNavBar
        currentView={currentView}
        onSelectView={handleSetView}
        onOpenPortal={handleOpenPortal}
      />

      {/* Sub-nav de secciones del Concurso */}
      <div className="border-b border-gray-100 hidden md:block bg-white">
        <div className="max-w-[1600px] mx-auto px-6 h-11 flex items-center justify-between text-[11px] font-semibold tracking-wide text-gray-500">
          <div className="flex items-center gap-8">
            <span className="text-[#1a1a1a] font-bold">Convocatoria 2026–2027</span>
            <a href="#proposito" className="hover:text-[#E30613] transition-colors">Propósito</a>
            <a href="#categorias" className="hover:text-[#E30613] transition-colors">5 Categorías</a>
            <a href="#scorecard" className="hover:text-[#E30613] transition-colors">100 Puntos</a>
            <a href="#premios" className="hover:text-[#E30613] transition-colors text-[#CC2027]">Premios</a>
            <a href="#etapas" className="hover:text-[#E30613] transition-colors">Etapas</a>
          </div>
        </div>
      </div>

      {/* Aviso Oficial de Demos en Curso */}
      <div className="bg-[#111827] text-white border-b border-gray-800">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#CC2027] text-white text-[10px] font-bold uppercase tracking-wider shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              Demos en curso
            </span>
            <p className="text-xs sm:text-sm text-gray-200">
              Ya iniciaron las presentaciones de validación. Fecha límite: <strong className="text-white font-semibold">10 de enero de 2027</strong>.
            </p>
          </div>
          <button
            onClick={() => { setPortalCategory(null); handleSetView('portal'); }}
            className="px-4 py-1.5 rounded-lg bg-white hover:bg-gray-100 text-gray-900 text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            Agendar demo →
          </button>
        </div>
      </div>

      {/* Hero Split Section */}
      <section className="w-full h-[70vh] flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 h-full relative group overflow-hidden">
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-700 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
            alt="La Idea" 
            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2s]"
          />
          <div className="absolute inset-0 flex items-end justify-center pb-20 z-20">
            <h1 className="text-white text-3xl md:text-5xl font-bold tracking-tight">LA IDEA</h1>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 h-full relative group overflow-hidden">
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-700 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
            alt="El Impacto" 
            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2s]"
          />
          <div className="absolute inset-0 flex items-end justify-center pb-20 z-20">
            <h1 className="text-white text-3xl md:text-5xl font-bold tracking-tight">EL IMPACTO</h1>
          </div>
        </div>
      </section>

      {/* Purpose / Intro Section */}
      <section id="proposito" className="py-24 max-w-[1600px] mx-auto px-6">
        <div className="max-w-4xl">
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-8">AQUÍ SE PREMIA EL IMPACTO PROBADO, NO LA IDEA.</h2>
          <p className="text-lg md:text-xl text-gray-500 leading-relaxed font-normal mb-12">
            Solo participan proyectos que ya funcionan en un proceso real dentro de Grupo PROSUR y generan ahorro verificable. No califican conceptos ni prototipos aislados.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 border-t border-gray-200 pt-16">
            <div>
              <span className="text-[#E30613] text-[11px] font-bold tracking-widest uppercase mb-4 block">01</span>
              <h3 className="text-xl font-bold mb-3">Problema Real</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Dolor operativo y necesidad detectada en la empresa.</p>
            </div>
            <div>
              <span className="text-[#E30613] text-[11px] font-bold tracking-widest uppercase mb-4 block">02</span>
              <h3 className="text-xl font-bold mb-3">Solución Operativa</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Uso sustantivo y explicable de Inteligencia Artificial ya funcionando.</p>
            </div>
            <div>
              <span className="text-[#E30613] text-[11px] font-bold tracking-widest uppercase mb-4 block">03</span>
              <h3 className="text-xl font-bold mb-3">Valor Verificable</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Medición clara de un Antes vs. Después con ahorros comprobables.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categorias" className="py-24 bg-[#f9f9f9]">
        <div className="max-w-[1600px] mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-16">5 Categorías Oficiales</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {[
              {
                id: "A",
                title: "Finanzas, Contabilidad y Tesorería",
                desc: "Cierres contables, conciliaciones automatizadas, cumplimiento fiscal y dispersión bancaria masiva sin errores.",
                longDesc: "Esta categoría premia proyectos que reduzcan el trabajo manual en el área contable y financiera. Se buscan automatizaciones en procesos como la validación cruzada de facturas, dispersiones bancarias de alto volumen, y generación automática de pólizas contables.",
                img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
              },
              {
                id: "B",
                title: "Operaciones, Taller y Logística",
                desc: "Control físico de inventarios, optimización de tiempos en talleres mecánicos, mermas y reportes integrados.",
                longDesc: "Categoría enfocada en el 'corazón' de la empresa. Buscamos modelos que optimicen las rutas de entrega, controlen el desgaste en talleres mediante mantenimiento predictivo, e integren IA visual para el control de inventarios físicos.",
                img: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2070&auto=format&fit=crop"
              },
              {
                id: "C",
                title: "Ventas y Marketing",
                desc: "Captación de leads, asistentes de voz conversacionales, CRM inteligente y seguimiento de retención proactiva.",
                longDesc: "El objetivo es aumentar la tasa de conversión y mejorar el servicio al cliente. Propuestas como asistentes virtuales que cierran citas, segmentación predictiva de campañas, o score inteligente de leads.",
                img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
              },
              {
                id: "D",
                title: "Capital Humano y Compliance",
                desc: "Atracción de talento (ATS), portales gamificados, trackers de normativas (STPS) y bases de conocimiento.",
                longDesc: "Soluciones de IA para modernizar Recursos Humanos: chatbots para onboarding, procesamiento automático de normativas, y plataformas inteligentes para medir clima laboral y prevenir riesgos de rotación.",
                img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop"
              },
              {
                id: "E",
                title: "Tecnología, Sistemas e Innovación",
                desc: "Categoría exclusiva para personal de Sistemas, TI e Ingeniería donde pueden juntarse, hacer equipo inter-empresas y construir soluciones transversales.",
                longDesc: "Categoría técnica diseñada especialmente para el equipo de Sistemas, TI e Ingeniería de todas las empresas del Grupo. Aquí pueden unirse, formar equipos multidisciplinarios o inter-empresas, y desarrollar arquitecturas profundas: integración de APIs corporativas, RAG transversal, automatización de infraestructura (DevOps), gobierno de datos y ciberseguridad asistida.",
                img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
              }
            ].map(cat => (
              <div key={cat.id} className="group cursor-pointer" onClick={() => setSelectedCategory(cat)}>
                <div className="aspect-[4/3] overflow-hidden mb-6 bg-gray-200">
                  <img src={cat.img} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <span className="text-[#E30613] text-[11px] font-bold tracking-[0.15em] uppercase mb-3 block">CATEGORÍA {cat.id}</span>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-[#E30613] transition-colors">{cat.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{cat.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-sm font-bold text-gray-900 group-hover:text-[#E30613] transition-colors">
                  Ver detalles <ArrowLeft className="w-4 h-4 rotate-180" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Detail Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setSelectedCategory(null)}>
          <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl animate-in zoom-in-95 duration-300" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedCategory(null)} className="absolute top-4 right-4 bg-white/50 hover:bg-white p-2 rounded-full z-10 transition-colors">
              <span className="sr-only">Cerrar</span>
              <svg className="w-6 h-6 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="w-full md:w-5/12 h-64 md:h-auto relative">
              <img src={selectedCategory.img} alt={selectedCategory.title} className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-7/12 p-8 md:p-12 flex flex-col justify-center">
              <span className="text-[#E30613] text-xs font-bold tracking-widest uppercase mb-4 block">CATEGORÍA {selectedCategory.id}</span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-tight">{selectedCategory.title}</h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">{selectedCategory.longDesc}</p>
              
              <div className="border-t border-gray-100 pt-8 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => {
                    setPortalCategory(selectedCategory?.id || 'A');
                    setSelectedCategory(null);
                    handleSetView('portal');
                  }}
                  className="bg-[#E30613] text-white px-8 py-4 font-black tracking-widest uppercase text-sm hover:bg-red-700 transition-colors flex-1 text-center cursor-pointer shadow-md"
                >
                  Inscribirse y Registrar Proyecto
                </button>
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className="px-8 py-4 font-bold tracking-widest uppercase text-sm text-gray-500 hover:text-gray-900 transition-colors text-center"
                >
                  Volver
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Enroll "Soon" Modal */}
      {showEnrollModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setShowEnrollModal(false)}>
          <div className="bg-white max-w-md w-full p-8 md:p-10 text-center relative animate-in zoom-in-95 duration-300 shadow-2xl border-t-4 border-[#E30613]" onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowEnrollModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Rocket className="w-8 h-8 text-[#E30613]" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4">¡Próximamente!</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Pronto se abrirán las inscripciones oficiales para la <strong className="text-gray-900">Categoría {selectedCategory?.id}</strong>. Mantente atento a los comunicados internos para registrar tu proyecto.
            </p>
            <button 
              onClick={() => setShowEnrollModal(false)}
              className="w-full bg-gray-900 text-white px-6 py-4 font-black uppercase tracking-widest text-sm hover:bg-black transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      {/* Scorecard Section */}
      <section id="scorecard" className="py-24 max-w-[1600px] mx-auto px-6 border-b border-gray-100">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Scorecard<br/>100 Puntos</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              La evaluación del jurado se centrará objetivamente en resultados medibles, priorizando el impacto económico y la eficiencia operativa.
            </p>
            <div className="bg-red-50 p-6 border-l-4 border-[#E30613]">
              <span className="text-red-700 text-[10px] font-bold tracking-[0.15em] uppercase block mb-2">Requisito Habilitante</span>
              <p className="text-red-900 text-sm leading-relaxed font-medium">
                La seguridad y el uso responsable de la IA son obligatorios. El uso de datos o licencias no autorizadas causará descalificación automática.
              </p>
            </div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            <div className="border-t border-gray-200 pt-6">
              <div className="flex items-end justify-between mb-2">
                <h3 className="text-xl font-bold">Impacto Económico</h3>
                <span className="text-3xl font-light text-gray-300">25</span>
              </div>
              <p className="text-gray-500 text-sm">Beneficio neto, ingresos recuperados y costos evitados.</p>
            </div>
            <div className="border-t border-gray-200 pt-6">
              <div className="flex items-end justify-between mb-2">
                <h3 className="text-xl font-bold">Eficiencia</h3>
                <span className="text-3xl font-light text-gray-300">25</span>
              </div>
              <p className="text-gray-500 text-sm">Antes vs. Después en tiempos, reducción de errores y capacidad.</p>
            </div>
            <div className="border-t border-gray-200 pt-6">
              <div className="flex items-end justify-between mb-2">
                <h3 className="text-xl font-bold">Funcionalidad</h3>
                <span className="text-3xl font-light text-gray-300">20</span>
              </div>
              <p className="text-gray-500 text-sm">Estabilidad, usabilidad y resultados en operación real.</p>
            </div>
            <div className="border-t border-gray-200 pt-6">
              <div className="flex items-end justify-between mb-2">
                <h3 className="text-xl font-bold">Escalabilidad</h3>
                <span className="text-3xl font-light text-gray-300">20</span>
              </div>
              <p className="text-gray-500 text-sm">Replicabilidad institucional y bajo costo de mantenimiento.</p>
            </div>
            <div className="border-t border-gray-200 pt-6 md:col-span-2">
              <div className="flex items-end justify-between mb-2">
                <h3 className="text-xl font-bold">Conectividad e Integración</h3>
                <span className="text-3xl font-light text-gray-300">10</span>
              </div>
              <p className="text-gray-500 text-sm">Interoperabilidad segura con procesos, sistemas o actores relevantes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Premios e Incentivos Section */}
      <section id="premios" className="py-24 max-w-[1600px] mx-auto px-6 border-b border-gray-100">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="lg:w-1/3">
            <span className="text-[#E30613] text-[11px] font-bold tracking-[0.15em] uppercase block mb-3">
              Reconocimiento Oficial
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">
              Bolsa de<br/>Premios
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              En Grupo PROSUR reconocemos el impacto comprobable en dos momentos clave: al superar la auditoría de validación y en la gran final por categorías.
            </p>

            <div className="bg-emerald-50 p-6 border-l-4 border-emerald-600">
              <span className="text-emerald-800 text-[10px] font-bold tracking-[0.15em] uppercase block mb-2">
                Incentivo Asegurado de Fase 2
              </span>
              <div className="text-3xl font-light text-emerald-900 mb-1">
                $5,000 <span className="text-sm font-bold text-emerald-700">MXN</span>
              </div>
              <p className="text-emerald-900 text-xs leading-relaxed font-medium mt-2">
                Por cada equipo que apruebe la validación operativa en proceso real antes del 15 de Diciembre de 2026.
              </p>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="mb-8 pb-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
                  Fase 3 · Gran Concurso (Viernes 15 de Enero 2027)
                </span>
                <h3 className="text-xl font-bold text-gray-900 mt-1">
                  Premios Finales por Categoría (A, B, C, D y E)
                </h3>
              </div>
              <span className="text-xs text-gray-400 hidden sm:inline">
                Acumulable con Fase 2
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <span className="text-[#E30613] text-[11px] font-bold tracking-widest uppercase block mb-1">01</span>
                    <h4 className="text-lg font-bold text-gray-900">1er Lugar</h4>
                  </div>
                  <span className="text-2xl font-semibold text-gray-900">$15,000</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed mt-3">
                  Premio económico directo al proyecto mejor evaluado de cada una de las 5 categorías oficiales.
                </p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <span className="text-gray-400 text-[11px] font-bold tracking-widest uppercase block mb-1">02</span>
                    <h4 className="text-lg font-bold text-gray-900">2do Lugar</h4>
                  </div>
                  <span className="text-2xl font-semibold text-gray-900">$10,000</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed mt-3">
                  Reconocimiento al segundo lugar con métricas probadas de eficiencia y escalabilidad.
                </p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <span className="text-gray-400 text-[11px] font-bold tracking-widest uppercase block mb-1">03</span>
                    <h4 className="text-lg font-bold text-gray-900">3er Lugar</h4>
                  </div>
                  <span className="text-2xl font-semibold text-gray-900">$5,000</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed mt-3">
                  Distinción al tercer lugar con adopción en proceso operativo real.
                </p>
              </div>

            </div>

            <div className="mt-12 pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-gray-500">
              <p>
                * Cada equipo acreedor al pase de Fase 2 conserva sus $5,000 MXN garantizados independientemente del resultado de la final.
              </p>
              <button 
                onClick={() => { setPortalCategory(null); handleSetView('portal'); }}
                className="text-[#E30613] hover:text-red-700 font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Registrar Proyecto</span>
                <span>→</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Profile/Timeline Section */}
      <section id="etapas" className="pt-24 bg-white">
        <div className="max-w-[1600px] mx-auto px-6 mb-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Cronograma</h2>
        </div>
        
        <div className="w-full h-[60vh] relative mb-16">
          <img 
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop" 
            alt="Equipo Prosur" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-[1600px] mx-auto px-6 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl bg-gray-50/70 border border-gray-200/80 hover:border-[#E30613]/40 hover:bg-white hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[#E30613] text-[11px] font-black tracking-[0.15em] uppercase">FASE 1</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Apertura</span>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3">Lanzamiento</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">Convocatoria oficial, publicación de bases y apertura del portal de registro.</p>
              <div className="pt-4 border-t border-gray-200/80 flex items-center gap-2 text-xs font-bold text-gray-900">
                <Calendar className="w-4 h-4 text-[#E30613]" />
                <span className="uppercase tracking-wider">7 de Septiembre 2026</span>
              </div>
            </div>

            <div className="group p-8 rounded-2xl bg-gray-50/70 border border-gray-200/80 hover:border-[#E30613]/40 hover:bg-white hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[#E30613] text-[11px] font-black tracking-[0.15em] uppercase">FASE 2</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">Presentando Demos</span>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3">Validación</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">Presentación de demos en vivo, admisibilidad y auditoría de la evidencia en operación real.</p>
              <div className="pt-4 border-t border-gray-200/80 flex items-center gap-2 text-xs font-bold text-gray-900">
                <Calendar className="w-4 h-4 text-[#E30613]" />
                <span className="uppercase tracking-wider">Hasta el 10 de Enero 2027</span>
              </div>
            </div>

            <div className="group p-8 rounded-2xl bg-gray-50/70 border border-gray-200/80 hover:border-[#E30613]/40 hover:bg-white hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[#E30613] text-[11px] font-black tracking-[0.15em] uppercase">FASE 3</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">Gran Final</span>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3">Cierre</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">Presentación final (Pitch), jurado calificador y ceremonia de premiación.</p>
              <div className="pt-4 border-t border-gray-200/80 flex items-center gap-2 text-xs font-bold text-gray-900">
                <Calendar className="w-4 h-4 text-[#E30613]" />
                <span className="uppercase tracking-wider">Viernes 15 de Enero 2027</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1f1f1f] text-white py-16 px-6 relative">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-2">
            <img src="/logoprosur.png" alt="Grupo PROSUR" className="h-10 object-contain mb-8 filter brightness-0 invert opacity-90" />
            <p className="text-[11px] tracking-widest font-bold uppercase text-gray-400 mb-2">RETO DE INTELIGENCIA ARTIFICIAL</p>
            <p className="text-sm text-gray-500 max-w-sm">
              Conviértelo en el próximo estándar del Grupo. Demuestra el impacto operativo.
            </p>
          </div>
          
          <div>
            <span className="text-red-500 text-[10px] font-bold tracking-widest uppercase mb-4 block">CONTACTO</span>
            <p className="text-sm text-gray-400 mb-2"><span className="text-gray-300 font-medium">Área responsable:</span> Mejora Continua</p>
            <p className="text-sm text-gray-400 mb-2">
              <span className="text-gray-300 font-medium">Correo:</span>{' '}
              <a href="mailto:gerencia.mejoracontinua@prosur.com.mx" className="hover:text-white transition-colors underline-offset-2 hover:underline">
                gerencia.mejoracontinua@prosur.com.mx
              </a>
            </p>
            <p className="text-sm text-gray-400 flex items-center gap-2">
              <span className="text-gray-300 font-medium">WhatsApp:</span>{' '}
              <a 
                href="https://wa.me/526672005343" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                667 200 5343
              </a>
            </p>
          </div>
          
          <div>
            <span className="text-red-500 text-[10px] font-bold tracking-widest uppercase mb-4 block">ENLACES</span>
            <ul className="space-y-3">
              <li><a href="/Base_IA_Grupo_Prosur.pdf" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">Bases Oficiales</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Inscripciones</a></li>
              <li><button onClick={() => handleSetView('course')} className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">Academia Prosur</button></li>
              <li><button onClick={() => handleSetView('futuro-mundial')} className="text-sm text-teal-400 hover:text-teal-300 font-semibold transition-colors cursor-pointer">Innovaciones IA 2026 (WEF)</button></li>
              {!!readPortalUser() && <li><button onClick={() => handleSetView('previous-edition')} className="text-sm text-amber-400 hover:text-amber-300 font-semibold transition-colors cursor-pointer">Edición Anterior (Ganadores)</button></li>}
            </ul>
          </div>
          
        </div>
        
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="absolute bottom-16 right-6 w-12 h-12 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );
}
