import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  BarChart3, 
  Users, 
  ArrowLeft, 
  RotateCcw, 
  Send, 
  Globe, 
  TrendingUp, 
  TrendingDown, 
  Cpu, 
  Award, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Share2, 
  Briefcase, 
  Zap,
  BookOpen,
  Layers,
  ShieldCheck,
  Terminal,
  Sparkles,
  Lock,
  Workflow,
  Code2,
  Play,
  ChevronRight,
  XCircle,
  Activity,
  GitBranch,
  Video,
  X,
  Plus,
  Trash2,
  Link2
} from 'lucide-react';
import Chart from 'chart.js/auto';
import { supabase } from '../supabaseClient';

interface FuturoMundialProps {
  setView: (view: string) => void;
}

interface WefItem {
  cat: 'empleos-crecimiento' | 'empleos-declive' | 'habilidades' | 'macrotendencias';
  rol: string;
  metric: string;
  tag: string;
  isPositive: boolean;
  fuente: string;
  desc: string;
}

// Base de datos auditada y verificada del World Economic Forum (WEF 2025)
const WEF_DATABASE: WefItem[] = [
  { 
    cat: 'empleos-crecimiento', 
    rol: 'Operadores de Maquinaria y Trabajadores Agrícolas', 
    metric: '+34.5 M', 
    tag: 'Volumen Bruto #1', 
    isPositive: true, 
    fuente: 'WEF 2025 · Tabla 2.1 (Puestos Esenciales)',
    desc: 'Mayor incremento absoluto de plazas a escala global derivado de la mecanización y soberanía alimentaria.' 
  },
  { 
    cat: 'empleos-crecimiento', 
    rol: 'Conductores de Carga y Reparto de Última Milla', 
    metric: '+10.0 M', 
    tag: 'Redes de Suministro', 
    isPositive: true, 
    fuente: 'WEF 2025 · Sector Logística',
    desc: 'Expansión continua de cadenas logísticas regionales, comercio electrónico y distribución capilar.' 
  },
  { 
    cat: 'empleos-crecimiento', 
    rol: 'Desarrolladores de Software y Aplicaciones', 
    metric: '+7.0 M', 
    tag: 'Infraestructura TI', 
    isPositive: true, 
    fuente: 'WEF 2025 · Tecnología y Telecomunicaciones',
    desc: 'Demanda de ingeniería de datos, ciberseguridad, integración de APIs y modernización de arquitecturas legacy.' 
  },
  { 
    cat: 'empleos-crecimiento', 
    rol: 'Especialistas en IA y Machine Learning', 
    metric: '+40% Rel.', 
    tag: 'Mayor Aceleración %', 
    isPositive: true, 
    fuente: 'WEF 2025 · Roles Emergentes Tecnológicos',
    desc: 'El perfil técnico con mayor tasa de crecimiento porcentual relativo entre 2025 y 2030.' 
  },
  { 
    cat: 'empleos-crecimiento', 
    rol: 'Especialistas en Sostenibilidad y Medio Ambiente', 
    metric: '+5.5 M', 
    tag: 'Transición Verde', 
    isPositive: true, 
    fuente: 'WEF 2025 · Energía y Recursos',
    desc: 'Impulsado por marcos regulatorios ESG globales, descarbonización industrial e inversiones en energías renovables.' 
  },
  { 
    cat: 'empleos-declive', 
    rol: 'Cajeros y Empleados de Boletería', 
    metric: '-13.5 M', 
    tag: 'Mayor Reducción Neta', 
    isPositive: false, 
    fuente: 'WEF 2025 · Comercio y Servicios',
    desc: 'Reducción estructural acelerada por terminales de autoservicio, banca móvil y pagos biométricos.' 
  },
  { 
    cat: 'empleos-declive', 
    rol: 'Secretarios y Asistentes Administrativos', 
    metric: '-6.0 M', 
    tag: 'Automatización Cognitiva', 
    isPositive: false, 
    fuente: 'WEF 2025 · Servicios Administrativos',
    desc: 'Desplazamiento por modelos de lenguaje en redacción documental, gestión de calendarios y síntesis de reuniones.' 
  },
  { 
    cat: 'empleos-declive', 
    rol: 'Personal de Registro y Entrada de Datos', 
    metric: '-3.0 M', 
    tag: 'Automatización RPA/OCR', 
    isPositive: false, 
    fuente: 'WEF 2025 · Procesamiento de Información',
    desc: 'Sustitución directa por tuberías ETL inteligentes, visión artificial y extracción autónoma de comprobantes.' 
  },
  { 
    cat: 'empleos-declive', 
    rol: 'Operadores de Telemarketing y Ventas Telefónicas', 
    metric: '-2.5 M', 
    tag: 'Agentes de Voz', 
    isPositive: false, 
    fuente: 'WEF 2025 · Canales de Contacto',
    desc: 'Transición masiva hacia interfaces de autoservicio conversacional y agentes sintéticos de atención 24/7.' 
  },
  { 
    cat: 'habilidades', 
    rol: 'Pensamiento Analítico y Resolución de Problemas', 
    metric: 'Top 1 Global', 
    tag: 'Competencia Primaria', 
    isPositive: true, 
    fuente: 'WEF 2025 · 73% de Empleadores',
    desc: 'Identificada por las empresas como la cualidad más crítica frente a escenarios no deterministas y datos complejos.' 
  },
  { 
    cat: 'habilidades', 
    rol: 'Alfabetización en IA y Manejo de Datos', 
    metric: '+88% Demanda', 
    tag: 'Adopción Técnica', 
    isPositive: true, 
    fuente: 'WEF 2025 · Encuesta de Transformación Digital',
    desc: 'Capacidad operativa para instruir modelos, estructurar prompts y validar resultados.' 
  },
  { 
    cat: 'habilidades', 
    rol: 'Resiliencia, Flexibilidad y Agilidad Cognitiva', 
    metric: 'Top 3 Global', 
    tag: 'Gestión del Cambio', 
    isPositive: true, 
    fuente: 'WEF 2025 · Competencias Humanas',
    desc: 'Capacidad de adaptación rápida ante reconfiguraciones de flujos de trabajo e incertidumbre operativa.' 
  },
  { 
    cat: 'macrotendencias', 
    rol: 'Transición Ecológica y Descarbonización', 
    metric: '+30 M Puestos', 
    tag: 'Macro-Motor #1', 
    isPositive: true, 
    fuente: 'WEF 2025 · Drivers de Crecimiento',
    desc: 'Principal motor no tecnológico de generación de empleo en manufactura limpia, construcción y movilidad.' 
  },
  { 
    cat: 'macrotendencias', 
    rol: 'Relocalización de Operaciones (Nearshoring)', 
    metric: '55% Empresas', 
    tag: 'Geopolítica y Comercio', 
    isPositive: true, 
    fuente: 'WEF 2025 · Cadenas de Suministro',
    desc: 'Priorización de la resiliencia y proximidad geográfica sobre la optimización extrema de costes laborales lejanos.' 
  },
  { 
    cat: 'macrotendencias', 
    rol: 'Integración Formal de Inteligencia Artificial', 
    metric: '88% Organizaciones', 
    tag: 'Transformación Tecnológica', 
    isPositive: true, 
    fuente: 'WEF 2025 · Adopción de Tecnologías Frontera',
    desc: 'El 88% de los empleadores globales reporta iniciativas en marcha para incorporar IA en sus procesos de negocio.' 
  }
];

