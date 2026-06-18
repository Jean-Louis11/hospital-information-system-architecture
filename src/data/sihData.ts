// ============================================================
// DONNÉES COMPLÈTES DU SIH - Rôles, Permissions, Modèle, Architecture
// ============================================================

import type { Role, Module, PermissionMatrix, DatabaseTable, ArchitectureLayer, SecurityRule } from './types';

// ────────────────────────────────────────────────────────────
// 1. RÔLES DU SYSTÈME
// ────────────────────────────────────────────────────────────
export const roles: Role[] = [
  {
    id: 'admin',
    name: 'Administrateur',
    label: 'Administrateur Système',
    color: '#DC2626',
    icon: 'Shield',
    description: 'Accès global omniscient et sans restriction à l\'ensemble des données. Seul profil autorisé à gérer les utilisateurs, configurations, logs de sécurité, données médicales et financières.'
  },
  {
    id: 'medecin',
    name: 'Médecin',
    label: 'Médecin',
    color: '#2563EB',
    icon: 'Stethoscope',
    description: 'Accès complet au dossier médical des patients (DME), consultations, prescriptions, demandes d\'examens. Aucun accès aux données financières globales ni aux modules RH.'
  },
  {
    id: 'infirmier',
    name: 'Infirmier',
    label: 'Infirmier(ère)',
    color: '#059669',
    icon: 'Heart',
    description: 'Accès en lecture au dossier médical, écriture pour les constantes vitales, administration des soins/médicaments et suivi des lits.'
  },
  {
    id: 'receptionniste',
    name: 'Réceptionniste',
    label: 'Réceptionniste / Agent d\'admission',
    color: '#D97706',
    icon: 'UserPlus',
    description: 'Création des fiches patients (identité, IPP), gestion des rendez-vous et admissions. Aucun accès au contenu médical.'
  },
  {
    id: 'comptable',
    name: 'Comptable',
    label: 'Comptable / Caissier',
    color: '#7C3AED',
    icon: 'Calculator',
    description: 'Accès exclusif au module de facturation, encaissements et prises en charge d\'assurance. Aucun accès aux détails cliniques.'
  },
  {
    id: 'pharmacien',
    name: 'Pharmacien',
    label: 'Pharmacien',
    color: '#0891B2',
    icon: 'Pill',
    description: 'Gestion des stocks de médicaments, validation et dispensation des ordonnances médicales.'
  }
];

// ────────────────────────────────────────────────────────────
// 2. MODULES FONCTIONNELS
// ────────────────────────────────────────────────────────────
export const modules: Module[] = [
  {
    id: 'users',
    name: 'Gestion Utilisateurs & Sécurité',
    label: 'Utilisateurs & Sécurité',
    icon: 'Users',
    description: 'Authentification sécurisée, gestion des sessions, journalisation des actions sensibles.',
    subModules: ['Utilisateurs', 'Rôles & Permissions', 'Sessions', 'Logs de sécurité', 'Configuration système']
  },
  {
    id: 'patients',
    name: 'Gestion des Patients',
    label: 'Patients (Admission)',
    icon: 'ClipboardList',
    description: 'Génération IPP unique, état civil, contacts d\'urgence, admission et dossier administratif.',
    subModules: ['Fiches patients', 'IPP', 'Contacts d\'urgence', 'Admissions', 'Rendez-vous']
  },
  {
    id: 'dme',
    name: 'Dossier Médical Électronique',
    label: 'DME (Dossier Médical)',
    icon: 'FileHeart',
    description: 'Consultations, diagnostics CIM, antécédents, allergies, ordonnances, constantes vitales.',
    subModules: ['Consultations', 'Diagnostics CIM-10', 'Antécédents', 'Allergies', 'Ordonnances', 'Constantes vitales', 'Demandes d\'examens']
  },
  {
    id: 'hospitalisation',
    name: 'Hospitalisations & Lits',
    label: 'Hospitalisations & Lits',
    icon: 'Bed',
    description: 'Cartographie des chambres/lits, mouvements patients, planification des disponibilités.',
    subModules: ['Chambres & Lits', 'Mouvements', 'Transferts', 'Sorties', 'Planification']
  },
  {
    id: 'pharmacie',
    name: 'Pharmacie & Consommables',
    label: 'Pharmacie & Stocks',
    icon: 'Package',
    description: 'Suivi des stocks, alertes de seuil critique, traçabilité des lots de médicaments.',
    subModules: ['Stock médicaments', 'Lots & péremption', 'Dispensation', 'Alertes seuil', 'Fournisseurs']
  },
  {
    id: 'facturation',
    name: 'Facturation & Caisse',
    label: 'Facturation & Caisse',
    icon: 'Receipt',
    description: 'Factures basées sur actes, nuitées, médicaments. Suivi des paiements et assurances.',
    subModules: ['Factures', 'Encaissements', 'Assurances', 'Prises en charge', 'Codes actes', 'Statuts paiement']
  }
];

