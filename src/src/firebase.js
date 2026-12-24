import React, { useState, useEffect } from 'react';
import {
  HeartPulse, Activity, ShieldAlert, Stethoscope, Radiation, Ribbon,
  Scissors, Baby, Sparkles, Lock, LogOut, Menu, X, Users, FileText,
  MessageSquare, ClipboardList, Shield, Plus, Search, ArrowLeft,
  ArrowDown, ExternalLink, Send, Clock, CheckCircle2, Cloud
} from 'lucide-react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

const SOCIAL_LINKS = [
  { label: 'Discord Vital Core', url: 'https://discord.gg/VcdA4DVUQ4', tag: 'Hospital' },
  { label: 'Discord Vital Academy', url: 'https://discord.gg/xeGZswmJVd', tag: 'Academy' },
  { label: 'Discord Vital Podcast', url: 'https://discord.gg/RxdqXU3D4V', tag: 'Podcast' },
  { label: 'Gruppo Roblox', url: 'https://www.roblox.com/share/g/687565948', tag: 'Roblox' },
  { label: 'TikTok Ufficiale', url: 'https://www.tiktok.com/@hospitalvitalcore?_r=1&_t=ZN-9CTSN1hnxck', tag: 'Social' },
];

const DEFAULT_USERS = [
  { id: 'dimare', name: 'Dimare', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'viola', name: 'Viola', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'alice', name: 'Alice', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'giorgia', name: 'Giorgia', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'matteo', name: 'Matteo', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'alex', name: 'Alex', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'gabriele', name: 'Gabriele', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'lorenzo', name: 'Lorenzo', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'leon', name: 'Leon', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'sophia', name: 'Sophia', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'marco', name: 'Marco', password: '123456', role: 'Super Admin', status: 'Fuori servizio', note: '' },
  { id: 'DYLANADMIN', name: 'Dylan', password: 'admin123', role: 'Super Admin', status: 'Fuori servizio', note: '' },
];

const DEFAULT_ROLES = [
  { name: 'Super Admin', level: 0, color: '#52525b', perms: { homepage: true, users: true, viewMembers: true, comms: true } },
  { name: 'Primario', level: 1, color: '#b91c1c', perms: { homepage: true, users: true, viewMembers: true, comms: true } },
  { name: 'Vice Primario', level: 2, color: '#dc2626', perms: { homepage: false, users: true, viewMembers: true, comms: true } },
  { name: 'Medico', level: 3, color: '#ea580c', perms: { homepage: false, users: false, viewMembers: true, comms: false } },
  { name: 'Specializzando', level: 4, color: '#d97706', perms: { homepage: false, users: false, viewMembers: true, comms: false } },
];

