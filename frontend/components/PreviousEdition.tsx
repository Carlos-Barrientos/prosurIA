import React, { useState, useMemo } from 'react';
import {
  Trophy,
  Medal,
  Play,
  ArrowLeft,
  Sparkles,
  Award,
  Building2,
  Users,
  X,
  ExternalLink,
  Video,
  Search,
  Star,
  Film,
  ArrowUpDown,
} from 'lucide-react';

interface PreviousEditionProps {
  setView: (view: string) => void;
}

export interface PreviousProject {
  id: string;
  rank?: 1 | 2 | 3;
  title: string;
  company: string;
  team: string;
  description: string;
  score: number;
  evals: number;
  videoUrl: string;
  summaryUrl?: string;
  youtubeId?: string;
  summaryYoutubeId?: string;
}

const ytEmbed = (id: string) => `https://www.youtube.com/embed/${id}`;

const PREVIOUS_PROJECTS: PreviousProject[] = [
  // --- PODIO OFICIAL ---
  {
    id: '13',
    rank: 1,
    title: 'Los GuardIAnes del Activo 🦹‍♂️🤖',
    company: 'CaFi',
    team: 'La patrulla del chip perdido — Stephanie Hernández, Cesar Flores, Vicente Jimenez Najera',
    description: 'Control inteligente de activos fijos y flotilla mediante OCR, LLM y códigos QR.',
    score: 94.33,
    evals: 9,
    videoUrl: ytEmbed('43ggRqr3-E8'),
    summaryUrl: ytEmbed('ZifP67p7HG8'),
    youtubeId: '43ggRqr3-E8',
    summaryYoutubeId: 'ZifP67p7HG8',
  },
  {
    id: '4',
    rank: 2,
    title: 'Resurtido_compras_rv',
    company: 'Calzamoda',
    team: 'Procesos — Diego López Guzmán, Felipe de Jesús Paniagua Ruiz',
    description: 'Agente Groq automatizado por correo electrónico para planeación de compras y resurtido desde Microsip.',
    score: 90.33,
    evals: 9,
    videoUrl: ytEmbed('s-FgafasYXE'),
    summaryUrl: ytEmbed('F4qrZhC3sys'),
    youtubeId: 's-FgafasYXE',
    summaryYoutubeId: 'F4qrZhC3sys',
  },
  {
    id: '28',
    rank: 3,
    title: 'BOT_CONTABLE',
    company: 'Grupo Chesa',
    team: 'NIRAM — Angel Marin Ruiz Ruiz',
    description: 'Bot desarrollado con Node.js y Playwright para el registro automático de notas de cargo en SIA.',
    score: 92.38,
    evals: 8,
    videoUrl: ytEmbed('CSSdwZooMAM'),
    summaryUrl: ytEmbed('Pz4jaGWAG6o'),
    youtubeId: 'CSSdwZooMAM',
    summaryYoutubeId: 'Pz4jaGWAG6o',
  },

  // --- GALERÍA COMPLETA DE PROYECTOS CON VIDEO ---
  {
    id: '33',
    title: 'Tablero PitStop: Centralización Operativa y Eliminación de Carga Administrativa',
    company: 'Grupo Chesa',
    team: 'Júpiter',
    description: 'Tablero operativo inteligente para centralización de procesos y reducción de carga administrativa.',
    score: 94.25,
    evals: 8,
    videoUrl: ytEmbed('JfBhb_h6hcM'),
    summaryUrl: ytEmbed('coxwEwiU0Yo'),
    youtubeId: 'JfBhb_h6hcM',
    summaryYoutubeId: 'coxwEwiU0Yo',
  },
  {
    id: '36',
    title: 'Papeles de trabajo (Depreciaciones)',
    company: 'Grupo Prosur',
    team: 'Papeles de trabajo',
    description: 'Automatización de cálculo y generación de papeles de trabajo contables para depreciaciones.',
    score: 94.0,
    evals: 7,
    videoUrl: ytEmbed('J4_WqkOaaOo'),
    summaryUrl: ytEmbed('0il_Me-vwKs'),
    youtubeId: 'J4_WqkOaaOo',
    summaryYoutubeId: '0il_Me-vwKs',
  },
  {
    id: '35',
    title: 'Portal de Accionistas — Grupo Prosur',
    company: 'Grupo Prosur',
    team: 'LexIA',
    description: 'Plataforma inteligente de consulta y gestión documental para accionistas de Grupo Prosur.',
    score: 93.29,
    evals: 7,
    videoUrl: ytEmbed('3j1GKpjSE6s'),
    summaryUrl: ytEmbed('6wo0zEBq5Zw'),
    youtubeId: '3j1GKpjSE6s',
    summaryYoutubeId: '6wo0zEBq5Zw',
  },
  {
    id: '1786469971108',
    title: 'IA Corporativa',
    company: 'Chesa',
    team: 'Chesa',
    description: 'Solución de inteligencia artificial orientada a flujos corporativos internos.',
    score: 93.11,
    evals: 9,
    videoUrl: ytEmbed('ahggxjgnOVA'),
    summaryUrl: ytEmbed('SXCqMQE3zNI'),
    youtubeId: 'ahggxjgnOVA',
    summaryYoutubeId: 'SXCqMQE3zNI',
  },
  {
    id: '34',
    title: 'SAM — Sistema de Análisis Milimétrico',
    company: '5 Pinos',
    team: 'Erick Samuel García Jiménez',
    description: 'Sistema de análisis de alta precisión para optimización operativa.',
    score: 92.88,
    evals: 8,
    videoUrl: ytEmbed('1PtGFbPuQ5s'),
    summaryUrl: ytEmbed('JlolLCboC4g'),
    youtubeId: '1PtGFbPuQ5s',
    summaryYoutubeId: 'JlolLCboC4g',
  },
  {
    id: '14',
    title: 'Conciliación tarjeta clara',
    company: 'CaFi',
    team: 'La santa conciliación',
    description: 'Automatización de conciliaciones financieras para movimientos de tarjetas corporativas.',
    score: 92.0,
    evals: 9,
    videoUrl: ytEmbed('bZ4hOODJ00Q'),
    summaryUrl: ytEmbed('mfCOQsl_ZHs'),
    youtubeId: 'bZ4hOODJ00Q',
    summaryYoutubeId: 'mfCOQsl_ZHs',
  },
  {
    id: '21',
    title: 'Automatización del Seguimiento y Recuperación de Oferta Comercial Nissan',
    company: 'Grupo Chesa',
    team: 'Los chicos que lloran',
    description: 'Seguimiento automatizado con IA para recuperación de ofertas comerciales en agencia Nissan.',
    score: 91.89,
    evals: 9,
    videoUrl: ytEmbed('Z9WVd8a6YTQ'),
    summaryUrl: ytEmbed('1AYZi2cxJrY'),
    youtubeId: 'Z9WVd8a6YTQ',
    summaryYoutubeId: '1AYZi2cxJrY',
  },
  {
    id: '37',
    title: 'VacaIA — Dashboard Inteligente de Vacaciones CHESA',
    company: 'Grupo Chesa',
    team: 'VacaIA',
    description: 'Dashboard inteligente para control, planeación y análisis de vacaciones del personal.',
    score: 91.71,
    evals: 7,
    videoUrl: ytEmbed('L1q11IJ25oA'),
    summaryUrl: ytEmbed('6HGRHmUdokM'),
    youtubeId: 'L1q11IJ25oA',
    summaryYoutubeId: '6HGRHmUdokM',
  },
  {
    id: '1786487225538',
    title: 'Talento IA',
    company: 'Recursos Humanos',
    team: 'Recursos Humanos',
    description: 'Asistente de IA aplicado a procesos de gestión de talento y capital humano.',
    score: 91.71,
    evals: 7,
    videoUrl: ytEmbed('FCYQ4ORBjQk'),
    summaryUrl: ytEmbed('6y9jokKt4S8'),
    youtubeId: 'FCYQ4ORBjQk',
    summaryYoutubeId: '6y9jokKt4S8',
  },
  {
    id: '38',
    title: 'Talento y Desempeño con IA',
    company: 'Grupo Chesa',
    team: 'Talento y Desempeño con IA',
    description: 'Evaluación y seguimiento de talento y desempeño apoyado por inteligencia artificial.',
    score: 91.43,
    evals: 7,
    videoUrl: ytEmbed('p4NQcM1yWRU'),
    summaryUrl: ytEmbed('4zmhcT8JJw4'),
    youtubeId: 'p4NQcM1yWRU',
    summaryYoutubeId: '4zmhcT8JJw4',
  },
  {
    id: '18',
    title: 'Tu GuardIAn CAFI',
    company: 'CaFi',
    team: 'TU GUARDIAN CAFI',
    description: 'Solución inteligente de monitoreo y respaldo operativo para procesos CAFI.',
    score: 91.12,
    evals: 8,
    videoUrl: ytEmbed('tR-KtK6_40s'),
    summaryUrl: ytEmbed('ZAX1q5fWLvo'),
    youtubeId: 'tR-KtK6_40s',
    summaryYoutubeId: 'ZAX1q5fWLvo',
  },
  {
    id: '1786574775988',
    title: 'Políticas y Manuales Chesa',
    company: 'Grupo Chesa',
    team: 'Los chicos que lloran',
    description: 'Base de conocimiento conversacional para consulta inmediata de políticas y manuales internos.',
    score: 91.0,
    evals: 8,
    videoUrl: ytEmbed('3udV-e5hU94'),
    summaryUrl: ytEmbed('e6f6F7kNwEE'),
    youtubeId: '3udV-e5hU94',
    summaryYoutubeId: 'e6f6F7kNwEE',
  },
  {
    id: '1786660274903',
    title: 'Arquitectos de Ideas',
    company: 'Chesa',
    team: 'Chesa',
    description: 'Plataforma de ideación y estructuración operativa asistida por IA.',
    score: 90.88,
    evals: 8,
    videoUrl: ytEmbed('Zz-FKUEESL8'),
    summaryUrl: ytEmbed('bSMUmtWtKb8'),
    youtubeId: 'Zz-FKUEESL8',
    summaryYoutubeId: 'bSMUmtWtKb8',
  },
  {
    id: '1786810907491',
    title: 'Gestión de Cuentas Bancarias',
    company: 'Chesa',
    team: 'Arquitectos de Ideas',
    description: 'Control y gestión automatizada de cuentas bancarias y movimientos financieros.',
    score: 90.71,
    evals: 7,
    videoUrl: ytEmbed('_c9nx5nzCkc'),
    summaryUrl: ytEmbed('zDDHIIaJUY0'),
    youtubeId: '_c9nx5nzCkc',
    summaryYoutubeId: 'zDDHIIaJUY0',
  },
  {
    id: '10',
    title: 'TalentIA360',
    company: 'Grupo Chesa',
    team: 'TalentIA 360',
    description: 'Gestión integral 360° de talento humano con análisis inteligente.',
    score: 90.67,
    evals: 9,
    videoUrl: ytEmbed('IwvkjIr7nSE'),
    summaryUrl: ytEmbed('qBIPXYZ8308'),
    youtubeId: 'IwvkjIr7nSE',
    summaryYoutubeId: 'qBIPXYZ8308',
  },
  {
    id: '22',
    title: 'DataBridge AI',
    company: 'CaFi',
    team: 'Enlace inteligente',
    description: 'Puente inteligente para integración, transformación y análisis de datos entre sistemas.',
    score: 90.22,
    evals: 9,
    videoUrl: ytEmbed('V04eRtJKWvU'),
    summaryUrl: ytEmbed('4YG04zErrbA'),
    youtubeId: 'V04eRtJKWvU',
    summaryYoutubeId: '4YG04zErrbA',
  },
  {
    id: '12',
    title: 'Cumplimiento normativo (STPS)',
    company: 'Grupo Chesa',
    team: 'Smart Norm',
    description: 'Seguimiento automatizado y verificación de cumplimiento normativo STPS.',
    score: 90.11,
    evals: 9,
    videoUrl: ytEmbed('4nCtjSVXW14'),
    summaryUrl: ytEmbed('F-r1Ry3tg9E'),
    youtubeId: '4nCtjSVXW14',
    summaryYoutubeId: 'F-r1Ry3tg9E',
  },
  {
    id: '16',
    title: 'ProsurGPT',
    company: 'CaFi',
    team: 'El oráculo corporativo',
    description: 'Asistente conversacional corporativo entrenado sobre procesos y conocimiento interno.',
    score: 89.78,
    evals: 9,
    videoUrl: ytEmbed('bbBjV9FITZo'),
    summaryUrl: ytEmbed('9KjIPOSKYTg'),
    youtubeId: 'bbBjV9FITZo',
    summaryYoutubeId: '9KjIPOSKYTg',
  },
  {
    id: '23',
    title: 'SubGestor',
    company: 'Otra',
    team: 'El Var del sándwich',
    description: 'Herramienta inteligente para gestión y control operativo.',
    score: 89.78,
    evals: 9,
    videoUrl: ytEmbed('ITFHpjE16d4'),
    summaryUrl: ytEmbed('1MMGgZSNGzU'),
    youtubeId: 'ITFHpjE16d4',
    summaryYoutubeId: '1MMGgZSNGzU',
  },
  {
    id: '15',
    title: 'Plataforma NIF Inteligente',
    company: 'CaFi',
    team: 'El Señor de los arrendamientos',
    description: 'Plataforma especializada en análisis y aplicación inteligente de Normas de Información Financiera.',
    score: 89.67,
    evals: 9,
    videoUrl: ytEmbed('c9H_4gcNm6c'),
    summaryUrl: ytEmbed('Unf3dPdGiSY'),
    youtubeId: 'c9H_4gcNm6c',
    summaryYoutubeId: 'Unf3dPdGiSY',
  },
  {
    id: '8',
    title: 'ContaAnalytics',
    company: 'CaFi',
    team: 'G&A',
    description: 'Analítica contable avanzada y automatización de reportes financieros.',
    score: 89.56,
    evals: 9,
    videoUrl: 'https://drive.google.com/file/d/1x0Gar_Jpi-gyWwPNn-5g2W2IOcBSEFT5/preview',
    summaryUrl: ytEmbed('r5I_xBakif0'),
    summaryYoutubeId: 'r5I_xBakif0',
  },
  {
    id: '29',
    title: 'TalentIQ CAFI — Sistema Inteligente de Talento y Reclutamiento',
    company: 'CaFi',
    team: 'Reclutapower',
    description: 'Sistema inteligente para atracción, filtrado y evaluación de talento en CAFI.',
    score: 89.25,
    evals: 8,
    videoUrl: ytEmbed('QYpogO1_b8w'),
    summaryUrl: ytEmbed('mrJ9e5706JE'),
    youtubeId: 'QYpogO1_b8w',
    summaryYoutubeId: 'mrJ9e5706JE',
  },
  {
    id: '24',
    title: 'La cazatraspasos',
    company: 'CaFi',
    team: 'La cazatraspasos',
    description: 'Detección automatizada y control de traspasos operativos.',
    score: 88.88,
    evals: 8,
    videoUrl: ytEmbed('Zl9sDvBGnZ4'),
    summaryUrl: ytEmbed('v2J6Yi7KIL4'),
    youtubeId: 'Zl9sDvBGnZ4',
    summaryYoutubeId: 'v2J6Yi7KIL4',
  },
  {
    id: '25',
    title: 'Automatización de adquisición de seguros',
    company: 'CaFi',
    team: 'TEAM AMOS',
    description: 'Flujo automatizado con IA para cotización y adquisición de pólizas de seguros.',
    score: 88.88,
    evals: 8,
    videoUrl: ytEmbed('a7vSo6aBeZ8'),
    summaryUrl: ytEmbed('HmdSxvPIUj8'),
    youtubeId: 'a7vSo6aBeZ8',
    summaryYoutubeId: 'HmdSxvPIUj8',
  },
  {
    id: '5',
    title: 'Automatización de captura, asignación de leads y atención de prospectos',
    company: 'CaFi',
    team: 'T-800',
    description: 'Captura automática, asignación inteligente de leads y atención inmediata a prospectos.',
    score: 88.78,
    evals: 9,
    videoUrl: ytEmbed('3eUGEq_6xRY'),
    summaryUrl: ytEmbed('_2SMNuvBx2A'),
    youtubeId: '3eUGEq_6xRY',
    summaryYoutubeId: '_2SMNuvBx2A',
  },
  {
    id: '17',
    title: 'Apex Nissan',
    company: 'Grupo Chesa',
    team: 'Apex GP',
    description: 'Asistente operativo y analítico para procesos comerciales en Nissan.',
    score: 87.33,
    evals: 9,
    videoUrl: ytEmbed('QZa45TAh8Vs'),
    summaryUrl: ytEmbed('zfJp2E7slOo'),
    youtubeId: 'QZa45TAh8Vs',
    summaryYoutubeId: 'zfJp2E7slOo',
  },
  {
    id: '19',
    title: 'Autogestión Sala de Capacitación',
    company: 'Grupo Chesa',
    team: 'Talento Humano',
    description: 'Sistema de autogestión y reserva inteligente para salas de capacitación.',
    score: 85.62,
    evals: 8,
    videoUrl: ytEmbed('i0nIsqLe8YU'),
    summaryUrl: ytEmbed('6splmKgew4M'),
    youtubeId: 'i0nIsqLe8YU',
    summaryYoutubeId: '6splmKgew4M',
  },
  {
    id: '1',
    title: 'RMP CENTER IA',
    company: 'Grupo Chesa',
    team: 'TORQUE LEAD IA',
    description: 'Centro inteligente de gestión y seguimiento comercial con IA.',
    score: 84.56,
    evals: 9,
    videoUrl: ytEmbed('d4OfyethdXI'),
    summaryUrl: ytEmbed('57P-OeObPcg'),
    youtubeId: 'd4OfyethdXI',
    summaryYoutubeId: '57P-OeObPcg',
  },
];

