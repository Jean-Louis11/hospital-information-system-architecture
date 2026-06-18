// ============================================================
// TYPES & INTERFACES - Système d'Information Hospitalier
// ============================================================

export type Permission = 'create' | 'read' | 'update' | 'delete' | 'none';

export interface Role {
  id: string;
  name: string;
  label: string;
  color: string;
  icon: string;
  description: string;
}

export interface Module {
  id: string;
  name: string;
  label: string;
  icon: string;
  description: string;
  subModules: string[];
}

export interface PermissionMatrix {
  [roleId: string]: {
    [moduleId: string]: {
      access: Permission;
      subPermissions?: { [sub: string]: Permission };
      restrictions?: string[];
    };
  };
}

export interface DatabaseTable {
  name: string;
  schema: string;
  description: string;
  columns: Column[];
  indexes?: string[];
  constraints?: string[];
}

export interface Column {
  name: string;
  type: string;
  nullable: boolean;
  pk?: boolean;
  fk?: { table: string; column: string };
  unique?: boolean;
  default?: string;
  description?: string;
}

export interface ArchitectureLayer {
  name: string;
  description: string;
  components: string[];
  color: string;
}

export interface SecurityRule {
  id: string;
  layer: string;
  rule: string;
  description: string;
  implementation: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
}

export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  section: 'main' | 'technical' | 'demo';
}