// ────────────────────────────────────────────────────────────
// 3. MATRICE RBAC COMPLÈTE
// ────────────────────────────────────────────────────────────
export const permissionMatrix: PermissionMatrix = {
  admin: {
    users: {
      access: 'create',
      subPermissions: {
        'Utilisateurs': 'create',
        'Rôles & Permissions': 'create',
        'Sessions': 'create',
        'Logs de sécurité': 'create',
        'Configuration système': 'create'
      }
    },
    patients: {
      access: 'create',
      subPermissions: {
        'Fiches patients': 'create',
        'IPP': 'create',
        'Contacts d\'urgence': 'create',
        'Admissions': 'create',
        'Rendez-vous': 'create'
      }
    },
    dme: {
      access: 'create',
      subPermissions: {
        'Consultations': 'create',
        'Diagnostics CIM-10': 'create',
        'Antécédents': 'create',
        'Allergies': 'create',
        'Ordonnances': 'create',
        'Constantes vitales': 'create',
        'Demandes d\'examens': 'create'
      }
    },
    hospitalisation: {
      access: 'create',
      subPermissions: {
        'Chambres & Lits': 'create',
        'Mouvements': 'create',
        'Transferts': 'create',
        'Sorties': 'create',
        'Planification': 'create'
      }
    },
    pharmacie: {
      access: 'create',
      subPermissions: {
        'Stock médicaments': 'create',
        'Lots & péremption': 'create',
        'Dispensation': 'create',
        'Alertes seuil': 'create',
        'Fournisseurs': 'create'
      }
    },
    facturation: {
      access: 'create',
      subPermissions: {
        'Factures': 'create',
        'Encaissements': 'create',
        'Assurances': 'create',
        'Prises en charge': 'create',
        'Codes actes': 'create',
        'Statuts paiement': 'create'
      }
    }
  },
  medecin: {
    users: { access: 'none' },
    patients: {
      access: 'read',
      subPermissions: {
        'Fiches patients': 'read',
        'IPP': 'read',
        'Contacts d\'urgence': 'read',
        'Admissions': 'read',
        'Rendez-vous': 'read'
      }
    },
    dme: {
      access: 'create',
      subPermissions: {
        'Consultations': 'create',
        'Diagnostics CIM-10': 'create',
        'Antécédents': 'create',
        'Allergies': 'create',
        'Ordonnances': 'create',
        'Constantes vitales': 'read',
        'Demandes d\'examens': 'create'
      }
    },
    hospitalisation: {
      access: 'read',
      subPermissions: {
        'Chambres & Lits': 'read',
        'Mouvements': 'read',
        'Transferts': 'read',
        'Sorties': 'read',
        'Planification': 'read'
      },
      restrictions: ['Demande de transfert possible (write)']
    },
    pharmacie: { access: 'none', restrictions: ['Voir uniquement les ordonnances prescrites'] },
    facturation: { access: 'none', restrictions: ['Aucun accès aux données financières'] }
  },
  infirmier: {
    users: { access: 'none' },
    patients: {
      access: 'read',
      subPermissions: {
        'Fiches patients': 'read',
        'IPP': 'read',
        'Contacts d\'urgence': 'read',
        'Admissions': 'read',
        'Rendez-vous': 'none'
      }
    },
    dme: {
      access: 'read',
      subPermissions: {
        'Consultations': 'read',
        'Diagnostics CIM-10': 'read',
        'Antécédents': 'read',
        'Allergies': 'read',
        'Ordonnances': 'read',
        'Constantes vitales': 'create',
        'Demandes d\'examens': 'read'
      },
      restrictions: ['Écriture limitée aux constantes vitales et soins administrés']
    },
    hospitalisation: {
      access: 'read',
      subPermissions: {
        'Chambres & Lits': 'read',
        'Mouvements': 'read',
        'Transferts': 'read',
        'Sorties': 'read',
        'Planification': 'read'
      }
    },
    pharmacie: { access: 'read', restrictions: ['Lecture seule - validation par pharmacien requise'] },
    facturation: { access: 'none' }
  },
  receptionniste: {
    users: { access: 'none' },
    patients: {
      access: 'create',
      subPermissions: {
        'Fiches patients': 'create',
        'IPP': 'create',
        'Contacts d\'urgence': 'create',
        'Admissions': 'create',
        'Rendez-vous': 'create'
      }
    },
    dme: { access: 'none', restrictions: ['AUCUN accès au contenu médical (diagnostics, notes cliniques)'] },
    hospitalisation: {
      access: 'read',
      subPermissions: {
        'Chambres & Lits': 'read',
        'Mouvements': 'read',
        'Transferts': 'none',
        'Sorties': 'read',
        'Planification': 'read'
      }
    },
    pharmacie: { access: 'none' },
    facturation: {
      access: 'read',
      restrictions: ['Lecture seule du statut de paiement pour l\'admission']
    }
  },
  comptable: {
    users: { access: 'none' },
    patients: {
      access: 'read',
      restrictions: ['Lecture seule de l\'identité (nom, IPP) - AUCUN accès médical'],
      subPermissions: {
        'Fiches patients': 'read',
        'IPP': 'read',
        'Contacts d\'urgence': 'none',
        'Admissions': 'read',
        'Rendez-vous': 'none'
      }
    },
    dme: { access: 'none', restrictions: ['Aucun accès aux détails cliniques. Uniquement codes d\'actes pour facturation.'] },
    hospitalisation: {
      access: 'read',
      restrictions: ['Lecture seule pour calcul des nuitées'],
      subPermissions: {
        'Chambres & Lits': 'read',
        'Mouvements': 'read',
        'Transferts': 'none',
        'Sorties': 'read',
        'Planification': 'none'
      }
    },
    pharmacie: { access: 'none', restrictions: ['Aucun accès aux stocks - seulement prix de vente pour facturation'] },
    facturation: {
      access: 'create',
      subPermissions: {
        'Factures': 'create',
        'Encaissements': 'create',
        'Assurances': 'create',
        'Prises en charge': 'create',
        'Codes actes': 'read',
        'Statuts paiement': 'create'
      }
    }
  },
  pharmacien: {
    users: { access: 'none' },
    patients: {
      access: 'read',
      restrictions: ['Lecture seule de l\'identité pour dispensation'],
      subPermissions: {
        'Fiches patients': 'read',
        'IPP': 'read',
        'Contacts d\'urgence': 'none',
        'Admissions': 'none',
        'Rendez-vous': 'none'
      }
    },
    dme: {
      access: 'read',
      restrictions: ['Accès limité aux ordonnances médicales uniquement'],
      subPermissions: {
        'Consultations': 'none',
        'Diagnostics CIM-10': 'none',
        'Antécédents': 'none',
        'Allergies': 'read',
        'Ordonnances': 'read',
        'Constantes vitales': 'none',
        'Demandes d\'examens': 'none'
      }
    },
    hospitalisation: { access: 'none' },
    pharmacie: {
      access: 'create',
      subPermissions: {
        'Stock médicaments': 'create',
        'Lots & péremption': 'create',
        'Dispensation': 'create',
        'Alertes seuil': 'create',
        'Fournisseurs': 'create'
      }
    },
    facturation: {
      access: 'read',
      restrictions: ['Lecture seule des prix pour dispensation']
    }
  }
};