export default function PreviousEdition({ setView }: PreviousEditionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<string>('Todas');
  const [sortBy, setSortBy] = useState<'score' | 'id'>('score');
  const [modalProject, setModalProject] = useState<PreviousProject | null>(null);
  const [modalMode, setModalMode] = useState<'demo' | 'summary'>('demo');

  const winners = useMemo(
    () => PREVIOUS_PROJECTS.filter((p) => p.rank !== undefined).sort((a, b) => (a.rank || 99) - (b.rank || 99)),
    []
  );

  const companies = useMemo(() => {
    const set = new Set(PREVIOUS_PROJECTS.map((p) => p.company));
    return ['Todas', ...Array.from(set)];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PREVIOUS_PROJECTS.filter((p) => {
      const matchesCompany = selectedCompany === 'Todas' || p.company === selectedCompany;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.team.toLowerCase().includes(q) ||
        p.company.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCompany && matchesQuery;
    }).sort((a, b) => {
      if (sortBy === 'score') return b.score - a.score;
      return Number(a.id) - Number(b.id);
    });
  }, [searchQuery, selectedCompany, sortBy]);

  const openVideoModal = (project: PreviousProject, mode: 'demo' | 'summary' = 'demo') => {
    setModalProject(project);
    setModalMode(mode === 'summary' && project.summaryUrl ? 'summary' : 'demo');
  };

  const activeIframeUrl = useMemo(() => {
    if (!modalProject) return '';
    const base = modalMode === 'summary' && modalProject.summaryUrl ? modalProject.summaryUrl : modalProject.videoUrl;
    if (base.includes('youtube.com/embed/')) {
      return `${base}?autoplay=1&rel=0`;
    }
    return base;
  }, [modalProject, modalMode]);

  const podiumOrder = [winners[1], winners[0], winners[2]].filter(Boolean); // 2do, 1ro, 3ro para efecto podio

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#1a1a1a] font-sans antialiased">
      {/* Hero Banner Ejecutivo */}
      <section className="relative bg-[#111827] text-white overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(204,32,39,0.28),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.12),transparent_50%)]" />

        <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              onClick={() => setView('landing')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#E30613]" />
              <span>Concurso 2026–2027</span>
            </button>

            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[11px] font-bold uppercase tracking-widest">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              Archivo Histórico · Jurado y Demos
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight mb-5">
                Edición Anterior:{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-amber-200">
                  Ganadores y Demos
                </span>
              </h1>
              <p className="text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed font-light">
                Revive las soluciones de Inteligencia Artificial que marcaron el estándar operativo en Grupo PROSUR. Explora el podio oficial y reproduce los {PREVIOUS_PROJECTS.length} videos de demostración evaluados por el jurado.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-3">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-2xl sm:text-3xl font-black text-white">{PREVIOUS_PROJECTS.length}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">Demos en Video</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-2xl sm:text-3xl font-black text-amber-400">3</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">Ganadores</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-2xl sm:text-3xl font-black text-[#ff4d55]">94.33</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">Puntaje Top</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Podio Oficial */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 -mt-8 relative z-10 mb-16">
        <div className="bg-white rounded-3xl border border-gray-200/90 shadow-xl p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-100">
            <div>
              <span className="text-[#CC2027] text-[11px] font-black tracking-[0.18em] uppercase block mb-1.5">
                Cuadro de Honor
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900">
                Podio Oficial de Ganadores
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Haz clic en cualquier ganador para reproducir su demo o resumen</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
            {podiumOrder.map((winner) => {
              const isFirst = winner.rank === 1;
              const isSecond = winner.rank === 2;
              const medalColor = isFirst
                ? 'from-amber-400 via-yellow-500 to-amber-600 text-amber-950'
                : isSecond
                ? 'from-slate-300 via-gray-300 to-slate-400 text-slate-900'
                : 'from-amber-600 via-orange-600 to-amber-700 text-white';
              const cardBorder = isFirst
                ? 'border-amber-300 ring-2 ring-amber-400/30 bg-gradient-to-b from-amber-50/50 to-white lg:-translate-y-4'
                : 'border-gray-200 bg-white';
              const placeLabel = isFirst ? '1er Lugar' : isSecond ? '2do Lugar' : '3er Lugar';

              return (
                <div
                  key={winner.id}
                  className={`rounded-2xl border p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${cardBorder} ${
                    isFirst ? 'order-first lg:order-none' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-gradient-to-r shadow-xs ${medalColor}`}
                      >
                        {isFirst ? <Trophy className="w-3.5 h-3.5" /> : <Medal className="w-3.5 h-3.5" />}
                        {placeLabel}
                      </span>

                      <div className="text-right">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                          Promedio Jurado
                        </span>
                        <span className="text-xl font-black text-gray-900">
                          {winner.score.toFixed(2)}
                        </span>
                        <span className="text-[11px] text-gray-400 font-medium"> ({winner.evals} evals)</span>
                      </div>
                    </div>

                    {/* Thumbnail clickable */}
                    {winner.youtubeId && (
                      <button
                        onClick={() => openVideoModal(winner, 'demo')}
                        className="group relative w-full aspect-video rounded-xl overflow-hidden bg-gray-900 mb-5 block cursor-pointer"
                      >
                        <img
                          src={`https://img.youtube.com/vi/${winner.youtubeId}/hqdefault.jpg`}
                          alt={winner.title}
                          className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-[#CC2027] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </div>
                        </div>
                      </button>
                    )}

                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#CC2027] mb-2">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{winner.company}</span>
                    </div>

                    <h3 className="text-xl font-black text-gray-900 mb-2 leading-snug">
                      {winner.title}
                    </h3>

                    <p className="text-xs font-semibold text-gray-500 mb-3 flex items-start gap-1.5">
                      <Users className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                      <span>{winner.team}</span>
                    </p>

                    <p className="text-sm text-gray-600 leading-relaxed mb-6">
                      {winner.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => openVideoModal(winner, 'demo')}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#111827] hover:bg-[#CC2027] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Ver Demo
                    </button>
                    {winner.summaryUrl && (
                      <button
                        onClick={() => openVideoModal(winner, 'summary')}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        <Film className="w-3.5 h-3.5" />
                        Resumen
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Galería de Todos los Videos */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 pb-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-[#CC2027] text-[11px] font-black tracking-[0.18em] uppercase block mb-2">
              Videoteca Completa
            </span>
            <h2 className="text-3xl font-black tracking-tight text-gray-900">
              Todos los Proyectos Participantes ({filteredProjects.length})
            </h2>
          </div>

          {/* Buscador y Orden */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar proyecto, equipo o empresa..."
                className="w-full sm:w-72 pl-10 pr-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm focus:border-[#CC2027] outline-none transition-colors shadow-xs"
              />
            </div>

            <button
              onClick={() => setSortBy((prev) => (prev === 'score' ? 'id' : 'score'))}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 hover:border-gray-300 text-xs font-bold uppercase tracking-wider text-gray-700 cursor-pointer shadow-xs"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#CC2027]" />
              <span>{sortBy === 'score' ? 'Orden: Mayor Puntaje' : 'Orden: ID Original'}</span>
            </button>
          </div>
        </div>

        {/* Filtros por Empresa */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {companies.map((comp) => {
            const active = selectedCompany === comp;
            return (
              <button
                key={comp}
                onClick={() => setSelectedCompany(comp)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#CC2027] text-white shadow-xs'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:text-gray-900'
                }`}
              >
                {comp}
              </button>
            );
          })}
        </div>

        {/* Grid de Cards */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <Video className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600 font-semibold">No se encontraron proyectos con ese filtro.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:border-gray-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Video Thumbnail */}
                  <button
                    onClick={() => openVideoModal(project, 'demo')}
                    className="relative w-full aspect-video bg-gray-900 overflow-hidden block cursor-pointer"
                  >
                    {project.youtubeId ? (
                      <img
                        src={`https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-800 to-gray-950 text-gray-300 p-4">
                        <Video className="w-10 h-10 text-[#CC2027] mb-2" />
                        <span className="text-xs font-bold uppercase tracking-widest">Video en Google Drive</span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-11 h-11 rounded-full bg-white/95 text-[#CC2027] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>

                    {/* Score & Rank Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      {project.rank && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-400 text-amber-950 text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1">
                          <Trophy className="w-3 h-3" />
                          #{project.rank}
                        </span>
                      )}
                      <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider">
                        {project.company}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-xs text-white text-xs font-black flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-current" />
                      {project.score.toFixed(2)}
                    </div>
                  </button>

                  {/* Body */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900 mb-1.5 leading-snug group-hover:text-[#CC2027] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-semibold text-gray-500 mb-3 flex items-start gap-1.5">
                      <Users className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{project.team}</span>
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => openVideoModal(project, 'demo')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-900 hover:bg-[#CC2027] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Ver Demo
                  </button>

                  {project.summaryUrl && (
                    <button
                      onClick={() => openVideoModal(project, 'summary')}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      title="Ver Resumen Ejecutivo"
                    >
                      <Film className="w-3.5 h-3.5" />
                      Resumen
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Modal Reproductor de Video */}
      {modalProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setModalProject(null)}
        >
          <div
            className="bg-[#111827] text-white w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-gray-800 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-gray-800 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-0.5">
                  <span>{modalProject.company}</span>
                  <span className="text-gray-600">•</span>
                  <span>Promedio: {modalProject.score.toFixed(2)} ({modalProject.evals} evals)</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white truncate">
                  {modalProject.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {modalProject.summaryUrl && (
                  <div className="hidden sm:flex bg-gray-800 p-1 rounded-xl">
                    <button
                      onClick={() => setModalMode('demo')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        modalMode === 'demo' ? 'bg-[#CC2027] text-white' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      Demo
                    </button>
                    <button
                      onClick={() => setModalMode('summary')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        modalMode === 'summary' ? 'bg-[#CC2027] text-white' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      Resumen
                    </button>
                  </div>
                )}

                <button
                  onClick={() => setModalProject(null)}
                  className="p-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white transition-colors cursor-pointer"
                  aria-label="Cerrar reproductor"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Iframe */}
            <div className="relative w-full aspect-video bg-black">
              <iframe
                key={activeIframeUrl}
                src={activeIframeUrl}
                title={modalProject.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-6 py-4 bg-gray-900/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-400">
              <div>
                <p className="text-gray-200 font-semibold">{modalProject.team}</p>
                <p className="text-gray-400 mt-0.5">{modalProject.description}</p>
              </div>
              <a
                href={modalMode === 'summary' && modalProject.summaryUrl ? modalProject.summaryUrl : modalProject.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold uppercase tracking-wider shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Abrir en ventana nueva
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
