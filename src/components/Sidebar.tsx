import {
  LayoutDashboard, Shield, Database, Server, Lock, Code2,
  Layers, ChevronLeft, ChevronRight, Activity, X
} from 'lucide-react';

export type Section = 'dashboard' | 'rbac' | 'datamodel' | 'architecture' | 'security' | 'apiroutes' | 'modules';

interface MenuItem {
  id: Section;
  label: string;
  icon: React.ReactNode;
  description: string;
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'Vue d\'ensemble', icon: <LayoutDashboard size={20} />, description: 'Tableau de bord général' },
  { id: 'rbac', label: 'Matrice RBAC', icon: <Shield size={20} />, description: 'Contrôle d\'accès par rôle' },
  { id: 'modules', label: 'Modules fonctionnels', icon: <Layers size={20} />, description: 'Modules du système' },
  { id: 'datamodel', label: 'Modèle de données', icon: <Database size={20} />, description: 'Schéma relationnel MLD' },
  { id: 'architecture', label: 'Architecture', icon: <Server size={20} />, description: 'Couches et composants' },
  { id: 'security', label: 'Règles de sécurité', icon: <Lock size={20} />, description: 'Politiques et middleware' },
  { id: 'apiroutes', label: 'Routes API', icon: <Code2 size={20} />, description: 'Endpoints protégés' },
];

interface SidebarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({ activeSection, onSectionChange, collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const handleNav = (section: Section) => {
    onSectionChange(section);
    onMobileClose();
  };

  const sidebarContent = (
    <div className={`flex flex-col h-full ${collapsed ? 'w-[72px]' : 'w-[280px]'}`}>
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-hospital-blue to-hospital-purple flex items-center justify-center shrink-0">
            <Activity size={22} className="text-white" />
          </div>
          {!collapsed && (
            <div className="animate-fade-in flex-1 min-w-0">
              <h1 className="text-base font-bold tracking-tight">SIH</h1>
              <p className="text-[11px] text-slate-400 leading-tight truncate">Système d'Information Hospitalier</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 px-2 overflow-y-auto">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-hospital-blue text-white shadow-lg shadow-hospital-blue/25'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                title={collapsed ? item.label : undefined}
              >
                <span className={`shrink-0 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-white'}`}>
                  {item.icon}
                </span>
                {!collapsed && (
                  <div className="text-left animate-fade-in truncate">
                    <div className="text-sm font-medium leading-tight truncate">{item.label}</div>
                    <div className={`text-[10px] leading-tight mt-0.5 truncate ${isActive ? 'text-blue-200' : 'text-slate-600'}`}>
                      {item.description}
                    </div>
                  </div>
                )}
                {isActive && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-l-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bottom actions */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={onToggle}
          className="hidden md:flex w-full items-center justify-center gap-2 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          {!collapsed && <span className="text-xs">Réduire le menu</span>}
        </button>
        <button
          onClick={onMobileClose}
          className="flex md:hidden w-full items-center justify-center gap-2 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <X size={18} />
          <span className="text-xs">Fermer le menu</span>
        </button>
      </div>

      {/* Version */}
      {!collapsed && (
        <div className="px-4 pb-3 text-[10px] text-slate-600">
          v1.0.0 — Architecture SIH
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className={`hidden md:fixed md:flex md:top-0 md:left-0 md:h-screen bg-surface-dark text-white z-50 transition-all duration-300 flex-col ${collapsed ? 'w-[72px]' : 'w-[280px]'}`}>
        {sidebarContent}
      </aside>

      {/* Mobile overlay sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onMobileClose} />
          {/* Sidebar panel */}
          <aside className="absolute top-0 left-0 h-screen bg-surface-dark text-white shadow-2xl animate-slide-in">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
