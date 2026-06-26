import React from 'react';
import { Search, MapPin, Compass, Globe, SlidersHorizontal, Sparkles, X, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MAPS_DATA, MapData, HEROES_DATA, getHeroTheme } from '../data/overwatchData';

interface MapTheme {
  primary: string;
  primaryName: string;
  secondary: string;
  secondaryName: string;
}

const MAP_COLORS: Record<string, MapTheme> = {
  "dorado": { primary: "#D9A441", primaryName: "Dorado cálido", secondary: "#C96A2B", secondaryName: "Naranja terracota" },
  "havana": { primary: "#D8C3A5", primaryName: "Beige colonial", secondary: "#3B8EA5", secondaryName: "Turquesa caribeño" },
  "junkertown": { primary: "#8B4A2F", primaryName: "Óxido", secondary: "#C9A227", secondaryName: "Amarillo desierto" },
  "circuit-royal": { primary: "#243B6B", primaryName: "Azul real", secondary: "#D4AF37", secondaryName: "Dorado lujo" },
  "rialto": { primary: "#4A6FA5", primaryName: "Azul veneciano", secondary: "#E8DCC4", secondaryName: "Crema" },
  "route-66": { primary: "#C66A35", primaryName: "Naranja desierto", secondary: "#7A4E2D", secondaryName: "Marrón roca" },
  "shambali-monastery": { primary: "#D97706", primaryName: "Naranja espiritual", secondary: "#D6C4A1", secondaryName: "Beige piedra" },
  "watchpoint-gibraltar": { primary: "#2B5C8A", primaryName: "Azul tecnológico", secondary: "#6B7280", secondaryName: "Gris acero" },
  "blizzard-world": { primary: "#00AEEF", primaryName: "Azul Blizzard", secondary: "#F2C94C", secondaryName: "Dorado" },
  "eichenwalde": { primary: "#4F6D3A", primaryName: "Verde bosque", secondary: "#6B6B6B", secondaryName: "Gris castillo" },
  "hollywood": { primary: "#E6B325", primaryName: "Amarillo soleado", secondary: "#B22222", secondaryName: "Rojo cine" },
  "kings-row": { primary: "#223A5E", primaryName: "Azul nocturno", secondary: "#D97706", secondaryName: "Naranja faroles" },
  "midtown": { primary: "#5A5A5A", primaryName: "Gris urbano", secondary: "#F4C430", secondaryName: "Amarillo taxi" },
  "numbani": { primary: "#E5E7EB", primaryName: "Blanco futurista", secondary: "#50C878", secondaryName: "Verde tecnológico" },
  "paraiso": { primary: "#3FA34D", primaryName: "Verde tropical", secondary: "#FFD447", secondaryName: "Amarillo carnaval" },
  "antarctic-peninsula": { primary: "#EAF4F4", primaryName: "Blanco hielo", secondary: "#8EC5E8", secondaryName: "Azul hielo" },
  "busan": { primary: "#1E40AF", primaryName: "Azul neón", secondary: "#EC4899", secondaryName: "Rosa neón" },
  "ilios": { primary: "#F8F4E3", primaryName: "Blanco mediterráneo", secondary: "#0077B6", secondaryName: "Azul mar" },
  "lijiang-tower": { primary: "#B22222", primaryName: "Rojo oriental", secondary: "#D4AF37", secondaryName: "Dorado" },
  "nepal": { primary: "#C76B29", primaryName: "Naranja templo", secondary: "#7D7D7D", secondaryName: "Gris piedra" },
  "oasis": { primary: "#14B8A6", primaryName: "Turquesa futurista", secondary: "#D6C7A1", secondaryName: "Arena clara" },
  "samoa": { primary: "#0077B6", primaryName: "Azul océano", secondary: "#2E8B57", secondaryName: "Verde selva" },
  "colosseo": { primary: "#D8C3A5", primaryName: "Beige romano", secondary: "#8B7355", secondaryName: "Marrón piedra" },
  "esperanca": { primary: "#3B82F6", primaryName: "Azul portugués", secondary: "#F8FAFC", secondaryName: "Blanco azulejo" },
  "new-queen-street": { primary: "#C0392B", primaryName: "Rojo urbano", secondary: "#6B7280", secondaryName: "Gris moderno" },
  "runasapi": { primary: "#4C8C4A", primaryName: "Verde andino", secondary: "#8B5A2B", secondaryName: "Marrón tierra" },
  "suravasa": { primary: "#E67E22", primaryName: "Naranja India", secondary: "#D9C7A3", secondaryName: "Arena clara" },
  "new-junk-city": { primary: "#7C4A21", primaryName: "Marrón chatarra", secondary: "#B8860B", secondaryName: "Amarillo óxido" },
  "aatlis": { primary: "#D2B48C", primaryName: "Arena desértica", secondary: "#4682B4", secondaryName: "Azul oasis" },
  "hanaoka": { primary: "#F4A6B8", primaryName: "Rosa cerezo", secondary: "#8B5A2B", secondaryName: "Marrón madera" },
  "throne-of-anubis": { primary: "#C9A227", primaryName: "Dorado egipcio", secondary: "#D2B48C", secondaryName: "Arena desierto" }
};

