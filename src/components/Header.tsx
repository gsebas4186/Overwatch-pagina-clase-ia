import React from 'react';
import { Shield, Sun, Moon, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeRoleFilter: string;
  setActiveRoleFilter: (role: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  activeRoleFilter,
  setActiveRoleFilter,
  darkMode,
  toggleDarkMode,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Helper to handle role tab navigation
  const handleRoleNav = (roleName: 'Tanque' | 'Daño' | 'Apoyo') => {
    setActiveTab('heroes');
    setActiveRoleFilter(roleName);
    setMobileMenuOpen(false);
  };

  const handleTabNav = (tabName: string) => {
    setActiveTab(tabName);
    if (tabName !== 'heroes') {
      setActiveRoleFilter('Todos');
    }
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Inicio', value: 'inicio' },
    { label: 'Héroes', value: 'heroes', extraAction: () => setActiveRoleFilter('Todos') },
    { label: 'Tanques', value: 'heroes', role: 'Tanque' },
    { label: 'Daño', value: 'heroes', role: 'Daño' },
    { label: 'Apoyo', value: 'heroes', role: 'Apoyo' },
    { label: 'Estadísticas', value: 'estadisticas' },
    { label: 'Mapas', value: 'mapas' },
    { label: 'Noticias', value: 'noticias' },
    { label: 'Tier List', value: 'tierlist' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-t-4 border-ow-orange border-b border-gray-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md transition-colors duration-200 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div 
          onClick={() => handleTabNav('inicio')}
          className="flex items-center gap-2.5 cursor-pointer group"
          id="nav-logo"
        >
          <div className="p-1.5 rounded-lg bg-ow-orange text-white group-hover:scale-105 transition-all">
            <Shield className="w-5 h-5 fill-white/10" />
          </div>
          <span className="font-display text-lg font-black tracking-wider text-ow-dark dark:text-white group-hover:text-ow-orange transition-colors">
            OVERWATCH <span className="text-ow-orange">HUB</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item, index) => {
            const isRoleTab = !!item.role;
            const isTabActive = activeTab === item.value;
            const isRoleActive = isTabActive && activeRoleFilter === item.role;
            
            // Item is active if either standard tab is active, or specific role is active
            const isActive = isRoleTab ? isRoleActive : (isTabActive && activeRoleFilter === 'Todos');

            return (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                key={index}
                onClick={() => {
                  if (item.role) {
                    handleRoleNav(item.role as 'Tanque' | 'Daño' | 'Apoyo');
                  } else {
                    handleTabNav(item.value);
                    if (item.extraAction) item.extraAction();
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'bg-ow-orange text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-ow-dark dark:hover:text-white'
                }`}
                id={`nav-item-${index}`}
              >
                {item.label}
              </motion.button>
            );
          })}
        </nav>

        {/* Actions (Theme toggle + Mobile menu) */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg border border-gray-200 dark:border-zinc-800 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-all cursor-pointer"
            title={darkMode ? 'Modo Claro' : 'Modo Oscuro'}
            id="theme-toggle-btn"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-ow-orange animate-spin-slow" />
            ) : (
              <Moon className="w-5 h-5 text-ow-dark" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 lg:hidden rounded-lg border border-gray-200 dark:border-zinc-800 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-all"
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-4 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto">
          {navItems.map((item, index) => {
            const isRoleTab = !!item.role;
            const isTabActive = activeTab === item.value;
            const isRoleActive = isTabActive && activeRoleFilter === item.role;
            const isActive = isRoleTab ? isRoleActive : (isTabActive && activeRoleFilter === 'Todos');

            return (
              <button
                key={index}
                onClick={() => {
                  if (item.role) {
                    handleRoleNav(item.role as 'Tanque' | 'Daño' | 'Apoyo');
                  } else {
                    handleTabNav(item.value);
                    if (item.extraAction) item.extraAction();
                  }
                }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'bg-ow-orange text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-900'
                }`}
                id={`mobile-nav-item-${index}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