// ────────────────────────────────────────────────────────────
// 4. MODÈLE DE DONNÉES (MLD) - SCHÉMA RELATIONNEL
// ────────────────────────────────────────────────────────────
export const databaseTables: DatabaseTable[] = [
  {
    name: 'utilisateurs',
    schema: 'securite',
    description: 'Comptes utilisateurs du système avec authentification sécurisée',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'nom', type: 'VARCHAR(100)', nullable: false, description: 'Nom de famille' },
      { name: 'prenom', type: 'VARCHAR(100)', nullable: false, description: 'Prénom' },
      { name: 'email', type: 'VARCHAR(255)', nullable: false, unique: true, description: 'Email professionnel' },
      { name: 'mot_de_passe_hash', type: 'VARCHAR(255)', nullable: false, description: 'Hash bcrypt du mot de passe' },
      { name: 'role_id', type: 'UUID', nullable: false, fk: { table: 'roles', column: 'id' } },
      { name: 'service_id', type: 'UUID', nullable: true, fk: { table: 'services', column: 'id' } },
      { name: 'actif', type: 'BOOLEAN', nullable: false, default: 'true' },
      { name: 'dernier_acces', type: 'TIMESTAMPTZ', nullable: true },
      { name: 'tentatives_echec', type: 'SMALLINT', nullable: false, default: '0' },
      { name: 'compte_verrouille', type: 'BOOLEAN', nullable: false, default: 'false' },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'updated_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_utilisateurs_email', 'idx_utilisateurs_role'],
    constraints: ['CHK_email_format']
  },
  {
    name: 'roles',
    schema: 'securite',
    description: 'Définition des rôles RBAC du système',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'nom', type: 'VARCHAR(50)', nullable: false, unique: true, description: 'Code du rôle (admin, medecin, etc.)' },
      { name: 'label', type: 'VARCHAR(100)', nullable: false, description: 'Libellé affiché' },
      { name: 'description', type: 'TEXT', nullable: true },
      { name: 'niveau_acces', type: 'SMALLINT', nullable: false, default: '0', description: '0=min, 100=admin total' },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ]
  },
  {
    name: 'permissions',
    schema: 'securite',
    description: 'Matrice des permissions par rôle et module',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'role_id', type: 'UUID', nullable: false, fk: { table: 'roles', column: 'id' } },
      { name: 'module_id', type: 'VARCHAR(50)', nullable: false, description: 'Identifiant du module fonctionnel' },
      { name: 'peut_lire', type: 'BOOLEAN', nullable: false, default: 'false' },
      { name: 'peut_creer', type: 'BOOLEAN', nullable: false, default: 'false' },
      { name: 'peut_modifier', type: 'BOOLEAN', nullable: false, default: 'false' },
      { name: 'peut_supprimer', type: 'BOOLEAN', nullable: false, default: 'false' },
      { name: 'filtres_json', type: 'JSONB', nullable: true, description: 'Filtres additionnels (ex: own_records_only)' }
    ],
    indexes: ['idx_permissions_role_module'],
    constraints: ['UNIQUE(role_id, module_id)']
  },
  {
    name: 'sessions',
    schema: 'securite',
    description: 'Sessions actives des utilisateurs',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'utilisateur_id', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'token_jti', type: 'VARCHAR(255)', nullable: false, unique: true, description: 'JWT ID claim' },
      { name: 'ip_address', type: 'INET', nullable: false },
      { name: 'user_agent', type: 'TEXT', nullable: true },
      { name: 'expire_at', type: 'TIMESTAMPTZ', nullable: false },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_sessions_token', 'idx_sessions_user']
  },
  {
    name: 'audit_logs',
    schema: 'securite',
    description: 'Journal d\'audit - Traçabilité complète de toutes les actions sensibles',
    columns: [
      { name: 'id', type: 'BIGSERIAL', nullable: false, pk: true },
      { name: 'utilisateur_id', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'action', type: 'VARCHAR(50)', nullable: false, description: 'CREATE, READ, UPDATE, DELETE, LOGIN, LOGOUT, EXPORT' },
      { name: 'module', type: 'VARCHAR(50)', nullable: false },
      { name: 'ressource_type', type: 'VARCHAR(100)', nullable: false, description: 'Type d\'objet concerné' },
      { name: 'ressource_id', type: 'VARCHAR(100)', nullable: true, description: 'ID de l\'objet concerné' },
      { name: 'details_json', type: 'JSONB', nullable: true, description: 'Détails de l\'action (champs modifiés, etc.)' },
      { name: 'ip_address', type: 'INET', nullable: true },
      { name: 'timestamp', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_audit_user', 'idx_audit_timestamp', 'idx_audit_module', 'idx_audit_resource']
  },
  {
    name: 'patients',
    schema: 'medical',
    description: 'Fiches patients - Données administratives et identité',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'ipp', type: 'VARCHAR(20)', nullable: false, unique: true, description: 'Identifiant Permanent du Patient' },
      { name: 'nom', type: 'VARCHAR(100)', nullable: false },
      { name: 'prenom', type: 'VARCHAR(100)', nullable: false },
      { name: 'date_naissance', type: 'DATE', nullable: false },
      { name: 'lieu_naissance', type: 'VARCHAR(200)', nullable: true },
      { name: 'sexe', type: 'CHAR(1)', nullable: false, description: 'M, F, A (Autre)' },
      { name: 'etat_civil', type: 'VARCHAR(20)', nullable: true, description: 'Célibataire, Marié(e), Veuf/ve, Divorcé(e)' },
      { name: 'nationalite', type: 'VARCHAR(50)', nullable: true },
      { name: 'numero_identite', type: 'VARCHAR(50)', nullable: true, unique: true, description: 'N° CNI ou passeport' },
      { name: 'telephone', type: 'VARCHAR(20)', nullable: true },
      { name: 'telephone_urgence', type: 'VARCHAR(20)', nullable: true, description: 'Contact d\'urgence' },
      { name: 'nom_contact_urgence', type: 'VARCHAR(200)', nullable: true },
      { name: 'lien_parente_urgence', type: 'VARCHAR(50)', nullable: true },
      { name: 'adresse', type: 'TEXT', nullable: true },
      { name: 'ville', type: 'VARCHAR(100)', nullable: true },
      { name: 'email', type: 'VARCHAR(255)', nullable: true },
      { name: 'groupe_sanguin', type: 'VARCHAR(5)', nullable: true, description: 'A+, A-, B+, B-, AB+, AB-, O+, O-' },
      { name: 'assurance_id', type: 'UUID', nullable: true, fk: { table: 'assurances', column: 'id' } },
      { name: 'numero_assure', type: 'VARCHAR(50)', nullable: true },
      { name: 'photo_url', type: 'VARCHAR(500)', nullable: true },
      { name: 'actif', type: 'BOOLEAN', nullable: false, default: 'true' },
      { name: 'created_by', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'updated_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_patients_ipp', 'idx_patients_nom_prenom', 'idx_patients_date_naissance'],
    constraints: ['CHK_sexe_values', 'CHK_date_naissance_past']
  },
  {
    name: 'consultations',
    schema: 'medical',
    description: 'Consultations médicales - Actes de consultation',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'patient_id', type: 'UUID', nullable: false, fk: { table: 'patients', column: 'id' } },
      { name: 'medecin_id', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'date_consultation', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'type_consultation', type: 'VARCHAR(50)', nullable: false, description: 'Initiale, Suivi, Urgence, Spécialisée' },
      { name: 'motif', type: 'TEXT', nullable: false },
      { name: 'histoire_maladie', type: 'TEXT', nullable: true },
      { name: 'examen_clinique', type: 'TEXT', nullable: true },
      { name: 'diagnostic_principal', type: 'VARCHAR(10)', nullable: true, description: 'Code CIM-10' },
      { name: 'diagnostics_secondaires', type: 'JSONB', nullable: true, description: 'Array de codes CIM-10' },
      { name: 'conduite_a_tenir', type: 'TEXT', nullable: true },
      { name: 'notes_cliniques', type: 'TEXT', nullable: true, description: 'Notes privées du médecin' },
      { name: 'statut', type: 'VARCHAR(20)', nullable: false, default: "'en_cours'", description: 'en_cours, terminee, annulee' },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'updated_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_consultations_patient', 'idx_consultations_medecin', 'idx_consultations_date', 'idx_consultations_cim']
  },
  {
    name: 'antecedents',
    schema: 'medical',
    description: 'Antécédents médicaux, chirurgicaux et familiaux du patient',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'patient_id', type: 'UUID', nullable: false, fk: { table: 'patients', column: 'id' } },
      { name: 'type', type: 'VARCHAR(30)', nullable: false, description: 'medical, chirurgical, familial, allergique, social' },
      { name: 'description', type: 'TEXT', nullable: false },
      { name: 'code_cim', type: 'VARCHAR(10)', nullable: true },
      { name: 'date_apparition', type: 'DATE', nullable: true },
      { name: 'gravite', type: 'VARCHAR(20)', nullable: true, description: 'faible, moyenne, haute, critique' },
      { name: 'created_by', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_antecedents_patient', 'idx_antecedents_type']
  },
  {
    name: 'allergies',
    schema: 'medical',
    description: 'Allergies et intolérances du patient',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'patient_id', type: 'UUID', nullable: false, fk: { table: 'patients', column: 'id' } },
      { name: 'allergene', type: 'VARCHAR(200)', nullable: false },
      { name: 'type_allergie', type: 'VARCHAR(30)', nullable: false, description: 'medicamenteuse, alimentaire, environnementale, autre' },
      { name: 'reaction', type: 'TEXT', nullable: true, description: 'Description de la réaction allergique' },
      { name: 'gravite', type: 'VARCHAR(20)', nullable: false, description: 'faible, moyenne, haute, anaphylactique' },
      { name: 'created_by', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_allergies_patient']
  },
  {
    name: 'ordonnances',
    schema: 'medical',
    description: 'Ordonnances médicales - Prescriptions de médicaments et examens',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'consultation_id', type: 'UUID', nullable: false, fk: { table: 'consultations', column: 'id' } },
      { name: 'patient_id', type: 'UUID', nullable: false, fk: { table: 'patients', column: 'id' } },
      { name: 'medecin_id', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'date_ordonnance', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'type', type: 'VARCHAR(30)', nullable: false, description: 'medicament, examen, hospitalisation, soin' },
      { name: 'statut', type: 'VARCHAR(20)', nullable: false, default: "'en_attente'", description: 'en_attente, validee_pharmacie, dispensee, annulee' },
      { name: 'notes', type: 'TEXT', nullable: true },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_ordonnances_patient', 'idx_ordonnances_consultation', 'idx_ordonnances_statut']
  },
  {
    name: 'lignes_ordonnance',
    schema: 'medical',
    description: 'Lignes de prescription d\'une ordonnance',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'ordonnance_id', type: 'UUID', nullable: false, fk: { table: 'ordonnances', column: 'id' } },
      { name: 'medicament_id', type: 'UUID', nullable: true, fk: { table: 'medicaments', column: 'id' } },
      { name: 'designation', type: 'VARCHAR(300)', nullable: false },
      { name: 'dosage', type: 'VARCHAR(100)', nullable: true },
      { name: 'posologie', type: 'VARCHAR(200)', nullable: true, description: 'Ex: 1 comprimé 3 fois/jour' },
      { name: 'duree_jours', type: 'SMALLINT', nullable: true },
      { name: 'quantite', type: 'INTEGER', nullable: true },
      { name: 'voie_administration', type: 'VARCHAR(30)', nullable: true, description: 'orale, IV, IM, SC, topique' },
      { name: 'instructions', type: 'TEXT', nullable: true }
    ],
    indexes: ['idx_lignes_ordonnance_ordonnance']
  },
  {
    name: 'constantes_vitales',
    schema: 'medical',
    description: 'Constantes vitales des patients (PA, FC, Temp, SpO2, etc.)',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'patient_id', type: 'UUID', nullable: false, fk: { table: 'patients', column: 'id' } },
      { name: 'hospitalisation_id', type: 'UUID', nullable: true, fk: { table: 'hospitalisations', column: 'id' } },
      { name: 'mesure_par', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' }, description: 'Infirmier ayant pris la mesure' },
      { name: 'date_mesure', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'temperature', type: 'DECIMAL(4,1)', nullable: true, description: '°C' },
      { name: 'tension_systolique', type: 'SMALLINT', nullable: true, description: 'mmHg' },
      { name: 'tension_diastolique', type: 'SMALLINT', nullable: true, description: 'mmHg' },
      { name: 'frequence_cardiaque', type: 'SMALLINT', nullable: true, description: 'bpm' },
      { name: 'frequence_respiratoire', type: 'SMALLINT', nullable: true, description: 'cyc/min' },
      { name: 'saturation_o2', type: 'SMALLINT', nullable: true, description: '%' },
      { name: 'poids', type: 'DECIMAL(5,2)', nullable: true, description: 'kg' },
      { name: 'taille', type: 'DECIMAL(5,1)', nullable: true, description: 'cm' },
      { name: 'glycemie', type: 'DECIMAL(5,2)', nullable: true, description: 'g/L' },
      { name: 'douleur_echelle', type: 'SMALLINT', nullable: true, description: '0-10 (EVA)' },
      { name: 'observations', type: 'TEXT', nullable: true }
    ],
    indexes: ['idx_constantes_patient', 'idx_constantes_date', 'idx_constantes_hospit']
  },
  {
    name: 'services',
    schema: 'hospitalisation',
    description: 'Services médicaux de l\'hôpital (Cardiologie, Pédiatrie, etc.)',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'nom', type: 'VARCHAR(100)', nullable: false, unique: true },
      { name: 'code', type: 'VARCHAR(10)', nullable: false, unique: true },
      { name: 'type', type: 'VARCHAR(30)', nullable: false, description: 'medical, chirurgical, urgence, reanimation, maternite' },
      { name: 'chef_service_id', type: 'UUID', nullable: true, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'etage', type: 'VARCHAR(10)', nullable: true },
      { name: 'telephone', type: 'VARCHAR(20)', nullable: true },
      { name: 'actif', type: 'BOOLEAN', nullable: false, default: 'true' }
    ]
  },
  {
    name: 'chambres',
    schema: 'hospitalisation',
    description: 'Chambres de l\'hôpital',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'service_id', type: 'UUID', nullable: false, fk: { table: 'services', column: 'id' } },
      { name: 'numero', type: 'VARCHAR(10)', nullable: false },
      { name: 'type_chambre', type: 'VARCHAR(20)', nullable: false, description: 'individuelle, double, commune, reanimation' },
      { name: 'nb_lits', type: 'SMALLINT', nullable: false },
      { name: 'tarif_nuitee', type: 'DECIMAL(10,2)', nullable: false, description: 'Tarif par nuitée en devise locale' },
      { name: 'equipements', type: 'JSONB', nullable: true, description: 'TV, WiFi, SdB privée, etc.' },
      { name: 'actif', type: 'BOOLEAN', nullable: false, default: 'true' }
    ],
    indexes: ['idx_chambres_service'],
    constraints: ['UNIQUE(service_id, numero)']
  },
  {
    name: 'lits',
    schema: 'hospitalisation',
    description: 'Lits individuels dans les chambres',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'chambre_id', type: 'UUID', nullable: false, fk: { table: 'chambres', column: 'id' } },
      { name: 'numero_lit', type: 'VARCHAR(10)', nullable: false },
      { name: 'statut', type: 'VARCHAR(20)', nullable: false, default: "'disponible'", description: 'disponible, occupe, maintenance, reserve' },
      { name: 'notes', type: 'TEXT', nullable: true }
    ],
    indexes: ['idx_lits_chambre', 'idx_lits_statut'],
    constraints: ['UNIQUE(chambre_id, numero_lit)']
  },
  {
    name: 'hospitalisations',
    schema: 'hospitalisation',
    description: 'Mouvements d\'hospitalisation des patients',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'patient_id', type: 'UUID', nullable: false, fk: { table: 'patients', column: 'id' } },
      { name: 'lit_id', type: 'UUID', nullable: true, fk: { table: 'lits', column: 'id' } },
      { name: 'medecin_referent_id', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'date_admission', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'date_sortie_prevue', type: 'DATE', nullable: true },
      { name: 'date_sortie_effective', type: 'TIMESTAMPTZ', nullable: true },
      { name: 'motif_admission', type: 'TEXT', nullable: false },
      { name: 'type_admission', type: 'VARCHAR(30)', nullable: false, description: 'programmee, urgence, transfert' },
      { name: 'diagnostic_admission', type: 'VARCHAR(10)', nullable: true, description: 'Code CIM-10' },
      { name: 'statut', type: 'VARCHAR(20)', nullable: false, default: "'en_cours'", description: 'en_cours, transfere, sorti, decede' },
      { name: 'mode_sortie', type: 'VARCHAR(30)', nullable: true, description: 'gueri, ameliore, evasion, deces, transfert' },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_hospit_patient', 'idx_hospit_lit', 'idx_hospit_statut', 'idx_hospit_dates']
  },
  {
    name: 'mouvements_lits',
    schema: 'hospitalisation',
    description: 'Historique des transferts de lits',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'hospitalisation_id', type: 'UUID', nullable: false, fk: { table: 'hospitalisations', column: 'id' } },
      { name: 'lit_source_id', type: 'UUID', nullable: false, fk: { table: 'lits', column: 'id' } },
      { name: 'lit_destination_id', type: 'UUID', nullable: false, fk: { table: 'lits', column: 'id' } },
      { name: 'date_mouvement', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'motif', type: 'TEXT', nullable: true },
      { name: 'effectue_par', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } }
    ],
    indexes: ['idx_mouvements_hospit']
  },
  {
    name: 'medicaments',
    schema: 'pharmacie',
    description: 'Catalogue des médicaments',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'code_interne', type: 'VARCHAR(20)', nullable: false, unique: true },
      { name: 'denomination', type: 'VARCHAR(300)', nullable: false },
      { name: 'dcI', type: 'VARCHAR(300)', nullable: true, description: 'Dénomination Commune Internationale' },
      { name: 'forme', type: 'VARCHAR(50)', nullable: false, description: 'comprimé, gélule, sirop, injectable, pommade' },
      { name: 'dosage_unitaire', type: 'VARCHAR(100)', nullable: true },
      { name: 'classe_therapeutique', type: 'VARCHAR(100)', nullable: true },
      { name: 'prix_unitaire', type: 'DECIMAL(10,2)', nullable: false },
      { name: 'prix_vente', type: 'DECIMAL(10,2)', nullable: false },
      { name: 'stock_minimum', type: 'INTEGER', nullable: false, default: '10', description: 'Seuil d\'alerte' },
      { name: 'necessite_ordonnance', type: 'BOOLEAN', nullable: false, default: 'true' },
      { name: 'actif', type: 'BOOLEAN', nullable: false, default: 'true' },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_medicaments_code', 'idx_medicaments_dcI', 'idx_medicaments_classe']
  },
  {
    name: 'lots_medicaments',
    schema: 'pharmacie',
    description: 'Lots de médicaments en stock - Traçabilité',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'medicament_id', type: 'UUID', nullable: false, fk: { table: 'medicaments', column: 'id' } },
      { name: 'numero_lot', type: 'VARCHAR(50)', nullable: false },
      { name: 'quantite_stock', type: 'INTEGER', nullable: false },
      { name: 'quantite_initiale', type: 'INTEGER', nullable: false },
      { name: 'date_fabrication', type: 'DATE', nullable: true },
      { name: 'date_peremption', type: 'DATE', nullable: false },
      { name: 'fournisseur_id', type: 'UUID', nullable: true, fk: { table: 'fournisseurs', column: 'id' } },
      { name: 'prix_achat', type: 'DECIMAL(10,2)', nullable: false },
      { name: 'statut', type: 'VARCHAR(20)', nullable: false, default: "'actif'", description: 'actif, epuise, expire, rappelle' },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_lots_medicament', 'idx_lots_peremption', 'idx_lots_numero'],
    constraints: ['CHK_date_peremption_future']
  },
  {
    name: 'dispensations',
    schema: 'pharmacie',
    description: 'Dispensations de médicaments aux patients',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'ordonnance_id', type: 'UUID', nullable: false, fk: { table: 'ordonnances', column: 'id' } },
      { name: 'lot_id', type: 'UUID', nullable: false, fk: { table: 'lots_medicaments', column: 'id' } },
      { name: 'quantite_dispensee', type: 'INTEGER', nullable: false },
      { name: 'pharmacien_id', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'date_dispensation', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'observations', type: 'TEXT', nullable: true }
    ],
    indexes: ['idx_dispensations_ordonnance', 'idx_dispensations_pharmacien']
  },
  {
    name: 'fournisseurs',
    schema: 'pharmacie',
    description: 'Fournisseurs de médicaments et consommables',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'raison_sociale', type: 'VARCHAR(200)', nullable: false },
      { name: 'registre_commerce', type: 'VARCHAR(50)', nullable: true },
      { name: 'telephone', type: 'VARCHAR(20)', nullable: true },
      { name: 'email', type: 'VARCHAR(255)', nullable: true },
      { name: 'adresse', type: 'TEXT', nullable: true },
      { name: 'actif', type: 'BOOLEAN', nullable: false, default: 'true' }
    ]
  },
  {
    name: 'assurances',
    schema: 'facturation',
    description: 'Organismes d\'assurance maladie',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'nom', type: 'VARCHAR(200)', nullable: false },
      { name: 'code', type: 'VARCHAR(20)', nullable: false, unique: true },
      { name: 'type', type: 'VARCHAR(30)', nullable: false, description: 'obligatoire, complementaire, privee' },
      { name: 'taux_prise_en_charge', type: 'DECIMAL(5,2)', nullable: false, description: 'Pourcentage de prise en charge' },
      { name: 'plafond', type: 'DECIMAL(12,2)', nullable: true },
      { name: 'telephone', type: 'VARCHAR(20)', nullable: true },
      { name: 'email', type: 'VARCHAR(255)', nullable: true },
      { name: 'actif', type: 'BOOLEAN', nullable: false, default: 'true' }
    ]
  },
  {
    name: 'nomenclature_actes',
    schema: 'facturation',
    description: 'Nomenclature des actes médicaux facturables',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'code_acte', type: 'VARCHAR(20)', nullable: false, unique: true },
      { name: 'libelle', type: 'VARCHAR(300)', nullable: false },
      { name: 'categorie', type: 'VARCHAR(50)', nullable: false, description: 'consultation, chirurgie, imagerie, biologie, soin' },
      { name: 'prix_reference', type: 'DECIMAL(10,2)', nullable: false },
      { name: 'actif', type: 'BOOLEAN', nullable: false, default: 'true' }
    ],
    indexes: ['idx_actes_code', 'idx_actes_categorie']
  },
  {
    name: 'factures',
    schema: 'facturation',
    description: 'Factures émises pour les patients',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'numero_facture', type: 'VARCHAR(30)', nullable: false, unique: true },
      { name: 'patient_id', type: 'UUID', nullable: false, fk: { table: 'patients', column: 'id' } },
      { name: 'hospitalisation_id', type: 'UUID', nullable: true, fk: { table: 'hospitalisations', column: 'id' } },
      { name: 'date_facture', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'date_echeance', type: 'DATE', nullable: true },
      { name: 'montant_total', type: 'DECIMAL(12,2)', nullable: false },
      { name: 'montant_assurance', type: 'DECIMAL(12,2)', nullable: false, default: '0' },
      { name: 'montant_patient', type: 'DECIMAL(12,2)', nullable: false, description: 'Reste à charge du patient' },
      { name: 'assurance_id', type: 'UUID', nullable: true, fk: { table: 'assurances', column: 'id' } },
      { name: 'statut', type: 'VARCHAR(20)', nullable: false, default: "'en_attente'", description: 'en_attente, payee, partiellement_payee, rejetee, annulee' },
      { name: 'mode_paiement', type: 'VARCHAR(30)', nullable: true, description: 'especes, carte, cheque, virement, assurance' },
      { name: 'cree_par', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_factures_patient', 'idx_factures_numero', 'idx_factures_statut', 'idx_factures_date']
  },
  {
    name: 'lignes_facture',
    schema: 'facturation',
    description: 'Lignes de détail d\'une facture (actes, nuitées, médicaments)',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'facture_id', type: 'UUID', nullable: false, fk: { table: 'factures', column: 'id' } },
      { name: 'type_ligne', type: 'VARCHAR(30)', nullable: false, description: 'acte, nuitee, medicament, forfait' },
      { name: 'designation', type: 'VARCHAR(300)', nullable: false },
      { name: 'code_acte', type: 'VARCHAR(20)', nullable: true, fk: { table: 'nomenclature_actes', column: 'code_acte' } },
      { name: 'quantite', type: 'INTEGER', nullable: false, default: '1' },
      { name: 'prix_unitaire', type: 'DECIMAL(10,2)', nullable: false },
      { name: 'montant_ligne', type: 'DECIMAL(12,2)', nullable: false },
      { name: 'taux_remboursement', type: 'DECIMAL(5,2)', nullable: false, default: '0' },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' }
    ],
    indexes: ['idx_lignes_facture_facture']
  },
  {
    name: 'encaissements',
    schema: 'facturation',
    description: 'Encaissements et paiements reçus',
    columns: [
      { name: 'id', type: 'UUID', nullable: false, pk: true, default: 'gen_random_uuid()' },
      { name: 'facture_id', type: 'UUID', nullable: false, fk: { table: 'factures', column: 'id' } },
      { name: 'montant', type: 'DECIMAL(12,2)', nullable: false },
      { name: 'mode_paiement', type: 'VARCHAR(30)', nullable: false },
      { name: 'reference_paiement', type: 'VARCHAR(100)', nullable: true },
      { name: 'date_encaissement', type: 'TIMESTAMPTZ', nullable: false, default: 'NOW()' },
      { name: 'encaisse_par', type: 'UUID', nullable: false, fk: { table: 'utilisateurs', column: 'id' } },
      { name: 'observations', type: 'TEXT', nullable: true }
    ],
    indexes: ['idx_encaissements_facture', 'idx_encaissements_date']
  }
];

