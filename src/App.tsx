import React from 'react';
import { 
  Search, Filter, SlidersHorizontal, Sparkles, TrendingUp, 
  ArrowRight, Award, Compass, BookOpen, RotateCcw, AlertCircle, Shield, ShieldAlert 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Data and components
import { HEROES_DATA, Hero } from './data/overwatchData';
import Header from './components/Header';
import HeroCard from './components/HeroCard';
import HeroDetails from './components/HeroDetails';
import GlobalStats from './components/GlobalStats';
import TierList from './components/TierList';
import MapsView from './components/MapsView';
import NewsView from './components/NewsView';
import AiChat from './components/AiChat';
import AnimatedBackground from './components/AnimatedBackground';

export default function App() {
  const [activeTab, setActiveTab] = React.useState<string>('inicio');
  const [darkMode, setDarkMode] = React.useState<boolean>(false);

  // Filter states
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [activeRoleFilter, setActiveRoleFilter] = React.useState<string>('Todos');
  const [difficultyFilter, setDifficultyFilter] = React.useState<string>('Todos');
  const [sortBy, setSortBy] = React.useState<string>('name'); // name, winRate, pickRate, difficulty

  // Active hero detailed sheet
  const [selectedHero, setSelectedHero] = React.useState<Hero | null>(null);

  // Sync Dark Mode with <html> class
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveRoleFilter('Todos');
    setDifficultyFilter('Todos');
    setSortBy('name');
  };

  // Filter & Sort Logic for Heroes Tab
  const filteredAndSortedHeroes = React.useMemo(() => {
    let list = [...HEROES_DATA];

    // Filter by name
    if (searchQuery.trim() !== '') {
      list = list.filter(h => h.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    // Filter by role
    if (activeRoleFilter !== 'Todos') {
      list = list.filter(h => h.role === activeRoleFilter);
    }

    // Filter by difficulty
    if (difficultyFilter !== 'Todos') {
      list = list.filter(h => h.difficulty.toString() === difficultyFilter);
    }

    // Sort
    list.sort((a, b) => {
      switch (sortBy) {
        case 'winRate':
          return b.winRate - a.winRate; // highest first
        case 'pickRate':
          return b.pickRate - a.pickRate; // highest first
        case 'difficulty':
          return a.difficulty - b.difficulty; // easiest first
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return list;
  }, [searchQuery, activeRoleFilter, difficultyFilter, sortBy]);

  // S-Tier heroes for featured sections
  const featuredHeroes = React.useMemo(() => {
    return HEROES_DATA.filter(h => h.id === 'kiriko' || h.id === 'tracer' || h.id === 'dva' || h.id === 'reinhardt');
  }, []);

  // Helper to render the active tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'heroes':
        return (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn" id="heroes-database-tab">
            
            {/* Database Title */}
            <div className="border-b border-gray-200 dark:border-zinc-800 pb-5 mb-6">
              <h1 className="font-display text-2xl sm:text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
                Base de Datos de Héroes
              </h1>
              <p className="text-gray-500 dark:text-zinc-400 text-sm mt-1">
                Consulta los perfiles, habilidades de combate, estadísticas de victoria y counters para todos los personajes de Overwatch 2.
              </p>
            </div>

            {/* Advanced Filters Toolbar (Sejda style: robust, structured, clean borders) */}
            <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-gray-200 dark:border-zinc-800/60 p-5 rounded-xl shadow-xs mb-8">
              <div className="flex items-center gap-2 mb-4 border-b border-gray-100 dark:border-zinc-800/80 pb-2">
                <SlidersHorizontal className="w-4 h-4 text-ow-orange" />
                <h2 className="text-xs font-black uppercase tracking-wider text-gray-800 dark:text-zinc-200">
                  Filtros de Búsqueda Avanzados
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                
                {/* 1. Name Input */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide">
                    Nombre del héroe
                  </label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-zinc-500" />
                    <input
                      type="text"
                      placeholder="Ej. Reinhardt, Tracer..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg pl-8.5 pr-3 py-2 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-ow-orange"
                      id="heroes-search-input"
                    />
                  </div>
                </div>

                {/* 2. Role Selector */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide">
                    Rol Principal
                  </label>
                  <select
                    value={activeRoleFilter}
                    onChange={(e) => setActiveRoleFilter(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-gray-800 dark:text-zinc-200 font-semibold focus:outline-none focus:ring-2 focus:ring-ow-orange"
                    id="heroes-role-select"
                  >
                    <option value="Todos">Todos los Roles</option>
                    <option value="Tanque">Tanques 🛡️</option>
                    <option value="Daño">Daño ⚔️</option>
                    <option value="Apoyo">Apoyo 🧪</option>
                  </select>
                </div>

                {/* 3. Difficulty Selector */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide">
                    Dificultad de Uso
                  </label>
                  <select
                    value={difficultyFilter}
                    onChange={(e) => setDifficultyFilter(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-gray-800 dark:text-zinc-200 font-semibold focus:outline-none focus:ring-2 focus:ring-ow-orange"
                    id="heroes-difficulty-select"
                  >
                    <option value="Todos">Todas las dificultades</option>
                    <option value="1">⭐ Fácil</option>
                    <option value="2">⭐⭐ Media</option>
                    <option value="3">⭐⭐⭐ Experto</option>
                  </select>
                </div>

                {/* 4. Sorting Selector */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide">
                    Ordenar Resultados
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-gray-800 dark:text-zinc-200 font-semibold focus:outline-none focus:ring-2 focus:ring-ow-orange"
                    id="heroes-sort-select"
                  >
                    <option value="name">Alfabético (A-Z)</option>
                    <option value="winRate">Tasa de Victoria (Alta)</option>
                    <option value="pickRate">Tasa de Selección (Alta)</option>
                    <option value="difficulty">Facilidad de Uso (Baja)</option>
                  </select>
                </div>

              </div>

              {/* Clear and counter area */}
              <div className="mt-4 pt-3 border-t border-gray-100 dark:border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <p className="text-gray-500 dark:text-zinc-400 font-medium">
                  Mostrando <strong className="text-ow-orange">{filteredAndSortedHeroes.length}</strong> de <strong className="text-gray-950 dark:text-white">{HEROES_DATA.length}</strong> héroes registrados.
                </p>

                {(searchQuery !== '' || activeRoleFilter !== 'Todos' || difficultyFilter !== 'Todos' || sortBy !== 'name') && (
                  <button
                    onClick={handleResetFilters}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-gray-100 hover:bg-ow-orange hover:text-white dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 transition-all font-bold cursor-pointer uppercase text-[10px] tracking-wide"
                    id="heroes-reset-filters-btn"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Limpiar Filtros</span>
                  </button>
                )}
              </div>
            </div>

            {/* Heroes Grid (Responsive: Desktop 4, Tablet 2, Mobile 1, exactly as requested) */}
            {filteredAndSortedHeroes.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-gray-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900/40">
                <ShieldAlert className="w-10 h-10 text-gray-400 dark:text-zinc-500 mx-auto mb-3" />
                <h3 className="font-display text-sm font-bold text-gray-900 dark:text-white uppercase">No se encontraron héroes</h3>
                <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto leading-relaxed">
                  Prueba a escribir otro término o a restablecer los filtros avanzados seleccionados.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-4 bg-ow-orange text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide shadow-sm"
                >
                  Restaurar Todo
                </button>
              </div>
            ) : (
              <motion.div 
                key={`${searchQuery}-${activeRoleFilter}-${difficultyFilter}-${sortBy}`}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.04
                    }
                  }
                }}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" 
                id="heroes-grid-wrapper"
              >
                {filteredAndSortedHeroes.map((hero) => (
                  <HeroCard
                    key={hero.id}
                    hero={hero}
                    onClick={() => setSelectedHero(hero)}
                  />
                ))}
              </motion.div>
            )}

          </div>
        );
      case 'estadisticas':
        return <GlobalStats />;
      case 'mapas':
        return <MapsView />;
      case 'noticias':
        return <NewsView />;
      case 'tierlist':
        return <TierList onHeroClick={(hero) => setSelectedHero(hero)} />;
      case 'inicio':
      default:
        // Portal de Inicio (Landing Page)
        return (
          <div className="space-y-12 animate-fadeIn" id="home-landing-tab">
            
            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#20232a] to-[#2d333b] text-white py-16 sm:py-24 border-b border-zinc-800">
              {/* Floating Shield SVG on right/top for background interest (from Design HTML) */}
              <div className="absolute right-[-50px] top-[-20px] opacity-10 pointer-events-none select-none">
                <svg width="400" height="400" viewBox="0 0 24 24" fill="white">
                  <path d="M12 0l8.485 2.515v9.117c0 5.345-3.55 10.051-8.485 12.368-4.935-2.317-8.485-7.023-8.485-12.368v-9.117l8.485-2.515zm0 2.146l-6.485 1.921v7.196c0 4.225 2.76 7.954 6.485 10.015 3.725-2.061 6.485-5.79 6.485-10.015v-7.196l-6.485-1.921z"/>
                </svg>
              </div>

              {/* Abstract decorative graphic grid */}
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              
              <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
                
                {/* Announcement pill (styled according to Design HTML) */}
                <div className="inline-block bg-ow-orange text-white text-[10px] font-bold px-3 py-1.5 rounded-full mb-6 uppercase tracking-widest shadow-sm shadow-orange-500/10">
                  <span>Temporada 10: Actualizado</span>
                </div>

                {/* Big Title */}
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter max-w-4xl leading-tight">
                  Base de Datos Completa de <span className="text-ow-orange">Overwatch</span>
                </h1>

                {/* Subtitle */}
                <p className="mt-4 text-gray-300 text-sm sm:text-base lg:text-lg font-medium max-w-2xl leading-relaxed">
                  Explora cada héroe, sus habilidades detalladas, estadísticas en tiempo real y guías de posicionamiento estratégico.
                </p>

                {/* CTA Action Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                  <button
                    onClick={() => {
                      setActiveTab('heroes');
                      setActiveRoleFilter('Todos');
                    }}
                    className="w-full sm:w-auto bg-ow-orange hover:brightness-110 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-orange-500/20 text-sm cursor-pointer"
                    id="hero-cta-explore"
                  >
                    <Search className="w-4 h-4" />
                    <span>Explorar Héroes</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('estadisticas')}
                    className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 px-6 py-3 rounded-xl font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                    id="hero-cta-stats"
                  >
                    <span>Ver Estadísticas Globales</span>
                  </button>
                </div>

              </div>
            </section>

            {/* PROMOTED SECTIONS (Bento Style Widgets) */}
            <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-16">
              
              {/* Featured Heroes Slider Preview */}
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between border-b border-gray-200 dark:border-zinc-800 pb-4 gap-2">
                  <div>
                    <h2 className="font-display text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-ow-orange" />
                      Personajes Destacados en el Meta
                    </h2>
                    <p className="text-gray-500 dark:text-zinc-400 text-xs mt-0.5">
                      Fichas técnicas y de contrarresto de los héroes más influyentes de la temporada competitiva.
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      setActiveTab('heroes');
                      handleResetFilters();
                    }}
                    className="text-xs font-bold text-ow-orange hover:text-ow-dark dark:hover:text-white flex items-center gap-1 cursor-pointer transition-colors shrink-0"
                  >
                    <span>Ver todos los héroes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {featuredHeroes.map((hero) => (
                    <HeroCard
                      key={hero.id}
                      hero={hero}
                      onClick={() => setSelectedHero(hero)}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Split: Maps, News, Tier list promo (Bento) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Promo Widget 1: Tier List (Lg Span 5) */}
                <div className="lg:col-span-5 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-gray-200 dark:border-zinc-800/60 p-5 rounded-xl shadow-xs flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-3">
                      <Award className="w-5 h-5 text-yellow-500" />
                      <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gray-900 dark:text-white">
                        Análisis de Niveles (Tier List)
                      </h3>
                    </div>

                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed font-medium">
                      Consulta la jerarquía oficial de efectividad de los héroes de Overwatch 2. Conoce qué personajes destacan en la cima (S-Tier) y descubre cuáles son situacionales.
                    </p>

                    {/* Miniature preview row */}
                    <div className="flex items-center gap-2 pt-2">
                      <div className="w-8 h-8 rounded-lg bg-red-500 text-white font-display text-sm font-black flex items-center justify-center shrink-0">S</div>
                      <div className="flex -space-x-2.5 overflow-hidden">
                        <span className="w-8 h-8 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-lg border-2 border-white dark:border-zinc-900">🦊</span>
                        <span className="w-8 h-8 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-lg border-2 border-white dark:border-zinc-900">⚡</span>
                        <span className="w-8 h-8 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-lg border-2 border-white dark:border-zinc-900">🐰</span>
                      </div>
                      <span className="text-[10px] text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wider ml-1">Meta actual</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('tierlist')}
                    className="mt-6 w-full text-center bg-gray-50 hover:bg-ow-orange dark:bg-zinc-950/60 dark:hover:bg-ow-orange hover:text-white text-gray-700 dark:text-zinc-300 py-2.5 rounded-lg border border-gray-100 dark:border-zinc-800/80 hover:border-ow-orange font-bold text-xs uppercase tracking-wide transition-all cursor-pointer"
                  >
                    Ver Tier List Completa
                  </button>
                </div>

                {/* Promo Widget 2: Map Spotlight (Lg Span 7) */}
                <div className="lg:col-span-7 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-gray-200 dark:border-zinc-800/60 p-5 rounded-xl shadow-xs flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-3">
                      <Compass className="w-5 h-5 text-ow-orange" />
                      <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gray-900 dark:text-white">
                        Explorador de Mapas
                      </h3>
                    </div>

                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed font-medium">
                      Conoce cada campo de batalla de Overwatch 2. Filtra por modos de juego clásicos como Control, Escolta e Híbridos para analizar cuáles son los mejores mapas recomendados para tu alineación.
                    </p>

                    <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                      <div className="bg-gray-50 dark:bg-zinc-950 p-2.5 rounded-lg border border-gray-100 dark:border-zinc-800/60 flex items-center gap-2.5">
                        <span className="text-2xl shrink-0">🇬🇧</span>
                        <div>
                          <p className="font-extrabold text-gray-900 dark:text-white">King's Row</p>
                          <span className="text-[9px] uppercase font-bold text-purple-600 dark:text-purple-400">Híbrido</span>
                        </div>
                      </div>

                      <div className="bg-gray-50 dark:bg-zinc-950 p-2.5 rounded-lg border border-gray-100 dark:border-zinc-800/60 flex items-center gap-2.5">
                        <span className="text-2xl shrink-0">🇲🇽</span>
                        <div>
                          <p className="font-extrabold text-gray-900 dark:text-white">Dorado</p>
                          <span className="text-[9px] uppercase font-bold text-blue-600 dark:text-blue-400">Escolta</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('mapas')}
                    className="mt-6 w-full text-center bg-gray-50 hover:bg-ow-orange dark:bg-zinc-950/60 dark:hover:bg-ow-orange hover:text-white text-gray-700 dark:text-zinc-300 py-2.5 rounded-lg border border-gray-100 dark:border-zinc-800/80 hover:border-ow-orange font-bold text-xs uppercase tracking-wide transition-all cursor-pointer"
                  >
                    Ver Catálogo de Mapas
                  </button>
                </div>

              </div>

            </section>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-gray-800 dark:text-zinc-100 font-sans transition-colors duration-200 flex flex-col justify-between relative overflow-x-hidden">
      
      {/* Animated Interactive High-Fidelity Background */}
      <AnimatedBackground darkMode={darkMode} />
      
      {/* Sticky Main Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeRoleFilter={activeRoleFilter}
        setActiveRoleFilter={setActiveRoleFilter}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Primary Content Viewport */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Area (Simple and structured) */}
      <footer className="border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-6 mt-12 transition-colors duration-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-gray-400 dark:text-zinc-500 font-medium">
            © 2026 <strong className="text-ow-orange font-bold">Overwatch Hub</strong>. Desarrollado con tecnología de vanguardia y diseño Sejda.
          </p>
          <div className="flex items-center gap-4 text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wider">
            <button onClick={() => setActiveTab('inicio')} className="hover:text-ow-orange transition-colors">Inicio</button>
            <span>•</span>
            <button onClick={() => setActiveTab('heroes')} className="hover:text-ow-orange transition-colors">Base de Datos</button>
            <span>•</span>
            <button onClick={() => setActiveTab('estadisticas')} className="hover:text-ow-orange transition-colors">Estadísticas</button>
            <span>•</span>
            <button onClick={() => setActiveTab('tierlist')} className="hover:text-ow-orange transition-colors">Tier List</button>
          </div>
        </div>
      </footer>

      {/* Full Sheet Hero Detailed Profile Modal */}
      <AnimatePresence>
        {selectedHero && (
          <HeroDetails
            hero={selectedHero}
            onClose={() => setSelectedHero(null)}
          />
        )}
      </AnimatePresence>

      {/* AI Assistant Floating Chatbot */}
      <AiChat />

    </div>
  );
}
