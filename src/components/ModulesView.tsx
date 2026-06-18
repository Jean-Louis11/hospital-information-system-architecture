import { useState } from 'react';
import { 
  Layers, Users, ClipboardList, FileHeart, Bed, Package, Receipt,
  ChevronDown, ChevronUp, ArrowRight, CheckCircle2, Database
} from 'lucide-react';
import { modules, permissionMatrix, roles } from '../data/sihData';

const moduleIcons: Record<string, React.ReactNode> = {
  users: <Users size={20} />,
  patients: <ClipboardList size={20} />,
  dme: <FileHeart size={20} />,
  hospitalisation: <Bed size={20} />,
  pharmacie: <Package size={20} />,
  facturation: <Receipt size={20} />,
};

const moduleColors: Record<string, string> = {
  users: '#DC2626',
  patients: '#D97706',
  dme: '#2563EB',
  hospitalisation: '#059669',
  pharmacie: '#0891B2',
  facturation: '#7C3AED',
};

const moduleDetails: Record<string, {
  features: string[];
  entities: string[];
  workflows: string[];
  businessRules: string[];
}> = {
  users: {
    features: [
      'Authentification sécurisée (bcrypt, JWT RS256)',
      'Gestion CRUD des comptes utilisateurs',
      'Attribution et révocation des rôles',
      'Gestion des sessions actives',
      'Verrouillage automatique après tentatives échouées',
      'Journalisation de toutes les actions sensibles',
      'Configuration système globale',
    ],
    entities: ['utilisateurs', 'roles', 'permissions', 'sessions', 'audit_logs'],
    workflows: [
      'Inscription → Validation email → Attribution de rôle → Activation',
      'Connexion → Vérification JWT → Injection RLS → Session active',
      'Déconnexion → Invalidation session → Audit log',
    ],
    businessRules: [
      'Seul l\'administrateur peut créer/modifier/supprimer des utilisateurs',
      'Les mots de passe sont hachés avec bcrypt (12 rounds)',
      'Verrouillage après 5 tentatives échouées (15 min)',
      'Expiration du token: 15 min (access), 7 jours (refresh)',
      'Tous les accès sont journalisés dans audit_logs',
    ],
  },
  patients: {
    features: [
      'Génération automatique d\'IPP (Identifiant Permanent du Patient)',
      'Fiche d\'état civil complète (nom, prénom, date/lieu naissance)',
      'Contacts d\'urgence et liens de parenté',
      'Gestion des admissions (programmée, urgence, transfert)',
      'Recherche multicritère des patients',
      'Gestion des rendez-vous',
      'Lien avec l\'assurance du patient',
    ],
    entities: ['patients', 'assurances'],
    workflows: [
      'Accueil → Vérification identité → Création fiche → Attribution IPP',
      'Admission → Vérification lit disponible → Affectation lit → Création hospitalisation',
      'Rendez-vous → Planification → Confirmation → Consultation',
    ],
    businessRules: [
      'L\'IPP est unique et ne change jamais (même après décès)',
      'La réceptionniste crée les fiches mais ne peut pas modifier les données médicales',
      'Le médecin peut consulter mais pas modifier l\'identité',
      'Le comptable ne voit que le nom, prénom et IPP (pas de contact)',
    ],
  },
  dme: {
    features: [
      'Historique complet des consultations médicales',
      'Diagnostics avec codes CIM-10',
      'Antécédents médicaux, chirurgicaux, familiaux',
      'Registre des allergies (médicamenteuses, alimentaires, etc.)',
      'Ordonnances électroniques (médicaments + examens)',
      'Enregistrement des constantes vitales',
      'Demandes d\'examens paracliniques',
    ],
    entities: ['consultations', 'antecedents', 'allergies', 'ordonnances', 'lignes_ordonnance', 'constantes_vitales'],
    workflows: [
      'Consultation → Examen clinique → Diagnostic CIM-10 → Ordonnance → Pharmacie',
      'Infirmier → Prise constantes vitales → Enregistrement → Alerte si anormal',
      'Prescription → Ordonnance → Validation pharmacien → Dispensation',
    ],
    businessRules: [
      'Seul le médecin peut créer/modifier les consultations et ordonnances',
      'L\'infirmier peut saisir les constantes vitales mais pas les notes cliniques',
      'Les notes cliniques privées du médecin sont chiffrées (AES-256)',
      'Le réceptionniste et le comptable n\'ont AUCUN accès au contenu médical',
      'Le pharmacien ne voit que les ordonnances (pas les diagnostics)',
    ],
  },
  hospitalisation: {
    features: [
      'Cartographie des services, chambres et lits',
      'Suivi des mouvements (admission, transfert, sortie)',
      'Planification des lits disponibles en temps réel',
      'Gestion des types de chambre (individuelle, double, réanimation)',
      'Historique des transferts',
      'Statistiques d\'occupation',
    ],
    entities: ['services', 'chambres', 'lits', 'hospitalisations', 'mouvements_lits'],
    workflows: [
      'Admission → Recherche lit disponible → Affectation → Mouvement',
      'Transfert → Demande médecin → Validation → Mouvement de lit',
      'Sortie → Bilan → Facturation → Libération du lit',
    ],
    businessRules: [
      'Le lit passe automatiquement à "occupé" lors d\'une admission',
      'Le médecin peut demander un transfert, l\'admin valide',
      'La sortie ne peut être enregistrée qu\'après clôture de la facture',
      'Le réceptionniste voit la disponibilité mais ne peut pas forcer une affectation',
    ],
  },
  pharmacie: {
    features: [
      'Catalogue des médicaments (DCI, forme, dosage)',
      'Gestion des stocks par lot avec dates de péremption',
      'Alertes de seuil critique de stock',
      'Dispensation des ordonnances médicales',
      'Traçabilité complète (lot, fournisseur, patient)',
      'Gestion des fournisseurs',
    ],
    entities: ['medicaments', 'lots_medicaments', 'dispensations', 'fournisseurs'],
    workflows: [
      'Ordonnance → Vérification stock → Dispensation → Décrément lot',
      'Réception fournisseur → Contrôle qualité → Entrée en stock → Attribution lot',
      'Alerte seuil → Commande fournisseur → Réception → Mise à jour stock',
    ],
    businessRules: [
      'Seul le pharmacien peut gérer les stocks et dispenser les médicaments',
      'Le médecin prescrit mais ne voit pas les stocks',
      'L\'infirmier peut consulter le catalogue mais pas modifier les stocks',
      'Les médicaments périmés sont automatiquement signalés',
      'Chaque dispensation est liée à une ordonnance validée',
    ],
  },
  facturation: {
    features: [
      'Génération automatique des factures à la sortie',
      'Facturation par actes médicaux (nomenclature)',
      'Facturation des nuitées d\'hospitalisation',
      'Intégration des médicaments consommés',
      'Gestion des assurances et taux de prise en charge',
      'Suivi des encaissements (espèces, carte, virement)',
      'Rapports financiers',
    ],
    entities: ['nomenclature_actes', 'factures', 'lignes_facture', 'encaissements', 'assurances'],
    workflows: [
      'Sortie patient → Compilation actes + nuitées + médicaments → Génération facture',
      'Facture → Vérification assurance → Prise en charge → Reste à charge patient',
      'Paiement → Encaissement → Mise à jour statut → Reçu',
    ],
    businessRules: [
      'Seul le comptable peut créer et gérer les factures',
      'Le médecin n\'a AUCUN accès aux données financières',
      'Le comptable ne voit que les CODES d\'actes (pas les détails cliniques)',
      'Une facture impayée bloque la sortie du patient (règle configurable)',
      'Les codes d\'actes suivent la nomenclature nationale',
    ],
  },
};

