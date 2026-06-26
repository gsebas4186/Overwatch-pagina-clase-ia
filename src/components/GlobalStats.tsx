import React from 'react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, Cell, AreaChart, Area 
} from 'recharts';
import { Award, Shield, Flame, Heart, TrendingUp, BarChart2, Star, Swords } from 'lucide-react';
import { HEROES_DATA, Hero } from '../data/overwatchData';
import HeroComparator from './HeroComparator';

export default function GlobalStats() {
  const [activeRankRole, setActiveRankRole] = React.useState<'Todos' | 'Tanque' | 'Daño' | 'Apoyo'>('Todos');

  // Prepare data for Recharts
  const chartData = HEROES_DATA.map(hero => ({
    name: hero.name,
    'Tasa de Victoria (%)': hero.winRate,
    'Tasa de Selección (%)': hero.pickRate,
    role: hero.role,
  })).sort((a, b) => b['Tasa de Victoria (%)'] - a['Tasa de Victoria (%)']);

  const popularityData = [...HEROES_DATA].map(hero => ({
    name: hero.name,
    'Tasa de Selección (%)': hero.pickRate,
    'Tasa de Victoria (%)': hero.winRate,
    role: hero.role,
  })).sort((a, b) => b['Tasa de Selección (%)'] - a['Tasa de Selección (%)']);

  // Get heroes grouped and ranked by winrate for each role
  const getRankedHeroesByRole = (role: 'Tanque' | 'Daño' | 'Apoyo' | 'Todos') => {
    const filtered = role === 'Todos' ? HEROES_DATA : HEROES_DATA.filter(h => h.role === role);
    return [...filtered].sort((a, b) => b.winRate - a.winRate);
  };

  const getTrophy = (index: number) => {
    switch (index) {
      case 0: return <span className="text-xl shrink-0" title="Oro">🥇</span>;
      case 1: return <span className="text-xl shrink-0" title="Plata">🥈</span>;
      case 2: return <span className="text-xl shrink-0" title="Bronce">🥉</span>;
      default: return <span className="text-xs font-bold text-gray-400 dark:text-zinc-500 w-5 text-center shrink-0">{index + 1}</span>;
    }
  };

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn" id="global-stats-view">
      
      {/* Title Section */}
      <div className="border-b border-gray-200 dark:border-zinc-800 pb-5">
        <h1 className="font-display text-2xl sm:text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Estadísticas Globales de Rendimiento
        </h1>
        <p className="text-gray-500 dark:text-zinc-400 text-sm mt-1">
          Analiza el rendimiento en directo de todos los héroes según la tasa de victorias, tasa de selección y clasificación competitiva.
        </p>
      </div>

      {/* Grid: Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* CHART 1: Winrates */}
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-5 sm:p-6 flex flex-col justify-between glow-card-orange">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gray-900 dark:text-white">
                Tasa de Victoria por Héroe (Win Rate)
              </h3>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400 mb-6">
              Porcentaje de partidas ganadas con cada héroe en el meta competitivo actual de Overwatch 2.
            </p>
          </div>

          <div className="h-72 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 5, right: 10, left: -25, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" className="hidden dark:block" />
                <XAxis 
                  dataKey="name" 
                  stroke="#94a3b8" 
                  tickLine={false}
                  axisLine={false}
                  fontSize={10}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  tickLine={false} 
                  axisLine={false} 
                  domain={[45, 55]}
                  fontSize={10}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(30, 41, 59, 0.95)',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  itemStyle={{ color: '#f99e1a' }}
                />
                <Bar dataKey="Tasa de Victoria (%)" fill="#10b981" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => {
                    // Highlight above 51% with rich emerald, below with a lighter tone
                    const rate = entry['Tasa de Victoria (%)'];
                    const color = rate > 51 ? '#10b981' : '#34d399';
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 2: Pickrates */}
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-5 sm:p-6 flex flex-col justify-between glow-accent-cyan">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 className="w-5 h-5 text-ow-orange" />
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gray-900 dark:text-white">
                Tasa de Selección Global (Pick Rate)
              </h3>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400 mb-6">
              Popularidad de los héroes según la proporción de partidas en las que son elegidos por los jugadores.
            </p>
          </div>

          <div className="h-72 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={popularityData}
                margin={{ top: 5, right: 10, left: -25, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="colorPick" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f99e1a" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f99e1a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" className="hidden dark:block" />
                <XAxis 
                  dataKey="name" 
                  stroke="#94a3b8" 
                  tickLine={false} 
                  axisLine={false} 
                  fontSize={10}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  tickLine={false} 
                  axisLine={false}
                  fontSize={10}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(30, 41, 59, 0.95)',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  itemStyle={{ color: '#f99e1a' }}
                />
                <Area type="monotone" dataKey="Tasa de Selección (%)" stroke="#f99e1a" fillOpacity={1} fill="url(#colorPick)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Grid: Rankings & Hero Comparator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Ranking lists (Lg Span 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-5 glow-card-orange">
            
            {/* Title */}
            <div className="flex items-center gap-2 mb-4 border-b border-gray-100 dark:border-zinc-800/60 pb-3">
              <Award className="w-5 h-5 text-yellow-500" />
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gray-900 dark:text-white">
                Ranking de Héroes por Rol
              </h3>
            </div>

            {/* Quick role tabs inside module */}
            <div className="flex rounded-lg bg-gray-50 dark:bg-zinc-950 p-1 mb-4 border border-gray-100 dark:border-zinc-800/40">
              {(['Todos', 'Tanque', 'Daño', 'Apoyo'] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => setActiveRankRole(role)}
                  className={`flex-1 text-center py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                    activeRankRole === role
                      ? 'bg-white dark:bg-zinc-900 text-ow-orange shadow-xs'
                      : 'text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
                  }`}
                  id={`stat-rank-btn-${role}`}
                >
                  {role}
                </button>
              ))}
            </div>

            {/* Sorted List */}
            <div className="space-y-2.5">
              {getRankedHeroesByRole(activeRankRole).map((hero, index) => (
                <div 
                  key={hero.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-100 dark:border-zinc-800/80 bg-gray-50/40 dark:bg-zinc-950/20 hover:border-ow-orange/30 transition-all text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Trophy or Number */}
                    {getTrophy(index)}
                    
                    {/* Portrait Mini */}
                    <div className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200/60 dark:border-zinc-800 flex items-center justify-center text-lg shadow-inner shrink-0">
                      {hero.image}
                    </div>

                    <div className="min-w-0">
                      <p className="font-bold text-gray-900 dark:text-white truncate">
                        {hero.name}
                      </p>
                      <p className="text-[10px] text-gray-400 dark:text-zinc-500 font-semibold uppercase tracking-wider mt-0.5">
                        {hero.role}
                      </p>
                    </div>
                  </div>

                  {/* Stats columns */}
                  <div className="flex items-center gap-4 shrink-0 text-right">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-gray-400 dark:text-zinc-500 block">Win Rate</span>
                      <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-xs">
                        {hero.winRate}%
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-gray-400 dark:text-zinc-500 block">Pick Rate</span>
                      <span className="font-extrabold text-ow-orange text-xs">
                        {hero.pickRate}%
                      </span>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: Real-time side-by-side comparator (Lg Span 7) */}
        <div className="lg:col-span-7">
          <HeroComparator heroes={HEROES_DATA} />
        </div>

      </div>

    </div>
  );
}
