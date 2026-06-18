import { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar, { type Section } from './components/Sidebar';
import Dashboard from './components/Dashboard';
import RBACMatrix from './components/RBACMatrix';
import DataModel from './components/DataModel';
import Architecture from './components/Architecture';
import SecurityRules from './components/SecurityRules';
import APIRoutes from './components/APIRoutes';
import ModulesView from './components/ModulesView';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSectionChange = (section: Section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveSection} />;
      case 'rbac':
        return <RBACMatrix />;
      case 'modules':
        return <ModulesView />;
      case 'datamodel':
        return <DataModel />;
      case 'architecture':
        return <Architecture />;
      case 'security':
        return <SecurityRules />;
      case 'apiroutes':
        return <APIRoutes />;
      default:
        return <Dashboard onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      {/* Mobile header with hamburger */}
      <div className="sticky top-0 z-40 flex md:hidden items-center gap-3 px-4 py-3 bg-white/80 backdrop-blur-md border-b border-slate-200/80">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Ouvrir le menu"
        >
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-hospital-blue to-hospital-purple flex items-center justify-center">
            <span className="text-white text-xs font-bold">H</span>
          </div>
          <div className="text-sm font-bold text-slate-800">SIH — Architecture</div>
        </div>
      </div>

      {/* Main Content */}
      <main className={`transition-all duration-300 min-h-screen ${sidebarCollapsed ? 'md:ml-[72px]' : 'md:ml-[280px]'}`}>
        <div className="p-4 md:p-8 max-w-[1400px]">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4 md:mb-6">
            <span>SIH</span>
            <span>/</span>
            <span className="text-slate-600 font-medium">
              {activeSection === 'dashboard' && 'Vue d\'ensemble'}
              {activeSection === 'rbac' && 'Matrice RBAC'}
              {activeSection === 'modules' && 'Modules fonctionnels'}
              {activeSection === 'datamodel' && 'Modèle de données'}
              {activeSection === 'architecture' && 'Architecture'}
              {activeSection === 'security' && 'Règles de sécurité'}
              {activeSection === 'apiroutes' && 'Routes API'}
            </span>
          </div>

          {/* Page Content */}
          {renderContent()}

          {/* Footer */}
          <footer className="mt-8 md:mt-12 pt-6 border-t border-slate-200/80 text-center text-xs text-slate-400">
            <p>Système d'Information Hospitalier — Architecture complète avec RBAC</p>
            <p className="mt-1">PostgreSQL + Node.js + React — Sécurité en profondeur</p>
          </footer>
        </div>
      </main>
    </div>
  );
}