// ────────────────────────────────────────────────────────────
// 5. ARCHITECTURE SYSTÈME
// ────────────────────────────────────────────────────────────
export const architectureLayers: ArchitectureLayer[] = [
  {
    name: 'Couche Présentation (Frontend)',
    description: 'Interface utilisateur responsive adaptée à chaque rôle. Single Page Application avec authentification JWT.',
    components: [
      'React / Angular SPA',
      'Tableau de bord par rôle',
      'Formulaires de saisie contextuels',
      'Visualisation des données (graphiques, tableaux)',
      'Gestion des sessions côté client (httpOnly cookies)',
      'Internationalisation (i18n)'
    ],
    color: '#3B82F6'
  },
  {
    name: 'Couche API Gateway & Sécurité',
    description: 'Point d\'entrée unique sécurisé. Validation, authentification, rate limiting et routage.',
    components: [
      'API Gateway (Nginx / Kong / AWS API Gateway)',
      'Authentification JWT (access token + refresh token)',
      'Rate Limiting & Throttling',
      'Validation des requêtes (schema validation)',
      'CORS Policy stricte',
      'Chiffrement TLS 1.3 obligatoire',
      'Helmet.js (headers de sécurité HTTP)'
    ],
    color: '#EF4444'
  },
  {
    name: 'Couche Middleware RBAC',
    description: 'Interception de chaque requête pour vérification des droits. Filtrage row-level des données.',
    components: [
      'Middleware d\'authentification (verify JWT)',
      'Middleware d\'autorisation (check permissions)',
      'Row-Level Security Policy (RLS)',
      'Filtrage dynamique des réponses selon le rôle',
      'Validation des scopes par endpoint',
      'Middleware d\'audit (logging de chaque action)',
      'Encryption des données sensibles au repos (AES-256)'
    ],
    color: '#F59E0B'
  },
  {
    name: 'Couche Services Métier (Backend)',
    description: 'Logique métier de chaque module. Services indépendants et testables.',
    components: [
      'Service Auth & Users (inscription, login, gestion)',
      'Service Patients (IPP, fiches, admissions)',
      'Service DME (consultations, diagnostics, ordonnances)',
      'Service Hospitalisations (lits, mouvements, transferts)',
      'Service Pharmacie (stocks, dispensation, alertes)',
      'Service Facturation (factures, encaissements, assurances)',
      'Service Audit & Notifications',
      'File d\'attente de messages (RabbitMQ / Redis) pour notifications asynchrones'
    ],
    color: '#10B981'
  },
  {
    name: 'Couche Données (PostgreSQL)',
    description: 'Base de données relationnelle avec isolation par schémas et Row-Level Security.',
    components: [
      'PostgreSQL 15+ avec extensions (pgcrypto, uuid-ossp)',
      'Schémas: securite, medical, hospitalisation, pharmacie, facturation',
      'Row-Level Security (RLS) Policies',
      'Index optimisés pour requêtes fréquentes',
      'Triggers de journalisation automatique',
      'Vues matérialisées pour rapports',
      'Réplication Master-Slave pour haute disponibilité',
      'Sauvegarde PITR (Point-In-Time Recovery)'
    ],
    color: '#8B5CF6'
  },
  {
    name: 'Couche Infrastructure',
    description: 'Déploiement, monitoring et opérations.',
    components: [
      'Conteneurisation Docker + Kubernetes',
      'CI/CD Pipeline (GitLab CI / GitHub Actions)',
      'Monitoring: Prometheus + Grafana',
      'Centralized Logging: ELK Stack (Elasticsearch, Logstash, Kibana)',
      'WAF (Web Application Firewall)',
      'VPN pour accès interne',
      'Certificats SSL/TLS auto-renouvelés',
      'Backup automatisé quotidien avec rétention 90 jours'
    ],
    color: '#6366F1'
  }
];