const getMapTheme = (mapId: string): MapTheme => {
  return MAP_COLORS[mapId] || { primary: "#243B6B", primaryName: "Azul estándar", secondary: "#D4AF37", secondaryName: "Dorado estándar" };
};

export default function MapsView() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeType, setActiveType] = React.useState<'Todos' | 'Control' | 'Escolta' | 'Híbrido' | 'Avance' | 'Flashpoint' | 'Clash'>('Todos');
  const [selectedMap, setSelectedMap] = React.useState<MapData | null>(null);
  const selectedMapTheme = selectedMap ? getMapTheme(selectedMap.id) : null;

  // Filter maps
  const filteredMaps = MAPS_DATA.filter(map => {
    const matchesSearch = map.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          map.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          map.designType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          map.keyFeatures.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          map.recommendedHeroes.some(h => h.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = activeType === 'Todos' || map.type === activeType;
    return matchesSearch && matchesType;
  });

  const getMapTypeColorClass = (type: MapData['type']) => {
    switch (type) {
      case 'Híbrido': return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800';
      case 'Escolta': return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800';
      case 'Control': return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800';
      case 'Avance': return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800';
      case 'Flashpoint': return 'bg-pink-100 text-pink-800 border-pink-200 dark:bg-pink-950/50 dark:text-pink-300 dark:border-pink-800';
      case 'Clash': return 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800';
      default: return 'bg-zinc-100 text-zinc-800 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700';
    }
  };

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn" id="maps-view-container">
      
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-zinc-800 pb-5">
        <h1 className="font-display text-2xl sm:text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Catálogo de Mapas de Overwatch 2
        </h1>
        <p className="text-gray-500 dark:text-zinc-400 text-sm mt-1">
          Explora los mapas oficiales del circuito competitivo, sus ubicaciones geográficas, tipos de diseño y héroes recomendados.
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col xl:flex-row gap-4 justify-between items-stretch xl:items-center bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-4 rounded-xl shadow-xs">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar por nombre, país, diseño, héroe..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 dark:bg-zinc-950 text-sm text-gray-800 dark:text-zinc-200 border border-gray-200 dark:border-zinc-800 rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-ow-orange"
            id="maps-search-input"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
          <div className="text-[10px] uppercase font-black text-gray-400 dark:text-zinc-500 tracking-wider flex items-center gap-1 mr-2 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-ow-orange" />
            <span>Modo:</span>
          </div>
          {(['Todos', 'Híbrido', 'Escolta', 'Control', 'Avance', 'Flashpoint', 'Clash'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                activeType === type
                  ? 'bg-ow-orange text-white border-ow-orange shadow-sm'
                  : 'bg-gray-50 dark:bg-zinc-950 text-gray-600 dark:text-zinc-400 border-gray-200 dark:border-zinc-800/80 hover:bg-gray-100 dark:hover:bg-zinc-850'
              }`}
              id={`maps-filter-btn-${type}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredMaps.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-gray-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/40">
          <Globe className="w-8 h-8 text-gray-400 mx-auto mb-3" />
          <p className="text-sm font-semibold text-gray-500 dark:text-zinc-400">No se encontraron mapas con estos filtros.</p>
        </div>
      ) : (
        <motion.div 
          key={`${searchTerm}-${activeType}`}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.03
              }
            }
          }}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredMaps.map((map) => {
            const theme = getMapTheme(map.id);
            return (
              <motion.div 
                key={map.id}
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
                }}
                whileHover={{ y: -4, transition: { duration: 0.15 } }}
                onClick={() => setSelectedMap(map)}
                className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-ow-orange/50 transition-all flex flex-col justify-between cursor-pointer group"
                id={`map-card-${map.id}`}
              >
                <div>
                  {/* Visual Top Bar Banner */}
                  <div 
                    className="h-24 flex items-center justify-between p-5 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${theme.primary}ee, ${theme.secondary}dd)`
                    }}
                  >
                    {/* Abstract grid */}
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
                    <div className="absolute inset-0 bg-black/5 mix-blend-multiply pointer-events-none" />
                    
                    {/* Flag Icon */}
                    <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-3xl shadow-sm border border-white/10 z-10 group-hover:scale-105 transition-transform">
                      {map.image}
                    </div>

                    <span className={`px-2.5 py-1 rounded-md text-[10px] uppercase font-bold border tracking-wider z-10 ${getMapTypeColorClass(map.type)}`}>
                      {map.type}
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div>
                      <h3 className="font-display text-lg font-black text-gray-900 dark:text-white uppercase tracking-tight group-hover:text-ow-orange transition-colors">
                        {map.name}
                      </h3>
                      
                      <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-500 dark:text-zinc-400 font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-ow-orange shrink-0" />
                        <span>{map.location}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 dark:text-zinc-300 font-medium leading-relaxed line-clamp-2">
                      {map.description}
                    </p>

                    {/* Paleta Cromática del Mapa */}
                    <div className="flex items-center gap-2 bg-gray-50/50 dark:bg-zinc-950/20 p-2.5 rounded-lg border border-gray-150/60 dark:border-zinc-800/40 text-[11px]">
                      <div className="text-[10px] font-black uppercase text-gray-400 dark:text-zinc-500 tracking-wider">
                        Paleta:
                      </div>
                      <div className="flex items-center gap-3 flex-1 overflow-hidden">
                        {/* Color Principal */}
                        <div className="flex items-center gap-1 min-w-0 flex-1">
                          <span 
                            className="w-2.5 h-2.5 rounded-full border border-black/10 dark:border-white/10 shrink-0 shadow-xs" 
                            style={{ backgroundColor: theme.primary }} 
                          />
                          <span className="font-bold text-gray-700 dark:text-zinc-300 text-[10px] truncate">
                            {theme.primaryName}
                          </span>
                        </div>
                        {/* Color Secundario */}
                        <div className="flex items-center gap-1 min-w-0 flex-1">
                          <span 
                            className="w-2.5 h-2.5 rounded-full border border-black/10 dark:border-white/10 shrink-0 shadow-xs" 
                            style={{ backgroundColor: theme.secondary }} 
                          />
                          <span className="font-bold text-gray-600 dark:text-zinc-400 text-[10px] truncate">
                            {theme.secondaryName}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Technical details / statistics (Unified layout) */}
                    <div className="pt-4 border-t border-gray-100 dark:border-zinc-800/60 space-y-3">
                      {/* Design type */}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wider text-[10px]">
                          Tipo de diseño:
                        </span>
                      <span className="font-semibold text-gray-800 dark:text-zinc-200 bg-gray-100 dark:bg-zinc-800/80 px-2 py-0.5 rounded text-[11px]">
                        {map.designType}
                      </span>
                    </div>

                    {/* Key features */}
                    <div className="space-y-1 text-xs">
                      <span className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wider text-[10px] block">
                        Características principales:
                      </span>
                      <p className="text-gray-700 dark:text-zinc-300 text-[11px] font-medium leading-relaxed italic bg-orange-50/20 dark:bg-ow-orange/5 border-l-2 border-ow-orange pl-2 py-1 rounded-r truncate">
                        "{map.keyFeatures}"
                      </p>
                    </div>

                    {/* Recommended heroes */}
                    <div className="space-y-1.5 pt-1 text-xs">
                      <span className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wider text-[10px] flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                        Héroes recomendados:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {map.recommendedHeroes.map((heroName) => (
                          <span 
                            key={heroName}
                            className="text-[10px] font-extrabold bg-zinc-100 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 px-2 py-0.5 rounded border border-zinc-200/20 dark:border-zinc-700/30"
                          >
                            {heroName}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 py-3.5 bg-gray-50/50 dark:bg-zinc-950/30 border-t border-gray-100 dark:border-zinc-800/60 flex items-center justify-between text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider group-hover:bg-ow-orange/5 dark:group-hover:bg-ow-orange/5 transition-colors">
                <span className="flex items-center gap-1 group-hover:text-ow-orange transition-colors">
                  <Compass className="w-3.5 h-3.5 text-ow-orange" />
                  Ver Análisis Táctico
                </span>
                <span className="text-ow-orange font-black">{map.type}</span>
              </div>
            </motion.div>
          );
        })}
        </motion.div>
      )}

      {/* Modal de Detalle de Mapa */}
      <AnimatePresence>
        {selectedMap && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMap(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative z-10 max-h-[85vh] flex flex-col"
              id="map-detail-modal"
            >
              {/* Top Banner */}
              <div 
                className="relative h-32 sm:h-36 flex items-center justify-between p-6 sm:p-8 overflow-hidden shrink-0 border-b border-gray-150 dark:border-zinc-800"
                style={{
                  background: `linear-gradient(135deg, ${selectedMapTheme?.primary || '#243B6B'}ee, ${selectedMapTheme?.secondary || '#D4AF37'}dd)`
                }}
              >
                {/* Abstract grid */}
                <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
                <div className="absolute inset-0 bg-black/15 mix-blend-multiply pointer-events-none" />
                
                <div className="flex items-center gap-4 z-10">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-4xl shadow-md border border-white/20">
                    {selectedMap.image}
                  </div>
                  <div>
                    <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] uppercase font-black border tracking-wider mb-2 ${getMapTypeColorClass(selectedMap.type)}`}>
                      {selectedMap.type}
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-black text-white uppercase tracking-tight leading-none">
                      {selectedMap.name}
                    </h2>
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-300 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-ow-orange" />
                      <span>{selectedMap.location}</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedMap(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-black/20 hover:bg-black/40 text-white/80 hover:text-white transition-all cursor-pointer border border-white/10 z-20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50 dark:bg-zinc-950/40">
                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-[10px] uppercase font-black text-gray-400 dark:text-zinc-500 tracking-wider">
                    Historia y Lore
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-zinc-300 font-medium leading-relaxed bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 p-4 rounded-xl shadow-xs">
                    {selectedMap.description}
                  </p>
                </div>

                {/* Tactical Specifications */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Design Card */}
                  <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 p-4 rounded-xl shadow-xs space-y-2">
                    <span className="text-[10px] uppercase font-black text-gray-400 dark:text-zinc-500 tracking-wider block">
                      Estructura del Mapa
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-gray-800 dark:text-zinc-100 text-sm">
                        {selectedMap.designType}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed font-medium">
                      {selectedMap.designType === 'Vertical' && 'Este diseño cuenta con múltiples niveles y plataformas elevadas. El control de las alturas por francotiradores o héroes con movilidad vertical es vital para ganar.'}
                      {selectedMap.designType === 'Cerrado' && 'Pasillos angostos, techos bajos y cuellos de botella estrechos. Ideal para héroes de corto alcance y daño masivo por ráfagas.'}
                      {selectedMap.designType === 'Abierto' && 'Líneas de visión amplias y largas distancias. Los francotiradores y personajes con escudo de largo alcance se benefician enormemente.'}
                      {selectedMap.designType === 'Mixto' && 'Combina calles estrechas con plazas abiertas y desniveles. Requiere adaptabilidad y posibles cambios de héroes durante la partida.'}
                      {selectedMap.designType === 'Simétrico' && 'Ambas mitades son idénticas. Premia la rapidez en capturar las zonas clave del centro y el juego coordinado.'}
                      {selectedMap.designType === 'Largo alcance' && 'Grandes distancias que favorecen las composiciones de fuego cruzado, defensas estáticas o francotiradores de élite.'}
                      {selectedMap.designType === 'Ambiental' && 'Tiene precipicios y peligros mortales donde puedes empujar o tirar a los oponentes. ¡Mantente atento a tus pies!'}
                      {selectedMap.designType === 'Variable' && 'Cada sub-área cambia drásticamente. Prepárate para alternar tácticas según progresen los objetivos.'}
                      {selectedMap.designType === 'Muy grande' && 'Mapa colosal que requiere alta movilidad colectiva para rotar eficazmente entre los puntos de captura distantes.'}
                    </p>
                  </div>

                  {/* Highlights Card */}
                  <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 p-4 rounded-xl shadow-xs space-y-2">
                    <span className="text-[10px] uppercase font-black text-gray-400 dark:text-zinc-500 tracking-wider block">
                      Foco Estratégico
                    </span>
                    <div className="font-bold text-gray-800 dark:text-zinc-200 text-xs italic bg-orange-50/40 dark:bg-ow-orange/5 border-l-2 border-ow-orange pl-3 py-1.5 rounded-r">
                      "{selectedMap.keyFeatures}"
                    </div>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed font-medium">
                      Adapta la formación de tu escuadra enfocándote en esta característica. No caigas en trampas tácticas repitiendo estrategias tradicionales si el mapa demanda flanqueos constantes.
                    </p>
                  </div>
                </div>

                {/* Identidad Cromática del Mapa */}
                {selectedMapTheme && (
                  <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 p-5 rounded-xl shadow-xs space-y-4">
                    <div className="flex items-center gap-1.5 border-b border-gray-100 dark:border-zinc-800/60 pb-2">
                      <Sparkles className="w-4 h-4 text-ow-orange" />
                      <h4 className="text-xs uppercase font-black text-gray-800 dark:text-zinc-200 tracking-wider">
                        Identidad Cromática y Atmósfera
                      </h4>
                    </div>

                    <p className="text-xs text-gray-500 dark:text-zinc-400 font-medium leading-relaxed">
                      La dirección de arte de este escenario utiliza una paleta de colores exclusiva para acentuar el trasfondo regional, el ciclo de iluminación del mapa y la atmósfera de combate:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Color Principal */}
                      <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 dark:border-zinc-800/60 bg-gray-50/50 dark:bg-zinc-950/20">
                        <div 
                          className="w-10 h-10 rounded-lg shadow-sm border border-black/10 dark:border-white/10 shrink-0" 
                          style={{ backgroundColor: selectedMapTheme.primary }} 
                        />
                        <div className="min-w-0">
                          <span className="text-[9px] font-black uppercase text-gray-400 dark:text-zinc-500 tracking-wider block">
                            Color Principal
                          </span>
                          <h5 className="font-bold text-xs text-gray-800 dark:text-zinc-100 truncate">
                            {selectedMapTheme.primaryName}
                          </h5>
                          <code className="text-[10px] font-mono text-ow-orange font-bold">
                            {selectedMapTheme.primary}
                          </code>
                        </div>
                      </div>

                      {/* Color Secundario */}
                      <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 dark:border-zinc-800/60 bg-gray-50/50 dark:bg-zinc-950/20">
                        <div 
                          className="w-10 h-10 rounded-lg shadow-sm border border-black/10 dark:border-white/10 shrink-0" 
                          style={{ backgroundColor: selectedMapTheme.secondary }} 
                        />
                        <div className="min-w-0">
                          <span className="text-[9px] font-black uppercase text-gray-400 dark:text-zinc-500 tracking-wider block">
                            Color Secundario
                          </span>
                          <h5 className="font-bold text-xs text-gray-800 dark:text-zinc-100 truncate">
                            {selectedMapTheme.secondaryName}
                          </h5>
                          <code className="text-[10px] font-mono text-ow-orange font-bold">
                            {selectedMapTheme.secondary}
                          </code>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tactical Tips Guide */}
                <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 p-5 rounded-xl shadow-xs space-y-3">
                  <div className="flex items-center gap-1.5 border-b border-gray-100 dark:border-zinc-800/60 pb-2 mb-1">
                    <Lightbulb className="w-4 h-4 text-ow-orange shrink-0" />
                    <h4 className="text-xs uppercase font-black text-gray-800 dark:text-zinc-200 tracking-wider">
                      Consejos Competitivos
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
                    <div className="space-y-1 bg-gray-50/40 dark:bg-zinc-950/20 p-3 rounded-lg border border-gray-100/50 dark:border-zinc-850">
                      <span className="font-black text-ow-orange block uppercase tracking-wide text-[10px]">Al Atacar</span>
                      <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">
                        {selectedMap.type === 'Escolta' && 'Aprovecha la carga útil como cobertura móvil para curarte pasivamente. Envía flanqueadores para forzar a los francotiradores defensores a reposicionarse.'}
                        {selectedMap.type === 'Control' && 'No entres de forma individual (trickling). Agrupa a los 5 integrantes, coordinen habilidades y ataquen el punto de manera decisiva.'}
                        {selectedMap.type === 'Híbrido' && 'La primera fase de captura es el cuello de botella más difícil. Prioriza buscar una eliminación rápida para desmoronar la defensa inicial.'}
                        {selectedMap.type === 'Avance' && 'Ganar peleas grupales cerca del robot es crucial. Intenta alejar la pelea del robot hacia adelante si tienes superioridad.'}
                        {selectedMap.type === 'Flashpoint' && 'Prepárate para rotar velozmente. Si la pelea por el punto actual está perdida, empieza a moverte temprano hacia el siguiente punto.'}
                        {selectedMap.type === 'Clash' && 'Mantén el empuje constante. El retroceso defensivo es muy rápido, así que no dejes de presionar en las transiciones.'}
                      </p>
                    </div>
                    <div className="space-y-1 bg-gray-50/40 dark:bg-zinc-950/20 p-3 rounded-lg border border-gray-100/50 dark:border-zinc-850">
                      <span className="font-black text-blue-500 block uppercase tracking-wide text-[10px]">Al Defender</span>
                      <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">
                        {selectedMap.type === 'Escolta' && 'No te pares justo delante de la carga desde el inicio. Posiciónate en las alturas y aprovecha los ángulos cerrados para emboscar.'}
                        {selectedMap.type === 'Control' && 'Una vez que controlen el punto, establezcan una defensa adelantada para demorar la entrada del rival, pero sin regalar muertes tontas.'}
                        {selectedMap.type === 'Híbrido' && 'Utiliza héroes con fuerte control de masas para denegar la captura del punto. Si se pierde, retrocedan coordinados para evitar morir a destiempo.'}
                        {selectedMap.type === 'Avance' && 'Frenar el avance de la barricada enemiga requiere disputar el robot constantemente. No cedas el control de forma gratuita.'}
                        {selectedMap.type === 'Flashpoint' && 'No te disperses persiguiendo rivales solitarios en el inmenso mapa. Mantén la cohesión alrededor de las entradas principales del objetivo.'}
                        {selectedMap.type === 'Clash' && 'Protege los flancos en los pasillos de conexión rápida. La retaguardia es vulnerable debido a los accesos directos.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recommended Heroes Details with Custom Themes! */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-black text-gray-400 dark:text-zinc-500 tracking-wider block">
                    Composición de Héroes Recomendada
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedMap.recommendedHeroes.map((heroName) => {
                      // Look up hero object for representative colors and details
                      const heroObj = HEROES_DATA.find(h => h.name.toLowerCase() === heroName.toLowerCase());
                      const role = heroObj ? heroObj.role : 'Daño';
                      const image = heroObj ? heroObj.image : '⚔️';
                      const hTheme = getHeroTheme({ id: heroObj?.id || heroName.toLowerCase(), role });

                      return (
                        <div 
                          key={heroName}
                          className="flex items-center gap-3 bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 p-3 rounded-xl shadow-xs"
                        >
                          <div className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-xl shrink-0">
                            {image}
                          </div>
                          <div className="min-w-0">
                            <span 
                              className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded leading-none inline-block mb-1"
                              style={{ backgroundColor: `${hTheme.hex}15`, color: hTheme.hex }}
                            >
                              {role}
                            </span>
                            <h5 className="font-display font-black text-xs text-gray-900 dark:text-white uppercase truncate">
                              {heroName}
                            </h5>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 py-4 bg-gray-50 dark:bg-zinc-950/60 border-t border-gray-200 dark:border-zinc-800 flex items-center justify-between text-xs shrink-0">
                <span className="text-gray-500 dark:text-zinc-400 font-semibold flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-ow-orange" />
                  Listo para plan de juego competitivo
                </span>
                <span className="text-ow-orange font-black uppercase tracking-wider text-[11px] bg-ow-orange/10 px-2.5 py-1 rounded-md">
                  {selectedMap.type}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