export default function FuturoMundial({ setView }: FuturoMundialProps) {
  const chartCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);
  const chatStreamRef = useRef<HTMLDivElement | null>(null);

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSection, setActiveSection] = useState<'all' | 'ia-2026' | 'harness' | 'wef' | 'videos'>('ia-2026');
  const [videoCategory, setVideoCategory] = useState<'all' | 'news' | 'harness' | 'mcp' | 'wef'>('all');
  const [activeVideo, setActiveVideo] = useState<{ id: string; youtubeId?: string; title: string; source: string; desc: string } | null>(null);
  const [isAdminUser, setIsAdminUser] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem('prosur_portal_user');
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return parsed?.role === 'admin';
    } catch {
      return false;
    }
  });
  const [customVideos, setCustomVideos] = useState<Array<{ dbId: string; id: string; cat: 'news' | 'harness' | 'mcp' | 'wef'; badge: string; title: string; source: string; desc: string; isCustom: true }>>(() => {
    try {
      const cached = localStorage.getItem('prosur_futuro_custom_videos');
      return cached ? JSON.parse(cached) : [];
    } catch {
      return [];
    }
  });
  const [showAddVideoModal, setShowAddVideoModal] = useState<boolean>(false);
  const [newVideoUrl, setNewVideoUrl] = useState<string>('');
  const [newVideoTitle, setNewVideoTitle] = useState<string>('');
  const [newVideoCat, setNewVideoCat] = useState<'news' | 'harness' | 'mcp' | 'wef'>('news');
  const [newVideoDesc, setNewVideoDesc] = useState<string>('');
  const [videoFormError, setVideoFormError] = useState<string | null>(null);
  const [isSavingVideo, setIsSavingVideo] = useState<boolean>(false);

  const extractYouTubeId = (url: string): string | null => {
    if (!url) return null;
    const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/|live\/)([^#\&\?]{11}).*/;
    const match = url.trim().match(regExp);
    if (match && match[2]) return match[2];
    if (/^[a-zA-Z0-9_-]{11}$/.test(url.trim())) return url.trim();
    return null;
  };

  useEffect(() => {
    const syncAdmin = () => {
      try {
        const raw = localStorage.getItem('prosur_portal_user');
        setIsAdminUser(raw ? JSON.parse(raw)?.role === 'admin' : false);
      } catch {
        setIsAdminUser(false);
      }
    };
    window.addEventListener('storage', syncAdmin);
    window.addEventListener('prosur-auth-changed', syncAdmin);
    window.addEventListener('prosur:user-updated', syncAdmin);

    (async () => {
      try {
        const { data, error } = await supabase
          .from('curated_videos')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && Array.isArray(data)) {
          const mapped = data.map((row: any) => ({
            dbId: row.id,
            id: row.youtube_id,
            cat: (['news', 'harness', 'mcp', 'wef'].includes(row.category) ? row.category : 'news') as 'news' | 'harness' | 'mcp' | 'wef',
            badge: row.badge || 'Video IA',
            title: row.title,
            source: row.source || 'YouTube · Grupo Prosur',
            desc: row.description || '',
            isCustom: true as const
          }));
          setCustomVideos(mapped);
          localStorage.setItem('prosur_futuro_custom_videos', JSON.stringify(mapped));
        }
      } catch (err) {
        console.error('Error loading curated_videos:', err);
      }
    })();

    return () => {
      window.removeEventListener('storage', syncAdmin);
      window.removeEventListener('prosur-auth-changed', syncAdmin);
      window.removeEventListener('prosur:user-updated', syncAdmin);
    };
  }, []);

  const handleAddCustomVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setVideoFormError(null);
    const ytId = extractYouTubeId(newVideoUrl);
    if (!ytId) {
      setVideoFormError('Pega un enlace válido de YouTube (ej. https://www.youtube.com/watch?v=... o https://youtu.be/...).');
      return;
    }
    const cleanTitle = newVideoTitle.trim();
    if (!cleanTitle) {
      setVideoFormError('Escribe un título para el video.');
      return;
    }

    const badgeMap: Record<'news' | 'harness' | 'mcp' | 'wef', string> = {
      news: 'Noticias IA',
      harness: 'Harness y Hooks',
      mcp: 'MCP y Agentes',
      wef: 'WEF Empleo'
    };

    const dbId = `vid-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newItem = {
      dbId,
      id: ytId,
      cat: newVideoCat,
      badge: badgeMap[newVideoCat],
      title: cleanTitle,
      source: 'YouTube · Agregado por Admin',
      desc: newVideoDesc.trim() || 'Video recomendado por la Gerencia de Mejora Continua.',
      isCustom: true as const
    };

    setIsSavingVideo(true);
    try {
      const { error } = await supabase.from('curated_videos').insert({
        id: dbId,
        youtube_id: ytId,
        title: newItem.title,
        category: newItem.cat,
        badge: newItem.badge,
        source: newItem.source,
        description: newItem.desc
      });
      if (error) {
        setVideoFormError(`No se pudo guardar en Supabase: ${error.message}`);
        return;
      }
      const nextList = [newItem, ...customVideos];
      setCustomVideos(nextList);
      localStorage.setItem('prosur_futuro_custom_videos', JSON.stringify(nextList));
      setNewVideoUrl('');
      setNewVideoTitle('');
      setNewVideoDesc('');
      setNewVideoCat('news');
      setShowAddVideoModal(false);
    } finally {
      setIsSavingVideo(false);
    }
  };

  const handleDeleteCustomVideo = async (dbId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextList = customVideos.filter(v => v.dbId !== dbId);
    setCustomVideos(nextList);
    localStorage.setItem('prosur_futuro_custom_videos', JSON.stringify(nextList));
    try {
      await supabase.from('curated_videos').delete().eq('id', dbId);
    } catch (err) {
      console.error('Error deleting curated video:', err);
    }
  };
  const [selectedLayer, setSelectedLayer] = useState<number>(0);
  const [selectedHookEvent, setSelectedHookEvent] = useState<string>('PreToolUse');
  const [hookSimScenario, setHookSimScenario] = useState<'safe' | 'blocked' | 'test-fail'>('blocked');
  const [hookSimStep, setHookSimStep] = useState<number>(0);

  const [chatMessages, setChatMessages] = useState<Array<{ sender: string; text: string; isAssistant?: boolean }>>([
    {
      sender: 'Observatorio Prosur',
      text: 'Bienvenido a la terminal de inteligencia estratégica. Aquí puedes consultar tanto las novedades de IA (Q4 2026: Gemini 4, GPT-6.2, Claude 5.5/5.2, Agent Harness, MCP, Skills y Hooks) como las cifras auditadas del informe The Future of Jobs Report 2025–2030 (WEF Davos).',
      isAssistant: true
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');

  // 1. Inicializar Gráfico Chart.js
  useEffect(() => {
    if (activeSection !== 'all' && activeSection !== 'wef') return;
    if (!chartCanvasRef.current) return;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = chartCanvasRef.current.getContext('2d');
    if (!ctx) return;

    chartInstanceRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: [
          'Operadores Agrícolas',
          'Conductores y Reparto',
          'Desarrolladores Software',
          'Construcción y Edificación',
          'Ventas en Tienda',
          'Conserjes y Limpieza (-)',
          'Asistentes Administrativos (-)',
          'Cajeros y Boleteros (-)'
        ],
        datasets: [{
          label: 'Variación Neta en Millones (2025–2030)',
          data: [34.5, 10.0, 7.0, 6.5, 4.0, -3.0, -6.0, -13.5],
          backgroundColor: [
            '#1f2937', '#1f2937', '#1f2937', '#1f2937', '#1f2937',
            '#CC2027', '#CC2027', '#CC2027'
          ],
          borderRadius: 4,
          borderSkipped: false
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#111827',
            titleColor: '#ffffff',
            bodyColor: '#f3f4f6',
            borderColor: '#374151',
            borderWidth: 1,
            padding: 12,
            displayColors: false,
            callbacks: {
              title: (items) => items[0].label,
              label: (item) => {
                const val = item.raw as number;
                return `${val > 0 ? '+' : ''}${val} Millones de puestos proyectados`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(0, 0, 0, 0.04)' },
            ticks: { 
              color: '#4b5563', 
              font: { size: 11, weight: 'bold' },
              callback: (val) => `${(val as number) > 0 ? '+' : ''}${val}M`
            }
          },
          y: {
            grid: { display: false },
            ticks: { color: '#111827', font: { size: 11, weight: 600 } }
          }
        }
      }
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [activeSection]);

  useEffect(() => {
    if (chatStreamRef.current) {
      chatStreamRef.current.scrollTop = chatStreamRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const filteredItems = WEF_DATABASE.filter(item => {
    const matchCategory = activeFilter === 'all' || item.cat === activeFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchSearch = !q || item.rol.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.metric.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  const getBotResponse = (q: string): string => {
    const text = q.toLowerCase();
    if (text.includes("harness") || text.includes("agente") || text.includes("ecuacion")) {
      return "Ecuación Fundamental 2026 (Agente = Modelo + Harness):\n• El LLM por sí solo es un motor probabilístico sin estado.\n• El Agent Harness es su sistema operativo: ejecuta el bucle de razonamiento (inner loop), administra el sandbox de archivos, despacha herramientas, compacta el contexto y aplica permisos.\n• Ejemplos reales: Claude Code, Cursor y SDKs agénticos corporativos.";
    }
    if (text.includes("hook") || text.includes("pretooluse") || text.includes("posttooluse") || text.includes("guardrail")) {
      return "Hooks de Ciclo de Vida (Guardrails Deterministas):\n• A diferencia de un prompt (probabilístico), un Hook ejecuta código/políticas el 100% de las veces.\n• Eventos clave: SessionStart, UserPromptSubmit, PreToolUse (bloquea con exit code 2), PostToolUse (linters/auditoría), Stop (impide cerrar si fallan tests), SubagentStop y PreCompact.\n• Reciben payload JSON por stdin y filtran herramientas mediante matchers (ej. 'Bash', 'Write|Edit').";
    }
    if (text.includes("mcp") || text.includes("skill") || text.includes("subagent") || text.includes("context")) {
      return "Stack Agéntico Moderno (Contexto, MCP, Skills y Subagentes):\n• Context Engineering: Curar dinámicamente qué entra a la ventana de tokens (compactación y workspaces).\n• MCP (Model Context Protocol): Estándar abierto JSON-RPC bajo la Linux Foundation ('USB-C' para conectar APIs, SQL y repos).\n• Agent Skills (SKILL.md): Playbooks portables con scripts deterministas que evitan el 'primitive bloat'.\n• Subagentes: Trabajadores aislados con contexto propio y permisos acotados.";
    }
    if (text.includes("gemini") || text.includes("gpt") || text.includes("claude") || text.includes("2026") || text.includes("novedad") || text.includes("modelo")) {
      return "Pulso de Modelos Frontera (Octubre–Diciembre 2026):\n• Google DeepMind: Gemini 4 Argon (ciberseguridad/ingeniería, 1M tokens), Carbon (código complejo/ciencia), Neon & Hydrogen (velocidad) y Gemini Omni.\n• OpenAI: Serie GPT-6.2 Astra & Sol (noviembre, enfoque Task-Cost), GPT-6-Cyber y retiro en octubre de GPT-3.5 Turbo, GPT-4, o1 y o3-mini.\n• Anthropic: Claude Opus/Sonnet 5.5, Haiku 5.5 (1M contexto, 75–90% más económico) y Fable/Mythos 5.2 (largo horizonte).\n• Open-Weight: Kimi K3.1 Pro, DeepSeek V4.1 Flash y Qwen.";
    }
    if (text.includes("estrategia") || text.includes("empresa") || text.includes("reestructur") || text.includes("capacitar")) {
      return "Estrategias Empresariales ante la IA (Fig. 3.1 & 4.8):\n• 77% capacitará a su personal existente para colaborar con la IA.\n• 69% contratará ingenieros para desarrollar herramientas de IA a medida.\n• 62% contratará talento general con habilidades de IA.\n• 50% reorientará su modelo de negocio hacia oportunidades de IA.\n• 40% reducirá personal en áreas operativas automatizables.";
    }
    if (text.includes("habilidad") || text.includes("crecimiento") || text.includes("declin") || text.includes("skills")) {
      return "Evolución de Habilidades Clave (WEF 2025):\n• Crecimiento Neto Líder: IA y Big Data (+87%), Ciberseguridad (+70%), Alfabetización Tecnológica (+68%), Pensamiento Creativo (+66%), Resiliencia (+66%).\n• Declive Histórico: Destreza manual y precisión física caen por primera vez (-24% neto), Lectura y matemáticas básicas caen (-4% neto).\n• Disrupción: El 39% de las habilidades nucleares cambiarán al 2030.";
    }
    if (text.includes("volumen") || text.includes("crecen") || text.includes("agrícola") || text.includes("puestos")) {
      return "Mayores creadores en volumen absoluto (2025–2030):\n• Operadores y Técnicos Agrícolas (+34.5M)\n• Conductores de Transporte y Reparto (+10.0M)\n• Desarrolladores de Software y Apps (+7.0M)\n• Trabajadores de Construcción (+6.5M).";
    }
    if (text.includes("ia") || text.includes("digital") || text.includes("neto")) {
      return "Balance Neto Tecnológico Auditado WEF 2025:\n• 170 millones creados vs 92 millones desplazados (+78 millones neto positivo, +7%).\n• El acceso digital crea 19M vs 9M desplazados (+10M neto).\n• La IA crea 11M vs 9M desplazados (+2M neto).\n• 88% de empresas globales adoptan programas formales de IA.";
    }
    return "Observatorio Prosur (Actualización Diciembre 2026): Puedes preguntar sobre los lanzamientos Q4 2026 (Gemini 4, GPT-6.2, Claude 5.5/5.2), el stack agéntico (Harness, Context Engineering, MCP, Skills, Subagentes, Hooks) o los indicadores del WEF 2025–2030.";
  };

  const runHookSimulation = (scenario: 'safe' | 'blocked' | 'test-fail') => {
    setHookSimScenario(scenario);
    setHookSimStep(1);
    setTimeout(() => setHookSimStep(2), 550);
    setTimeout(() => setHookSimStep(3), 1150);
    setTimeout(() => setHookSimStep(4), 1750);
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend !== undefined ? textToSend : inputMessage).trim();
    if (!query) return;

    const newMessages = [...chatMessages, { sender: 'Tú', text: query, isAssistant: false }];
    setChatMessages(newMessages);
    setInputMessage('');

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        { sender: 'Observatorio Prosur', text: getBotResponse(query), isAssistant: true }
      ]);
    }, 250);
  };

  const handleClearChat = () => {
    setChatMessages([
      {
        sender: 'Observatorio Prosur',
        text: 'Sesión reiniciada. Puedes consultar cualquier cifra, rol o proyección oficial del informe WEF 2025–2030.',
        isAssistant: true
      }
    ]);
  };

  const workers = [
    ...Array(41).fill({ color: 'bg-emerald-600', label: '41 Estables: Sin necesidad urgente de reconversión' }),
    ...Array(29).fill({ color: 'bg-blue-600', label: '29 Upskilling: Capacitación requerida dentro de su rol' }),
    ...Array(19).fill({ color: 'bg-amber-500', label: '19 Reskilling: Reubicación / Transición a nuevo rol' }),
    ...Array(11).fill({ color: 'bg-[#CC2027]', label: '11 Alto Riesgo: Funciones en contracción estructural' })
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827] font-sans antialiased selection:bg-[#CC2027] selection:text-white">
      
      {/* Barra de Navegación Superior Corporativa */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-2xs">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-5">
            <button 
              onClick={() => setView('landing')} 
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-[#CC2027] border border-gray-200 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> 
              <span>Volver</span>
            </button>
            <div className="h-6 w-[1px] bg-gray-200 hidden sm:block"></div>
            <img src="/logoprosur.png" alt="Grupo PROSUR" className="h-9 sm:h-12 w-auto object-contain" />
            <span className="text-[12px] tracking-widest font-bold text-gray-400 uppercase hidden md:inline border-l border-gray-200 pl-4">
              INTELIGENCIA ESTRATÉGICA REGIONAL
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Acceso a Academia Prosur */}
            <button 
              onClick={() => setView('course')}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-white bg-[#E30613] hover:bg-[#b80510] shadow-sm active:scale-95 transition-all cursor-pointer"
              title="Academia Prosur"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Academia Prosur</span>
              <span className="sm:hidden">Academia</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 text-[11px] font-semibold text-gray-600 bg-gray-50 px-3.5 py-1.5 rounded-lg border border-gray-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Actualizado Dic 2026 · IA & WEF Davos</span>
            </div>
          </div>
        </div>
      </header>

      {/* Contenedor Principal */}
      <main className="max-w-[1600px] mx-auto p-6 lg:p-10 space-y-12">

        {/* Encabezado Institucional + Selector Ejecutivo */}
        <div className="pb-6 border-b border-gray-200 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-sm text-gray-500 mb-1">Observatorio Estratégico Prosur · Diciembre 2026</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
                Frontera IA 2026 y <span className="text-[#CC2027]">futuro del trabajo</span>
              </h1>
              <p className="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
                Modelos frontera, agent harnesses, MCP, skills y hooks, junto con las proyecciones laborales del Foro Económico Mundial.
              </p>
            </div>

            {/* Navegador de Pilares */}
            <div className="flex flex-wrap gap-1.5 bg-gray-100 p-1.5 rounded-xl border border-gray-200 shrink-0">
              {[
                { id: 'ia-2026', label: 'Radar IA Q4 2026' },
                { id: 'harness', label: 'Harness → Hooks' },
                { id: 'wef', label: 'Empleo WEF 2030' },
                { id: 'videos', label: 'Videos' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as any)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    activeSection === tab.id
                      ? 'bg-[#111827] text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* SECCIÓN A: RADAR DE NOVEDADES IA (OCTUBRE - DICIEMBRE 2026)  */}
        {/* ============================================================ */}
        {(activeSection === 'all' || activeSection === 'ia-2026') && (
          <section className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
                Novedades de Inteligencia Artificial (Oct–Dic 2026)
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Estratificación de modelos frontera, retiro de arquitecturas heredadas y el giro hacia la eficiencia por tarea completada
              </p>
            </div>

            {/* Banner de Cambio de Paradigma */}
            <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#111827] via-[#1f2937] to-[#111827] text-white shadow-md border border-gray-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-[#CC2027]/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-400">
                    Consenso de Ingeniería · Finales de 2026
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                    Del &ldquo;Prompt Tuning&rdquo; al Enrutamiento por Costo de Tarea (Task-Cost) y Harnesses
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    Al alcanzar paridad base en razonamiento entre los modelos frontera, el cuello de botella dejó de ser la redacción de un prompt aislado. Las organizaciones líderes hoy compiten en <strong>cómo envuelven al modelo</strong> (el <em>Harness</em>), cómo curan dinámicamente el contexto y cómo enrutan subtareas entre modelos ligeros y motores de razonamiento profundo para optimizar el costo por tarea completada.
                  </p>
                </div>
                <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Ventana Estándar</div>
                    <div className="text-xl font-black text-white mt-0.5">1M Tokens</div>
                    <div className="text-[11px] text-emerald-400 font-medium">Entrada/Salida unificada</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Métrica Clave</div>
                    <div className="text-xl font-black text-white mt-0.5">Task-Cost</div>
                    <div className="text-[11px] text-amber-400 font-medium">Sobre costo/token bruto</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid 4 Laboratorios / Ecosistemas Q4 2026 */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {/* Google DeepMind */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-2xs hover:border-blue-300 transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                      Google DeepMind
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">Oct–Nov 2026</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#111827]">Familia Gemini 4</h3>
                  <ul className="space-y-2 text-xs text-gray-600 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>Gemini 4 Argon:</strong> Especializado en ciberseguridad e ingeniería compleja con límite unificado de 1M tokens.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>Gemini 4 Carbon:</strong> Razonamiento científico, código multi-paso y alta resistencia a <em>prompt injection</em>.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>Neon, Hydrogen &amp; Omni:</strong> Motores rápidos de producción y streaming multimodal audio/video.</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] font-semibold text-gray-500">
                  Enfoque: Especialización &amp; Seguridad
                </div>
              </div>

              {/* OpenAI */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-2xs hover:border-emerald-300 transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      OpenAI
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">Oct–Nov 2026</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#111827]">Ecosistema GPT-6.2</h3>
                  <ul className="space-y-2 text-xs text-gray-600 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>GPT-6.2 Astra &amp; Sol:</strong> Iteraciones de noviembre optimizadas para ejecución agéntica y enrutamiento <em>task-cost</em> ($2/$10 y $8/$40 API).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>GPT-6-Cyber:</strong> Variantes con acceso controlado para auditoría y defensa de infraestructura.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Retiro Legacy (Oct):</strong> Deprecación oficial de GPT-3.5 Turbo, GPT-4, o1 y o3-mini.</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] font-semibold text-gray-500">
                  Enfoque: Razonamiento Agéntico
                </div>
              </div>

              {/* Anthropic */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-2xs hover:border-amber-300 transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                      Anthropic
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">Sep–Nov 2026</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#111827]">Claude 5.5 &amp; 5.2</h3>
                  <ul className="space-y-2 text-xs text-gray-600 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span><strong>Opus &amp; Sonnet 5.5:</strong> Referentes en lógica empresarial, herramientas de desarrollo y flujos largos.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span><strong>Claude Haiku 5.5:</strong> Pensamiento adaptativo, 1M de contexto y 75–90% menor costo para alto volumen.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span><strong>Fable &amp; Mythos 5.2 (Nov):</strong> Motores de razonamiento profundo para tareas agénticas de largo horizonte.</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] font-semibold text-gray-500">
                  Enfoque: Código &amp; Largo Horizonte
                </div>
              </div>

              {/* Open-Weight */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-2xs hover:border-purple-300 transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 border border-purple-200">
                      Open-Weight
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">Q4 2026</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#111827]">Contraofensiva Abierta</h3>
                  <ul className="space-y-2 text-xs text-gray-600 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                      <span><strong>Kimi K3.1 Pro (Moonshot) &amp; DeepSeek V4.1 Flash:</strong> Competencia directa en razonamiento y velocidad a fracción de costo.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                      <span><strong>Series Qwen (Alibaba) y Tencent:</strong> Despliegues privados en infraestructura corporativa sin fuga de datos.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                      <span><strong>Impacto Prosur:</strong> Viabilidad real de soberanía de datos en servidores propios o nubes privadas.</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] font-semibold text-gray-500">
                  Enfoque: Soberanía &amp; Costo
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* SECCIÓN B: STACK AGÉNTICO — DEL HARNESS A LOS HOOKS          */}
        {/* ============================================================ */}
        {(activeSection === 'all' || activeSection === 'harness') && (
          <section className="space-y-6 pt-4 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gray-100 text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">
                  <Layers className="w-3.5 h-3.5 text-[#CC2027]" />
                  <span>Arquitectura de Producción</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
                  Del Harness a los Hooks: El Stack Agéntico Completo
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Cómo se construye un agente empresarial confiable: desde el motor LLM hasta los interceptores deterministas
                </p>
              </div>
              <span className="text-xs font-mono text-gray-500 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-2xs">
                6 Capas · Probabilístico + Determinista
              </span>
            </div>

            {/* Explorador Interactivo de 6 Capas */}
            {(() => {
              const STACK_LAYERS = [
                {
                  num: '01',
                  title: 'Modelo Fundacional (LLM)',
                  role: 'El Motor de Razonamiento',
                  nature: 'Probabilístico · Sin estado',
                  badgeColor: 'bg-gray-100 text-gray-700 border-gray-200',
                  summary: 'Procesa texto/multimodalidad y predice el siguiente paso o llamada a herramienta, pero no posee memoria persistente ni acceso directo a archivos o bases de datos por sí solo.',
                  details: 'Si el LLM es un caballo de carreras, por sí solo no tiene riendas, pista ni frenos. Por eso en 2026 la calidad del agente depende del sistema que lo envuelve.',
                  prosurUse: 'Motor analítico para clasificar expedientes, redactar dictámenes o planificar consultas SQL.'
                },
                {
                  num: '02',
                  title: 'Agent Harness (El Sistema Operativo)',
                  role: 'La Envoltura de Ejecución',
                  nature: 'Orquestador · Inner Loop',
                  badgeColor: 'bg-red-50 text-[#CC2027] border-red-200',
                  summary: 'Es todo lo que envuelve al modelo para convertirlo en un trabajador autónomo: el bucle de ejecución (inner loop), sandbox de archivos, despacho de herramientas, permisos y persistencia.',
                  details: 'Administra el ciclo Pensar → Elegir Herramienta → Ejecutar → Observar Resultado. Ejemplos líderes: Claude Code, Cursor y SDKs agénticos a medida.',
                  prosurUse: 'Entorno seguro donde un agente lee facturas, consulta el ERP y genera reportes sin salir de su sandbox.'
                },
                {
                  num: '03',
                  title: 'Context Engineering',
                  role: 'Curación Dinámica de Memoria',
                  nature: 'Gestión de Tokens · Compactación',
                  badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
                  summary: 'Evolución del Prompt Engineering: decide qué información entra en la ventana activa en cada turno, cuándo compactar historial (PreCompact) y qué delegar a archivos locales.',
                  details: 'Saturar la ventana de 1M tokens con logs innecesarios degrada la precisión y multiplica el costo. Curar el contexto mantiene al modelo enfocado.',
                  prosurUse: 'Cargar solo las reglas de negocio vigentes de Prosur y resumir historiales largos de auditoría automáticamente.'
                },
                {
                  num: '04',
                  title: 'MCP (Model Context Protocol)',
                  role: 'El Puerto USB-C Universal',
                  nature: 'Estándar Abierto JSON-RPC',
                  badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
                  summary: 'Protocolo abierto (bajo la Agentic AI Foundation de Linux Foundation) que estandariza la conexión entre cualquier harness y fuentes externas como Postgres, GitHub o APIs.',
                  details: 'El harness actúa como cliente MCP y descubre dinámicamente herramientas y recursos en servidores MCP centralizados, auditando credenciales en un solo punto.',
                  prosurUse: 'Conectar un asistente corporativo con PostgreSQL de Chesa/CAFI en modo solo-lectura sin programar integraciones frágiles.'
                },
                {
                  num: '05',
                  title: 'Agent Skills & Subagentes',
                  role: 'Playbooks y Trabajadores Aislados',
                  nature: 'SKILL.md · Delegación Paralela',
                  badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
                  summary: 'Las Skills son paquetes portables (SKILL.md + scripts deterministas) cargados bajo demanda. Los Subagentes son instancias aisladas con contexto propio y permisos acotados.',
                  details: 'Evita el "primitive bloat": usa una Skill para flujos repetibles de 5 pasos y reserva Subagentes (Reader, Resolver, Reviewer) para paralelismo o aislamiento de datos no confiables.',
                  prosurUse: 'Skill de conciliación contable + Subagente lector sin permisos de escritura para analizar PDFs externos.'
                },
                {
                  num: '06',
                  title: 'Hooks (Guardrails Deterministas)',
                  role: 'Interceptores de Cumplimiento 100%',
                  nature: 'Programático · Pre/Post/Stop',
                  badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
                  summary: 'Scripts o callbacks que interceptan el bucle del agente antes o después de cada acción. Mientras un prompt puede ser olvidado por el modelo, un Hook se ejecuta el 100% de las veces.',
                  details: 'Reciben JSON por stdin, filtran con matchers ("Bash", "Write|Edit") y bloquean operaciones peligrosas con exit code 2 (devolviendo feedback por stderr) o evalúan semánticamente con type: "prompt".',
                  prosurUse: 'Bloquear DROP DATABASE o lectura de .env antes de ejecutarse, formatear código tras editar y exigir tests aprobados antes de cerrar.'
                }
              ];

              const currentLayer = STACK_LAYERS[selectedLayer];

              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Lista de 6 Capas */}
                  <div className="lg:col-span-5 space-y-2.5">
                    {STACK_LAYERS.map((layer, idx) => {
                      const active = selectedLayer === idx;
                      return (
                        <button
                          key={layer.num}
                          onClick={() => setSelectedLayer(idx)}
                          className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                            active
                              ? 'bg-[#111827] text-white border-[#111827] shadow-md'
                              : 'bg-white text-gray-800 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span className={`font-mono text-xs font-black px-2.5 py-1 rounded-lg ${
                              active ? 'bg-[#CC2027] text-white' : 'bg-gray-100 text-gray-600'
                            }`}>
                              {layer.num}
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-bold truncate">{layer.title}</div>
                              <div className={`text-[11px] truncate ${active ? 'text-gray-300' : 'text-gray-500'}`}>
                                {layer.role}
                              </div>
                            </div>
                          </div>
                          <ChevronRight className={`w-4 h-4 shrink-0 ${active ? 'text-red-400' : 'text-gray-400'}`} />
                        </button>
                      );
                    })}
                  </div>

                  {/* Panel de Detalle de la Capa */}
                  <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-2xs flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gray-100">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-black px-2.5 py-1 rounded bg-[#CC2027] text-white">
                            CAPA {currentLayer.num}
                          </span>
                          <h3 className="text-xl font-extrabold text-[#111827]">{currentLayer.title}</h3>
                        </div>
                        <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${currentLayer.badgeColor}`}>
                          {currentLayer.nature}
                        </span>
                      </div>

                      <p className="text-sm text-gray-700 leading-relaxed font-medium">
                        {currentLayer.summary}
                      </p>

                      <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1.5">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
                          <Code2 className="w-3.5 h-3.5 text-[#CC2027]" /> Cómo funciona bajo el capó
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">{currentLayer.details}</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-red-50/50 border border-red-100 flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-[#CC2027] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#CC2027]">
                          Aplicación en Grupo Prosur
                        </div>
                        <p className="text-xs text-gray-700 mt-1 leading-relaxed">{currentLayer.prosurUse}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Sub-bloque: Anatomía y Simulador de Hooks */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Catálogo de Eventos Lifecycle */}
              <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
                    <Workflow className="w-4 h-4 text-[#CC2027]" />
                    <span>7 Eventos del Ciclo de Vida (Hooks)</span>
                  </h3>
                  <span className="text-[10px] font-mono font-bold text-gray-400">STDIN JSON · EXIT 0 / 2</span>
                </div>

                {(() => {
                  const HOOK_EVENTS: Record<string, { when: string; canBlock: boolean; desc: string; example: string }> = {
                    SessionStart: {
                      when: 'Al iniciar o reanudar sesión',
                      canBlock: false,
                      desc: 'Inyecta variables de entorno, verifica credenciales o carga el estado inicial del repositorio.',
                      example: 'Validar que DATABASE_URL apunte a staging y nunca a producción.'
                    },
                    UserPromptSubmit: {
                      when: 'Justo al enviar el prompt',
                      canBlock: true,
                      desc: 'Escanea la entrada del usuario para detectar secretos expuestos (API keys, contraseñas) o inyectar contexto corporativo.',
                      example: 'Detectar si el usuario pegó una contraseña SMTP y advertir antes de enviarla al LLM.'
                    },
                    PreToolUse: {
                      when: 'Antes de ejecutar una herramienta',
                      canBlock: true,
                      desc: 'El guardrail principal de seguridad. Evalúa el payload (tool + args) y puede bloquear con exit code 2 enviando el motivo por stderr.',
                      example: 'Matcher "Bash": bloquear "rm -rf", "DROP TABLE" o acceso a archivos ".env".'
                    },
                    PostToolUse: {
                      when: 'Inmediatamente después del éxito',
                      canBlock: false,
                      desc: 'Transforma o audita resultados: ejecuta formateadores (Prettier/Ruff), linters o envía trazas a OpenTelemetry.',
                      example: 'Matcher "Write|Edit": correr "eslint --fix" automáticamente tras cada edición.'
                    },
                    Stop: {
                      when: 'Cuando el agente intenta finalizar',
                      canBlock: true,
                      desc: 'Control de calidad final. Puede rechazar la finalización (exit 2) si las pruebas automatizadas fallan o faltan validaciones.',
                      example: 'Impedir que el agente entregue la tarea si "npm run build" o los tests fallan.'
                    },
                    SubagentStop: {
                      when: 'Al terminar un subagente',
                      canBlock: true,
                      desc: 'Valida que el trabajador aislado haya cumplido su contrato de salida antes de devolver el resumen al orquestador.',
                      example: 'Verificar que el subagente revisor incluyó evidencia de archivos leídos.'
                    },
                    PreCompact: {
                      when: 'Antes de compactar el contexto',
                      canBlock: false,
                      desc: 'Respalda decisiones críticas, variables de estado o rutas clave antes de que el historial antiguo sea resumido.',
                      example: 'Guardar un snapshot del plan activo en logs antes de liberar ventana de tokens.'
                    }
                  };

                  const currentHook = HOOK_EVENTS[selectedHookEvent];

                  return (
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {Object.keys(HOOK_EVENTS).map((ev) => (
                          <button
                            key={ev}
                            onClick={() => setSelectedHookEvent(ev)}
                            className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold transition-all cursor-pointer ${
                              selectedHookEvent === ev
                                ? 'bg-[#CC2027] text-white shadow-xs'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {ev}
                          </button>
                        ))}
                      </div>

                      <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-sm font-black text-[#111827]">{selectedHookEvent}</span>
                          <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                            currentHook.canBlock
                              ? 'bg-red-50 text-[#CC2027] border-red-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}>
                            {currentHook.canBlock ? 'Puede Bloquear (Exit 2)' : 'Observabilidad / Enriquecimiento'}
                          </span>
                        </div>
                        <div className="text-[11px] font-semibold text-gray-500">
                          Disparador: <span className="text-gray-800">{currentHook.when}</span>
                        </div>
                        <p className="text-xs text-gray-700 leading-relaxed">{currentHook.desc}</p>
                        <div className="p-3 rounded-lg bg-white border border-gray-200 text-[11px] text-gray-600 font-mono">
                          <span className="text-[#CC2027] font-bold">Ejemplo:</span> {currentHook.example}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Simulador Interactivo de Ejecución de Hooks */}
              <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-[#111827] text-white border border-gray-800 shadow-md flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-800">
                    <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-[#CC2027]" />
                      <span>Simulador: Flujo de Guardrails en Vivo</span>
                    </h3>
                    <span className="text-[10px] font-mono text-emerald-400">Harness Sandbox</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => runHookSimulation('blocked')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        hookSimScenario === 'blocked' ? 'bg-[#CC2027] text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      <Lock className="w-3.5 h-3.5" /> Bloqueo PreToolUse
                    </button>
                    <button
                      onClick={() => runHookSimulation('safe')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        hookSimScenario === 'safe' ? 'bg-emerald-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" /> Flujo Seguro + PostToolUse
                    </button>
                    <button
                      onClick={() => runHookSimulation('test-fail')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        hookSimScenario === 'test-fail' ? 'bg-amber-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      <GitBranch className="w-3.5 h-3.5" /> Rechazo en Stop
                    </button>
                  </div>
                </div>

                {/* Consola Visual */}
                <div className="p-4 rounded-xl bg-black/50 border border-gray-800 font-mono text-[11px] space-y-2.5 min-h-[190px]">
                  {hookSimStep === 0 ? (
                    <div className="text-gray-400 py-8 text-center">
                      Selecciona un escenario arriba para observar cómo el Harness intercepta al modelo.
                    </div>
                  ) : (
                    <>
                      <div className="text-gray-300">
                        <span className="text-blue-400">[1. LLM Intent]</span>{' '}
                        {hookSimScenario === 'blocked' && 'ToolCall: Bash({ command: "cat .env && rm -rf ./dist" })'}
                        {hookSimScenario === 'safe' && 'ToolCall: Edit({ path: "src/billing.ts", ... })'}
                        {hookSimScenario === 'test-fail' && 'AgentSignal: "Tarea completada, listo para responder al usuario."'}
                      </div>
                      {hookSimStep >= 2 && (
                        <div className="text-gray-300">
                          <span className="text-amber-400">[2. Hook Match]</span>{' '}
                          {hookSimScenario === 'blocked' && 'Dispara PreToolUse (matcher: "Bash") → stdin JSON enviado al validador.'}
                          {hookSimScenario === 'safe' && 'Dispara PreToolUse (matcher: "Write|Edit") → ruta permitida (exit 0).'}
                          {hookSimScenario === 'test-fail' && 'Dispara Stop Hook → ejecutando "npm test" de verificación...'}
                        </div>
                      )}
                      {hookSimStep >= 3 && (
                        <div className={hookSimScenario === 'safe' ? 'text-emerald-400' : 'text-red-400'}>
                          <span className="font-bold">[3. Decisión]</span>{' '}
                          {hookSimScenario === 'blocked' && 'EXIT CODE 2 (BLOQUEADO): Acceso a .env y comando destructivo prohibidos.'}
                          {hookSimScenario === 'safe' && 'EJECUTADO → Dispara PostToolUse: eslint --fix + traza OpenTelemetry.'}
                          {hookSimScenario === 'test-fail' && 'EXIT CODE 2 (RECHAZADO): 2 pruebas unitarias fallaron en billing.test.ts.'}
                        </div>
                      )}
                      {hookSimStep >= 4 && (
                        <div className="pt-2 border-t border-gray-800 text-gray-200 flex items-center gap-2">
                          {hookSimScenario === 'safe' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                          )}
                          <span>
                            {hookSimScenario === 'blocked' && 'El sistema protegió los secretos sin depender de la memoria del modelo.'}
                            {hookSimScenario === 'safe' && 'Cambio aplicado, formateado y auditado automáticamente.'}
                            {hookSimScenario === 'test-fail' && 'El Harness obliga al agente a corregir el fallo antes de terminar.'}
                          </span>
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div className="text-[11px] text-gray-400 flex items-center justify-between">
                  <span>Regla de Oro: Prompts guían · Hooks garantizan</span>
                  <span className="font-mono text-gray-500">100% Determinista</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* SECCIÓN C: OBSERVATORIO WEF 2025–2030                        */}
        {/* ============================================================ */}
        {(activeSection === 'all' || activeSection === 'wef') && (
        <div className="space-y-12 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-gray-500">
              <Globe className="w-4 h-4 text-[#CC2027]" />
              <span>Observatorio Económico WEF Davos · The Future of Jobs Report 2025–2030</span>
            </div>
            <span className="text-[10px] text-gray-500 font-mono bg-gray-100 px-2.5 py-1 rounded border border-gray-200">
              MUESTRA: 1,000+ EMPLEADORES · 14M TRABAJADORES · 55 ECONOMÍAS
            </span>
          </div>

        {/* ============================================================ */}
        {/* SECCIÓN 1: ESTRATEGIAS EMPRESARIALES FRENTE A LA IA (LO PRIMERO) */}
        {/* ============================================================ */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gray-100 text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">
                <Briefcase className="w-3.5 h-3.5 text-[#CC2027]" />
                <span>Adopción y Reestructuración Corporativa</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
                Estrategias Empresariales frente a la IA
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Cómo planean las empresas globales transformar sus plantillas en respuesta a la IA
              </p>
            </div>
            <span className="text-xs font-mono text-gray-400 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-2xs">
              Fuente: WEF 2025 · Fig. 3.1 & 4.8
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Columna Izquierda: Planes de Acción (Barras de Progreso) */}
            <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#CC2027]" />
                  <span>Planes de Acción Empresarial ante la IA</span>
                </h3>
                <span className="text-[11px] text-gray-400 font-semibold">% de Empleadores</span>
              </div>

              <div className="space-y-5">
                {/* Item 1 */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-semibold text-gray-900">Capacitar al personal existente para colaborar con la IA</span>
                    <span className="font-bold text-gray-900 font-mono">77% de empleadores</span>
                  </div>
                  <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-600 rounded-full transition-all duration-700" style={{ width: '77%' }}></div>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-semibold text-gray-900">Contratar ingenieros para diseñar herramientas de IA específicas</span>
                    <span className="font-bold text-gray-900 font-mono">69% de empleadores</span>
                  </div>
                  <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500 rounded-full transition-all duration-700" style={{ width: '69%' }}></div>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-semibold text-gray-900">Contratar talento general con habilidades para trabajar con IA</span>
                    <span className="font-bold text-gray-900 font-mono">62% de empleadores</span>
                  </div>
                  <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full transition-all duration-700" style={{ width: '62%' }}></div>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-semibold text-gray-900">Reorientar el modelo de negocio hacia oportunidades creadas por la IA</span>
                    <span className="font-bold text-gray-900 font-mono">50% de empleadores</span>
                  </div>
                  <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 rounded-full transition-all duration-700" style={{ width: '50%' }}></div>
                  </div>
                </div>

                {/* Item 5 (Reducción en rojo Prosur) */}
                <div className="space-y-2 pt-1 border-t border-gray-100">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-semibold text-[#CC2027]">Reducir personal en áreas operativas automatizables por IA</span>
                    <span className="font-bold text-[#CC2027] font-mono">40% de empleadores</span>
                  </div>
                  <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#CC2027] rounded-full transition-all duration-700" style={{ width: '40%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Iniciativas Institucionales */}
            <div className="lg:col-span-4 flex flex-col gap-5 justify-between">
              
              {/* Tarjeta Reskilling Revolution */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-2xs flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2.5 text-[#111827] font-bold text-sm mb-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
                      <Award className="w-4 h-4" />
                    </div>
                    <span>Reskilling Revolution (WEF)</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Iniciativa global con la meta de brindar mejor educación, habilidades y oportunidades a <strong>1,000 millones de personas</strong> para 2030.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <span className="inline-block text-[11px] font-bold px-3 py-1.5 rounded-lg bg-gray-100 text-gray-800">
                    Meta: 1 Mil Millones de Personas
                  </span>
                </div>
              </div>

              {/* Tarjeta Jobs Initiative */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-2xs flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2.5 text-[#111827] font-bold text-sm mb-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700">
                      <Share2 className="w-4 h-4" />
                    </div>
                    <span>Jobs Initiative</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Red multisectorial de gobiernos, empresas y academia para co-diseñar los empleos del mañana y garantizar transiciones de empleo seguras para trabajadores desplazados.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <span className="inline-block text-[11px] font-bold px-3 py-1.5 rounded-lg bg-gray-100 text-gray-800">
                    Alianza Público-Privada Global
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECCIÓN 2: EVOLUCIÓN DE HABILIDADES CLAVE (SEGUNDO)          */}
        {/* ============================================================ */}
        <section className="space-y-6 pt-4 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gray-100 text-gray-700 text-xs font-bold uppercase tracking-wider mb-2">
                <Zap className="w-3.5 h-3.5 text-[#CC2027]" />
                <span>Transformación del Talento</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
                Evolución de Habilidades Clave
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Crecimiento neto de demanda por empleadores vs primer declive histórico de habilidades físicas
              </p>
            </div>

            <div className="px-3.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
              Disrupción global: <span className="font-bold text-amber-900">39% de habilidades</span> cambiarán para 2030
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Columna Izquierda: Top Habilidades en Crecimiento (1 a 6 + Grid 7 a 10) */}
            <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span>Top Habilidades con Mayor Crecimiento Neto (+%)</span>
                </h3>
                <span className="text-[11px] text-gray-400 font-semibold">Balance Neto Demanda</span>
              </div>

              {/* Lista 1 a 6 con barras */}
              <div className="space-y-4">
                {[
                  { pos: '1', name: 'Inteligencia Artificial y Big Data', pct: '+87% neto', width: '87%', color: 'bg-teal-500' },
                  { pos: '2', name: 'Redes y Ciberseguridad', pct: '+70% neto', width: '70%', color: 'bg-teal-600' },
                  { pos: '3', name: 'Alfabetización Tecnológica', pct: '+68% neto', width: '68%', color: 'bg-teal-600' },
                  { pos: '4', name: 'Pensamiento Creativo', pct: '+66% neto', width: '66%', color: 'bg-blue-600' },
                  { pos: '5', name: 'Resiliencia, Flexibilidad y Agilidad', pct: '+66% neto', width: '66%', color: 'bg-blue-600' },
                  { pos: '6', name: 'Curiosidad y Aprendizaje Continuo', pct: '+61% neto', width: '61%', color: 'bg-blue-500' },
                ].map((item, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="font-semibold text-gray-900">{item.pos}. {item.name}</span>
                      <span className="font-bold text-teal-700 font-mono text-xs">{item.pct}</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full transition-all duration-700`} style={{ width: item.width }}></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Grid 7 a 10 */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                  <div className="text-xs text-gray-500">7. Liderazgo e Influencia</div>
                  <div className="text-base font-bold text-gray-900 font-mono mt-0.5">+58% neto</div>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                  <div className="text-xs text-gray-500">8. Gestión del Talento</div>
                  <div className="text-base font-bold text-gray-900 font-mono mt-0.5">+58% neto</div>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                  <div className="text-xs text-gray-500">9. Pensamiento Analítico</div>
                  <div className="text-base font-bold text-gray-900 font-mono mt-0.5">+55% neto</div>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200">
                  <div className="text-xs text-gray-500">10. Gestión Ambiental</div>
                  <div className="text-base font-bold text-gray-900 font-mono mt-0.5">+53% neto</div>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Habilidades en Declive & Combinación Humano-Técnica */}
            <div className="lg:col-span-4 flex flex-col gap-5 justify-between">
              
              {/* Tarjeta Hito Histórico: Declive Neto */}
              <div className="p-6 rounded-2xl bg-white border border-red-200/80 shadow-2xs flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2.5 text-[#CC2027] font-bold text-sm mb-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Hito Histórico: Habilidades en Declive</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                    Por <strong>primera vez en la historia</strong> del reporte del WEF, las capacidades de tipo netamente físico registran un declive global neto:
                  </p>

                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-red-50/60 border border-red-100">
                      <div className="flex justify-between items-center text-xs font-bold text-[#CC2027]">
                        <span>Destreza Manual, Resistencia y Precisión</span>
                        <span className="font-mono">-24% neto</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1">Reemplazada por robótica industrial, sensores y maquinaria automatizada.</p>
                    </div>

                    <div className="p-3 rounded-xl bg-red-50/60 border border-red-100">
                      <div className="flex justify-between items-center text-xs font-bold text-[#CC2027]">
                        <span>Lectura, Escritura y Matemáticas Básicas</span>
                        <span className="font-mono">-4% neto</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1">Desplazamiento de tareas mecánicas por modelos de lenguaje e interfaces.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tarjeta Combinación Humano-Técnica */}
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-2xs flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Combinación Humano-Técnica</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    El informe subraya que el éxito laboral hacia 2030 no radica solo en conocimientos técnicos de código, sino en la sinergia entre <strong>habilidades cognitivas humanas</strong> (pensamiento creativo, resiliencia, empatía con +46%) y <strong>alfabetización en IA</strong>.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] text-gray-400 font-semibold">
                  Eje Pedagógico del Grupo Prosur
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECCIÓN 3: PANEL DE 8 KPIS MACROECONÓMICOS                   */}
        {/* ============================================================ */}
        <section className="space-y-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Métricas Macroeconómicas Clave (WEF 2025)</span>
            <span className="text-[11px] text-gray-400">Proyección agregada a 2030</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-2xs hover:border-gray-300 transition-all">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Creación Bruta</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#111827] my-1 tracking-tight">170 M</div>
              <div className="text-xs font-semibold text-emerald-700">+14% del empleo encuestado</div>
              <div className="text-[10px] text-gray-400 mt-2 pt-2 border-t border-gray-100">Roles tecnológicos y de primera línea</div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-2xs hover:border-gray-300 transition-all">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Desplazamiento</span>
                <TrendingDown className="w-4 h-4 text-[#CC2027]" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#111827] my-1 tracking-tight">92 M</div>
              <div className="text-xs font-semibold text-[#CC2027]">8% de puestos obsoletos</div>
              <div className="text-[10px] text-gray-400 mt-2 pt-2 border-t border-gray-100">Clericales, cajas y captura de datos</div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-2xs hover:border-gray-300 transition-all">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Balance Neto Global</span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Neto</span>
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#111827] my-1 tracking-tight">+78 M</div>
              <div className="text-xs font-semibold text-emerald-700">+7% de expansión neta</div>
              <div className="text-[10px] text-gray-400 mt-2 pt-2 border-t border-gray-100">Mayor creación que destrucción</div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-2xs hover:border-gray-300 transition-all">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Rotación Laboral (Churn)</span>
                <span className="text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">Estructural</span>
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#111827] my-1 tracking-tight">22%</div>
              <div className="text-xs font-semibold text-gray-600">Reasignación de puestos</div>
              <div className="text-[10px] text-gray-400 mt-2 pt-2 border-t border-gray-100">1 de cada 5 roles cambiará de perfil</div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-2xs hover:border-gray-300 transition-all">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Disrupción de Habilidades</span>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Skills</span>
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#111827] my-1 tracking-tight">39%</div>
              <div className="text-xs font-semibold text-amber-700">Habilidades transformadas</div>
              <div className="text-[10px] text-gray-400 mt-2 pt-2 border-t border-gray-100">Exige reskilling continuo al 2030</div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-2xs hover:border-gray-300 transition-all">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Asignación Salarial</span>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">Presupuesto</span>
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#111827] my-1 tracking-tight">52%</div>
              <div className="text-xs font-semibold text-blue-700">Aumentará presupuestos</div>
              <div className="text-[10px] text-gray-400 mt-2 pt-2 border-t border-gray-100">Para retención de perfiles especializados</div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-2xs hover:border-gray-300 transition-all">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Adopción Tecnológica</span>
                <Cpu className="w-4 h-4 text-[#CC2027]" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#111827] my-1 tracking-tight">88%</div>
              <div className="text-xs font-semibold text-[#CC2027]">Programas de IA activos</div>
              <div className="text-[10px] text-gray-400 mt-2 pt-2 border-t border-gray-100">Integración en flujos y copilotos</div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-2xs hover:border-gray-300 transition-all">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Gobernanza y Diversidad</span>
                <Award className="w-4 h-4 text-purple-600" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#111827] my-1 tracking-tight">83%</div>
              <div className="text-xs font-semibold text-purple-700">Prioridad DEI sostenida</div>
              <div className="text-[10px] text-gray-400 mt-2 pt-2 border-t border-gray-100">Inclusión como eje de captación</div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECCIÓN 4: BASE DE DATOS Y FILTRO DE ROLES                   */}
        {/* ============================================================ */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div>
              <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
                <Search className="w-4 h-4 text-[#CC2027]" />
                <span>Explorador de Hallazgos en Tiempo Real</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Búsqueda directa sobre la base de datos indexada del informe.</p>
            </div>
            <span className="text-xs font-mono font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded">
              {filteredItems.length} registros encontrados
            </span>
          </div>

          {/* Input de Búsqueda */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por rol o competencia (ej: 'IA', 'Agrícolas', 'Cajeros', 'Software', 'Reskilling')..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 text-xs sm:text-sm font-medium focus:outline-none focus:bg-white focus:border-[#CC2027] focus:ring-2 focus:ring-red-600/10 transition-all"
            />
          </div>

          {/* Filtros Funcionales */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Todos los Registros' },
              { id: 'empleos-crecimiento', label: 'Roles en Expansión' },
              { id: 'empleos-declive', label: 'Roles en Contracción' },
              { id: 'habilidades', label: 'Habilidades Críticas' },
              { id: 'macrotendencias', label: 'Macrotendencias Globales' },
            ].map(tab => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                    isActive 
                      ? 'bg-[#111827] text-white shadow-2xs' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200/80 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Grid de Registros */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[380px] overflow-y-auto p-1">
            {filteredItems.length === 0 ? (
              <div className="col-span-full py-12 text-center text-gray-400 text-xs font-semibold uppercase tracking-wider">
                No se encontraron registros para los criterios seleccionados.
              </div>
            ) : (
              filteredItems.map((item, idx) => (
                <div 
                  key={idx} 
                  className="p-4 rounded-xl bg-gray-50/70 hover:bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-gray-900 leading-snug">
                        {item.rol}
                      </span>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded whitespace-nowrap ${
                        item.isPositive 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-red-50 text-[#CC2027] border border-red-200'
                      }`}>
                        {item.metric}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed font-normal">{item.desc}</p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-gray-200/70 flex items-center justify-between text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                    <span>{item.tag}</span>
                    <span className="text-gray-400">{item.fuente}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ============================================================ */}
        {/* SECCIÓN 5: VISUALIZACIÓN GRÁFICA & 100 TRABAJADORES          */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Gráfico Horizontal Chart.js */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#CC2027]" />
                  <span>Balance de Roles Clave (Millones de Puestos)</span>
                </h3>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Fuente: WEF Davos
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                Contraste entre los roles de mayor generación absoluta en la economía real versus las ocupaciones administrativas con mayor desplazamiento por automatización.
              </p>
            </div>
            
            <div className="h-72 w-full">
              <canvas ref={chartCanvasRef}></canvas>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-medium">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#1f2937] rounded-xs"></span> Creación Neta Absoluta</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#CC2027] rounded-xs"></span> Contracción / Desplazamiento</span>
            </div>
          </div>

          {/* Simulador 100 Trabajadores */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#CC2027]" />
                  <span>Modelo de los 100 Trabajadores</span>
                </h3>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-gray-100 px-2 py-0.5 rounded">
                  Tasa de Reskilling 2030
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                De cada 100 trabajadores en la muestra global, 59 requerirán intervención de capacitación (29 upskilling en su puesto, 19 reubicación y 11 en riesgo severo).
              </p>
              
              <div className="grid grid-cols-10 gap-1.5 p-3.5 bg-gray-50 rounded-xl border border-gray-200">
                {workers.map((w, index) => (
                  <div
                    key={index}
                    title={w.label}
                    className={`w-full aspect-square rounded-xs ${w.color} opacity-95 hover:opacity-100 hover:scale-125 transition-all cursor-pointer`}
                  />
                ))}
              </div>
            </div>

            <div className="text-xs text-gray-700 mt-6 pt-4 border-t border-gray-100 flex flex-wrap gap-3 justify-between font-semibold">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-emerald-600"></span> 41 Estables</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-blue-600"></span> 29 Upskilling</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-amber-500"></span> 19 Reskilling</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#CC2027]"></span> 11 Riesgo</span>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* SECCIÓN 6: TERMINAL DE CONSULTA REFERENCIADA                 */}
        {/* ============================================================ */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-700">
                <FileText className="w-4 h-4 text-[#CC2027]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider">
                  Terminal de Consulta de Inteligencia Económica
                </h3>
                <p className="text-xs text-gray-500 font-normal">
                  Indexación directa del reporte oficial del Foro Económico Mundial
                </p>
              </div>
            </div>

            <button 
              onClick={handleClearChat}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> 
              <span>Limpiar Consulta</span>
            </button>
          </div>

          {/* Consultas Sugeridas */}
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => handleSendMessage('¿Qué modelos salieron en Q4 2026 (Gemini 4, GPT-6.2, Claude 5.5)?')}
              className="text-xs px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-[#CC2027] border border-red-200 transition-colors font-semibold cursor-pointer"
            >
              Novedades IA Q4 2026
            </button>
            <button 
              onClick={() => handleSendMessage('¿Qué es el Agent Harness y la ecuación Modelo + Harness?')}
              className="text-xs px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-[#CC2027] border border-red-200 transition-colors font-semibold cursor-pointer"
            >
              Agent Harness (2026)
            </button>
            <button 
              onClick={() => handleSendMessage('¿Cómo funcionan los Hooks PreToolUse, PostToolUse y Stop?')}
              className="text-xs px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-[#CC2027] border border-red-200 transition-colors font-semibold cursor-pointer"
            >
              Hooks y Guardrails
            </button>
            <button 
              onClick={() => handleSendMessage('¿Cuáles son las estrategias empresariales frente a la IA?')}
              className="text-xs px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 transition-colors font-medium cursor-pointer"
            >
              Estrategias empresariales ante IA
            </button>
            <button 
              onClick={() => handleSendMessage('¿Cuáles son las habilidades con mayor crecimiento neto?')}
              className="text-xs px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 transition-colors font-medium cursor-pointer"
            >
              Evolución de habilidades clave
            </button>
            <button 
              onClick={() => handleSendMessage('¿Cuáles empleos crecen más en volumen?')}
              className="text-xs px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 transition-colors font-medium cursor-pointer"
            >
              Crecimiento por volumen de puestos
            </button>
          </div>

          {/* Historial de Respuestas */}
          <div ref={chatStreamRef} className="space-y-3.5 max-h-60 overflow-y-auto p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs">
            {chatMessages.map((msg, i) => (
              <div key={i} className="flex gap-3">
                <span className={`font-bold uppercase tracking-wider shrink-0 ${msg.isAssistant ? 'text-[#CC2027]' : 'text-gray-900'}`}>
                  {msg.sender}:
                </span>
                <span className="text-gray-800 leading-relaxed whitespace-pre-line font-normal">{msg.text}</span>
              </div>
            ))}
          </div>

          {/* Formulario de Consulta */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} 
            className="flex gap-2.5"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Escribe tu consulta sobre los datos del informe WEF..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder-gray-400 font-medium focus:outline-none focus:bg-white focus:border-[#CC2027] focus:ring-2 focus:ring-red-600/10 transition-all"
            />
            <button 
              type="submit" 
              className="px-5 py-2.5 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-2xs flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Consultar</span>
            </button>
          </form>
        </div>
        </div>
        )}

        {/* ============================================================ */}
        {/* SECCIÓN D: VIDEOTECA ESTRATÉGICA (HARNESS, HOOKS, MCP Y WEF) */}
        {/* ============================================================ */}
        {(activeSection === 'all' || activeSection === 'videos') && (() => {
          const VIDEOS_CATALOG = [
            {
              id: '0VKqY8af-OA',
              cat: 'news' as const,
              badge: 'Noticias IA · Español',
              title: 'Los Agentes Autónomos YA PIENSAN durante HORAS... ¿Qué va a pasar?',
              source: 'Dot CSV (Carlos Santana) · YouTube',
              desc: 'Análisis en español sobre el salto de los chatbots a los agentes autónomos de largo horizonte capaces de investigar, planear y ejecutar tareas completas.'
            },
            {
              id: 'zEwCxAI81Xs',
              cat: 'news' as const,
              badge: 'Estrategia IA · Español',
              title: 'La IA ya no sorprende: así hay que usarla ahora',
              source: 'Carlos Santana (@DotCSV) · YouTube',
              desc: 'Cómo pasar de probar herramientas por novedad a integrar la inteligencia artificial en procesos reales de negocio y productividad diaria.'
            },
            {
              id: 'p3QoYt_ewSo',
              cat: 'news' as const,
              badge: 'Formación IA · Español',
              title: 'IA en 2026: Agentes, Automatización y Flujos de Trabajo',
              source: 'Jon Hernández y Romuald Fons · YouTube',
              desc: 'Guía práctica en español sobre cómo delegar tareas complejas, automatizar procesos y aprovechar agentes de IA en el entorno laboral.'
            },
            {
              id: 'uwTMuFvSQtw',
              cat: 'news' as const,
              badge: 'Tendencias Globales',
              title: "We've Finally Entered the Era of AI Agents!",
              source: 'Matt Wolfe · YouTube',
              desc: 'Panorama de la nueva ola de agentes de IA en 2026 y cómo las plataformas están pasando de responder preguntas a operar software.'
            },
            {
              id: '9OQ5vaYbGV0',
              cat: 'news' as const,
              badge: 'Resumen Ecosistema',
              title: "Google's AI endgame is here… everything you missed at I/O 2026",
              source: 'Fireship · YouTube',
              desc: 'Resumen ágil de las novedades del ecosistema Google AI, modelos frontera y capacidades agénticas presentadas en 2026.'
            },
            {
              id: '2dx5CPPRsM4',
              cat: 'harness' as const,
              badge: 'Harness & Agentes',
              title: 'Harness Engineering Masterclass (Claude Code)',
              source: 'Arquitectura Agéntica · YouTube',
              desc: 'Cómo el entorno alrededor del LLM (bucle agéntico, archivos de contexto, sandboxes, subagentes y evaluaciones) define el desempeño real en producción.'
            },
            {
              id: 'WwD3ANglHeE',
              cat: 'harness' as const,
              badge: 'Hooks Deterministas',
              title: 'Claude Code Hooks Explained | Agentic Engineering',
              source: 'Ingeniería de Guardrails · YouTube',
              desc: 'Uso práctico de PreToolUse, PostToolUse y Stop hooks para bloquear comandos riesgosos, ejecutar linters automáticos y validar pruebas.'
            },
            {
              id: 'uhJJgc-0iTQ',
              cat: 'mcp' as const,
              badge: 'Patrones Multi-Agente',
              title: 'Building More Effective AI Agents (Anthropic)',
              source: 'Anthropic · YouTube',
              desc: 'El equipo de Anthropic explica patrones efectivos para sistemas multiagente, Skills reutilizables e integración segura con servidores MCP.'
            },
            {
              id: 'kQmXtrmQ5Zg',
              cat: 'mcp' as const,
              badge: 'Taller MCP',
              title: 'Building Agents with Model Context Protocol (MCP)',
              source: 'Mahesh Murag (Anthropic) · YouTube',
              desc: 'Taller completo sobre la filosofía de MCP, descubrimiento dinámico de herramientas y conexión estandarizada con datos corporativos.'
            },
            {
              id: 'v3Fr2JR47KA',
              cat: 'mcp' as const,
              badge: 'Ecosistema MCP',
              title: 'The Future of MCP — David Soria Parra',
              source: 'Anthropic · YouTube',
              desc: 'Visión técnica sobre la evolución del protocolo MCP, escalamiento empresarial y estándares de conectividad para agentes.'
            },
            {
              id: 'OcaoBKZVxeY',
              cat: 'wef' as const,
              badge: 'Futuro del Trabajo',
              title: 'World in Numbers: Jobs and Tasks (WEF Davos)',
              source: 'World Economic Forum · YouTube',
              desc: 'Sesión oficial del Foro Económico Mundial sobre el impacto de la IA, la automatización y la reconversión de habilidades hacia 2030.'
            }
          ];

          const ALL_VIDEOS = [...customVideos, ...VIDEOS_CATALOG];
          const visibleVideos = videoCategory === 'all'
            ? ALL_VIDEOS
            : ALL_VIDEOS.filter(v => v.cat === videoCategory);

          return (
            <section className="space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
                    Videoteca de Frontera IA y Futuro del Trabajo
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Charlas técnicas, talleres oficiales de Anthropic sobre MCP/Agentes, Hooks y sesiones del Foro Económico Mundial.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <div className="flex flex-wrap gap-1.5 bg-gray-100 p-1 rounded-xl border border-gray-200">
                    {[
                      { id: 'all', label: 'Todos' },
                      { id: 'news', label: 'Noticias y Divulgación IA' },
                      { id: 'harness', label: 'Harness y Hooks' },
                      { id: 'mcp', label: 'MCP y Agentes' },
                      { id: 'wef', label: 'WEF Empleo' }
                    ].map(f => (
                      <button
                        key={f.id}
                        onClick={() => setVideoCategory(f.id as any)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          videoCategory === f.id
                            ? 'bg-white text-gray-900 shadow-2xs'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {isAdminUser && (
                    <button
                      type="button"
                      onClick={() => { setVideoFormError(null); setShowAddVideoModal(true); }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Agregar Video</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleVideos.map((v: any) => (
                  <div
                    key={v.dbId || v.id}
                    onClick={() => setActiveVideo(v)}
                    className="group text-left rounded-2xl bg-white border border-gray-200 hover:border-[#CC2027] shadow-2xs hover:shadow-md overflow-hidden transition-all flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="relative aspect-video bg-gray-900 overflow-hidden">
                        <img
                          src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                          alt={v.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-[#CC2027] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </div>
                        </div>
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-xs text-white text-[11px] font-semibold">
                          {v.badge}
                        </span>
                        {isAdminUser && v.isCustom && v.dbId && (
                          <button
                            type="button"
                            onClick={(e) => handleDeleteCustomVideo(v.dbId, e)}
                            className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/70 hover:bg-red-600 text-white transition-colors cursor-pointer"
                            title="Eliminar video"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <div className="p-5 space-y-2">
                        <h3 className="text-base font-bold text-gray-900 group-hover:text-[#CC2027] transition-colors leading-snug">
                          {v.title}
                        </h3>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {v.desc}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-medium">
                      <span>{v.source}</span>
                      <span className="text-[#CC2027] font-semibold flex items-center gap-1">
                        Ver video <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })()}

      </main>

      {/* Modal Agregar Video de YouTube (Solo Admin) */}
      {showAddVideoModal && (
        <div
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowAddVideoModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-[#CC2027]" />
                <h3 className="text-base font-bold text-gray-900">Agregar Video de YouTube</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddVideoModal(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-800 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddCustomVideo} className="p-6 space-y-4">
              {videoFormError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  {videoFormError}
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Enlace de YouTube *
                </label>
                <div className="relative">
                  <Link2 className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={newVideoUrl}
                    onChange={(e) => setNewVideoUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#CC2027]"
                  />
                </div>
              </div>

              {extractYouTubeId(newVideoUrl) && (
                <div className="rounded-xl overflow-hidden border border-gray-200 aspect-video bg-gray-900">
                  <img
                    src={`https://img.youtube.com/vi/${extractYouTubeId(newVideoUrl)}/hqdefault.jpg`}
                    alt="Vista previa"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Título del Video *
                </label>
                <input
                  type="text"
                  required
                  value={newVideoTitle}
                  onChange={(e) => setNewVideoTitle(e.target.value)}
                  placeholder="Ej: Novedades Gemini 4 y Agentes en Producción"
                  className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#CC2027]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Categoría
                </label>
                <select
                  value={newVideoCat}
                  onChange={(e) => setNewVideoCat(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#CC2027]"
                >
                  <option value="news">Noticias y Divulgación IA</option>
                  <option value="harness">Harness y Hooks</option>
                  <option value="mcp">MCP y Agentes</option>
                  <option value="wef">WEF Empleo</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Descripción breve (opcional)
                </label>
                <textarea
                  rows={2}
                  value={newVideoDesc}
                  onChange={(e) => setNewVideoDesc(e.target.value)}
                  placeholder="De qué trata este video..."
                  className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#CC2027] resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddVideoModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSavingVideo}
                  className="px-5 py-2.5 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                >
                  {isSavingVideo ? 'Guardando...' : 'Publicar Video'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Reproductor de Video */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-base font-bold text-gray-900 truncate">{activeVideo.title}</h3>
                <p className="text-xs text-gray-500 truncate">{activeVideo.source}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-800 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="px-5 py-3.5 bg-gray-50 text-xs text-gray-600">
              {activeVideo.desc}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}