// ────────────────────────────────────────────────────────────
// 6. RÈGLES DE SÉCURITÉ
// ────────────────────────────────────────────────────────────
export const securityRules: SecurityRule[] = [
  {
    id: 'SEC-001',
    layer: 'API Gateway',
    rule: 'Authentification obligatoire sur tous les endpoints',
    description: 'Chaque requête HTTP doit contenir un Bearer Token JWT valide. Les endpoints publics (/auth/login, /auth/register) sont les seules exceptions.',
    implementation: 'Middleware express-jwt avec vérification de signature RS256. Token stocké en httpOnly cookie (pas localStorage).',
    severity: 'critical'
  },
  {
    id: 'SEC-002',
    layer: 'Middleware RBAC',
    rule: 'Vérification des permissions par endpoint',
    description: 'Chaque route API est décorée avec les rôles autorisés. Le middleware vérifie le rôle de l\'utilisateur avant d\'exécuter le contrôleur.',
    implementation: `// Exemple middleware
@Roles('admin', 'medecin')
@Get('/patients/:id/dme')
async getDME(req, res) { ... }

// Middleware globale
if (!user.permissions.includes(requiredPermission)) {
  return res.status(403).json({ error: 'Accès refusé' });
}`,
    severity: 'critical'
  },
  {
    id: 'SEC-003',
    layer: 'Base de données',
    rule: 'Row-Level Security (RLS) sur les tables sensibles',
    description: 'PostgreSQL RLS policies filtrent automatiquement les lignes selon le rôle de la connexion. Un médecin ne voit que les dossiers de ses patients.',
    implementation: `-- Exemple RLS sur la table consultations
ALTER TABLE medical.consultations ENABLE ROW LEVEL SECURITY;

CREATE POLICY medecin_consultations ON medical.consultations
  FOR SELECT
  USING (medecin_id = current_setting('app.current_user_id')::uuid
         OR current_setting('app.current_role') = 'admin');

CREATE POLICY admin_full_access ON medical.consultations
  FOR ALL
  USING (current_setting('app.current_role') = 'admin');`,
    severity: 'critical'
  },
  {
    id: 'SEC-004',
    layer: 'Base de données',
    rule: 'Isolation par schémas',
    description: 'Les données sont séparées en schémas PostgreSQL distincts (securite, medical, hospitalisation, pharmacie, facturation). Chaque rôle n\'a accès qu\'aux schémas qui le concernent.',
    implementation: `-- Révocation des accès par défaut
REVOKE ALL ON SCHEMA medical FROM PUBLIC;
REVOKE ALL ON SCHEMA facturation FROM PUBLIC;

-- Attribution sélective
GRANT USAGE ON SCHEMA medical TO role_medecin;
GRANT SELECT ON ALL TABLES IN SCHEMA medical TO role_medecin;
GRANT INSERT ON medical.consultations TO role_medecin;
-- Aucun accès au schéma facturation pour les médecins`,
    severity: 'critical'
  },
  {
    id: 'SEC-005',
    layer: 'Service métier',
    rule: 'Filtrage des données dans la couche applicative',
    description: 'Avant de retourner les données, le service applique des filtres dynamiques selon le rôle de l\'utilisateur. Le comptable ne voit que les codes d\'actes, jamais les notes cliniques.',
    implementation: `// Exemple de filtrage applicatif
function filterPatientData(patient, userRole) {
  const base = { ipp: patient.ipp, nom: patient.nom, prenom: patient.prenom };
  
  switch (userRole) {
    case 'admin':
      return patient; // Accès total
    case 'medecin':
      return { ...patient, dossierMedical: true };
    case 'comptable':
      return { ...base, factures: patient.factures }; // Pas de données médicales
    case 'receptionniste':
      return { ...base, adresse: patient.adresse, telephone: patient.telephone };
    default:
      return base;
  }
}`,
    severity: 'high'
  },
  {
    id: 'SEC-006',
    layer: 'Service métier',
    rule: 'Journalisation de toutes les actions sensibles',
    description: 'Chaque consultation, modification ou suppression de données médicales ou financières est enregistrée dans la table audit_logs avec l\'identité de l\'acteur, le timestamp, l\'IP et les détails.',
    implementation: `// Middleware d'audit automatique
function auditMiddleware(action) {
  return async (req, res, next) => {
    const start = Date.now();
    await next();
    
    await db.query(\`
      INSERT INTO securite.audit_logs 
        (utilisateur_id, action, module, ressource_type, ressource_id, 
         details_json, ip_address, timestamp)
      VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
    \`, [req.user.id, action, req.module, req.resourceType, 
        req.params.id, JSON.stringify(req.body), req.ip]);
  };
}`,
    severity: 'critical'
  },
  {
    id: 'SEC-007',
    layer: 'Sécurité des mots de passe',
    rule: 'Hachage bcrypt avec salt factor 12',
    description: 'Les mots de passe ne sont jamais stockés en clair. Utilisation de bcrypt avec un facteur de coût de 12 (4096 itérations).',
    implementation: `const bcrypt = require('bcrypt');
const SALT_ROUNDS = 12;

// Inscription
const hash = await bcrypt.hash(password, SALT_ROUNDS);

// Vérification
const isValid = await bcrypt.compare(inputPassword, storedHash);

// Politique de mot de passe:
// - Minimum 12 caractères
// - Majuscule + minuscule + chiffre + caractère spécial
// - Pas de réutilisation des 12 derniers mots de passe
// - Expiration tous les 90 jours (sauf admin: 60 jours)`,
    severity: 'critical'
  },
  {
    id: 'SEC-008',
    layer: 'API Gateway',
    rule: 'Rate Limiting et protection brute-force',
    description: 'Limitation du nombre de requêtes par IP et par utilisateur. Verrouillage temporaire après 5 tentatives de connexion échouées.',
    implementation: `const rateLimit = require('express-rate-limit');

// Login: 5 tentatives par 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Trop de tentatives. Réessayez dans 15 minutes.',
  standardHeaders: true,
});

// API générale: 100 requêtes par minute
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
});`,
    severity: 'high'
  },
  {
    id: 'SEC-009',
    layer: 'Données',
    rule: 'Chiffrement des données sensibles au repos',
    description: 'Les données médicales sensibles (diagnostics, notes cliniques) sont chiffrées en AES-256-GCM dans la base de données. Seul le serveur possède la clé de déchiffrement.',
    implementation: `-- Extension PostgreSQL
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Colonne chiffrée
ALTER TABLE medical.consultations 
  ADD COLUMN notes_cliniques_enc bytea;

-- Chiffrement à l'insertion
UPDATE medical.consultations 
SET notes_cliniques_enc = pgp_sym_encrypt(
  notes_cliniques, 
  current_setting('app.encryption_key')
);`,
    severity: 'high'
  },
  {
    id: 'SEC-010',
    layer: 'Infrastructure',
    rule: 'Séparation des environnements et principe du moindre privilège',
    description: 'Environnements DEV, STAGING, PRODUCTION totalement isolés. Comptes de service avec permissions minimales. Pas de données réelles en DEV.',
    implementation: `# Docker Compose - Isolation des services
services:
  api:
    environment:
      - DB_HOST=postgres-prod  # Jamais le DB de dev
      - NODE_ENV=production
    networks:
      - backend
    # Pas d'accès au réseau externe
  
  postgres:
    networks:
      - backend
      - db-internal
    # Pas de port exposé à l'extérieur`,
    severity: 'medium'
  }
];