const DEPARTMENTS = [
  {
    id: 'cardiologia',
    name: 'Cardiologia',
    shortDesc: 'Diagnostica ECG, chirurgia cardiaca e terapia intensiva coronarica.',
    accent: '#991b1b',
    glow: 'rgba(153, 27, 27, 0.28)',
    bg: '#090303',
    icon: HeartPulse,
    metrics: [
      { label: 'Monitoraggio', value: '24/7' },
      { label: 'Battito Medio', value: '72 BPM' },
      { label: 'Pronto Intervento', value: '< 3 min' },
    ],
    services: [
      { title: 'Diagnostica ECG', desc: 'Elettrocardiogrammi in tempo reale, monitoraggio continuo e refertazione immediata.' },
      { title: 'Chirurgia Cardiaca', desc: 'Sala operatoria dedicata per bypass, angioplastiche e impianti di pacemaker.' },
      { title: 'Terapia Intensiva Coronarica', desc: 'Unità UTIC attiva 24/7 per pazienti critici con protocolli d’emergenza.' },
    ],
  },
  {
    id: 'radiologia',
    name: 'Radiologia',
    shortDesc: 'Risonanza magnetica, TAC ad alta risoluzione e diagnostica per immagini.',
    accent: '#0e7490',
    glow: 'rgba(14, 116, 144, 0.28)',
    bg: '#03080a',
    icon: Radiation,
    metrics: [
      { label: 'Refertazione', value: '< 15 min' },
      { label: 'Risoluzione', value: '3 Tesla' },
      { label: 'Operatività', value: '24/7' },
    ],
    services: [
      { title: 'Risonanza Magnetica', desc: 'Scansioni ad alta definizione per diagnosi neurologiche, muscolari e vascolari.' },
      { title: 'TAC Multistrato', desc: 'Imaging rapido e preciso per emergenze e controlli specialistici.' },
      { title: 'Ecografia & RX', desc: 'Esami non invasivi eseguiti da radiologi specializzati.' },
    ],
  },
  {
    id: 'medicina-base',
    name: 'Medicina di Base',
    shortDesc: 'Visite generali, prevenzione, triage iniziale e prescrizioni.',
    accent: '#047857',
    glow: 'rgba(4, 120, 87, 0.28)',
    bg: '#030906',
    icon: Stethoscope,
    metrics: [
      { label: 'Ambulatori', value: '6 Attivi' },
      { label: 'Attesa Media', value: '5 min' },
      { label: 'Supporto', value: 'Continuo' },
    ],
    services: [
      { title: 'Visite Generali', desc: 'Valutazione completa dello stato di salute e anamnesi accurata.' },
      { title: 'Prevenzione & Screening', desc: 'Piani di controllo periodici per tutte le fasce d’età.' },
      { title: 'Orientamento Specialistico', desc: 'Invio rapido e coordinato verso i reparti dell’ospedale.' },
    ],
  },
  {
    id: 'oncologia',
    name: 'Oncologia',
    shortDesc: 'Terapie mirate, supporto al paziente e ricerca clinica avanzata.',
    accent: '#7e22ce',
    glow: 'rgba(126, 34, 206, 0.28)',
    bg: '#07030a',
    icon: Ribbon,
    metrics: [
      { label: 'Team', value: 'Multidisciplinare' },
      { label: 'Assistenza', value: '24/7' },
      { label: 'Protocolli', value: 'Personalizzati' },
    ],
    services: [
      { title: 'Diagnosi Oncologica', desc: 'Valutazioni approfondite in sinergia con Radiologia e Chirurgia.' },
      { title: 'Day Hospital Terapie', desc: 'Ambiente protetto e personale dedicato durante ogni trattamento.' },
      { title: 'Follow-up Continuo', desc: 'Monitoraggio costante e supporto umano per ogni paziente.' },
    ],
  },
  {
    id: 'pronto-soccorso',
    name: 'Pronto Soccorso',
    shortDesc: 'Triage immediato, gestione codici rossi ed emergenze 24 ore su 24.',
    accent: '#c2410c',
    glow: 'rgba(194, 65, 12, 0.30)',
    bg: '#0a0503',
    icon: ShieldAlert,
    metrics: [
      { label: 'Codice Rosso', value: 'Immediato' },
      { label: 'Ambulanze', value: '24/7' },
      { label: 'Box Emergenza', value: '8 Attivi' },
    ],
    services: [
      { title: 'Triage Avanzato', desc: 'Classificazione rapida delle priorità e assegnazione immediata dei box.' },
      { title: 'Trauma Center', desc: 'Stabilizzazione urgente di pazienti critici in arrivo.' },
      { title: 'Osservazione Breve', desc: 'Monitoraggio intensivo prima del ricovero o della dimissione.' },
    ],
  },
  {
    id: 'chirurgia',
    name: 'Chirurgia',
    shortDesc: 'Sale operatorie d’avanguardia per interventi generali e d’urgenza.',
    accent: '#1d4ed8',
    glow: 'rgba(29, 78, 216, 0.28)',
    bg: '#03050b',
    icon: Scissors,
    metrics: [
      { label: 'Sale Operatorie', value: '4 Moderne' },
      { label: 'Équipe', value: 'Sempre Pronta' },
      { label: 'Protocollo', value: 'Sterile 100%' },
    ],
    services: [
      { title: 'Chirurgia Generale', desc: 'Interventi programmati e minimamente invasivi con recupero rapido.' },
      { title: 'Chirurgia d’Urgenza', desc: 'Attivazione istantanea per emergenze dal Pronto Soccorso.' },
      { title: 'Post-Operatorio', desc: 'Gestione attenta del risveglio e della riabilitazione.' },
    ],
  },
  {
    id: 'terapia-intensiva',
    name: 'Terapia Intensiva',
    shortDesc: 'Monitoraggio vitale costante per pazienti in condizioni critiche.',
    accent: '#be123c',
    glow: 'rgba(190, 18, 60, 0.28)',
    bg: '#0a0305',
    icon: Activity,
    metrics: [
      { label: 'Monitoraggio', value: 'Continuo' },
      { label: 'Posti Letto', value: '10 ICU' },
      { label: 'Reazione', value: '< 60 sec' },
    ],
    services: [
      { title: 'Supporto Vitale', desc: 'Apparecchiature di ventilazione e monitoraggio multiparametrico.' },
      { title: 'Gestione Emergenze', desc: 'Staff altamente addestrato alla rianimazione avanzata.' },
      { title: 'Coordinamento Reparti', desc: 'Lavoro integrato con Cardiologia, Chirurgia e Pronto Soccorso.' },
    ],
  },
  {
    id: 'pediatria',
    name: 'Pediatria',
    shortDesc: 'Cura dedicata, ambiente accogliente e attenzione per i più piccoli.',
    accent: '#0284c7',
    glow: 'rgba(2, 132, 199, 0.28)',
    bg: '#03070b',
    icon: Baby,
    metrics: [
      { label: 'Ambiente', value: 'Accogliente' },
      { label: 'Specialisti', value: '24/7' },
      { label: 'Attenzione', value: '100%' },
    ],
    services: [
      { title: 'Visite Pediatriche', desc: 'Controlli della crescita e cure delicate per bambini e ragazzi.' },
      { title: 'Pronto Soccorso Pediatrico', desc: 'Percorso rapido e sereno in caso di urgenze.' },
      { title: 'Supporto Famiglie', desc: 'Accompagnamento costante e comunicazione chiara con i genitori.' },
    ],
  },
  {
    id: 'ginecologia',
    name: 'Ginecologia',
    shortDesc: 'Assistenza specialistica, ostetricia e percorsi di salute femminile.',
    accent: '#be185d',
    glow: 'rgba(190, 24, 93, 0.28)',
    bg: '#0a0307',
    icon: Sparkles,
    metrics: [
      { label: 'Reparto', value: 'Riservato' },
      { label: 'Ostetricia', value: '24/7' },
      { label: 'Cura', value: 'Dedicata' },
    ],
    services: [
      { title: 'Visite Specialistiche', desc: 'Consulenze, controlli di routine e diagnostica ecografica.' },
      { title: 'Ostetricia & Maternità', desc: 'Accompagnamento attento in ogni fase della gravidanza.' },
      { title: 'Sala Parto Protetta', desc: 'Équipe esperta in un ambiente sicuro e rispettoso.' },
    ],
  },
];

