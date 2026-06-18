import { useState } from 'react';
import { 
  Code2, Shield, Lock, Search, Filter,
  CheckCircle2, XCircle, AlertTriangle
} from 'lucide-react';
import { apiRoutes, roles, modules } from '../data/sihData';

const methodColors: Record<string, { bg: string; text: string; border: string }> = {
  GET: { bg: '#DBEAFE', text: '#1E40AF', border: '#93C5FD' },
  POST: { bg: '#DCFCE7', text: '#166534', border: '#86EFAC' },
  PUT: { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
  DELETE: { bg: '#FEE2E2', text: '#991B1B', border: '#FCA5A5' },
  PATCH: { bg: '#E0E7FF', text: '#3730A3', border: '#A5B4FC' },
};

const moduleColors: Record<string, string> = {
  auth: '#EF4444',
  users: '#DC2626',
  patients: '#D97706',
  dme: '#2563EB',
  hospitalisation: '#059669',
  pharmacie: '#0891B2',
  facturation: '#7C3AED',
};

export default function APIRoutes() {
  const [filterModule, setFilterModule] = useState<string>('all');
  const [filterMethod, setFilterMethod] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRoute, setSelectedRoute] = useState<number | null>(null);

  const filteredRoutes = apiRoutes.filter((route) => {
    const matchesModule = filterModule === 'all' || route.module === filterModule;
    const matchesMethod = filterMethod === 'all' || route.method === filterMethod;
    const matchesSearch = searchTerm === '' || 
      route.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesModule && matchesMethod && matchesSearch;
  });

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-4 md:mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shrink-0">
            <Code2 size={18} />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg md:text-2xl font-bold text-slate-800">Routes API Protégées</h1>
            <p className="text-xs md:text-sm text-slate-500">{apiRoutes.length} endpoints avec contrôle d'accès RBAC</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-3 md:p-4 mb-4 md:mb-6">
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 md:gap-4">
          <div className="flex-1 min-w-0 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher un endpoint..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-hospital-blue/20 focus:border-hospital-blue"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-400 shrink-0" />
            <select
              value={filterModule}
              onChange={(e) => setFilterModule(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-hospital-blue/20 flex-1"
            >
              <option value="all">Tous les modules</option>
              {modules.map(m => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
              <option value="auth">Authentification</option>
            </select>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {['all', 'GET', 'POST', 'PUT', 'DELETE'].map((method) => {
              const isActive = filterMethod === method;
              const colors = methodColors[method];
              return (
                <button
                  key={method}
                  onClick={() => setFilterMethod(method)}
                  className={`px-2.5 md:px-3 py-1.5 text-xs font-medium rounded-lg transition-all shrink-0 ${
                    isActive 
                      ? 'text-white shadow-sm' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  style={isActive && colors ? { backgroundColor: colors.text } : undefined}
                >
                  {method === 'all' ? 'Tous' : method}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Routes Table */}
      <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left p-2 md:p-3 text-[10px] md:text-xs font-semibold text-slate-600 w-[55px] md:w-[80px]">Méthode</th>
                <th className="text-left p-2 md:p-3 text-[10px] md:text-xs font-semibold text-slate-600">Endpoint</th>
                <th className="text-left p-2 md:p-3 text-[10px] md:text-xs font-semibold text-slate-600 hidden sm:table-cell">Description</th>
                <th className="text-left p-2 md:p-3 text-[10px] md:text-xs font-semibold text-slate-600 w-[50px] md:w-auto">Module</th>
                <th className="text-left p-2 md:p-3 text-[10px] md:text-xs font-semibold text-slate-600 min-w-[160px] md:min-w-[300px]">Rôles</th>
              </tr>
            </thead>
            <tbody>
              {filteredRoutes.map((route, i) => {
                const colors = methodColors[route.method] || methodColors.GET;
                const isExpanded = selectedRoute === i;
                
                return (
                    <tr 
                      key={i}
                      className={`border-b border-slate-100 cursor-pointer transition-colors ${
                        isExpanded ? 'bg-blue-50/50' : 'hover:bg-slate-50'
                      }`}
                      onClick={() => setSelectedRoute(isExpanded ? null : i)}
                    >
                      <td className="p-2 md:p-3">
                        <span 
                          className="px-1.5 md:px-2 py-0.5 md:py-1 text-[10px] md:text-[11px] font-bold rounded"
                          style={{ backgroundColor: colors.bg, color: colors.text, border: `1px solid ${colors.border}` }}
                        >
                          {route.method}
                        </span>
                      </td>
                      <td className="p-2 md:p-3">
                        <span className="font-mono text-[10px] md:text-xs text-slate-700 break-all">{route.path}</span>
                      </td>
                      <td className="p-2 md:p-3">
                        <span className="text-[10px] md:text-xs text-slate-600 line-clamp-1">{route.description}</span>
                      </td>
                      <td className="p-2 md:p-3">
                        <span 
                          className="px-1.5 md:px-2 py-0.5 text-[9px] md:text-[10px] font-medium text-white rounded-full"
                          style={{ backgroundColor: moduleColors[route.module] || '#64748b' }}
                        >
                          {route.module}
                        </span>
                      </td>
                      <td className="p-2 md:p-3">
                        <div className="flex flex-wrap gap-1">
                          {route.roles.includes('public') ? (
                            <span className="inline-flex items-center gap-0.5 md:gap-1 px-1.5 md:px-2 py-0.5 text-[9px] md:text-[10px] bg-emerald-100 text-emerald-700 rounded-full font-medium">
                              <CheckCircle2 size={8} /> Public
                            </span>
                          ) : route.roles.includes('authenticated') ? (
                            <span className="inline-flex items-center gap-0.5 md:gap-1 px-1.5 md:px-2 py-0.5 text-[9px] md:text-[10px] bg-blue-100 text-blue-700 rounded-full font-medium">
                              <CheckCircle2 size={8} /> Auth
                            </span>
                          ) : (
                            roles.map((role) => {
                              const hasAccess = route.roles.includes(role.id);
                              return (
                                <span
                                  key={role.id}
                                  className={`inline-flex items-center gap-0.5 px-1 md:px-1.5 py-0.5 text-[9px] md:text-[10px] rounded-full font-medium ${
                                    hasAccess 
                                      ? 'text-white' 
                                      : 'bg-slate-100 text-slate-400 line-through'
                                  }`}
                                  style={hasAccess ? { backgroundColor: role.color } : undefined}
                                >
                                  {hasAccess ? <CheckCircle2 size={7} /> : <XCircle size={7} />}
                                  <span className="hidden sm:inline">{role.name}</span>
                                  <span className="sm:hidden">{role.name.charAt(0).toUpperCase()}</span>
                                </span>
                              );
                            })
                          )}
                        </div>
                      </td>
                    </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Middleware Code Example */}
      <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
          <div className="p-3 md:p-5 border-b border-slate-100">
            <h2 className="text-xs md:text-sm font-bold text-slate-800 flex items-center gap-2">
              <Shield size={14} className="text-hospital-blue" />
              Middleware JWT
            </h2>
          </div>
          <pre className="code-block rounded-none text-[9px] md:text-xs leading-relaxed m-0">
{`// middleware/auth.ts
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

interface JWTPayload {
  userId: string;
  role: string;
  email: string;
  serviceId?: string;
}

export function authenticate(
  req: Request, 
  res: Response, 
  next: NextFunction
) {
  // 1. Extraire le token du cookie httpOnly
  const token = req.cookies?.accessToken;
  
  if (!token) {
    return res.status(401).json({ 
      error: 'Token d\\'authentification manquant' 
    });
  }

  try {
    // 2. Vérifier et décoder le JWT
    const decoded = jwt.verify(
      token, 
      process.env.JWT_SECRET!,
      { algorithms: ['RS256'] }
    ) as JWTPayload;

    // 3. Attacher l'utilisateur à la requête
    req.user = {
      id: decoded.userId,
      role: decoded.role,
      email: decoded.email,
      serviceId: decoded.serviceId,
    };

    // 4. Injecter le rôle pour RLS PostgreSQL
    // (utilisé dans la couche données)
    req.pgRole = decoded.role;
    req.pgUserId = decoded.userId;

    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        error: 'Token expiré' 
      });
    }
    return res.status(403).json({ 
      error: 'Token invalide' 
    });
  }
}`}
          </pre>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
          <div className="p-3 md:p-5 border-b border-slate-100">
            <h2 className="text-xs md:text-sm font-bold text-slate-800 flex items-center gap-2">
              <Lock size={14} className="text-hospital-purple" />
              Middleware RBAC
            </h2>
          </div>
          <pre className="code-block rounded-none text-[9px] md:text-xs leading-relaxed m-0">
{`// middleware/rbac.ts
import { Request, Response, NextFunction } from 'express';

// Définition des permissions par route
const routePermissions: Record<string, string[]> = {
  // Users - Admin only
  'GET /api/users':            ['admin'],
  'POST /api/users':           ['admin'],
  'DELETE /api/users/:id':     ['admin'],
  'GET /api/audit-logs':       ['admin'],

  // Patients
  'POST /api/patients':        ['admin', 'receptionniste'],
  'GET /api/patients/:id/dme': ['admin', 'medecin', 'infirmier'],
  
  // DME - Médecin + Admin
  'POST /api/consultations':   ['admin', 'medecin'],
  'POST /api/ordonnances':     ['admin', 'medecin'],
  'POST /api/constantes':      ['admin', 'infirmier'],
  
  // Facturation - Comptable + Admin
  'GET /api/factures':         ['admin', 'comptable'],
  'POST /api/factures':        ['admin', 'comptable'],
  'POST /api/encaissements':   ['admin', 'comptable'],
  
  // Pharmacie
  'GET /api/stocks':           ['admin', 'pharmacien'],
  'POST /api/dispensations':   ['admin', 'pharmacien'],
};

export function authorize(...allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    
    if (!user) {
      return res.status(401).json({ 
        error: 'Non authentifié' 
      });
    }

    // Admin bypass - accès total
    if (user.role === 'admin') {
      return next();
    }

    // Vérifier si le rôle est autorisé
    if (!allowedRoles.includes(user.role)) {
      // Log de la tentative d'accès non autorisé
      auditLog.warn({
        event: 'UNAUTHORIZED_ACCESS',
        userId: user.id,
        role: user.role,
        method: req.method,
        path: req.path,
        ip: req.ip,
        timestamp: new Date(),
      });

      return res.status(403).json({ 
        error: 'Accès refusé',
        message: \`Le rôle \${user.role} n\\'a pas 
                   accès à cette ressource\`
      });
    }

    next();
  };
}

// Utilisation dans les routes:
// router.get('/factures', 
//   authenticate, 
//   authorize('admin', 'comptable'), 
//   factureController.list
// );`}
          </pre>
        </div>
      </div>

      {/* Row-Level Filtering Example */}
      <div className="mt-4 md:mt-6 bg-white rounded-xl border border-slate-200/80 overflow-hidden">
        <div className="p-3 md:p-5 border-b border-slate-100">
          <h2 className="text-xs md:text-sm font-bold text-slate-800 flex items-center gap-2">
            <AlertTriangle size={14} className="text-amber-500" />
            Filtrage Row-Level par rôle
          </h2>
          <p className="text-[10px] md:text-xs text-slate-500 mt-0.5 md:mt-1">Comment chaque rôle reçoit des données différentes pour la même requête</p>
        </div>
        <pre className="code-block rounded-none text-[9px] md:text-xs leading-relaxed m-0">
{`// services/patient.service.ts

async function getPatientDetails(patientId: string, user: AuthUser) {
  // Requête de base (tous les champs)
  const patient = await db.patients.findOne({ 
    where: { id: patientId },
    relations: ['dossierMedical', 'factures', 'hospitalisations']
  });

  if (!patient) throw new NotFoundError('Patient introuvable');

  // Filtrage selon le rôle
  switch (user.role) {
    
    case 'admin':
      // ══════════════════════════════════════════════
      // ADMIN : Accès TOTAL - retourne tout
      // ══════════════════════════════════════════════
      return patient;

    case 'medecin':
      // ══════════════════════════════════════════════
      // MÉDECIN : DME complet, PAS de factures
      // ══════════════════════════════════════════════
      return {
        ...patient,
        factures: undefined,          // PAS de données financières
        montantsPayes: undefined,
      };

    case 'infirmier':
      // ══════════════════════════════════════════════
      // INFIRMIER : Lecture DME + constantes
      // ══════════════════════════════════════════════
      return {
        ipp: patient.ipp,
        nom: patient.nom,
        prenom: patient.prenom,
        dateNaissance: patient.dateNaissance,
        groupeSanguin: patient.groupeSanguin,
        allergies: patient.allergies,   // IMPORTANT pour soins
        constantesVitales: patient.constantesVitales,
        hospitalisation: patient.hospitalisations?.[0],
        // PAS de notes cliniques privées du médecin
        // PAS de factures
      };

    case 'receptionniste':
      // ══════════════════════════════════════════════
      // RÉCEPTIONNISTE : Identité uniquement
      // ══════════════════════════════════════════════
      return {
        ipp: patient.ipp,
        nom: patient.nom,
        prenom: patient.prenom,
        dateNaissance: patient.dateNaissance,
        sexe: patient.sexe,
        telephone: patient.telephone,
        adresse: patient.adresse,
        contactUrgence: patient.contactUrgence,
        // AUCUNE donnée médicale
        // AUCUNE donnée financière
      };

    case 'comptable':
      // ══════════════════════════════════════════════
      // COMPTABLE : Identité + factures (PAS de clinique)
      // ══════════════════════════════════════════════
      return {
        ipp: patient.ipp,
        nom: patient.nom,
        prenom: patient.prenom,
        assurance: patient.assurance,
        factures: patient.factures,
        // PAS de diagnostics, notes, ordonnances
        // PAS de constantes vitales
      };

    case 'pharmacien':
      // ══════════════════════════════════════════════
      // PHARMACIEN : Ordonnances + allergies
      // ══════════════════════════════════════════════
      return {
        ipp: patient.ipp,
        nom: patient.nom,
        prenom: patient.prenom,
        allergies: patient.allergies,     // Pour interactions
        ordonnances: patient.ordonnances, // Pour dispensation
        // PAS de diagnostics, consultations
        // PAS de factures
      };

    default:
      throw new ForbiddenError('Rôle non reconnu');
  }
}`}
        </pre>
      </div>
    </div>
  );
}
