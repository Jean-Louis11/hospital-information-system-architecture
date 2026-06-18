import { useState } from 'react';
import { 
  Database, Key, Link, Hash, ChevronDown, ChevronUp,
  Table2, Search, Filter
} from 'lucide-react';
import { databaseTables } from '../data/sihData';

const schemaColors: Record<string, string> = {
  securite: '#DC2626',
  medical: '#2563EB',
  hospitalisation: '#059669',
  pharmacie: '#0891B2',
  facturation: '#7C3AED',
};

const schemaLabels: Record<string, string> = {
  securite: 'Sécurité',
  medical: 'Médical',
  hospitalisation: 'Hospitalisation',
  pharmacie: 'Pharmacie',
  facturation: 'Facturation',
};

export default function DataModel() {
  const [expandedTable, setExpandedTable] = useState<string | null>(null);
  const [filterSchema, setFilterSchema] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTables = databaseTables.filter((t) => {
    const matchesSchema = filterSchema === 'all' || t.schema === filterSchema;
    const matchesSearch = searchTerm === '' || 
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSchema && matchesSearch;
  });

  const schemas = [...new Set(databaseTables.map(t => t.schema))];

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-4 md:mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white shrink-0">
            <Database size={18} />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg md:text-2xl font-bold text-slate-800">Modèle de Données (MLD)</h1>
            <p className="text-xs md:text-sm text-slate-500">Schéma relationnel complet — {databaseTables.length} tables, {schemas.length} schémas</p>
          </div>
        </div>
      </div>

      {/* Schema Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-3 mb-4 md:mb-6">
        {schemas.map((schema) => {
          const count = databaseTables.filter(t => t.schema === schema).length;
          const isActive = filterSchema === schema;
          return (
            <button
              key={schema}
              onClick={() => setFilterSchema(isActive ? 'all' : schema)}
              className={`p-3 md:p-4 rounded-xl border-2 transition-all text-left ${
                isActive 
                  ? 'bg-white shadow-lg' 
                  : 'bg-white/60 border-transparent hover:bg-white hover:shadow-sm'
              }`}
              style={{ borderColor: isActive ? schemaColors[schema] : undefined }}
            >
              <div 
                className="w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold mb-1.5 md:mb-2"
                style={{ backgroundColor: schemaColors[schema] }}
              >
                {count}
              </div>
              <div className="text-xs md:text-sm font-semibold text-slate-700">{schemaLabels[schema]}</div>
              <div className="text-[10px] text-slate-400 font-mono">{schema}</div>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-3 md:p-4 mb-4 md:mb-6">
        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex-1 relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher une table..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-hospital-blue/20 focus:border-hospital-blue"
            />
          </div>
          <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
            <Filter size={12} className="text-slate-400" />
            <span className="text-[11px] md:text-xs text-slate-500 whitespace-nowrap">{filteredTables.length} tables</span>
          </div>
        </div>
      </div>

      {/* Tables */}
      <div className="space-y-3">
        {filteredTables.map((table) => {
          const isExpanded = expandedTable === table.name;
          const color = schemaColors[table.schema];
          const pkCols = table.columns.filter(c => c.pk);
          const fkCols = table.columns.filter(c => c.fk);
          
          return (
            <div 
              key={table.name}
              className="bg-white rounded-xl border border-slate-200/80 overflow-hidden transition-all hover:shadow-md"
            >
              {/* Table Header */}
              <div 
                className="p-3 md:p-4 cursor-pointer flex items-center justify-between hover:bg-slate-50 transition-colors"
                onClick={() => setExpandedTable(isExpanded ? null : table.name)}
              >
                <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
                  <div 
                    className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: color }}
                  >
                    <Table2 size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 md:gap-2">
                      <span className="text-xs md:text-sm font-bold text-slate-800 font-mono truncate">{table.name}</span>
                      <span 
                        className="px-1.5 md:px-2 py-0.5 text-[9px] md:text-[10px] rounded-full font-medium text-white shrink-0"
                        style={{ backgroundColor: color }}
                      >
                        {table.schema}
                      </span>
                    </div>
                    <div className="text-[10px] md:text-xs text-slate-500 mt-0.5 truncate">{table.description}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:gap-4 shrink-0">
                  <div className="flex md:hidden items-center gap-1 text-[9px] text-slate-400">
                    <span>{table.columns.length} col.</span>
                    {pkCols.length > 0 && <span className="text-amber-600">PK</span>}
                    {fkCols.length > 0 && <span className="text-blue-600">{fkCols.length} FK</span>}
                  </div>
                  <div className="hidden md:flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Hash size={12} /> {table.columns.length} colonnes
                    </span>
                    {pkCols.length > 0 && (
                      <span className="flex items-center gap-1 text-amber-600">
                        <Key size={12} /> PK
                      </span>
                    )}
                    {fkCols.length > 0 && (
                      <span className="flex items-center gap-1 text-blue-600">
                        <Link size={12} /> {fkCols.length} FK
                      </span>
                    )}
                  </div>
                  {isExpanded ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="border-t border-slate-100 animate-fade-in">
                  {/* Columns Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50">
                          <th className="text-left p-2 md:p-3 text-xs font-semibold text-slate-600">Colonne</th>
                          <th className="text-left p-2 md:p-3 text-xs font-semibold text-slate-600">Type</th>
                          <th className="text-center p-2 md:p-3 text-xs font-semibold text-slate-600 hidden sm:table-cell">Null</th>
                          <th className="text-left p-2 md:p-3 text-xs font-semibold text-slate-600">Contraintes</th>
                          <th className="text-left p-2 md:p-3 text-xs font-semibold text-slate-600 hidden md:table-cell">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {table.columns.map((col, i) => (
                          <tr key={col.name} className={`border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                            <td className="p-2 md:p-3">
                              <div className="flex items-center gap-1.5">
                                {col.pk && <Key size={10} className="text-amber-500 shrink-0" />}
                                {col.fk && <Link size={10} className="text-blue-500 shrink-0" />}
                                <span className="font-mono text-[11px] md:text-xs font-semibold text-slate-700 break-all">{col.name}</span>
                              </div>
                            </td>
                            <td className="p-2 md:p-3">
                              <span className="font-mono text-[10px] md:text-xs px-1.5 md:px-2 py-0.5 bg-slate-100 rounded text-slate-600 whitespace-nowrap">{col.type}</span>
                            </td>
                            <td className="p-2 md:p-3 text-center hidden sm:table-cell">
                              <span className={`text-xs ${col.nullable ? 'text-slate-400' : 'text-red-500 font-semibold'}`}>
                                {col.nullable ? '✓' : 'NOT NULL'}
                              </span>
                            </td>
                            <td className="p-2 md:p-3">
                              <div className="flex flex-wrap gap-1">
                                {col.pk && <span className="text-[9px] md:text-[10px] px-1 md:px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded font-medium whitespace-nowrap">PK</span>}
                                {col.unique && <span className="text-[9px] md:text-[10px] px-1 md:px-1.5 py-0.5 bg-violet-100 text-violet-700 rounded font-medium whitespace-nowrap">UQ</span>}
                                {col.fk && (
                                  <span className="text-[9px] md:text-[10px] px-1 md:px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded font-medium whitespace-nowrap">
                                    FK→{col.fk.table}
                                  </span>
                                )}
                                {col.default && (
                                  <span className="text-[9px] md:text-[10px] px-1 md:px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded font-mono whitespace-nowrap">
                                    {col.default}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="p-2 md:p-3 text-[11px] md:text-xs text-slate-500 max-w-[120px] md:max-w-xs hidden md:table-cell">
                              {col.description || '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Indexes & Constraints */}
                  {(table.indexes || table.constraints) && (
                    <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-6">
                      {table.indexes && (
                        <div>
                          <div className="text-[10px] font-semibold text-slate-500 uppercase mb-1.5">Index</div>
                          <div className="flex flex-wrap gap-1">
                            {table.indexes.map((idx) => (
                              <span key={idx} className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full font-mono">{idx}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      {table.constraints && (
                        <div>
                          <div className="text-[10px] font-semibold text-slate-500 uppercase mb-1.5">Contraintes</div>
                          <div className="flex flex-wrap gap-1">
                            {table.constraints.map((c) => (
                              <span key={c} className="text-[10px] px-2 py-0.5 bg-red-100 text-red-700 rounded-full font-mono">{c}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* SQL Preview */}
      <div className="mt-6 md:mt-8 bg-white rounded-xl border border-slate-200/80 overflow-hidden">
        <div className="p-3 md:p-5 border-b border-slate-100">
          <h2 className="text-sm md:text-lg font-semibold text-slate-800">Aperçu SQL — Table Patients</h2>
          <p className="text-[10px] md:text-xs text-slate-500 mt-0.5 md:mt-1">DDL PostgreSQL pour la table principale</p>
        </div>
        <div className="p-0">
          <pre className="code-block text-[9px] md:text-xs leading-relaxed m-0">
{`-- ============================================================
-- TABLE: medical.patients
-- Description: Fiches patients - Données administratives et identité
-- ============================================================

CREATE TABLE medical.patients (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ipp               VARCHAR(20) NOT NULL UNIQUE,
    nom               VARCHAR(100) NOT NULL,
    prenom            VARCHAR(100) NOT NULL,
    date_naissance    DATE NOT NULL,
    lieu_naissance    VARCHAR(200),
    sexe              CHAR(1) NOT NULL CHECK (sexe IN ('M', 'F', 'A')),
    etat_civil        VARCHAR(20),
    nationalite       VARCHAR(50),
    numero_identite   VARCHAR(50) UNIQUE,
    telephone         VARCHAR(20),
    telephone_urgence VARCHAR(20),
    nom_contact_urgence VARCHAR(200),
    lien_parente_urgence VARCHAR(50),
    adresse           TEXT,
    ville             VARCHAR(100),
    email             VARCHAR(255),
    groupe_sanguin    VARCHAR(5),
    assurance_id      UUID REFERENCES facturation.assurances(id),
    numero_assure     VARCHAR(50),
    photo_url         VARCHAR(500),
    actif             BOOLEAN NOT NULL DEFAULT true,
    created_by        UUID NOT NULL REFERENCES securite.utilisateurs(id),
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_patients_ipp ON medical.patients(ipp);
CREATE INDEX idx_patients_nom_prenom ON medical.patients(nom, prenom);
CREATE INDEX idx_patients_date_naissance ON medical.patients(date_naissance);

-- Row-Level Security
ALTER TABLE medical.patients ENABLE ROW LEVEL SECURITY;

-- Admin: accès total
CREATE POLICY admin_all_patients ON medical.patients
    FOR ALL
    USING (current_setting('app.current_role') = 'admin');

-- Réceptionniste: lecture/écriture identité
CREATE POLICY receptionniste_patients ON medical.patients
    FOR SELECT
    USING (current_setting('app.current_role') IN 
           ('admin', 'medecin', 'infirmier', 'receptionniste', 'comptable', 'pharmacien'));`}
          </pre>
        </div>
      </div>

      {/* Data Isolation Strategy */}
      <div className="mt-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 md:p-6 text-white">
        <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4 flex items-center gap-2">
          <Database size={18} className="text-violet-400" />
          Stratégie d'isolation des données
        </h3>
        <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
          <div className="p-4 bg-white/5 rounded-lg border border-white/10">
            <h4 className="text-sm font-semibold text-violet-300 mb-2">🔒 Niveau Base de données (RLS)</h4>
            <ul className="text-xs text-slate-300 space-y-1.5">
              <li>• Row-Level Security PostgreSQL sur chaque table sensible</li>
              <li>• Schémas séparés (securite, medical, hospitalisation, pharmacie, facturation)</li>
              <li>• GRANT/REVOKE par rôle de base de données</li>
              <li>• Variables de session (app.current_role, app.current_user_id) injectées à chaque connexion</li>
            </ul>
          </div>
          <div className="p-4 bg-white/5 rounded-lg border border-white/10">
            <h4 className="text-sm font-semibold text-blue-300 mb-2">🛡️ Niveau Applicatif (Middleware)</h4>
            <ul className="text-xs text-slate-300 space-y-1.5">
              <li>• Middleware RBAC vérifie le rôle avant chaque contrôleur</li>
              <li>• Filtrage des champs dans la réponse (pick/omit selon le rôle)</li>
              <li>• Le comptable ne reçoit jamais les notes cliniques</li>
              <li>• Le réceptionniste ne reçoit jamais les diagnostics</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