// ────────────────────────────────────────────────────────────
// 7. ROUTES API AVEC PROTECTION RBAC
// ────────────────────────────────────────────────────────────
export const apiRoutes = [
  // Auth
  { method: 'POST', path: '/api/auth/login', roles: ['public'], module: 'auth', description: 'Connexion utilisateur' },
  { method: 'POST', path: '/api/auth/refresh', roles: ['authenticated'], module: 'auth', description: 'Rafraîchir le token' },
  { method: 'POST', path: '/api/auth/logout', roles: ['authenticated'], module: 'auth', description: 'Déconnexion' },
  
  // Users (Admin only)
  { method: 'GET', path: '/api/users', roles: ['admin'], module: 'users', description: 'Lister tous les utilisateurs' },
  { method: 'POST', path: '/api/users', roles: ['admin'], module: 'users', description: 'Créer un utilisateur' },
  { method: 'PUT', path: '/api/users/:id', roles: ['admin'], module: 'users', description: 'Modifier un utilisateur' },
  { method: 'DELETE', path: '/api/users/:id', roles: ['admin'], module: 'users', description: 'Supprimer un utilisateur' },
  { method: 'GET', path: '/api/audit-logs', roles: ['admin'], module: 'users', description: 'Consulter les logs d\'audit' },
  
  // Patients
  { method: 'GET', path: '/api/patients', roles: ['admin', 'medecin', 'infirmier', 'receptionniste', 'comptable', 'pharmacien'], module: 'patients', description: 'Rechercher des patients' },
  { method: 'POST', path: '/api/patients', roles: ['admin', 'receptionniste'], module: 'patients', description: 'Créer une fiche patient' },
  { method: 'GET', path: '/api/patients/:id', roles: ['admin', 'medecin', 'infirmier', 'receptionniste', 'comptable', 'pharmacien'], module: 'patients', description: 'Détails patient (filtrés par rôle)' },
  { method: 'PUT', path: '/api/patients/:id', roles: ['admin', 'receptionniste'], module: 'patients', description: 'Modifier fiche patient' },
  
  // DME
  { method: 'GET', path: '/api/patients/:id/dme', roles: ['admin', 'medecin', 'infirmier'], module: 'dme', description: 'Consulter le DME' },
  { method: 'POST', path: '/api/consultations', roles: ['admin', 'medecin'], module: 'dme', description: 'Créer une consultation' },
  { method: 'POST', path: '/api/ordonnances', roles: ['admin', 'medecin'], module: 'dme', description: 'Créer une ordonnance' },
  { method: 'POST', path: '/api/constantes-vitales', roles: ['admin', 'infirmier'], module: 'dme', description: 'Enregistrer des constantes' },
  
  // Hospitalisations
  { method: 'GET', path: '/api/lits', roles: ['admin', 'medecin', 'infirmier', 'receptionniste'], module: 'hospitalisation', description: 'Cartographie des lits' },
  { method: 'POST', path: '/api/hospitalisations', roles: ['admin', 'medecin', 'receptionniste'], module: 'hospitalisation', description: 'Admettre un patient' },
  { method: 'PUT', path: '/api/hospitalisations/:id/transfer', roles: ['admin', 'medecin'], module: 'hospitalisation', description: 'Transférer un patient' },
  
  // Pharmacie
  { method: 'GET', path: '/api/medicaments', roles: ['admin', 'pharmacien', 'medecin'], module: 'pharmacie', description: 'Catalogue médicaments' },
  { method: 'POST', path: '/api/dispensations', roles: ['admin', 'pharmacien'], module: 'pharmacie', description: 'Dispenser un médicament' },
  { method: 'GET', path: '/api/stocks', roles: ['admin', 'pharmacien'], module: 'pharmacie', description: 'État des stocks' },
  
  // Facturation
  { method: 'GET', path: '/api/factures', roles: ['admin', 'comptable'], module: 'facturation', description: 'Lister les factures' },
  { method: 'POST', path: '/api/factures', roles: ['admin', 'comptable'], module: 'facturation', description: 'Créer une facture' },
  { method: 'POST', path: '/api/encaissements', roles: ['admin', 'comptable'], module: 'facturation', description: 'Enregistrer un paiement' },
  { method: 'GET', path: '/api/rapports/financiers', roles: ['admin', 'comptable'], module: 'facturation', description: 'Rapports financiers' },
];