export default function ModulesView() {
  const [expandedModule, setExpandedModule] = useState<string | null>(null);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-4 md:mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shrink-0">
            <Layers size={18} />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg md:text-2xl font-bold text-slate-800">Modules Fonctionnels</h1>
            <p className="text-xs md:text-sm text-slate-500">6 modules interconnectés — Fonctionnalités et règles métier</p>
          </div>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="space-y-4">
        {modules.map((mod) => {
          const isExpanded = expandedModule === mod.id;
          const color = moduleColors[mod.id];
          const details = moduleDetails[mod.id];
          
          // Get authorized roles for this module
          const authorizedRoles = roles.filter(role => {
            const perm = permissionMatrix[role.id]?.[mod.id]?.access;
            return perm && perm !== 'none';
          });

          return (
            <div 
              key={mod.id}
              className="bg-white rounded-xl border border-slate-200/80 overflow-hidden transition-all hover:shadow-lg"
            >
              {/* Module Header */}
              <div 
                className="p-3 md:p-5 cursor-pointer hover:bg-slate-50 transition-colors border-l-4"
                style={{ borderLeftColor: color }}
                onClick={() => setExpandedModule(isExpanded ? null : mod.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
                    <div 
                      className="w-9 h-9 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: color }}
                    >
                      {moduleIcons[mod.id]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-sm md:text-lg font-bold text-slate-800 truncate">{mod.name}</h2>
                      <p className="text-[10px] md:text-xs text-slate-500 mt-0.5 truncate">{mod.description}</p>
                      <div className="flex items-center gap-1.5 md:gap-2 mt-1.5 flex-wrap">
                        <span className="text-[9px] md:text-[10px] px-1.5 md:px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full font-medium">
                          {mod.subModules.length} sous-mod.
                        </span>
                        <span className="text-[9px] md:text-[10px] px-1.5 md:px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full font-medium">
                          {details?.entities.length || 0} entités
                        </span>
                        <span className="text-[9px] md:text-[10px] px-1.5 md:px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full font-medium">
                          {authorizedRoles.length} rôles
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 shrink-0">
                    <div className="hidden md:flex items-center gap-1">
                      {authorizedRoles.map(role => (
                        <span 
                          key={role.id}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[9px] font-bold"
                          style={{ backgroundColor: role.color }}
                          title={role.label}
                        >
                          {role.name.charAt(0).toUpperCase()}
                        </span>
                      ))}
                    </div>
                    {isExpanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && details && (
                <div className="border-t border-slate-100 animate-fade-in">
                  <div className="p-4 md:p-5 grid sm:grid-cols-2 gap-4 md:gap-6">
                    {/* Sub-modules */}
                    <div>
                      <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Layers size={14} style={{ color }} />
                        Sous-modules
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {mod.subModules.map((sub) => (
                          <span key={sub} className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Entities */}
                    <div>
                      <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Database size={14} style={{ color }} />
                        Entités de données
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {details.entities.map((entity) => (
                          <span key={entity} className="px-3 py-1.5 text-xs font-mono font-medium rounded-lg bg-slate-800 text-emerald-400">
                            {entity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <CheckCircle2 size={14} style={{ color }} />
                        Fonctionnalités clés
                      </h3>
                      <ul className="space-y-1.5">
                        {details.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2 text-xs text-slate-600">
                            <CheckCircle2 size={12} className="text-emerald-500 shrink-0 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Business Rules */}
                    <div>
                      <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                        ⚖️ Règles métier
                      </h3>
                      <ul className="space-y-1.5">
                        {details.businessRules.map((rule) => (
                          <li key={rule} className="flex items-start gap-2 text-xs text-slate-600">
                            <span className="text-amber-500 shrink-0 mt-0.5">•</span>
                            {rule}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Workflows */}
                    <div className="md:col-span-2">
                      <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <ArrowRight size={14} style={{ color }} />
                        Workflows principaux
                      </h3>
                      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
                        {details.workflows.map((workflow, i) => {
                          const steps = workflow.split('→').map(s => s.trim());
                          return (
                            <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-200/60">
                              <div className="text-[10px] font-semibold text-slate-500 uppercase mb-2">
                                Workflow {i + 1}
                              </div>
                              <div className="space-y-1.5">
                                {steps.map((step, j) => (
                                  <div key={j} className="flex items-center gap-2">
                                    <span 
                                      className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold shrink-0"
                                      style={{ backgroundColor: color }}
                                    >
                                      {j + 1}
                                    </span>
                                    <span className="text-xs text-slate-700">{step}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
