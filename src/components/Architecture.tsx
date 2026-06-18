import { 
  Server, Monitor, Shield, Code, Database, Cloud, 
  ArrowDown, ChevronDown, ChevronUp
} from 'lucide-react';
import { useState } from 'react';
import { architectureLayers } from '../data/sihData';

const layerIcons: React.ReactNode[] = [
  <Monitor size={22} />,
  <Shield size={22} />,
  <Shield size={22} />,
  <Code size={22} />,
  <Database size={22} />,
  <Cloud size={22} />,
];

export default function Architecture() {
  const [expandedLayer, setExpandedLayer] = useState<number | null>(null);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-4 md:mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shrink-0">
            <Server size={18} />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg md:text-2xl font-bold text-slate-800">Architecture Système</h1>
            <p className="text-xs md:text-sm text-slate-500">6 couches — Du frontend à l'infrastructure</p>
          </div>
        </div>
      </div>

      {/* Architecture Diagram - Layered View */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 md:p-6 mb-4 md:mb-6">
        <h2 className="text-base md:text-lg font-semibold text-slate-800 mb-4 md:mb-6">Vue en couches (Top-Down)</h2>
        <div className="space-y-2">
          {architectureLayers.map((layer, i) => {
            const isExpanded = expandedLayer === i;
            const isLast = i === architectureLayers.length - 1;
            
            return (
              <div key={i}>
                <div 
                  className="rounded-xl overflow-hidden border-2 transition-all cursor-pointer hover:shadow-lg"
                  style={{ borderColor: layer.color + '40', backgroundColor: layer.color + '08' }}
                  onClick={() => setExpandedLayer(isExpanded ? null : i)}
                >
                  <div className="p-3 md:p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
                      <div 
                        className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: layer.color }}
                      >
                        {layerIcons[i]}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 md:gap-2 flex-wrap">
                          <span className="text-[10px] md:text-xs font-bold text-white px-1.5 md:px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: layer.color }}>
                            C{i + 1}
                          </span>
                          <span className="text-xs md:text-sm font-bold text-slate-800 truncate">{layer.name}</span>
                        </div>
                        <p className="text-[10px] md:text-xs text-slate-500 mt-0.5 truncate">{layer.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
                      <span className="text-[10px] md:text-xs text-slate-400 hidden sm:block">{layer.components.length} composants</span>
                      {isExpanded ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-3 md:px-4 pb-3 md:pb-4 animate-fade-in">
                      <div className="grid sm:grid-cols-2 gap-1.5 md:gap-2">
                        {layer.components.map((comp, j) => (
                          <div 
                            key={j}
                            className="flex items-center gap-2 p-2.5 rounded-lg bg-white/80 border border-slate-200/60"
                          >
                            <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: layer.color }} />
                            <span className="text-xs text-slate-700">{comp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Arrow between layers */}
                {!isLast && (
                  <div className="flex justify-center py-1.5">
                    <ArrowDown size={18} className="text-slate-300" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Data Flow Diagram */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 md:p-6 mb-4 md:mb-6">
        <h2 className="text-base md:text-lg font-semibold text-slate-800 mb-4 md:mb-6">Flux d'une requête HTTP (sécurisée)</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-row items-stretch gap-2 md:gap-3">
          {[
            { step: '1', title: 'Client', desc: 'Requête HTTP avec JWT (httpOnly cookie)', color: '#3B82F6', icon: '🌐' },
            { step: '2', title: 'API Gateway', desc: 'TLS termination, Rate limiting, CORS', color: '#EF4444', icon: '🛡️' },
            { step: '3', title: 'Auth Middleware', desc: 'Vérification JWT, extraction du rôle', color: '#F59E0B', icon: '🔑' },
            { step: '4', title: 'RBAC Middleware', desc: 'Contrôle des permissions par endpoint', color: '#F59E0B', icon: '🔒' },
            { step: '5', title: 'Controller', desc: 'Validation des données entrantes', color: '#10B981', icon: '⚙️' },
            { step: '6', title: 'Service', desc: 'Logique métier + filtrage par rôle', color: '#10B981', icon: '🧠' },
            { step: '7', title: 'PostgreSQL', desc: 'RLS policies + requête paramétrée', color: '#8B5CF6', icon: '🗄️' },
            { step: '8', title: 'Audit Log', desc: 'Enregistrement dans audit_logs', color: '#6366F1', icon: '📝' },
            { step: '9', title: 'Réponse', desc: 'JSON filtré selon le rôle', color: '#3B82F6', icon: '📤' },
          ].map((item, i) => (
            <div key={i} className="flex-1 relative">
              <div className="p-2 md:p-3 rounded-xl border-2 text-center h-full flex flex-col items-center justify-center" style={{ borderColor: item.color + '40', backgroundColor: item.color + '08' }}>
                <div className="text-base md:text-xl mb-0.5 md:mb-1">{item.icon}</div>
                <div className="text-[9px] md:text-[10px] font-bold text-white px-1 md:px-1.5 py-0.5 rounded-full mb-1 md:mb-1.5" style={{ backgroundColor: item.color }}>
                  {item.step}
                </div>
                <div className="text-[10px] md:text-xs font-bold text-slate-800">{item.title}</div>
                <div className="text-[8px] md:text-[10px] text-slate-500 mt-0.5 leading-tight hidden sm:block">{item.desc}</div>
              </div>
              {i < 8 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-300">→</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-6">
        {[
          {
            title: 'Frontend',
            color: '#3B82F6',
            techs: [
              { name: 'React 18+', desc: 'SPA avec routing client' },
              { name: 'TypeScript', desc: 'Typage statique obligatoire' },
              { name: 'Tailwind CSS', desc: 'Design system utility-first' },
              { name: 'Axios', desc: 'Client HTTP avec interceptors JWT' },
              { name: 'React Query', desc: 'Cache et synchronisation serveur' },
              { name: 'Zustand', desc: 'State management léger' },
            ]
          },
          {
            title: 'Backend',
            color: '#10B981',
            techs: [
              { name: 'Node.js + Express', desc: 'API REST avec TypeScript' },
              { name: 'Passport.js + JWT', desc: 'Authentification et sessions' },
              { name: 'TypeORM / Prisma', desc: 'ORM avec migrations' },
              { name: 'class-validator', desc: 'Validation DTO côté serveur' },
              { name: 'Bull (Redis)', desc: 'Queue pour tâches asynchrones' },
              { name: 'Winston', desc: 'Logging structuré' },
            ]
          },
          {
            title: 'Infrastructure',
            color: '#8B5CF6',
            techs: [
              { name: 'PostgreSQL 15+', desc: 'SGBD principal avec RLS' },
              { name: 'Redis', desc: 'Cache, sessions, rate limiting' },
              { name: 'Docker + K8s', desc: 'Conteneurisation et orchestration' },
              { name: 'Nginx', desc: 'Reverse proxy + API Gateway' },
              { name: 'Prometheus + Grafana', desc: 'Monitoring et alertes' },
              { name: 'ELK Stack', desc: 'Centralized logging' },
            ]
          }
        ].map((section) => (
          <div key={section.title} className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
            <div className="p-4 border-b border-slate-100" style={{ borderBottomColor: section.color + '30' }}>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: section.color }} />
                <h3 className="text-sm font-bold text-slate-800">{section.title}</h3>
              </div>
            </div>
            <div className="p-3 space-y-2">
              {section.techs.map((tech) => (
                <div key={tech.name} className="flex items-start gap-2 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: section.color }} />
                  <div>
                    <div className="text-xs font-semibold text-slate-700">{tech.name}</div>
                    <div className="text-[10px] text-slate-500">{tech.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Deployment Diagram */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 md:p-6 text-white">
        <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4 flex items-center gap-2">
          <Cloud size={18} className="text-indigo-400" />
          Topologie de déploiement
        </h3>
        <pre className="code-block text-[9px] md:text-xs leading-relaxed overflow-x-auto">
{`
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           INFRASTRUCTURE CLOUD / ON-PREMISE                     │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│   ┌──────────────┐     ┌──────────────────────────────────────────────────┐     │
│   │  CDN / WAF   │────▶│              NGINX REVERSE PROXY                │     │
│   │  (CloudFlare)│     │         SSL/TLS Termination + LB                │     │
│   └──────────────┘     └───────────┬──────────────────────┬───────────────┘     │
│                                    │                      │                     │
│                          ┌─────────▼────────┐   ┌─────────▼────────┐           │
│                          │   API Server 1   │   │   API Server 2   │           │
│                          │  (Node.js/Express)│  │  (Node.js/Express)│           │
│                          │  Port: 3000      │   │  Port: 3001      │           │
│                          └─────────┬────────┘   └─────────┬────────┘           │
│                                    │                      │                     │
│                                    └──────────┬───────────┘                     │
│                                               │                                 │
│                          ┌────────────────────▼──────────────────────┐          │
│                          │         KUBERNETES CLUSTER                │          │
│                          │  ┌─────────────┐  ┌─────────────────┐    │          │
│                          │  │   Redis     │  │   PostgreSQL    │    │          │
│                          │  │  Cluster    │  │   Primary +     │    │          │
│                          │  │  (Cache +   │  │   2 Replicas    │    │          │
│                          │  │   Sessions) │  │   (HA)          │    │          │
│                          │  └─────────────┘  └─────────────────┘    │          │
│                          │  ┌─────────────────────────────────────┐ │          │
│                          │  │  Monitoring: Prometheus + Grafana   │ │          │
│                          │  │  Logging: ELK Stack                 │ │          │
│                          │  │  Backup: WAL-G (PITR)               │ │          │
│                          │  └─────────────────────────────────────┘ │          │
│                          └──────────────────────────────────────────┘          │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
`}
        </pre>
      </div>
    </div>
  );
}
