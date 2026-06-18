import { useState } from 'react';
import { 
  Shield, Stethoscope, Heart, UserPlus, Calculator, Pill,
  ChevronDown, ChevronUp, Info, Lock, Eye, Edit3, Trash2, Plus
} from 'lucide-react';
import { roles, modules, permissionMatrix } from '../data/sihData';
import type { Permission } from '../data/types';

const roleIcons: Record<string, React.ReactNode> = {
  admin: <Shield size={16} />,
  medecin: <Stethoscope size={16} />,
  infirmier: <Heart size={16} />,
  receptionniste: <UserPlus size={16} />,
  comptable: <Calculator size={16} />,
  pharmacien: <Pill size={16} />,
};

function PermissionBadge({ permission }: { permission: Permission }) {
  const config: Record<Permission, { label: string; class: string; icon: React.ReactNode }> = {
    create: { label: 'CRUD Complet', class: 'perm-full', icon: <Plus size={12} /> },
    read: { label: 'Lecture seule', class: 'perm-read', icon: <Eye size={12} /> },
    update: { label: 'Lecture/Écriture', class: 'perm-write', icon: <Edit3 size={12} /> },
    delete: { label: 'Suppression', class: 'perm-full', icon: <Trash2 size={12} /> },
    none: { label: 'Aucun accès', class: 'perm-none', icon: <Lock size={12} /> },
  };
  const c = config[permission];
  return (
    <span className={`inline-flex items-center gap-1 px-1.5 md:px-2 py-0.5 rounded-full text-[10px] md:text-[11px] font-medium ${c.class}`}>
      {c.icon} <span className="hidden sm:inline">{c.label}</span>
    </span>
  );
}

