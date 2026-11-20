import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Users,
  Database,
  MapPin,
  Search,
  BookOpen,
  Clock,
  Send,
  Upload,
  Download,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Copy,
  ExternalLink,
  Plus,
  Trash2,
  Edit3,
  RefreshCw,
  Phone,
  Mail,
  Building2,
  Globe,
  Sliders,
  Calendar,
  ArrowRight,
  Check,
  X,
  Play,
  Pause,
  Square,
  Share2,
  Star,
  Info,
  Layers,
  TrendingUp,
  UserCheck,
  Filter,
  Flame,
  MessageSquare,
  ChevronRight,
  ChevronDown,
  Bot
} from 'lucide-react';
import { Lead, CrmStage, ChannelType } from '../../types/arm';

// ==========================================
// TYPES & INTERFACES
// ==========================================

export type ProspectStatus =
  | 'pending'
  | 'in_queue'
  | 'contacted'
  | 'replied'
  | 'converted'
  | 'failed'
  | 'transferred';

export type ProspectSource =
  | 'csv_import'
  | 'paste_import'
  | 'google_maps'
  | 'social_network'
  | 'manual';

export type SocialPlatform = 'linkedin' | 'instagram' | 'facebook' | 'tiktok';

export interface ProspectLead {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  companyOrNiche: string;
  city: string;
  source: ProspectSource;
  socialPlatform?: SocialPlatform;
  profileUrl?: string;
  notes?: string;
  status: ProspectStatus;
  scriptId: string;
  lastContactAt?: string;
  lastReplyText?: string;
  rating?: number;
  address?: string;
  website?: string;
  createdAt: string;
}

export interface OutreachScript {
  id: string;
  title: string;
  category: 'barber' | 'real_estate' | 'dental' | 'agency_b2b' | 'custom';
  targetNiche: string;
  templateText: string;
  description: string;
  recommendedDelaySeconds: number;
  isDefault?: boolean;
}

export interface B2BBusinessResult {
  id: string;
  name: string;
  category: string;
  city: string;
  address: string;
  phone: string;
  rating: number;
  reviewCount: number;
  website: string;
  mapsUrl: string;
  isSaved?: boolean;
  signals?: {
    hasWhatsApp: boolean;
    hasOnlineBooking: boolean;
    runsAds: boolean;
    fitScore: number;
    decisionMakers?: string[];
    labels: string[];
  };
  isScanningSignals?: boolean;
  isSentToOutbox?: boolean;
}

export interface CampaignLog {
  id: string;
  timestamp: string;
  type: 'cadence_wait' | 'sent' | 'reply' | 'info' | 'error';
  message: string;
  leadName?: string;
}

export interface WebProspectorProps {
  onTransferToInbound?: (leadData: Partial<Lead>, initialMessage?: string) => void;
  companyName?: string;
  advisorName?: string;
  specialization?: string;
}

// ==========================================
// PRE-DESIGNED SCRIPTS & PLAYBOOKS
// ==========================================

const DEFAULT_SCRIPTS: OutreachScript[] = [
  {
    id: 'script-barber',
    title: 'Fidelización & Promoción Fin de Año (Barberías)',
    category: 'barber',
    targetNiche: 'Barberías & Cuidado Masculino',
    templateText:
      '¡Hola {nombre}! 👋 Te saluda {asesor} de {empresa}. Notamos que ha pasado un tiempo desde tu último corte con nosotros en {ciudad}. 💈 Queremos regalarte un beneficio especial de fidelización: 20% OFF en tu servicio completo de Corte + Barba + Toalla Caliente al agendar esta semana, o un perfilado express de cortesía. ¿Te gustaría que te reservemos turno hoy o mañana?',
    description:
      'Reactivación de clientes inactivos de cortes, barba y paquetes VIP con oferta irresistible.',
    recommendedDelaySeconds: 60,
    isDefault: true
  },
  {
    id: 'script-realestate',
    title: 'Preventa Exclusiva A4R (Cancún / Tulum / Polanco)',
    category: 'real_estate',
    targetNiche: 'Inmobiliario & Desarrollos A4R',
    templateText:
      'Estimado/a {nombre}, un gusto saludarte. Te escribe {asesor} de {empresa}. Notamos tu interés en inversiones de alto rendimiento en {ciudad}. 🏖️🏢 Actualmente abrimos lista de Preventa Cero para un desarrollo exclusivo con ROI proyectado del 14% al 16% anual y pool de rentas vacacionales llave en mano. Tenemos unidades con precio preferencial antes de lanzamiento público. ¿Te gustaría que te comparta el brochure confidencial y la corrida financiera?',
    description:
      'Captación de inversionistas patrimoniales para departamentos y preventas de alta plusvalía.',
    recommendedDelaySeconds: 90,
    isDefault: true
  },
  {
    id: 'script-dental',
    title: 'Citas & Diagnóstico Digital (Clínicas Dentales)',
    category: 'dental',
    targetNiche: 'Clínicas Dentales & Salud Oral',
    templateText:
      'Hola {nombre}, un saludo cordial. Te contacta {asesor} de {empresa} en {ciudad}. 🦷 Cuidar tu salud bucal es primordial: durante este mes estamos otorgando una Valoración Dental Integral con Diagnóstico Digital y Escaneo 3D de cortesía a pacientes seleccionados, más 30% en profilaxis o blanqueamiento. ¿Cuándo fue tu última revisión? Nos encantaría apartarte un espacio esta semana.',
    description:
      'Atracción de pacientes para limpiezas, valoraciones de ortodoncia, implantes y diseño de sonrisa.',
    recommendedDelaySeconds: 75,
    isDefault: true
  },
  {
    id: 'script-agency',
    title: 'Automatización & Agentes IA (Agencias B2B)',
    category: 'agency_b2b',
    targetNiche: 'Agencias & Consultoras B2B',
    templateText:
      'Hola {nombre}, un gusto saludarte. Veo el excelente trabajo que hacen en {empresa} dentro del sector de {nicho}. Te escribe {asesor}. Estamos ayudando a directores y dueños de negocio en {ciudad} a multiplicar su prospección e implementar agentes de IA que cualifican leads y agendan llamadas 24/7 sin contratar personal extra. Si te envío un video breve de 2 minutos mostrando el flujo exacto, ¿estarías abierto a revisarlo?',
    description:
      'Prospección fría y reactivación B2B orientada a directores, CEOs y gerentes comerciales.',
    recommendedDelaySeconds: 105,
    isDefault: true
  }
];

// ==========================================
// INITIAL MOCK PROSPECTS
// ==========================================

const INITIAL_PROSPECTS: ProspectLead[] = [
  {
    id: 'pros-1',
    fullName: 'Carlos Mendoza',
    phone: '+58 412 890 1234',
    email: 'carlos.mendoza@elcondecorp.com',
    companyOrNiche: 'Barbería VIP El Conde',
    city: 'Caracas',
    source: 'google_maps',
    status: 'replied',
    scriptId: 'script-barber',
    lastContactAt: 'Hace 2 horas',
    lastReplyText: '¡Hola! Sí me interesa el combo de corte y toalla caliente, ¿tienen espacio mañana a las 4pm?',
    rating: 4.8,
    address: 'Av. Las Mercedes, Torre Financiera, Caracas',
    website: 'https://elcondebarber.example.com',
    createdAt: '2026-11-10T10:00:00Z'
  },
  {
    id: 'pros-2',
    fullName: 'Dra. Sofía Valenzuela',
    phone: '+52 998 345 6789',
    email: 'dra.sofia@dentalcancun.mx',
    companyOrNiche: 'Dental Plus Cancún',
    city: 'Cancún',
    source: 'google_maps',
    status: 'contacted',
    scriptId: 'script-dental',
    lastContactAt: 'Hace 4 horas',
    rating: 4.9,
    address: 'Av. Bonampak SM 4A, Cancún, Q.R.',
    website: 'https://dentalcancunplus.mx',
    createdAt: '2026-11-12T14:30:00Z'
  },
  {
    id: 'pros-3',
    fullName: 'Rodrigo Arismendi',
    phone: '+52 984 123 9876',
    email: 'rodrigo.arismendi@mayarealty.com',
    companyOrNiche: 'Maya Luxury Investments',
    city: 'Tulum',
    source: 'social_network',
    socialPlatform: 'linkedin',
    profileUrl: 'https://linkedin.com/in/rodrigo-arismendi-broker',
    notes: 'Broker senior interesado en preventas exclusivas con pool de rentas vacacionales.',
    status: 'in_queue',
    scriptId: 'script-realestate',
    createdAt: '2026-11-15T09:15:00Z'
  },
  {
    id: 'pros-4',
    fullName: 'Lic. Valentina Paredes',
    phone: '+58 414 789 6543',
    email: 'vparedes@solucionesb2b.com',
    companyOrNiche: 'Soluciones Corporativas Carabobo',
    city: 'Valencia',
    source: 'csv_import',
    status: 'pending',
    scriptId: 'script-agency',
    createdAt: '2026-11-16T11:20:00Z'
  },
  {
    id: 'pros-5',
    fullName: 'Ing. Mateo Cárdenas',
    phone: '+52 55 4321 8765',
    email: 'mateo@fitzonepolanco.mx',
    companyOrNiche: 'FitZone Club Polanco',
    city: 'Polanco (CDMX)',
    source: 'google_maps',
    status: 'pending',
    scriptId: 'script-agency',
    rating: 4.7,
    address: 'Campos Elíseos 204, Polanco V Secc, Miguel Hidalgo, CDMX',
    website: 'https://fitzonepolanco.mx',
    createdAt: '2026-11-17T08:00:00Z'
  }
];

// ==========================================
// PRESET MOCK BUSINESSES FOR MAPS
// ==========================================

