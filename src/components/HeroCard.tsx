import React from 'react';
import { Shield, Flame, Heart, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Hero, getHeroTheme } from '../data/overwatchData';

interface HeroCardProps {
  key?: React.Key;
  hero: Hero;
  onClick: () => void;
}

export default function HeroCard({ hero, onClick }: HeroCardProps) {
  const theme = getHeroTheme(hero);

  // Helper to render role icons
  const getRoleIcon = (role: 'Tanque' | 'Daño' | 'Apoyo') => {
    switch (role) {
      case 'Tanque':
        return <Shield className="w-3 h-3" />;
      case 'Daño':
        return <Flame className="w-3 h-3" />;
      case 'Apoyo':
        return <Heart className="w-3 h-3" />;
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <motion.div
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ 
        y: -5, 
        boxShadow: `0 12px 24px -10px ${theme.hex}60, 0 4px 12px -5px ${theme.hex}30`,
        borderColor: theme.hex,
        transition: { duration: 0.15 } 
      }}
      onClick={onClick}
      className="group bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full border border-gray-150 dark:border-zinc-850/60 transition-all shadow-sm"
      id={`hero-card-${hero.id}`}
    >
      {/* Hero Header Area with Gradient (matching Sleek design style with custom hero color) */}
      <div className={`h-36 bg-gradient-to-br ${theme.gradient} p-4 flex items-end relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors" />
        
        {/* Abstract background grid */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:12px_12px]" />

        {/* Role Badge */}
        <span className="absolute top-3 right-3 bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded text-[10px] font-black tracking-wider uppercase inline-flex items-center gap-1.5 border border-white/10">
          {getRoleIcon(hero.role)}
          <span>{hero.role}</span>
        </span>

        {/* Floating Portrait & Name */}
        <div className="flex items-center gap-3 z-10">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:bg-white/30 transition-all shadow-md text-2xl">
            {hero.image}
          </div>
          <div>
            <h3 className="font-display text-base font-black text-white tracking-wide uppercase drop-shadow-sm group-hover:text-yellow-200 transition-colors">
              {hero.name}
            </h3>
            <p className="text-[9px] font-bold text-white/85 uppercase tracking-widest leading-none">Overwatch 2</p>
          </div>
        </div>
      </div>

      {/* Stats and Info (Sleek Style progress bars) */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {/* Win Rate Row */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-gray-500 dark:text-zinc-400">
              <span>Win Rate</span>
              <span className="text-gray-950 dark:text-white font-extrabold">{hero.winRate}%</span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500" 
                style={{ width: `${hero.winRate}%`, backgroundColor: theme.hex }} 
              />
            </div>
          </div>

          {/* Pick Rate Row */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-gray-500 dark:text-zinc-400">
              <span>Pick Rate</span>
              <span className="text-gray-950 dark:text-white font-extrabold">{hero.pickRate}%</span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-zinc-700 dark:bg-zinc-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(hero.pickRate * 8, 100)}%` }} 
              />
            </div>
          </div>
        </div>

        {/* Footer Area: Difficulty */}
        <div className="flex items-center justify-between pt-2.5 border-t border-gray-100 dark:border-zinc-800/50 text-xs">
          <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-zinc-500">
            Dificultad
          </span>
          <div className="flex items-center gap-0.5">
            {[1, 2, 3].map((star) => (
              <Star
                key={star}
                className={`w-3.5 h-3.5 ${
                  star <= hero.difficulty
                    ? 'text-yellow-500 fill-yellow-500'
                    : 'text-gray-200 dark:text-zinc-800'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
