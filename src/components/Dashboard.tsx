import { 
  Shield, Users, Stethoscope, Heart, UserPlus, Calculator, 
  Pill, Database, Server, Lock, Activity, Layers, ArrowRight,
  CheckCircle2, AlertTriangle, TrendingUp, FileText
} from 'lucide-react';
import { roles, modules, databaseTables, securityRules, architectureLayers } from '../data/sihData';
import type { Section } from './Sidebar';

interface DashboardProps {
  onNavigate: (section: Section) => void;
}

const roleIcons: Record<string, React.ReactNode> = {
  Shield: <Shield size={18} />,
  Stethoscope: <Stethoscope size={18} />,
  Heart: <Heart size={18} />,
  UserPlus: <UserPlus size={18} />,
  Calculator: <Calculator size={18} />,
  Pill: <Pill size={18} />,
};

const stats = [
  { label: 'Rôles configurés', value: roles.length, icon: <Users size={20} />, color: 'from-blue-500 to-blue-600' },
  { label: 'Modules fonctionnels', value: modules.length, icon: <Layers size={20} />, color: 'from-emerald-500 to-emerald-600' },
  { label: 'Tables en base', value: databaseTables.length, icon: <Database size={20} />, color: 'from-violet-500 to-violet-600' },
  { label: 'Règles de sécurité', value: securityRules.length, icon: <Lock size={20} />, color: 'from-red-500 to-red-600' },
  { label: 'Couches architecture', value: architectureLayers.length, icon: <Server size={20} />, color: 'from-amber-500 to-amber-600' },
  { label: 'Schémas BDD', value: 5, icon: <FileText size={20} />, color: 'from-cyan-500 to-cyan-600' },
];

