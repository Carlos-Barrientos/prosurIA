import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { 
  Building2, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Calendar, 
  Users, 
  Video, 
  Code2, 
  FileText, 
  Layers, 
  ArrowLeft, 
  LogOut, 
  Plus, 
  Trash2, 
  ExternalLink, 
  Clock, 
  Search, 
  Filter, 
  Eye, 
  EyeOff,
  Sparkles, 
  Lock, 
  Mail, 
  User, 
  Award,
  ChevronRight,
  Upload,
  Play,
  CheckSquare,
  Square,
  Edit,
  UserPlus,
  Save,
  X,
  Database,
  Copy,
  Check,
  Bell,
  BellRing,
  Send,
  MessageCircle,
  CalendarClock,
  Image as ImageIcon,
  Paperclip,
  Download
} from 'lucide-react';

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export interface Company {
  id: string;
  name: string;
  logo: string;
  subtitle: string;
  badgeColor: string;
}

export const PARTICIPATING_COMPANIES: Company[] = [
  // Fila 1: Prosur, Chesa, CAFI
  { id: 'prosur', name: 'Grupo Prosur', logo: '/companies/prosur.png', subtitle: 'Corporativo', badgeColor: 'border-red-200 bg-red-50 text-red-700' },
  { id: 'chesa', name: 'Chesa', logo: '/companies/chesa.png', subtitle: 'Grupo Automotríz', badgeColor: 'border-gray-200 bg-gray-50 text-gray-800' },
  { id: 'cafi', name: 'CAFI', logo: '/companies/cafi.png', subtitle: 'Tu Casa Financiera', badgeColor: 'border-orange-200 bg-orange-50 text-orange-800' },
  // Fila 2: Calzamoda, Rio Vinyl, Cinco Pinos
  { id: 'calzamoda', name: 'Calzamoda', logo: '/companies/calzamoda.png', subtitle: 'Calzado y Retail', badgeColor: 'border-lime-200 bg-lime-50 text-lime-800' },
  { id: 'riovinyl', name: 'Rio Vinyl', logo: '/companies/riovinyl.png', subtitle: 'Rio Vinyl de México', badgeColor: 'border-teal-200 bg-teal-50 text-teal-800' },
  { id: 'cincopinos', name: 'Cinco Pinos', logo: '/companies/cincopinos.png', subtitle: 'Inmobiliaria y Proyectos', badgeColor: 'border-emerald-200 bg-emerald-50 text-emerald-800' },
  // Fila 3: Comercialtos, CAI, Insumos del Sureste
  { id: 'comercialtos', name: 'Comercialtos', logo: '/companies/comercialtos.jpg', subtitle: 'Comercialización y Abasto', badgeColor: 'border-amber-200 bg-amber-50 text-amber-800' },
  { id: 'cai', name: 'CAI', logo: '/companies/cai.png', subtitle: 'Futuro Activo A.C.', badgeColor: 'border-blue-200 bg-blue-50 text-blue-800' },
  { id: 'insumos_sureste', name: 'Insumos del Sureste', logo: '/companies/insumos_sureste.png', subtitle: 'Insumos Industriales', badgeColor: 'border-rose-200 bg-rose-50 text-rose-800' },
  // Fila 4: Alternativa
  { id: 'alternativa', name: 'Alternativa S.A. de C.V.', logo: '/companies/alternativa.png', subtitle: 'Servicios Financieros', badgeColor: 'border-indigo-200 bg-indigo-50 text-indigo-800' },
  // Opciones Colaborativas y Especiales
  { id: 'multiempresa', name: 'Multi Empresa', logo: '/logoprosur.png', subtitle: 'Desarrollo Colaborativo entre Empresas', badgeColor: 'border-red-200 bg-red-50 text-[#CC2027]' },
  { id: 'otros', name: 'Otros', logo: '/companies/prosur.png', subtitle: 'Otra Empresa o Área', badgeColor: 'border-slate-200 bg-slate-50 text-slate-700' },
];

export const CATEGORIES = [
  { id: 'A', name: 'Finanzas, Contabilidad y Tesorería' },
  { id: 'B', name: 'Operaciones, Taller y Logística' },
  { id: 'C', name: 'Ventas y Marketing' },
  { id: 'D', name: 'Capital Humano y Compliance' },
  { id: 'E', name: 'Tecnología, Sistemas e Innovación' },
];

export const DATA_SOURCE_CATEGORIES = [
  { id: 'erp', label: 'ERP / Administrativo', sub: 'Microsip, SAP, etc.' },
  { id: 'crm', label: 'CRM / Ventas', sub: 'HubSpot, Salesforce, SIMA' },
  { id: 'sheets', label: 'Hojas de Cálculo', sub: 'Excel, Google Sheets, CSV' },
  { id: 'docs', label: 'Documentos / Manuales', sub: 'PDF, Word, Políticas' },
  { id: 'db', label: 'Bases de Datos', sub: 'SQL, PostgreSQL, Cloud' },
  { id: 'api', label: 'APIs y Conexiones Web', sub: 'DMS, Portales de Marca, Webhooks' },
  { id: 'manual', label: 'Formularios / Manual', sub: 'Captura de Usuarios' },
  { id: 'other', label: 'Otras Fuentes', sub: 'Sensores, logs, sitios externos' },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  company?: string;
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  description: string;
  completed: boolean;
}

export interface EvidenceItem {
  id: string;
  type: 'image' | 'file';
  name: string;
  url: string;
  storagePath?: string;
  mimeType?: string;
  sizeBytes?: number;
  comment: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface ProjectData {
  id: string;
  userId: string;
  title: string;
  companyId: string;
  categoryId: string;
  targetCompanies?: string[];
  scope: string;
  dataSources?: string;
  dataSourceTypes?: string[];
  problem: string;
  solution: string;
  verifiableMetrics: string;
  githubUrl: string;
  youtubeUrl: string;
  imageUrls: string[];
  evidences?: EvidenceItem[];
  members: TeamMember[];
  milestones: Milestone[];
  demoStatus: 'pending' | 'scheduled' | 'approved' | 'adjustments';
  demoDate?: string;
  demoIsoDate?: string;
  demoMeetingLink?: string;
  demoNotes?: string;
  demoReminderSent?: boolean;
  juryScores?: {
    economic: number;
    efficiency: number;
    functionality: number;
    scalability: number;
    connectivity: number;
  };
  juryTotal?: number;
  juryComment?: string;
  juryEvaluatedBy?: string;
  juryEvaluatedAt?: string;
  complianceChecks: { [key: string]: any };
  securityChecks: { [key: string]: boolean };
  createdAt?: string;
  updatedAt: string;
}

export interface RegisteredUser {
  id: string;
  email: string;
  name: string;
  role: 'participant' | 'admin' | 'guest';
  companyId: string;
  password?: string;
  targetCompanies?: string[];
  categoryId?: string;
  registeredAt?: string;
  twoFactorEnabled?: boolean;
  emailVerified?: boolean;
  avatar?: string;
}

export const DEFAULT_ADMIN_USERS: RegisteredUser[] = [
  {
    id: 'user-carlos',
    email: 'gerencia.mejoracontinua@prosur.com.mx',
    name: 'Carlos Barrientos',
    role: 'admin',
    companyId: 'prosur',
    categoryId: 'A',
    registeredAt: '2026-09-01T00:00:00.000Z'
  },
  {
    id: 'user-dario',
    email: 'dario.gonzalez@prosur.com.mx',
    name: 'Dario Gonzalez',
    role: 'admin',
    companyId: 'prosur',
    categoryId: 'A',
    registeredAt: '2026-09-01T00:00:00.000Z'
  },
  {
    id: 'user-juvencio',
    email: 'juvencio.trejo@blunk.com.mx',
    name: 'Juvencio Trejo',
    role: 'admin',
    companyId: 'prosur',
    categoryId: 'E',
    password: 'Juvencio369++--',
    registeredAt: '2026-10-13T00:00:00.000Z'
  }
];

export const createEmptyProject = (userId: string = 'local-user', categoryId: string = 'A', companyId: string = 'prosur'): ProjectData => ({
  id: 'proj-' + Date.now(),
  userId,
  title: '',
  companyId,
  categoryId,
  scope: '',
  dataSources: '',
  dataSourceTypes: [],
  problem: '',
  solution: '',
  verifiableMetrics: '',
  githubUrl: '',
  youtubeUrl: '',
  imageUrls: [],
  evidences: [],
  members: [],
  milestones: [
    { id: 'm1', title: 'Fase 1: Convocatoria y Registro', date: 'Lunes 7 de Septiembre 2026', description: 'Registro del problema operativo, equipo de trabajo y alcance del proyecto.', completed: false },
    { id: 'm2', title: 'Fase 2: Auditoría y Demo de Validación', date: 'Hasta el 15 de Diciembre 2026', description: 'Revisión técnica de métricas antes vs después y validación en proceso real.', completed: false },
    { id: 'm3', title: 'Fase 3: Pitch Final y Gran Concurso', date: 'Viernes 15 de Enero 2027', description: 'Presentación ejecutiva final ante directores y jurado evaluador.', completed: false }
  ],
  demoStatus: 'pending',
  complianceChecks: {
    problem_defined: false,
    functional_solution: false,
    verifiable_metrics: false,
    company_endorsed: false,
    repo_available: false
  },
  securityChecks: {
    no_hardcoded_keys: false,
    no_pii_public_models: false,
    human_in_the_loop: false,
    ip_compliance: false
  },
  updatedAt: new Date().toISOString()
});

export const sanitizeProject = (p: any): ProjectData => {
  if (!p || typeof p !== 'object') {
    return createEmptyProject('local-user', 'A', 'prosur');
  }
  const defaultEmpty = createEmptyProject(p.userId || p.user_id || 'local-user', p.categoryId || p.category_id || 'A', p.companyId || p.company_id || 'prosur');
  
  const resolvedDataSources = (typeof p.dataSources === 'string' && p.dataSources.trim().length > 0)
    ? p.dataSources
    : (typeof p.data_sources === 'string' && p.data_sources.trim().length > 0)
      ? p.data_sources
      : (typeof p.complianceChecks?._dataSources === 'string' && p.complianceChecks._dataSources.trim().length > 0)
        ? p.complianceChecks._dataSources
        : (typeof p.compliance_checks?._dataSources === 'string' && p.compliance_checks._dataSources.trim().length > 0)
          ? p.compliance_checks._dataSources
          : '';

  const resolvedDataSourceTypes = (Array.isArray(p.dataSourceTypes) && p.dataSourceTypes.length > 0)
    ? p.dataSourceTypes
    : (Array.isArray(p.data_source_types) && p.data_source_types.length > 0)
      ? p.data_source_types
      : (Array.isArray(p.complianceChecks?._dataSourceTypes) && p.complianceChecks._dataSourceTypes.length > 0)
        ? p.complianceChecks._dataSourceTypes
        : (Array.isArray(p.compliance_checks?._dataSourceTypes) && p.compliance_checks._dataSourceTypes.length > 0)
          ? p.compliance_checks._dataSourceTypes
          : [];

  const resolvedDemoIsoDate = p.demoIsoDate || p.demo_iso_date || p.complianceChecks?._demoIsoDate || p.compliance_checks?._demoIsoDate || '';
  const resolvedDemoMeetingLink = p.demoMeetingLink || p.demo_meeting_link || p.complianceChecks?._demoMeetingLink || p.compliance_checks?._demoMeetingLink || '';
  const resolvedDemoNotes = p.demoNotes || p.demo_notes || p.complianceChecks?._demoNotes || p.compliance_checks?._demoNotes || '';
  const resolvedDemoReminderSent = Boolean(p.demoReminderSent ?? p.demo_reminder_sent ?? p.complianceChecks?._demoReminderSent ?? p.compliance_checks?._demoReminderSent);

  return {
    ...defaultEmpty,
    ...p,
    id: p.id || defaultEmpty.id,
    userId: p.userId || p.user_id || defaultEmpty.userId,
    title: p.title || '',
    companyId: p.companyId || p.company_id || 'prosur',
    categoryId: p.categoryId || p.category_id || 'A',
    targetCompanies: Array.isArray(p.targetCompanies) ? p.targetCompanies : (Array.isArray(p.target_companies) ? p.target_companies : []),
    scope: p.scope || '',
    dataSources: resolvedDataSources,
    dataSourceTypes: resolvedDataSourceTypes,
    problem: p.problem || '',
    solution: p.solution || '',
    verifiableMetrics: p.verifiableMetrics || p.verifiable_metrics || '',
    githubUrl: p.githubUrl || p.github_url || '',
    youtubeUrl: p.youtubeUrl || p.youtube_url || '',
    imageUrls: Array.isArray(p.imageUrls) ? p.imageUrls : [],
    members: Array.isArray(p.members) ? p.members.map((m: any) => ({
      id: m.id || ('m-' + Math.random().toString(36).substring(2, 8)),
      name: m.name || '',
      role: m.role || 'Colaborador',
      email: m.email || '',
      phone: m.phone || '',
      company: m.company || p.companyId || 'prosur'
    })) : [],
    milestones: Array.isArray(p.milestones) && p.milestones.length > 0 ? p.milestones.map((ms: any) => ({
      id: ms.id || ('ms-' + Math.random().toString(36).substring(2, 8)),
      title: ms.title || '',
      date: ms.date || '',
      description: ms.description || '',
      completed: Boolean(ms.completed)
    })) : defaultEmpty.milestones,
    demoStatus: p.demoStatus || p.demo_status || 'pending',
    demoDate: p.demoDate || p.demo_date || null,
    demoIsoDate: resolvedDemoIsoDate,
    demoMeetingLink: resolvedDemoMeetingLink,
    demoNotes: resolvedDemoNotes,
    demoReminderSent: resolvedDemoReminderSent,
    evidences: Array.isArray(p.evidences) ? p.evidences : [],
    juryScores: p.juryScores || p.complianceChecks?._juryScores || p.compliance_checks?._juryScores || undefined,
    juryTotal: typeof p.juryTotal === 'number' ? p.juryTotal : (typeof p.complianceChecks?._juryTotal === 'number' ? p.complianceChecks._juryTotal : (typeof p.compliance_checks?._juryTotal === 'number' ? p.compliance_checks._juryTotal : undefined)),
    juryComment: p.juryComment || p.complianceChecks?._juryComment || p.compliance_checks?._juryComment || '',
    juryEvaluatedBy: p.juryEvaluatedBy || p.complianceChecks?._juryEvaluatedBy || p.compliance_checks?._juryEvaluatedBy || '',
    juryEvaluatedAt: p.juryEvaluatedAt || p.complianceChecks?._juryEvaluatedAt || p.compliance_checks?._juryEvaluatedAt || '',
    complianceChecks: {
      problem_defined: Boolean(p.complianceChecks?.problem_defined ?? p.compliance_checks?.problem_defined),
      functional_solution: Boolean(p.complianceChecks?.functional_solution ?? p.compliance_checks?.functional_solution),
      verifiable_metrics: Boolean(p.complianceChecks?.verifiable_metrics ?? p.compliance_checks?.verifiable_metrics),
      company_endorsed: Boolean(p.complianceChecks?.company_endorsed ?? p.compliance_checks?.company_endorsed),
      repo_available: Boolean(p.complianceChecks?.repo_available ?? p.compliance_checks?.repo_available),
      _dataSources: resolvedDataSources,
      _dataSourceTypes: resolvedDataSourceTypes,
      _demoIsoDate: resolvedDemoIsoDate,
      _demoMeetingLink: resolvedDemoMeetingLink,
      _demoNotes: resolvedDemoNotes,
      _demoReminderSent: resolvedDemoReminderSent,
      _juryScores: p.juryScores || p.complianceChecks?._juryScores || p.compliance_checks?._juryScores || undefined,
      _juryTotal: typeof p.juryTotal === 'number' ? p.juryTotal : (typeof p.complianceChecks?._juryTotal === 'number' ? p.complianceChecks._juryTotal : (typeof p.compliance_checks?._juryTotal === 'number' ? p.compliance_checks._juryTotal : undefined)),
      _juryComment: p.juryComment || p.complianceChecks?._juryComment || p.compliance_checks?._juryComment || '',
      _juryEvaluatedBy: p.juryEvaluatedBy || p.complianceChecks?._juryEvaluatedBy || p.compliance_checks?._juryEvaluatedBy || '',
      _juryEvaluatedAt: p.juryEvaluatedAt || p.complianceChecks?._juryEvaluatedAt || p.compliance_checks?._juryEvaluatedAt || ''
    },
    securityChecks: {
      no_hardcoded_keys: Boolean(p.securityChecks?.no_hardcoded_keys ?? p.security_checks?.no_hardcoded_keys),
      no_pii_public_models: Boolean(p.securityChecks?.no_pii_public_models ?? p.security_checks?.no_pii_public_models),
      human_in_the_loop: Boolean(p.securityChecks?.human_in_the_loop ?? p.security_checks?.human_in_the_loop),
      ip_compliance: Boolean(p.securityChecks?.ip_compliance ?? p.security_checks?.ip_compliance)
    },
    updatedAt: p.updatedAt || p.updated_at || new Date().toISOString(),
    createdAt: p.createdAt || p.created_at || ''
  };
};

interface ProjectPortalProps {
  onBack: () => void;
  initialCategory?: string | null;
}

const AUTH_TOKEN_KEY = 'prosur_auth_token';
const authHeaders = (extra: Record<string, string> = {}): Record<string, string> => {
  const t = typeof window !== 'undefined' ? localStorage.getItem(AUTH_TOKEN_KEY) : null;
  return t ? { ...extra, Authorization: `Bearer ${t}` } : extra;
};

// Llamada a la API de autenticación. `unavailable` = backend caído / ruta inexistente (permite fallback legado).
const authApi = async (path: string, body: any) => {
  try {
    const res = await fetch(`/api/auth/${path}`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(body)
    });
    let data: any = null;
    try { data = await res.json(); } catch { data = null; }
    const unavailable = res.status === 404 || res.status === 405 || res.status === 500 || res.status === 503 || (res.ok && !data);
    return { ok: res.ok && !!data, status: res.status, data, unavailable };
  } catch {
    return { ok: false, status: 0, data: null as any, unavailable: true };
  }
};