export default function RBACMatrix() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [expandedModule, setExpandedModule] = useState<string | null>(null);

  const getPerm = (roleId: string, moduleId: string): Permission => {
    return permissionMatrix[roleId]?.[moduleId]?.access || 'none';
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-hospital-blue to-hospital-purple flex items-center justify-center text-white shrink-0">
            <Shield size={18} />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg md:text-2xl font-bold text-slate-800">Matrice RBAC</h1>
            <p className="text-xs md:text-sm text-slate-500">Contrôle d'Accès Basé sur les Rôles — Permissions par module</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-3 md:p-5 mb-4 md:mb-6">
        <div className="flex items-center gap-2 mb-2 md:mb-3">
          <Info size={14} className="text-slate-400" />
          <span className="text-xs md:text-sm font-semibold text-slate-700">Légende des permissions</span>
        </div>
        <div className="flex flex-wrap gap-2 md:gap-4">
          <div className="flex items-center gap-1 md:gap-2">
            <PermissionBadge permission="create" />
            <span className="text-[10px] md:text-xs text-slate-500">CRUD complet</span>
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <PermissionBadge permission="read" />
            <span className="text-[10px] md:text-xs text-slate-500">Lecture seule</span>
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <PermissionBadge permission="none" />
            <span className="text-[10px] md:text-xs text-slate-500">Aucun accès</span>
          </div>
        </div>
      </div>

      {/* Matrix Table */}
      <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left p-3 md:p-4 text-sm font-semibold text-slate-700 min-w-[160px] md:min-w-[200px]">Module fonctionnel</th>
                {roles.map((role) => (
                  <th 
                    key={role.id} 
                    className={`p-2 md:p-3 text-center cursor-pointer transition-colors ${
                      selectedRole === role.id ? 'bg-hospital-blue/10' : 'hover:bg-slate-100'
                    }`}
                    onClick={() => setSelectedRole(selectedRole === role.id ? null : role.id)}
                  >
                    <div className="flex flex-col items-center gap-1 md:gap-1.5">
                      <div 
                        className="w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center text-white"
                        style={{ backgroundColor: role.color }}
                      >
                        {roleIcons[role.id]}
                      </div>
                      <span className="text-[10px] md:text-xs font-semibold text-slate-700 leading-tight">{role.name}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modules.map((mod) => {
                const isExpanded = expandedModule === mod.id;
                const hasSubModules = mod.subModules.length > 0;
                
                return (
                  <>
                    <tr 
                      key={mod.id}
                      className={`border-b border-slate-100 cursor-pointer transition-colors ${
                        isExpanded ? 'bg-blue-50/50' : 'hover:bg-slate-50'
                      }`}
                      onClick={() => setExpandedModule(isExpanded ? null : mod.id)}
                    >
                      <td className="p-2 md:p-4">
                        <div className="flex items-center gap-1.5 md:gap-2">
                          {hasSubModules && (
                            isExpanded ? <ChevronUp size={12} className="text-slate-400 shrink-0" /> : <ChevronDown size={12} className="text-slate-400 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <div className="text-xs md:text-sm font-semibold text-slate-700 truncate">{mod.label}</div>
                            <div className="text-[9px] md:text-[10px] text-slate-400">{mod.subModules.length} sous-modules</div>
                          </div>
                        </div>
                      </td>
                      {roles.map((role) => {
                        const perm = getPerm(role.id, mod.id);
                        return (
                          <td key={role.id} className="p-2 md:p-3 text-center">
                            <PermissionBadge permission={perm} />
                          </td>
                        );
                      })}
                    </tr>
                    
                    {/* Expanded Sub-permissions */}
                    {isExpanded && hasSubModules && mod.subModules.map((sub) => (
                      <tr key={`${mod.id}-${sub}`} className="border-b border-slate-100 bg-blue-50/30">
                        <td className="p-2 md:p-3 pl-8 md:pl-14">
                          <div className="flex items-center gap-1.5">
                            <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-slate-300 shrink-0" />
                            <span className="text-[11px] md:text-xs text-slate-600 truncate">{sub}</span>
                          </div>
                        </td>
                        {roles.map((role) => {
                          const rolePerm = permissionMatrix[role.id]?.[mod.id];
                          const subPerm = rolePerm?.subPermissions?.[sub] || rolePerm?.access || 'none';
                          return (
                            <td key={role.id} className="p-1.5 md:p-2 text-center">
                              <PermissionBadge permission={subPerm as Permission} />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Detail Cards */}
      <h2 className="text-lg font-semibold text-slate-800 mb-4">Détail des permissions par rôle</h2>
      <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
        {roles.map((role) => {
          const isExpanded = selectedRole === role.id;
          return (
            <div 
              key={role.id}
              className={`bg-white rounded-xl border-2 transition-all duration-300 cursor-pointer overflow-hidden ${
                isExpanded ? 'border-opacity-100 shadow-lg' : 'border-transparent shadow-sm hover:shadow-md'
              }`}
              style={{ borderColor: isExpanded ? role.color : undefined }}
              onClick={() => setSelectedRole(isExpanded ? null : role.id)}
            >
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: role.color }}
                  >
                    {roleIcons[role.id] || <Shield size={18} />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-800">{role.label}</h3>
                    <p className="text-xs text-slate-500">{role.id === 'admin' ? '🔑 Accès omniscient et sans restriction' : `ID: ${role.id}`}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">{role.description}</p>
                
                {/* Permission Summary */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 md:gap-2">
                          {modules.map((mod) => {
                            const perm = getPerm(role.id, mod.id);
                            return (
                              <div key={mod.id} className="p-1.5 md:p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                                <div className="text-[9px] md:text-[10px] text-slate-500 mb-0.5 md:mb-1 truncate">{mod.label}</div>
                                <PermissionBadge permission={perm} />
                              </div>
                            );
                          })}
                        </div>

                {/* Restrictions */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-slate-100 animate-fade-in">
                    <h4 className="text-xs font-semibold text-slate-700 mb-2">Restrictions spécifiques :</h4>
                    <div className="space-y-1.5">
                      {modules.map((mod) => {
                        const restrictions = permissionMatrix[role.id]?.[mod.id]?.restrictions;
                        if (!restrictions) return null;
                        return restrictions.map((r, i) => (
                          <div key={`${mod.id}-${i}`} className="flex items-start gap-2 text-xs">
                            <Lock size={12} className="text-amber-500 shrink-0 mt-0.5" />
                            <span className="text-slate-600">
                              <span className="font-medium text-slate-700">{mod.label}:</span> {r}
                            </span>
                          </div>
                        ));
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