export default function Dashboard({ onNavigate }: DashboardProps) {
  const criticalRules = securityRules.filter(r => r.severity === 'critical').length;
  
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-xl md:rounded-2xl bg-gradient-to-br from-hospital-blue-dark via-hospital-blue to-hospital-purple p-5 md:p-8 text-white mb-6 md:mb-8">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-0 left-20 w-48 h-48 rounded-full bg-blue-300/30 blur-2xl" />
        </div>
        <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3 md:mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur-sm animate-pulse-glow">
              <Activity size={22} />
            </div>
            <div>
              <h1 className="text-xl md:text-3xl font-bold tracking-tight">Système d'Information Hospitalier</h1>
              <p className="text-blue-200 text-xs md:text-sm mt-0.5 md:mt-1">Architecture complète — RBAC, Sécurité, Modèle de données</p>
            </div>
          </div>
          <p className="text-blue-100 max-w-3xl leading-relaxed mt-4">
            Conception d'un SIH complet, sécurisé et multi-utilisateurs avec contrôle d'accès strict basé sur les rôles (RBAC).
            L'administrateur système est le seul à posséder un accès global, omniscient et sans restriction à l'ensemble des données.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-6 md:mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-4 border border-slate-200/80 hover:shadow-lg hover:border-slate-300 transition-all duration-300 group">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform`}>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
        {/* Roles Overview */}
        <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
          <div className="p-3 md:p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <h2 className="text-sm md:text-lg font-semibold text-slate-800">Profils utilisateurs</h2>
              <p className="text-[10px] md:text-xs text-slate-500 mt-0.5">6 rôles avec permissions distinctes</p>
            </div>
            <button 
              onClick={() => onNavigate('rbac')}
              className="text-[10px] md:text-xs text-hospital-blue hover:text-hospital-blue-dark flex items-center gap-1 font-medium shrink-0"
            >
              <span className="hidden sm:inline">Voir la matrice</span>
              <ArrowRight size={12} />
            </button>
          </div>
          <div className="p-3 md:p-4 space-y-1 md:space-y-2">
            {roles.map((role) => (
              <div key={role.id} className="flex items-center gap-2 md:gap-3 p-2 md:p-3 rounded-lg hover:bg-slate-50 transition-colors group">
                <div 
                  className="w-8 h-8 md:w-9 md:h-9 rounded-lg flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: role.color }}
                >
                  {roleIcons[role.icon] || <Users size={14} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs md:text-sm font-semibold text-slate-800 truncate">{role.label}</div>
                  <div className="text-[10px] md:text-xs text-slate-500 truncate">{role.description.slice(0, 60)}...</div>
                </div>
                {role.id === 'admin' && (
                  <span className="px-2 py-0.5 text-[10px] bg-red-50 text-red-600 border border-red-200 rounded-full font-medium shrink-0">
                    Accès total
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Modules Overview */}
        <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
          <div className="p-3 md:p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <h2 className="text-sm md:text-lg font-semibold text-slate-800">Modules fonctionnels</h2>
              <p className="text-[10px] md:text-xs text-slate-500 mt-0.5">6 modules interconnectés</p>
            </div>
            <button 
              onClick={() => onNavigate('modules')}
              className="text-[10px] md:text-xs text-hospital-blue hover:text-hospital-blue-dark flex items-center gap-1 font-medium shrink-0"
            >
              <span className="hidden sm:inline">Explorer</span>
              <ArrowRight size={12} />
            </button>
          </div>
          <div className="p-3 md:p-4 grid grid-cols-2 gap-2 md:gap-3">
            {modules.map((mod) => {
              const colors: Record<string, string> = {
                users: 'from-red-500 to-rose-600',
                patients: 'from-amber-500 to-orange-600',
                dme: 'from-blue-500 to-indigo-600',
                hospitalisation: 'from-emerald-500 to-teal-600',
                pharmacie: 'from-cyan-500 to-blue-600',
                facturation: 'from-violet-500 to-purple-600',
              };
              return (
                <div key={mod.id} className="p-2 md:p-3 rounded-lg bg-slate-50 border border-slate-200/60 hover:border-slate-300 transition-all">
                  <div className={`w-7 h-7 md:w-8 md:h-8 rounded-lg bg-gradient-to-br ${colors[mod.id] || 'from-slate-500 to-slate-600'} flex items-center justify-center text-white mb-1.5 md:mb-2`}>
                    <Database size={12} />
                  </div>
                  <div className="text-[11px] md:text-sm font-semibold text-slate-700 leading-tight truncate">{mod.label}</div>
                  <div className="text-[9px] md:text-[10px] text-slate-500 mt-0.5 md:mt-1">{mod.subModules.length} sous-modules</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Security Summary */}
      <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden mb-6 md:mb-8">
          <div className="p-3 md:p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <h2 className="text-sm md:text-lg font-semibold text-slate-800">Sécurité & Conformité</h2>
              <p className="text-[10px] md:text-xs text-slate-500 mt-0.5">Résumé des mesures de protection</p>
            </div>
            <button 
              onClick={() => onNavigate('security')}
              className="text-[10px] md:text-xs text-hospital-blue hover:text-hospital-blue-dark flex items-center gap-1 font-medium shrink-0"
            >
              <span className="hidden sm:inline">Voir toutes les règles</span>
              <ArrowRight size={12} />
            </button>
          </div>
        <div className="p-4 md:p-5 grid sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200/60">
            <AlertTriangle size={20} className="text-red-500 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-red-800">{criticalRules} règles critiques</div>
              <div className="text-xs text-red-600 mt-1">Authentification, RBAC, RLS, Audit, Mots de passe</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-emerald-50 border border-emerald-200/60">
            <CheckCircle2 size={20} className="text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-emerald-800">Isolation des données</div>
              <div className="text-xs text-emerald-600 mt-1">5 schémas PostgreSQL + RLS Policies + filtrage applicatif</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 border border-blue-200/60">
            <TrendingUp size={20} className="text-blue-500 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-blue-800">Audit complet</div>
              <div className="text-xs text-blue-600 mt-1">Journalisation de toutes les actions sensibles avec traçabilité</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Architecture */}
      <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
          <div className="p-3 md:p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <h2 className="text-sm md:text-lg font-semibold text-slate-800">Architecture en couches</h2>
              <p className="text-[10px] md:text-xs text-slate-500 mt-0.5">6 couches de l'infrastructure SIH</p>
            </div>
            <button 
              onClick={() => onNavigate('architecture')}
              className="text-[10px] md:text-xs text-hospital-blue hover:text-hospital-blue-dark flex items-center gap-1 font-medium shrink-0"
            >
              <span className="hidden sm:inline">Détails</span>
              <ArrowRight size={12} />
            </button>
          </div>
          <div className="p-3 md:p-5">
          <div className="space-y-3">
            {architectureLayers.map((layer, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ backgroundColor: layer.color }}>
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-700">{layer.name}</span>
                    <span className="text-[10px] text-slate-400">{layer.components.length} composants</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1.5">
                    <div 
                      className="h-1.5 rounded-full transition-all duration-1000" 
                      style={{ width: `${(architectureLayers.length - i) * (100 / architectureLayers.length)}%`, backgroundColor: layer.color }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