export default function ProjectPortal({ onBack, initialCategory }: ProjectPortalProps) {
  const isUserInProject = (p: ProjectData | null | undefined, email: string) => {
    if (!p || !email) return false;
    const target = email.toLowerCase().trim();
    if (p.userId && p.userId.toLowerCase().trim() === target) return true;
    return (p.members || []).some(m => m?.email && m.email.toLowerCase().trim() === target);
  };

  const [adminViewingProject, setAdminViewingProject] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ email: string; name: string; role: 'participant' | 'admin' | 'guest'; companyId: string; twoFactorEnabled?: boolean; avatar?: string } | null>(() => {
    const saved = localStorage.getItem('prosur_portal_user');
    if (saved) {
      try {
        const u = JSON.parse(saved);
        if (u) {
          if (u.role === 'guest') {
            return {
              email: u.email || 'invitado@prosur.com.mx',
              name: u.name || 'Invitado',
              role: 'guest',
              companyId: u.companyId || 'prosur'
            };
          }
          const email = (u.email || '').toLowerCase().trim();
          const isCarlos = (email.includes('carlos') || email.includes('gerencia.mejoracontinua')) && email.endsWith('@prosur.com.mx');
          const isDario = email.includes('dario') && email.endsWith('@prosur.com.mx');
          const isJuvencio = email === 'juvencio.trejo@blunk.com.mx' || (email.includes('juvencio') && email.endsWith('@blunk.com.mx'));
          if (isCarlos) {
            u.name = 'Carlos Barrientos';
            u.role = 'admin';
          } else if (isDario) {
            u.name = 'Dario Gonzalez';
            u.role = 'admin';
          } else if (isJuvencio) {
            u.name = 'Juvencio Trejo';
            u.role = 'admin';
          } else if (u.role === 'admin') {
            u.role = 'admin';
          } else {
            u.role = 'participant';
            u.name = (u.name || '').replace(/\s*\(.*?\)/g, '').trim() || email.split('@')[0];
          }
          localStorage.setItem('prosur_portal_user', JSON.stringify(u));
          return u;
        }
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [authMode, setAuthMode] = useState<'login' | 'register' | 'recover'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [showAuthPassword, setShowAuthPassword] = useState<boolean>(false);
  const [recoverStep, setRecoverStep] = useState<'request' | 'verify' | 'done'>('request');
  const [recoverCode, setRecoverCode] = useState<string>('');
  const [recoverCodeInput, setRecoverCodeInput] = useState<string>('');
  const [recoverNewPassword, setRecoverNewPassword] = useState<string>('');
  const [recoverStatusMsg, setRecoverStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isRecovering, setIsRecovering] = useState<boolean>(false);
  const [authName, setAuthName] = useState('');
  const [authCompany, setAuthCompany] = useState('prosur');
  const [authTargetCompanies, setAuthTargetCompanies] = useState<string[]>([]);
  const [authCategory, setAuthCategory] = useState(initialCategory || 'A');
  const [spotlightCompanyId, setSpotlightCompanyId] = useState<string | null>(null);
  const [authStep, setAuthStep] = useState<'form' | 'otp'>('form');
  const [otpState, setOtpState] = useState<{ challengeId: string; email: string; purpose: 'login' | 'register' } | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [otpCooldown, setOtpCooldown] = useState(0);
  const [authBusy, setAuthBusy] = useState(false);
  const [recoverChallengeId, setRecoverChallengeId] = useState('');
  const [twoFABusy, setTwoFABusy] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [userAvatar, setUserAvatar] = useState<string>('');
  const [profilePw, setProfilePw] = useState('');
  const [profileMsg, setProfileMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!currentUser?.email) { setUserAvatar(''); return; }
    try {
      const map = JSON.parse(localStorage.getItem('prosur_user_avatars') || '{}');
      setUserAvatar(currentUser.avatar || map[currentUser.email.toLowerCase().trim()] || '');
    } catch { setUserAvatar(currentUser.avatar || ''); }
  }, [currentUser?.email]);

  useEffect(() => {
    if (currentUser && sessionStorage.getItem('prosur_open_profile') === '1') {
      sessionStorage.removeItem('prosur_open_profile');
      setProfileMsg(null);
      setShowProfile(true);
    }
    const onOpenProfile = () => {
      if (currentUser) {
        setProfileMsg(null);
        setShowProfile(true);
      }
    };
    window.addEventListener('prosur:open-profile', onOpenProfile);
    return () => window.removeEventListener('prosur:open-profile', onOpenProfile);
  }, [currentUser?.email]);

  useEffect(() => {
    if (otpCooldown <= 0) return;
    const t = setTimeout(() => setOtpCooldown(c => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(t);
  }, [otpCooldown]);

  // Modal para edición de proyecto por parte del Administrador
  const [editingProject, setEditingProject] = useState<ProjectData | null>(null);

  // Modal y formulario para registrar proyecto adicional
  const [showNewProjectModal, setShowNewProjectModal] = useState<boolean>(false);
  const [newProjTitle, setNewProjTitle] = useState<string>('');
  const [newProjCategory, setNewProjCategory] = useState<string>('A');
  const [newProjCompany, setNewProjCompany] = useState<string>('prosur');
  const [newProjTargetCompanies, setNewProjTargetCompanies] = useState<string[]>([]);
  const [newProjScope, setNewProjScope] = useState<string>('');
  const [newProjDataSources, setNewProjDataSources] = useState<string>('');
  const [newProjDataSourceTypes, setNewProjDataSourceTypes] = useState<string[]>([]);
  const [isCreatingProject, setIsCreatingProject] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<'project' | 'team' | 'checklists' | 'milestones' | 'demo' | 'evidences'>('project');
  const [evidenceCommentInput, setEvidenceCommentInput] = useState<string>('');
  const [isUploadingEvidence, setIsUploadingEvidence] = useState<boolean>(false);
  const [evidenceError, setEvidenceError] = useState<string | null>(null);
  const [previewEvidence, setPreviewEvidence] = useState<EvidenceItem | null>(null);
  const [editingEvidenceId, setEditingEvidenceId] = useState<string | null>(null);
  const [editingEvidenceComment, setEditingEvidenceComment] = useState<string>('');
  const [project, setProject] = useState<ProjectData>(() => {
    const saved = localStorage.getItem('prosur_current_project');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed) {
          return sanitizeProject(parsed);
        }
      } catch (e) {
        // ignore
      }
    }
    return createEmptyProject('local-user', initialCategory || 'A', 'prosur');
  });

  const [adminCompanyFilter, setAdminCompanyFilter] = useState<string>('all');
  const [adminCategoryFilter, setAdminCategoryFilter] = useState<string>('all');
  const [adminSortOrder, setAdminSortOrder] = useState<'oldest' | 'newest' | 'updated'>('oldest');
  const [adminSearch, setAdminSearch] = useState('');
  const [dismissedDemoAlerts, setDismissedDemoAlerts] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('prosur_dismissed_demo_alerts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [adminActiveTab, setAdminActiveTab] = useState<'projects' | 'users' | 'demos' | 'jury'>('projects');
  const [nowTick, setNowTick] = useState<number>(() => Date.now());
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(() => {
    return typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted';
  });
  const [notifiedDemoIds, setNotifiedDemoIds] = useState<string[]>([]);
  const [copiedReminderId, setCopiedReminderId] = useState<string | null>(null);
  const [participantDemoIso, setParticipantDemoIso] = useState<string>('');
  const [participantDemoLink, setParticipantDemoLink] = useState<string>('');
  const [participantDemoNotes, setParticipantDemoNotes] = useState<string>('');
  const [isSavingDemo, setIsSavingDemo] = useState<boolean>(false);
  const [evaluatingProject, setEvaluatingProject] = useState<ProjectData | null>(null);
  const [juryScoresDraft, setJuryScoresDraft] = useState({ economic: 20, efficiency: 20, functionality: 16, scalability: 16, connectivity: 8 });
  const [juryCommentDraft, setJuryCommentDraft] = useState<string>('');
  const [isSavingJury, setIsSavingJury] = useState<boolean>(false);
  const [showNewGuestForm, setShowNewGuestForm] = useState<boolean>(false);
  const [newGuestName, setNewGuestName] = useState<string>('');
  const [newGuestEmail, setNewGuestEmail] = useState<string>('');
  const [newGuestPassword, setNewGuestPassword] = useState<string>('');
  const [isCreatingGuest, setIsCreatingGuest] = useState<boolean>(false);
  
  // Control de cambios no guardados en el proyecto
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState<boolean>(false);

  // Modal para edición de un integrante específico
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  
  const [allUsers, setAllUsers] = useState<RegisteredUser[]>(() => {
    const userMap = new Map<string, RegisteredUser>();
    DEFAULT_ADMIN_USERS.forEach(u => userMap.set(u.email.toLowerCase().trim(), u));
    const saved = localStorage.getItem('prosur_all_users_db');
    if (saved) {
      try {
        const parsed: RegisteredUser[] = JSON.parse(saved) || [];
        parsed.forEach(u => { if (u && u.email) userMap.set(u.email.toLowerCase().trim(), u); });
      } catch (e) {
        // ignore
      }
    }
    return Array.from(userMap.values());
  });

  const [allProjects, setAllProjects] = useState<ProjectData[]>(() => {
    const saved = localStorage.getItem('prosur_all_projects_db');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const real = (parsed || []).filter((p: any) => !['p1', 'p2', 'p3', 'p4'].includes(p.id));
        return real.map(sanitizeProject);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    async function loadProjectsAndUsers() {
      // 1. Obtener proyectos de localStorage
      let localDb: ProjectData[] = [];
      const saved = localStorage.getItem('prosur_all_projects_db');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          localDb = (parsed || []).filter((p: any) => !['p1', 'p2', 'p3', 'p4'].includes(p.id)).map(sanitizeProject);
        } catch {
          localDb = [];
        }
      }

      // 2. Intentar cargar desde el backend de Node (/api/projects)
      let backendProjects: ProjectData[] = [];
      try {
        const res = await fetch('/api/projects');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            backendProjects = data.filter((p: any) => !['p1', 'p2', 'p3', 'p4'].includes(p.id)).map(sanitizeProject);
          }
        }
      } catch (e) {
        console.log('Backend /api/projects not reached:', e);
      }

      // 3. Intentar cargar desde Supabase si hay filas reales (consultas individuales para evitar fallas de foreign keys)
      let supabaseProjects: ProjectData[] = [];
      try {
        const { data: pRows, error: pErr } = await supabase.from('projects').select('*');
        if (!pErr && pRows && pRows.length > 0) {
          const { data: mRows } = await supabase.from('team_members').select('*');
          const { data: msRows } = await supabase.from('project_milestones').select('*');

          const allMembers = mRows || [];
          const allMilestones = msRows || [];

          supabaseProjects = pRows.map((p: any) => {
            const projectMembers = allMembers.filter((m: any) => m.project_id === p.id).map((m: any) => ({
              id: m.id,
              name: m.name || '',
              role: m.role || 'Colaborador',
              email: m.email || '',
              phone: m.phone || ''
            }));

            const projectMilestones = allMilestones.filter((ms: any) => ms.project_id === p.id).map((ms: any) => ({
              id: ms.id,
              title: ms.title || '',
              date: ms.date || '',
              description: ms.description || '',
              completed: Boolean(ms.completed)
            }));

            return sanitizeProject({
              id: p.id,
              userId: p.user_id,
              title: p.title || '',
              companyId: p.company_id || 'prosur',
              categoryId: p.category_id || 'A',
              scope: p.scope || '',
              dataSources: p.data_sources || p.compliance_checks?._dataSources || '',
              dataSourceTypes: p.data_source_types || p.compliance_checks?._dataSourceTypes || [],
              problem: p.problem || '',
              solution: p.solution || '',
              verifiableMetrics: p.verifiable_metrics || '',
              githubUrl: p.github_url || '',
              youtubeUrl: p.youtube_url || '',
              members: projectMembers,
              milestones: projectMilestones,
              demoStatus: p.demo_status || 'pending',
              demoDate: p.demo_date,
              demoIsoDate: p.compliance_checks?._demoIsoDate || '',
              demoMeetingLink: p.compliance_checks?._demoMeetingLink || '',
              demoNotes: p.compliance_checks?._demoNotes || '',
              demoReminderSent: Boolean(p.compliance_checks?._demoReminderSent),
              complianceChecks: p.compliance_checks,
              securityChecks: p.security_checks,
              evidences: Array.isArray(p.evidences) ? p.evidences : [],
              createdAt: p.created_at,
              updatedAt: p.updated_at
            });
          });
        }
      } catch (err) {
        console.log('Supabase sync info:', err);
      }

      // 4. Fusionar proyectos sin perder ninguno dando prioridad a Supabase
      const projectMap = new Map<string, ProjectData>();
      const mergeProjectIntoMap = (incoming: ProjectData, isCloudAuthority = false) => {
        if (!incoming || !incoming.id) return;
        const cleanIncoming = sanitizeProject(incoming);
        const existing = projectMap.get(cleanIncoming.id);
        if (!existing) {
          projectMap.set(cleanIncoming.id, cleanIncoming);
          return;
        }

        const existingTime = new Date(existing.updatedAt || 0).getTime();
        const incomingTime = new Date(cleanIncoming.updatedAt || 0).getTime();
        const incomingIsNewer = incomingTime >= existingTime;

        const base = incomingIsNewer ? existing : cleanIncoming;
        const priority = incomingIsNewer ? cleanIncoming : existing;

        const merged: ProjectData = {
          ...base,
          ...priority,
          dataSources: (priority.dataSources && priority.dataSources.trim().length > 0)
            ? priority.dataSources
            : (base.dataSources || ''),
          dataSourceTypes: (priority.dataSourceTypes && priority.dataSourceTypes.length > 0)
            ? priority.dataSourceTypes
            : (base.dataSourceTypes || []),
          scope: (priority.scope && priority.scope.trim().length > 0)
            ? priority.scope
            : (base.scope || ''),
          verifiableMetrics: (priority.verifiableMetrics && priority.verifiableMetrics.trim().length > 0)
            ? priority.verifiableMetrics
            : (base.verifiableMetrics || ''),
          githubUrl: priority.githubUrl || base.githubUrl || '',
          youtubeUrl: priority.youtubeUrl || base.youtubeUrl || ''
        };

        if (isCloudAuthority) {
          if (cleanIncoming.dataSources && cleanIncoming.dataSources.trim().length > 0) {
            merged.dataSources = cleanIncoming.dataSources;
          }
          if (cleanIncoming.dataSourceTypes && cleanIncoming.dataSourceTypes.length > 0) {
            merged.dataSourceTypes = cleanIncoming.dataSourceTypes;
          }
          if (cleanIncoming.demoStatus && cleanIncoming.demoStatus !== 'pending') {
            merged.demoStatus = cleanIncoming.demoStatus;
          }
          if (cleanIncoming.demoDate) merged.demoDate = cleanIncoming.demoDate;
          if (cleanIncoming.demoIsoDate) merged.demoIsoDate = cleanIncoming.demoIsoDate;
          if (cleanIncoming.demoMeetingLink) merged.demoMeetingLink = cleanIncoming.demoMeetingLink;
          if (cleanIncoming.demoNotes) merged.demoNotes = cleanIncoming.demoNotes;
          if (cleanIncoming.demoReminderSent) merged.demoReminderSent = cleanIncoming.demoReminderSent;
        }

        projectMap.set(cleanIncoming.id, sanitizeProject(merged));
      };

      localDb.forEach(p => mergeProjectIntoMap(p, false));
      backendProjects.forEach(p => mergeProjectIntoMap(p, false));
      supabaseProjects.forEach(p => mergeProjectIntoMap(p, true));

      const merged = Array.from(projectMap.values());
      setAllProjects(merged);
      localStorage.setItem('prosur_all_projects_db', JSON.stringify(merged));

      // Sincronizar proyectos al backend si no estaban guardados en disco
      merged.forEach(p => {
        if (!backendProjects.some(bp => bp.id === p.id)) {
          fetch('/api/projects', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(p)
          }).catch(() => {});
        }
      });

      // 5. Vincular el proyecto activo del usuario actual (como titular o como integrante)
      if (currentUser && currentUser.role === 'participant') {
        const userProjects = merged.filter(p => isUserInProject(p, currentUser.email));
        const savedCurrent = localStorage.getItem('prosur_current_project');
        let currentProjId = '';
        if (savedCurrent) {
          try { currentProjId = JSON.parse(savedCurrent)?.id; } catch (e) {}
        }
        const activeProj = userProjects.find(p => p.id === currentProjId) || userProjects[0] || merged.find(p => p.id === project.id);
        if (activeProj) {
          const safeProj = sanitizeProject(activeProj);
          setProject(safeProj);
          localStorage.setItem('prosur_current_project', JSON.stringify(safeProj));
        }
      }

      // 6. Cargar y sincronizar usuarios registrados
      let localUsers: RegisteredUser[] = [];
      const savedUsers = localStorage.getItem('prosur_all_users_db');
      if (savedUsers) {
        try {
          localUsers = JSON.parse(savedUsers) || [];
        } catch {
          localUsers = [];
        }
      }

      let backendUsers: RegisteredUser[] = [];
      try {
        const uRes = await fetch('/api/users', { headers: authHeaders() });
        if (uRes.ok) {
          const uData = await uRes.json();
          if (Array.isArray(uData)) backendUsers = uData;
        }
      } catch (e) {
        console.log('Backend /api/users info:', e);
      }

      const userMap = new Map<string, RegisteredUser>();
      // 1. Siempre asegurar administradores corporativos base (Carlos y Dario)
      DEFAULT_ADMIN_USERS.forEach(admin => {
        userMap.set(admin.email.toLowerCase().trim(), admin);
      });

      // 2. Cargar usuarios locales y de backend
      localUsers.forEach(u => { if (u && u.email) userMap.set(u.email.toLowerCase().trim(), u); });
      backendUsers.forEach(u => { if (u && u.email) userMap.set(u.email.toLowerCase().trim(), u); });

      // 3. Intentar sincronizar usuarios de Supabase si la tabla existe
      try {
        const { data: sUsers, error: sErr } = await supabase.from('registered_users').select('*');
        if (!sErr && sUsers && Array.isArray(sUsers)) {
          let avatarMap: Record<string, string> = {};
          try { avatarMap = JSON.parse(localStorage.getItem('prosur_user_avatars') || '{}'); } catch { avatarMap = {}; }
          let avatarMapChanged = false;

          sUsers.forEach((su: any) => {
            if (su && su.email) {
              const suEmail = su.email.toLowerCase().trim();
              const rawTargets: string[] = Array.isArray(su.target_companies) ? su.target_companies : [];
              const pwEntry = rawTargets.find(t => typeof t === 'string' && t.startsWith('__pw__:'));
              const cleanTargets = rawTargets.filter(t => typeof t === 'string' && !t.startsWith('__pw__:'));
              const existingCached = userMap.get(suEmail);
              const finalPassword = pwEntry ? pwEntry.replace('__pw__:', '') : (existingCached?.password || '');
              const finalAvatar = su.avatar_url || existingCached?.avatar || avatarMap[suEmail] || undefined;

              if (su.avatar_url && avatarMap[suEmail] !== su.avatar_url) {
                avatarMap[suEmail] = su.avatar_url;
                avatarMapChanged = true;
              }

              userMap.set(suEmail, {
                id: su.id,
                email: su.email,
                name: su.name,
                role: su.role,
                companyId: su.company_id,
                categoryId: su.category_id,
                targetCompanies: cleanTargets,
                password: finalPassword,
                registeredAt: su.registered_at,
                twoFactorEnabled: typeof su.two_factor_enabled === 'boolean' ? su.two_factor_enabled : existingCached?.twoFactorEnabled,
                emailVerified: typeof su.email_verified === 'boolean' ? su.email_verified : existingCached?.emailVerified,
                avatar: finalAvatar
              });
            }
          });

          if (avatarMapChanged) {
            try { localStorage.setItem('prosur_user_avatars', JSON.stringify(avatarMap)); } catch {}
          }

          if (currentUser?.email) {
            const syncedMe = userMap.get(currentUser.email.toLowerCase().trim());
            if (syncedMe) {
              const nextAvatar = syncedMe.avatar || currentUser.avatar;
              const next2FA = currentUser.role === 'admin'
                ? true
                : (typeof syncedMe.twoFactorEnabled === 'boolean' ? syncedMe.twoFactorEnabled : currentUser.twoFactorEnabled);
              if (nextAvatar !== currentUser.avatar || next2FA !== currentUser.twoFactorEnabled) {
                const refreshed = { ...currentUser, avatar: nextAvatar, twoFactorEnabled: next2FA };
                setCurrentUser(refreshed);
                localStorage.setItem('prosur_portal_user', JSON.stringify(refreshed));
                if (nextAvatar) setUserAvatar(nextAvatar);
                window.dispatchEvent(new Event('prosur:user-updated'));
                window.dispatchEvent(new Event('prosur-auth-changed'));
              }
            }
          }

          // Si hay usuarios en localStorage o backend que no están en Supabase, subirlos automáticamente
          const missingInSupabase = [...localUsers, ...backendUsers].filter(lu => 
            lu && lu.email && !sUsers.some((su: any) => su.email?.toLowerCase().trim() === lu.email.toLowerCase().trim())
          );
          if (missingInSupabase.length > 0) {
            for (const u of missingInSupabase) {
              const targetsWithPw = [...(u.targetCompanies || [])].filter(t => !t.startsWith('__pw__:'));
              if (u.password) {
                targetsWithPw.push(`__pw__:${u.password}`);
              }
              await supabase.from('registered_users').upsert({
                id: u.id || ('user-' + u.email.replace(/[^a-zA-Z0-9]/g, '_')),
                email: u.email,
                name: u.name,
                role: u.role || 'participant',
                company_id: u.companyId,
                category_id: u.categoryId,
                target_companies: targetsWithPw,
                registered_at: u.registeredAt || new Date().toISOString(),
                ...(typeof u.twoFactorEnabled === 'boolean' ? { two_factor_enabled: u.twoFactorEnabled } : {}),
                ...(typeof u.emailVerified === 'boolean' ? { email_verified: u.emailVerified } : {}),
                ...(u.avatar ? { avatar_url: u.avatar } : {})
              });
            }
          }
        }
      } catch (e) {
        // Supabase registered_users opcional
      }

      // 4. Si el usuario actual está en sesión, registrarlo si no está
      if (currentUser && currentUser.email) {
        const cEmail = currentUser.email.toLowerCase().trim();
        if (!userMap.has(cEmail)) {
          userMap.set(cEmail, {
            id: 'user-' + cEmail.replace(/[^a-zA-Z0-9]/g, '_'),
            email: cEmail,
            name: currentUser.name || cEmail.split('@')[0],
            role: currentUser.role,
            companyId: currentUser.companyId || 'prosur',
            registeredAt: new Date().toISOString()
          });
        }
      }

      // 5. Extraer usuarios de los proyectos guardados si no existen en la lista
      merged.forEach(p => {
        if (p.userId && p.userId.includes('@')) {
          const cleanEmail = p.userId.toLowerCase().trim();
          if (!userMap.has(cleanEmail)) {
            userMap.set(cleanEmail, {
              id: 'user-' + cleanEmail.replace(/[^a-zA-Z0-9]/g, '_'),
              email: cleanEmail,
              name: p.members[0]?.name || p.title || cleanEmail.split('@')[0],
              role: 'participant',
              companyId: p.companyId,
              categoryId: p.categoryId,
              targetCompanies: p.targetCompanies,
              registeredAt: p.updatedAt
            });
          }
        }
      });

      const mergedUsers = Array.from(userMap.values());
      setAllUsers(mergedUsers);
      localStorage.setItem('prosur_all_users_db', JSON.stringify(mergedUsers));

      // 6. Sincronizar usuarios al backend local si no estaban guardados en disco
      mergedUsers.forEach(u => {
        if (!backendUsers.some(bu => bu.email?.toLowerCase() === u.email?.toLowerCase())) {
          fetch('/api/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(u)
          }).catch(() => {});
        }
      });

      // 7. Intentar sincronizar usuarios a Supabase
      try {
        supabase.from('registered_users').upsert(
          mergedUsers.map(u => ({
            id: u.id,
            email: u.email,
            name: u.name,
            role: u.role,
            company_id: u.companyId,
            category_id: u.categoryId,
            target_companies: u.targetCompanies || [],
            registered_at: u.registeredAt || new Date().toISOString(),
            ...(typeof u.twoFactorEnabled === 'boolean' ? { two_factor_enabled: u.twoFactorEnabled } : {}),
            ...(typeof u.emailVerified === 'boolean' ? { email_verified: u.emailVerified } : {}),
            ...(u.avatar ? { avatar_url: u.avatar } : {})
          }))
        ).catch(() => {});
      } catch (e) {}
    }

    loadProjectsAndUsers();
  }, [currentUser?.email]);

  const handleSaveProject = async () => {
    const projectToSave = sanitizeProject({
      ...project,
      userId: (project.userId && project.userId !== 'local-user' && project.userId !== 'usuario-local')
        ? project.userId
        : (currentUser?.email || 'usuario-local'),
      updatedAt: new Date().toISOString()
    });

    setProject(projectToSave);
    localStorage.setItem('prosur_current_project', JSON.stringify(projectToSave));

    setAllProjects(prev => {
      const idx = prev.findIndex(p => p.id === projectToSave.id);
      const updated = idx >= 0 ? prev.map(p => p.id === projectToSave.id ? projectToSave : p) : [projectToSave, ...prev];
      localStorage.setItem('prosur_all_projects_db', JSON.stringify(updated));
      return updated;
    });

    // Guardar en backend (persistencia en archivo projects.json del servidor)
    try {
      await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectToSave)
      });
    } catch (e) {
      console.log('Error saving to /api/projects:', e);
    }

    // Guardar directamente en Supabase con confirmación real
    let supabaseSuccess = false;
    try {
      const { error: pErr } = await supabase.from('projects').upsert({
        id: projectToSave.id,
        user_id: projectToSave.userId,
        title: projectToSave.title,
        company_id: projectToSave.companyId,
        category_id: projectToSave.categoryId,
        scope: projectToSave.scope,
        problem: projectToSave.problem,
        solution: projectToSave.solution,
        verifiable_metrics: projectToSave.verifiableMetrics,
        github_url: projectToSave.githubUrl,
        youtube_url: projectToSave.youtubeUrl,
        demo_status: projectToSave.demoStatus || 'pending',
        demo_date: projectToSave.demoDate || null,
        compliance_checks: {
          ...projectToSave.complianceChecks,
          _dataSources: projectToSave.dataSources || '',
          _dataSourceTypes: projectToSave.dataSourceTypes || [],
          _demoIsoDate: projectToSave.demoIsoDate || '',
          _demoMeetingLink: projectToSave.demoMeetingLink || '',
          _demoNotes: projectToSave.demoNotes || '',
          _demoReminderSent: Boolean(projectToSave.demoReminderSent)
        },
        security_checks: projectToSave.securityChecks,
        evidences: projectToSave.evidences || [],
        updated_at: projectToSave.updatedAt
      });

      if (pErr) {
        console.error('Supabase projects save error:', pErr);
        alert('Aviso: Se guardó en tu navegador, pero hubo un error al sincronizar con la nube: ' + pErr.message);
      } else {
        supabaseSuccess = true;

        // Sincronizar integrantes del equipo a Supabase
        if (projectToSave.members && projectToSave.members.length > 0) {
          await supabase.from('team_members').delete().eq('project_id', projectToSave.id);
          await supabase.from('team_members').insert(
            projectToSave.members.map(m => ({
              id: m.id || ('m-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6)),
              project_id: projectToSave.id,
              name: m.name || '',
              role: m.role || '',
              email: m.email || '',
              phone: m.phone || ''
            }))
          );
        }

        // Sincronizar avances y bitácora a Supabase
        if (projectToSave.milestones && projectToSave.milestones.length > 0) {
          await supabase.from('project_milestones').delete().eq('project_id', projectToSave.id);
          await supabase.from('project_milestones').insert(
            projectToSave.milestones.map(ms => ({
              id: ms.id || ('ms-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6)),
              project_id: projectToSave.id,
              title: ms.title || '',
              date: ms.date || '',
              description: ms.description || '',
              completed: Boolean(ms.completed)
            }))
          );
        }

        setHasUnsavedChanges(false);
        alert('¡Proyecto guardado con éxito en la nube de Grupo Prosur!');
      }
    } catch (e: any) {
      console.error('Cloud sync error:', e);
      alert('¡Proyecto guardado localmente! (Error de conexión con la nube: ' + (e?.message || e) + ')');
    }
  };

  const handleLegacyAuth = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const email = authEmail.trim();
    if (!email) return;

    const normalizedEmail = email.toLowerCase();
    const isProsur = normalizedEmail.endsWith('@prosur.com.mx');
    const isCarlos = isProsur && (normalizedEmail.includes('carlos') || normalizedEmail.includes('gerencia.mejoracontinua'));
    const isDario = isProsur && normalizedEmail.includes('dario');
    const isJuvencio = normalizedEmail === 'juvencio.trejo@blunk.com.mx' || (normalizedEmail.includes('juvencio') && normalizedEmail.endsWith('@blunk.com.mx'));

    // 1. Administradores exclusivos con validación estricta de contraseña maestra
    if (isCarlos) {
      if (authPassword !== 'CarloZ369++--') {
        alert('Contraseña incorrecta para el acceso de Administrador.');
        return;
      }
      const adminUser = {
        email: email,
        name: 'Carlos Barrientos',
        role: 'admin' as const,
        companyId: 'prosur'
      };
      setCurrentUser(adminUser);
      localStorage.setItem('prosur_portal_user', JSON.stringify(adminUser));
      return;
    }

    if (isDario) {
      if (authPassword !== 'Dario369++--') {
        alert('Contraseña incorrecta para el acceso de Administrador.');
        return;
      }
      const adminUser = {
        email: email,
        name: 'Dario Gonzalez',
        role: 'admin' as const,
        companyId: 'prosur'
      };
      setCurrentUser(adminUser);
      localStorage.setItem('prosur_portal_user', JSON.stringify(adminUser));
      return;
    }

    if (isJuvencio) {
      if (authPassword !== 'Juvencio369++--' && authPassword !== 'CarloZ369++--' && authPassword !== 'Blunk369++--') {
        alert('Contraseña incorrecta para el acceso de Administrador.');
        return;
      }
      const adminUser = {
        email: email,
        name: 'Juvencio Trejo',
        role: 'admin' as const,
        companyId: 'prosur'
      };
      setCurrentUser(adminUser);
      localStorage.setItem('prosur_portal_user', JSON.stringify(adminUser));
      return;
    }

    // 2. Participantes: Validar o registrar según authMode
    const existingUser = allUsers.find(u => u.email.toLowerCase().trim() === normalizedEmail);
    const existingProj = allProjects.find(p => p.userId?.toLowerCase().trim() === normalizedEmail);

    // Modo REGISTRO (authMode === 'register')
    if (authMode === 'register') {
      // FILTRO DE SEGURIDAD ESTRICTO:
      // Si el correo ya tiene una cuenta o un proyecto creado, NO permitir volver a crearlo ni saltar la contraseña
      if (existingUser || existingProj) {
        alert(
          `¡Cuenta ya registrada!\n\n` +
          `El correo "${email}" ya cuenta con una cuenta registrada en el Reto IA.\n\n` +
          `Para inscribir otro proyecto adicional con esta misma cuenta:\n` +
          `1. Haz clic en "Iniciar Sesión" con tu contraseña.\n` +
          `2. Dentro de tu panel, pulsa el botón "+ Inscribir Otro Proyecto".`
        );
        setAuthMode('login');
        return;
      }

      if (!authPassword || authPassword.trim().length < 4) {
        alert('Por favor ingresa una contraseña de al menos 4 caracteres para proteger tu proyecto.');
        return;
      }

      const cleanName = (authName.trim() || email.split('@')[0]).replace(/\s*\(.*?\)/g, '').trim();
      const participantUser = {
        email: email,
        name: cleanName,
        role: 'participant' as const,
        companyId: authCompany || 'prosur'
      };
      setCurrentUser(participantUser);
      localStorage.setItem('prosur_portal_user', JSON.stringify(participantUser));

      const userRecord: RegisteredUser = {
        id: 'user-' + Date.now(),
        email: email,
        name: cleanName,
        role: 'participant',
        companyId: authCompany || 'prosur',
        password: authPassword.trim(),
        targetCompanies: authCompany === 'multiempresa' ? authTargetCompanies : undefined,
        categoryId: authCategory,
        registeredAt: new Date().toISOString()
      };

      setAllUsers(prev => {
        const idx = prev.findIndex(u => u.email.toLowerCase().trim() === normalizedEmail);
        const updated = idx >= 0 ? prev.map(u => u.email.toLowerCase().trim() === normalizedEmail ? { ...u, ...userRecord } : u) : [userRecord, ...prev];
        localStorage.setItem('prosur_all_users_db', JSON.stringify(updated));
        return updated;
      });

      fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userRecord)
      }).catch(err => console.log('Error saving user to backend:', err));

      // Guardar usuario en Supabase con contraseña protegida en target_companies
      const targetsWithPw = [...(userRecord.targetCompanies || [])].filter(t => !t.startsWith('__pw__:'));
      if (userRecord.password) {
        targetsWithPw.push(`__pw__:${userRecord.password}`);
      }
      await supabase.from('registered_users').upsert({
        id: userRecord.id,
        email: userRecord.email,
        name: userRecord.name,
        role: userRecord.role || 'participant',
        company_id: userRecord.companyId,
        category_id: userRecord.categoryId,
        target_companies: targetsWithPw,
        registered_at: userRecord.registeredAt || new Date().toISOString()
      });

      // Crear y guardar el proyecto inicial de inmediato en Supabase y local desde base limpia
      const blank = createEmptyProject(email, authCategory, authCompany);
      const newProj: ProjectData = {
        ...blank,
        id: 'proj-' + Date.now(),
        title: `Proyecto ${cleanName}`,
        companyId: authCompany,
        categoryId: authCategory,
        targetCompanies: authCompany === 'multiempresa' ? authTargetCompanies : undefined,
        userId: email,
        members: [
          {
            id: 'm-' + Date.now(),
            name: cleanName,
            role: 'Líder de Proyecto',
            email: email,
            phone: '',
            company: authCompany
          }
        ],
        updatedAt: new Date().toISOString()
      };

      setProject(newProj);
      setHasUnsavedChanges(false);
      localStorage.setItem('prosur_current_project', JSON.stringify(newProj));
      setAllProjects(prev => {
        const updated = [newProj, ...prev.filter(p => p.id !== newProj.id)];
        localStorage.setItem('prosur_all_projects_db', JSON.stringify(updated));
        return updated;
      });

      fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProj)
      }).catch(err => console.log('Error saving new project to backend:', err));

      // Persistir de inmediato el nuevo proyecto en Supabase
      await supabase.from('projects').upsert({
        id: newProj.id,
        user_id: newProj.userId,
        title: newProj.title,
        company_id: newProj.companyId,
        category_id: newProj.categoryId,
        scope: newProj.scope,
        problem: newProj.problem,
        solution: newProj.solution,
        verifiable_metrics: newProj.verifiableMetrics,
        github_url: newProj.githubUrl,
        youtube_url: newProj.youtubeUrl,
        compliance_checks: newProj.complianceChecks,
        security_checks: newProj.securityChecks,
        updated_at: newProj.updatedAt
      });

      if (newProj.members && newProj.members.length > 0) {
        await supabase.from('team_members').upsert(
          newProj.members.map(m => ({
            id: m.id,
            project_id: newProj.id,
            name: m.name || '',
            role: m.role || '',
            email: m.email || '',
            phone: m.phone || ''
          }))
        );
      }
      return;
    }

    // Modo INICIAR SESIÓN (authMode === 'login')
    if (authMode === 'login') {
      if (!existingUser && !existingProj) {
        alert(`No se encontró ninguna cuenta o proyecto registrado con el correo "${email}".\n\nPor favor ve a la pestaña "Inscribir Proyecto" para registrar a tu equipo.`);
        return;
      }

      if (!authPassword || !authPassword.trim()) {
        alert('Por favor ingresa tu contraseña para acceder a tu proyecto.');
        return;
      }

      const storedPassword = existingUser?.password;
      if (storedPassword) {
        if (storedPassword !== authPassword.trim()) {
          alert(`Contraseña incorrecta para el usuario ${email}.\nPor favor verifica tus datos.`);
          return;
        }
      } else {
        // Asignar contraseña a cuenta existente sin contraseña previa
        const fixedPassword = authPassword.trim();
        if (existingUser) existingUser.password = fixedPassword;

        const targetsWithPw = [...(existingUser?.targetCompanies || existingProj?.targetCompanies || [])].filter(t => !t.startsWith('__pw__:'));
        targetsWithPw.push(`__pw__:${fixedPassword}`);
        supabase.from('registered_users').upsert({
          id: existingUser?.id || ('user-' + normalizedEmail.replace(/[^a-zA-Z0-9]/g, '_')),
          email: normalizedEmail,
          name: existingUser?.name || existingProj?.members[0]?.name || email.split('@')[0],
          role: 'participant',
          company_id: existingUser?.companyId || existingProj?.companyId || 'prosur',
          category_id: existingUser?.categoryId || existingProj?.categoryId || 'A',
          target_companies: targetsWithPw,
          registered_at: existingUser?.registeredAt || new Date().toISOString()
        }).then(() => {}).catch(err => console.log('Error updating password in Supabase:', err));
      }

      // Migración perezosa: sincroniza la cuenta legada al backend (hash scrypt) y obtiene token de sesión
      if (!(isCarlos || isDario || isJuvencio) && existingUser?.role !== 'admin') {
        const legacyPw = authPassword.trim();
        const legacyRecord = {
          id: existingUser?.id || ('user-' + normalizedEmail.replace(/[^a-zA-Z0-9]/g, '_')),
          email: normalizedEmail,
          name: existingUser?.name || existingProj?.members[0]?.name || email.split('@')[0],
          role: existingUser?.role === 'guest' ? 'guest' : 'participant',
          companyId: existingUser?.companyId || existingProj?.companyId || 'prosur',
          categoryId: existingUser?.categoryId || existingProj?.categoryId,
          targetCompanies: existingUser?.targetCompanies || existingProj?.targetCompanies,
          password: legacyPw
        };
        (async () => {
          try {
            await fetch('/api/users', { method: 'POST', headers: authHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify(legacyRecord) });
            const r = await authApi('login', { email: normalizedEmail, password: legacyPw });
            if (r.ok && !r.data?.requires2FA && r.data?.token) {
              localStorage.setItem(AUTH_TOKEN_KEY, r.data.token);
              setCurrentUser(prev => prev ? { ...prev, twoFactorEnabled: !!r.data.user?.twoFactorEnabled } : prev);
            }
          } catch { /* backend no disponible: se mantiene sesión legada */ }
        })();
      }

      const userRole = (existingUser?.role === 'admin' || isCarlos || isDario || isJuvencio)
        ? ('admin' as const)
        : existingUser?.role === 'guest'
          ? ('guest' as const)
          : ('participant' as const);
      const participantUser = {
        email: existingUser ? existingUser.email : email,
        name: existingUser ? existingUser.name : (existingProj?.members[0]?.name || email.split('@')[0]),
        role: userRole,
        companyId: existingUser?.companyId || existingProj?.companyId || 'prosur'
      };
      setCurrentUser(participantUser);
      localStorage.setItem('prosur_portal_user', JSON.stringify(participantUser));

      if (userRole === 'guest') {
        return;
      }

      // Cargar proyecto existente (activo guardado o primero del usuario)
      const userProjects = allProjects.filter(p => isUserInProject(p, normalizedEmail));
      const savedCurrent = localStorage.getItem('prosur_current_project');
      let currentProjId = '';
      if (savedCurrent) {
        try { currentProjId = JSON.parse(savedCurrent)?.id; } catch (e) {}
      }
      const activeProj = userProjects.find(p => p.id === currentProjId) || userProjects[0] || existingProj;
      if (activeProj) {
        const safeProj = sanitizeProject(activeProj);
        setProject(safeProj);
        localStorage.setItem('prosur_current_project', JSON.stringify(safeProj));
      } else {
        const freshProj = createEmptyProject(participantUser.email, existingUser?.categoryId || 'A', participantUser.companyId);
        setProject(freshProj);
        localStorage.setItem('prosur_current_project', JSON.stringify(freshProj));
      }
      setHasUnsavedChanges(false);
      return;
    }
  };

  const isAdminEmailAddr = (em: string) => {
    const n = em.toLowerCase().trim();
    return (n.endsWith('@prosur.com.mx') && (n.includes('carlos') || n.includes('gerencia.mejoracontinua') || n.includes('dario')))
      || n === 'juvencio.trejo@blunk.com.mx'
      || (n.includes('juvencio') && n.endsWith('@blunk.com.mx'));
  };

  const startOtpStep = (challengeId: string, email: string, purpose: 'login' | 'register') => {
    setOtpState({ challengeId, email, purpose });
    setOtpInput('');
    setOtpCooldown(30);
    setAuthStep('otp');
    setRecoverStatusMsg({ type: 'success', text: `Enviamos un código de 6 dígitos a ${email}. Revisa tu bandeja o spam.` });
  };

  // Completa el inicio de sesión con el usuario y token entregados por el backend
  const completeSession = (user: any, token: string) => {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    const normalizedEmail = String(user.email).toLowerCase().trim();
    let cachedAvatar = '';
    try {
      const map = JSON.parse(localStorage.getItem('prosur_user_avatars') || '{}');
      cachedAvatar = map[normalizedEmail] || '';
    } catch {}
    const resolvedAvatar = user.avatar || user.avatar_url || allUsers.find(u => u.email?.toLowerCase().trim() === normalizedEmail)?.avatar || cachedAvatar || undefined;
    if (resolvedAvatar) {
      try {
        const map = JSON.parse(localStorage.getItem('prosur_user_avatars') || '{}');
        map[normalizedEmail] = resolvedAvatar;
        localStorage.setItem('prosur_user_avatars', JSON.stringify(map));
      } catch {}
      setUserAvatar(resolvedAvatar);
    }
    const sessionUser = {
      email: user.email,
      name: user.name,
      role: user.role as 'participant' | 'admin' | 'guest',
      companyId: user.companyId || 'prosur',
      twoFactorEnabled: user.role === 'admin' ? true : !!user.twoFactorEnabled,
      avatar: resolvedAvatar
    };
    setAuthStep('form');
    setOtpState(null);
    setOtpInput('');
    setAuthPassword('');
    setRecoverStatusMsg(null);
    setCurrentUser(sessionUser);
    localStorage.setItem('prosur_portal_user', JSON.stringify(sessionUser));
    window.dispatchEvent(new Event('prosur:user-updated'));
    window.dispatchEvent(new Event('prosur-auth-changed'));
    if (sessionUser.role === 'guest' || sessionUser.role === 'admin') return;

    const userProjects = allProjects.filter(p => p.userId?.toLowerCase().trim() === normalizedEmail);
    const savedCurrent = localStorage.getItem('prosur_current_project');
    let currentProjId = '';
    if (savedCurrent) {
      try { currentProjId = JSON.parse(savedCurrent)?.id; } catch (e) {}
    }
    const activeProj = userProjects.find(p => p.id === currentProjId) || userProjects[0];
    if (activeProj) {
      const safeProj = sanitizeProject(activeProj);
      setProject(safeProj);
      localStorage.setItem('prosur_current_project', JSON.stringify(safeProj));
    } else {
      const freshProj = createEmptyProject(sessionUser.email, user.categoryId || 'A', sessionUser.companyId);
      setProject(freshProj);
      localStorage.setItem('prosur_current_project', JSON.stringify(freshProj));
    }
    setHasUnsavedChanges(false);
  };

  // Tras confirmar el correo: crea el proyecto inicial (Supabase + local) y abre sesión
  const finalizeRegistration = async (user: any, token: string) => {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    const email = String(user.email);
    const normalizedEmail = email.toLowerCase().trim();
    const cleanName = (authName.trim() || user.name || email.split('@')[0]).replace(/\s*\(.*?\)/g, '').trim();
    const company = authCompany || user.companyId || 'prosur';

    const userRecord: RegisteredUser = {
      id: user.id || ('user-' + Date.now()),
      email,
      name: cleanName,
      role: 'participant',
      companyId: company,
      targetCompanies: company === 'multiempresa' ? authTargetCompanies : undefined,
      categoryId: authCategory,
      registeredAt: new Date().toISOString(),
      twoFactorEnabled: !!user.twoFactorEnabled,
      emailVerified: true
    };
    setAllUsers(prev => {
      const idx = prev.findIndex(u => u.email.toLowerCase().trim() === normalizedEmail);
      const updated = idx >= 0 ? prev.map(u => u.email.toLowerCase().trim() === normalizedEmail ? { ...u, ...userRecord } : u) : [userRecord, ...prev];
      localStorage.setItem('prosur_all_users_db', JSON.stringify(updated));
      return updated;
    });

    // La contraseña ya NO se guarda en texto plano: solo perfil en Supabase
    try {
      await supabase.from('registered_users').upsert({
        id: userRecord.id,
        email: userRecord.email,
        name: userRecord.name,
        role: 'participant',
        company_id: userRecord.companyId,
        category_id: userRecord.categoryId,
        target_companies: userRecord.targetCompanies || [],
        registered_at: userRecord.registeredAt,
        two_factor_enabled: !!user.twoFactorEnabled,
        email_verified: true
      });
    } catch (err) { console.log('Error guardando perfil en Supabase:', err); }

    const blank = createEmptyProject(email, authCategory, company);
    const newProj: ProjectData = {
      ...blank,
      id: 'proj-' + Date.now(),
      title: `Proyecto ${cleanName}`,
      companyId: company,
      categoryId: authCategory,
      targetCompanies: company === 'multiempresa' ? authTargetCompanies : undefined,
      userId: email,
      members: [{ id: 'm-' + Date.now(), name: cleanName, role: 'Líder de Proyecto', email, phone: '', company }],
      updatedAt: new Date().toISOString()
    };

    setProject(newProj);
    setHasUnsavedChanges(false);
    localStorage.setItem('prosur_current_project', JSON.stringify(newProj));
    setAllProjects(prev => {
      const updated = [newProj, ...prev.filter(p => p.id !== newProj.id)];
      localStorage.setItem('prosur_all_projects_db', JSON.stringify(updated));
      return updated;
    });

    fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProj)
    }).catch(err => console.log('Error saving new project to backend:', err));

    try {
      await supabase.from('projects').upsert({
        id: newProj.id,
        user_id: newProj.userId,
        title: newProj.title,
        company_id: newProj.companyId,
        category_id: newProj.categoryId,
        scope: newProj.scope,
        problem: newProj.problem,
        solution: newProj.solution,
        verifiable_metrics: newProj.verifiableMetrics,
        github_url: newProj.githubUrl,
        youtube_url: newProj.youtubeUrl,
        compliance_checks: newProj.complianceChecks,
        security_checks: newProj.securityChecks,
        updated_at: newProj.updatedAt
      });
      if (newProj.members && newProj.members.length > 0) {
        await supabase.from('team_members').upsert(
          newProj.members.map(m => ({
            id: m.id,
            project_id: newProj.id,
            name: m.name || '',
            role: m.role || '',
            email: m.email || '',
            phone: m.phone || ''
          }))
        );
      }
    } catch (err) { console.log('Error guardando proyecto en Supabase:', err); }

    const sessionUser = {
      email,
      name: cleanName,
      role: 'participant' as const,
      companyId: company,
      twoFactorEnabled: !!user.twoFactorEnabled
    };
    setAuthStep('form');
    setOtpState(null);
    setOtpInput('');
    setAuthPassword('');
    setRecoverStatusMsg(null);
    setCurrentUser(sessionUser);
    localStorage.setItem('prosur_portal_user', JSON.stringify(sessionUser));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authBusy) return;
    setRecoverStatusMsg(null);
    setAuthBusy(true);
    try {
      await handleLegacyAuth(e);
      window.dispatchEvent(new Event('prosur:user-updated'));
      window.dispatchEvent(new Event('prosur-auth-changed'));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpState || authBusy) return;
    const code = otpInput.replace(/\D/g, '');
    if (code.length !== 6) {
      setRecoverStatusMsg({ type: 'error', text: 'Ingresa los 6 dígitos del código.' });
      return;
    }
    setAuthBusy(true);
    try {
      const r = await authApi('verify-otp', { email: otpState.email, code, challengeId: otpState.challengeId });
      if (r.ok && r.data?.token && r.data?.user) {
        if (otpState.purpose === 'register') await finalizeRegistration(r.data.user, r.data.token);
        else completeSession(r.data.user, r.data.token);
        return;
      }
      setRecoverStatusMsg({ type: 'error', text: r.unavailable ? 'Servicio no disponible. Intenta nuevamente en unos minutos.' : (r.data?.error || 'Código incorrecto.') });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleResendOtp = async () => {
    if (!otpState || otpCooldown > 0 || authBusy) return;
    setAuthBusy(true);
    try {
      const r = await authApi('resend-otp', { email: otpState.email, challengeId: otpState.challengeId });
      if (r.ok) {
        setOtpCooldown(30);
        setOtpInput('');
        setRecoverStatusMsg({ type: 'success', text: 'Te enviamos un nuevo código.' });
      } else {
        if (r.status === 429) setOtpCooldown(30);
        setRecoverStatusMsg({ type: 'error', text: r.data?.error || 'No se pudo reenviar el código.' });
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleCancelOtp = () => {
    setAuthStep('form');
    setOtpState(null);
    setOtpInput('');
    setRecoverStatusMsg(null);
  };

  const compressAvatar = (file: File): Promise<string> => new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) { reject(new Error('Selecciona un archivo de imagen.')); return; }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Imagen no válida.'));
      img.onload = () => {
        const size = 150;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) { reject(new Error('Tu navegador no soporta esta función.')); return; }
        const side = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });

  const persistAvatar = (dataUrl: string) => {
    if (!currentUser) return;
    const key = currentUser.email.toLowerCase().trim();
    try {
      const map = JSON.parse(localStorage.getItem('prosur_user_avatars') || '{}');
      if (dataUrl) map[key] = dataUrl; else delete map[key];
      localStorage.setItem('prosur_user_avatars', JSON.stringify(map));
    } catch { /* ignore */ }
    const updated = { ...currentUser, avatar: dataUrl || undefined };
    setCurrentUser(updated);
    localStorage.setItem('prosur_portal_user', JSON.stringify(updated));
    setUserAvatar(dataUrl);
    setAllUsers(prev => {
      const next = prev.map(u => u.email?.toLowerCase().trim() === key ? { ...u, avatar: dataUrl || undefined } : u);
      localStorage.setItem('prosur_all_users_db', JSON.stringify(next));
      return next;
    });
    window.dispatchEvent(new Event('prosur:user-updated'));
    window.dispatchEvent(new Event('prosur-auth-changed'));
    // Persistir avatar_url en Supabase para que sobreviva entre dispositivos/sesiones
    const knownUser = allUsers.find(u => u.email?.toLowerCase().trim() === key);
    supabase.from('registered_users').upsert({
      id: knownUser?.id || ('user-' + key.replace(/[^a-zA-Z0-9]/g, '_')),
      email: key,
      name: currentUser.name || knownUser?.name || key.split('@')[0],
      role: currentUser.role,
      company_id: currentUser.companyId || knownUser?.companyId || 'prosur',
      category_id: knownUser?.categoryId || 'A',
      target_companies: knownUser?.targetCompanies || [],
      registered_at: knownUser?.registeredAt || new Date().toISOString(),
      avatar_url: dataUrl || null
    }).then(() => {}, () => {});
    if (currentUser.role !== 'admin') {
      fetch('/api/users', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ email: key, avatar: dataUrl, avatar_url: dataUrl })
      }).catch(() => {});
    }
  };

  const handleAvatarFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      persistAvatar(await compressAvatar(file));
      setProfileMsg({ type: 'success', text: 'Foto actualizada.' });
    } catch (err: any) {
      setProfileMsg({ type: 'error', text: err?.message || 'No se pudo procesar la foto.' });
    }
  };

  // Aplica el cambio de 2FA; si la sesión es antigua (sin token) pide la contraseña una vez
  const handleToggle2FA = async () => {
    if (!currentUser || currentUser.role === 'admin' || twoFABusy) return;
    if (!localStorage.getItem(AUTH_TOKEN_KEY)) {
      if (!profilePw) {
        setProfileMsg({ type: 'error', text: 'Por seguridad, confirma tu contraseña una vez para activar este ajuste.' });
        setShowProfile(true);
        return;
      }
    }
    setTwoFABusy(true);
    try {
      if (!localStorage.getItem(AUTH_TOKEN_KEY)) {
        const lr = await authApi('login', { email: currentUser.email, password: profilePw });
        if (lr.ok && lr.data?.token && !lr.data.requires2FA) {
          localStorage.setItem(AUTH_TOKEN_KEY, lr.data.token);
        } else if (lr.ok && lr.data?.requires2FA) {
          setProfileMsg({ type: 'error', text: 'Tu cuenta ya requiere verificación: cierra sesión e inicia de nuevo con tu código.' });
          return;
        } else {
          setProfileMsg({ type: 'error', text: lr.data?.error || 'No se pudo validar tu contraseña. Intenta de nuevo.' });
          return;
        }
      }
      setProfilePw('');
      const r = await authApi('toggle-2fa', { enabled: !currentUser.twoFactorEnabled });
      if (r.ok && typeof r.data?.twoFactorEnabled === 'boolean') {
        const updated = { ...currentUser, twoFactorEnabled: r.data.twoFactorEnabled };
        setCurrentUser(updated);
        localStorage.setItem('prosur_portal_user', JSON.stringify(updated));
        const key = currentUser.email.toLowerCase().trim();
        setAllUsers(prev => {
          const next = prev.map(u => u.email?.toLowerCase().trim() === key ? { ...u, twoFactorEnabled: r.data.twoFactorEnabled } : u);
          localStorage.setItem('prosur_all_users_db', JSON.stringify(next));
          return next;
        });
        supabase.from('registered_users')
          .update({ two_factor_enabled: r.data.twoFactorEnabled })
          .ilike('email', key)
          .then(() => {}, () => {});
        window.dispatchEvent(new Event('prosur:user-updated'));
        window.dispatchEvent(new Event('prosur-auth-changed'));
        setProfileMsg({ type: 'success', text: r.data.twoFactorEnabled ? 'Verificación en dos pasos activada. Te pediremos un código por correo al iniciar sesión.' : 'Verificación en dos pasos desactivada.' });
      } else {
        setProfileMsg({ type: 'error', text: r.data?.error || 'No se pudo actualizar. Vuelve a iniciar sesión e inténtalo de nuevo.' });
      }
    } finally {
      setTwoFABusy(false);
    }
  };

  const handleRequestPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = authEmail.trim().toLowerCase();
    if (!email) return;
    if (isAdminEmailAddr(email)) {
      setRecoverStatusMsg({ type: 'error', text: 'Las cuentas de Administrador se gestionan directamente con la Gerencia de Mejora Continua.' });
      return;
    }
    setRecoverStatusMsg(null);
    setIsRecovering(true);
    try {
      // Sincroniza perfil legado (sin contraseña) para que el backend pueda validar la cuenta
      const legacyAcc = allUsers.find(u => u.email?.toLowerCase().trim() === email);
      if (legacyAcc) {
        const { password: _pw, ...profile } = legacyAcc;
        fetch('/api/users', { method: 'POST', headers: authHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify({ ...profile, role: profile.role === 'guest' ? 'guest' : 'participant' }) }).catch(() => {});
        await new Promise(r => setTimeout(r, 250));
      }
      const r = await authApi('request-reset', { email });
      if (r.unavailable) { setIsRecovering(false); await legacyRequestPasswordReset(e); return; }
      if (r.ok && r.data?.challengeId) {
        setRecoverChallengeId(r.data.challengeId);
        setRecoverCodeInput('');
        setRecoverStep('verify');
        setRecoverStatusMsg({ type: 'success', text: `Si ${email} está registrado, enviamos un código de 6 dígitos. Revisa tu bandeja o spam.` });
      } else {
        setRecoverStatusMsg({ type: 'error', text: r.data?.error || 'No fue posible enviar el código. Intenta más tarde.' });
      }
    } finally {
      setIsRecovering(false);
    }
  };

  const handleConfirmPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = authEmail.trim().toLowerCase();
    if (!recoverChallengeId) { await legacyConfirmPasswordReset(e); return; }
    if (!recoverNewPassword || recoverNewPassword.length < 6) {
      setRecoverStatusMsg({ type: 'error', text: 'La nueva contraseña debe tener al menos 6 caracteres.' });
      return;
    }
    setIsRecovering(true);
    try {
      const r = await authApi('confirm-reset', {
        email,
        code: recoverCodeInput.replace(/\D/g, ''),
        challengeId: recoverChallengeId,
        newPassword: recoverNewPassword
      });
      if (!r.ok) {
        setRecoverStatusMsg({ type: 'error', text: r.unavailable ? 'Servicio no disponible. Intenta nuevamente.' : (r.data?.error || 'Código incorrecto o expirado.') });
        return;
      }
      // Invalida la contraseña legada en texto plano (cache local y Supabase)
      const known = allUsers.find(u => u.email?.toLowerCase().trim() === email);
      if (known) {
        setAllUsers(prev => {
          const next = prev.map(u => u.email?.toLowerCase().trim() === email ? { ...u, password: '' } : u);
          localStorage.setItem('prosur_all_users_db', JSON.stringify(next));
          return next;
        });
        const cleanTargets = (known.targetCompanies || []).filter(t => !t.startsWith('__pw__:'));
        supabase.from('registered_users').upsert({
          id: known.id || ('user-' + email.replace(/[^a-zA-Z0-9]/g, '_')),
          email,
          name: known.name,
          role: known.role || 'participant',
          company_id: known.companyId || 'prosur',
          category_id: known.categoryId || 'A',
          target_companies: cleanTargets,
          registered_at: known.registeredAt || new Date().toISOString()
        }).then(() => {}, () => {});
      }
      setAuthPassword('');
      setRecoverChallengeId('');
      setRecoverCodeInput('');
      setRecoverNewPassword('');
      setRecoverStep('request');
      setAuthMode('login');
      setRecoverStatusMsg({ type: 'success', text: '¡Contraseña actualizada! Ya puedes iniciar sesión con tu nueva contraseña.' });
    } finally {
      setIsRecovering(false);
    }
  };

  const legacyRequestPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = authEmail.trim().toLowerCase();
    if (!email) return;

    setRecoverStatusMsg(null);
    const isAdminEmail =
      (email.endsWith('@prosur.com.mx') && (email.includes('carlos') || email.includes('gerencia.mejoracontinua') || email.includes('dario'))) ||
      email === 'juvencio.trejo@blunk.com.mx';
    if (isAdminEmail) {
      setRecoverStatusMsg({
        type: 'error',
        text: 'Las cuentas de Administrador se gestionan directamente con la Gerencia de Mejora Continua.'
      });
      return;
    }

    setIsRecovering(true);
    try {
      let foundUser = allUsers.find(u => u.email?.toLowerCase().trim() === email);
      let foundProj = allProjects.find(p => p.userId?.toLowerCase().trim() === email);

      if (!foundUser) {
        const { data: sbUsers } = await supabase.from('registered_users').select('*').ilike('email', email).limit(1);
        if (sbUsers && sbUsers.length > 0) {
          const su = sbUsers[0];
          const rawTargets: string[] = Array.isArray(su.target_companies) ? su.target_companies : [];
          foundUser = {
            id: su.id,
            email: su.email,
            name: su.name,
            role: su.role || 'participant',
            companyId: su.company_id || 'prosur',
            categoryId: su.category_id || 'A',
            targetCompanies: rawTargets.filter(t => typeof t === 'string' && !t.startsWith('__pw__:')),
            registeredAt: su.registered_at
          };
        }
      }

      if (!foundUser && !foundProj) {
        setRecoverStatusMsg({
          type: 'error',
          text: `No encontramos ninguna cuenta registrada con "${email}". Verifica el correo o regístrate en "Inscribir Proyecto".`
        });
        return;
      }

      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setRecoverCode(code);

      const emailPayload = {
        to: email,
        subject: 'Código de Recuperación de Contraseña — Reto IA Grupo Prosur',
        text: `Hola ${foundUser?.name || ''},\n\nTu código de verificación para restablecer tu contraseña en el Portal Reto IA es: ${code}\n\nIngresa este código en la pantalla de recuperación junto con tu nueva contraseña.\n\nGerencia de Mejora Continua — Grupo Prosur`,
        html: `<div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;color:#111827;"><div style="border-top:4px solid #CC2027;padding:24px;border:1px solid #e5e7eb;border-radius:10px;"><p style="margin:0 0 12px;">Hola <strong>${foundUser?.name || ''}</strong>,</p><p style="margin:0 0 16px;">Tu código de verificación para restablecer tu contraseña en el <strong>Portal Reto IA Grupo Prosur</strong> es:</p><div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:16px;text-align:center;font-size:28px;font-weight:bold;letter-spacing:6px;color:#CC2027;margin-bottom:16px;">${code}</div><p style="margin:0;font-size:12px;color:#6b7280;">Si no solicitaste este cambio, puedes ignorar este mensaje.</p></div></div>`
      };

      let emailSent = false;
      try {
        const res = await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(emailPayload)
        });
        emailSent = res.ok;
      } catch {
        emailSent = false;
      }

      if (!emailSent) {
        const { data: fnData, error: fnErr } = await supabase.functions.invoke('send-email', {
          body: emailPayload
        });
        if (!fnErr && fnData?.success) {
          emailSent = true;
        }
      }

      if (!emailSent) {
        setRecoverStatusMsg({
          type: 'error',
          text: 'El servicio de correo automático no está disponible en este momento. Escríbenos por WhatsApp (667 200 5343) o a gerencia.mejoracontinua@prosur.com.mx para restablecerla al instante.'
        });
        return;
      }

      setRecoverStep('verify');
      setRecoverStatusMsg({
        type: 'success',
        text: `Enviamos un código de 6 dígitos a ${email}. Revisa tu bandeja de entrada o spam.`
      });
    } catch (err) {
      setRecoverStatusMsg({
        type: 'error',
        text: 'No fue posible conectar con el servidor de correo. Contáctanos al 667 200 5343 para restablecer tu acceso.'
      });
    } finally {
      setIsRecovering(false);
    }
  };

  const legacyConfirmPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = authEmail.trim().toLowerCase();
    if (recoverCodeInput.trim() !== recoverCode) {
      setRecoverStatusMsg({ type: 'error', text: 'El código de verificación no coincide. Revisa tu correo e intenta de nuevo.' });
      return;
    }
    if (!recoverNewPassword || recoverNewPassword.trim().length < 4) {
      setRecoverStatusMsg({ type: 'error', text: 'La nueva contraseña debe tener al menos 4 caracteres.' });
      return;
    }

    setIsRecovering(true);
    try {
      const newPw = recoverNewPassword.trim();
      const existingUser = allUsers.find(u => u.email?.toLowerCase().trim() === email);
      const existingProj = allProjects.find(p => p.userId?.toLowerCase().trim() === email);
      const cleanTargets = [...(existingUser?.targetCompanies || existingProj?.targetCompanies || [])].filter(t => !t.startsWith('__pw__:'));
      const targetsWithPw = [...cleanTargets, `__pw__:${newPw}`];

      await supabase.from('registered_users').upsert({
        id: existingUser?.id || ('user-' + email.replace(/[^a-zA-Z0-9]/g, '_')),
        email,
        name: existingUser?.name || existingProj?.members?.[0]?.name || email.split('@')[0],
        role: 'participant',
        company_id: existingUser?.companyId || existingProj?.companyId || 'prosur',
        category_id: existingUser?.categoryId || existingProj?.categoryId || 'A',
        target_companies: targetsWithPw,
        registered_at: existingUser?.registeredAt || new Date().toISOString()
      });

      const updatedUser: RegisteredUser = {
        id: existingUser?.id || ('user-' + email.replace(/[^a-zA-Z0-9]/g, '_')),
        email,
        name: existingUser?.name || existingProj?.members?.[0]?.name || email.split('@')[0],
        role: 'participant',
        companyId: existingUser?.companyId || existingProj?.companyId || 'prosur',
        categoryId: existingUser?.categoryId || existingProj?.categoryId || 'A',
        targetCompanies: cleanTargets,
        password: newPw,
        registeredAt: existingUser?.registeredAt || new Date().toISOString()
      };

      setAllUsers(prev => {
        const idx = prev.findIndex(u => u.email?.toLowerCase().trim() === email);
        const next = idx >= 0 ? prev.map(u => u.email?.toLowerCase().trim() === email ? updatedUser : u) : [updatedUser, ...prev];
        localStorage.setItem('prosur_all_users_db', JSON.stringify(next));
        return next;
      });

      fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedUser)
      }).catch(() => {});

      setAuthPassword(newPw);
      setRecoverCode('');
      setRecoverCodeInput('');
      setRecoverNewPassword('');
      setRecoverStep('request');
      setAuthMode('login');
      setRecoverStatusMsg({ type: 'success', text: '¡Contraseña actualizada! Ya puedes iniciar sesión con tu nueva contraseña.' });
    } catch (err) {
      setRecoverStatusMsg({ type: 'error', text: 'Ocurrió un error al guardar tu nueva contraseña. Intenta nuevamente.' });
    } finally {
      setIsRecovering(false);
    }
  };

  const handleDeleteUser = async (userEmailOrId: string) => {
    const targetUser = allUsers.find(u => u.id === userEmailOrId || u.email?.toLowerCase().trim() === userEmailOrId.toLowerCase().trim());
    const targetEmail = targetUser?.email?.toLowerCase().trim() || userEmailOrId.toLowerCase().trim();

    // Buscar todos los proyectos asociados a este usuario
    const associatedProjects = allProjects.filter(p => p.userId?.toLowerCase().trim() === targetEmail);

    let confirmMsg = `¿Estás seguro de que deseas eliminar permanentemente al usuario "${targetUser?.name || targetEmail}"?`;
    if (associatedProjects.length > 0) {
      const titles = associatedProjects.map(p => `"${p.title || 'Sin Título'}"`).join(', ');
      confirmMsg = `¿Estás seguro de que deseas eliminar permanentemente al usuario "${targetUser?.name || targetEmail}" y sus ${associatedProjects.length} proyecto(s) asociado(s)?\n\nProyectos a eliminar: ${titles}\n\nEsta acción eliminará de forma definitiva:\n• La cuenta del usuario\n• Todos sus proyectos registrados\n• Los integrantes del equipo e hitos`;
    }

    if (!window.confirm(confirmMsg)) return;

    // 1. Eliminar usuario de estado y localStorage
    const updatedUsers = allUsers.filter(u => u.id !== userEmailOrId && u.email?.toLowerCase().trim() !== targetEmail);
    setAllUsers(updatedUsers);
    localStorage.setItem('prosur_all_users_db', JSON.stringify(updatedUsers));

    // 2. Si tenía proyectos asociados, eliminarlos de estado y localStorage
    if (associatedProjects.length > 0) {
      const associatedIds = new Set(associatedProjects.map(p => p.id));
      const updatedProjects = allProjects.filter(p => !associatedIds.has(p.id));
      setAllProjects(updatedProjects);
      localStorage.setItem('prosur_all_projects_db', JSON.stringify(updatedProjects));

      if (associatedIds.has(project.id)) {
        localStorage.removeItem('prosur_current_project');
        setProject(createEmptyProject(currentUser?.email || 'local-user', initialCategory || 'A', currentUser?.companyId || 'prosur'));
      }
    }

    // 3. Eliminar de Supabase
    try {
      await supabase.from('registered_users').delete().eq('email', targetEmail);
      if (targetUser?.id) {
        await supabase.from('registered_users').delete().eq('id', targetUser.id);
      }

      for (const proj of associatedProjects) {
        await supabase.from('team_members').delete().eq('project_id', proj.id);
        await supabase.from('project_milestones').delete().eq('project_id', proj.id);
        await supabase.from('projects').delete().eq('id', proj.id);
      }
    } catch (e) {
      console.log('Error eliminando en Supabase:', e);
    }

    // 4. Eliminar del backend de Node
    try {
      await fetch(`/api/users/${encodeURIComponent(targetEmail)}`, { method: 'DELETE', headers: authHeaders() });
      if (targetUser?.id && targetUser.id !== targetEmail) {
        await fetch(`/api/users/${encodeURIComponent(targetUser.id)}`, { method: 'DELETE', headers: authHeaders() });
      }
      for (const proj of associatedProjects) {
        await fetch(`/api/projects/${encodeURIComponent(proj.id)}`, { method: 'DELETE' });
      }
    } catch (e) {
      console.log('Error eliminando en backend:', e);
    }

    alert(associatedProjects.length > 0 
      ? `Usuario y sus ${associatedProjects.length} proyecto(s) asociados eliminados exitosamente.` 
      : 'Usuario eliminado exitosamente.');
  };

  // Alternar entre proyectos registrados del usuario
  const handleSwitchProject = (targetProj: ProjectData) => {
    if (targetProj.id === project.id) return;

    if (hasUnsavedChanges) {
      const confirmSwitch = window.confirm(
        'Tienes cambios sin guardar en el proyecto actual. ¿Deseas cambiar de proyecto sin guardar los cambios?'
      );
      if (!confirmSwitch) return;
    }

    const safeProj = sanitizeProject(targetProj);
    setProject(safeProj);
    setHasUnsavedChanges(false);
    localStorage.setItem('prosur_current_project', JSON.stringify(safeProj));
  };

  // Crear un nuevo proyecto adicional para el usuario en sesión
  const handleCreateAdditionalProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim()) {
      alert('Por favor ingresa un título para el nuevo proyecto.');
      return;
    }
    if (!currentUser?.email) {
      alert('Debes tener una sesión activa para registrar un proyecto.');
      return;
    }

    setIsCreatingProject(true);
    try {
      const userEmail = currentUser.email.toLowerCase().trim();
      const cleanUserName = (currentUser.name || userEmail.split('@')[0]).replace(/\s*\(.*?\)/g, '').trim();

      const blank = createEmptyProject(userEmail, newProjCategory, newProjCompany);
      const newProj: ProjectData = {
        ...blank,
        id: 'proj-' + Date.now(),
        title: newProjTitle.trim(),
        companyId: newProjCompany,
        categoryId: newProjCategory,
        targetCompanies: newProjCompany === 'multiempresa' ? newProjTargetCompanies : undefined,
        scope: newProjScope.trim() || blank.scope,
        dataSources: newProjDataSources.trim(),
        dataSourceTypes: newProjDataSourceTypes,
        userId: userEmail,
        members: [
          {
            id: 'm-' + Date.now(),
            name: cleanUserName,
            role: 'Líder de Proyecto',
            email: userEmail,
            phone: '',
            company: newProjCompany
          }
        ],
        updatedAt: new Date().toISOString()
      };

      // 1. Guardar localmente y cambiar de proyecto activo
      setProject(newProj);
      setHasUnsavedChanges(false);
      localStorage.setItem('prosur_current_project', JSON.stringify(newProj));

      setAllProjects(prev => {
        const updated = [newProj, ...prev.filter(p => p.id !== newProj.id)];
        localStorage.setItem('prosur_all_projects_db', JSON.stringify(updated));
        return updated;
      });

      // 2. Guardar en Backend Node
      fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProj)
      }).catch(err => console.log('Error saving additional project to backend:', err));

      // 3. Guardar en Supabase
      try {
        await supabase.from('projects').upsert({
          id: newProj.id,
          user_id: newProj.userId,
          title: newProj.title,
          company_id: newProj.companyId,
          category_id: newProj.categoryId,
          scope: newProj.scope,
          problem: newProj.problem,
          solution: newProj.solution,
          verifiable_metrics: newProj.verifiableMetrics,
          github_url: newProj.githubUrl,
          youtube_url: newProj.youtubeUrl,
          compliance_checks: {
            ...newProj.complianceChecks,
            _dataSources: newProj.dataSources,
            _dataSourceTypes: newProj.dataSourceTypes
          },
          security_checks: newProj.securityChecks,
          updated_at: newProj.updatedAt
        });

        if (newProj.members && newProj.members.length > 0) {
          await supabase.from('team_members').upsert(
            newProj.members.map(m => ({
              id: m.id,
              project_id: newProj.id,
              name: m.name || '',
              role: m.role || '',
              email: m.email || '',
              phone: m.phone || ''
            }))
          );
        }
      } catch (sbErr) {
        console.log('Error saving additional project to Supabase:', sbErr);
      }

      // Limpiar formulario y cerrar modal
      setNewProjTitle('');
      setNewProjScope('');
      setNewProjDataSources('');
      setNewProjDataSourceTypes([]);
      setNewProjCategory('A');
      setNewProjCompany(currentUser.companyId || 'prosur');
      setNewProjTargetCompanies([]);
      setShowNewProjectModal(false);

      alert(`¡Proyecto "${newProj.title}" creado exitosamente! Ahora puedes comenzar a completar su información e hitos.`);
    } catch (error) {
      console.error('Error creating additional project:', error);
      alert('Ocurrió un error al crear el nuevo proyecto. Intenta nuevamente.');
    } finally {
      setIsCreatingProject(false);
    }
  };

  const handleCreateGuestUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newGuestEmail.trim().toLowerCase();
    const name = newGuestName.trim();
    const password = newGuestPassword.trim();
    if (!name || !email || password.length < 4) {
      alert('Completa nombre, correo y una contraseña de al menos 4 caracteres.');
      return;
    }
    setIsCreatingGuest(true);
    try {
      const guestRecord: RegisteredUser = {
        id: 'guest-' + Date.now(),
        email,
        name,
        role: 'guest',
        companyId: 'prosur',
        password,
        registeredAt: new Date().toISOString()
      };

      const { error } = await supabase.from('registered_users').upsert({
        id: guestRecord.id,
        email: guestRecord.email,
        name: guestRecord.name,
        role: 'guest',
        company_id: 'prosur',
        category_id: 'A',
        target_companies: [`__pw__:${password}`],
        registered_at: guestRecord.registeredAt
      });

      if (error) {
        alert('Error al guardar invitado en Supabase: ' + error.message);
        return;
      }

      setAllUsers(prev => {
        const idx = prev.findIndex(u => u.email.toLowerCase().trim() === email);
        const updated = idx >= 0 ? prev.map(u => u.email.toLowerCase().trim() === email ? guestRecord : u) : [guestRecord, ...prev];
        localStorage.setItem('prosur_all_users_db', JSON.stringify(updated));
        return updated;
      });

      fetch('/api/users', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(guestRecord)
      }).catch(() => {});

      setNewGuestName('');
      setNewGuestEmail('');
      setNewGuestPassword('');
      setShowNewGuestForm(false);
      alert(`¡Invitado "${name}" creado!\n\nCorreo: ${email}\nContraseña: ${password}`);
    } finally {
      setIsCreatingGuest(false);
    }
  };

  const handleLogout = () => {
    setAdminViewingProject(false);
    setCurrentUser(null);
    localStorage.removeItem('prosur_portal_user');
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem('prosur_current_project');
    window.dispatchEvent(new Event('prosur:user-updated'));
    window.dispatchEvent(new Event('prosur-auth-changed'));
    setAuthStep('form');
    setOtpState(null);
    setOtpInput('');
    if (typeof window !== 'undefined' && window.location.search.includes('invitado')) {
      window.history.replaceState({}, '', window.location.pathname);
    }
    setProject(createEmptyProject('local-user', initialCategory || 'A', 'prosur'));
    setHasUnsavedChanges(false);
    setAuthEmail('');
    setAuthPassword('');
    setAuthName('');
    setAuthMode('login');
  };

  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberPhone, setNewMemberPhone] = useState('');
  const [newMemberCompany, setNewMemberCompany] = useState('prosur');

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    const newMember: TeamMember = {
      id: 'm-' + Date.now(),
      name: newMemberName.trim(),
      role: newMemberRole.trim() || 'Colaborador',
      email: newMemberEmail.trim(),
      phone: newMemberPhone.trim(),
      company: newMemberCompany
    };
    setProject(prev => ({
      ...prev,
      members: [...(prev?.members || []), newMember]
    }));
    setHasUnsavedChanges(true);
    setNewMemberName('');
    setNewMemberRole('');
    setNewMemberEmail('');
    setNewMemberPhone('');
  };

  const handleRemoveMember = (memberId: string) => {
    setProject(prev => ({
      ...prev,
      members: (prev?.members || []).filter(m => m && m.id !== memberId)
    }));
    setHasUnsavedChanges(true);
  };

  const handleUpdateMember = (updatedMember: TeamMember) => {
    setProject(prev => ({
      ...prev,
      members: (prev?.members || []).map(m => m && m.id === updatedMember.id ? updatedMember : m)
    }));
    setHasUnsavedChanges(true);
    setEditingMember(null);
  };

  // Funciones de Administrador para Editar y Eliminar Proyectos / Usuarios
  const handleDeleteProject = async (projectId: string, projectTitle: string) => {
    if (!window.confirm(`¿Estás seguro de que deseas eliminar permanentemente el proyecto "${projectTitle || 'Sin Título'}"? Esta acción no se puede deshacer.`)) {
      return;
    }

    // 1. Eliminar de la lista local
    const updated = (allProjects || []).filter(p => p && p.id !== projectId);
    setAllProjects(updated);
    localStorage.setItem('prosur_all_projects_db', JSON.stringify(updated));

    // Si el proyecto actual activo es el que se borra, resetearlo
    if (project?.id === projectId) {
      localStorage.removeItem('prosur_current_project');
      setProject(createEmptyProject(currentUser?.email || 'local-user', initialCategory || 'A', currentUser?.companyId || 'prosur'));
    }

    // 2. Eliminar en Supabase (limpiar integrantes e hitos primero)
    try {
      await supabase.from('team_members').delete().eq('project_id', projectId);
      await supabase.from('project_milestones').delete().eq('project_id', projectId);
      const { error } = await supabase.from('projects').delete().eq('id', projectId);
      if (error) {
        console.error('Error al eliminar en Supabase:', error);
      }
    } catch (e) {
      console.log('Error de red al borrar en Supabase', e);
    }

    // 3. Eliminar en backend de Node
    try {
      await fetch(`/api/projects/${encodeURIComponent(projectId)}`, { method: 'DELETE' });
    } catch (e) {
      console.log('Error al eliminar proyecto en backend:', e);
    }

    alert('Proyecto eliminado exitosamente.');
  };

  const handleUpdateProjectAdmin = async (updatedProj: ProjectData) => {
    const safeProj = sanitizeProject({
      ...updatedProj,
      updatedAt: new Date().toISOString()
    });

    const updatedList = (allProjects || []).filter(Boolean).map(p => p.id === safeProj.id ? safeProj : p);
    setAllProjects(updatedList);
    localStorage.setItem('prosur_all_projects_db', JSON.stringify(updatedList));

    if (project?.id === safeProj.id) {
      setProject(safeProj);
      localStorage.setItem('prosur_current_project', JSON.stringify(safeProj));
    }

    // Sincronizar en backend de Node
    try {
      await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(safeProj)
      });
    } catch (e) {
      console.log('Error sincronizando actualización en backend:', e);
    }

    // Sincronizar en Supabase
    try {
      await supabase.from('projects').upsert({
        id: safeProj.id,
        user_id: safeProj.userId,
        title: safeProj.title,
        company_id: safeProj.companyId,
        category_id: safeProj.categoryId,
        scope: safeProj.scope,
        problem: safeProj.problem,
        solution: safeProj.solution,
        verifiable_metrics: safeProj.verifiableMetrics,
        github_url: safeProj.githubUrl,
        youtube_url: safeProj.youtubeUrl,
        demo_status: safeProj.demoStatus,
        demo_date: safeProj.demoDate,
        compliance_checks: {
          ...safeProj.complianceChecks,
          _dataSources: safeProj.dataSources || '',
          _dataSourceTypes: safeProj.dataSourceTypes || [],
          _demoIsoDate: safeProj.demoIsoDate || '',
          _demoMeetingLink: safeProj.demoMeetingLink || '',
          _demoNotes: safeProj.demoNotes || '',
          _demoReminderSent: Boolean(safeProj.demoReminderSent),
          _juryScores: safeProj.juryScores,
          _juryTotal: safeProj.juryTotal,
          _juryComment: safeProj.juryComment || '',
          _juryEvaluatedBy: safeProj.juryEvaluatedBy || '',
          _juryEvaluatedAt: safeProj.juryEvaluatedAt || ''
        },
        security_checks: safeProj.securityChecks,
        updated_at: safeProj.updatedAt
      });
    } catch (e) {
      console.log('Error sincronizando actualización en Supabase', e);
    }

    setEditingProject(null);
    alert('Proyecto actualizado correctamente.');
  };

  // --- Helpers de Agenda de Demos y Recordatorio 1 Hora Antes ---
  const formatDemoDateDisplay = (isoStr: string): string => {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return isoStr;
    return d.toLocaleString('es-MX', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const parseDemoTimestamp = (p: ProjectData): number | null => {
    if (p.demoIsoDate) {
      const t = new Date(p.demoIsoDate).getTime();
      if (!isNaN(t)) return t;
    }
    if (p.demoDate) {
      const direct = new Date(p.demoDate).getTime();
      if (!isNaN(direct)) return direct;
      // Intentar parsear formatos comunes en español ej: "10 de Diciembre 16:00" o "10/12/2026 11:00 AM"
      const months: { [k: string]: number } = {
        ene: 0, enero: 0, feb: 1, febrero: 1, mar: 2, marzo: 2, abr: 3, abril: 3,
        may: 4, mayo: 4, jun: 5, junio: 5, jul: 6, julio: 6, ago: 7, agosto: 7,
        sep: 8, sept: 8, septiembre: 8, oct: 9, octubre: 9, nov: 10, noviembre: 10,
        dic: 11, diciembre: 11
      };
      const lower = p.demoDate.toLowerCase();
      const matchEs = lower.match(/(\d{1,2})\s*(?:de\s*)?([a-záéíóú]+)(?:\s*(?:de\s*)?(\d{4}))?(?:[^\d]*(\d{1,2}):(\d{2})\s*(am|pm)?)?/i);
      if (matchEs) {
        const day = parseInt(matchEs[1], 10);
        const mKey = matchEs[2].slice(0, 4);
        const mIdx = months[matchEs[2]] ?? months[mKey];
        if (mIdx !== undefined) {
          const year = matchEs[3] ? parseInt(matchEs[3], 10) : (mIdx === 0 ? 2027 : 2026);
          let hour = matchEs[4] ? parseInt(matchEs[4], 10) : 10;
          const min = matchEs[5] ? parseInt(matchEs[5], 10) : 0;
          const ampm = matchEs[6]?.toLowerCase();
          if (ampm === 'pm' && hour < 12) hour += 12;
          if (ampm === 'am' && hour === 12) hour = 0;
          const parsed = new Date(year, mIdx, day, hour, min).getTime();
          if (!isNaN(parsed)) return parsed;
        }
      }
    }
    return null;
  };

  const getDemoCountdownInfo = (p: ProjectData) => {
    const ts = parseDemoTimestamp(p);
    if (!ts) return { ts: null, diffMinutes: null, isWithinOneHour: false, isPast: false, label: 'Sin fecha exacta' };
    const diffMs = ts - nowTick;
    const diffMinutes = Math.round(diffMs / 60000);
    const isWithinOneHour = diffMinutes <= 60 && diffMinutes >= -15;
    const isPast = diffMinutes < -15;

    let label = '';
    if (diffMinutes < -15) {
      const hrsAgo = Math.abs(Math.round(diffMinutes / 60));
      label = hrsAgo >= 24 ? `Hace ${Math.round(hrsAgo / 24)} día(s)` : `Hace ${hrsAgo || 1}h`;
    } else if (diffMinutes <= 0) {
      label = '¡Iniciando ahora!';
    } else if (diffMinutes <= 60) {
      label = `En ${diffMinutes} min`;
    } else if (diffMinutes < 60 * 24) {
      const h = Math.floor(diffMinutes / 60);
      const m = diffMinutes % 60;
      label = m > 0 ? `En ${h}h ${m}m` : `En ${h}h`;
    } else {
      const days = Math.ceil(diffMinutes / (60 * 24));
      label = `En ${days} día(s)`;
    }

    return { ts, diffMinutes, isWithinOneHour, isPast, label };
  };

  const buildDemoReminderMessage = (p: ProjectData) => {
    const companyName = PARTICIPATING_COMPANIES.find(c => c.id === p.companyId)?.name || 'Grupo Prosur';
    const leader = p.members?.[0]?.name || p.userId?.split('@')[0] || 'Equipo';
    const dateText = p.demoDate || (p.demoIsoDate ? formatDemoDateDisplay(p.demoIsoDate) : 'hoy');
    const countdown = getDemoCountdownInfo(p);
    const urgencyText = countdown.diffMinutes !== null && countdown.diffMinutes > 0 && countdown.diffMinutes <= 60
      ? `¡Tu presentación inicia en ${countdown.diffMinutes} minutos!`
      : '¡Falta 1 hora para tu presentación!';

    return `Hola ${leader}, te recordamos que la Demo de Validación del proyecto "${p.title}" (${companyName}) está programada para: ${dateText}. ${urgencyText}\n\nPor favor ten listo:\n• Acceso funcionando a tu plataforma\n• Métrica Antes vs. Después\n${p.demoMeetingLink ? `• Enlace de sesión: ${p.demoMeetingLink}\n` : ''}¡Mucho éxito! — Gerencia de Mejora Continua Grupo Prosur`;
  };

  const getWhatsAppReminderUrl = (p: ProjectData) => {
    const rawPhone = (p.members?.find(m => m.phone && m.phone.trim().length >= 8)?.phone || '').replace(/\D/g, '');
    const text = encodeURIComponent(buildDemoReminderMessage(p));
    if (rawPhone) {
      const normalized = rawPhone.length === 10 ? `52${rawPhone}` : rawPhone;
      return `https://wa.me/${normalized}?text=${text}`;
    }
    return `https://wa.me/?text=${text}`;
  };

  const getEmailReminderUrl = (p: ProjectData) => {
    const emails = Array.from(new Set([
      p.userId,
      ...(p.members || []).map(m => m.email).filter(Boolean)
    ].filter(Boolean)));
    const subject = encodeURIComponent(`Recordatorio 1h antes: Demo de Validación — ${p.title}`);
    const body = encodeURIComponent(buildDemoReminderMessage(p));
    return `mailto:${emails.join(',')}?subject=${subject}&body=${body}`;
  };

  const handleQuickSaveDemo = async (targetProj: ProjectData, updates: Partial<ProjectData>, successMsg?: string) => {
    const safeProj = sanitizeProject({
      ...targetProj,
      ...updates,
      updatedAt: new Date().toISOString()
    });

    setAllProjects(prev => {
      const updated = (prev || []).filter(Boolean).map(p => p.id === safeProj.id ? safeProj : p);
      localStorage.setItem('prosur_all_projects_db', JSON.stringify(updated));
      return updated;
    });

    if (project?.id === safeProj.id) {
      setProject(safeProj);
      localStorage.setItem('prosur_current_project', JSON.stringify(safeProj));
    }

    try {
      await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(safeProj)
      });
    } catch (e) {}

    try {
      await supabase.from('projects').upsert({
        id: safeProj.id,
        user_id: safeProj.userId,
        title: safeProj.title,
        company_id: safeProj.companyId,
        category_id: safeProj.categoryId,
        scope: safeProj.scope,
        problem: safeProj.problem,
        solution: safeProj.solution,
        verifiable_metrics: safeProj.verifiableMetrics,
        github_url: safeProj.githubUrl,
        youtube_url: safeProj.youtubeUrl,
        demo_status: safeProj.demoStatus,
        demo_date: safeProj.demoDate,
        compliance_checks: {
          ...safeProj.complianceChecks,
          _dataSources: safeProj.dataSources || '',
          _dataSourceTypes: safeProj.dataSourceTypes || [],
          _demoIsoDate: safeProj.demoIsoDate || '',
          _demoMeetingLink: safeProj.demoMeetingLink || '',
          _demoNotes: safeProj.demoNotes || '',
          _demoReminderSent: Boolean(safeProj.demoReminderSent),
          _juryScores: safeProj.juryScores,
          _juryTotal: safeProj.juryTotal,
          _juryComment: safeProj.juryComment || '',
          _juryEvaluatedBy: safeProj.juryEvaluatedBy || '',
          _juryEvaluatedAt: safeProj.juryEvaluatedAt || ''
        },
        security_checks: safeProj.securityChecks,
        updated_at: safeProj.updatedAt
      });
    } catch (e) {
      console.log('Error saving demo update to Supabase:', e);
    }

    if (successMsg) alert(successMsg);
  };

  const requestDesktopNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      alert('Tu navegador no soporta notificaciones de escritorio.');
      return;
    }
    const perm = await Notification.requestPermission();
    setNotificationsEnabled(perm === 'granted');
    if (perm === 'granted') {
      new Notification('Alertas de Demo Activadas — Grupo Prosur', {
        body: 'Recibirás una alerta automática 1 hora antes de cada presentación programada.',
        icon: '/logoprosur.png'
      });
    }
  };

  // Sincronizar campos del formulario de demo del participante cuando cambia el proyecto activo
  useEffect(() => {
    setParticipantDemoIso(project.demoIsoDate || '');
    setParticipantDemoLink(project.demoMeetingLink || '');
    setParticipantDemoNotes(project.demoNotes || '');
  }, [project.id, project.demoIsoDate, project.demoMeetingLink, project.demoNotes]);

  // Reloj en vivo cada 30 segundos y disparo de notificaciones de escritorio 1 hora antes
  useEffect(() => {
    const checkReminders = () => {
      const now = Date.now();
      setNowTick(now);

      if (!currentUser) return;
      const listToMonitor = currentUser.role === 'admin'
        ? allProjects
        : [project];

      listToMonitor.forEach(p => {
        if (!p || p.demoStatus !== 'scheduled') return;
        const ts = parseDemoTimestamp(p);
        if (!ts) return;
        const diffMin = Math.round((ts - now) / 60000);
        if (diffMin <= 60 && diffMin >= -5 && !notifiedDemoIds.includes(p.id)) {
          setNotifiedDemoIds(prev => [...prev, p.id]);
          if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
            const companyName = PARTICIPATING_COMPANIES.find(c => c.id === p.companyId)?.name || 'Prosur';
            new Notification(`⏰ Demo en ${Math.max(0, diffMin)} min: ${p.title}`, {
              body: `Empresa: ${companyName} • ${p.demoDate || formatDemoDateDisplay(p.demoIsoDate || '')}`,
              icon: '/logoprosur.png'
            });
          }
        }
      });
    };

    checkReminders();
    const timer = setInterval(checkReminders, 30000);
    return () => clearInterval(timer);
  }, [allProjects, project.id, project.demoStatus, project.demoIsoDate, project.demoDate, currentUser?.role, notifiedDemoIds]);

  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');
  const [newMilestoneDesc, setNewMilestoneDesc] = useState('');
  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestoneTitle) return;
    const newM: Milestone = {
      id: 'm-' + Date.now(),
      title: newMilestoneTitle,
      date: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }),
      description: newMilestoneDesc,
      completed: false
    };
    setProject(prev => ({
      ...prev,
      milestones: [...(prev?.milestones || []), newM]
    }));
    setHasUnsavedChanges(true);
    setNewMilestoneTitle('');
    setNewMilestoneDesc('');
  };

  const persistEvidences = async (nextEvidences: EvidenceItem[]) => {
    const nowIso = new Date().toISOString();
    const updatedProject = sanitizeProject({
      ...project,
      evidences: nextEvidences,
      updatedAt: nowIso
    });
    setProject(updatedProject);
    localStorage.setItem('prosur_current_project', JSON.stringify(updatedProject));
    setAllProjects(prev => {
      const updated = prev.map(p => (p.id === updatedProject.id ? updatedProject : p));
      localStorage.setItem('prosur_all_projects_db', JSON.stringify(updated));
      return updated;
    });
    try {
      await supabase
        .from('projects')
        .update({ evidences: nextEvidences, updated_at: nowIso })
        .eq('id', updatedProject.id);
    } catch (err) {
      console.error('Error syncing evidences to Supabase:', err);
    }
  };

  const handleUploadEvidences = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setEvidenceError(null);
    setIsUploadingEvidence(true);
    try {
      const uploadedItems: EvidenceItem[] = [];
      const uploaderName = (currentUser?.name || currentUser?.email || 'Participante').replace(/\s*\(.*?\)/g, '').trim();
      const baseComment = evidenceCommentInput.trim();

      for (const file of Array.from(files)) {
        if (file.size > 20 * 1024 * 1024) {
          setEvidenceError(`"${file.name}" supera el límite de 20 MB por archivo.`);
          continue;
        }
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const storagePath = `${project.id}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${safeName}`;
        const { error: upErr } = await supabase.storage
          .from('project-evidences')
          .upload(storagePath, file, { contentType: file.type || 'application/octet-stream', upsert: false });

        if (upErr) {
          setEvidenceError(`No se pudo subir "${file.name}": ${upErr.message}`);
          continue;
        }

        const { data: pubData } = supabase.storage.from('project-evidences').getPublicUrl(storagePath);
        const isImg = file.type.startsWith('image/') || /\.(png|jpe?g|webp|gif|svg)$/i.test(file.name);
        uploadedItems.push({
          id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          type: isImg ? 'image' : 'file',
          name: file.name,
          url: pubData.publicUrl,
          storagePath,
          mimeType: file.type || 'application/octet-stream',
          sizeBytes: file.size,
          comment: baseComment,
          uploadedBy: uploaderName,
          uploadedAt: new Date().toISOString()
        });
      }

      if (uploadedItems.length > 0) {
        const nextList = [...uploadedItems, ...(project.evidences || [])];
        await persistEvidences(nextList);
        setEvidenceCommentInput('');
      }
    } finally {
      setIsUploadingEvidence(false);
    }
  };

  const handleDeleteEvidence = async (ev: EvidenceItem) => {
    const nextList = (project.evidences || []).filter(item => item.id !== ev.id);
    await persistEvidences(nextList);
    if (ev.storagePath) {
      try {
        await supabase.storage.from('project-evidences').remove([ev.storagePath]);
      } catch (err) {
        console.error('Error deleting file from storage:', err);
      }
    }
  };

  const handleSaveEvidenceComment = async (evId: string) => {
    const nextList = (project.evidences || []).map(item =>
      item.id === evId ? { ...item, comment: editingEvidenceComment.trim() } : item
    );
    await persistEvidences(nextList);
    setEditingEvidenceId(null);
    setEditingEvidenceComment('');
  };

  const openProjectSheet = (targetProj: ProjectData) => {
    const safeP = sanitizeProject(targetProj);
    setProject(safeP);
    if (currentUser?.role === 'admin') {
      // El administrador conserva su propia sesión al abrir una ficha
      setAdminViewingProject(true);
      return;
    }
    const projectOwner = (allUsers || []).find(
      u => u && u.email && safeP.userId && u.email.toLowerCase().trim() === safeP.userId.toLowerCase().trim()
    );
    setCurrentUser({
      email: safeP.userId || ('participante@' + safeP.companyId + '.com'),
      name: projectOwner?.name || safeP.members?.[0]?.name || safeP.title || 'Participante',
      role: 'participant',
      companyId: safeP.companyId || 'prosur'
    });
  };

  const getYouTubeVideoId = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const getYouTubeEmbedUrl = (url: string) => {
    const id = getYouTubeVideoId(url);
    return id ? `https://www.youtube.com/embed/${id}` : null;
  };

  const getYouTubeThumbnailUrl = (url: string) => {
    const id = getYouTubeVideoId(url);
    return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
  };

  const openJuryEvaluation = (p: ProjectData) => {
    setEvaluatingProject(p);
    setJuryScoresDraft(p.juryScores || { economic: 20, efficiency: 20, functionality: 16, scalability: 16, connectivity: 8 });
    setJuryCommentDraft(p.juryComment || '');
  };

  const getProjectRegisteredTimestamp = (p: ProjectData): number => {
    if (p.createdAt) {
      const t = new Date(p.createdAt).getTime();
      if (!isNaN(t)) return t;
    }
    const idMatch = (p.id || '').match(/^proj-(\d{10,})$/);
    if (idMatch) {
      const t = parseInt(idMatch[1], 10);
      if (!isNaN(t)) return t;
    }
    const u = new Date(p.updatedAt || 0).getTime();
    return isNaN(u) ? 0 : u;
  };

  const filteredProjects = allProjects
    .filter(p => {
      if (!p) return false;
      const matchCompany = adminCompanyFilter === 'all' || p.companyId === adminCompanyFilter;
      const matchCategory = adminCategoryFilter === 'all' || p.categoryId === adminCategoryFilter;
      const q = (adminSearch || '').toLowerCase().trim();
      if (!q) return matchCompany && matchCategory;

      const titleMatch = (p.title || '').toLowerCase().includes(q);
      const scopeMatch = (p.scope || '').toLowerCase().includes(q);
      const dataSourcesMatch = (p.dataSources || '').toLowerCase().includes(q) || (p.dataSourceTypes || []).some(t => t.toLowerCase().includes(q));
      const membersMatch = Array.isArray(p.members) && p.members.some(m => (m?.name || '').toLowerCase().includes(q));
      return matchCompany && matchCategory && (titleMatch || scopeMatch || dataSourcesMatch || membersMatch);
    })
    .sort((a, b) => {
      if (adminSortOrder === 'updated') {
        return new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime();
      }
      const ta = getProjectRegisteredTimestamp(a);
      const tb = getProjectRegisteredTimestamp(b);
      return adminSortOrder === 'oldest' ? ta - tb : tb - ta;
    });

  const filteredUsers = allUsers
    .filter(u => {
      if (!u) return false;
      const matchCompany = adminCompanyFilter === 'all' || u.companyId === adminCompanyFilter;
      const matchCategory = adminCategoryFilter === 'all' || !u.categoryId || u.categoryId === adminCategoryFilter;
      const q = (adminSearch || '').toLowerCase().trim();
      if (!q) return matchCompany && matchCategory;

      const nameMatch = (u.name || '').toLowerCase().includes(q);
      const emailMatch = (u.email || '').toLowerCase().includes(q);
      return matchCompany && matchCategory && (nameMatch || emailMatch);
    })
    .sort((a, b) => {
      const ta = new Date(a.registeredAt || 0).getTime();
      const tb = new Date(b.registeredAt || 0).getTime();
      return adminSortOrder === 'oldest' ? ta - tb : tb - ta;
    });

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827] font-sans antialiased selection:bg-[#CC2027] selection:text-white">
      
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-xs">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onBack}
              title="Volver al inicio"
              className="flex items-center cursor-pointer hover:opacity-80 transition-opacity"
            >
              <img src="/logoprosur.png" alt="Grupo PROSUR" className="h-9 sm:h-10 w-auto object-contain" />
            </button>
            <div className="hidden md:block border-l border-gray-200 pl-4">
              <span className="text-sm font-bold text-[#111827] tracking-tight block leading-tight">
                Portal de Registro y Seguimiento
              </span>
              <span className="text-[11px] text-gray-500 font-medium">
                Reto de Inteligencia Artificial 2026–2027
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {currentUser ? (() => {
              const cleanDisplayName = (currentUser.name || currentUser.email || 'Usuario').replace(/\s*\(.*?\)/g, '').trim();
              const initials = cleanDisplayName.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'U';
              const userCompanyObj = PARTICIPATING_COMPANIES.find(c => c.id === currentUser.companyId);
              const companyLabel = userCompanyObj?.name || 'Grupo Prosur';
              const roleLabel = currentUser.role === 'admin' ? 'Administrador' : currentUser.role === 'guest' ? 'Invitado' : 'Participante';
              return (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => { setProfileMsg(null); setShowProfile(true); }}
                  className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl bg-gray-50/80 hover:bg-gray-100 border border-gray-200/80 transition-colors cursor-pointer text-left"
                  title="Abrir Mi Perfil"
                >
                  {userAvatar ? (
                    <img src={userAvatar} alt={cleanDisplayName} className="w-8 h-8 rounded-full object-cover border border-gray-200 shrink-0" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-red-50 border border-red-200 text-[#CC2027] text-xs font-bold flex items-center justify-center shrink-0">
                      {initials}
                    </div>
                  )}
                  <div className="hidden sm:block leading-tight">
                    <div className="text-xs font-bold text-gray-900 max-w-[160px] truncate">
                      {cleanDisplayName}
                    </div>
                    <div className="text-[11px] font-medium text-gray-500 max-w-[180px] truncate">
                      {companyLabel} · {roleLabel}
                    </div>
                  </div>
                </button>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-[#CC2027] border border-red-200 text-xs font-semibold transition-colors cursor-pointer"
                  title="Cerrar sesión"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Salir</span>
                </button>
              </div>
              );
            })() : null}
          </div>
        </div>
      </header>

      {/* Modal Mi Perfil (Foto + Nombre + Empresa + Rol) */}
      {currentUser && showProfile && (() => {
        const cleanDisplayName = (currentUser.name || currentUser.email || 'Usuario').replace(/\s*\(.*?\)/g, '').trim();
        const initials = cleanDisplayName.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'U';
        const userCompanyObj = PARTICIPATING_COMPANIES.find(c => c.id === currentUser.companyId);
        const companyLabel = userCompanyObj?.name || 'Grupo Prosur';
        const roleLabel = currentUser.role === 'admin' ? 'Administrador' : currentUser.role === 'guest' ? 'Invitado' : 'Participante';

        return (
          <div className="fixed inset-0 z-[70] bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setShowProfile(false)}>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl max-w-md w-full overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-gray-900 tracking-tight">Mi Perfil</h3>
                  <p className="text-xs text-gray-500">Personaliza tu foto y consulta los datos de tu cuenta.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowProfile(false)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                {/* Foto de perfil + datos */}
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    {userAvatar ? (
                      <img src={userAvatar} alt={cleanDisplayName} className="w-16 h-16 rounded-2xl object-cover border border-gray-200 shadow-xs" />
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-200 text-[#CC2027] text-lg font-bold flex items-center justify-center">
                        {initials}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-gray-900 truncate">{cleanDisplayName}</div>
                    <div className="text-xs text-gray-500 truncate">{currentUser.email}</div>
                    <div className="mt-1.5 flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 text-[11px] font-semibold">
                        <Building2 className="w-3 h-3 text-gray-500" />
                        {companyLabel}
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-50 text-[#CC2027] text-[11px] font-semibold">
                        {roleLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Controles de Foto */}
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-semibold transition-colors cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{userAvatar ? 'Cambiar foto' : 'Subir foto'}</span>
                    <input type="file" accept="image/*" onChange={handleAvatarFile} className="hidden" />
                  </label>
                  {userAvatar && (
                    <button
                      type="button"
                      onClick={() => { persistAvatar(''); setProfileMsg({ type: 'success', text: 'Foto eliminada.' }); }}
                      className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Quitar
                    </button>
                  )}
                </div>

                {profileMsg && (
                  <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                    profileMsg.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}>
                    {profileMsg.type === 'success'
                      ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      : <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />}
                    <span>{profileMsg.text}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Lightbox global de vista previa de imagen (Evidencias y Jurado/Invitados) */}
      {previewEvidence && (
        <div
          className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewEvidence(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-sm font-bold text-gray-900 truncate">{previewEvidence.name}</div>
                {previewEvidence.comment && (
                  <div className="text-xs text-gray-500 truncate">{previewEvidence.comment}</div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setPreviewEvidence(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-800 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-gray-950 flex items-center justify-center max-h-[75vh] overflow-auto">
              <img src={previewEvidence.url} alt={previewEvidence.name} className="max-h-[75vh] w-auto object-contain" />
            </div>
          </div>
        </div>
      )}

      {/* Subheader Institucional / Cronograma Oficial Prosur (solo en acceso y participantes) */}
      {(!currentUser || currentUser.role === 'participant') && (
      <div className="bg-white border-b border-gray-200/90 shadow-2xs">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#CC2027] border border-red-200/80 text-[10px] font-black uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CC2027] animate-pulse"></span>
              Convocatoria Oficial
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Apertura:</span>
              <span className="font-bold text-gray-900">Lunes 7 de Septiembre</span>
            </div>
            <div className="h-3.5 w-[1px] bg-gray-200 hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#CC2027]" />
              <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Gran Concurso & Pitch:</span>
              <span className="font-black text-[#CC2027]">Viernes 15 de Enero</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="/Base_IA_Grupo_Prosur.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-red-50 text-gray-800 hover:text-[#CC2027] border border-gray-200 hover:border-red-200 text-xs font-bold uppercase tracking-wider shadow-2xs transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#CC2027]" />
              <span>Bases Oficiales (PDF)</span>
            </a>
          </div>
        </div>
      </div>
      )}

      {!currentUser ? (
        <div
          className="relative w-full min-h-[calc(100vh-140px)] flex flex-col items-center justify-between px-4 py-10 sm:py-14 bg-cover bg-center"
          style={{ backgroundImage: "url('/login-bg.jpg')" }}
        >
          {/* Overlay esmerilado suave para dejar ver el fondo corporativo */}
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] pointer-events-none" />

          <div className="hidden sm:block" />

          {/* Tarjeta Split 2 Columnas combinada sobre el fondo futurista */}
          <div className="relative z-10 w-full max-w-5xl rounded-3xl shadow-2xl border border-white/80 overflow-hidden bg-white/95 backdrop-blur-md">
            <div className="grid grid-cols-1 md:grid-cols-12">

              {/* Columna Izquierda: Panel Oscuro Prosur + Ecosistema de Empresas */}
              <div className="md:col-span-5 bg-gradient-to-br from-[#0F172A]/95 via-[#131C31]/95 to-[#260D14]/95 p-7 sm:p-9 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#CC2027]/25 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-20 w-56 h-56 rounded-full bg-[#CC2027]/15 blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="inline-flex items-center px-3.5 py-2 rounded-xl bg-white shadow-sm mb-6">
                    <img src="/logoprosur.png" alt="Grupo Prosur" className="h-6 w-auto object-contain" />
                  </div>

                  <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight leading-tight mb-2.5 text-white">
                    Portal de Proyectos{' '}
                    <span className="bg-gradient-to-r from-white via-red-100 to-red-300 bg-clip-text text-transparent">
                      Grupo Prosur
                    </span>
                  </h2>
                  <p className="text-xs text-gray-300/90 leading-relaxed mb-6">
                    Registra tu solución de IA, documenta tus avances con métricas reales y agenda tu demo de validación.
                  </p>

                  {/* Ecosistema de Empresas Participantes */}
                  {(() => {
                    const coreCompanies = PARTICIPATING_COMPANIES.filter(c => !['otros', 'multiempresa'].includes(c.id));
                    return (
                      <div className="space-y-2.5 pt-5 border-t border-white/10">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Ecosistema de Empresas Participantes
                          </span>
                          <span className="text-[10px] font-medium text-gray-400">
                            {coreCompanies.length} filiales
                          </span>
                        </div>

                        <div className="grid grid-cols-5 gap-1.5">
                          {coreCompanies.map(c => {
                            const isSelected = authMode === 'register' && authCompany === c.id;
                            return (
                              <button
                                key={c.id}
                                type="button"
                                onClick={() => {
                                  if (authMode === 'register') setAuthCompany(c.id);
                                }}
                                title={`${c.name} — ${c.subtitle}`}
                                className={`bg-white/95 hover:bg-white p-1.5 rounded-xl flex items-center justify-center h-10 transition-all duration-200 ${
                                  authMode === 'register' ? 'cursor-pointer' : 'cursor-default'
                                } ${
                                  isSelected
                                    ? 'ring-2 ring-[#CC2027] ring-offset-1 ring-offset-[#131C31] scale-[1.04] shadow-md'
                                    : 'opacity-90 hover:opacity-100 hover:scale-[1.03]'
                                }`}
                              >
                                <img src={c.logo} alt={c.name} className="max-h-6 max-w-full object-contain" />
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (authMode === 'register') setAuthCompany('multiempresa');
                          }}
                          className={`w-full text-left bg-white/[0.07] hover:bg-white/[0.12] backdrop-blur-sm p-2.5 rounded-xl border transition-all duration-200 flex items-center gap-2.5 ${
                            authMode === 'register' ? 'cursor-pointer' : 'cursor-default'
                          } ${
                            authMode === 'register' && authCompany === 'multiempresa'
                              ? 'border-[#CC2027]/70 bg-white/[0.14]'
                              : 'border-white/10'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0">
                            <img src="/logoprosur.png" alt="Multi Empresa" className="h-4 object-contain" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-white leading-tight">Multi Empresa</div>
                            <div className="text-[10px] text-gray-300/80">Equipos transversales del Grupo</div>
                          </div>
                        </button>
                      </div>
                    );
                  })()}
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-[11px] text-gray-300/80 font-medium relative z-10">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Gerencia de Mejora Continua · Grupo Prosur</span>
                </div>
              </div>

              {/* Columna Derecha: Panel Blanco con Switcher y Formularios */}
              <div className="md:col-span-7 p-7 sm:p-10 lg:p-11 flex flex-col justify-center bg-white">
                {/* Switcher animado de pestañas */}
                {authMode !== 'recover' && (
                  <div className="relative grid grid-cols-2 p-1 bg-gray-100/90 rounded-xl border border-gray-200/80 mb-6 w-full max-w-[300px]">
                    <div
                      className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg bg-white shadow-sm border border-gray-200/60 transition-transform duration-300 ease-out pointer-events-none ${
                        authMode === 'register' ? 'translate-x-full' : 'translate-x-0'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => { setAuthMode('login'); setRecoverStatusMsg(null); }}
                      className={`relative z-10 px-4 py-2 rounded-lg text-xs font-bold transition-colors duration-200 cursor-pointer ${
                        authMode === 'login' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      Iniciar Sesión
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode('register'); setRecoverStatusMsg(null); }}
                      className={`relative z-10 px-4 py-2 rounded-lg text-xs font-bold transition-colors duration-200 cursor-pointer ${
                        authMode === 'register' ? 'text-[#CC2027]' : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      Inscribir Proyecto
                    </button>
                  </div>
                )}

                {/* Encabezado contextual */}
                <div className="mb-6">
                  {authMode === 'recover' && (
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        recoverStep === 'request'
                          ? 'bg-red-50 text-[#CC2027] border border-red-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        1. Correo
                      </span>
                      <div className="h-[1px] w-4 bg-gray-200" />
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        recoverStep === 'verify'
                          ? 'bg-red-50 text-[#CC2027] border border-red-200'
                          : 'bg-gray-100 text-gray-400 border border-gray-200'
                      }`}>
                        2. Código y clave
                      </span>
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
                    {authMode === 'login'
                      ? 'Iniciar Sesión'
                      : authMode === 'register'
                        ? 'Inscribir Proyecto'
                        : 'Recuperar Contraseña'}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {authMode === 'login'
                      ? 'Accede al Portal de Proyectos con tu correo institucional.'
                      : authMode === 'register'
                        ? 'Crea la cuenta de tu equipo y registra tu iniciativa de IA.'
                        : 'Te enviaremos un código de verificación a tu correo registrado.'}
                  </p>
                </div>

                {recoverStatusMsg && (
                  <div className={`mb-5 p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    recoverStatusMsg.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}>
                    {recoverStatusMsg.type === 'success'
                      ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      : <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    }
                    <span>{recoverStatusMsg.text}</span>
                  </div>
                )}

                {authMode === 'recover' ? (
                  recoverStep === 'request' ? (
                    <form onSubmit={handleRequestPasswordReset} className="space-y-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                          Correo registrado *
                        </label>
                        <div className="relative group">
                          <Mail className="w-4 h-4 text-gray-400 group-focus-within:text-[#CC2027] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            required
                            value={authEmail}
                            onChange={(e) => setAuthEmail(e.target.value)}
                            placeholder="tu.correo@empresa.com.mx"
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50/80 hover:bg-gray-50 focus:bg-white border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027] focus:ring-4 focus:ring-[#CC2027]/10 transition-all"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isRecovering}
                        className="w-full py-3.5 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-red-600/15 hover:shadow-lg transition-all cursor-pointer active:scale-[0.99]"
                      >
                        {isRecovering ? 'Enviando código...' : 'Enviar código de recuperación'}
                      </button>

                      <button
                        type="button"
                        onClick={() => { setAuthMode('login'); setRecoverStatusMsg(null); }}
                        className="w-full py-2 text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
                      >
                        ← Volver a Iniciar Sesión
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleConfirmPasswordReset} className="space-y-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                          Código de verificación (6 dígitos) *
                        </label>
                        <input
                          type="text"
                          required
                          value={recoverCodeInput}
                          onChange={(e) => setRecoverCodeInput(e.target.value)}
                          placeholder="482910"
                          className="w-full px-4 py-3 rounded-xl bg-gray-50/80 focus:bg-white border border-gray-200 text-sm tabular-nums font-semibold tracking-[0.3em] text-center focus:outline-none focus:border-[#CC2027] focus:ring-4 focus:ring-[#CC2027]/10 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                          Nueva contraseña *
                        </label>
                        <div className="relative group">
                          <Lock className="w-4 h-4 text-gray-400 group-focus-within:text-[#CC2027] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type={showAuthPassword ? 'text' : 'password'}
                            required
                            value={recoverNewPassword}
                            onChange={(e) => setRecoverNewPassword(e.target.value)}
                            placeholder="Mínimo 6 caracteres"
                            className="w-full pl-10 pr-10 py-3 rounded-xl bg-gray-50/80 focus:bg-white border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027] focus:ring-4 focus:ring-[#CC2027]/10 transition-all"
                          />
                          <button
                            type="button"
                            onClick={() => setShowAuthPassword(!showAuthPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                          >
                            {showAuthPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isRecovering}
                        className="w-full py-3.5 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-red-600/15 hover:shadow-lg transition-all cursor-pointer active:scale-[0.99]"
                      >
                        {isRecovering ? 'Actualizando...' : 'Guardar nueva contraseña'}
                      </button>

                      <button
                        type="button"
                        onClick={() => { setRecoverStep('request'); setRecoverStatusMsg(null); }}
                        className="w-full py-2 text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
                      >
                        Reenviar código o cambiar correo
                      </button>
                    </form>
                  )
                ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  {authMode === 'register' && (
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Nombre del Colaborador o Equipo *
                      </label>
                      <div className="relative group">
                        <User className="w-4 h-4 text-gray-400 group-focus-within:text-[#CC2027] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={authName}
                          onChange={(e) => setAuthName(e.target.value)}
                          placeholder="Ej: Juan Pérez / Equipo Innovación"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50/80 hover:bg-gray-50 focus:bg-white border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027] focus:ring-4 focus:ring-[#CC2027]/10 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Correo Institucional *
                    </label>
                    <div className="relative group">
                      <Mail className="w-4 h-4 text-gray-400 group-focus-within:text-[#CC2027] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        placeholder="tu.correo@empresa.com.mx"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50/80 hover:bg-gray-50 focus:bg-white border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027] focus:ring-4 focus:ring-[#CC2027]/10 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700">
                        Contraseña *
                      </label>
                      {authMode === 'login' && (
                        <button
                          type="button"
                          onClick={() => {
                            setAuthMode('recover');
                            setRecoverStep('request');
                            setRecoverStatusMsg(null);
                          }}
                          className="text-[11px] font-semibold text-[#CC2027] hover:text-[#a0161c] hover:underline cursor-pointer transition-colors"
                        >
                          ¿Olvidaste tu contraseña?
                        </button>
                      )}
                    </div>
                    <div className="relative group">
                      <Lock className="w-4 h-4 text-gray-400 group-focus-within:text-[#CC2027] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showAuthPassword ? 'text' : 'password'}
                        required
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        minLength={authMode === 'register' ? 6 : undefined}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-10 py-3 rounded-xl bg-gray-50/80 hover:bg-gray-50 focus:bg-white border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027] focus:ring-4 focus:ring-[#CC2027]/10 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowAuthPassword(!showAuthPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                        title={showAuthPassword ? 'Ocultar' : 'Mostrar'}
                      >
                        {showAuthPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {authMode === 'register' && (
                    <>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                          Empresa donde implementarás la mejora *
                        </label>
                        <div className="relative group">
                          <Building2 className="w-4 h-4 text-gray-400 group-focus-within:text-[#CC2027] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            value={authCompany}
                            onChange={(e) => {
                              setAuthCompany(e.target.value);
                              setSpotlightCompanyId(e.target.value);
                            }}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50/80 hover:bg-gray-50 focus:bg-white border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#CC2027] focus:ring-4 focus:ring-[#CC2027]/10 transition-all"
                          >
                            {PARTICIPATING_COMPANIES.map(c => (
                              <option key={c.id} value={c.id}>{c.name} - {c.subtitle}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {authCompany === 'multiempresa' && (
                        <div className="p-4 rounded-2xl bg-gray-50/90 border border-gray-200/90 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-900">
                              Empresas Participantes
                            </span>
                            <span className="text-[10px] font-semibold text-gray-600 bg-white px-2.5 py-0.5 rounded-full border border-gray-200">
                              {authTargetCompanies.length} elegidas
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                            {PARTICIPATING_COMPANIES.filter(c => !['otros', 'multiempresa'].includes(c.id)).map(c => {
                              const checked = authTargetCompanies.includes(c.id);
                              return (
                                <label
                                  key={c.id}
                                  className={`flex items-center gap-2 p-2 rounded-xl border text-xs cursor-pointer transition-all ${
                                    checked
                                      ? 'bg-white border-[#CC2027] text-gray-900 font-bold shadow-2xs'
                                      : 'bg-white/80 hover:bg-white border-gray-200 text-gray-600'
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setAuthTargetCompanies([...authTargetCompanies, c.id]);
                                      } else {
                                        setAuthTargetCompanies(authTargetCompanies.filter(id => id !== c.id));
                                      }
                                    }}
                                    className="w-3.5 h-3.5 rounded text-[#CC2027] focus:ring-[#CC2027] border-gray-300 cursor-pointer"
                                  />
                                  <span className="truncate">{c.name}</span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                          Categoría Oficial de Registro *
                        </label>
                        <div className="relative group">
                          <Layers className="w-4 h-4 text-gray-400 group-focus-within:text-[#CC2027] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            value={authCategory}
                            onChange={(e) => setAuthCategory(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50/80 hover:bg-gray-50 focus:bg-white border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#CC2027] focus:ring-4 focus:ring-[#CC2027]/10 transition-all"
                          >
                            {CATEGORIES.map(cat => (
                              <option key={cat.id} value={cat.id}>Categoría {cat.id}: {cat.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    disabled={authBusy}
                    className="group w-full py-3.5 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-red-600/20 hover:shadow-lg hover:shadow-red-600/25 transition-all cursor-pointer mt-2 active:scale-[0.99] inline-flex items-center justify-center gap-2"
                  >
                    <span>{authBusy ? 'Validando...' : authMode === 'login' ? 'Entrar al Portal' : 'Registrar Proyecto'}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </form>
                )}
              </div>
            </div>
          </div>

          {/* Barra inferior minimalista */}
          <div className="relative z-10 mt-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-white shadow-sm text-xs font-medium text-gray-600">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Portal Seguro · Grupo Prosur &amp; Filiales</span>
          </div>
        </div>
      ) : currentUser.role === 'admin' && !adminViewingProject ? (
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-5 space-y-4">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-gray-200">
            <div>
              <h1 className="text-xl font-black uppercase tracking-tight text-gray-900">
                Supervisión General
              </h1>
              <p className="text-[11px] text-gray-500">
                Seguimiento de proyectos y colaboradores por empresa filial.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="px-3 py-1 bg-white rounded-lg border border-gray-200 text-right">
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Proyectos</span>
                <span className="text-base font-black text-gray-900 leading-none">{allProjects.length}</span>
              </div>
              <button
                onClick={() => setAdminActiveTab('demos')}
                className="px-3 py-1 bg-white hover:bg-blue-50/50 rounded-lg border border-blue-200 text-right transition-colors cursor-pointer"
                title="Ver Agenda de Demos Agendadas"
              >
                <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wider block">Demos Agendadas</span>
                <span className="text-base font-black text-blue-700 leading-none">
                  {allProjects.filter(p => p.demoStatus === 'scheduled').length}
                </span>
              </button>
              <button
                onClick={() => setAdminActiveTab('jury')}
                className="px-3 py-1 bg-white hover:bg-emerald-50/50 rounded-lg border border-emerald-200 text-right transition-colors cursor-pointer"
                title="Abrir Módulo de Jurado (Solo Demos Aprobadas)"
              >
                <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-wider block">Demos Aprobadas</span>
                <span className="text-base font-black text-emerald-600 leading-none">
                  {allProjects.filter(p => p.demoStatus === 'approved').length}
                </span>
              </button>
            </div>
          </div>

          {/* Alerta Compacta de Recordatorio 1 Hora Antes (Admin) */}
          {(() => {
            const urgentDemos = allProjects.filter(p => {
              if (p.demoStatus !== 'scheduled' || !getDemoCountdownInfo(p).isWithinOneHour) return false;
              const alertKey = `${p.id}_${p.demoIsoDate || p.demoDate || ''}`;
              return !dismissedDemoAlerts.includes(alertKey);
            });
            if (urgentDemos.length === 0) return null;
            return (
              <div className="bg-white border border-gray-200 border-l-4 border-l-[#CC2027] rounded-xl px-4 py-2 shadow-2xs divide-y divide-gray-100">
                {urgentDemos.map(ud => {
                  const cName = PARTICIPATING_COMPANIES.find(c => c.id === ud.companyId)?.name || 'Prosur';
                  const info = getDemoCountdownInfo(ud);
                  const alertKey = `${ud.id}_${ud.demoIsoDate || ud.demoDate || ''}`;
                  return (
                    <div key={ud.id} className="py-1.5 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <BellRing className="w-3.5 h-3.5 text-[#CC2027] shrink-0" />
                        <span className="px-2 py-0.5 rounded-md bg-red-50 text-[#CC2027] border border-red-200 text-[10px] font-bold uppercase shrink-0">
                          {info.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => openProjectSheet(ud)}
                          className="font-bold text-gray-900 hover:text-[#CC2027] truncate text-left transition-colors cursor-pointer"
                          title="Abrir ficha del proyecto"
                        >
                          {ud.title}
                        </button>
                        <span className="text-[11px] text-gray-400 shrink-0">{cName}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openProjectSheet(ud)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gray-900 hover:bg-black text-white text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Ver ficha</span>
                        </button>
                        <a
                          href={getWhatsAppReminderUrl(ud)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => handleQuickSaveDemo(ud, { demoReminderSent: true })}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[11px] font-semibold transition-colors"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={getEmailReminderUrl(ud)}
                          onClick={() => handleQuickSaveDemo(ud, { demoReminderSent: true })}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 text-[11px] font-semibold transition-colors"
                        >
                          <Mail className="w-3 h-3" />
                          <span>Correo</span>
                        </a>
                        {adminActiveTab !== 'demos' && (
                          <button
                            onClick={() => setAdminActiveTab('demos')}
                            className="px-2.5 py-1 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-[11px] font-semibold transition-colors cursor-pointer"
                          >
                            Agenda
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            const updated = [...dismissedDemoAlerts, alertKey];
                            setDismissedDemoAlerts(updated);
                            localStorage.setItem('prosur_dismissed_demo_alerts', JSON.stringify(updated));
                          }}
                          className="p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                          title="Descartar aviso"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}

          {/* Navegación y Búsqueda en una sola fila compacta */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="inline-flex flex-wrap p-1 bg-gray-100 rounded-xl border border-gray-200/80 gap-1">
              <button
                onClick={() => setAdminActiveTab('projects')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  adminActiveTab === 'projects'
                    ? 'bg-white text-gray-900 shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-gray-500" />
                <span>Proyectos</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                  adminActiveTab === 'projects' ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {allProjects.length}
                </span>
              </button>

              <button
                onClick={() => setAdminActiveTab('demos')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  adminActiveTab === 'demos'
                    ? 'bg-white text-[#CC2027] shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <CalendarClock className={`w-3.5 h-3.5 ${adminActiveTab === 'demos' ? 'text-[#CC2027]' : 'text-gray-500'}`} />
                <span>Agenda de Demos</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                  adminActiveTab === 'demos' ? 'bg-[#CC2027] text-white' : 'bg-blue-100 text-blue-700'
                }`}>
                  {allProjects.filter(p => p.demoStatus === 'scheduled').length}
                </span>
              </button>

              <button
                onClick={() => setAdminActiveTab('jury')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  adminActiveTab === 'jury'
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Award className={`w-3.5 h-3.5 ${adminActiveTab === 'jury' ? 'text-emerald-600' : 'text-gray-500'}`} />
                <span>Jurado</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                  adminActiveTab === 'jury' ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {allProjects.filter(p => p.demoStatus === 'approved').length}
                </span>
              </button>

              <button
                onClick={() => setAdminActiveTab('users')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  adminActiveTab === 'users'
                    ? 'bg-white text-gray-900 shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Users className="w-3.5 h-3.5 text-gray-500" />
                <span>Usuarios</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                  adminActiveTab === 'users' ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {allUsers.length}
                </span>
              </button>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                placeholder={adminActiveTab === 'projects' ? "Buscar proyecto..." : "Buscar usuario..."}
                className="w-full pl-9 pr-7 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 placeholder-gray-400 focus:outline-hidden focus:ring-1 focus:ring-gray-400"
              />
              {adminSearch && (
                <button 
                  onClick={() => setAdminSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Barra de Filtros Limpia y Compacta */}
          <div className="bg-white px-4 py-2.5 rounded-xl border border-gray-200/90 shadow-2xs space-y-2">
            {/* Fila 1: Empresas */}
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => setAdminCompanyFilter('all')}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    adminCompanyFilter === 'all'
                      ? 'bg-[#CC2027] text-white shadow-2xs'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  Todas ({adminActiveTab === 'users' ? allUsers.length : adminActiveTab === 'jury' ? allProjects.filter(p => p.demoStatus === 'approved').length : allProjects.length})
                </button>

                {PARTICIPATING_COMPANIES.filter(c => {
                  const list = adminActiveTab === 'users'
                    ? allUsers
                    : adminActiveTab === 'jury'
                      ? allProjects.filter(p => p.demoStatus === 'approved')
                      : allProjects;
                  return list.some(item => item.companyId === c.id);
                }).map(c => {
                  const list = adminActiveTab === 'users'
                    ? allUsers
                    : adminActiveTab === 'jury'
                      ? allProjects.filter(p => p.demoStatus === 'approved')
                      : allProjects;
                  const count = list.filter(item => item.companyId === c.id).length;
                  const isSelected = adminCompanyFilter === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setAdminCompanyFilter(c.id)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#CC2027] text-white shadow-2xs'
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
                      }`}
                    >
                      <img src={c.logo} alt={c.name} className="h-3 max-w-[28px] object-contain" />
                      <span>{c.name}</span>
                      <span className={`text-[10px] font-mono ${isSelected ? 'text-white/90' : 'text-gray-400'}`}>({count})</span>
                    </button>
                  );
                })}
              </div>

              <span className="text-[11px] font-medium text-gray-500 shrink-0">
                <strong className="text-gray-900">{adminActiveTab === 'users' ? filteredUsers.length : adminActiveTab === 'jury' ? filteredProjects.filter(p => p.demoStatus === 'approved').length : filteredProjects.length}</strong> {adminActiveTab === 'users' ? 'usuarios' : 'proyectos'}
              </span>
            </div>

            {/* Fila 2: Categorías + Orden */}
            <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-1">
                  Categoría:
                </span>
                <button
                  onClick={() => setAdminCategoryFilter('all')}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                    adminCategoryFilter === 'all'
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                  }`}
                >
                  Todas
                </button>
                {CATEGORIES.map(cat => {
                  const isSelected = adminCategoryFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setAdminCategoryFilter(cat.id)}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gray-900 text-white font-semibold'
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200'
                      }`}
                      title={cat.name}
                    >
                      {cat.id} · {cat.name.split(',')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                {(adminCompanyFilter !== 'all' || adminCategoryFilter !== 'all' || adminSearch) && (
                  <button
                    onClick={() => {
                      setAdminCompanyFilter('all');
                      setAdminCategoryFilter('all');
                      setAdminSearch('');
                    }}
                    className="flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                    <span>Limpiar</span>
                  </button>
                )}
                <select
                  value={adminSortOrder}
                  onChange={(e) => setAdminSortOrder(e.target.value as any)}
                  className="bg-gray-50 border border-gray-200 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-gray-700 focus:outline-hidden cursor-pointer"
                  title="Ordenar"
                >
                  <option value="oldest">1° en registrarse → Último</option>
                  <option value="newest">Más recientes primero</option>
                  <option value="updated">Última actualización</option>
                </select>
              </div>
            </div>
          </div>

          {/* VISTA 2: MÓDULO DE JURADO (SOLO DEMOS APROBADAS Y VIDEOS) */}
          {adminActiveTab === 'jury' ? (() => {
            const approvedProjects = filteredProjects.filter(p => p.demoStatus === 'approved');
            const evaluatedCount = approvedProjects.filter(p => typeof p.juryTotal === 'number').length;

            return (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-600 shrink-0" />
                    <h2 className="text-xs font-black text-gray-800 uppercase tracking-wider">
                      Evaluación de Finalistas ({approvedProjects.length})
                    </h2>
                    <span className="text-[11px] text-gray-400 hidden sm:inline">· Haz clic en un proyecto para ver video y calificar</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                      {evaluatedCount} / {approvedProjects.length} Evaluados
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setAdminActiveTab('users');
                        setShowNewGuestForm(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-900 hover:bg-black text-white text-[11px] font-bold transition-colors cursor-pointer"
                      title="Crear usuario y contraseña para un invitado"
                    >
                      <UserPlus className="w-3 h-3" />
                      <span>Crear Invitado</span>
                    </button>
                  </div>
                </div>

                {approvedProjects.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-2">
                    <Award className="w-10 h-10 text-gray-300 mx-auto" />
                    <h3 className="text-sm font-bold text-gray-700">No hay proyectos aprobados con los filtros actuales</h3>
                    <p className="text-xs text-gray-500">Aprueba demos desde "Agenda de Demos" para que aparezcan aquí para el jurado.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {approvedProjects.map(p => {
                      const companyObj = PARTICIPATING_COMPANIES.find(c => c.id === p.companyId) || PARTICIPATING_COMPANIES[0];
                      const thumbUrl = getYouTubeThumbnailUrl(p.youtubeUrl || '');
                      const leader = p.members?.[0];
                      const leaderName = leader?.name || p.userId?.split('@')[0] || 'Equipo';
                      const initials = leaderName
                        .split(/\s+/)
                        .filter(Boolean)
                        .slice(0, 2)
                        .map(w => w[0]?.toUpperCase() || '')
                        .join('') || 'EQ';
                      const catName = CATEGORIES.find(c => c.id === p.categoryId)?.name.split(',')[0] || `Cat. ${p.categoryId}`;
                      const hasScore = typeof p.juryTotal === 'number';

                      return (
                        <div
                          key={p.id}
                          onClick={() => openJuryEvaluation(p)}
                          className="bg-white rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between cursor-pointer group"
                        >
                          {/* Miniatura de Video estilo galería moderna */}
                          <div className="aspect-video bg-gradient-to-br from-slate-800 via-gray-900 to-black relative overflow-hidden">
                            {thumbUrl ? (
                              <img
                                src={thumbUrl}
                                alt={p.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center opacity-30">
                                <Video className="w-16 h-16 text-gray-400" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/30" />

                            {/* Badge superior izquierdo: Empresa */}
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-xs text-white text-[10px] font-bold">
                              {companyObj.name}
                            </span>

                            {/* Badge superior derecho: Evaluado o Sin video */}
                            <span className={`absolute top-3 right-3 px-2 py-1 rounded-md backdrop-blur-xs text-[10px] font-bold ${
                              hasScore ? 'bg-amber-400 text-gray-950' : 'bg-black/60 text-white'
                            }`}>
                              {hasScore ? `★ ${p.juryTotal}/100` : (p.youtubeUrl ? 'Listo para evaluar' : 'Sin video')}
                            </span>

                            {/* Botón Play central rojo */}
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-12 h-12 rounded-full bg-[#CC2027] group-hover:bg-[#b01b21] group-hover:scale-110 transition-all shadow-lg flex items-center justify-center">
                                <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                              </div>
                            </div>

                            {/* Pie de miniatura */}
                            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-semibold text-white/95">
                              <span className="px-2 py-0.5 rounded bg-black/55 backdrop-blur-xs">
                                {p.members?.length || 1} {(p.members?.length || 1) === 1 ? 'integrante' : 'integrantes'}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-black/55 backdrop-blur-xs font-mono">
                                {p.youtubeUrl ? 'Demo Video' : 'Sin enlace'}
                              </span>
                            </div>
                          </div>

                          {/* Cuerpo de la tarjeta */}
                          <div className="p-5 space-y-3 flex-1">
                            <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                              {companyObj.name}
                            </span>

                            <h3 className="text-base font-black text-gray-900 group-hover:text-[#CC2027] transition-colors leading-snug line-clamp-2">
                              {p.title}
                            </h3>

                            <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                              {p.scope || p.verifiableMetrics || 'Proyecto aprobado para la gran final del 15 de enero.'}
                            </p>

                            <div className="flex flex-wrap gap-1.5 pt-1">
                              <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-medium">
                                #{companyObj.name.replace(/\s+/g, '')}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-medium">
                                #RetoIAProsur
                              </span>
                              <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-medium">
                                #{catName.replace(/\s+/g, '')}
                              </span>
                            </div>
                          </div>

                          {/* Footer de tarjeta: Avatar de equipo y Calificación */}
                          <div className="px-5 py-3.5 border-t border-gray-100 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-7 h-7 rounded-full bg-teal-600 text-white text-[10px] font-black flex items-center justify-center shrink-0">
                                {initials}
                              </div>
                              <span className="text-xs font-medium text-gray-600 truncate">
                                Equipo: <strong className="text-gray-900">{leaderName}</strong>
                              </span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <span className={`text-xs font-black flex items-center gap-1 ${
                                hasScore ? 'text-amber-500' : 'text-gray-400'
                              }`}>
                                ★ {hasScore ? p.juryTotal : '—'}
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-gray-900 group-hover:bg-[#CC2027] text-white text-[11px] font-bold transition-colors">
                                {hasScore ? 'Editar nota' : 'Evaluar'}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })() : adminActiveTab === 'demos' ? (() => {
            const scheduledDemos = filteredProjects
              .filter(p => p.demoStatus === 'scheduled')
              .sort((a, b) => {
                const ta = parseDemoTimestamp(a) ?? Number.MAX_SAFE_INTEGER;
                const tb = parseDemoTimestamp(b) ?? Number.MAX_SAFE_INTEGER;
                return ta - tb;
              });
            const pendingDemos = filteredProjects.filter(p => !p.demoStatus || p.demoStatus === 'pending');
            const reviewedDemos = filteredProjects.filter(p => p.demoStatus === 'approved' || p.demoStatus === 'adjustments');

            return (
              <div className="space-y-6">
                {/* Sección 1: Demos Agendadas (Cronológico) */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-black uppercase tracking-widest text-gray-700 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                      <span>Presentaciones Agendadas Pendientes ({scheduledDemos.length})</span>
                    </h3>
                    <button
                      onClick={requestDesktopNotifications}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                        notificationsEnabled
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800'
                      }`}
                    >
                      {notificationsEnabled ? <BellRing className="w-3.5 h-3.5 text-emerald-600" /> : <Bell className="w-3.5 h-3.5 text-amber-600" />}
                      <span>{notificationsEnabled ? 'Alertas 1h Antes Activas' : 'Activar Alertas 1h Antes'}</span>
                    </button>
                  </div>

                  {scheduledDemos.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center space-y-2">
                      <CalendarClock className="w-10 h-10 text-gray-300 mx-auto" />
                      <h4 className="text-sm font-bold text-gray-700">No hay demos registradas como agendadas todavía</h4>
                      <p className="text-xs text-gray-500 max-w-lg mx-auto">
                        Si ya tienes citas en Calendly, puedes asignar su fecha y hora directamente en la sección de abajo <strong>"Pendientes por Agendar"</strong> haciendo clic en <strong>"Asignar Fecha y Hora"</strong>.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {scheduledDemos.map(p => {
                        const companyObj = PARTICIPATING_COMPANIES.find(c => c.id === p.companyId) || PARTICIPATING_COMPANIES[0];
                        const info = getDemoCountdownInfo(p);
                        const leader = p.members?.[0];
                        const displayDate = p.demoIsoDate ? formatDemoDateDisplay(p.demoIsoDate) : (p.demoDate || 'Fecha por confirmar');

                        return (
                          <div
                            key={p.id}
                            className={`bg-white rounded-2xl border p-5 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                              info.isWithinOneHour
                                ? 'border-red-400 ring-2 ring-red-500/20 shadow-md'
                                : 'border-gray-200 shadow-2xs hover:shadow-sm'
                            }`}
                          >
                            {/* Bloque Izquierdo: Fecha, Hora y Cuenta Regresiva */}
                            <div className="flex items-start gap-4 min-w-[230px]">
                              <div className={`px-3 py-2.5 rounded-xl border text-center shrink-0 min-w-[100px] ${
                                info.isWithinOneHour
                                  ? 'bg-red-50 border-red-200 text-red-700'
                                  : info.isPast
                                    ? 'bg-gray-100 border-gray-200 text-gray-600'
                                    : 'bg-blue-50 border-blue-200 text-blue-800'
                              }`}>
                                <span className="text-[10px] font-black uppercase tracking-wider block">
                                  {info.isWithinOneHour ? '¡PRÓXIMA!' : info.isPast ? 'PASADA' : 'PROGRAMADA'}
                                </span>
                                <span className="text-xs font-black block mt-0.5">{info.label}</span>
                              </div>

                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <img src={companyObj.logo} alt={companyObj.name} className="h-4 max-w-[60px] object-contain" />
                                  <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-gray-100 text-gray-700">
                                    Cat. {p.categoryId}
                                  </span>
                                </div>
                                <div className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                                  <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                  <span>{displayDate}</span>
                                </div>
                                {p.demoMeetingLink && (
                                  <a
                                    href={p.demoMeetingLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline mt-1"
                                  >
                                    <Video className="w-3 h-3" />
                                    <span>Abrir enlace de sesión</span>
                                  </a>
                                )}
                              </div>
                            </div>

                            {/* Bloque Central: Proyecto y Responsable */}
                            <div className="flex-1 min-w-0 space-y-1">
                              <button
                                type="button"
                                onClick={() => openProjectSheet(p)}
                                className="text-sm font-black text-gray-900 hover:text-[#CC2027] truncate text-left block w-full transition-colors cursor-pointer"
                                title="Abrir ficha del proyecto"
                              >
                                {p.title}
                              </button>
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                                <span className="flex items-center gap-1">
                                  <User className="w-3.5 h-3.5 text-gray-400" />
                                  <span>{leader?.name || p.userId}</span>
                                </span>
                                <span className="flex items-center gap-1 font-mono text-[11px]">
                                  <Mail className="w-3 h-3 text-gray-400" />
                                  <span>{p.userId}</span>
                                </span>
                                {leader?.phone && (
                                  <span className="text-[11px] font-mono text-gray-600">Tel: {leader.phone}</span>
                                )}
                              </div>
                              {p.demoNotes && (
                                <p className="text-[11px] text-gray-500 italic">Nota: {p.demoNotes}</p>
                              )}
                            </div>

                            {/* Bloque Derecho: Recordatorio 1h Antes y Estado */}
                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <a
                                href={getWhatsAppReminderUrl(p)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => handleQuickSaveDemo(p, { demoReminderSent: true })}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors"
                                title="Enviar recordatorio 1h antes por WhatsApp"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                              </a>

                              <a
                                href={getEmailReminderUrl(p)}
                                onClick={() => handleQuickSaveDemo(p, { demoReminderSent: true })}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition-colors"
                                title="Enviar recordatorio 1h antes por Correo"
                              >
                                <Mail className="w-3.5 h-3.5" />
                                <span>Correo</span>
                              </a>

                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText(buildDemoReminderMessage(p));
                                  setCopiedReminderId(p.id);
                                  setTimeout(() => setCopiedReminderId(null), 2000);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-[11px] font-bold transition-colors cursor-pointer"
                                title="Copiar mensaje de recordatorio"
                              >
                                {copiedReminderId === p.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                                <span>{copiedReminderId === p.id ? 'Copiado' : 'Copiar'}</span>
                              </button>

                              {p.demoReminderSent && (
                                <span className="px-2 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                                  ✓ Recordado
                                </span>
                              )}

                              <select
                                value={p.demoStatus}
                                onChange={(e) => handleQuickSaveDemo(p, { demoStatus: e.target.value as any })}
                                className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-gray-800 cursor-pointer"
                                title="Cambiar estado de la demo"
                              >
                                <option value="scheduled">Agendada</option>
                                <option value="approved">✓ Aprobada</option>
                                <option value="adjustments">Requiere Ajustes</option>
                                <option value="pending">Por Agendar</option>
                              </select>

                              <button
                                type="button"
                                onClick={() => openProjectSheet(p)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gray-900 hover:bg-black text-white text-[11px] font-bold transition-colors cursor-pointer"
                                title="Ver ficha completa del proyecto"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Ver ficha</span>
                              </button>

                              <button
                                onClick={() => setEditingProject(p)}
                                className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-100 text-gray-600 cursor-pointer"
                                title="Editar fecha, hora o enlace"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Sección 2: Proyectos Pendientes por Agendar */}
                <div className="space-y-3">
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-600 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                    <span>Pendientes por Agendar o Confirmar Fecha ({pendingDemos.length})</span>
                  </h3>
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-200 text-[10px] font-black uppercase tracking-wider text-gray-500">
                            <th className="py-3 px-4">Empresa</th>
                            <th className="py-3 px-4">Proyecto</th>
                            <th className="py-3 px-4">Responsable</th>
                            <th className="py-3 px-4 text-right">Acción Rápida</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-xs">
                          {pendingDemos.map(p => {
                            const companyObj = PARTICIPATING_COMPANIES.find(c => c.id === p.companyId) || PARTICIPATING_COMPANIES[0];
                            return (
                              <tr key={p.id} className="hover:bg-gray-50/70">
                                <td className="py-3 px-4">
                                  <div className="flex items-center gap-2">
                                    <img src={companyObj.logo} alt={companyObj.name} className="h-4 max-w-[50px] object-contain" />
                                    <span className="font-semibold text-gray-700">{companyObj.name}</span>
                                  </div>
                                </td>
                                <td className="py-3 px-4 font-bold text-gray-900">
                                  <button
                                    type="button"
                                    onClick={() => openProjectSheet(p)}
                                    className="hover:text-[#CC2027] text-left transition-colors cursor-pointer"
                                    title="Abrir ficha del proyecto"
                                  >
                                    {p.title}
                                  </button>
                                  <span className="ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">Cat. {p.categoryId}</span>
                                </td>
                                <td className="py-3 px-4 text-gray-500 font-mono text-[11px]">{p.userId}</td>
                                <td className="py-3 px-4 text-right">
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => openProjectSheet(p)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gray-900 hover:bg-black text-white text-[11px] font-bold transition-colors cursor-pointer"
                                    >
                                      <Eye className="w-3.5 h-3.5" />
                                      <span>Ver ficha</span>
                                    </button>
                                    <button
                                      onClick={() => setEditingProject({ ...p, demoStatus: 'scheduled' })}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[11px] font-bold transition-colors cursor-pointer"
                                    >
                                      <Calendar className="w-3.5 h-3.5" />
                                      <span>Asignar Fecha y Hora</span>
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Sección 3: Demos Aprobadas / Con Ajustes */}
                {reviewedDemos.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-black uppercase tracking-widest text-emerald-700 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                      <span>Demos Evaluadas / Aprobadas ({reviewedDemos.length})</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {reviewedDemos.map(p => {
                        const companyObj = PARTICIPATING_COMPANIES.find(c => c.id === p.companyId) || PARTICIPATING_COMPANIES[0];
                        return (
                          <div
                            key={p.id}
                            onClick={() => openProjectSheet(p)}
                            className="bg-white rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-xs p-4 flex items-center justify-between gap-3 cursor-pointer transition-all group"
                            title="Abrir ficha del proyecto"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <img src={companyObj.logo} alt={companyObj.name} className="h-4 max-w-[50px] object-contain" />
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  p.demoStatus === 'approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-orange-50 text-orange-700 border border-orange-200'
                                }`}>
                                  {p.demoStatus === 'approved' ? '✓ Aprobado 15 Ene' : 'Requiere Ajustes'}
                                </span>
                              </div>
                              <p className="text-xs font-bold text-gray-900 group-hover:text-[#CC2027] truncate transition-colors">{p.title}</p>
                              {p.demoDate && <p className="text-[11px] text-gray-500">{p.demoDate}</p>}
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingProject(p);
                              }}
                              className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-100 text-gray-600 cursor-pointer shrink-0"
                              title="Editar"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })() : adminActiveTab === 'projects' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProjects.length === 0 ? (
                <div className="col-span-full py-16 text-center bg-white rounded-xl border border-gray-200 p-8">
                  <Building2 className="w-10 h-10 text-gray-300 mx-auto mb-2.5" />
                  <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-1">Sin proyectos en esta selección</h3>
                  <p className="text-xs text-gray-400">Los participantes seleccionados aún no han completado su ficha de registro.</p>
                </div>
              ) : (
                filteredProjects.map((p, idx) => {
                  const companyObj = PARTICIPATING_COMPANIES.find(c => c.id === p.companyId) || PARTICIPATING_COMPANIES[0];
                  const regTs = getProjectRegisteredTimestamp(p);
                  const regDateText = regTs ? new Date(regTs).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
                  const regOrderNum = adminSortOrder === 'newest' ? filteredProjects.length - idx : idx + 1;
                  return (
                    <div key={p.id} className="bg-white rounded-xl border border-gray-200 shadow-2xs hover:shadow-sm transition-all overflow-hidden flex flex-col justify-between">
                      
                      <div className="p-5 border-b border-gray-100">
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <div className="h-7 flex items-center gap-2">
                            <img src={companyObj.logo} alt={companyObj.name} className="max-h-6 max-w-[110px] object-contain" />
                          </div>
                          <div className="flex items-center gap-1.5">
                            {regDateText && (
                              <span className="text-[10px] font-mono text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-200/60" title={`Registrado el ${regDateText}`}>
                                #{regOrderNum} • {regDateText}
                              </span>
                            )}
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 border border-gray-200/60">
                              Cat. {p.categoryId}
                            </span>
                          </div>
                        </div>
                        <h3 className="text-base font-bold text-gray-900 leading-snug">
                          {p.title}
                        </h3>
                      </div>

                      <div className="p-5 space-y-3 flex-1">
                        {p.scope && (
                          <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                            {p.scope}
                          </p>
                        )}

                        {/* Fuentes de Información */}
                        {((p.dataSourceTypes && p.dataSourceTypes.length > 0) || (p.dataSources && p.dataSources.trim().length > 0)) && (
                          <div className="p-2.5 rounded-lg bg-blue-50/50 border border-blue-100 text-xs">
                            <span className="text-[10px] font-bold uppercase text-blue-900 flex items-center gap-1 mb-1">
                              <Database className="w-3 h-3 text-blue-600" /> Fuentes de Información
                            </span>
                            {p.dataSourceTypes && p.dataSourceTypes.length > 0 && (
                              <div className="flex flex-wrap gap-1 mb-1">
                                {p.dataSourceTypes.map(t => (
                                  <span key={t} className="text-[9px] bg-blue-100/80 text-blue-800 font-medium px-1.5 py-0.5 rounded">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            )}
                            {p.dataSources && (
                              <p className="text-blue-950 text-xs font-normal leading-relaxed line-clamp-2">
                                {p.dataSources}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Solo mostrar si tiene datos comprobables reales */}
                        {p.verifiableMetrics && p.verifiableMetrics.trim().length > 0 && (
                          <div className="p-2.5 rounded-lg bg-emerald-50/50 border border-emerald-100 text-xs">
                            <span className="text-[10px] font-bold uppercase text-emerald-800 flex items-center gap-1 mb-0.5">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Datos Comprobables
                            </span>
                            <p className="text-emerald-950 text-xs font-normal leading-relaxed">
                              {p.verifiableMetrics}
                            </p>
                          </div>
                        )}

                        {/* Solo mostrar integrantes si existen */}
                        {p.members && p.members.length > 0 && (
                          <div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                              Equipo:
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {p.members.map(m => (
                                <span key={m.id} className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-700">
                                  {m.name}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="pt-2 flex items-center justify-between text-xs text-gray-500 border-t border-gray-100">
                          <span className="text-[10px] uppercase font-bold text-gray-400">Demo:</span>
                          <span className={`text-[11px] font-semibold ${
                            p.demoStatus === 'approved' ? 'text-emerald-600' :
                            p.demoStatus === 'scheduled' ? 'text-blue-600' :
                            'text-gray-400'
                          }`}>
                            {p.demoStatus === 'approved' ? '✓ Aprobado 15 Ene' :
                             p.demoStatus === 'scheduled' ? `Agendada: ${p.demoDate || 'Pendiente'}` :
                             'Por Agendar'}
                          </span>
                        </div>
                      </div>

                      <div className="p-3.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          {p.githubUrl && (
                            <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-500 hover:text-gray-900 bg-white rounded-md border border-gray-200 transition-colors" title="Ver GitHub">
                              <GithubIcon className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {p.youtubeUrl && (
                            <a href={p.youtubeUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-500 hover:text-red-600 bg-white rounded-md border border-gray-200 transition-colors" title="Ver Video Demo">
                              <Video className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button 
                            onClick={() => setEditingProject(p)}
                            className="px-2.5 py-1 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 text-xs font-semibold transition-colors cursor-pointer"
                            title="Editar información"
                          >
                            Editar
                          </button>

                          <button 
                            onClick={() => handleDeleteProject(p.id, p.title)}
                            className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Eliminar proyecto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <button 
                            onClick={() => openProjectSheet(p)}
                            className="px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-black text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            Ver Ficha
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })
              )}
            </div>
          ) : (
            /* VISTA 2: USUARIOS REGISTRADOS */
            <div className="space-y-4">
              {/* Barra para crear usuario Invitado (solo videos) */}
              <div className="bg-white px-4 py-3 rounded-xl border border-gray-200 shadow-2xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <UserPlus className="w-4 h-4 text-purple-600" />
                    <span className="font-bold text-gray-900">Accesos de Invitado</span>
                    <span className="text-gray-500 hidden sm:inline">· Solo ven videos de proyectos aprobados (sin calificaciones)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowNewGuestForm(!showNewGuestForm)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-black text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    {showNewGuestForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{showNewGuestForm ? 'Cerrar' : 'Nuevo Invitado'}</span>
                  </button>
                </div>

                {showNewGuestForm && (
                  <form onSubmit={handleCreateGuestUser} className="pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                    <input
                      type="text"
                      required
                      value={newGuestName}
                      onChange={(e) => setNewGuestName(e.target.value)}
                      placeholder="Nombre (ej: Director Invitado)"
                      className="px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                    />
                    <input
                      type="email"
                      required
                      value={newGuestEmail}
                      onChange={(e) => setNewGuestEmail(e.target.value)}
                      placeholder="Correo de acceso"
                      className="px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                    />
                    <input
                      type="text"
                      required
                      value={newGuestPassword}
                      onChange={(e) => setNewGuestPassword(e.target.value)}
                      placeholder="Contraseña (mín. 4 caracteres)"
                      className="px-3 py-2 rounded-lg border border-gray-200 text-xs font-mono focus:outline-none focus:border-[#CC2027]"
                    />
                    <button
                      type="submit"
                      disabled={isCreatingGuest}
                      className="px-4 py-2 rounded-lg bg-[#CC2027] hover:bg-[#b01b21] disabled:opacity-50 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      {isCreatingGuest ? 'Creando...' : 'Guardar Invitado'}
                    </button>
                  </form>
                )}
              </div>

              {filteredUsers.length === 0 ? (
                <div className="py-16 text-center bg-white rounded-xl border border-gray-200 p-8">
                  <Users className="w-10 h-10 text-gray-300 mx-auto mb-2.5" />
                  <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Sin usuarios en este filtro
                  </h3>
                  <p className="text-xs text-gray-400">
                    Los colaboradores registrados aparecerán automáticamente en esta lista.
                  </p>
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-gray-200 shadow-2xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 bg-gray-50/80 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                          <th className="py-4 px-6">Usuario / Participante</th>
                          <th className="py-4 px-6">Correo Electrónico</th>
                          <th className="py-4 px-6">Empresa</th>
                          <th className="py-4 px-6">Categoría</th>
                          <th className="py-4 px-6">Ficha de Proyecto</th>
                          <th className="py-4 px-6">Registro</th>
                          <th className="py-4 px-6 text-right">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-xs">
                        {filteredUsers.map(u => {
                          const companyObj = PARTICIPATING_COMPANIES.find(c => c.id === u.companyId) || PARTICIPATING_COMPANIES[0];
                          const userProjects = (allProjects || []).filter(
                            p => p && ((p.userId && p.userId.toLowerCase().trim() === (u?.email || '').toLowerCase().trim()) || p.id === u?.id)
                          );
                          const initials = ((u?.name || u?.email || 'U'))
                            .split(' ')
                            .filter(Boolean)
                            .map(n => n[0])
                            .slice(0, 2)
                            .join('')
                            .toUpperCase() || 'U';

                          return (
                            <tr key={u.id || u.email} className="hover:bg-gray-50/70 transition-colors">
                              
                              {/* Nombre y Rol */}
                              <td className="py-4 px-6">
                                <div className="flex items-center gap-3">
                                  <div className="w-9 h-9 rounded-xl bg-gray-900 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                                    {initials}
                                  </div>
                                  <div>
                                    <div className="font-bold text-gray-900 text-sm">{u.name}</div>
                                    <span className={`inline-block mt-0.5 text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                                      u.role === 'admin' 
                                        ? 'bg-red-50 text-[#CC2027] border border-red-200' 
                                        : u.role === 'guest'
                                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                                          : 'bg-gray-100 text-gray-600'
                                    }`}>
                                      {u.role === 'admin' ? 'Administrador' : u.role === 'guest' ? 'Invitado' : 'Participante'}
                                    </span>
                                  </div>
                                </div>
                              </td>

                              {/* Correo */}
                              <td className="py-4 px-6">
                                <a 
                                  href={`mailto:${u.email}`} 
                                  className="text-gray-600 hover:text-[#CC2027] flex items-center gap-1.5 font-mono text-[11px] transition-colors"
                                >
                                  <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                  <span>{u.email}</span>
                                </a>
                              </td>

                              {/* Empresa */}
                              <td className="py-4 px-6">
                                <div className="flex items-center gap-2.5">
                                  <div className="h-7 w-12 bg-white rounded border border-gray-200 p-0.5 flex items-center justify-center shrink-0">
                                    <img src={companyObj.logo} alt={companyObj.name} className="max-h-5 max-w-full object-contain" />
                                  </div>
                                  <div>
                                    <span className="font-bold text-gray-800 block text-xs">{companyObj.name}</span>
                                    {u.companyId === 'multiempresa' && u.targetCompanies && u.targetCompanies.length > 0 && (
                                      <span className="text-[10px] text-gray-400 font-mono">
                                        ({u.targetCompanies.length} empresas)
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </td>

                              {/* Categoría */}
                              <td className="py-4 px-6">
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-gray-100 text-gray-800 border border-gray-200">
                                  Cat. {u.categoryId || '1'}
                                </span>
                              </td>

                              {/* Estado y Proyectos Registrados */}
                              <td className="py-4 px-6">
                                {userProjects.length > 0 ? (
                                  <div className="space-y-2">
                                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                      <span>{userProjects.length} {userProjects.length === 1 ? 'Proyecto' : 'Proyectos'}</span>
                                    </div>
                                    <div className="space-y-1.5 max-w-[260px]">
                                      {userProjects.map((p, pIdx) => (
                                        <div key={p.id || pIdx} className="p-2 rounded-lg bg-gray-50 border border-gray-200/80">
                                          <div className="flex items-center justify-between gap-1 mb-0.5">
                                            <span className="font-semibold text-gray-900 text-xs truncate" title={p.title}>
                                              {p.title || 'Sin Título'}
                                            </span>
                                            <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded bg-white text-gray-700 border border-gray-200 shrink-0">
                                              Cat. {p.categoryId}
                                            </span>
                                          </div>
                                          <div className="text-[10px] text-gray-400 font-mono">
                                            {p.milestones?.filter(m => m.completed).length || 0} de {p.milestones?.length || 4} hitos listos
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                ) : (
                                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-amber-50 text-amber-700 border border-amber-200">
                                    <Clock className="w-3 h-3 text-amber-500" />
                                    <span>Ficha en proceso</span>
                                  </div>
                                )}
                              </td>

                              {/* Fecha de Registro */}
                              <td className="py-4 px-6 text-gray-500 font-mono text-[11px]">
                                {u.registeredAt ? (
                                  new Date(u.registeredAt).toLocaleDateString('es-MX', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric'
                                  })
                                ) : (
                                  'Reciente'
                                )}
                              </td>

                              {/* Acciones */}
                              <td className="py-4 px-6 text-right">
                                <div className="flex items-center justify-end gap-1.5 flex-wrap">
                                  {userProjects.map((p, pIdx) => (
                                    <button
                                      key={p.id || pIdx}
                                      onClick={() => {
                                        setProject(sanitizeProject(p));
                                        setAdminViewingProject(true);
                                        localStorage.setItem('prosur_current_project', JSON.stringify(sanitizeProject(p)));
                                      }}
                                      className="px-2 py-1.5 rounded-lg bg-gray-900 hover:bg-black text-white text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                                      title={`Ver y editar ficha: ${p.title}`}
                                    >
                                      {userProjects.length > 1 ? `Ver #${pIdx + 1}` : 'Ver Ficha'}
                                    </button>
                                  ))}
                                  <button
                                    onClick={() => handleDeleteUser(u.id || u.email)}
                                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs transition-colors cursor-pointer"
                                    title="Eliminar usuario registrado y todos sus proyectos"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>

                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      ) : currentUser.role === 'guest' ? (() => {
        const guestApproved = filteredProjects.filter(p => p.demoStatus === 'approved');
        return (
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-200">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-50 text-[#CC2027] border border-red-200 text-[10px] font-bold uppercase tracking-wider mb-2">
                  <Play className="w-3 h-3" />
                  Modo Invitado
                </div>
                <h1 className="text-2xl font-black uppercase tracking-tight text-gray-900">
                  Videos de Proyectos Finalistas
                </h1>
                <p className="text-xs text-gray-500 mt-0.5">
                  Explora y reproduce las demostraciones de los proyectos aprobados en el Reto IA Grupo Prosur.
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={adminSearch}
                  onChange={(e) => setAdminSearch(e.target.value)}
                  placeholder="Buscar proyecto..."
                  className="w-full pl-9 pr-7 py-2 bg-white border border-gray-200 rounded-xl text-xs text-gray-800 placeholder-gray-400 focus:outline-hidden focus:border-gray-400"
                />
              </div>
            </div>

            {/* Filtros limpios para Invitados */}
            <div className="bg-white px-5 py-4 rounded-2xl border border-gray-200 shadow-2xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => setAdminCompanyFilter('all')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      adminCompanyFilter === 'all' ? 'bg-[#CC2027] text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    Todas ({allProjects.filter(p => p.demoStatus === 'approved').length})
                  </button>
                  {PARTICIPATING_COMPANIES.filter(c => allProjects.some(p => p.demoStatus === 'approved' && p.companyId === c.id)).map(c => {
                    const count = allProjects.filter(p => p.demoStatus === 'approved' && p.companyId === c.id).length;
                    const isSelected = adminCompanyFilter === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => setAdminCompanyFilter(c.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          isSelected ? 'bg-[#CC2027] text-white' : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
                        }`}
                      >
                        <img src={c.logo} alt={c.name} className="h-3.5 max-w-[32px] object-contain" />
                        <span>{c.name}</span>
                        <span className={`text-[10px] font-mono ${isSelected ? 'text-white/90' : 'text-gray-400'}`}>({count})</span>
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-medium text-gray-500">
                  Mostrando <strong className="text-gray-900">{guestApproved.length}</strong> proyectos
                </span>
              </div>
            </div>

            {guestApproved.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-2">
                <Video className="w-10 h-10 text-gray-300 mx-auto" />
                <h3 className="text-sm font-bold text-gray-700">No hay videos disponibles con este filtro</h3>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {guestApproved.map(p => {
                  const companyObj = PARTICIPATING_COMPANIES.find(c => c.id === p.companyId) || PARTICIPATING_COMPANIES[0];
                  const thumbUrl = getYouTubeThumbnailUrl(p.youtubeUrl || '');
                  const leader = p.members?.[0];
                  const leaderName = leader?.name || 'Equipo';
                  const initials = leaderName.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'EQ';
                  const catName = CATEGORIES.find(c => c.id === p.categoryId)?.name.split(',')[0] || `Cat. ${p.categoryId}`;

                  return (
                    <div
                      key={p.id}
                      onClick={() => openJuryEvaluation(p)}
                      className="bg-white rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between cursor-pointer group"
                    >
                      <div className="aspect-video bg-gradient-to-br from-slate-800 via-gray-900 to-black relative overflow-hidden">
                        {thumbUrl ? (
                          <img src={thumbUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center opacity-30">
                            <Video className="w-16 h-16 text-gray-400" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/30" />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/65 text-white text-[10px] font-bold">
                          {companyObj.name}
                        </span>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-[#CC2027] group-hover:scale-110 transition-all shadow-lg flex items-center justify-center">
                            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                          </div>
                        </div>
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-semibold text-white/95">
                          <span className="px-2 py-0.5 rounded bg-black/55">
                            {p.members?.length || 1} {(p.members?.length || 1) === 1 ? 'integrante' : 'integrantes'}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-black/55 font-mono">
                            {p.youtubeUrl ? 'Ver Demo' : 'Sin video'}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 space-y-3 flex-1">
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                          {companyObj.name}
                        </span>
                        <h3 className="text-base font-black text-gray-900 group-hover:text-[#CC2027] transition-colors leading-snug line-clamp-2">
                          {p.title}
                        </h3>
                        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                          {p.scope || p.verifiableMetrics || 'Proyecto finalista aprobado.'}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-medium">#{companyObj.name.replace(/\s+/g, '')}</span>
                          <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-medium">#RetoIAProsur</span>
                          <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-medium">#{catName.replace(/\s+/g, '')}</span>
                        </div>
                      </div>

                      <div className="px-5 py-3.5 border-t border-gray-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-7 h-7 rounded-full bg-teal-600 text-white text-[10px] font-black flex items-center justify-center shrink-0">
                            {initials}
                          </div>
                          <span className="text-xs font-medium text-gray-600 truncate">
                            Equipo: <strong className="text-gray-900">{leaderName}</strong>
                          </span>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-gray-900 group-hover:bg-[#CC2027] text-white text-[11px] font-bold transition-colors shrink-0">
                          Ver video
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })() : (
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6 space-y-5">

          {currentUser.role === 'admin' && (
            <div>
              <button
                type="button"
                onClick={() => setAdminViewingProject(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-gray-50 text-gray-700 hover:text-[#CC2027] border border-gray-200 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Volver al panel
              </button>
            </div>
          )}
          
          {/* Alerta 1 Hora Antes para el Participante */}
          {project.demoStatus === 'scheduled' && (() => {
            const info = getDemoCountdownInfo(project);
            if (!info.isWithinOneHour) return null;
            const alertKey = `participant_${project.id}_${project.demoIsoDate || project.demoDate || ''}`;
            if (dismissedDemoAlerts.includes(alertKey)) return null;
            const titleText = info.diffMinutes !== null && info.diffMinutes <= 0
              ? 'Tu demo de validación está iniciando'
              : `Tu demo de validación inicia ${info.label.toLowerCase()}`;
            return (
              <div className="bg-white border border-gray-200 border-l-4 border-l-[#CC2027] rounded-xl px-4 py-3 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-red-50 text-[#CC2027] flex items-center justify-center shrink-0">
                    <BellRing className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900">
                      {titleText}
                    </h3>
                    <p className="text-xs text-gray-500 truncate">
                      {project.demoDate || formatDemoDateDisplay(project.demoIsoDate || '')} — Ten listo tu sistema y métricas.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {project.demoMeetingLink && (
                    <a
                      href={project.demoMeetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-[#CC2027] hover:bg-[#b01b21] text-white font-bold text-xs transition-colors"
                    >
                      Unirse a la reunión
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const updated = [...dismissedDemoAlerts, alertKey];
                      setDismissedDemoAlerts(updated);
                      localStorage.setItem('prosur_dismissed_demo_alerts', JSON.stringify(updated));
                    }}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                    title="Descartar aviso"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Barra de Navegación de Proyectos del Participante */}
          {currentUser?.role === 'participant' && (() => {
            const myProjects = (allProjects || []).filter(
              p => isUserInProject(p, currentUser.email || '')
            );
            return (
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full md:w-auto">
                  <div className="flex items-center gap-2 text-gray-900 font-black text-xs uppercase tracking-wider">
                    <Layers className="w-4 h-4 text-[#CC2027]" />
                    <span>Mis Proyectos ({myProjects.length})</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {myProjects.map(p => {
                      const isSelected = p.id === project.id;
                      return (
                        <button
                          key={p.id}
                          onClick={() => handleSwitchProject(p)}
                          className={`group flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-gray-900 text-white shadow-sm border border-gray-900 ring-2 ring-gray-900/10'
                              : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                          }`}
                        >
                          <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-red-500 ring-2 ring-white' : 'bg-gray-400'}`} />
                          <span className="truncate max-w-[200px]" title={p.title || 'Proyecto sin título'}>
                            {p.title || 'Sin Título'}
                          </span>
                          <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-700'
                          }`}>
                            Cat. {p.categoryId}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setNewProjTitle('');
                    setNewProjScope('');
                    setNewProjCategory('A');
                    setNewProjCompany(currentUser.companyId || 'prosur');
                    setNewProjTargetCompanies([]);
                    setShowNewProjectModal(true);
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-[#CC2027] border border-red-200 font-bold text-xs uppercase tracking-wider transition-colors shadow-2xs cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Inscribir Otro Proyecto</span>
                </button>
              </div>
            );
          })()}

          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl bg-gray-50 border border-gray-200 p-2 flex items-center justify-center shrink-0">
                <img 
                  src={PARTICIPATING_COMPANIES.find(c => c.id === project.companyId)?.logo || '/companies/prosur.png'} 
                  alt="Empresa" 
                  className="max-h-16 max-w-full object-contain"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="text-[10px] font-black uppercase px-3 py-1 rounded-full bg-red-50 text-[#CC2027] border border-red-200 shadow-2xs">
                    Categoría {project.categoryId} · {CATEGORIES.find(c => c.id === project.categoryId)?.name}
                  </span>
                  <span className="text-xs text-gray-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
                    <span className="text-gray-400">Empresa:</span>
                    <span className="text-gray-900">{PARTICIPATING_COMPANIES.find(c => c.id === project.companyId)?.name}</span>
                    {project.companyId === 'prosur' && (
                      <span className="ml-1 text-[10px] font-bold text-[#CC2027] bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                        Transversal
                      </span>
                    )}
                    {project.companyId === 'multiempresa' && (
                      <span className="ml-1 text-[10px] font-bold text-gray-700 bg-gray-100 px-2.5 py-0.5 rounded-full border border-gray-200">
                        Colaborativo
                      </span>
                    )}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                  {project.title}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {hasUnsavedChanges ? (
                <button 
                  onClick={handleSaveProject}
                  className="px-6 py-3 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] text-white font-bold text-xs uppercase tracking-widest shadow-md hover:shadow-lg transition-all animate-pulse cursor-pointer flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Guardar Cambios</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Proyecto Guardado</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex border-b border-gray-200 overflow-x-auto space-x-2">
            {[
              { id: 'project', label: '1. Ficha y Alcance', icon: FileText },
              { id: 'team', label: `2. Integrantes (${(project?.members || []).length})`, icon: Users },
              { id: 'checklists', label: '3. Checklists de Calidad', icon: ShieldCheck },
              { id: 'milestones', label: '4. Avances & Bitácora', icon: Clock },
              { id: 'evidences', label: `5. Evidencias (${(project?.evidences || []).length})`, icon: ImageIcon },
              { id: 'demo', label: '6. Demo de Validación', icon: Video }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id 
                    ? 'border-[#CC2027] text-[#CC2027] bg-white font-black' 
                    : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {activeTab === 'project' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                    Título del Proyecto *
                  </label>
                  <input 
                    type="text" 
                    value={project.title}
                    onChange={(e) => {
                      setProject({ ...project, title: e.target.value });
                      setHasUnsavedChanges(true);
                    }}
                    className="w-full text-base font-bold p-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#CC2027]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                      Empresa donde se implementa *
                    </label>
                    <select 
                      value={project.companyId}
                      onChange={(e) => {
                        setProject({ ...project, companyId: e.target.value });
                        setHasUnsavedChanges(true);
                      }}
                      className="w-full p-3 border border-gray-200 rounded-xl text-sm font-semibold"
                    >
                      {PARTICIPATING_COMPANIES.map(c => (
                        <option key={c.id} value={c.id}>{c.name} - {c.subtitle}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                      Categoría Asignada *
                    </label>
                    <select 
                      value={project.categoryId}
                      onChange={(e) => {
                        setProject({ ...project, categoryId: e.target.value });
                        setHasUnsavedChanges(true);
                      }}
                      className="w-full p-3 border border-gray-200 rounded-xl text-sm font-semibold"
                    >
                      {CATEGORIES.map(c => (
                        <option key={c.id} value={c.id}>Categoría {c.id}: {c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {project.companyId === 'multiempresa' && (
                  <div className="p-5 rounded-2xl bg-gray-50/90 border border-gray-200/90 space-y-4 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between pb-2.5 border-b border-gray-200/60">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[#CC2027]"></span>
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-900">
                          Empresas que integran tu solución Multi Empresa
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-gray-500 bg-white px-2.5 py-0.5 rounded-full border border-gray-200">
                        {(project.targetCompanies || []).length} seleccionadas
                      </span>
                    </div>

                    <p className="text-xs text-gray-500 leading-relaxed font-normal">
                      Selecciona las empresas participantes en este desarrollo colaborativo:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
                      {PARTICIPATING_COMPANIES.filter(c => !['otros', 'multiempresa'].includes(c.id)).map(c => {
                        const currentTargets = project.targetCompanies || [];
                        const checked = currentTargets.includes(c.id);
                        return (
                          <label 
                            key={c.id} 
                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-xs cursor-pointer transition-all duration-200 ${
                              checked 
                                ? 'bg-white border-[#CC2027] ring-1 ring-[#CC2027]/20 shadow-xs text-gray-900 font-bold' 
                                : 'bg-white/80 hover:bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                            }`}
                          >
                            <input 
                              type="checkbox"
                              checked={checked}
                              onChange={(e) => {
                                setHasUnsavedChanges(true);
                                if (e.target.checked) {
                                  setProject({ ...project, targetCompanies: [...currentTargets, c.id] });
                                } else {
                                  setProject({ ...project, targetCompanies: currentTargets.filter(id => id !== c.id) });
                                }
                              }}
                              className="w-4 h-4 rounded text-[#CC2027] focus:ring-[#CC2027] border-gray-300 cursor-pointer"
                            />
                            <span className="whitespace-nowrap font-medium text-xs text-gray-900">{c.name}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                    Alcance del Proyecto y Operación *
                  </label>
                  <textarea 
                    rows={3}
                    value={project.scope}
                    onChange={(e) => {
                      setProject({ ...project, scope: e.target.value });
                      setHasUnsavedChanges(true);
                    }}
                    className="w-full p-3.5 border border-gray-200 rounded-xl text-sm leading-relaxed focus:outline-none focus:border-[#CC2027]"
                    placeholder="Describe qué departamentos, procesos y personas abarca esta solución..."
                  />
                </div>

                {/* Fuentes de Información que Alimentan la Plataforma (Dentro del Alcance) */}
                <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200/90 space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-blue-900 font-bold text-xs uppercase tracking-wider">
                      <Database className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Fuentes de Información que Alimentan la Plataforma *</span>
                    </div>
                    <span className="text-[10px] font-semibold text-blue-700 bg-white px-2 py-0.5 rounded-full border border-blue-200 w-fit">
                      {(project.dataSourceTypes || []).length} seleccionadas
                    </span>
                  </div>
                  <p className="text-xs text-blue-900 leading-relaxed">
                    Indica los orígenes de datos, sistemas, archivos o bases de datos que alimentan tu modelo o solución de IA (ej: Microsip, Excel, PDFs, APIs, etc.).
                  </p>
                  
                  {/* Categorías de fuentes */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {DATA_SOURCE_CATEGORIES.map(src => {
                      const isSelected = (project.dataSourceTypes || []).includes(src.label);
                      return (
                        <button
                          type="button"
                          key={src.id}
                          onClick={() => {
                            setHasUnsavedChanges(true);
                            const current = project.dataSourceTypes || [];
                            const updated = isSelected 
                              ? current.filter(t => t !== src.label) 
                              : [...current, src.label];
                            setProject({ ...project, dataSourceTypes: updated });
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-white border-blue-600 ring-2 ring-blue-500/20 shadow-xs' 
                              : 'bg-white/80 hover:bg-white border-blue-200/80 hover:border-blue-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className={`text-xs font-bold ${isSelected ? 'text-blue-900' : 'text-gray-800'}`}>
                              {src.label}
                            </span>
                            <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-blue-600' : 'bg-gray-300'}`} />
                          </div>
                          <span className="text-[10px] text-gray-500 block leading-tight">{src.sub}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Detalle específico de las fuentes */}
                  <div>
                    <label className="block text-[11px] font-bold text-blue-900 uppercase tracking-wider mb-1.5">
                      Detalle y Especificación de las Fuentes de Datos
                    </label>
                    <textarea 
                      rows={3}
                      value={project.dataSources || ''}
                      onChange={(e) => {
                        setProject({ ...project, dataSources: e.target.value });
                        setHasUnsavedChanges(true);
                      }}
                      className="w-full p-3 border border-blue-200 rounded-xl bg-white text-sm text-gray-900 leading-relaxed focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20"
                      placeholder="Ejemplo: Base de datos Microsip de compras y cuentas por pagar, reporte diario de inventario en Excel (.xlsx), manuales operativos de servicio en PDF, conexión a API de WhatsApp Business..."
                    />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Métrica de Impacto y Datos Comprobables (Antes vs. Después) *</span>
                  </div>
                  <p className="text-xs text-emerald-800">
                    Aquí se premia el impacto probado, no la idea. Coloca cifras medibles: horas ahorradas, costos evitados o porcentaje de reducción de errores.
                  </p>
                  <textarea 
                    rows={3}
                    value={project.verifiableMetrics}
                    onChange={(e) => {
                      setProject({ ...project, verifiableMetrics: e.target.value });
                      setHasUnsavedChanges(true);
                    }}
                    className="w-full p-3 border border-emerald-300 rounded-xl bg-white text-sm text-emerald-950 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    placeholder="Ej: Antes consumía 12 horas-persona semanales y un 8% de error. Con el modelo el tiempo bajó a 15 minutos y 0% de error en 300 casos auditados."
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-2">
                        <GithubIcon className="w-4 h-4 text-gray-900" /> Repositorio en GitHub
                      </label>
                      <span className="text-[10px] text-gray-400 font-medium lowercase">
                        (público o privado)
                      </span>
                    </div>
                    <input 
                      type="url" 
                      value={project.githubUrl}
                      onChange={(e) => {
                        setProject({ ...project, githubUrl: e.target.value });
                        setHasUnsavedChanges(true);
                      }}
                      placeholder="https://github.com/usuario/proyecto"
                      className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#CC2027] bg-white font-mono text-xs"
                    />

                    {/* Instrucciones para compartir repositorio privado con el comité */}
                    <div className="mt-2.5 p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                          <Users className="w-3.5 h-3.5 text-[#CC2027]" />
                          ¿Cómo compartir tu repositorio si es privado?
                        </span>
                        <span className="text-[10px] font-semibold text-slate-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                          Colaborador
                        </span>
                      </div>
                      <p className="text-slate-600 text-[11px] leading-relaxed">
                        Para que el comité evaluador y el jurado puedan auditar tu código sin necesidad de hacerlo público:
                      </p>
                      <div className="bg-white p-2.5 rounded-lg border border-slate-200 space-y-1.5 text-[11px] text-slate-700">
                        <div className="flex items-start gap-1.5">
                          <span className="font-black text-red-600">1.</span>
                          <span>En tu repositorio en GitHub, entra a <strong>Settings</strong> &gt; <strong>Collaborators</strong> (o <em>Collaborators and teams</em>).</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <span className="font-black text-red-600">2.</span>
                          <span>Haz clic en el botón <strong>"Add people"</strong>.</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <span className="font-black text-red-600">3.</span>
                          <div className="w-full">
                            <span>Escribe e invita al correo oficial de evaluación:</span>
                            <div className="mt-1 flex items-center justify-between gap-2 bg-slate-50 border border-slate-300 rounded-md px-2.5 py-1.5 font-mono text-[11px] text-gray-900">
                              <span className="font-bold select-all">gerencia.mejoracontinua@prosur.com.mx</span>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText('gerencia.mejoracontinua@prosur.com.mx');
                                  setCopiedEmail(true);
                                  setTimeout(() => setCopiedEmail(false), 2500);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-gray-900 hover:bg-black text-white text-[10px] font-bold uppercase transition-all cursor-pointer shrink-0 active:scale-95 shadow-2xs"
                                title="Copiar correo"
                              >
                                {copiedEmail ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-400" />
                                    <span>¡Copiado!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copiar</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-1.5 pt-1 border-t border-slate-100 text-[10px] text-slate-500">
                          <span className="font-black text-slate-400">4.</span>
                          <span>Pega aquí arriba el enlace a tu repositorio y haz clic en <strong>Guardar Cambios</strong>.</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2 flex items-center gap-2">
                      <Video className="w-4 h-4 text-red-600" /> Enlace de Video en YouTube
                    </label>
                    <input 
                      type="url" 
                      value={project.youtubeUrl}
                      onChange={(e) => {
                        setProject({ ...project, youtubeUrl: e.target.value });
                        setHasUnsavedChanges(true);
                      }}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#CC2027]"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-2">
                    <Video className="w-4 h-4 text-[#CC2027]" /> Demo en Video (YouTube)
                  </span>
                  {getYouTubeEmbedUrl(project.youtubeUrl) ? (
                    <div className="aspect-video w-full rounded-xl overflow-hidden shadow-inner bg-black">
                      <iframe 
                        src={getYouTubeEmbedUrl(project.youtubeUrl)!} 
                        title="Demo YouTube"
                        className="w-full h-full" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="aspect-video w-full rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-6 text-center text-gray-400">
                      <Play className="w-8 h-8 mb-2 opacity-50" />
                      <p className="text-xs">Pega tu link de YouTube para ver aquí la demostración en video de tu proyecto.</p>
                    </div>
                  )}
                </div>

                <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-md space-y-4">
                  <span className="text-[10px] font-bold text-red-400 uppercase tracking-widest block">
                    Criterio de Evaluación Oficial
                  </span>
                  <h4 className="text-base font-black">Scorecard de 100 Puntos</h4>
                  <ul className="text-xs space-y-2 text-gray-300 font-medium">
                    <li className="flex justify-between border-b border-gray-800 pb-1">
                      <span>Impacto Económico:</span>
                      <strong className="text-white">25 Pts</strong>
                    </li>
                    <li className="flex justify-between border-b border-gray-800 pb-1">
                      <span>Eficiencia y Tiempos:</span>
                      <strong className="text-white">25 Pts</strong>
                    </li>
                    <li className="flex justify-between border-b border-gray-800 pb-1">
                      <span>Funcionalidad en Operación:</span>
                      <strong className="text-white">20 Pts</strong>
                    </li>
                    <li className="flex justify-between border-b border-gray-800 pb-1">
                      <span>Escalabilidad Institucional:</span>
                      <strong className="text-white">20 Pts</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>Conectividad e Integración:</span>
                      <strong className="text-white">10 Pts</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight text-gray-900">
                    Integrantes Registrados ({(project?.members || []).length})
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Todos los integrantes listados recibirán acreditación y diploma oficial en el concurso del Viernes 15 de Enero.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(project?.members || []).map((member, idx) => (
                  <div key={member.id} className="p-5 rounded-xl border border-gray-200 bg-gray-50/50 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-red-600 tracking-wider">
                            Integrante #{idx + 1}
                          </span>
                          <h4 className="text-sm font-black text-gray-900">{member.name}</h4>
                        </div>
                        <div className="flex items-center gap-1">
                          <button 
                            onClick={() => setEditingMember(member)}
                            className="text-gray-400 hover:text-blue-600 p-1 cursor-pointer transition-colors"
                            title="Editar datos de este integrante"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          {(project?.members || []).length > 1 && (
                            <button 
                              onClick={() => {
                                handleRemoveMember(member.id);
                                setHasUnsavedChanges(true);
                              }}
                              className="text-gray-400 hover:text-red-600 p-1 cursor-pointer transition-colors"
                              title="Eliminar"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="text-xs text-gray-600 font-medium mb-1">{member.role}</div>
                      {member.company && (
                        <span className="inline-block text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200 mb-2">
                          Empresa: {PARTICIPATING_COMPANIES.find(c => c.id === member.company)?.name || member.company}
                        </span>
                      )}
                    </div>
                    <div className="pt-3 border-t border-gray-200/70 text-[11px] text-gray-500 space-y-1">
                      <div>📧 {member.email || 'Sin correo'}</div>
                      <div>📞 {member.phone || 'Sin teléfono'}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-700 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#CC2027]" /> Agregar un Nuevo Integrante
                </h3>
                <form onSubmit={handleAddMember} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Nombre Completo *"
                      required
                      value={newMemberName} 
                      onChange={(e) => setNewMemberName(e.target.value)}
                      className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#CC2027]"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" 
                      placeholder="Rol (ej: Analista, Dev TI)"
                      value={newMemberRole} 
                      onChange={(e) => setNewMemberRole(e.target.value)}
                      className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#CC2027]"
                    />
                  </div>
                  <div>
                    <select
                      value={newMemberCompany}
                      onChange={(e) => setNewMemberCompany(e.target.value)}
                      className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#CC2027]"
                      title="Empresa a la que pertenece este integrante"
                    >
                      {PARTICIPATING_COMPANIES.filter(c => c.id !== 'multiempresa').map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="Correo Institucional"
                      value={newMemberEmail} 
                      onChange={(e) => setNewMemberEmail(e.target.value)}
                      className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#CC2027]"
                    />
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="tel" 
                      placeholder="Teléfono / Cel"
                      value={newMemberPhone} 
                      onChange={(e) => setNewMemberPhone(e.target.value)}
                      className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#CC2027]"
                    />
                    <button 
                      type="submit"
                      className="px-4 bg-[#CC2027] hover:bg-[#b01b21] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shrink-0 cursor-pointer"
                    >
                      Añadir
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'checklists' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <CheckSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-gray-900 uppercase tracking-tight">Checklist de Calidad y Alcance</h3>
                    <p className="text-xs text-gray-500">Criterios mínimos que deben cumplirse antes de agendar la demo.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { key: 'problem_defined', label: 'Problema Operativo Definido', desc: 'Identifica con precisión el área, dolor operativo y usuarios afectados.' },
                    { key: 'functional_solution', label: 'Solución Funcional Comprobada', desc: 'No es una idea teórica; el modelo o software ya procesa datos en un entorno real o piloto.' },
                    { key: 'verifiable_metrics', label: 'Datos Comprobables (Antes vs. Después)', desc: 'Existe medición cuantificable de ahorro de tiempo, reducción de error o beneficio económico.' },
                    { key: 'company_endorsed', label: 'Validado por la Empresa Participante', desc: 'Cuenta con la aprobación y respaldo de los líderes del proceso en la empresa.' },
                    { key: 'repo_available', label: 'Código y Documentación Lista', desc: 'Repositorio de GitHub (público o compartido a gerencia.mejoracontinua@prosur.com.mx) disponible para auditoría del jurado.' }
                  ].map(item => {
                    const isChecked = Boolean(project?.complianceChecks && project.complianceChecks[item.key]);
                    return (
                      <div 
                        key={item.key} 
                        onClick={() => {
                          setProject({
                            ...project,
                            complianceChecks: {
                              ...(project?.complianceChecks || {}),
                              [item.key]: !isChecked
                            }
                          });
                          setHasUnsavedChanges(true);
                        }}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${isChecked ? 'bg-blue-50/40 border-blue-200' : 'bg-gray-50 border-gray-200'}`}
                      >
                        <div className="mt-0.5">
                          {isChecked ? <CheckCircle2 className="w-5 h-5 text-blue-600" /> : <Square className="w-5 h-5 text-gray-400" />}
                        </div>
                        <div>
                          <div className={`text-xs font-bold ${isChecked ? 'text-blue-950' : 'text-gray-700'}`}>{item.label}</div>
                          <div className="text-[11px] text-gray-500 mt-0.5 leading-relaxed">{item.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-gray-900 uppercase tracking-tight">Checklist de Seguridad y Gobernanza</h3>
                    <p className="text-xs text-gray-500">Obligatorio según las bases del Reto IA Grupo Prosur.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { key: 'no_hardcoded_keys', label: 'Sin Credenciales en Código', desc: 'No existen API Keys, contraseñas o tokens expuestos en repositorios públicos.' },
                    { key: 'no_pii_public_models', label: 'Protección de Datos Confidenciales', desc: 'No se envían datos bancarios ni secretos de negocio a modelos públicos sin anonimizar.' },
                    { key: 'human_in_the_loop', label: 'Protocolo Human-in-the-Loop', desc: 'Las decisiones sensibles de negocio cuentan con validación y supervisión humana.' },
                    { key: 'ip_compliance', label: 'Uso de Licencias Autorizadas', desc: 'Todas las librerías y modelos cuentan con licencias permisivas comerciales.' }
                  ].map(item => {
                    const isChecked = Boolean(project?.securityChecks && project.securityChecks[item.key]);
                    return (
                      <div 
                        key={item.key} 
                        onClick={() => {
                          setProject({
                            ...project,
                            securityChecks: {
                              ...(project?.securityChecks || {}),
                              [item.key]: !isChecked
                            }
                          });
                          setHasUnsavedChanges(true);
                        }}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${isChecked ? 'bg-red-50/40 border-red-200' : 'bg-gray-50 border-gray-200'}`}
                      >
                        <div className="mt-0.5">
                          {isChecked ? <CheckCircle2 className="w-5 h-5 text-red-600" /> : <Square className="w-5 h-5 text-gray-400" />}
                        </div>
                        <div>
                          <div className={`text-xs font-bold ${isChecked ? 'text-red-950' : 'text-gray-700'}`}>{item.label}</div>
                          <div className="text-[11px] text-gray-500 mt-0.5 leading-relaxed">{item.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {activeTab === 'milestones' && (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight text-gray-900">
                    Cronograma de Avances y Bitácora
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Hitos oficiales del reto y registro de avances técnicos de tu equipo.
                  </p>
                </div>
              </div>

              <div className="relative border-l-2 border-gray-200 ml-4 pl-6 space-y-8">
                {(project?.milestones || []).map((m) => (
                  <div key={m.id} className="relative group">
                    <div 
                      onClick={() => {
                        setProject({
                          ...project,
                          milestones: (project?.milestones || []).map(item => 
                            item.id === m.id ? { ...item, completed: !item.completed } : item
                          )
                        });
                        setHasUnsavedChanges(true);
                      }}
                      className={`absolute -left-[35px] top-0 w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${m.completed ? 'bg-[#CC2027] border-[#CC2027] text-white' : 'bg-white border-gray-300 text-transparent group-hover:border-[#CC2027]'}`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>

                    <div className="bg-gray-50/70 p-5 rounded-2xl border border-gray-200/80">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h4 className="text-sm font-black text-gray-900">{m.title}</h4>
                        <span className="text-[10px] font-bold text-[#CC2027] bg-red-50 px-2.5 py-0.5 rounded-full border border-red-200/60">
                          {m.date}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-700 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#CC2027]" /> Registrar Avance o Hito Adicional
                </h3>
                <form onSubmit={handleAddMilestone} className="space-y-3">
                  <input 
                    type="text" 
                    placeholder="Título del Hito (Ej: Integración con base de datos de sucursales) *"
                    required
                    value={newMilestoneTitle} 
                    onChange={(e) => setNewMilestoneTitle(e.target.value)}
                    className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#CC2027]"
                  />
                  <textarea 
                    rows={2}
                    placeholder="Detalles del avance técnico o pruebas realizadas..."
                    value={newMilestoneDesc} 
                    onChange={(e) => setNewMilestoneDesc(e.target.value)}
                    className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#CC2027]"
                  />
                  <div className="flex justify-end">
                    <button 
                      type="submit"
                      className="px-5 py-2.5 bg-[#CC2027] hover:bg-[#b01b21] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                    >
                      Añadir Avance a la Bitácora
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'evidences' && (() => {
            const allEvidences = project.evidences || [];
            const imageEvidences = allEvidences.filter(e => e.type === 'image');
            const fileEvidences = allEvidences.filter(e => e.type !== 'image');
            const formatSize = (bytes?: number) => {
              if (!bytes) return '';
              if (bytes < 1024) return `${bytes} B`;
              if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
              return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
            };

            return (
              <div className="space-y-8">
                {/* Tarjeta de carga de evidencias (imágenes, archivos y comentarios) */}
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <ImageIcon className="w-5 h-5 text-[#CC2027]" />
                        <span>Evidencias, Capturas y Archivos</span>
                      </h2>
                      <p className="text-xs text-gray-500 mt-1">
                        Sube capturas de pantalla, fotografías del sistema en operación, PDFs, hojas de cálculo o documentos de respaldo y añade comentarios explicativos.
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg shrink-0">
                      {allEvidences.length} {allEvidences.length === 1 ? 'evidencia' : 'evidencias'}
                    </span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                      Comentario o descripción de la evidencia (opcional)
                    </label>
                    <textarea
                      rows={2}
                      value={evidenceCommentInput}
                      onChange={(e) => setEvidenceCommentInput(e.target.value)}
                      placeholder="Ej: Captura del dashboard en producción mostrando reducción del 45% en tiempos de captura..."
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#CC2027] transition-all resize-none"
                    />
                  </div>

                  <label
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleUploadEvidences(e.dataTransfer.files);
                    }}
                    className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
                      isUploadingEvidence
                        ? 'border-red-300 bg-red-50/40'
                        : 'border-gray-300 hover:border-[#CC2027] bg-gray-50/60 hover:bg-red-50/20'
                    }`}
                  >
                    <input
                      type="file"
                      multiple
                      accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.txt,.zip"
                      className="hidden"
                      disabled={isUploadingEvidence}
                      onChange={(e) => {
                        handleUploadEvidences(e.target.files);
                        e.target.value = '';
                      }}
                    />
                    <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 text-[#CC2027] flex items-center justify-center mb-3">
                      <Upload className={`w-6 h-6 ${isUploadingEvidence ? 'animate-bounce' : ''}`} />
                    </div>
                    <p className="text-sm font-bold text-gray-900">
                      {isUploadingEvidence ? 'Subiendo evidencias a la nube...' : 'Haz clic aquí o arrastra imágenes y archivos'}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      PNG, JPG, WEBP, PDF, Excel, Word, PowerPoint o ZIP · Máximo 20 MB por archivo (se guardan automáticamente)
                    </p>
                  </label>

                  {evidenceError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center justify-between gap-3">
                      <span>{evidenceError}</span>
                      <button type="button" onClick={() => setEvidenceError(null)} className="text-red-500 hover:text-red-700 cursor-pointer">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Galería de Imágenes */}
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-5">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#CC2027]" />
                      <span>Galería de Imágenes y Capturas ({imageEvidences.length})</span>
                    </h3>
                  </div>

                  {imageEvidences.length === 0 ? (
                    <div className="py-10 text-center text-xs text-gray-400">
                      Aún no has subido imágenes de evidencia para este proyecto.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {imageEvidences.map((ev) => (
                        <div key={ev.id} className="rounded-xl border border-gray-200 bg-gray-50/50 overflow-hidden flex flex-col justify-between group">
                          <div>
                            <div
                              onClick={() => setPreviewEvidence(ev)}
                              className="relative h-48 bg-gray-100 overflow-hidden cursor-pointer"
                            >
                              <img src={ev.url} alt={ev.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-lg bg-white/95 text-gray-900 text-xs font-bold shadow-sm flex items-center gap-1.5">
                                  <Eye className="w-3.5 h-3.5" /> Ver imagen
                                </span>
                              </div>
                            </div>

                            <div className="p-4 space-y-2.5">
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-xs font-bold text-gray-900 truncate" title={ev.name}>{ev.name}</span>
                                <span className="text-[10px] text-gray-400 shrink-0">{formatSize(ev.sizeBytes)}</span>
                              </div>

                              {editingEvidenceId === ev.id ? (
                                <div className="space-y-2">
                                  <textarea
                                    rows={2}
                                    value={editingEvidenceComment}
                                    onChange={(e) => setEditingEvidenceComment(e.target.value)}
                                    className="w-full p-2 rounded-lg border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#CC2027]"
                                    placeholder="Escribe un comentario..."
                                  />
                                  <div className="flex justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => setEditingEvidenceId(null)}
                                      className="px-2.5 py-1 rounded-md bg-gray-200 text-gray-700 text-[11px] font-semibold cursor-pointer"
                                    >
                                      Cancelar
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleSaveEvidenceComment(ev.id)}
                                      className="px-2.5 py-1 rounded-md bg-[#CC2027] text-white text-[11px] font-semibold cursor-pointer"
                                    >
                                      Guardar
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <p className="text-xs text-gray-600 leading-relaxed">
                                  {ev.comment || <span className="italic text-gray-400">Sin comentario</span>}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="px-4 py-2.5 border-t border-gray-200/80 bg-white flex items-center justify-between text-[11px] text-gray-500">
                            <span className="truncate max-w-[140px]">{ev.uploadedBy}</span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingEvidenceId(ev.id);
                                  setEditingEvidenceComment(ev.comment || '');
                                }}
                                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900 cursor-pointer"
                                title="Editar comentario"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <a
                                href={ev.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900"
                                title="Abrir en pestaña nueva"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </a>
                              <button
                                type="button"
                                onClick={() => handleDeleteEvidence(ev)}
                                className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 cursor-pointer"
                                title="Eliminar evidencia"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Archivos y Documentos Adjuntos */}
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-5">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 flex items-center gap-2">
                      <Paperclip className="w-4 h-4 text-[#CC2027]" />
                      <span>Archivos y Documentos Adjuntos ({fileEvidences.length})</span>
                    </h3>
                  </div>

                  {fileEvidences.length === 0 ? (
                    <div className="py-8 text-center text-xs text-gray-400">
                      Aún no has subido documentos o archivos de respaldo.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {fileEvidences.map((ev) => (
                        <div key={ev.id} className="p-4 rounded-xl border border-gray-200 bg-gray-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 text-[#CC2027] flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs sm:text-sm font-bold text-gray-900 truncate">{ev.name}</span>
                                <span className="text-[11px] text-gray-500">{formatSize(ev.sizeBytes)}</span>
                              </div>
                              {editingEvidenceId === ev.id ? (
                                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                                  <input
                                    type="text"
                                    value={editingEvidenceComment}
                                    onChange={(e) => setEditingEvidenceComment(e.target.value)}
                                    className="flex-1 px-3 py-1.5 rounded-lg border border-gray-300 text-xs bg-white focus:outline-none focus:border-[#CC2027]"
                                    placeholder="Comentario del archivo..."
                                  />
                                  <div className="flex gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => setEditingEvidenceId(null)}
                                      className="px-2.5 py-1 rounded-lg bg-gray-200 text-gray-700 text-xs font-semibold cursor-pointer"
                                    >
                                      Cancelar
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleSaveEvidenceComment(ev.id)}
                                      className="px-2.5 py-1 rounded-lg bg-[#CC2027] text-white text-xs font-semibold cursor-pointer"
                                    >
                                      Guardar
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <p className="text-xs text-gray-600">
                                  {ev.comment || <span className="italic text-gray-400">Sin comentario</span>}
                                </p>
                              )}
                              <div className="text-[11px] text-gray-400">
                                Subido por {ev.uploadedBy} · {new Date(ev.uploadedAt).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingEvidenceId(ev.id);
                                setEditingEvidenceComment(ev.comment || '');
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 hover:bg-gray-100 text-xs font-semibold text-gray-700 cursor-pointer flex items-center gap-1"
                            >
                              <Edit className="w-3.5 h-3.5" /> Comentar
                            </button>
                            <a
                              href={ev.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-black text-white text-xs font-semibold flex items-center gap-1.5"
                            >
                              <Download className="w-3.5 h-3.5" /> Descargar
                            </a>
                            <button
                              type="button"
                              onClick={() => handleDeleteEvidence(ev)}
                              className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 cursor-pointer"
                              title="Eliminar archivo"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {activeTab === 'demo' && (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#CC2027] mb-2">
                  <Video className="w-4 h-4" />
                  <span>Fase de Validación y Admisibilidad</span>
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight text-gray-900">
                  Agenda tu Demo de Validación Operativa
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                  Para que tu proyecto clasifique formalmente a la presentación final del <strong>Viernes 15 de Enero</strong>, deberás mostrar tu solución funcionando en vivo (30 minutos) ante el equipo de Mejora Continua de Grupo Prosur.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-700">Estado de tu Demo</h4>
                    {project.demoStatus === 'scheduled' && (
                      <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-[10px] font-black uppercase">
                        {getDemoCountdownInfo(project).label}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full shrink-0 ${
                      project.demoStatus === 'approved' ? 'bg-emerald-500' :
                      project.demoStatus === 'scheduled' ? 'bg-blue-600 animate-pulse' :
                      'bg-amber-500 animate-ping'
                    }`}></span>
                    <span className="text-sm font-black text-gray-900">
                      {project.demoStatus === 'approved' ? '¡Proyecto Aprobado para el Concurso del Viernes 15 de Enero!' :
                       project.demoStatus === 'scheduled' ? `Demo Confirmada: ${project.demoDate || formatDemoDateDisplay(project.demoIsoDate || '')}` :
                       project.demoStatus === 'adjustments' ? 'Requiere Ajustes — Reagenda tu validación' :
                       'Pendiente de agendar sesión de validación'}
                    </span>
                  </div>
                  {project.demoMeetingLink && (
                    <a
                      href={project.demoMeetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Enlace de videollamada guardado</span>
                    </a>
                  )}
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Asegúrate de tener listo el acceso a tu sistema, la comparativa Antes vs. Después y la asistencia de al menos un integrante de la empresa receptora.
                  </p>
                  <button
                    type="button"
                    onClick={requestDesktopNotifications}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                      notificationsEnabled
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-white hover:bg-gray-100 border-gray-200 text-gray-700'
                    }`}
                  >
                    {notificationsEnabled ? <BellRing className="w-3.5 h-3.5 text-emerald-600" /> : <Bell className="w-3.5 h-3.5 text-gray-500" />}
                    <span>{notificationsEnabled ? 'Recordatorio 1h Antes Activado' : 'Activar Recordatorio 1h Antes en Navegador'}</span>
                  </button>
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-br from-red-50 to-orange-50/50 border border-red-200 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded bg-red-100 text-[#CC2027] text-[10px] font-black uppercase tracking-wider mb-2">
                      Paso 1
                    </span>
                    <h4 className="text-xs font-black uppercase tracking-widest text-[#CC2027] mb-2">
                      Calendly de Mejora Continua
                    </h4>
                    <p className="text-xs text-gray-700 leading-relaxed mb-4">
                      Selecciona día y horario disponible directamente con la Gerencia de Mejora Continua y luego regístralo abajo en el Paso 2 para que aparezca en el portal:
                    </p>
                  </div>
                  <a 
                    href="https://calendly.com/gerencia-mejoracontinua-prosur/30min"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all"
                  >
                    <span>Abrir Agenda en Calendly</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Paso 2: Confirmar Fecha y Hora Agendada en el Portal */}
              <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-black uppercase tracking-wider mb-1">
                      Paso 2 — Obligatorio para reflejar tu cita
                    </span>
                    <h4 className="text-sm font-black text-blue-950 uppercase tracking-tight">
                      Confirma aquí la Fecha y Hora que apartaste en Calendly
                    </h4>
                    <p className="text-xs text-blue-900/80 mt-0.5">
                      Al confirmarla, tu presentación aparecerá inmediatamente en la Agenda Oficial del jurado y activarás el recordatorio 1 hora antes.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-blue-900 mb-1.5">
                      Fecha y Hora de tu Demo *
                    </label>
                    <input
                      type="datetime-local"
                      value={participantDemoIso}
                      onChange={(e) => setParticipantDemoIso(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-blue-200 bg-white text-xs font-semibold text-gray-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-blue-900 mb-1.5">
                      Enlace de Reunión (Meet / Teams / Zoom)
                    </label>
                    <input
                      type="url"
                      value={participantDemoLink}
                      onChange={(e) => setParticipantDemoLink(e.target.value)}
                      placeholder="https://meet.google.com/... (opcional)"
                      className="w-full p-2.5 rounded-xl border border-blue-200 bg-white text-xs text-gray-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-blue-900 mb-1.5">
                      Presentador / Notas
                    </label>
                    <input
                      type="text"
                      value={participantDemoNotes}
                      onChange={(e) => setParticipantDemoNotes(e.target.value)}
                      placeholder="Ej: Presenta Juan Pérez (Sistemas)"
                      className="w-full p-2.5 rounded-xl border border-blue-200 bg-white text-xs text-gray-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={isSavingDemo || !participantDemoIso}
                    onClick={async () => {
                      if (!participantDemoIso) return;
                      setIsSavingDemo(true);
                      try {
                        const formatted = formatDemoDateDisplay(participantDemoIso);
                        await handleQuickSaveDemo(
                          project,
                          {
                            demoStatus: project.demoStatus === 'approved' ? 'approved' : 'scheduled',
                            demoIsoDate: participantDemoIso,
                            demoDate: formatted,
                            demoMeetingLink: participantDemoLink.trim(),
                            demoNotes: participantDemoNotes.trim()
                          },
                          `¡Listo! Tu Demo ha quedado confirmada para: ${formatted}`
                        );
                        setHasUnsavedChanges(false);
                      } finally {
                        setIsSavingDemo(false);
                      }
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isSavingDemo ? 'Confirmando...' : 'Confirmar Fecha de Mi Demo'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* Modal de Evaluación del Jurado (Video + Scorecard 100 Puntos) */}
      {evaluatingProject && (() => {
        const companyObj = PARTICIPATING_COMPANIES.find(c => c.id === evaluatingProject.companyId) || PARTICIPATING_COMPANIES[0];
        const embedUrl = getYouTubeEmbedUrl(evaluatingProject.youtubeUrl || '');
        const totalScore =
          juryScoresDraft.economic +
          juryScoresDraft.efficiency +
          juryScoresDraft.functionality +
          juryScoresDraft.scalability +
          juryScoresDraft.connectivity;

        const criteria = [
          { key: 'economic' as const, label: 'Impacto Económico', max: 25, desc: 'Ahorro financiero o ingresos generados comprobables.' },
          { key: 'efficiency' as const, label: 'Eficiencia y Tiempos', max: 25, desc: 'Reducción de horas-persona o errores operativos.' },
          { key: 'functionality' as const, label: 'Funcionalidad en Operación', max: 20, desc: 'Solución operando en entorno real con usuarios.' },
          { key: 'scalability' as const, label: 'Escalabilidad Institucional', max: 20, desc: 'Replicabilidad en otras áreas o empresas del Grupo.' },
          { key: 'connectivity' as const, label: 'Conectividad e Integración', max: 10, desc: 'Integración limpia con fuentes de datos y sistemas.' },
        ];

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setEvaluatingProject(null)}>
            <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative" onClick={e => e.stopPropagation()}>
              {/* Header */}
              <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-gray-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={companyObj.logo} alt={companyObj.name} className="h-6 max-w-[90px] object-contain shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-black text-gray-900 truncate">{evaluatingProject.title}</h3>
                    <p className="text-[11px] text-gray-500">Evaluación Oficial del Jurado · Cat. {evaluatingProject.categoryId}</p>
                  </div>
                </div>
                <button
                  onClick={() => setEvaluatingProject(null)}
                  className="p-2 rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Columna Izquierda: Video + Evidencia */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-sm">
                    {embedUrl ? (
                      <iframe
                        src={embedUrl}
                        title={evaluatingProject.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : evaluatingProject.youtubeUrl ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white space-y-3">
                        <Video className="w-10 h-10 text-red-400" />
                        <a
                          href={evaluatingProject.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] text-white text-xs font-bold"
                        >
                          <Play className="w-4 h-4" />
                          <span>Abrir Video Externo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 space-y-2">
                        <Video className="w-10 h-10 text-gray-600" />
                        <span className="text-xs font-semibold">Sin video registrado</span>
                      </div>
                    )}
                  </div>

                  {evaluatingProject.verifiableMetrics && (
                    <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Métricas Comprobables (Antes vs. Después)
                      </span>
                      <p className="text-xs text-emerald-950 leading-relaxed">{evaluatingProject.verifiableMetrics}</p>
                    </div>
                  )}

                  {evaluatingProject.scope && (
                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-600">Alcance del Proyecto</span>
                      <p className="text-xs text-gray-700 leading-relaxed">{evaluatingProject.scope}</p>
                    </div>
                  )}

                  {(() => {
                    const evList = evaluatingProject.evidences || [];
                    const imgs = evList.filter(e => e.type === 'image');
                    const files = evList.filter(e => e.type !== 'image');
                    if (evList.length === 0) return null;
                    return (
                      <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-600 flex items-center gap-1.5">
                            <ImageIcon className="w-3.5 h-3.5 text-[#CC2027]" />
                            Evidencias y Archivos ({evList.length})
                          </span>
                        </div>

                        {imgs.length > 0 && (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                            {imgs.map(ev => (
                              <button
                                key={ev.id}
                                type="button"
                                onClick={() => setPreviewEvidence(ev)}
                                className="group text-left rounded-xl overflow-hidden border border-gray-200 bg-white hover:border-[#CC2027] transition-all cursor-pointer"
                              >
                                <div className="relative h-24 bg-gray-100 overflow-hidden">
                                  <img src={ev.url} alt={ev.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                                    <Eye className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                  </div>
                                </div>
                                {ev.comment && (
                                  <div className="px-2.5 py-1.5 text-[11px] text-gray-600 truncate" title={ev.comment}>
                                    {ev.comment}
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        )}

                        {files.length > 0 && (
                          <div className="space-y-1.5">
                            {files.map(ev => (
                              <a
                                key={ev.id}
                                href={ev.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 text-xs"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <Paperclip className="w-3.5 h-3.5 text-[#CC2027] shrink-0" />
                                  <div className="min-w-0">
                                    <div className="font-semibold text-gray-900 truncate">{ev.name}</div>
                                    {ev.comment && <div className="text-[11px] text-gray-500 truncate">{ev.comment}</div>}
                                  </div>
                                </div>
                                <Download className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  <div className="flex flex-wrap items-center gap-2">
                    {currentUser?.role === 'admin' && (
                      <button
                        type="button"
                        onClick={() => {
                          const target = evaluatingProject;
                          setEvaluatingProject(null);
                          openProjectSheet(target);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Ver ficha completa</span>
                      </button>
                    )}
                    {evaluatingProject.githubUrl && (
                      <a
                        href={evaluatingProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-gray-50 border border-gray-200 text-xs font-bold text-gray-700"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Repositorio GitHub</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Columna Derecha: Scorecard 100 Puntos (Solo Admin) o Resumen para Invitados */}
                {currentUser?.role === 'admin' ? (
                <div className="lg:col-span-5 bg-gray-50 rounded-2xl border border-gray-200 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Calificación Total</span>
                        <span className="text-2xl font-black text-gray-900">{totalScore} <span className="text-sm font-semibold text-gray-400">/ 100 pts</span></span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-black ${
                        totalScore >= 85 ? 'bg-emerald-100 text-emerald-800' :
                        totalScore >= 70 ? 'bg-blue-100 text-blue-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {totalScore >= 85 ? 'Sobresaliente' : totalScore >= 70 ? 'Competitivo' : 'En revisión'}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {criteria.map(c => (
                        <div key={c.key} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-gray-800">{c.label}</span>
                            <span className="font-mono font-black text-[#CC2027]">
                              {juryScoresDraft[c.key]} / {c.max}
                            </span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={c.max}
                            value={juryScoresDraft[c.key]}
                            onChange={(e) => setJuryScoresDraft({ ...juryScoresDraft, [c.key]: parseInt(e.target.value, 10) || 0 })}
                            className="w-full accent-[#CC2027] cursor-pointer"
                          />
                          <p className="text-[10px] text-gray-500">{c.desc}</p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Comentarios del Jurado
                      </label>
                      <textarea
                        rows={3}
                        value={juryCommentDraft}
                        onChange={(e) => setJuryCommentDraft(e.target.value)}
                        placeholder="Observaciones, fortalezas o recomendaciones para el equipo..."
                        className="w-full p-2.5 rounded-xl border border-gray-200 bg-white text-xs focus:outline-none focus:border-[#CC2027]"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEvaluatingProject(null)}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-gray-500 hover:text-gray-800 cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      disabled={isSavingJury}
                      onClick={async () => {
                        setIsSavingJury(true);
                        try {
                          await handleQuickSaveDemo(
                            evaluatingProject,
                            {
                              juryScores: juryScoresDraft,
                              juryTotal: totalScore,
                              juryComment: juryCommentDraft.trim(),
                              juryEvaluatedBy: currentUser?.name || currentUser?.email || 'Jurado',
                              juryEvaluatedAt: new Date().toISOString()
                            },
                            `¡Evaluación guardada! Calificación: ${totalScore}/100 pts.`
                          );
                          setEvaluatingProject(null);
                        } finally {
                          setIsSavingJury(false);
                        }
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider shadow-sm cursor-pointer"
                    >
                      {isSavingJury ? 'Guardando...' : 'Guardar Evaluación'}
                    </button>
                  </div>
                </div>
                ) : (
                  <div className="lg:col-span-5 bg-gray-50 rounded-2xl border border-gray-200 p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      <div className="pb-3 border-b border-gray-200">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">Finalista Oficial</span>
                        <h4 className="text-base font-black text-gray-900 mt-0.5">{companyObj.name}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Categoría {evaluatingProject.categoryId}</p>
                      </div>
                      {evaluatingProject.members && evaluatingProject.members.length > 0 && (
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-2">Equipo Participante</span>
                          <div className="flex flex-wrap gap-1.5">
                            {evaluatingProject.members.map(m => (
                              <span key={m.id} className="px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-gray-700">
                                {m.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setEvaluatingProject(null)}
                      className="w-full py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold cursor-pointer"
                    >
                      Cerrar
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Lightbox global de vista previa de imagen (Evidencias y Jurado/Invitados) */}
      {previewEvidence && (
        <div
          className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewEvidence(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-sm font-bold text-gray-900 truncate">{previewEvidence.name}</div>
                {previewEvidence.comment && (
                  <div className="text-xs text-gray-500 truncate">{previewEvidence.comment}</div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setPreviewEvidence(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-800 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-gray-950 flex items-center justify-center max-h-[75vh] overflow-auto">
              <img src={previewEvidence.url} alt={previewEvidence.name} className="max-h-[75vh] w-auto object-contain" />
            </div>
          </div>
        </div>
      )}

      {/* Modal de Edición de Proyecto / Usuario para Administrador */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setEditingProject(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative border-t-4 border-[#CC2027]" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setEditingProject(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Edit className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">Editar Proyecto / Registro</h3>
                <p className="text-xs text-gray-500">Panel de Administración Exclusivo</p>
              </div>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              handleUpdateProjectAdmin(editingProject);
            }} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Título del Proyecto *
                </label>
                <input 
                  type="text" 
                  required
                  value={editingProject.title || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#CC2027]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Empresa Asignada *
                  </label>
                  <select 
                    value={editingProject.companyId || 'prosur'}
                    onChange={(e) => setEditingProject({ ...editingProject, companyId: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#CC2027]"
                  >
                    {PARTICIPATING_COMPANIES.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Categoría *
                  </label>
                  <select 
                    value={editingProject.categoryId || 'A'}
                    onChange={(e) => setEditingProject({ ...editingProject, categoryId: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#CC2027]"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>Cat. {c.id}: {c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Alcance y Propuesta
                </label>
                <textarea 
                  rows={3}
                  value={editingProject.scope || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, scope: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-blue-600" />
                  Fuentes de Información que Alimentan la Plataforma
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {DATA_SOURCE_CATEGORIES.map(src => {
                    const isSelected = (editingProject.dataSourceTypes || []).includes(src.label);
                    return (
                      <button
                        type="button"
                        key={src.id}
                        onClick={() => {
                          const current = editingProject.dataSourceTypes || [];
                          const updated = isSelected 
                            ? current.filter(t => t !== src.label)
                            : [...current, src.label];
                          setEditingProject({ ...editingProject, dataSourceTypes: updated });
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                          isSelected 
                            ? 'bg-blue-50 border-blue-500 text-blue-800 font-semibold' 
                            : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {src.label}
                      </button>
                    );
                  })}
                </div>
                <textarea 
                  rows={2}
                  value={editingProject.dataSources || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, dataSources: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                  placeholder="Detalle de fuentes de datos (ERPs, APIs, hojas de cálculo, PDFs)..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Métricas Comprobables (Antes vs. Después)
                </label>
                <textarea 
                  rows={2}
                  value={editingProject.verifiableMetrics || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, verifiableMetrics: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Estado Demo
                  </label>
                  <select 
                    value={editingProject.demoStatus || 'pending'}
                    onChange={(e) => setEditingProject({ ...editingProject, demoStatus: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#CC2027]"
                  >
                    <option value="pending">Por Agendar</option>
                    <option value="scheduled">Agendada</option>
                    <option value="approved">Aprobado Viernes 15 de Enero</option>
                    <option value="adjustments">Requiere Ajustes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Fecha y Hora Exacta (para Orden y Alerta 1h Antes)
                  </label>
                  <input 
                    type="datetime-local"
                    value={editingProject.demoIsoDate || ''}
                    onChange={(e) => {
                      const iso = e.target.value;
                      setEditingProject({
                        ...editingProject,
                        demoIsoDate: iso,
                        demoDate: iso ? formatDemoDateDisplay(iso) : editingProject.demoDate,
                        demoStatus: iso && editingProject.demoStatus === 'pending' ? 'scheduled' : editingProject.demoStatus
                      });
                    }}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#CC2027]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Texto Visible de Fecha Demo
                  </label>
                  <input 
                    type="text"
                    value={editingProject.demoDate || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, demoDate: e.target.value })}
                    placeholder="Ej: 10 de Diciembre 11:00 AM"
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Enlace de Videollamada (Meet / Zoom / Teams)
                  </label>
                  <input 
                    type="url"
                    value={editingProject.demoMeetingLink || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, demoMeetingLink: e.target.value })}
                    placeholder="https://meet.google.com/..."
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Notas de la Presentación
                </label>
                <input 
                  type="text"
                  value={editingProject.demoNotes || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, demoNotes: e.target.value })}
                  placeholder="Ej: Presenta equipo de Sistemas CHESA"
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                />
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-gray-800 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL PARA EDICIÓN DE INTEGRANTE */}
      {editingMember && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-red-50 text-[#CC2027] flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-gray-900">
                    Editar Datos del Integrante
                  </h3>
                  <p className="text-[11px] text-gray-500">Actualiza la información para la acreditación oficial</p>
                </div>
              </div>
              <button 
                onClick={() => setEditingMember(null)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleUpdateMember(editingMember);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Nombre Completo *
                </label>
                <input 
                  type="text" 
                  required
                  value={editingMember.name}
                  onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                  placeholder="Nombre y Apellidos"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Rol en el Proyecto *
                  </label>
                  <input 
                    type="text" 
                    required
                    value={editingMember.role}
                    onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                    placeholder="Ej: Líder, Desarrollador, Analista"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Empresa
                  </label>
                  <select 
                    value={editingMember.company || 'prosur'}
                    onChange={(e) => setEditingMember({ ...editingMember, company: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#CC2027]"
                  >
                    {PARTICIPATING_COMPANIES.filter(c => c.id !== 'multiempresa').map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Correo Institucional
                  </label>
                  <input 
                    type="email" 
                    value={editingMember.email || ''}
                    onChange={(e) => setEditingMember({ ...editingMember, email: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                    placeholder="correo@empresa.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Teléfono / WhatsApp *
                  </label>
                  <input 
                    type="tel" 
                    value={editingMember.phone || ''}
                    onChange={(e) => setEditingMember({ ...editingMember, phone: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                    placeholder="Ej: 999 123 4567"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
                >
                  Actualizar Integrante
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal para Inscribir Nuevo Proyecto Adicional */}
      {showNewProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-[#CC2027]">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-base">Inscribir Nuevo Proyecto</h3>
                  <p className="text-xs text-gray-500">Registra un proyecto adicional bajo tu misma cuenta</p>
                </div>
              </div>
              <button 
                onClick={() => !isCreatingProject && setShowNewProjectModal(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAdditionalProject} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Nombre o Título del Proyecto *
                </label>
                <input 
                  type="text" 
                  required
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                  placeholder="Ej: Automatización de Conciliación Bancaria con IA"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Categoría del Reto IA *
                </label>
                <select 
                  value={newProjCategory}
                  onChange={(e) => setNewProjCategory(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#CC2027]"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat.id} value={cat.id}>
                      Categoría {cat.id}: {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Empresa donde implementarás la mejora *
                </label>
                <select 
                  value={newProjCompany}
                  onChange={(e) => setNewProjCompany(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#CC2027]"
                >
                  {PARTICIPATING_COMPANIES.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} - {c.subtitle}
                    </option>
                  ))}
                </select>
              </div>

              {newProjCompany === 'multiempresa' && (
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-900">
                      Empresas Participantes
                    </span>
                    <span className="text-[10px] font-semibold text-gray-500 bg-white px-2 py-0.5 rounded-md border border-gray-200">
                      {newProjTargetCompanies.length} elegidas
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {PARTICIPATING_COMPANIES.filter(c => !['otros', 'multiempresa'].includes(c.id)).map(c => {
                      const checked = newProjTargetCompanies.includes(c.id);
                      return (
                        <label 
                          key={c.id} 
                          className={`flex items-center gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-all ${
                            checked 
                              ? 'bg-white border-[#CC2027] text-gray-900 font-bold shadow-2xs' 
                              : 'bg-white/80 hover:bg-white border-gray-200 text-gray-600'
                          }`}
                        >
                          <input 
                            type="checkbox" 
                            checked={checked} 
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewProjTargetCompanies([...newProjTargetCompanies, c.id]);
                              } else {
                                setNewProjTargetCompanies(newProjTargetCompanies.filter(id => id !== c.id));
                              }
                            }}
                            className="w-3.5 h-3.5 rounded text-[#CC2027] focus:ring-[#CC2027] border-gray-300 cursor-pointer"
                          />
                          <span className="truncate">{c.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Alcance / Objetivo General (Opcional)
                </label>
                <textarea 
                  rows={3}
                  value={newProjScope}
                  onChange={(e) => setNewProjScope(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                  placeholder="Describe brevemente la meta del proyecto..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-blue-600" />
                  Fuentes de Información que Alimentan la Plataforma (Opcional)
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {DATA_SOURCE_CATEGORIES.map(src => {
                    const isSelected = newProjDataSourceTypes.includes(src.label);
                    return (
                      <button
                        type="button"
                        key={src.id}
                        onClick={() => {
                          setNewProjDataSourceTypes(prev => 
                            isSelected ? prev.filter(t => t !== src.label) : [...prev, src.label]
                          );
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                          isSelected 
                            ? 'bg-blue-50 border-blue-500 text-blue-800 font-semibold' 
                            : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {src.label}
                      </button>
                    );
                  })}
                </div>
                <textarea 
                  rows={2}
                  value={newProjDataSources}
                  onChange={(e) => setNewProjDataSources(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#CC2027]"
                  placeholder="Ej: Base de datos Microsip, reportes de Excel, manuales PDF..."
                />
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
                <button 
                  type="button"
                  disabled={isCreatingProject}
                  onClick={() => setShowNewProjectModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  disabled={isCreatingProject}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#CC2027] hover:bg-[#b01b21] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
                >
                  {isCreatingProject ? (
                    <span>Registrando...</span>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Crear Proyecto</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
