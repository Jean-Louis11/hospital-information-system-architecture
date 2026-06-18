import { useState } from 'react';
import { 
  Lock, AlertTriangle, AlertCircle, Info, Shield,
  ChevronDown, ChevronUp, Copy, Check
} from 'lucide-react';
import { securityRules } from '../data/sihData';

const severityConfig = {
  critical: { label: 'Critique', color: '#DC2626', bg: '#FEE2E2', border: '#FECACA', icon: <AlertTriangle size={14} /> },
  high: { label: 'Haute', color: '#EA580C', bg: '#FFEDD5', border: '#FED7AA', icon: <AlertCircle size={14} /> },
  medium: { label: 'Moyenne', color: '#D97706', bg: '#FEF3C7', border: '#FDE68A', icon: <Info size={14} /> },
  low: { label: 'Basse', color: '#2563EB', bg: '#DBEAFE', border: '#BFDBFE', icon: <Info size={14} /> },
};

export default function SecurityRules() {
  const [expandedRule, setExpandedRule] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  const filteredRules = securityRules.filter(r => 
    filterSeverity === 'all' || r.severity === filterSeverity
  );

  const copyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const severityCounts = {
    critical: securityRules.filter(r => r.severity === 'critical').length,
    high: securityRules.filter(r => r.severity === 'high').length,
    medium: securityRules.filter(r => r.severity === 'medium').length,
    low: securityRules.filter(r => r.severity === 'low').length,
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-4 md:mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center text-white shrink-0">
            <Lock size={18} />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg md:text-2xl font-bold text-slate-800">Règles de Sécurité</h1>
            <p className="text-xs md:text-sm text-slate-500">{securityRules.length} règles — Politiques, middleware et implémentation</p>
          </div>
        </div>
      </div>

      {/* Severity Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-3 mb-4 md:mb-6">
        {(Object.entries(severityCounts) as [string, number][]).map(([sev, count]) => {
          const config = severityConfig[sev as keyof typeof severityConfig];
          const isActive = filterSeverity === sev;
          return (
            <button
              key={sev}
              onClick={() => setFilterSeverity(isActive ? 'all' : sev)}
              className={`p-3 md:p-4 rounded-xl border-2 transition-all text-left ${
                isActive ? 'bg-white shadow-lg' : 'bg-white/60 border-transparent hover:bg-white hover:shadow-sm'
              }`}
              style={{ borderColor: isActive ? config.color : undefined }}
            >
              <div className="flex items-center gap-2 mb-1.5 md:mb-2">
                <div className="p-1 rounded" style={{ backgroundColor: config.bg, color: config.color }}>
                  {config.icon}
                </div>
                <span className="text-lg md:text-xl font-bold" style={{ color: config.color }}>{count}</span>
              </div>
              <div className="text-[11px] md:text-xs font-semibold text-slate-700">Sévérité {config.label}</div>
            </button>
          );
        })}
      </div>

      {/* Rules List */}
      <div className="space-y-3">
        {filteredRules.map((rule) => {
          const isExpanded = expandedRule === rule.id;
          const config = severityConfig[rule.severity];
          
          return (
            <div 
              key={rule.id}
              className="bg-white rounded-xl border border-slate-200/80 overflow-hidden transition-all hover:shadow-md"
            >
              {/* Rule Header */}
              <div 
                className="p-3 md:p-4 cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => setExpandedRule(isExpanded ? null : rule.id)}
              >
                <div className="flex items-start justify-between gap-2 md:gap-4">
                  <div className="flex items-start gap-2 md:gap-3 min-w-0 flex-1">
                    <div 
                      className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center text-white shrink-0 mt-0.5"
                      style={{ backgroundColor: config.color }}
                    >
                      <Shield size={14} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1 flex-wrap">
                        <span className="font-mono text-[10px] md:text-xs text-slate-400">{rule.id}</span>
                        <span 
                          className="px-1.5 md:px-2 py-0.5 text-[9px] md:text-[10px] font-medium rounded-full flex items-center gap-0.5 md:gap-1"
                          style={{ backgroundColor: config.bg, color: config.color, border: `1px solid ${config.border}` }}
                        >
                          {config.icon} {config.label}
                        </span>
                        <span className="px-1.5 md:px-2 py-0.5 text-[9px] md:text-[10px] bg-slate-100 text-slate-600 rounded-full font-medium">{rule.layer}</span>
                      </div>
                      <h3 className="text-xs md:text-sm font-bold text-slate-800">{rule.rule}</h3>
                      <p className="text-[10px] md:text-xs text-slate-500 mt-0.5 md:mt-1 leading-relaxed line-clamp-2 md:line-clamp-none">{rule.description}</p>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp size={14} className="text-slate-400 shrink-0 mt-1" /> : <ChevronDown size={14} className="text-slate-400 shrink-0 mt-1" />}
                </div>
              </div>

              {/* Expanded Implementation */}
              {isExpanded && (
                <div className="border-t border-slate-100 animate-fade-in">
                  <div className="p-3 md:p-4">
                    <div className="flex items-center justify-between mb-2 md:mb-3">
                      <h4 className="text-[10px] md:text-xs font-semibold text-slate-700 uppercase tracking-wider">Implémentation</h4>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          copyCode(rule.id, rule.implementation);
                        }}
                        className="flex items-center gap-1 text-[10px] md:text-xs text-slate-500 hover:text-slate-700 transition-colors"
                      >
                        {copiedId === rule.id ? (
                          <><Check size={11} className="text-emerald-500" /> Copié!</>
                        ) : (
                          <><Copy size={11} /> Copier</>
                        )}
                      </button>
                    </div>
                    <pre className="code-block text-[9px] md:text-xs leading-relaxed">
                      {rule.implementation}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Security Architecture Summary */}
      <div className="mt-8 bg-gradient-to-br from-red-900 to-slate-900 rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Lock size={20} className="text-red-400" />
          Défense en profondeur (Defense in Depth)
        </h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {[
            {
              title: 'Prévention',
              icon: '🛡️',
              items: [
                'Authentification forte (JWT + bcrypt)',
                'RBAC au niveau middleware',
                'RLS au niveau base de données',
                'Validation des entrées (DTO)',
                'Rate limiting (anti brute-force)',
                'TLS 1.3 obligatoire',
              ]
            },
            {
              title: 'Détection',
              icon: '🔍',
              items: [
                'Logs d\'audit temps réel',
                'Monitoring Prometheus + Grafana',
                'Alertes sur tentatives d\'intrusion',
                'Analyse ELK des logs',
                'Détection d\'accès anormaux',
                'Annonymisation des exports',
              ]
            },
            {
              title: 'Réponse',
              icon: '⚡',
              items: [
                'Verrouillage auto après 5 échecs',
                'Révocation immédiate de session',
                'Incident response plan',
                'Backup PITR (point-in-time)',
                'Procédure de containment',
                'Communication de crise',
              ]
            }
          ].map((section) => (
            <div key={section.title} className="p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="text-xl mb-2">{section.icon}</div>
              <h4 className="text-sm font-bold text-white mb-3">{section.title}</h4>
              <ul className="space-y-1.5">
                {section.items.map((item) => (
                  <li key={item} className="text-xs text-slate-300 flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
