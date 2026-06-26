import React from 'react';
import { Award, Shield, Flame, Heart, Info, ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { TIER_LIST_DATA, HEROES_DATA, Hero, TierListItem } from '../data/overwatchData';

interface TierListProps {
  onHeroClick: (hero: Hero) => void;
}

export default function TierList({ onHeroClick }: TierListProps) {
  const [selectedItem, setSelectedItem] = React.useState<TierListItem | null>(
    TIER_LIST_DATA[0] || null
  );

  // Group items by tier
  const tiers: ('S' | 'A' | 'B' | 'C' | 'D')[] = ['S', 'A', 'B', 'C'];

  const getTierHeroes = (tier: 'S' | 'A' | 'B' | 'C' | 'D') => {
    return TIER_LIST_DATA.filter(item => item.tier === tier);
  };

  const getTierColorClass = (tier: 'S' | 'A' | 'B' | 'C' | 'D') => {
    switch (tier) {
      case 'S': return 'bg-red-500 text-white shadow-red-500/10';
      case 'A': return 'bg-orange-500 text-white shadow-orange-500/10';
      case 'B': return 'bg-amber-500 text-white shadow-amber-500/10';
      case 'C': return 'bg-blue-500 text-white shadow-blue-500/10';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getRoleIcon = (role: 'Tanque' | 'Daño' | 'Apoyo') => {
    switch (role) {
      case 'Tanque': return <Shield className="w-3 h-3 text-blue-500" />;
      case 'Daño': return <Flame className="w-3 h-3 text-red-500" />;
      case 'Apoyo': return <Heart className="w-3 h-3 text-emerald-500" />;
    }
  };

  const handleTokenSelect = (item: TierListItem) => {
    setSelectedItem(item);
  };

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn" id="tier-list-view">
      
      {/* Title Header */}
      <div className="border-b border-gray-200 dark:border-zinc-800 pb-5">
        <h1 className="font-display text-2xl sm:text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Tier List de la Temporada Actual
        </h1>
        <p className="text-gray-500 dark:text-zinc-400 text-sm mt-1">
          Lista de niveles jerárquicos estructurada según la efectividad y rendimiento general de cada personaje en partidas de rango alto.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: The actual Tier rows (Lg span 8) */}
        <div className="lg:col-span-8 space-y-4" id="tier-rows-container">
          {tiers.map((tier) => {
            const items = getTierHeroes(tier);
            return (
              <div 
                key={tier}
                className="flex flex-col sm:flex-row rounded-xl overflow-hidden glow-card-orange bg-white dark:bg-zinc-900"
              >
                {/* Tier Label Box */}
                <div className={`w-full sm:w-24 shrink-0 flex items-center justify-center py-4 sm:py-0 font-display text-3xl font-black tracking-wider ${getTierColorClass(tier)}`}>
                  {tier}
                </div>

                {/* Hero Token Row */}
                <div className="p-4 sm:p-5 flex-1 flex flex-wrap gap-3.5 items-center bg-gray-50/25 dark:bg-zinc-950/25">
                  {items.length === 0 ? (
                    <span className="text-xs text-gray-400 dark:text-zinc-500 italic">No hay héroes en este nivel</span>
                  ) : (
                    items.map((item) => {
                      const heroFull = HEROES_DATA.find(h => h.id === item.heroId);
                      const isSelected = selectedItem?.heroId === item.heroId;
                      
                      return (
                        <motion.button
                          layout
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                          key={item.heroId}
                          onClick={() => handleTokenSelect(item)}
                          className={`group flex items-center gap-2.5 p-2 rounded-xl border transition-all text-left cursor-pointer ${
                            isSelected
                              ? 'bg-white dark:bg-zinc-800 border-ow-orange ring-1 ring-ow-orange shadow-sm'
                              : 'bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800/80 hover:border-gray-300 dark:hover:border-zinc-700 hover:shadow-xs'
                          }`}
                          id={`tier-token-${item.heroId}`}
                        >
                          {/* Mini Portrait */}
                          <div className="w-9 h-9 rounded-lg bg-gray-50 dark:bg-zinc-950 flex items-center justify-center text-xl shrink-0 border border-gray-100 dark:border-zinc-800">
                            {heroFull ? heroFull.image : '👤'}
                          </div>

                          <div className="text-xs min-w-0 pr-1">
                            <p className="font-extrabold text-gray-900 dark:text-white truncate">
                              {item.heroName}
                            </p>
                            <div className="flex items-center gap-1 mt-0.5 text-[10px] text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wider">
                              {getRoleIcon(item.role)}
                              <span>{item.role}</span>
                            </div>
                          </div>
                        </motion.button>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: Selected Tier explanation detail (Lg span 4) */}
        <div className="lg:col-span-4">
          {selectedItem ? (
            <div className="bg-white dark:bg-zinc-900 rounded-xl p-5 sm:p-6 sticky top-24 glow-card-orange">
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-3.5 mb-4">
                <span className="text-[10px] uppercase font-black text-gray-400 dark:text-zinc-500 tracking-widest flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-yellow-500" />
                  Posicionamiento de Meta
                </span>
                
                {/* Visual Tier Indicator Badge */}
                <span className={`px-2.5 py-0.5 rounded text-xs font-black uppercase border tracking-wider ${
                  selectedItem.tier === 'S' ? 'bg-red-50 text-red-600 border-red-100 dark:bg-red-950/20 dark:text-red-400' :
                  selectedItem.tier === 'A' ? 'bg-orange-50 text-orange-600 border-orange-100 dark:bg-orange-950/20 dark:text-orange-400' :
                  selectedItem.tier === 'B' ? 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400' :
                  'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/20 dark:text-blue-400'
                }`}>
                  Nivel {selectedItem.tier}
                </span>
              </div>

              {/* Character Header Info */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 flex items-center justify-center text-2xl shrink-0">
                  {(() => {
                    const heroObj = HEROES_DATA.find(h => h.id === selectedItem.heroId);
                    return heroObj ? heroObj.image : '👤';
                  })()}
                </div>
                <div>
                  <h3 className="font-display text-base font-black text-gray-900 dark:text-white uppercase tracking-tight">
                    {selectedItem.heroName}
                  </h3>
                  <p className="text-[10px] uppercase font-bold text-gray-400 dark:text-zinc-500 tracking-wider">
                    {selectedItem.role}
                  </p>
                </div>
              </div>

              {/* Justification Reasoning Text */}
              <div className="bg-gray-50 dark:bg-zinc-950 p-4 rounded-xl border border-gray-200/40 dark:border-zinc-800/60 text-xs text-gray-600 dark:text-zinc-300 leading-relaxed font-medium mb-5">
                <div className="flex items-center gap-1.5 font-bold text-ow-dark dark:text-white mb-2 uppercase text-[10px] tracking-wide">
                  <Info className="w-3.5 h-3.5 text-ow-orange" />
                  Razón del Nivel
                </div>
                {selectedItem.reason}
              </div>

              {/* Button Action to View Details */}
              <button
                onClick={() => {
                  const fullHero = HEROES_DATA.find(h => h.id === selectedItem.heroId);
                  if (fullHero) onHeroClick(fullHero);
                }}
                className="w-full flex items-center justify-center gap-1.5 bg-ow-dark hover:bg-ow-orange dark:bg-zinc-800 dark:hover:bg-ow-orange text-white text-xs font-bold uppercase py-2.5 rounded-lg shadow-sm hover:shadow transition-all cursor-pointer"
                id="tier-view-profile-btn"
              >
                <span>Ficha Técnica de Héroe</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

            </div>
          ) : (
            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 text-center text-xs text-gray-400 dark:text-zinc-500">
              Selecciona un héroe del Tier List para consultar su análisis competitivo.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