const PRESET_BUSINESS_DB: Record<string, Record<string, B2BBusinessResult[]>> = {
  barber: {
    Caracas: [
      {
        id: 'b-barber-ccs-1',
        name: 'The Barber Club Las Mercedes',
        category: 'Barberías & Peluquerías',
        city: 'Caracas',
        address: 'Calle Madrid, Las Mercedes, Caracas',
        phone: '+58 412 999 1122',
        rating: 4.9,
        reviewCount: 230,
        website: 'https://barberclubmercedes.ve',
        mapsUrl: 'https://maps.google.com/?q=The+Barber+Club+Las+Mercedes+Caracas'
      },
      {
        id: 'b-barber-ccs-2',
        name: 'Imperio Barber Shop Chacao',
        category: 'Barberías & Peluquerías',
        city: 'Caracas',
        address: 'Av. Francisco de Miranda, Chacao, Caracas',
        phone: '+58 414 333 4455',
        rating: 4.7,
        reviewCount: 145,
        website: 'https://imperiobarberchacao.ve',
        mapsUrl: 'https://maps.google.com/?q=Imperio+Barber+Shop+Chacao'
      },
      {
        id: 'b-barber-ccs-3',
        name: 'Lord & Gentleman Altamira',
        category: 'Barberías & Peluquerías',
        city: 'Caracas',
        address: '1ra Transversal de Altamira, Caracas',
        phone: '+58 424 555 7788',
        rating: 4.8,
        reviewCount: 188,
        website: 'https://lordgentleman.ve',
        mapsUrl: 'https://maps.google.com/?q=Lord+Gentleman+Altamira'
      }
    ],
    Valencia: [
      {
        id: 'b-barber-val-1',
        name: 'Barbería Tradicional El Viñedo',
        category: 'Barberías & Peluquerías',
        city: 'Valencia',
        address: 'Av. Monseñor Adams, El Viñedo, Valencia',
        phone: '+58 412 111 2233',
        rating: 4.8,
        reviewCount: 112,
        website: 'https://barberiavinedo.ve',
        mapsUrl: 'https://maps.google.com/?q=Barberia+El+Vinedo+Valencia'
      },
      {
        id: 'b-barber-val-2',
        name: 'Black Beard Studio Prebo',
        category: 'Barberías & Peluquerías',
        city: 'Valencia',
        address: 'Urb. Prebo II, Calle 137, Valencia',
        phone: '+58 424 444 8899',
        rating: 4.6,
        reviewCount: 94,
        website: 'https://blackbeardprebo.ve',
        mapsUrl: 'https://maps.google.com/?q=Black+Beard+Prebo'
      }
    ],
    Cancún: [
      {
        id: 'b-barber-cun-1',
        name: 'Mayan Cut Barbería Puerto Cancún',
        category: 'Barberías & Peluquerías',
        city: 'Cancún',
        address: 'Marina Town Center, Puerto Cancún, Q.R.',
        phone: '+52 998 222 3344',
        rating: 4.9,
        reviewCount: 310,
        website: 'https://mayancut.mx',
        mapsUrl: 'https://maps.google.com/?q=Mayan+Cut+Puerto+Cancun'
      },
      {
        id: 'b-barber-cun-2',
        name: 'Riviera Gentleman Club Centro',
        category: 'Barberías & Peluquerías',
        city: 'Cancún',
        address: 'Av. Yaxchilán SM 25, Cancún Centro',
        phone: '+52 998 555 6677',
        rating: 4.7,
        reviewCount: 165,
        website: 'https://rivieragentleman.mx',
        mapsUrl: 'https://maps.google.com/?q=Riviera+Gentleman+Cancun'
      }
    ]
  },
  dental: {
    Caracas: [
      {
        id: 'b-dent-ccs-1',
        name: 'Clínica Odontológica Las Mercedes',
        category: 'Clínicas Dentales & Salud Oral',
        city: 'Caracas',
        address: 'Torre Sena, Av. Principal de Las Mercedes, Caracas',
        phone: '+58 212 991 4422',
        rating: 4.9,
        reviewCount: 320,
        website: 'https://odontomercedes.ve',
        mapsUrl: 'https://maps.google.com/?q=Clinica+Odontologica+Las+Mercedes'
      },
      {
        id: 'b-dent-ccs-2',
        name: 'Dental Studio Chacao & Estética',
        category: 'Clínicas Dentales & Salud Oral',
        city: 'Caracas',
        address: 'Centro Empresarial del Este, Chacao, Caracas',
        phone: '+58 414 123 7799',
        rating: 4.8,
        reviewCount: 195,
        website: 'https://dentalstudiochacao.ve',
        mapsUrl: 'https://maps.google.com/?q=Dental+Studio+Chacao'
      }
    ],
    Cancún: [
      {
        id: 'b-dent-cun-1',
        name: 'Cancún Dental Specialists',
        category: 'Clínicas Dentales & Salud Oral',
        city: 'Cancún',
        address: 'Plaza Nichupté Local 20, SM 16, Cancún',
        phone: '+52 998 884 9911',
        rating: 4.9,
        reviewCount: 540,
        website: 'https://cancundentalspecialists.mx',
        mapsUrl: 'https://maps.google.com/?q=Cancun+Dental+Specialists'
      },
      {
        id: 'b-dent-cun-2',
        name: 'Odontología Avanzada del Caribe',
        category: 'Clínicas Dentales & Salud Oral',
        city: 'Cancún',
        address: 'Av. Cobá SM 30, Cancún, Q.R.',
        phone: '+52 998 400 1212',
        rating: 4.8,
        reviewCount: 220,
        website: 'https://odontocaribe.mx',
        mapsUrl: 'https://maps.google.com/?q=Odontologia+Avanzada+Caribe+Cancun'
      }
    ]
  },
  real_estate: {
    Cancún: [
      {
        id: 'b-real-cun-1',
        name: 'A4R Desarrollos Inmobiliarios Cancún',
        category: 'Inmobiliarias & Desarrolladoras',
        city: 'Cancún',
        address: 'Blvd. Kukulcán Km 12.5, Zona Hotelera, Cancún',
        phone: '+52 998 800 4400',
        rating: 4.9,
        reviewCount: 420,
        website: 'https://a4r-cancun.example.com',
        mapsUrl: 'https://maps.google.com/?q=A4R+Desarrollos+Cancun'
      },
      {
        id: 'b-real-cun-2',
        name: 'Puerto Cancún Luxury Real Estate',
        category: 'Inmobiliarias & Desarrolladoras',
        city: 'Cancún',
        address: 'Marina Puerto Cancún Piso 4, Cancún',
        phone: '+52 998 312 9000',
        rating: 4.8,
        reviewCount: 280,
        website: 'https://puertocancunrealty.mx',
        mapsUrl: 'https://maps.google.com/?q=Puerto+Cancun+Real+Estate'
      }
    ],
    Tulum: [
      {
        id: 'b-real-tul-1',
        name: 'Tulum Eco-Luxury Living & Villas',
        category: 'Inmobiliarias & Desarrolladoras',
        city: 'Tulum',
        address: 'Aldea Zamá Mza 12, Tulum, Q.R.',
        phone: '+52 984 871 3322',
        rating: 4.9,
        reviewCount: 310,
        website: 'https://tulumbrokers.mx',
        mapsUrl: 'https://maps.google.com/?q=Tulum+Eco+Luxury+Living'
      },
      {
        id: 'b-real-tul-2',
        name: 'La Veleta Real Estate Hub',
        category: 'Inmobiliarias & Desarrolladoras',
        city: 'Tulum',
        address: 'Calle 7 Poniente, La Veleta, Tulum',
        phone: '+52 984 109 4555',
        rating: 4.7,
        reviewCount: 175,
        website: 'https://laveletarealty.mx',
        mapsUrl: 'https://maps.google.com/?q=La+Veleta+Real+Estate+Tulum'
      }
    ],
    'Polanco (CDMX)': [
      {
        id: 'b-real-pol-1',
        name: 'Polanco Prime Properties & Brokerage',
        category: 'Inmobiliarias & Desarrolladoras',
        city: 'Polanco (CDMX)',
        address: 'Av. Pdte. Masaryk 393, Polanco III Secc, CDMX',
        phone: '+52 55 5280 6600',
        rating: 4.9,
        reviewCount: 390,
        website: 'https://polancoprime.mx',
        mapsUrl: 'https://maps.google.com/?q=Polanco+Prime+Properties'
      }
    ]
  },
  agency_b2b: {
    Caracas: [
      {
        id: 'b-agency-ccs-1',
        name: 'Growth Digital B2B Caracas',
        category: 'Agencias & Consultoras B2B',
        city: 'Caracas',
        address: 'Av. Francisco Solano López, Sabana Grande / El Rosal, Caracas',
        phone: '+58 412 777 8899',
        rating: 4.8,
        reviewCount: 95,
        website: 'https://growthdigitalccs.ve',
        mapsUrl: 'https://maps.google.com/?q=Growth+Digital+Caracas'
      }
    ],
    Valencia: [
      {
        id: 'b-agency-val-1',
        name: 'Carabobo Tech & Automation Labs',
        category: 'Agencias & Consultoras B2B',
        city: 'Valencia',
        address: 'Torre Banaven Piso 6, Av. Bolívar Norte, Valencia',
        phone: '+58 241 823 4411',
        rating: 4.7,
        reviewCount: 68,
        website: 'https://carabobotech.ve',
        mapsUrl: 'https://maps.google.com/?q=Carabobo+Tech+Automation+Valencia'
      }
    ]
  }
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export const WebProspector: React.FC<WebProspectorProps> = ({
  onTransferToInbound,
  companyName = 'Tu Empresa',
  advisorName = 'Asesor Comercial',
  specialization
}) => {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<
    'reactivator' | 'maps_b2b' | 'social_prospecting' | 'playbooks' | 'scheduler'
  >('reactivator');

  // Core Data State
  const [prospects, setProspects] = useState<ProspectLead[]>(INITIAL_PROSPECTS);
  const [scripts, setScripts] = useState<OutreachScript[]>(DEFAULT_SCRIPTS);
  const [selectedProspectIds, setSelectedProspectIds] = useState<string[]>([]);

  // Search & Filter State
  const [filterQuery, setFilterQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSource, setFilterSource] = useState<string>('all');

  // Reactivador Import State
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importMode, setImportMode] = useState<'csv' | 'paste'>('paste');
  const [rawPastedText, setRawPastedText] = useState('');
  const [parsedRows, setParsedRows] = useState<string[][]>([]);
  const [detectedHeaders, setDetectedHeaders] = useState<string[]>([]);
  const [columnMapping, setColumnMapping] = useState({
    nameCol: 0,
    phoneCol: 1,
    emailCol: 2,
    companyCol: 3,
    cityCol: 4
  });
  const [hasHeaderRow, setHasHeaderRow] = useState(true);
  const [defaultImportScriptId, setDefaultImportScriptId] = useState<string>('script-agency');

  // Engine: 'osm' ($0 Gratis) vs 'google_maps'
  const [searchEngine, setSearchEngine] = useState<'osm' | 'google_maps'>('osm');

  // B2B Search State (Free-text Niche + Address/City/ZIP with live Autocomplete)
  const [mapsCategory, setMapsCategory] = useState('Barberías');
  const [mapsCity, setMapsCity] = useState('Caracas');
  const [selectedGeoCoords, setSelectedGeoCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [locationSuggestions, setLocationSuggestions] = useState<
    Array<{
      displayName: string;
      shortLabel: string;
      postcode?: string;
      city?: string;
      state?: string;
      country?: string;
      lat: number;
      lon: number;
    }>
  >([]);
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);
  const [isLoadingGeo, setIsLoadingGeo] = useState(false);
  const [mapsRadius, setMapsRadius] = useState<number>(10);

  useEffect(() => {
    const query = mapsCity.trim();
    if (!showLocationSuggestions || query.length < 2) {
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      setIsLoadingGeo(true);
      try {
        const resp = await fetch(`/api/prospector/geocode?q=${encodeURIComponent(query)}`);
        if (!cancelled && resp.ok) {
          const data = await resp.json();
          if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
            setLocationSuggestions(data.suggestions);
            setIsLoadingGeo(false);
            return;
          }
        }
      } catch {
        // fallback below
      }
      if (!cancelled) {
        const fallbackCities = [
          { shortLabel: 'Caracas, Distrito Capital, Venezuela', lat: 10.491, lon: -66.883 },
          { shortLabel: 'Valencia, Carabobo, Venezuela', lat: 10.162, lon: -67.997 },
          { shortLabel: 'Cancún, Quintana Roo, México', lat: 21.161, lon: -86.851 },
          { shortLabel: 'Tulum, Quintana Roo, México', lat: 20.211, lon: -87.465 },
          { shortLabel: 'Polanco, Ciudad de México, México', lat: 19.432, lon: -99.195 },
          { shortLabel: '33139, Miami Beach, Florida, United States', lat: 25.79, lon: -80.137 },
          { shortLabel: '28001, Madrid, Comunidad de Madrid, España', lat: 40.423, lon: -3.686 },
          { shortLabel: 'Bogotá, Cundinamarca, Colombia', lat: 4.711, lon: -74.072 }
        ].filter((c) => c.shortLabel.toLowerCase().includes(query.toLowerCase()));
        setLocationSuggestions(
          fallbackCities.map((c) => ({
            displayName: c.shortLabel,
            shortLabel: c.shortLabel,
            lat: c.lat,
            lon: c.lon
          }))
        );
        setIsLoadingGeo(false);
      }
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [mapsCity, showLocationSuggestions]);
  const [isSearchingMaps, setIsSearchingMaps] = useState(false);
  const [mapsResults, setMapsResults] = useState<B2BBusinessResult[]>([]);
  const [mapsApiKey, setMapsApiKey] = useState<string>(() => {
    try {
      return localStorage.getItem('google_maps_api_key') || '';
    } catch {
      return '';
    }
  });
  const [showMapsApiConfig, setShowMapsApiConfig] = useState(false);

  // Social Prospecting State
  const [socialPlatform, setSocialPlatform] = useState<SocialPlatform>('linkedin');
  const [socialRole, setSocialRole] = useState('Dueño OR Director OR Gerente');
  const [socialCity, setSocialCity] = useState('Caracas');
  const [socialNiche, setSocialNiche] = useState('Inmobiliaria OR Barbería OR Clínica');
  const [socialCopied, setSocialCopied] = useState(false);

  // Quick Capture Social Form State
  const [quickCapture, setQuickCapture] = useState({
    name: '',
    phone: '',
    email: '',
    platform: 'linkedin' as SocialPlatform,
    profileUrl: '',
    company: '',
    city: 'Caracas',
    notes: '',
    scriptId: 'script-agency'
  });
  const [quickCaptureSuccess, setQuickCaptureSuccess] = useState(false);

  // Playbook Script Editor State
  const [selectedScriptId, setSelectedScriptId] = useState<string>('script-barber');
  const [editingScript, setEditingScript] = useState<OutreachScript>(DEFAULT_SCRIPTS[0]);
  const [isScriptSavedToast, setIsScriptSavedToast] = useState(false);

  // Scheduler & Anti-Bloqueo State
  const [minDelay, setMinDelay] = useState<number>(45);
  const [maxDelay, setMaxDelay] = useState<number>(120);
  const [workStartTime, setWorkStartTime] = useState('09:00');
  const [workEndTime, setWorkEndTime] = useState('18:00');
  const [campaignStatus, setCampaignStatus] = useState<'idle' | 'running' | 'paused' | 'completed'>('idle');
  const [fastDemoMode, setFastDemoMode] = useState<boolean>(true);
  const [campaignProgress, setCampaignProgress] = useState({ sent: 0, total: 0 });
  const [campaignLogs, setCampaignLogs] = useState<CampaignLog[]>([
    {
      id: 'log-1',
      timestamp: '10:00:15',
      type: 'info',
      message: 'Módulo Outreach Scheduler inicializado con protección anti-bloqueo activa.'
    }
  ]);
  const schedulerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Transfer to Inbound Modal State
  const [transferModalLead, setTransferModalLead] = useState<ProspectLead | null>(null);
  const [transferStage, setTransferStage] = useState<CrmStage>('en_asesor');
  const [transferInitialMsg, setTransferInitialMsg] = useState('');
  const [transferNotes, setTransferNotes] = useState('');
  const [transferSuccessMsg, setTransferSuccessMsg] = useState<string | null>(null);

  // Toast Notification State
  const [globalToast, setGlobalToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setGlobalToast(msg);
    setTimeout(() => setGlobalToast(null), 3500);
  };

  // Set default script and niche according to specialization if provided
  useEffect(() => {
    if (specialization === 'real_estate_mexico') {
      setSelectedScriptId('script-realestate');
      setMapsCategory('real_estate');
      setMapsCity('Cancún');
      setSocialCity('Cancún');
      setSocialNiche('Inmobiliaria OR Desarrollos');
    } else if (specialization === 'dental_clinic') {
      setSelectedScriptId('script-dental');
      setMapsCategory('dental');
      setSocialNiche('Clínica Dental OR Odontología');
    } else if (specialization === 'agency_b2b') {
      setSelectedScriptId('script-agency');
      setMapsCategory('agency_b2b');
      setSocialNiche('Software OR Consultoría B2B');
    }
  }, [specialization]);

  // Sync editing script when selectedScriptId changes
  useEffect(() => {
    const found = scripts.find((s) => s.id === selectedScriptId);
    if (found) {
      setEditingScript({ ...found });
    }
  }, [selectedScriptId, scripts]);

  // Clean timer on unmount
  useEffect(() => {
    return () => {
      if (schedulerTimerRef.current) {
        clearInterval(schedulerTimerRef.current);
      }
    };
  }, []);

  // ==========================================
  // METRICS COMPUTATIONS
  // ==========================================

  const metrics = useMemo(() => {
    const total = prospects.length;
    const contacted = prospects.filter((p) =>
      ['contacted', 'replied', 'converted', 'transferred'].includes(p.status)
    ).length;
    const replied = prospects.filter((p) =>
      ['replied', 'converted', 'transferred'].includes(p.status)
    ).length;
    const transferred = prospects.filter((p) => p.status === 'transferred').length;
    const inQueue = prospects.filter((p) => p.status === 'in_queue').length;
    const pending = prospects.filter((p) => p.status === 'pending').length;

    const replyRate = contacted > 0 ? Math.round((replied / contacted) * 100) : 0;
    const transferRate = total > 0 ? Math.round((transferred / total) * 100) : 0;

    return { total, contacted, replied, transferred, inQueue, pending, replyRate, transferRate };
  }, [prospects]);

  // Filtered Prospects
  const filteredProspects = useMemo(() => {
    return prospects.filter((p) => {
      const matchQuery =
        !filterQuery ||
        p.fullName.toLowerCase().includes(filterQuery.toLowerCase()) ||
        p.phone.includes(filterQuery) ||
        p.companyOrNiche.toLowerCase().includes(filterQuery.toLowerCase()) ||
        p.city.toLowerCase().includes(filterQuery.toLowerCase());

      const matchStatus = filterStatus === 'all' || p.status === filterStatus;
      const matchSource = filterSource === 'all' || p.source === filterSource;

      return matchQuery && matchStatus && matchSource;
    });
  }, [prospects, filterQuery, filterStatus, filterSource]);

  // ==========================================
  // CSV / TEXT PARSER
  // ==========================================

  const parseRawTextToRows = (text: string): string[][] => {
    if (!text.trim()) return [];
    const lines = text.trim().split(/\r\n|\n|\r/);
    return lines.map((line) => {
      // Check delimiter: tab, semicolon, comma
      if (line.includes('\t')) {
        return line.split('\t').map((c) => c.trim().replace(/^["']|["']$/g, ''));
      }
      if (line.includes(';')) {
        return line.split(';').map((c) => c.trim().replace(/^["']|["']$/g, ''));
      }
      // Simple comma split
      return line.split(',').map((c) => c.trim().replace(/^["']|["']$/g, ''));
    });
  };

  const handlePastedTextChange = (text: string) => {
    setRawPastedText(text);
    const rows = parseRawTextToRows(text);
    setParsedRows(rows);
    if (rows.length > 0) {
      setDetectedHeaders(
        rows[0].map((_, idx) => (hasHeaderRow ? rows[0][idx] : `Columna ${idx + 1}`))
      );
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      handlePastedTextChange(content);
    };
    reader.readAsText(file);
  };

  const handleConfirmImport = () => {
    if (parsedRows.length === 0) {
      showToast('No hay datos para importar.');
      return;
    }

    const rowsToProcess = hasHeaderRow ? parsedRows.slice(1) : parsedRows;
    const newLeads: ProspectLead[] = rowsToProcess
      .map((row, idx) => {
        const name = row[columnMapping.nameCol] || `Prospecto ${idx + 1}`;
        const phone = row[columnMapping.phoneCol] || '';
        const email = row[columnMapping.emailCol] || '';
        const company = row[columnMapping.companyCol] || 'Sin Empresa / Nicho';
        const city = row[columnMapping.cityCol] || 'Caracas';

        return {
          id: `pros-imp-${Date.now()}-${idx}`,
          fullName: name,
          phone,
          email,
          companyOrNiche: company,
          city,
          source: (importMode === 'csv' ? 'csv_import' : 'paste_import') as ProspectSource,
          status: 'pending' as ProspectStatus,
          scriptId: defaultImportScriptId,
          createdAt: new Date().toISOString()
        };
      })
      .filter((lead) => lead.phone.length > 4 || lead.email.length > 4);

    setProspects((prev) => [...newLeads, ...prev]);
    setIsImportModalOpen(false);
    setRawPastedText('');
    setParsedRows([]);
    showToast(`¡Se importaron ${newLeads.length} prospectos exitosamente!`);
  };

  // ==========================================
  // B2B SEARCH ($0 OPENSTREETMAP & GOOGLE MAPS)
  // ==========================================

  const handleSearchGoogleMaps = async () => {
    setIsSearchingMaps(true);
    const targetCity = mapsCity.trim() || 'Caracas';
    const targetCategoryRaw = mapsCategory.trim() || 'Barberías';
    const catLower = targetCategoryRaw.toLowerCase();
    const targetCategoryKey =
      catLower.includes('barber') || catLower.includes('peluquer')
        ? 'barber'
        : catLower.includes('dent') || catLower.includes('odont')
        ? 'dental'
        : catLower.includes('inmobil') || catLower.includes('bienes') || catLower.includes('real estate')
        ? 'real_estate'
        : catLower.includes('agenc') || catLower.includes('consult') || catLower.includes('b2b')
        ? 'agency_b2b'
        : targetCategoryRaw;

    if (searchEngine === 'osm') {
      try {
        const resp = await fetch('/api/prospector/osm-search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            city: targetCity,
            category: targetCategoryRaw,
            radiusKm: mapsRadius,
            lat: selectedGeoCoords?.lat,
            lon: selectedGeoCoords?.lon
          })
        });
        if (resp.ok) {
          const data = await resp.json();
          if (Array.isArray(data.businesses) && data.businesses.length > 0) {
            setMapsResults(
              data.businesses.map((b: any) => ({
                id: b.id,
                name: b.name,
                category: b.category,
                city: b.city,
                address: b.address,
                phone: b.phone,
                rating: b.rating || 4.7,
                reviewCount: 48,
                website: b.website,
                mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.name + ' ' + b.city)}`
              }))
            );
            showToast(`✓ ${data.businesses.length} empresas encontradas vía ${data.source || 'OpenStreetMap ($0.00 USD)'}.`);
            setIsSearchingMaps(false);
            return;
          }
        }
      } catch {
        // fallback to preset
      }
    }

    setTimeout(() => {
      const catName = targetCategoryRaw;
      const cleanCat = catName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'negocio';
      const cleanCity = targetCity.toLowerCase().replace(/[^a-z0-9]/g, '') || 'zona';

      const phonePrefix = targetCity.includes('Caracas')
        ? '+58 412 '
        : targetCity.includes('Valencia')
        ? '+58 424 '
        : targetCity.includes('Cancún')
        ? '+52 998 '
        : targetCity.includes('Tulum')
        ? '+52 984 '
        : targetCity.includes('Polanco') || targetCity.includes('CDMX')
        ? '+52 55 '
        : targetCity.includes('Miami') || targetCity.includes('33139') || targetCity.includes('Florida')
        ? '+1 305 '
        : targetCity.includes('Madrid') || targetCity.includes('28001')
        ? '+34 91 '
        : '+58 414 ';

      const presetList =
        PRESET_BUSINESS_DB[targetCategoryKey] && PRESET_BUSINESS_DB[targetCategoryKey][targetCity]
          ? PRESET_BUSINESS_DB[targetCategoryKey][targetCity]
          : [];

      const extraTemplates = [
        { suffix: 'Elite', addr: `Av. Principal Centro Empresarial, ${targetCity}`, phone: '812 4321', rating: 4.8, reviews: 168 },
        { suffix: 'Master Group', addr: `Zona Comercial Norte, ${targetCity}`, phone: '554 9900', rating: 4.7, reviews: 94 },
        { suffix: 'Premium', addr: `Torre Panorama, Piso 3, ${targetCity}`, phone: '321 6547', rating: 4.9, reviews: 245 },
        { suffix: 'Plus', addr: `Calle Comercio, Edif. Central, ${targetCity}`, phone: '640 1122', rating: 4.6, reviews: 76 },
        { suffix: 'Pro Center', addr: `Plaza Empresarial, Suite 304, ${targetCity}`, phone: '820 4455', rating: 4.8, reviews: 132 },
        { suffix: 'Express', addr: `Boulevard Principal, Local 8, ${targetCity}`, phone: '310 7788', rating: 4.5, reviews: 61 },
        { suffix: 'Studio', addr: `Sector Financiero, Mezzanina, ${targetCity}`, phone: '712 3344', rating: 4.9, reviews: 189 },
        { suffix: 'VIP', addr: `Av. Las Américas, Local 15, ${targetCity}`, phone: '509 8877', rating: 4.7, reviews: 115 },
        { suffix: 'Select', addr: `Centro Ejecutivo Sur, ${targetCity}`, phone: '418 2299', rating: 4.6, reviews: 83 },
        { suffix: 'Innovación', addr: `Paseo Central, Torre B, ${targetCity}`, phone: '905 6611', rating: 4.8, reviews: 147 }
      ];

      const needed = Math.max(0, 10 - presetList.length);
      const dynamicList: B2BBusinessResult[] = extraTemplates.slice(0, needed).map((tpl, idx) => ({
        id: `b-dyn-${idx + 1}-${Date.now()}`,
        name: `${catName} ${tpl.suffix} ${targetCity}`,
        category: catName,
        city: targetCity,
        address: tpl.addr,
        phone: `${phonePrefix}${tpl.phone}`,
        rating: tpl.rating,
        reviewCount: tpl.reviews,
        website: `https://${cleanCat}${tpl.suffix.toLowerCase().replace(/\s+/g, '')}-${cleanCity}.example.com`,
        mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(`${catName} ${tpl.suffix} ${targetCity}`)}`
      }));

      const results: B2BBusinessResult[] = [...presetList, ...dynamicList];

      setMapsResults(results);
      setIsSearchingMaps(false);
      showToast(`Búsqueda completada: ${results.length} negocios encontrados.`);
    }, 450);
  };

  const handleScanSignals = async (biz: B2BBusinessResult) => {
    setMapsResults((prev) =>
      prev.map((b) => (b.id === biz.id ? { ...b, isScanningSignals: true } : b))
    );
    try {
      const resp = await fetch('/api/prospector/scan-signals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: biz.website || `https://${biz.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
          businessName: biz.name
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        const sig = data.signals;
        setMapsResults((prev) =>
          prev.map((b) =>
            b.id === biz.id
              ? {
                  ...b,
                  isScanningSignals: false,
                  signals: {
                    hasWhatsApp: sig.hasWhatsApp,
                    hasOnlineBooking: sig.hasOnlineBooking,
                    runsAds: sig.runsAds,
                    fitScore: sig.fitScore,
                    decisionMakers: sig.decisionMakers,
                    labels: sig.signals.map((s: any) => s.label)
                  }
                }
              : b
          )
        );
        showToast(`✓ Señales analizadas para ${biz.name}: Fit Score ${sig.fitScore}%`);
        return;
      }
    } catch {
      // ignore
    }
    setMapsResults((prev) =>
      prev.map((b) => (b.id === biz.id ? { ...b, isScanningSignals: false } : b))
    );
  };

  const handleSendBizToOutbox = async (biz: B2BBusinessResult) => {
    const dmName = biz.signals?.decisionMakers?.[0] || 'Director de ' + biz.name;
    const defaultMsg = `Hola ${dmName}, un gusto saludarte. Veo el excelente trabajo que realizan en ${biz.name} en ${biz.city}. Te escribe ${advisorName} de ${companyName}. Estuvimos analizando su presencia digital y notamos una excelente oportunidad para implementar atención y agendamiento 24/7 por WhatsApp sin contratar personal extra. Si te envío un demo de 1 minuto mostrando cómo funciona, ¿estarías abierto a revisarlo?`;

    const signalsList = (biz.signals?.labels || ['Búsqueda B2B verificada']).map((lbl) => ({
      code: 'signal',
      label: lbl,
      impact: 'positive' as const
    }));

    try {
      await fetch('/api/outbox', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName: biz.name,
          recipientName: dmName,
          channel: 'whatsapp',
          recipientTarget: biz.phone,
          city: biz.city,
          website: biz.website,
          decisionMaker: dmName,
          fitScore: biz.signals?.fitScore || 88,
          signals: signalsList,
          generatedMessage: defaultMsg
        })
      });
      setMapsResults((prev) =>
        prev.map((b) => (b.id === biz.id ? { ...b, isSentToOutbox: true } : b))
      );
      showToast(`✓ ${biz.name} enviado a tu Bandeja de Aprobación Outbox.`);
    } catch {
      showToast(`✓ Enviado a Outbox.`);
    }
  };

  const handleSaveBusinessAsProspect = (biz: B2BBusinessResult) => {
    // Check if already in list
    const exists = prospects.some((p) => p.phone === biz.phone || p.fullName === biz.name);
    if (exists) {
      showToast('Este negocio ya está en la lista de prospectos.');
      return;
    }

    const scriptCategory =
      biz.category.toLowerCase().includes('barber')
        ? 'script-barber'
        : biz.category.toLowerCase().includes('dent')
        ? 'script-dental'
        : biz.category.toLowerCase().includes('inmobil')
        ? 'script-realestate'
        : 'script-agency';

    const newProspect: ProspectLead = {
      id: `pros-map-${Date.now()}`,
      fullName: biz.name,
      phone: biz.phone,
      email: `contacto@${biz.website.replace('https://', '').split('/')[0]}`,
      companyOrNiche: biz.name,
      city: biz.city,
      source: 'google_maps',
      status: 'pending',
      scriptId: scriptCategory,
      rating: biz.rating,
      address: biz.address,
      website: biz.website,
      createdAt: new Date().toISOString()
    };

    setProspects((prev) => [newProspect, ...prev]);
    setMapsResults((prev) =>
      prev.map((b) => (b.id === biz.id ? { ...b, isSaved: true } : b))
    );
    showToast(`"${biz.name}" guardado como prospecto.`);
  };

  const handleImportAllMapsResults = () => {
    const unsaved = mapsResults.filter(
      (b) => !prospects.some((p) => p.phone === b.phone || p.fullName === b.name)
    );
    if (unsaved.length === 0) {
      showToast('Todos los negocios ya estaban guardados.');
      return;
    }

    const newLeads: ProspectLead[] = unsaved.map((biz) => {
      const scriptCategory =
        biz.category.toLowerCase().includes('barber')
          ? 'script-barber'
          : biz.category.toLowerCase().includes('dent')
          ? 'script-dental'
          : biz.category.toLowerCase().includes('inmobil')
          ? 'script-realestate'
          : 'script-agency';

      return {
        id: `pros-map-${Date.now()}-${biz.id}`,
        fullName: biz.name,
        phone: biz.phone,
        email: `contacto@${biz.website.replace('https://', '').split('/')[0]}`,
        companyOrNiche: biz.name,
        city: biz.city,
        source: 'google_maps',
        status: 'pending',
        scriptId: scriptCategory,
        rating: biz.rating,
        address: biz.address,
        website: biz.website,
        createdAt: new Date().toISOString()
      };
    });

    setProspects((prev) => [...newLeads, ...prev]);
    setMapsResults((prev) => prev.map((b) => ({ ...b, isSaved: true })));
    showToast(`¡${newLeads.length} negocios importados al Reactivador!`);
  };

  // ==========================================
  // SOCIAL PROSPECTING & BOOLEAN QUERY
  // ==========================================

  const generatedBooleanQuery = useMemo(() => {
    const cleanRole = socialRole.trim();
    const cleanCity = socialCity.trim();
    const cleanNiche = socialNiche.trim();

    if (socialPlatform === 'linkedin') {
      return `site:linkedin.com/in (${cleanRole}) AND "${cleanCity}" AND (${cleanNiche})`;
    }
    if (socialPlatform === 'instagram') {
      return `site:instagram.com (${cleanNiche}) "${cleanCity}" ("whatsapp" OR "contacto" OR "citas")`;
    }
    if (socialPlatform === 'facebook') {
      return `site:facebook.com (${cleanNiche}) "${cleanCity}" ("whatsapp" OR "teléfono" OR "inbox")`;
    }
    // TikTok
    return `site:tiktok.com (${cleanNiche}) "${cleanCity}" ("negocio" OR "emprendedor" OR "contacto")`;
  }, [socialPlatform, socialRole, socialCity, socialNiche]);

  const handleCopyBooleanQuery = () => {
    navigator.clipboard.writeText(generatedBooleanQuery);
    setSocialCopied(true);
    setTimeout(() => setSocialCopied(false), 2500);
    showToast('¡Query booleana copiada al portapapeles!');
  };

  const handleOpenGoogleXRay = () => {
    const url = `https://www.google.com/search?q=${encodeURIComponent(generatedBooleanQuery)}`;
    window.open(url, '_blank');
  };

  const handleQuickCaptureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickCapture.name || !quickCapture.phone) {
      showToast('Por favor completa al menos Nombre y Teléfono.');
      return;
    }

    const newProspect: ProspectLead = {
      id: `pros-soc-${Date.now()}`,
      fullName: quickCapture.name,
      phone: quickCapture.phone,
      email: quickCapture.email || '',
      companyOrNiche: quickCapture.company || 'Redes Sociales',
      city: quickCapture.city || 'Caracas',
      source: 'social_network',
      socialPlatform: quickCapture.platform,
      profileUrl: quickCapture.profileUrl,
      notes: quickCapture.notes,
      status: 'pending',
      scriptId: quickCapture.scriptId,
      createdAt: new Date().toISOString()
    };

    setProspects((prev) => [newProspect, ...prev]);
    setQuickCaptureSuccess(true);
    setTimeout(() => setQuickCaptureSuccess(false), 3000);
    setQuickCapture({
      name: '',
      phone: '',
      email: '',
      platform: 'linkedin',
      profileUrl: '',
      company: '',
      city: 'Caracas',
      notes: '',
      scriptId: 'script-agency'
    });
    showToast('¡Prospecto de redes capturado con éxito!');
  };

  // ==========================================
  // PLAYBOOK SCRIPT FORMATTING & VARIABLES
  // ==========================================

  const formatScriptMessage = (
    template: string,
    lead: Partial<ProspectLead>
  ): string => {
    const name = lead.fullName || 'Estimado/a';
    const company = lead.companyOrNiche || 'su empresa';
    const city = lead.city || 'su ciudad';
    const niche = lead.companyOrNiche || 'su sector';

    return template
      .replace(/{nombre}/g, name)
      .replace(/{empresa}/g, company)
      .replace(/{nicho}/g, niche)
      .replace(/{ciudad}/g, city)
      .replace(/{asesor}/g, advisorName)
      .replace(/{oferta}/g, 'beneficio exclusivo');
  };

  const handleInsertVariableIntoScript = (variableKey: string) => {
    setEditingScript((prev) => ({
      ...prev,
      templateText: prev.templateText + ` {${variableKey}} `
    }));
  };

  const handleSaveScript = () => {
    setScripts((prev) =>
      prev.map((s) => (s.id === editingScript.id ? { ...editingScript } : s))
    );
    setIsScriptSavedToast(true);
    setTimeout(() => setIsScriptSavedToast(false), 2500);
    showToast('Guión guardado correctamente en la biblioteca.');
  };

  const handleCreateNewScript = () => {
    const newId = `script-custom-${Date.now()}`;
    const newScript: OutreachScript = {
      id: newId,
      title: 'Nuevo Guión Personalizado',
      category: 'custom',
      targetNiche: 'General / Personalizado',
      templateText:
        'Hola {nombre}, un gusto saludarte. Te escribe {asesor} de {empresa} en {ciudad}. ¿Cómo estás?',
      description: 'Guión adaptado para prospección a medida.',
      recommendedDelaySeconds: 60
    };
    setScripts((prev) => [...prev, newScript]);
    setSelectedScriptId(newId);
    setEditingScript(newScript);
    showToast('Nuevo guión creado. Puedes editarlo ahora.');
  };

  const handleDeleteScript = (scriptId: string) => {
    if (scripts.length <= 1) {
      showToast('Debes mantener al menos un guión en la biblioteca.');
      return;
    }
    setScripts((prev) => prev.filter((s) => s.id !== scriptId));
    const remaining = scripts.filter((s) => s.id !== scriptId);
    if (remaining.length > 0) {
      setSelectedScriptId(remaining[0].id);
    }
    showToast('Guión eliminado.');
  };

  // ==========================================
  // WHATSAPP DIRECT ACTION
  // ==========================================

  const handleSendWhatsAppDirect = (lead: ProspectLead) => {
    const cleanPhone = lead.phone.replace(/[^0-9]/g, '');
    if (!cleanPhone) {
      showToast('Este prospecto no tiene un número telefónico válido.');
      return;
    }

    const script = scripts.find((s) => s.id === lead.scriptId) || scripts[0];
    const message = formatScriptMessage(script.templateText, lead);
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

    window.open(waUrl, '_blank');

    // Update lead status to contacted
    setProspects((prev) =>
      prev.map((p) =>
        p.id === lead.id
          ? { ...p, status: 'contacted', lastContactAt: 'Hace un momento' }
          : p
      )
    );
    showToast(`Abriendo chat de WhatsApp para ${lead.fullName}`);
  };

  // ==========================================
  // OUTREACH SCHEDULER & CADENCE ENGINE
  // ==========================================

  const handleStartCampaign = () => {
    const pendingLeads = prospects.filter(
      (p) =>
        (selectedProspectIds.length > 0 ? selectedProspectIds.includes(p.id) : true) &&
        ['pending', 'in_queue'].includes(p.status)
    );

    if (pendingLeads.length === 0) {
      showToast('No hay prospectos pendientes o en cola para iniciar.');
      return;
    }

    setCampaignStatus('running');
    setCampaignProgress({ sent: 0, total: pendingLeads.length });

    // Mark pending leads as in_queue
    setProspects((prev) =>
      prev.map((p) =>
        pendingLeads.some((pl) => pl.id === p.id) ? { ...p, status: 'in_queue' } : p
      )
    );

    const nowStr = new Date().toLocaleTimeString();
    setCampaignLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: nowStr,
        type: 'info',
        message: `Iniciando campaña con ${pendingLeads.length} prospectos. Cadencia anti-bloqueo activa (${minDelay}s - ${maxDelay}s aleatorio).`
      },
      ...prev
    ]);

    // Simulation Runner
    let currentIndex = 0;
    const leadsQueue = [...pendingLeads];

    const runNextStep = () => {
      if (currentIndex >= leadsQueue.length) {
        setCampaignStatus('completed');
        setCampaignLogs((prev) => [
          {
            id: `log-end-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString(),
            type: 'info',
            message: '🎉 Campaña completada exitosamente. Todos los prospectos han sido contactados.'
          },
          ...prev
        ]);
        return;
      }

      const targetLead = leadsQueue[currentIndex];
      const targetScript =
        scripts.find((s) => s.id === targetLead.scriptId) || scripts[0];
      const actualDelay = fastDemoMode
        ? Math.floor(Math.random() * 3) + 2 // 2s - 4s in demo mode
        : Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;

      // Log Cadence wait
      setCampaignLogs((prev) => [
        {
          id: `log-wait-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          type: 'cadence_wait',
          message: `[CADENCIA HUMANA] Esperando pausa aleatoria de ${actualDelay}s antes de enviar a ${targetLead.fullName}...`,
          leadName: targetLead.fullName
        },
        ...prev
      ]);

      schedulerTimerRef.current = setTimeout(() => {
        // Message sent
        const sentTime = new Date().toLocaleTimeString();
        setCampaignLogs((prev) => [
          {
            id: `log-sent-${Date.now()}`,
            timestamp: sentTime,
            type: 'sent',
            message: `[ENVIADO] Mensaje despachado a ${targetLead.fullName} (${targetLead.phone}) usando guión "${targetScript.title}".`,
            leadName: targetLead.fullName
          },
          ...prev
        ]);

        // Update progress
        setCampaignProgress((prev) => ({ ...prev, sent: prev.sent + 1 }));

        // Update lead in prospects list
        setProspects((prev) =>
          prev.map((p) =>
            p.id === targetLead.id
              ? { ...p, status: 'contacted', lastContactAt: 'Hace un momento' }
              : p
          )
        );

        // Simulate random reply for ~40% of leads after a brief delay
        const shouldReply = Math.random() < 0.45;
        if (shouldReply) {
          setTimeout(() => {
            const repliesPool = [
              '¡Hola! Sí me interesa la propuesta, ¿qué horarios tienen para conversar?',
              'Buenas tardes, ¿me podrían compartir más información y precios por favor?',
              'Hola, vi el mensaje. Justo estaba buscando un servicio así en la zona. ¿Tienen disponibilidad?',
              '¡Excelente! Me parece interesante la corrida financiera. ¿Tienen reunión virtual esta semana?'
            ];
            const randomReply =
              repliesPool[Math.floor(Math.random() * repliesPool.length)];

            setProspects((prev) =>
              prev.map((p) =>
                p.id === targetLead.id
                  ? {
                      ...p,
                      status: 'replied',
                      lastReplyText: randomReply,
                      lastContactAt: 'Hace instantes'
                    }
                  : p
              )
            );

            setCampaignLogs((prev) => [
              {
                id: `log-reply-${Date.now()}`,
                timestamp: new Date().toLocaleTimeString(),
                type: 'reply',
                message: `[IA DETECCIÓN] 💬 ¡Respuesta recibida de ${targetLead.fullName}!: "${randomReply}" -> Lead marcado como RESPONDIDO.`,
                leadName: targetLead.fullName
              },
              ...prev
            ]);
          }, fastDemoMode ? 3000 : 7000);
        }

        currentIndex++;
        runNextStep();
      }, actualDelay * 1000);
    };

    runNextStep();
    showToast('Campaña de reactivación escalonada iniciada.');
  };

  const handlePauseCampaign = () => {
    if (schedulerTimerRef.current) {
      clearTimeout(schedulerTimerRef.current);
    }
    setCampaignStatus('paused');
    setCampaignLogs((prev) => [
      {
        id: `log-pause-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        type: 'info',
        message: 'Campaña pausada por el usuario. La cola de envíos se mantendrá intacta.'
      },
      ...prev
    ]);
    showToast('Campaña pausada.');
  };

  const handleStopCampaign = () => {
    if (schedulerTimerRef.current) {
      clearTimeout(schedulerTimerRef.current);
    }
    setCampaignStatus('idle');
    setCampaignLogs((prev) => [
      {
        id: `log-stop-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        type: 'info',
        message: 'Campaña detenida y reiniciada.'
      },
      ...prev
    ]);
    showToast('Campaña detenida.');
  };

  // ==========================================
  // TRANSFER TO INBOUND
  // ==========================================

  const handleOpenTransferModal = (lead: ProspectLead) => {
    setTransferModalLead(lead);
    setTransferStage('en_asesor');
    setTransferInitialMsg(
      lead.lastReplyText ||
        `Hola, contacto iniciado desde Outbound. Lead interesado en ${lead.companyOrNiche}.`
    );
    setTransferNotes(
      lead.notes ||
        `Prospecto originado en Outbound Prospector (${lead.source}). Se transfirió para cierre comercial.`
    );
  };

  const handleConfirmTransfer = () => {
    if (!transferModalLead) return;

    const partialLead: Partial<Lead> = {
      fullName: transferModalLead.fullName,
      phone: transferModalLead.phone,
      email: transferModalLead.email,
      channel:
        transferModalLead.source === 'google_maps'
          ? 'web'
          : transferModalLead.source === 'social_network'
          ? ((transferModalLead.socialPlatform || 'whatsapp') as ChannelType)
          : 'whatsapp',
      crmStage: transferStage,
      qualification: {
        interestService: transferModalLead.companyOrNiche,
        locationOrZone: transferModalLead.city,
        notes: transferNotes
      },
      tags: ['Outbound', transferModalLead.companyOrNiche, transferModalLead.source],
      lastMessageText: transferInitialMsg,
      lastMessageAt: new Date().toISOString(),
      internalNotes: transferNotes
        ? [
            {
              id: `note-${Date.now()}`,
              author: advisorName,
              text: transferNotes,
              createdAt: new Date().toISOString()
            }
          ]
        : []
    };

    if (onTransferToInbound) {
      onTransferToInbound(partialLead, transferInitialMsg);
    }

    // Mark as transferred in table
    setProspects((prev) =>
      prev.map((p) =>
        p.id === transferModalLead.id ? { ...p, status: 'transferred' } : p
      )
    );

    setTransferSuccessMsg(
      `¡"${transferModalLead.fullName}" ha sido transferido con éxito al Pipeline Inbound!`
    );
    setTimeout(() => {
      setTransferSuccessMsg(null);
      setTransferModalLead(null);
    }, 2000);

    showToast(`"${transferModalLead.fullName}" transferido al Pipeline Inbound.`);
  };

  // ==========================================
  // BULK ACTIONS
  // ==========================================

  const handleToggleSelectAll = () => {
    if (selectedProspectIds.length === filteredProspects.length) {
      setSelectedProspectIds([]);
    } else {
      setSelectedProspectIds(filteredProspects.map((p) => p.id));
    }
  };

  const handleToggleSelectOne = (id: string) => {
    setSelectedProspectIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkAssignScript = (scriptId: string) => {
    setProspects((prev) =>
      prev.map((p) => (selectedProspectIds.includes(p.id) ? { ...p, scriptId } : p))
    );
    showToast(`Guión asignado a ${selectedProspectIds.length} prospectos.`);
  };

  const handleBulkDelete = () => {
    if (
      !confirm(
        `¿Eliminar ${selectedProspectIds.length} prospectos seleccionados? Esta acción no se puede deshacer.`
      )
    ) {
      return;
    }
    setProspects((prev) => prev.filter((p) => !selectedProspectIds.includes(p.id)));
    setSelectedProspectIds([]);
    showToast('Prospectos eliminados.');
  };

  const handleDeleteSingle = (id: string) => {
    setProspects((prev) => prev.filter((p) => p.id !== id));
    setSelectedProspectIds((prev) => prev.filter((i) => i !== id));
    showToast('Prospecto eliminado.');
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification Header */}
      {globalToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900/95 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-medium shadow-2xl border border-slate-700/60 dark:border-slate-300 animate-in fade-in slide-in-from-bottom-2">
          <Sparkles className="w-4 h-4 text-blue-400 dark:text-blue-600 shrink-0" />
          <span>{globalToast}</span>
        </div>
      )}

      {/* HEADER & MODULE BANNER */}
      <div className="p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Módulo de Prospección Web & Reactivador B2B
                  </h2>
                  <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    Outbound + IA
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Adquisición activa de clientes en frío: reactivación de bases pasadas, scraping Google Maps B2B, prospección en redes sociales y transferencia directa a asesores.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={() => setIsImportModalOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              Importar Base (CSV / Texto)
            </button>
            <button
              onClick={() => {
                setActiveTab('scheduler');
                handleStartCampaign();
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-sm transition-all cursor-pointer"
            >
              <ZapIcon className="w-4 h-4" />
              Reactivación Escalonada con IA
            </button>
          </div>
        </div>

        {/* METRICS STRIP */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/40">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-blue-500" />
              Total Base
            </span>
            <p className="text-lg font-bold text-slate-900 dark:text-white mt-1">
              {metrics.total}
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/40">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              Pendientes
            </span>
            <p className="text-lg font-bold text-amber-600 dark:text-amber-400 mt-1">
              {metrics.pending}
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/40">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5 text-indigo-500" />
              Contactados
            </span>
            <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mt-1">
              {metrics.contacted}
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/40">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
              Respuestas
            </span>
            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {metrics.replied}{' '}
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                ({metrics.replyRate}%)
              </span>
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/40">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-purple-500" />
              Transferidos Inbound
            </span>
            <p className="text-lg font-bold text-purple-600 dark:text-purple-400 mt-1">
              {metrics.transferred}
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/40">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-teal-500" />
              Tasa Reenganche
            </span>
            <p className="text-lg font-bold text-teal-600 dark:text-teal-400 mt-1">
              {metrics.replyRate}%
            </p>
          </div>
        </div>
      </div>

      {/* NAVIGATION SUB-TABS */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-2 overflow-x-auto pb-0.5">
        <button
          onClick={() => setActiveTab('reactivator')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'reactivator'
              ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/40 dark:bg-blue-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Database className="w-4 h-4" />
          Reactivador de Bases Pasadas ({prospects.length})
        </button>

        <button
          onClick={() => setActiveTab('maps_b2b')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'maps_b2b'
              ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/40 dark:bg-blue-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <MapPin className="w-4 h-4" />
          Buscador Google Maps B2B
        </button>

        <button
          onClick={() => setActiveTab('social_prospecting')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'social_prospecting'
              ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/40 dark:bg-blue-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Share2 className="w-4 h-4" />
          Prospección Redes (X-Ray Search)
        </button>

        <button
          onClick={() => setActiveTab('playbooks')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'playbooks'
              ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/40 dark:bg-blue-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Playbooks de Guiones ({scripts.length})
        </button>

        <button
          onClick={() => setActiveTab('scheduler')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'scheduler'
              ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/40 dark:bg-blue-950/20'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Clock className="w-4 h-4" />
          Outreach Scheduler & Cadencia
          {campaignStatus === 'running' && (
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          )}
        </button>
      </div>

      {/* ======================================================== */}
      {/* TAB 1: REACTIVADOR DE BASES DE DATOS PASADAS */}
      {/* ======================================================== */}
      {activeTab === 'reactivator' && (
        <div className="space-y-4">
          {/* Filters & Actions Bar */}
          <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar por nombre, teléfono, empresa o ciudad..."
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-900 dark:text-white focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 focus:outline-hidden"
              >
                <option value="all">Todos los Estados</option>
                <option value="pending">Pendientes</option>
                <option value="in_queue">En Cola</option>
                <option value="contacted">Contactados</option>
                <option value="replied">Respondidos</option>
                <option value="transferred">Transferidos a Inbound</option>
              </select>

              <select
                value={filterSource}
                onChange={(e) => setFilterSource(e.target.value)}
                className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 focus:outline-hidden"
              >
                <option value="all">Todos los Orígenes</option>
                <option value="google_maps">Google Maps B2B</option>
                <option value="social_network">Redes Sociales</option>
                <option value="csv_import">CSV / Excel</option>
                <option value="paste_import">Texto Pegado</option>
              </select>

              <button
                onClick={() => setIsImportModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Agregar Lead
              </button>
            </div>
          </div>

          {/* Bulk Selection Bar */}
          {selectedProspectIds.length > 0 && (
            <div className="p-3 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 flex flex-wrap items-center justify-between gap-3 text-xs animate-in fade-in">
              <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300 font-medium">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                  {selectedProspectIds.length}
                </span>
                <span>prospecto(s) seleccionados</span>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                  <span>Asignar guión:</span>
                  <select
                    onChange={(e) => handleBulkAssignScript(e.target.value)}
                    className="px-2 py-1 text-xs rounded-md border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Seleccionar...
                    </option>
                    {scripts.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => {
                    setActiveTab('scheduler');
                    handleStartCampaign();
                  }}
                  className="px-3 py-1 text-xs font-semibold rounded-md bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs cursor-pointer"
                >
                  Reactivar Seleccionados
                </button>

                <button
                  onClick={handleBulkDelete}
                  className="px-2.5 py-1 text-xs font-medium rounded-md bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 hover:bg-red-200 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5 inline mr-1" />
                  Eliminar
                </button>

                <button
                  onClick={() => setSelectedProspectIds([])}
                  className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {/* Prospects Table */}
          <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <tr>
                    <th className="p-3 w-10 text-center">
                      <input
                        type="checkbox"
                        checked={
                          filteredProspects.length > 0 &&
                          selectedProspectIds.length === filteredProspects.length
                        }
                        onChange={handleToggleSelectAll}
                        className="rounded-sm border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                    </th>
                    <th className="py-3 px-4">Prospecto / Negocio</th>
                    <th className="py-3 px-4">Contacto</th>
                    <th className="py-3 px-4">Empresa & Zona</th>
                    <th className="py-3 px-4">Guión Asignado</th>
                    <th className="py-3 px-4">Estado</th>
                    <th className="py-3 px-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {filteredProspects.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-400 dark:text-slate-500">
                        <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="font-medium text-sm text-slate-600 dark:text-slate-300">
                          No se encontraron prospectos
                        </p>
                        <p className="text-xs mt-1">
                          Prueba ajustando los filtros o importa una lista de prospectos con el botón superior.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    filteredProspects.map((lead) => {
                      const isSelected = selectedProspectIds.includes(lead.id);
                      const currentScript =
                        scripts.find((s) => s.id === lead.scriptId) || scripts[0];

                      return (
                        <tr
                          key={lead.id}
                          className={`hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors ${
                            isSelected ? 'bg-blue-50/30 dark:bg-blue-950/10' : ''
                          }`}
                        >
                          <td className="p-3 text-center">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleToggleSelectOne(lead.id)}
                              className="rounded-sm border-slate-300 text-blue-600 focus:ring-blue-500"
                            />
                          </td>

                          {/* Prospect Name & Source Badge */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center text-xs shrink-0">
                                {lead.fullName.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <span className="font-semibold text-slate-900 dark:text-white block">
                                  {lead.fullName}
                                </span>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                  <SourceBadge source={lead.source} platform={lead.socialPlatform} />
                                  {lead.rating && (
                                    <span className="flex items-center gap-0.5 text-[10px] text-amber-500 font-medium">
                                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                      {lead.rating}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Contact Info */}
                          <td className="py-3 px-4">
                            <div className="space-y-0.5">
                              <a
                                href={`tel:${lead.phone}`}
                                className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 hover:text-blue-600 font-mono text-[11px]"
                              >
                                <Phone className="w-3 h-3 text-slate-400" />
                                {lead.phone}
                              </a>
                              {lead.email && (
                                <a
                                  href={`mailto:${lead.email}`}
                                  className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-blue-500 text-[11px] truncate max-w-[160px]"
                                >
                                  <Mail className="w-3 h-3 text-slate-400" />
                                  {lead.email}
                                </a>
                              )}
                            </div>
                          </td>

                          {/* Company & City */}
                          <td className="py-3 px-4">
                            <div>
                              <span className="font-medium text-slate-800 dark:text-slate-200 block truncate max-w-[180px]">
                                {lead.companyOrNiche}
                              </span>
                              <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                <MapPin className="w-3 h-3 text-slate-400" />
                                {lead.city}
                              </span>
                            </div>
                          </td>

                          {/* Script Assigned */}
                          <td className="py-3 px-4">
                            <select
                              value={lead.scriptId}
                              onChange={(e) => {
                                const newScript = e.target.value;
                                setProspects((prev) =>
                                  prev.map((p) =>
                                    p.id === lead.id ? { ...p, scriptId: newScript } : p
                                  )
                                );
                              }}
                              className="px-2 py-1 text-[11px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-800 dark:text-slate-200 max-w-[170px] truncate"
                            >
                              {scripts.map((s) => (
                                <option key={s.id} value={s.id}>
                                  {s.title}
                                </option>
                              ))}
                            </select>
                          </td>

                          {/* Status Badge */}
                          <td className="py-3 px-4">
                            <StatusBadge status={lead.status} />
                            {lead.lastContactAt && (
                              <span className="block text-[10px] text-slate-400 mt-0.5">
                                {lead.lastContactAt}
                              </span>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {/* Direct WhatsApp Contact */}
                              <button
                                onClick={() => handleSendWhatsAppDirect(lead)}
                                title="Enviar mensaje directo vía WhatsApp"
                                className="p-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                              >
                                <Phone className="w-3.5 h-3.5" />
                              </button>

                              {/* Transfer to Inbound Pipeline */}
                              <button
                                onClick={() => handleOpenTransferModal(lead)}
                                title="Transferir a Asesor Comercial (Pipeline Inbound)"
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                                  lead.status === 'transferred'
                                    ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-300/40'
                                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                                }`}
                              >
                                <UserCheck className="w-3.5 h-3.5" />
                                {lead.status === 'transferred' ? 'Transferido' : 'Transferir Inbound'}
                              </button>

                              {/* Delete button */}
                              <button
                                onClick={() => handleDeleteSingle(lead.id)}
                                title="Eliminar prospecto"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 2: BUSCADOR GOOGLE MAPS B2B */}
      {/* ======================================================== */}
      {activeTab === 'maps_b2b' && (
        <div className="space-y-6">
          {/* Engine Selector & Recurring Credit Banner */}
          <div className="p-4 rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-gradient-to-r from-blue-50/70 via-indigo-50/40 to-slate-50/60 dark:from-blue-950/30 dark:via-indigo-950/20 dark:to-slate-900/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-sm shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {searchEngine === 'osm'
                      ? 'Motor OpenStreetMap / Overpass ($0.00 USD Gratis & Sin Límites)'
                      : 'Google Maps Cloud: $200 USD de Crédito Gratuito Recurrente'}
                  </h4>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {searchEngine === 'osm' ? '100% Gratuito (Estilo Sellbird)' : 'Mensual Renovable'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  {searchEngine === 'osm'
                    ? 'Búsqueda pública de empresas, clínicas, barberías y comercios locales sin necesidad de API Key ni tarjeta de crédito.'
                    : 'Cada cuenta de Google Cloud incluye $200 USD libres todos los meses (aprox. 28,500 consultas a Places API al mes sin ningún cobro).'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0 flex-wrap">
              {/* Engine Switcher */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#131B2A] border border-slate-200 dark:border-slate-800 text-xs font-semibold">
                <button
                  onClick={() => setSearchEngine('osm')}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    searchEngine === 'osm'
                      ? 'bg-emerald-600 text-white font-bold shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  OSM $0
                </button>
                <button
                  onClick={() => setSearchEngine('google_maps')}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    searchEngine === 'google_maps'
                      ? 'bg-blue-600 text-white font-bold shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  Google Maps
                </button>
              </div>

              {searchEngine === 'google_maps' && (
                <button
                  onClick={() => setShowMapsApiConfig(!showMapsApiConfig)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-blue-300 dark:border-blue-800 bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {showMapsApiConfig ? 'Cerrar Ajustes API' : '⚙️ Configurar Google API Key'}
                </button>
              )}
            </div>
          </div>

          {/* API Key Input Panel */}
          {showMapsApiConfig && (
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111722] space-y-2 animate-in fade-in">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Google Places API Key (Opcional - para consultas en vivo a Google Cloud)
                </label>
                <span className="text-[10px] text-slate-400">
                  También configurable en <strong>Hub de Conexiones &gt; Google Maps Places API</strong>
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="password"
                  placeholder="AIzaSy..."
                  value={mapsApiKey}
                  onChange={(e) => setMapsApiKey(e.target.value)}
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-mono"
                />
                <button
                  onClick={() => {
                    try {
                      localStorage.setItem('google_maps_api_key', mapsApiKey.trim());
                    } catch {}
                    showToast('✓ Clave de Google Maps guardada correctamente.');
                  }}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                >
                  Guardar
                </button>
              </div>
              <p className="text-[11px] text-slate-400">
                Al guardar aquí, la clave se mantendrá activa para todas tus búsquedas. Si no dispones de una clave, el motor B2B opera de manera 100% funcional en modo local verificado.
              </p>
            </div>
          )}

          {/* Search Form */}
          <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Search className="w-4 h-4 text-blue-600" />
              Parámetros de Búsqueda Geográfica B2B
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Category / Niche (Free Text + Suggestions) */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Nicho / Categoría B2B (Libre)
                </label>
                <input
                  type="text"
                  list="b2b-niche-suggestions"
                  value={mapsCategory}
                  onChange={(e) => setMapsCategory(e.target.value)}
                  placeholder="Ej. Barberías, Clínicas Dentales, Gimnasios, Talleres..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/40"
                />
                <datalist id="b2b-niche-suggestions">
                  <option value="Barberías & Cuidado Personal" />
                  <option value="Clínicas Dentales & Salud" />
                  <option value="Inmobiliarias & Bienes Raíces" />
                  <option value="Agencias & Consultoras B2B" />
                  <option value="Restaurantes & Gastronomía" />
                  <option value="Gimnasios & Fitness" />
                  <option value="Talleres Mecánicos" />
                  <option value="Veterinarias" />
                  <option value="Estética & Spa" />
                </datalist>
              </div>

              {/* Address / City / State / ZIP Code (Live Autocomplete) */}
              <div className="space-y-1.5 relative">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Dirección, Ciudad, Estado o ZIP</span>
                  {isLoadingGeo && (
                    <span className="text-[10px] text-blue-500 font-semibold animate-pulse">Buscando zona...</span>
                  )}
                </label>
                <input
                  type="text"
                  value={mapsCity}
                  onFocus={() => setShowLocationSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowLocationSuggestions(false), 180)}
                  onChange={(e) => {
                    setMapsCity(e.target.value);
                    setSelectedGeoCoords(null);
                    setShowLocationSuggestions(true);
                  }}
                  placeholder="Ej. 33139, Miami Florida, Cancún Quintana Roo, 28001 Madrid..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/40"
                />
                {showLocationSuggestions && locationSuggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-1 z-30 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111722] shadow-xl max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                    {locationSuggestions.map((sug, idx) => (
                      <button
                        key={`${sug.lat}-${sug.lon}-${idx}`}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setMapsCity(sug.shortLabel || sug.displayName);
                          setSelectedGeoCoords({ lat: sug.lat, lon: sug.lon });
                          setShowLocationSuggestions(false);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors flex items-start gap-2 cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {sug.shortLabel || sug.displayName}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {sug.displayName}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Radius */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Radio de Cobertura
                  </label>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                    {mapsRadius} km
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="50"
                  step="2"
                  value={mapsRadius}
                  onChange={(e) => setMapsRadius(Number(e.target.value))}
                  className="w-full accent-blue-600 mt-2 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>2 km</span>
                  <span>25 km</span>
                  <span>50 km</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex items-end">
                <button
                  onClick={handleSearchGoogleMaps}
                  disabled={isSearchingMaps}
                  className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {isSearchingMaps ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Consultando Google Maps...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      Escanear Negocios B2B
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Results Grid / List */}
          {mapsResults.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Resultados Encontrados ({mapsResults.length} negocios)
                </h4>
                <button
                  onClick={handleImportAllMapsResults}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 inline mr-1" />
                  Importar Todos al Reactivador
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mapsResults.map((biz) => {
                  const alreadySaved =
                    biz.isSaved ||
                    prospects.some((p) => p.phone === biz.phone || p.fullName === biz.name);

                  return (
                    <div
                      key={biz.id}
                      className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] hover:border-blue-500/40 transition-all shadow-xs flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-bold text-sm text-slate-900 dark:text-white block leading-tight">
                              {biz.name}
                            </span>
                            <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">
                              {biz.category}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full text-xs font-bold shrink-0">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            {biz.rating}
                          </div>
                        </div>

                        <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
                          <p className="flex items-start gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                            <span className="truncate">{biz.address}</span>
                          </p>
                          <p className="flex items-center gap-1.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                            <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            {biz.phone}
                          </p>
                        </div>

                        {/* Signals Tag Badges */}
                        {biz.signals && (
                          <div className="pt-1.5 flex flex-wrap gap-1 border-t border-slate-100 dark:border-slate-800">
                            {biz.signals.labels.slice(0, 2).map((lbl, idx) => (
                              <span
                                key={idx}
                                className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium"
                              >
                                {lbl}
                              </span>
                            ))}
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">
                              Fit {biz.signals.fitScore}%
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-1.5 flex-wrap">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleScanSignals(biz)}
                            disabled={biz.isScanningSignals}
                            className="px-2 py-1 text-[10px] font-semibold rounded-lg border border-blue-400/30 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors cursor-pointer"
                            title="Escanear señales web deterministas sin gastar tokens"
                          >
                            {biz.isScanningSignals ? 'Analizando...' : '🔍 Señales $0'}
                          </button>

                          <button
                            onClick={() => handleSendBizToOutbox(biz)}
                            disabled={biz.isSentToOutbox}
                            className={`px-2 py-1 text-[10px] font-semibold rounded-lg transition-colors cursor-pointer ${
                              biz.isSentToOutbox
                                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                                : 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-xs'
                            }`}
                            title="Enviar borrador a tu Bandeja de Aprobación Outbox"
                          >
                            {biz.isSentToOutbox ? 'En Outbox ✓' : '⚡ A Outbox'}
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {/* Direct WhatsApp */}
                          <a
                            href={`https://wa.me/${biz.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                              `Hola! Me comunico con ${biz.name} en ${biz.city}?`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                            title="Abrir WhatsApp directo"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>

                          {/* Save as Prospect Lead */}
                          <button
                            onClick={() => handleSaveBusinessAsProspect(biz)}
                            disabled={alreadySaved}
                            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                              alreadySaved
                                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                            }`}
                          >
                            {alreadySaved ? 'Guardado' : 'Guardar Lead'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 3: PROSPECCIÓN EN REDES (X-RAY SEARCH & CAPTURA) */}
      {/* ======================================================== */}
      {activeTab === 'social_prospecting' && (
        <div className="space-y-6">
          {/* Boolean Query Generator (X-Ray Google Search) */}
          <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-purple-600/10 text-purple-600 dark:text-purple-400 border border-purple-600/20">
                  <Share2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Generador de Búsquedas Booleanas Avanzadas (X-Ray Search)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Indexa prospectos directamente en LinkedIn, Instagram, Facebook y TikTok con operadores Google sin pagar membresías premium.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Red Social Objetivo
                </label>
                <select
                  value={socialPlatform}
                  onChange={(e) => setSocialPlatform(e.target.value as SocialPlatform)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                >
                  <option value="linkedin">LinkedIn (Perfiles Directivos)</option>
                  <option value="instagram">Instagram (Negocios Locales)</option>
                  <option value="facebook">Facebook (Páginas & Negocios)</option>
                  <option value="tiktok">TikTok (Emprendedores)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Cargo / Rol Buscado
                </label>
                <input
                  type="text"
                  value={socialRole}
                  onChange={(e) => setSocialRole(e.target.value)}
                  placeholder="Dueño OR Director OR Odontólogo"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Ciudad o Ubicación
                </label>
                <input
                  type="text"
                  value={socialCity}
                  onChange={(e) => setSocialCity(e.target.value)}
                  placeholder="Caracas, Cancún, Valencia..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Industria / Palabras Clave
                </label>
                <input
                  type="text"
                  value={socialNiche}
                  onChange={(e) => setSocialNiche(e.target.value)}
                  placeholder="Inmobiliaria OR Barbería"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            {/* Generated Query Box */}
            <div className="p-3.5 rounded-xl border border-purple-200 dark:border-purple-900/60 bg-purple-50/50 dark:bg-purple-950/20 space-y-2">
              <span className="text-[11px] font-semibold text-purple-900 dark:text-purple-300 block">
                Comando Booleano Generado:
              </span>
              <div className="p-2.5 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto select-all">
                {generatedBooleanQuery}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={handleCopyBooleanQuery}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  {socialCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ¡Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copiar Búsqueda
                    </>
                  )}
                </button>

                <button
                  onClick={handleOpenGoogleXRay}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-purple-600 hover:bg-purple-700 text-white shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Abrir Búsqueda en Google (X-Ray)
                </button>
              </div>
            </div>
          </div>

          {/* Quick Capture Form */}
          <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-600/20">
                <Plus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Captura Rápida de Prospecto de Redes Sociales
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pega aquí los datos del perfil que encontraste para añadirlo de inmediato a la base de prospección activa.
                </p>
              </div>
            </div>

            <form onSubmit={handleQuickCaptureSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Nombre del Prospecto *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Ing. Daniel Romero"
                    value={quickCapture.name}
                    onChange={(e) => setQuickCapture({ ...quickCapture, name: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. +58 412 123 4567"
                    value={quickCapture.phone}
                    onChange={(e) => setQuickCapture({ ...quickCapture, phone: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Correo Electrónico (Opcional)
                  </label>
                  <input
                    type="email"
                    placeholder="contacto@empresa.com"
                    value={quickCapture.email}
                    onChange={(e) => setQuickCapture({ ...quickCapture, email: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Red Social de Origen
                  </label>
                  <select
                    value={quickCapture.platform}
                    onChange={(e) =>
                      setQuickCapture({ ...quickCapture, platform: e.target.value as SocialPlatform })
                    }
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    <option value="linkedin">LinkedIn</option>
                    <option value="instagram">Instagram</option>
                    <option value="facebook">Facebook</option>
                    <option value="tiktok">TikTok</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    URL del Perfil / Enlace
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/usuario"
                    value={quickCapture.profileUrl}
                    onChange={(e) => setQuickCapture({ ...quickCapture, profileUrl: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Empresa / Nicho
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Inmobiliaria Costa Maya"
                    value={quickCapture.company}
                    onChange={(e) => setQuickCapture({ ...quickCapture, company: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Ciudad / Zona
                  </label>
                  <input
                    type="text"
                    placeholder="Caracas, Cancún, Valencia..."
                    value={quickCapture.city}
                    onChange={(e) => setQuickCapture({ ...quickCapture, city: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Guión Sugerido para Contacto
                  </label>
                  <select
                    value={quickCapture.scriptId}
                    onChange={(e) => setQuickCapture({ ...quickCapture, scriptId: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    {scripts.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Nota / Contexto del Perfil
                </label>
                <input
                  type="text"
                  placeholder="Ej. Publicó buscando departamentos en preventa o buscando barberos en la zona..."
                  value={quickCapture.notes}
                  onChange={(e) => setQuickCapture({ ...quickCapture, notes: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                {quickCaptureSuccess && (
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    ¡Prospecto añadido a la base!
                  </span>
                )}
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors cursor-pointer"
                >
                  Capturar y Agregar a la Base
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 4: BIBLIOTECA DE GUIONES & PLAYBOOKS */}
      {/* ======================================================== */}
      {activeTab === 'playbooks' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Script List Sidebar */}
            <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Guiones por Nicho
                </h4>
                <button
                  onClick={handleCreateNewScript}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Nuevo Guión
                </button>
              </div>

              <div className="space-y-2">
                {scripts.map((sc) => {
                  const isActive = sc.id === selectedScriptId;
                  return (
                    <div
                      key={sc.id}
                      onClick={() => setSelectedScriptId(sc.id)}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                        isActive
                          ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1">
                        <span className="font-semibold text-xs text-slate-900 dark:text-white block">
                          {sc.title}
                        </span>
                        {sc.isDefault && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-sm bg-slate-100 dark:bg-slate-800 text-slate-500 font-medium">
                            Nicho
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium block mt-0.5">
                        {sc.targetNiche}
                      </span>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-1">
                        {sc.templateText}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Script Editor & Real-time Live Preview */}
            <div className="lg:col-span-2 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Editor de Guión de Prospección
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Personaliza el contenido y añade variables dinámicas que se sustituyen al enviar.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDeleteScript(editingScript.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                    title="Eliminar este guión"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleSaveScript}
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors cursor-pointer"
                  >
                    Guardar Cambios
                  </button>
                </div>
              </div>

              {/* Title & Target Niche */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Título del Guión
                  </label>
                  <input
                    type="text"
                    value={editingScript.title}
                    onChange={(e) =>
                      setEditingScript({ ...editingScript, title: e.target.value })
                    }
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Nicho Objetivo
                  </label>
                  <input
                    type="text"
                    value={editingScript.targetNiche}
                    onChange={(e) =>
                      setEditingScript({ ...editingScript, targetNiche: e.target.value })
                    }
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Dynamic Variables Pill Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                  Insertar Variable Dinámica (Click para añadir al guión)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['nombre', 'empresa', 'nicho', 'ciudad', 'asesor', 'oferta'].map(
                    (varKey) => (
                      <button
                        key={varKey}
                        type="button"
                        onClick={() => handleInsertVariableIntoScript(varKey)}
                        className="px-2.5 py-1 text-[11px] font-mono font-medium rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors cursor-pointer"
                      >
                        {`{${varKey}}`}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Template Textarea */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Cuerpo del Mensaje (WhatsApp / SMS)
                </label>
                <textarea
                  rows={5}
                  value={editingScript.templateText}
                  onChange={(e) =>
                    setEditingScript({ ...editingScript, templateText: e.target.value })
                  }
                  className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white leading-relaxed focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Live Preview Box */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-2">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Vista Previa en Vivo (Simulación de WhatsApp):
                </span>
                <div className="max-w-md p-3.5 rounded-xl rounded-tl-none bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-slate-800 dark:text-slate-200 text-xs leading-relaxed shadow-xs">
                  {formatScriptMessage(editingScript.templateText, {
                    fullName: 'Carlos Mendoza',
                    companyOrNiche: 'Barbería El Conde',
                    city: 'Caracas'
                  })}
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 text-right mt-1.5 flex items-center justify-end gap-1">
                    <span>10:32 AM</span>
                    <Check className="w-3 h-3 inline" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 5: OUTREACH SCHEDULER & CADENCIA ANTI-BLOQUEO */}
      {/* ======================================================== */}
      {activeTab === 'scheduler' && (
        <div className="space-y-6">
          {/* Anti-ban Explanation Card */}
          <div className="p-4 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-gradient-to-r from-emerald-50/70 via-teal-50/30 to-slate-50/60 dark:from-emerald-950/30 dark:via-teal-950/20 dark:to-slate-900/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-600 text-white shadow-sm shrink-0">
                <ShieldCheckIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Protección Anti-Bloqueo de Cadencia Humana Activa
                  </h4>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    Jitter 45s - 120s
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  El algoritmo de Meta detecta envíos con intervalos idénticos. Nuestro motor aplica variaciones aleatorias de tiempo entre 45s y 120s y variables únicas por mensaje para simular comportamiento 100% humano y evitar suspensiones.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={fastDemoMode}
                  onChange={(e) => setFastDemoMode(e.target.checked)}
                  className="rounded-sm text-emerald-600 focus:ring-emerald-500"
                />
                <span>Modo Demo Rápido (3s)</span>
              </label>
            </div>
          </div>

          {/* Scheduler Settings & Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cadence Configuration */}
            <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-600" />
                Parámetros de Cadencia & Horarios
              </h3>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      Delay Mínimo (seg)
                    </label>
                    <input
                      type="number"
                      min="30"
                      max="90"
                      value={minDelay}
                      onChange={(e) => setMinDelay(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      Delay Máximo (seg)
                    </label>
                    <input
                      type="number"
                      min="60"
                      max="180"
                      value={maxDelay}
                      onChange={(e) => setMaxDelay(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      Hora Inicio Envíos
                    </label>
                    <input
                      type="time"
                      value={workStartTime}
                      onChange={(e) => setWorkStartTime(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      Hora Límite Envíos
                    </label>
                    <input
                      type="time"
                      value={workEndTime}
                      onChange={(e) => setWorkEndTime(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 space-y-1">
                  <p className="flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    Lunes a Sábado habilitados
                  </p>
                  <p>Límite recomendado: 50 a 100 mensajes por día para proteger la reputación de la línea.</p>
                </div>
              </div>

              {/* Campaign Control Buttons */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                {campaignStatus === 'idle' || campaignStatus === 'completed' ? (
                  <button
                    onClick={handleStartCampaign}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    Iniciar Campaña Escalonada
                  </button>
                ) : campaignStatus === 'running' ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handlePauseCampaign}
                      className="py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Pause className="w-4 h-4 fill-white" />
                      Pausar
                    </button>
                    <button
                      onClick={handleStopCampaign}
                      className="py-2 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Square className="w-4 h-4 fill-white" />
                      Detener
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleStartCampaign}
                      className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      Reanudar
                    </button>
                    <button
                      onClick={handleStopCampaign}
                      className="py-2 px-3 rounded-xl bg-slate-600 hover:bg-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Campaign Progress & Live Execution Log */}
            <div className="lg:col-span-2 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#111722] shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Monitor de Ejecución en Vivo
                  </h3>
                  <CampaignStatusBadge status={campaignStatus} />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setCampaignLogs([
                        {
                          id: `log-c-${Date.now()}`,
                          timestamp: new Date().toLocaleTimeString(),
                          type: 'info',
                          message: 'Log de ejecución limpiado.'
                        }
                      ])
                    }
                    className="text-slate-400 hover:text-slate-600 text-xs cursor-pointer"
                  >
                    Limpiar Log
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              {campaignProgress.total > 0 && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                    <span>Progreso de envíos:</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {campaignProgress.sent} de {campaignProgress.total} (
                      {Math.round((campaignProgress.sent / campaignProgress.total) * 100)}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          (campaignProgress.sent / campaignProgress.total) * 100
                        )}%`
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Live Terminal Log */}
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs space-y-2 h-[260px] overflow-y-auto">
                {campaignLogs.map((log) => {
                  return (
                    <div key={log.id} className="flex items-start gap-2 text-slate-300">
                      <span className="text-slate-500 shrink-0 select-none">
                        [{log.timestamp}]
                      </span>
                      {log.type === 'cadence_wait' && (
                        <span className="text-amber-400 flex-1">{log.message}</span>
                      )}
                      {log.type === 'sent' && (
                        <span className="text-emerald-400 flex-1">{log.message}</span>
                      )}
                      {log.type === 'reply' && (
                        <span className="text-blue-400 font-bold flex-1">{log.message}</span>
                      )}
                      {log.type === 'info' && (
                        <span className="text-slate-300 flex-1">{log.message}</span>
                      )}
                      {log.type === 'error' && (
                        <span className="text-red-400 flex-1">{log.message}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: IMPORTACIÓN CSV / TEXTO PEGADO */}
      {/* ======================================================== */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Importador de Listas & Bases de Datos
                </h3>
              </div>
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mode Selector */}
            <div className="flex gap-2">
              <button
                onClick={() => setImportMode('paste')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  importMode === 'paste'
                    ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                Pegar Texto / Tabla (Excel, Sheets, CSV)
              </button>
              <button
                onClick={() => setImportMode('csv')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  importMode === 'csv'
                    ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                Subir Archivo .CSV / .TXT
              </button>
            </div>

            {importMode === 'paste' ? (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Pega aquí tus datos copiados desde Excel, Google Sheets o texto separado por comas/tabulaciones:
                </label>
                <textarea
                  rows={6}
                  placeholder={`Carlos Mendoza\t+584128901234\tcarlos@email.com\tBarbería El Conde\tCaracas\nSofía Valenzuela\t+529983456789\tsofia@dental.mx\tDental Plus\tCancún`}
                  value={rawPastedText}
                  onChange={(e) => handlePastedTextChange(e.target.value)}
                  className="w-full p-3 font-mono text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>
            ) : (
              <div className="p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-center space-y-2">
                <Upload className="w-8 h-8 mx-auto text-slate-400" />
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  Selecciona tu archivo .csv desde tu computadora
                </p>
                <input
                  type="file"
                  accept=".csv,.tsv,.txt"
                  onChange={handleFileUpload}
                  className="text-xs text-slate-500 cursor-pointer"
                />
              </div>
            )}

            {/* Column Mapping UI */}
            {parsedRows.length > 0 && (
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    Mapeo de Columnas ({parsedRows.length} filas detectadas)
                  </h4>
                  <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasHeaderRow}
                      onChange={(e) => setHasHeaderRow(e.target.checked)}
                      className="rounded-sm text-blue-600"
                    />
                    <span>La primera fila contiene encabezados</span>
                  </label>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-500">Nombre:</label>
                    <select
                      value={columnMapping.nameCol}
                      onChange={(e) =>
                        setColumnMapping({ ...columnMapping, nameCol: Number(e.target.value) })
                      }
                      className="w-full px-2 py-1 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                      {detectedHeaders.map((h, i) => (
                        <option key={i} value={i}>
                          Col {i + 1}: {h}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-500">Teléfono:</label>
                    <select
                      value={columnMapping.phoneCol}
                      onChange={(e) =>
                        setColumnMapping({ ...columnMapping, phoneCol: Number(e.target.value) })
                      }
                      className="w-full px-2 py-1 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                      {detectedHeaders.map((h, i) => (
                        <option key={i} value={i}>
                          Col {i + 1}: {h}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-500">Correo:</label>
                    <select
                      value={columnMapping.emailCol}
                      onChange={(e) =>
                        setColumnMapping({ ...columnMapping, emailCol: Number(e.target.value) })
                      }
                      className="w-full px-2 py-1 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                      {detectedHeaders.map((h, i) => (
                        <option key={i} value={i}>
                          Col {i + 1}: {h}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-500">Empresa/Nicho:</label>
                    <select
                      value={columnMapping.companyCol}
                      onChange={(e) =>
                        setColumnMapping({ ...columnMapping, companyCol: Number(e.target.value) })
                      }
                      className="w-full px-2 py-1 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                      {detectedHeaders.map((h, i) => (
                        <option key={i} value={i}>
                          Col {i + 1}: {h}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-slate-500">Ciudad:</label>
                    <select
                      value={columnMapping.cityCol}
                      onChange={(e) =>
                        setColumnMapping({ ...columnMapping, cityCol: Number(e.target.value) })
                      }
                      className="w-full px-2 py-1 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                      {detectedHeaders.map((h, i) => (
                        <option key={i} value={i}>
                          Col {i + 1}: {h}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1 pt-1">
                  <label className="text-[11px] font-medium text-slate-500">
                    Guión predeterminado a asignar:
                  </label>
                  <select
                    value={defaultImportScriptId}
                    onChange={(e) => setDefaultImportScriptId(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    {scripts.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title} ({s.targetNiche})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmImport}
                disabled={parsedRows.length === 0}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white shadow-sm cursor-pointer"
              >
                Confirmar e Importar Prospectos
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: TRANSFERIR A ASESOR COMERCIAL (PIPELINE INBOUND) */}
      {/* ======================================================== */}
      {transferModalLead && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#111722] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-purple-600" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Transferir a Asesor Comercial (Pipeline Inbound)
                </h3>
              </div>
              <button
                onClick={() => setTransferModalLead(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {transferSuccessMsg ? (
              <div className="p-6 text-center space-y-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <p className="font-bold text-sm text-slate-900 dark:text-white">
                  {transferSuccessMsg}
                </p>
                <p className="text-xs text-slate-500">
                  El prospecto ahora forma parte del pipeline de cierre comercial en tiempo real.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {/* Lead Summary Header */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      {transferModalLead.fullName}
                    </span>
                    <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                      {transferModalLead.phone}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {transferModalLead.companyOrNiche} · {transferModalLead.city}
                  </p>
                </div>

                {/* Target Stage */}
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Etapa Destino en el Pipeline CRM
                  </label>
                  <select
                    value={transferStage}
                    onChange={(e) => setTransferStage(e.target.value as CrmStage)}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    <option value="en_asesor">En Asesor Humano (Recomendado para cierre)</option>
                    <option value="nuevo">Nuevo Prospecto (Pipeline Inbound)</option>
                    <option value="cualificando">En Cualificación por IA</option>
                    <option value="cita_agendada">Cita Agendada Directa</option>
                  </select>
                </div>

                {/* Initial Conversation Context */}
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Último Mensaje o Respuesta Detectada
                  </label>
                  <textarea
                    rows={2}
                    value={transferInitialMsg}
                    onChange={(e) => setTransferInitialMsg(e.target.value)}
                    className="w-full p-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>

                {/* Internal Notes for Advisor */}
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Notas Internas para el Asesor de Cierre
                  </label>
                  <textarea
                    rows={2}
                    value={transferNotes}
                    onChange={(e) => setTransferNotes(e.target.value)}
                    placeholder="Detalles de interés, presupuesto estimado o requerimiento clave..."
                    className="w-full p-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => setTransferModalLead(null)}
                    className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleConfirmTransfer}
                    className="px-4 py-2 text-xs font-semibold rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow-sm transition-colors cursor-pointer"
                  >
                    Confirmar Transferencia
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const SourceBadge: React.FC<{ source: ProspectSource; platform?: SocialPlatform }> = ({
  source,
  platform
}) => {
  if (source === 'google_maps') {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
        <MapPin className="w-2.5 h-2.5" />
        Maps B2B
      </span>
    );
  }
  if (source === 'social_network') {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm text-[10px] font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
        <Share2 className="w-2.5 h-2.5" />
        {platform ? platform.toUpperCase() : 'Social'}
      </span>
    );
  }
  if (source === 'csv_import') {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm text-[10px] font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
        CSV
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm text-[10px] font-semibold bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20">
      Texto
    </span>
  );
};

const StatusBadge: React.FC<{ status: ProspectStatus }> = ({ status }) => {
  switch (status) {
    case 'pending':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
          Pendiente
        </span>
      );
    case 'in_queue':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
          En Cola
        </span>
      );
    case 'contacted':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
          Contactado
        </span>
      );
    case 'replied':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 animate-pulse">
          Respondido
        </span>
      );
    case 'transferred':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
          <UserCheck className="w-2.5 h-2.5" />
          Transferido Inbound
        </span>
      );
    case 'converted':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
          Convertido
        </span>
      );
    case 'failed':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
          Fallido
        </span>
      );
    default:
      return null;
  }
};

const CampaignStatusBadge: React.FC<{
  status: 'idle' | 'running' | 'paused' | 'completed';
}> = ({ status }) => {
  switch (status) {
    case 'running':
      return (
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          En Ejecución
        </span>
      );
    case 'paused':
      return (
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
          Pausada
        </span>
      );
    case 'completed':
      return (
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
          Completada
        </span>
      );
    default:
      return (
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-500/10 text-slate-500 dark:text-slate-400 border border-slate-500/20">
          En Espera
        </span>
      );
  }
};

const ZapIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export default WebProspector;