function createEmptyDeptData() {
  return {
    users: DEFAULT_USERS,
    roles: DEFAULT_ROLES,
    announcements: [],
    patients: [],
    messages: [],
    forms: [],
  };
}

function loadLocalData(deptId) {
  try {
    const raw = localStorage.getItem(`hvc_data_${deptId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...createEmptyDeptData(), ...parsed };
    }
  } catch {}
  return createEmptyDeptData();
}

function saveLocalData(deptId, data) {
  try {
    localStorage.setItem(`hvc_data_${deptId}`, JSON.stringify(data));
  } catch {}
}

export default function App() {
  const [selectedDeptId, setSelectedDeptId] = useState(null);
  const [view, setView] = useState('landing'); // 'landing' | 'login' | 'dashboard'
  const [activeTab, setActiveTab] = useState('panoramica');
  const [currentUser, setCurrentUser] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [deptData, setDeptData] = useState(createEmptyDeptData());
  const [loginId, setLoginId] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  // Form states
  const [commTitle, setCommTitle] = useState('');
  const [commBody, setCommBody] = useState('');
  const [commPriority, setCommPriority] = useState('Normale');

  const [patientName, setPatientName] = useState('');
  const [patientDiag, setPatientDiag] = useState('');
  const [patientStatus, setPatientStatus] = useState('In osservazione');
  const [patientSearch, setPatientSearch] = useState('');

  const [chatMsg, setChatMsg] = useState('');

  const [formType, setFormType] = useState('Rapporto Turno');
  const [formDate, setFormDate] = useState('');
  const [formShift, setFormShift] = useState('');
  const [formNotes, setFormNotes] = useState('');
  const [formFilter, setFormFilter] = useState('Tutti');

  const [newUserName, setNewUserName] = useState('');
  const [newUserId, setNewUserId] = useState('');
  const [newUserPass, setNewUserPass] = useState('');
  const [newUserRole, setNewUserRole] = useState('Medico');

  const [newRoleName, setNewRoleName] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [changePassVal, setChangePassVal] = useState('');
  const [showPassModal, setShowPassModal] = useState(false);

  const dept = DEPARTMENTS.find((d) => d.id === selectedDeptId) || null;

  useEffect(() => {
    if (!selectedDeptId) return;
    if (isFirebaseConfigured && db) {
      const ref = doc(db, 'vitalcore_departments', selectedDeptId);
      const unsub = onSnapshot(ref, (snap) => {
        if (snap.exists()) {
          setDeptData({ ...createEmptyDeptData(), ...snap.data() });
        } else {
          const initial = createEmptyDeptData();
          setDeptData(initial);
          setDoc(ref, initial).catch(() => {});
        }
      });
      return () => unsub();
    } else {
      setDeptData(loadLocalData(selectedDeptId));
    }
  }, [selectedDeptId]);

  const persistData = async (nextData) => {
    setDeptData(nextData);
    saveLocalData(selectedDeptId, nextData);
    if (isFirebaseConfigured && db && selectedDeptId) {
      try {
        await setDoc(doc(db, 'vitalcore_departments', selectedDeptId), nextData);
      } catch (e) {
        console.error('Errore salvataggio cloud:', e);
      }
    }
  };

  const openDepartment = (id) => {
    setSelectedDeptId(id);
    setView('landing');
    setCurrentUser(null);
    setActiveTab('panoramica');
    setDrawerOpen(false);
    setLoginError('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const found = deptData.users.find(
      (u) => u.id.toLowerCase() === loginId.trim().toLowerCase() && u.password === loginPass
    );
    if (!found) {
      setLoginError('Codice utente o password non validi.');
      return;
    }
    setCurrentUser(found);
    setLoginError('');
    setLoginId('');
    setLoginPass('');
    setView('dashboard');
  };

  const addAnnouncement = (e) => {
    e.preventDefault();
    if (!commTitle.trim() || !commBody.trim()) return;
    const item = {
      id: Date.now(),
      title: commTitle.trim(),
      body: commBody.trim(),
      priority: commPriority,
      author: currentUser?.name || 'Staff',
      date: new Date().toLocaleString('it-IT'),
    };
    persistData({ ...deptData, announcements: [item, ...deptData.announcements] });
    setCommTitle('');
    setCommBody('');
  };

  const addPatient = (e) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    const item = {
      id: Date.now(),
      name: patientName.trim(),
      diagnosis: patientDiag.trim() || 'Da valutare',
      status: patientStatus,
      doctor: currentUser?.name || 'Staff',
      date: new Date().toLocaleDateString('it-IT'),
    };
    persistData({ ...deptData, patients: [item, ...deptData.patients] });
    setPatientName('');
    setPatientDiag('');
  };

  const sendChat = (e) => {
    e.preventDefault();
    if (!chatMsg.trim()) return;
    const item = {
      id: Date.now(),
      sender: currentUser?.name || 'Staff',
      role: currentUser?.role || '',
      text: chatMsg.trim(),
      time: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
    };
    persistData({ ...deptData, messages: [...deptData.messages, item] });
    setChatMsg('');
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (!formDate.trim()) return;
    const item = {
      id: Date.now(),
      type: formType,
      date: formDate,
      shift: formShift,
      notes: formNotes,
      author: currentUser?.name || 'Staff',
    };
    persistData({ ...deptData, forms: [item, ...deptData.forms] });
    setFormDate('');
    setFormShift('');
    setFormNotes('');
  };

  const createStaffUser = (e) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserId.trim() || !newUserPass.trim()) return;
    const exists = deptData.users.some((u) => u.id.toLowerCase() === newUserId.trim().toLowerCase());
    if (exists) return;
    const u = {
      id: newUserId.trim(),
      name: newUserName.trim(),
      password: newUserPass.trim(),
      role: newUserRole,
      status: 'Fuori servizio',
      note: '',
    };
    persistData({ ...deptData, users: [...deptData.users, u] });
    setNewUserName('');
    setNewUserId('');
    setNewUserPass('');
  };

  const toggleMyStatus = (status) => {
    if (!currentUser) return;
    const updatedUsers = deptData.users.map((u) =>
      u.id === currentUser.id ? { ...u, status, note: statusNote } : u
    );
    setCurrentUser({ ...currentUser, status, note: statusNote });
    persistData({ ...deptData, users: updatedUsers });
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!changePassVal.trim() || !currentUser) return;
    const updatedUsers = deptData.users.map((u) =>
      u.id === currentUser.id ? { ...u, password: changePassVal.trim() } : u
    );
    setCurrentUser({ ...currentUser, password: changePassVal.trim() });
    persistData({ ...deptData, users: updatedUsers });
    setChangePassVal('');
    setShowPassModal(false);
  };

  const addRole = (e) => {
    e.preventDefault();
    if (!newRoleName.trim()) return;
    const r = {
      name: newRoleName.trim(),
      level: deptData.roles.length,
      color: dept?.accent || '#991b1b',
      perms: { homepage: false, users: false, viewMembers: true, comms: false },
    };
    persistData({ ...deptData, roles: [...deptData.roles, r] });
    setNewRoleName('');
  };

  // ================= HUB PRINCIPALE =================
  if (!dept) {
    return (
      <div className="min-h-screen bg-[#070304] text-stone-100 relative overflow-x-hidden">
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 20% 10%, rgba(153,27,27,0.22), transparent 45%), radial-gradient(circle at 80% 80%, rgba(127,29,29,0.16), transparent 50%)',
          }}
        />
        <header className="sticky top-0 z-30 backdrop-blur-md bg-black/50 border-b border-white/10">
          <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-900/80 border border-red-500/40 flex items-center justify-center">
                <HeartPulse className="w-5 h-5 text-red-200" />
              </div>
              <div>
                <div className="font-serif text-xl tracking-wide leading-none">Hospital Vital Core</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-stone-400 mt-1">
                  Hub Centrale &bull; 9 Reparti
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[11px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-stone-300">
              <Cloud className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isFirebaseConfigured ? 'Live Cloud' : 'Locale'}</span>
            </div>
          </div>
        </header>

        <main className="relative z-10 max-w-6xl mx-auto px-5 py-14 space-y-16">
          {/* Hero */}
          <section className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/60 border border-red-500/30 text-xs uppercase tracking-[0.2em] text-red-200">
              Community Roleplay &bull; Dal 2025
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-semibold tracking-tight leading-tight">
              BENVENUTO A <span className="text-red-400">HOSPITAL VITAL CORE</span>
            </h1>
            <p className="text-stone-300 text-base md:text-lg leading-relaxed">
              Hospital Vital Core è una community roleplay medica nata nel 2025, riconosciuta per la sua
              professionalità, serietà e spirito accogliente. Ospita 9 reparti specializzati gestiti da uno staff
              sempre gentile, preparato e pronto a rendere ogni turno un’esperienza coinvolgente e divertente.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href="#reparti"
                className="px-6 py-3 rounded-xl bg-red-800 hover:bg-red-700 transition font-medium inline-flex items-center gap-2"
              >
                Esplora i 9 Reparti <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#community"
                className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 transition font-medium"
              >
                La Nostra Community
              </a>
            </div>
          </section>

          {/* Badge evidenza */}
          <section id="community" className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <div className="font-serif text-3xl text-red-300">2025</div>
              <div className="text-xs uppercase tracking-[0.2em] text-stone-400 mt-1">Nata nel 2025</div>
              <p className="text-sm text-stone-400 mt-2">Una realtà consolidata, conosciuta e in continua crescita.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <div className="font-serif text-3xl text-red-300">9 Reparti</div>
              <div className="text-xs uppercase tracking-[0.2em] text-stone-400 mt-1">Struttura Completa</div>
              <p className="text-sm text-stone-400 mt-2">Ogni reparto ha il suo portale, colore, staff e archivio.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <div className="font-serif text-3xl text-red-300">100%</div>
              <div className="text-xs uppercase tracking-[0.2em] text-stone-400 mt-1">Personale Gentilissimo</div>
              <p className="text-sm text-stone-400 mt-2">Serietà e professionalità unite al divertimento del roleplay.</p>
            </div>
          </section>

          {/* Griglia 9 Reparti */}
          <section id="reparti" className="space-y-6">
            <div className="text-center">
              <div className="text-xs uppercase tracking-[0.25em] text-red-400">I Nostri Portali</div>
              <h2 className="font-serif text-4xl mt-1">Seleziona un Reparto</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {DEPARTMENTS.map((d) => {
                const Icon = d.icon;
                return (
                  <button
                    key={d.id}
                    onClick={() => openDepartment(d.id)}
                    className="group text-left p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/25 transition relative overflow-hidden"
                    style={{ boxShadow: `0 0 0 0 ${d.glow}` }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"
                      style={{ background: `radial-gradient(circle at top right, ${d.glow}, transparent 70%)` }}
                    />
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 border border-white/15"
                      style={{ backgroundColor: `${d.accent}33` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: '#fff' }} />
                    </div>
                    <h3 className="font-serif text-2xl">{d.name}</h3>
                    <p className="text-sm text-stone-400 mt-2 leading-relaxed">{d.shortDesc}</p>
                    <div className="mt-4 text-xs uppercase tracking-[0.18em] text-stone-300 group-hover:text-white inline-flex items-center gap-1">
                      Entra nel reparto &rarr;
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Social Links */}
          <section className="pt-8 border-t border-white/10 space-y-5">
            <div className="text-center">
              <div className="text-xs uppercase tracking-[0.25em] text-stone-400">Seguici &amp; Entra</div>
              <h3 className="font-serif text-3xl mt-1">Canali Ufficiali</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-sm inline-flex items-center gap-2 transition"
                >
                  <span>{s.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
                </a>
              ))}
            </div>
            <p className="text-center text-xs text-stone-500 pt-4">
              &copy; {new Date().getFullYear()} Hospital Vital Core &bull; Esperienza roleplay medica.
            </p>
          </section>
        </main>
      </div>
    );
  }

  const DeptIcon = dept.icon;
  const activeStaffCount = deptData.users.filter((u) => u.status === 'In servizio').length;
  const criticalCount = deptData.patients.filter((p) => p.status === 'Critico').length;
  const filteredPatients = deptData.patients.filter(
    (p) =>
      p.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
      p.diagnosis.toLowerCase().includes(patientSearch.toLowerCase()) ||
      p.doctor.toLowerCase().includes(patientSearch.toLowerCase())
  );
  const filteredForms =
    formFilter === 'Tutti' ? deptData.forms : deptData.forms.filter((f) => f.type === formFilter);

  // ================= LOGIN REPARTO =================
  if (view === 'login') {
    return (
      <div
        className="min-h-screen text-stone-100 flex items-center justify-center p-5 relative"
        style={{ backgroundColor: dept.bg }}
      >
        <div
          className="fixed inset-0 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 20%, ${dept.glow}, transparent 60%)` }}
        />
        <div className="relative z-10 w-full max-w-md space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center border border-white/20"
                style={{ backgroundColor: dept.accent }}
              >
                <DeptIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif text-xl leading-none">Hospital Vital Core</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-stone-400 mt-1">
                  {dept.name}
                </div>
              </div>
            </div>
            <button
              onClick={() => setView('landing')}
              className="text-xs text-stone-300 hover:text-white inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Home
            </button>
          </div>

          <form
            onSubmit={handleLogin}
            className="p-7 rounded-2xl bg-black/50 backdrop-blur-md border border-white/10 space-y-5"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/15"
                style={{ backgroundColor: `${dept.accent}33` }}
              >
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Area Riservata</div>
                <h1 className="font-serif text-3xl leading-none">Accesso Staff</h1>
              </div>
            </div>

            {loginError && (
              <div className="text-xs text-red-300 bg-red-950/60 border border-red-500/30 rounded-lg px-3 py-2">
                {loginError}
              </div>
            )}

            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 block mb-1.5">
                Codice Utente
              </label>
              <input
                type="text"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="ES. dimare"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-white/30"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-stone-400 block mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-white/30"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-medium transition hover:brightness-110"
              style={{ backgroundColor: dept.accent }}
            >
              Entra nel reparto
            </button>
            <p className="text-[11px] text-center text-stone-500">
              Credenziali fornite dal Primario o dal Super Admin.
            </p>
          </form>
        </div>
      </div>
    );
  }

  // ================= DASHBOARD INTERNA =================
  if (view === 'dashboard' && currentUser) {
    const navItems = [
      { id: 'panoramica', label: 'Panoramica', icon: Activity },
      { id: 'cartelle', label: 'Cartelle Pazienti', icon: FileText },
      { id: 'chat', label: 'Chat di Reparto', icon: MessageSquare },
      { id: 'moduli', label: 'Moduli', icon: ClipboardList },
      { id: 'turni', label: 'Monitor & Turni', icon: Clock },
      { id: 'staff', label: 'Staff', icon: Users },
      { id: 'ruoli', label: 'Ruoli & Permessi', icon: Shield },
    ];

    return (
      <div className="min-h-screen text-stone-100 relative" style={{ backgroundColor: dept.bg }}>
        <div
          className="fixed inset-0 pointer-events-none"
          style={{ background: `radial-gradient(circle at 80% 0%, ${dept.glow}, transparent 55%)` }}
        />

        {/* Topbar */}
        <header className="sticky top-0 z-30 backdrop-blur-md bg-black/50 border-b border-white/10">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center border border-white/20"
                style={{ backgroundColor: dept.accent }}
              >
                <DeptIcon className="w-4 h-4" />
              </div>
              <div>
                <div className="font-serif text-lg leading-none">{dept.name}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Vital Core</div>
              </div>
            </div>
            <button
              onClick={() => setDrawerOpen(true)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex">
            <div className="fixed inset-0 bg-black/70" onClick={() => setDrawerOpen(false)} />
            <div className="relative z-10 w-80 max-w-[85vw] bg-[#0d0808] border-r border-white/10 p-5 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-serif text-xl">Hospital Vital Core</div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-stone-400">{dept.name}</div>
                  </div>
                  <button onClick={() => setDrawerOpen(false)} className="p-1.5 rounded-lg bg-white/5">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {navItems.map((n) => {
                    const Ico = n.icon;
                    return (
                      <button
                        key={n.id}
                        onClick={() => {
                          setActiveTab(n.id);
                          setDrawerOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                          activeTab === n.id ? 'bg-white/10 text-white' : 'text-stone-400 hover:bg-white/5'
                        }`}
                      >
                        <Ico className="w-4 h-4" />
                        <span>{n.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
                <div>
                  <div className="font-medium">{currentUser.name}</div>
                  <div className="text-[11px] text-stone-400">{currentUser.id} &bull; {currentUser.role}</div>
                </div>
                <button
                  onClick={() => setShowPassModal(true)}
                  className="w-full text-left text-xs text-stone-300 hover:text-white"
                >
                  Cambia password
                </button>
                <button
                  onClick={() => {
                    setCurrentUser(null);
                    setView('landing');
                    setDrawerOpen(false);
                  }}
                  className="w-full text-left text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1"
                >
                  <LogOut className="w-3.5 h-3.5" /> Esci
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal cambio password */}
        {showPassModal && (
          <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
            <form
              onSubmit={handleChangePassword}
              className="w-full max-w-sm p-6 rounded-2xl bg-[#120b0b] border border-white/15 space-y-4"
            >
              <h3 className="font-serif text-2xl">Cambia Password</h3>
              <input
                type="password"
                value={changePassVal}
                onChange={(e) => setChangePassVal(e.target.value)}
                placeholder="Nuova password"
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10"
              />
              <div className="flex gap-2 justify-end">
                <button type="button" onClick={() => setShowPassModal(false)} className="px-4 py-2 text-xs text-stone-400">
                  Annulla
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl text-xs font-medium" style={{ backgroundColor: dept.accent }}>
                  Salva
                </button>
              </div>
            </form>
          </div>
        )}

        <main className="relative z-10 max-w-5xl mx-auto px-4 py-8 space-y-6">
          {activeTab === 'panoramica' && (
            <>
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-stone-400">Panoramica</div>
                <h1 className="font-serif text-4xl mt-1">Buon turno, {currentUser.name}</h1>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Staff in servizio</div>
                  <div className="font-serif text-4xl mt-2">{activeStaffCount}</div>
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Pazienti ricoverati</div>
                  <div className="font-serif text-4xl mt-2">{deptData.patients.length}</div>
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Pazienti critici</div>
                  <div className="font-serif text-4xl mt-2 text-red-400">{criticalCount}</div>
                </div>
              </div>

              <form onSubmit={addAnnouncement} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="font-medium">Nuova comunicazione</div>
                <input
                  value={commTitle}
                  onChange={(e) => setCommTitle(e.target.value)}
                  placeholder="Titolo"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <textarea
                  value={commBody}
                  onChange={(e) => setCommBody(e.target.value)}
                  placeholder="Messaggio per lo staff..."
                  rows={2}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-2">
                    {['Normale', 'Alta', 'Alert critico'].map((p) => (
                      <button
                        type="button"
                        key={p}
                        onClick={() => setCommPriority(p)}
                        className={`px-3 py-1 rounded-full text-xs border ${
                          commPriority === p ? 'border-white/40 bg-white/15' : 'border-white/10 text-stone-400'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1"
                    style={{ backgroundColor: dept.accent }}
                  >
                    <Send className="w-3.5 h-3.5" /> Pubblica
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                {deptData.announcements.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 text-center text-stone-400 text-sm">
                    Nessuna comunicazione presente.
                  </div>
                ) : (
                  deptData.announcements.map((a) => (
                    <div key={a.id} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium">{a.title}</span>
                        <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-white/10">{a.priority}</span>
                      </div>
                      <p className="text-sm text-stone-300 mt-1">{a.body}</p>
                      <div className="text-[11px] text-stone-500 mt-2">{a.author} &bull; {a.date}</div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {activeTab === 'cartelle' && (
            <>
              <h1 className="font-serif text-4xl">Archivio Clinico</h1>
              <form onSubmit={addPatient} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 grid grid-cols-1 md:grid-cols-4 gap-3">
                <input
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Nome paziente"
                  className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <input
                  value={patientDiag}
                  onChange={(e) => setPatientDiag(e.target.value)}
                  placeholder="Diagnosi"
                  className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <select
                  value={patientStatus}
                  onChange={(e) => setPatientStatus(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#150e0e] border border-white/10 text-sm"
                >
                  <option>In osservazione</option>
                  <option>Critico</option>
                  <option>Dimesso</option>
                </select>
                <button type="submit" className="px-4 py-2 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-1" style={{ backgroundColor: dept.accent }}>
                  <Plus className="w-4 h-4" /> Nuova cartella
                </button>
              </form>
              <div className="relative">
                <Search className="w-4 h-4 text-stone-500 absolute left-3.5 top-3" />
                <input
                  value={patientSearch}
                  onChange={(e) => setPatientSearch(e.target.value)}
                  placeholder="Cerca paziente, diagnosi, medico..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
              </div>
              <div className="space-y-2">
                {filteredPatients.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 text-center text-stone-400 text-sm">
                    Nessuna cartella trovata.
                  </div>
                ) : (
                  filteredPatients.map((p) => (
                    <div key={p.id} className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                      <div>
                        <div className="font-medium">{p.name}</div>
                        <div className="text-xs text-stone-400">{p.diagnosis} &bull; {p.doctor} &bull; {p.date}</div>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-white/10">{p.status}</span>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {activeTab === 'chat' && (
            <>
              <h1 className="font-serif text-4xl">Chat di Reparto</h1>
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 h-96 flex flex-col justify-between">
                <div className="overflow-y-auto space-y-3 pr-1">
                  {deptData.messages.length === 0 ? (
                    <div className="text-center text-stone-500 text-sm pt-20">Nessun messaggio ancora.</div>
                  ) : (
                    deptData.messages.map((m) => (
                      <div key={m.id} className="p-3 rounded-xl bg-white/5 border border-white/5">
                        <div className="text-xs text-stone-400">{m.sender} ({m.role}) &bull; {m.time}</div>
                        <div className="text-sm mt-1">{m.text}</div>
                      </div>
                    ))
                  )}
                </div>
                <form onSubmit={sendChat} className="flex gap-2 pt-3 border-t border-white/10">
                  <input
                    value={chatMsg}
                    onChange={(e) => setChatMsg(e.target.value)}
                    placeholder="Scrivi un messaggio..."
                    className="flex-1 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                  />
                  <button type="submit" className="px-4 py-2 rounded-xl text-sm font-medium" style={{ backgroundColor: dept.accent }}>
                    Invia
                  </button>
                </form>
              </div>
            </>
          )}

          {activeTab === 'moduli' && (
            <>
              <h1 className="font-serif text-4xl">Modulistica di reparto</h1>
              <form onSubmit={submitForm} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {['Rapporto Turno', 'Intervento', 'Richiesta Assenza'].map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setFormType(t)}
                      className={`px-3 py-1.5 rounded-xl text-xs border ${
                        formType === t ? 'bg-white/15 border-white/40' : 'border-white/10 text-stone-400'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                  />
                  <input
                    value={formShift}
                    onChange={(e) => setFormShift(e.target.value)}
                    placeholder="Orario (es. 14:00 - 18:00)"
                    className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                  />
                </div>
                <textarea
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Dettagli o note..."
                  rows={2}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <button type="submit" className="px-4 py-2 rounded-xl text-sm font-medium" style={{ backgroundColor: dept.accent }}>
                  Invia modulo
                </button>
              </form>
              <div className="flex flex-wrap gap-2">
                {['Tutti', 'Rapporto Turno', 'Intervento', 'Richiesta Assenza'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFormFilter(f)}
                    className={`px-3 py-1 rounded-full text-xs ${
                      formFilter === f ? 'bg-white/15 text-white' : 'text-stone-400 bg-white/5'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                {filteredForms.length === 0 ? (
                  <div className="p-6 rounded-xl bg-white/[0.02] border border-white/10 text-center text-stone-400 text-sm">
                    Archivio vuoto.
                  </div>
                ) : (
                  filteredForms.map((f) => (
                    <div key={f.id} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                      <div className="flex justify-between text-sm font-medium">
                        <span>{f.type}</span>
                        <span className="text-stone-400 text-xs">{f.date}</span>
                      </div>
                      <div className="text-xs text-stone-400 mt-1">{f.author} &bull; {f.shift}</div>
                      {f.notes && <p className="text-sm text-stone-300 mt-1">{f.notes}</p>}
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {activeTab === 'turni' && (
            <>
              <h1 className="font-serif text-4xl">Monitor &amp; Turni</h1>
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="text-sm font-medium">Il tuo stato: <span className="text-emerald-400">{currentUser.status}</span></div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => toggleMyStatus('In servizio')} className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-sm">
                    In servizio
                  </button>
                  <button onClick={() => toggleMyStatus('Fuori servizio')} className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-sm">
                    Fuori servizio
                  </button>
                </div>
                <input
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="Posizione / nota (es. Sala 2)"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
              </div>
              <div className="space-y-2">
                {deptData.users.map((u) => (
                  <div key={u.id} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${u.status === 'In servizio' ? 'bg-emerald-400' : 'bg-stone-600'}`} />
                      <div>
                        <div className="text-sm font-medium">{u.name}</div>
                        {u.note && <div className="text-[11px] text-stone-400">{u.note}</div>}
                      </div>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                      {u.role}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'staff' && (
            <>
              <h1 className="font-serif text-4xl">Membri del reparto</h1>
              <form onSubmit={createStaffUser} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
                <input
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="Nome"
                  className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <input
                  value={newUserId}
                  onChange={(e) => setNewUserId(e.target.value)}
                  placeholder="Codice ID"
                  className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <input
                  value={newUserPass}
                  onChange={(e) => setNewUserPass(e.target.value)}
                  placeholder="Password"
                  className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#150e0e] border border-white/10 text-sm"
                >
                  {deptData.roles.map((r) => (
                    <option key={r.name}>{r.name}</option>
                  ))}
                </select>
                <button type="submit" className="px-4 py-2 rounded-xl text-sm font-medium" style={{ backgroundColor: dept.accent }}>
                  + Crea
                </button>
              </form>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {deptData.users.map((u) => (
                  <div key={u.id} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="font-medium">{u.name}</div>
                    <div className="text-xs text-stone-400 mt-0.5">ID: {u.id} &bull; Ruolo: {u.role}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'ruoli' && (
            <>
              <h1 className="font-serif text-4xl">Ruoli &amp; Permessi</h1>
              <form onSubmit={addRole} className="flex gap-2">
                <input
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  placeholder="Nome nuovo ruolo..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <button type="submit" className="px-4 py-2.5 rounded-xl text-sm font-medium" style={{ backgroundColor: dept.accent }}>
                  + Aggiungi
                </button>
              </form>
              <div className="space-y-3">
                {deptData.roles.map((r) => (
                  <div key={r.name} className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{r.name}</div>
                      <div className="text-xs text-stone-400">Livello {r.level}</div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    );
  }

  // ================= LANDING REPARTO =================
  return (
    <div className="min-h-screen text-stone-100 relative overflow-x-hidden" style={{ backgroundColor: dept.bg }}>
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 20% 0%, ${dept.glow}, transparent 50%), radial-gradient(circle at 90% 90%, ${dept.glow}, transparent 50%)`,
        }}
      />
      <header className="sticky top-0 z-30 backdrop-blur-md bg-black/50 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedDeptId(null)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
              title="Torna all'Hub"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center border border-white/20"
              style={{ backgroundColor: dept.accent }}
            >
              <DeptIcon className="w-4 h-4" />
            </div>
            <div>
              <div className="font-serif text-lg leading-none">Hospital Vital Core</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-stone-400">{dept.name}</div>
            </div>
          </div>
          <button
            onClick={() => setView('login')}
            className="px-4 py-2 rounded-xl text-xs font-medium transition hover:brightness-110"
            style={{ backgroundColor: dept.accent }}
          >
            Area Staff
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-5 py-16 space-y-16">
        <section className="space-y-6 max-w-2xl">
          <div className="text-xs uppercase tracking-[0.25em] text-stone-300">
            Hospital Vital Core &bull; Reparto di {dept.name}
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-semibold leading-tight">
            {dept.name.toUpperCase()}
          </h1>
          <p className="text-stone-300 text-lg leading-relaxed">{dept.shortDesc}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#servizi"
              className="px-6 py-3 rounded-xl font-medium inline-flex items-center gap-2"
              style={{ backgroundColor: dept.accent }}
            >
              Scopri il reparto <ArrowDown className="w-4 h-4" />
            </a>
            <button
              onClick={() => setView('login')}
              className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 font-medium"
            >
              Accesso staff
            </button>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {dept.metrics.map((m) => (
            <div key={m.label} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] uppercase tracking-[0.22em] text-stone-400">{m.label}</div>
              <div className="font-serif text-3xl mt-1">{m.value}</div>
            </div>
          ))}
        </section>

        <div className="w-full overflow-hidden opacity-70">
          <svg viewBox="0 0 600 60" className="w-full h-12" fill="none">
            <path
              d="M0 30 L200 30 L215 10 L230 50 L245 30 L270 30 L280 20 L295 30 L600 30"
              stroke={dept.accent}
              strokeWidth="2"
              className="ecg-line"
            />
          </svg>
        </div>

        <section id="servizi" className="space-y-6">
          <div className="text-xs uppercase tracking-[0.25em] text-stone-400">I Servizi</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {dept.services.map((s) => (
              <div key={s.title} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <h3 className="font-serif text-2xl">{s.title}</h3>
                <p className="text-sm text-stone-400 mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="pt-8 border-t border-white/10 space-y-4">
          <div className="flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs inline-flex items-center gap-1.5"
              >
                {s.label} <ExternalLink className="w-3 h-3 text-stone-400" />
              </a>
            ))}
          </div>
          <div className="text-xs text-stone-500">
            &copy; {new Date().getFullYear()} Hospital Vital Core &bull; {dept.name}
          </div>
        </footer>
      </main>
    </div>
  );
}
