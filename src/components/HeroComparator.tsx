import React from 'react';
import { ArrowLeftRight, Check, AlertCircle, Shield, Flame, Heart, Star, TrendingUp, BarChart2, Zap } from 'lucide-react';
import { Hero } from '../data/overwatchData';

interface HeroComparatorProps {
  heroes: Hero[];
}

export default function HeroComparator({ heroes }: HeroComparatorProps) {
  const [heroAId, setHeroAId] = React.useState<string>(heroes[0]?.id || '');
  const [heroBId, setHeroBId] = React.useState<string>(heroes[1]?.id || '');

  const heroA = heroes.find(h => h.id === heroAId) || heroes[0];
  const heroB = heroes.find(h => h.id === heroBId) || heroes[1];

  if (!heroA || !heroB) return null;

  // Comparison helper to determine which is higher/better
  const compare = (valA: number, valB: number, higherIsBetter = true) => {
    if (valA === valB) return 'equal';
    if (higherIsBetter) {
      return valA > valB ? 'A' : 'B';
    } else {
      return valA < valB ? 'A' : 'B';
    }
  };

  const getCompareClass = (result: 'equal' | 'A' | 'B', target: 'A' | 'B') => {
    if (result === 'equal') return 'bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-300';
    return result === target
      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40 font-bold'
      : 'bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400/80 border border-red-100 dark:border-red-950/40';
  };

  const winRateCompare = compare(heroA.winRate, heroB.winRate);
  const pickRateCompare = compare(heroA.pickRate, heroB.pickRate);
  const hpCompare = compare(heroA.hp, heroB.hp);
  const armorCompare = compare(heroA.armor, heroB.armor);
  const shieldsCompare = compare(heroA.shields, heroB.shields);
  const dpsCompare = compare(heroA.dps, heroB.dps);
  const difficultyCompare = compare(heroA.difficulty, heroB.difficulty, false); // Lower is easier

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl p-5 sm:p-6 glow-card-orange" id="hero-comparator-module">
      
      {/* Title & Introduction */}
      <div className="flex items-center gap-3 border-b border-gray-100 dark:border-zinc-800 pb-4 mb-6">
        <div className="p-2 rounded-lg bg-ow-orange text-white">
          <ArrowLeftRight className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-display text-lg font-extrabold text-gray-900 dark:text-white uppercase tracking-tight">
            Comparador de Héroes
          </h3>
          <p className="text-gray-500 dark:text-zinc-400 text-xs font-medium">
            Selecciona dos personajes para analizar y contrastar sus estadísticas directamente.
          </p>
        </div>
      </div>

      {/* Selectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Selector A */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">
            Héroe Principal (A)
          </label>
          <select
            value={heroAId}
            onChange={(e) => setHeroAId(e.target.value)}
            className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm font-semibold text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-ow-orange"
            id="comparator-select-a"
          >
            {heroes.map(h => (
              <option key={h.id} value={h.id} disabled={h.id === heroBId}>
                {h.name} ({h.role})
              </option>
            ))}
          </select>
        </div>

        {/* Selector B */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">
            Héroe Secundario (B)
          </label>
          <select
            value={heroBId}
            onChange={(e) => setHeroBId(e.target.value)}
            className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm font-semibold text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-ow-orange"
            id="comparator-select-b"
          >
            {heroes.map(h => (
              <option key={h.id} value={h.id} disabled={h.id === heroAId}>
                {h.name} ({h.role})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visual Header Face-off */}
      <div className="grid grid-cols-3 gap-2 items-center bg-gray-50 dark:bg-zinc-950/40 p-4 rounded-xl border border-gray-100 dark:border-zinc-800/80 mb-6">
        
        {/* Hero A Avatar */}
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 flex items-center justify-center text-3xl shadow-sm">
            {heroA.image}
          </div>
          <span className="mt-2 font-display text-sm font-black text-gray-900 dark:text-white uppercase truncate max-w-full">
            {heroA.name}
          </span>
          <span className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase mt-0.5">
            {heroA.role}
          </span>
        </div>

        {/* VS Indicator */}
        <div className="flex flex-col items-center">
          <div className="w-9 h-9 rounded-full bg-ow-orange text-white font-display text-xs font-black flex items-center justify-center shadow-md animate-pulse">
            VS
          </div>
        </div>

        {/* Hero B Avatar */}
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 flex items-center justify-center text-3xl shadow-sm">
            {heroB.image}
          </div>
          <span className="mt-2 font-display text-sm font-black text-gray-900 dark:text-white uppercase truncate max-w-full">
            {heroB.name}
          </span>
          <span className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase mt-0.5">
            {heroB.role}
          </span>
        </div>

      </div>

      {/* Stats Comparison Rows (Clean Tool Layout like Sejda) */}
      <div className="space-y-3.5 text-xs">
        
        {/* Win Rate */}
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(winRateCompare, 'A')}`}>
            {heroA.winRate}%
          </div>
          <div className="col-span-4 text-center font-bold text-gray-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider">
            Win Rate
          </div>
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(winRateCompare, 'B')}`}>
            {heroB.winRate}%
          </div>
        </div>

        {/* Pick Rate */}
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(pickRateCompare, 'A')}`}>
            {heroA.pickRate}%
          </div>
          <div className="col-span-4 text-center font-bold text-gray-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider">
            Pick Rate
          </div>
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(pickRateCompare, 'B')}`}>
            {heroB.pickRate}%
          </div>
        </div>

        {/* HP */}
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(hpCompare, 'A')}`}>
            {heroA.hp} HP
          </div>
          <div className="col-span-4 text-center font-bold text-gray-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider">
            Vida Máxima
          </div>
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(hpCompare, 'B')}`}>
            {heroB.hp} HP
          </div>
        </div>

        {/* Armor */}
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(armorCompare, 'A')}`}>
            {heroA.armor} Pts
          </div>
          <div className="col-span-4 text-center font-bold text-gray-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider">
            Armadura
          </div>
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(armorCompare, 'B')}`}>
            {heroB.armor} Pts
          </div>
        </div>

        {/* Shields */}
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(shieldsCompare, 'A')}`}>
            {heroA.shields} Pts
          </div>
          <div className="col-span-4 text-center font-bold text-gray-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider">
            Escudos
          </div>
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(shieldsCompare, 'B')}`}>
            {heroB.shields} Pts
          </div>
        </div>

        {/* DPS */}
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(dpsCompare, 'A')}`}>
            {heroA.dps} DPS
          </div>
          <div className="col-span-4 text-center font-bold text-gray-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider">
            Daño / Segundo
          </div>
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(dpsCompare, 'B')}`}>
            {heroB.dps} DPS
          </div>
        </div>

        {/* Difficulty */}
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(difficultyCompare, 'A')}`}>
            ⭐ {heroA.difficulty}/3
          </div>
          <div className="col-span-4 text-center font-bold text-gray-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider">
            Complejidad
          </div>
          <div className={`col-span-4 p-2 rounded-lg text-center ${getCompareClass(difficultyCompare, 'B')}`}>
            ⭐ {heroB.difficulty}/3
          </div>
        </div>

        {/* Range */}
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className="col-span-4 p-2 rounded-lg text-center bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 font-semibold text-gray-700 dark:text-zinc-300">
            {heroA.range}
          </div>
          <div className="col-span-4 text-center font-bold text-gray-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider">
            Rango de Combate
          </div>
          <div className="col-span-4 p-2 rounded-lg text-center bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 font-semibold text-gray-700 dark:text-zinc-300">
            {heroB.range}
          </div>
        </div>

        {/* Speed */}
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className="col-span-4 p-2 rounded-lg text-center bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 font-semibold text-gray-700 dark:text-zinc-300">
            {heroA.speed}
          </div>
          <div className="col-span-4 text-center font-bold text-gray-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider">
            Velocidad Base
          </div>
          <div className="col-span-4 p-2 rounded-lg text-center bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 font-semibold text-gray-700 dark:text-zinc-300">
            {heroB.speed}
          </div>
        </div>

      </div>

      {/* Strategic Comparison (Matchups and Counters) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-5 border-t border-gray-100 dark:border-zinc-800">
        {/* Left list: Hero A advantages */}
        <div className="bg-gray-50 dark:bg-zinc-950 p-4 rounded-lg text-xs">
          <span className="font-bold text-gray-800 dark:text-zinc-200 uppercase tracking-wide block mb-2 border-b border-gray-200/50 dark:border-zinc-800/60 pb-1">
            Ventajas de {heroA.name}
          </span>
          <div className="space-y-1">
            <p className="font-semibold text-emerald-600 dark:text-emerald-400">Counters clave:</p>
            <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">{heroA.bestMatchups.join(', ')}</p>
            <p className="font-semibold text-indigo-600 dark:text-indigo-400 mt-2">Sinergias recomendadas:</p>
            <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">{heroA.synergies.join(', ')}</p>
          </div>
        </div>

        {/* Right list: Hero B advantages */}
        <div className="bg-gray-50 dark:bg-zinc-950 p-4 rounded-lg text-xs">
          <span className="font-bold text-gray-800 dark:text-zinc-200 uppercase tracking-wide block mb-2 border-b border-gray-200/50 dark:border-zinc-800/60 pb-1">
            Ventajas de {heroB.name}
          </span>
          <div className="space-y-1">
            <p className="font-semibold text-emerald-600 dark:text-emerald-400">Counters clave:</p>
            <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">{heroB.bestMatchups.join(', ')}</p>
            <p className="font-semibold text-indigo-600 dark:text-indigo-400 mt-2">Sinergias recomendadas:</p>
            <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">{heroB.synergies.join(', ')}</p>
          </div>
        </div>
      </div>

    </div>
  );
}
