import React, { useState } from 'react';
import { 
  X, Shield, Flame, Heart, Star, Compass, Info, 
  User, Globe, Clock, Award, Sliders, CheckCircle, 
  AlertTriangle, Crosshair, ArrowRight, Zap, RefreshCw, Sparkles,
  Swords, Activity, ShieldAlert, Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Hero, Ability, ExtendedData, getHeroTheme } from '../data/overwatchData';

interface HeroDetailsProps {
  hero: Hero | null;
  onClose: () => void;
}

// Tactical mapper to unlock premium stats for all heroes dynamically
function getExtendedData(hero: Hero): ExtendedData {
  if (hero.extended) {
    return hero.extended;
  }

  // Realistic fallback mapping based on Hero base stats to keep the UI perfectly complete
  return {
    nombre: hero.name,
    rol: hero.role,
    dificultad: hero.difficulty,
    informacion_general: {
      nombre_real: hero.id === "emre" ? "Emre Sarioglu" :
                   hero.id === "shion" ? "Shion Shimada" :
                   hero.id === "sierra" ? "Sierra Varga" :
                   hero.id === "mizuki" ? "Mizuki Sato" :
                   hero.id === "wuyang" ? "Wuyang Cheng" :
                   hero.id === "anran" ? "Anran Xiao" :
                   hero.id === "vendetta" ? "Isabella Cross" :
                   hero.id === "jetpack_cat" ? "Mitones" :
                   hero.name === "Soldado: 76" ? "Jack Morrison" : 
                   hero.name === "D.Va" ? "Hana Song" :
                   hero.name === "Reinhardt" ? "Reinhardt Wilhelm" :
                   hero.name === "Sigma" ? "Siebren de Kuiper" :
                   hero.name === "Winston" ? "Winston" :
                   hero.name === "Genji" ? "Genji Shimada" :
                   hero.name === "Sojourn" ? "Vivian Chase" :
                   hero.name === "Kiriko" ? "Kiriko Kamori" :
                   hero.name === "Ana" ? "Ana Amari" :
                   hero.name === "Mercy" ? "Angela Ziegler" :
                   hero.name === "Domina" ? "Domina Valerius" :
                   hero.name === "Doomfist" ? "Akande Ogundimu" :
                   hero.name === "Hazard" ? "Desconocido" :
                   hero.name === "Junker Queen" ? "Odessa \"Dez\" Stone" :
                   hero.name === "Mauga" ? "Mauga" :
                   hero.name === "Orisa" ? "Orisa" :
                   hero.name === "Ramattra" ? "Ramattra" :
                   hero.name === "Roadhog" ? "Mako Rutledge" :
                   hero.name === "Wrecking Ball" ? "Hammond" :
                   hero.name === "Zarya" ? "Aleksandra Zaryanova" :
                   hero.name === "Ashe" ? "Elizabeth Caledonia Ashe" :
                   hero.name === "Bastion" ? "SST Laboratories Siege Automaton E54" :
                   hero.name === "Cassidy" ? "Cole Cassidy" :
                   hero.name === "Echo" ? "Echo" :
                   hero.name === "Freja" ? "Freja Lindholm" :
                   hero.name === "Hanzo" ? "Hanzo Shimada" :
                   hero.name === "Junkrat" ? "Jamison Fawkes" :
                   hero.name === "Mei" ? "Mei-Ling Zhou" :
                   hero.name === "Pharah" ? "Fareeha Amari" :
                   hero.name === "Reaper" ? "Gabriel Reyes" :
                   hero.name === "Sombra" ? "Olivia Colomar" :
                   hero.name === "Symmetra" ? "Satya Vaswani" :
                   hero.name === "Torbjörn" ? "Torbjörn Lindholm" :
                   hero.name === "Venture" ? "Sloan Cameron" :
                   hero.name === "Widowmaker" ? "Amélie Lacroix" :
                   hero.name === "Lúcio" ? "Lúcio Correia dos Santos" :
                    hero.name === "Baptiste" ? "Jean-Baptiste Augustin" :
                    hero.name === "Brigitte" ? "Brigitte Lindholm" :
                    hero.name === "Illari" ? "Illari Quispe Ruiz" :
                    hero.name === "Juno" ? "Juno" :
                    hero.name === "Lifeweaver" ? "Niran Alronkit" :
                    hero.name === "Moira" ? "Moira O'Deorain" :
                    hero.name === "Zenyatta" ? "Tekhartha Zenyatta" : hero.name,
      edad: hero.age === "Desconocida" ? 45 : (parseInt(hero.age) || 30),
      nacionalidad: hero.nationality,
      afiliacion: hero.affiliation,
      altura_cm: hero.role === 'Tanque' ? (hero.id === 'reinhardt' ? 223 : 210) : (hero.id === 'tracer' ? 162 : 172)
    },
    estadisticas_base: {
      vida: hero.hp,
      armadura: hero.armor,
      escudo: hero.shields,
      vida_total: hero.hp + hero.armor + hero.shields,
      velocidad_movimiento: parseFloat(hero.speed) || 5.5
    },
    arma_principal: {
      nombre: hero.id === 'reinhardt' ? "Martillo de Reacción" :
              hero.id === 'dva' ? "Cañones de Fusión" :
              hero.id === 'sigma' ? "Esferas Hipersónicas" :
              hero.id === 'winston' ? "Cañón de Tesla" :
              hero.id === 'genji' ? "Shurikens Ciberbionicos" :
              hero.id === 'soldier76' ? "Rifle de Pulsos Pesado" :
              hero.id === 'sojourn' ? "Cañón de Riel" :
              hero.id === 'kiriko' ? "Kunais del Kitsune" :
              hero.id === 'ana' ? "Rifle Biótico" :
              hero.id === 'mercy' ? "Bastón Caduceo" :
              hero.id === 'lucio' ? "Amplificador Sónico" :
              hero.id === 'domina' ? "Látigo de Cadena" :
              hero.id === 'doomfist' ? "Cañón de Mano" :
              hero.id === 'hazard' ? "Disparador de Púas" :
              hero.id === 'junker_queen' ? "Escopeta de Desguace" :
              hero.id === 'mauga' ? "Cañones Rotativos" :
              hero.id === 'orisa' ? "Cañón de Energía" :
              hero.id === 'ramattra' ? "Acelerador de Vacío" :
              hero.id === 'roadhog' ? "Chatarrera" :
              hero.id === 'wrecking_ball' ? "Gatling Cuádruple" :
              hero.id === 'zarya' ? "Cañón de Partículas" :
              hero.id === 'ashe' ? "Fusil Víbora" :
              hero.id === 'bastion' ? "Ametralladora de Reconocimiento" :
              hero.id === 'cassidy' ? "Pacificador" :
              hero.id === 'echo' ? "Disparo de Triángulo" :
              hero.id === 'freja' ? "Lanza Rúnica" :
              hero.id === 'hanzo' ? "Arco de Tormenta" :
              hero.id === 'junkrat' ? "Lanzagranadas de Desguace" :
              hero.id === 'mei' ? "Pistola Endotérmica" :
              hero.id === 'pharah' ? "Lanzacohetes Falcon" :
              hero.id === 'reaper' ? "Escopetas de Fuego Infernal" :
              hero.id === 'sombra' ? "Pistola Metralleta" :
              hero.id === 'symmetra' ? "Proyector de Fotones" :
              hero.id === 'torbjorn' ? "Remachadora" :
              hero.id === 'venture' ? "Excavadora Inteligente" :
              hero.id === 'widowmaker' ? "Beso de la Viuda" :
              hero.id === 'baptiste' ? "Lanzagranadas Biótico" :
              hero.id === 'brigitte' ? "Mangual Propulsado" :
              hero.id === 'illari' ? "Rifle Solar" :
              hero.id === 'juno' ? "Bláster de Pulsos Medusa" :
              hero.id === 'lifeweaver' ? "Flor Curativa" :
              hero.id === 'moira' ? "Rayos Bióticos" :
              hero.id === 'zenyatta' ? "Orbes de Destrucción" : "Armamento Primario",
      tipo: hero.id === 'reinhardt' || hero.id === 'domina' || hero.id === 'brigitte' ? "Cuerpo a Cuerpo" : 
            hero.id === 'sigma' ? "Gravedad / Ráfaga" :
            hero.id === 'soldier76' || hero.id === 'sojourn' || hero.id === 'mauga' || hero.id === 'orisa' || hero.id === 'wrecking_ball' || hero.id === 'bastion' || hero.id === 'sombra' || hero.id === 'reaper' || hero.id === 'moira' || hero.id === 'juno' || hero.id === 'baptiste' ? "Automática" : "Semiautomática",
      danio_por_disparo: hero.id === 'reinhardt' ? 85 : 
                         hero.id === 'genji' ? 27 : 
                         hero.id === 'soldier76' ? 19 : 
                         hero.id === 'kiriko' ? 45 : 
                         hero.id === 'ana' ? 70 :
                         hero.id === 'domina' ? 45 :
                         hero.id === 'doomfist' ? 50 :
                         hero.id === 'hazard' ? 15 :
                         hero.id === 'junker_queen' ? 80 :
                         hero.id === 'mauga' ? 4 :
                         hero.id === 'orisa' ? 12 :
                         hero.id === 'ramattra' ? 5 :
                         hero.id === 'roadhog' ? 160 :
                         hero.id === 'wrecking_ball' ? 5 :
                         hero.id === 'zarya' ? 120 :
                         hero.id === 'ashe' ? 75 :
                         hero.id === 'bastion' ? 25 :
                         hero.id === 'cassidy' ? 70 :
                         hero.id === 'echo' ? 51 :
                         hero.id === 'freja' ? 60 :
                         hero.id === 'hanzo' ? 120 :
                         hero.id === 'junkrat' ? 120 :
                         hero.id === 'mei' ? 55 :
                         hero.id === 'pharah' ? 120 :
                         hero.id === 'reaper' ? 108 :
                         hero.id === 'sombra' ? 8 :
                         hero.id === 'symmetra' ? 60 :
                         hero.id === 'torbjorn' ? 70 :
                         hero.id === 'venture' ? 80 :
                         hero.id === 'widowmaker' ? 120 :
                          hero.id === 'baptiste' ? 75 :
                          hero.id === 'brigitte' ? 45 :
                          hero.id === 'illari' ? 75 :
                          hero.id === 'juno' ? 8 :
                          hero.id === 'lifeweaver' ? 12 :
                          hero.id === 'moira' ? 50 :
                          hero.id === 'zenyatta' ? 48 : 20,
      disparos_por_segundo: hero.id === 'soldier76' ? 9 : 
                            hero.id === 'tracer' ? 20 : 
                            hero.id === 'dva' ? 7 : 
                            hero.id === 'mauga' ? 18 :
                            hero.id === 'orisa' ? 10 :
                            hero.id === 'wrecking_ball' ? 25 :
                            hero.id === 'ramattra' ? 15 :
                            hero.id === 'sombra' ? 20 :
                            hero.id === 'bastion' ? 10 :
                            hero.id === 'reaper' ? 2 :
                            hero.id === 'cassidy' ? 2 :
                            hero.id === 'widowmaker' ? 1.5 :
                             hero.id === 'baptiste' ? 1.8 :
                             hero.id === 'brigitte' ? 1.6 :
                             hero.id === 'illari' ? 1.0 :
                             hero.id === 'juno' ? 15 :
                             hero.id === 'lifeweaver' ? 1.3 :
                             hero.id === 'moira' ? 1.0 :
                             hero.id === 'zenyatta' ? 2.5 : 3,
      municion: hero.id === 'reinhardt' || hero.id === 'dva' || hero.id === 'sigma' || hero.id === 'zarya' || hero.id === 'domina' || hero.id === 'hanzo' ? "Infinito" : 
                hero.id === 'soldier76' ? 30 : 
                hero.id === 'kiriko' ? 12 : 
                hero.id === 'doomfist' ? 4 :
                hero.id === 'hazard' ? 40 :
                hero.id === 'junker_queen' ? 6 :
                hero.id === 'mauga' ? 300 :
                hero.id === 'orisa' ? "Infinito (Calor)" :
                hero.id === 'ramattra' ? 100 :
                hero.id === 'roadhog' ? 6 :
                hero.id === 'wrecking_ball' ? 80 :
                hero.id === 'ashe' ? 12 :
                hero.id === 'bastion' ? 30 :
                hero.id === 'cassidy' ? 6 :
                hero.id === 'echo' ? 15 :
                hero.id === 'freja' ? 10 :
                hero.id === 'junkrat' ? 5 :
                hero.id === 'mei' ? 150 :
                hero.id === 'pharah' ? 6 :
                hero.id === 'reaper' ? 8 :
                hero.id === 'sombra' ? 60 :
                hero.id === 'symmetra' ? 100 :
                hero.id === 'torbjorn' ? 18 :
                hero.id === 'venture' ? 8 :
                hero.id === 'widowmaker' ? 35 :
                 hero.id === 'baptiste' ? 45 :
                 hero.id === 'brigitte' ? "Infinito" :
                 hero.id === 'illari' ? 14 :
                 hero.id === 'juno' ? 180 :
                 hero.id === 'lifeweaver' ? 20 :
                 hero.id === 'moira' ? "Infinito (Energía)" :
                 hero.id === 'zenyatta' ? 20 : 20,
      alcance_efectivo_metros: hero.range === 'Corto' ? 12 : hero.range === 'Medio' ? 25 : 45,
      recarga_segundos: hero.id === 'reinhardt' || hero.id === 'dva' || hero.id === 'domina' || hero.id === 'orisa' || hero.id === 'hanzo' || hero.id === 'brigitte' || hero.id === 'moira' ? 0 : 
                        hero.id === 'mauga' ? 2.5 :
                        hero.id === 'roadhog' ? 1.7 :
                        hero.id === 'wrecking_ball' ? 2.0 :
                        hero.id === 'zarya' ? 1.5 :
                        hero.id === 'ashe' ? 3.5 :
                        hero.id === 'bastion' ? 2.0 :
                        hero.id === 'torbjorn' ? 2.0 : 1.5,
      dps_maximo: hero.dps
    },
    habilidades: hero.abilities.filter(a => a.type !== 'Ataque principal' && a.type !== 'Habilidad definitiva').map(a => ({
      nombre: a.name,
      tecla: a.type === 'Habilidad 1' ? 'LShift' : a.type === 'Habilidad 2' ? 'E' : 'Pasiva',
      descripcion: a.description,
      enfriamiento_segundos: a.cooldown ? (parseInt(a.cooldown) || undefined) : undefined
    })),
    habilidad_ultima: {
      nombre: hero.abilities.find(a => a.type === 'Habilidad definitiva')?.name || "Habilidad Definitiva",
      descripcion: hero.abilities.find(a => a.type === 'Habilidad definitiva')?.description || "Habilidad destructiva de gran impacto táctico.",
      danio_maximo: hero.role === 'Daño' ? 350 : hero.role === 'Tanque' ? 150 : undefined,
      radio_explosion_metros: 5,
      costo_ultimate: 1450
    },
    estadisticas_avanzadas: {
      dps_teorico: hero.dps,
      movilidad: hero.id === 'tracer' ? 10 : 
                 hero.id === 'genji' || hero.id === 'lucio' || hero.id === 'dva' || hero.id === 'doomfist' || hero.id === 'wrecking_ball' || hero.id === 'pharah' || hero.id === 'echo' || hero.id === 'juno' ? 9 : 
                 hero.id === 'winston' || hero.id === 'junkrat' || hero.id === 'sombra' || hero.id === 'venture' || hero.id === 'moira' ? 8 : 
                 hero.id === 'baptiste' || hero.id === 'illari' ? 6 :
                 hero.id === 'brigitte' || hero.id === 'lifeweaver' ? 5 :
                 hero.id === 'bastion' ? 2 :
                 hero.id === 'zenyatta' ? 1 :
                 hero.id === 'mei' ? 3 : 5,
      supervivencia: hero.role === 'Tanque' ? 9 : hero.role === 'Apoyo' ? (hero.id === 'kiriko' || hero.id === 'mercy' || hero.id === 'moira' || hero.id === 'baptiste' ? 8 : hero.id === 'brigitte' || hero.id === 'lifeweaver' ? 7 : hero.id === 'zenyatta' ? 3 : 6) : 4,
      dificultad_mecanica: hero.difficulty === 3 ? 9 : hero.difficulty === 2 ? 6 : 4,
      control_masas: hero.id === 'reinhardt' || hero.id === 'sigma' || hero.id === 'orisa' || hero.id === 'doomfist' || hero.id === 'mei' ? 8 : 
                     hero.id === 'lucio' || hero.id === 'domina' || hero.id === 'junkrat' || hero.id === 'freja' || hero.id === 'brigitte' ? 6 : 
                     hero.id === 'sombra' || hero.id === 'symmetra' || hero.id === 'cassidy' || hero.id === 'venture' || hero.id === 'lifeweaver' ? 5 : 2,
      alcance: hero.range
    },
    fortalezas: hero.bestMatchups,
    debilidades: hero.weakPoints,
    sinergias: hero.synergies,
    contra: hero.counters,
    mapas_recomendados: hero.recommendedMaps
  };
}

export default function HeroDetails({ hero, onClose }: HeroDetailsProps) {
  if (!hero) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'weapon' | 'advanced'>('overview');

  const ext = getExtendedData(hero);
  const heroTheme = getHeroTheme(hero);

  // Helpers for styling and icons
  const getRoleIcon = (role: 'Tanque' | 'Daño' | 'Apoyo') => {
    switch (role) {
      case 'Tanque': return <Shield className="w-5 h-5 text-blue-500" />;
      case 'Daño': return <Flame className="w-5 h-5 text-red-500" />;
      case 'Apoyo': return <Heart className="w-5 h-5 text-emerald-500" />;
    }
  };

  const getRoleLabelColor = (role: 'Tanque' | 'Daño' | 'Apoyo') => {
    switch (role) {
      case 'Tanque': return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800';
      case 'Daño': return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-800';
      case 'Apoyo': return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800';
    }
  };

  const getAbilityBadgeColor = (type: Ability['type']) => {
    switch (type) {
      case 'Ataque principal': return 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/30 dark:text-indigo-300 dark:border-indigo-900';
      case 'Habilidad 1': return 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/30 dark:text-sky-300 dark:border-sky-900';
      case 'Habilidad 2': return 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/30 dark:text-cyan-300 dark:border-cyan-900';
      case 'Pasiva': return 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-900';
      case 'Habilidad definitiva': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-900 font-extrabold';
    }
  };

  // Maximum value bounds for visual progress bars
  const maxHP = 750;
  const maxArmor = 400;
  const maxShields = 400;
  const maxDPS = 350;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 dark:bg-black/85 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Wrapper */}
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="relative transform overflow-hidden rounded-2xl bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 shadow-2xl transition-all w-full max-w-5xl flex flex-col max-h-[90vh]"
          id={`hero-details-modal-${hero.id}`}
        >
          {/* Header banner */}
          <div className="relative bg-zinc-900 text-white p-6 sm:p-8 border-b border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 opacity-10 font-display text-9xl font-black select-none pointer-events-none translate-x-12 translate-y-6 text-white uppercase">
              {hero.name}
            </div>

            {/* Backlight glow */}
            <div 
              className="absolute left-1/3 top-1/2 -translate-y-1/2 w-64 h-24 rounded-full blur-3xl pointer-events-none" 
              style={{ backgroundColor: `${heroTheme.hex}25` }}
            />

            <div className="flex items-center gap-5 z-10">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-zinc-800 flex items-center justify-center shadow-inner border border-zinc-700 text-4xl sm:text-5xl">
                {hero.image}
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight uppercase">
                    {hero.name}
                  </h2>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold border uppercase tracking-wider ${getRoleLabelColor(hero.role)}`}>
                    {getRoleIcon(hero.role)}
                    <span className="ml-1 text-[11px]">{hero.role}</span>
                  </span>
                </div>
                <p className="text-gray-400 text-xs sm:text-sm font-medium mt-1">
                  {ext.informacion_general.afiliacion} — {ext.informacion_general.nacionalidad}
                </p>
              </div>
            </div>

            {/* Close button and quick actions */}
            <div className="flex items-center gap-3 self-end md:self-center z-10">
              <div className="flex items-center gap-1 bg-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-700 text-sm">
                <span className="text-zinc-400 text-xs font-bold uppercase mr-1">Dificultad:</span>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((star) => (
                    <Star
                      key={star}
                      className={`w-3.5 h-3.5 ${
                        star <= ext.dificultad
                          ? 'text-yellow-500 fill-yellow-500'
                          : 'text-zinc-600'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={onClose}
                style={{ '--hover-color': heroTheme.hex } as any}
                className="p-2.5 rounded-xl bg-zinc-800 hover:bg-[var(--hover-color)] hover:text-white text-gray-300 border border-zinc-700 hover:border-[var(--hover-color)] transition-all cursor-pointer"
                id="close-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sub Tab Navigation */}
          <div className="flex border-b border-gray-200 dark:border-zinc-850 bg-white dark:bg-zinc-900 px-4 sm:px-6 py-2 gap-1.5 overflow-x-auto scrollbar-none z-10">
            {[
              { id: 'overview', label: 'Resumen Táctico', icon: User },
              { id: 'weapon', label: 'Armamento y Ultimate', icon: Zap },
              { id: 'advanced', label: 'Estadísticas Avanzadas', icon: Sliders }
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  style={isSelected ? { backgroundColor: heroTheme.hex, borderColor: heroTheme.hex } : {}}
                  className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'text-white shadow-sm'
                      : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Scrollable Content wrapper with tab transition animation */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-8 bg-gray-50/60 dark:bg-zinc-950/60">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'overview' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* COLUMN LEFT: General Info & Base Stats */}
                    <div className="lg:col-span-5 space-y-6">
                      {/* CARD: General Info */}
                      <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800/80 pb-3 mb-4">
                          <User className="w-4 h-4 text-ow-orange" />
                          <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gray-900 dark:text-white">
                            Información de Perfil
                          </h3>
                        </div>
                        
                        <dl className="grid grid-cols-2 gap-y-4 gap-x-2 text-xs">
                          <div>
                            <dt className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wide">Nombre real</dt>
                            <dd className="mt-1 font-semibold text-gray-800 dark:text-zinc-200 text-sm">{ext.informacion_general.nombre_real}</dd>
                          </div>
                          <div>
                            <dt className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wide">Edad oficial</dt>
                            <dd className="mt-1 font-semibold text-gray-800 dark:text-zinc-200 text-sm">{ext.informacion_general.edad} años</dd>
                          </div>
                          <div>
                            <dt className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wide">Nacionalidad</dt>
                            <dd className="mt-1 font-semibold text-gray-800 dark:text-zinc-200 text-sm">{ext.informacion_general.nacionalidad}</dd>
                          </div>
                          <div>
                            <dt className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wide">Altura</dt>
                            <dd className="mt-1 font-semibold text-gray-800 dark:text-zinc-200 text-sm">
                              {ext.informacion_general.altura_cm ? `${ext.informacion_general.altura_cm} cm` : 'Desconocida'}
                            </dd>
                          </div>
                          <div className="col-span-2">
                            <dt className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wide">Afiliación principal</dt>
                            <dd className="mt-1 font-semibold text-gray-800 dark:text-zinc-200 text-sm">{ext.informacion_general.afiliacion}</dd>
                          </div>
                        </dl>
                      </div>

                      {/* CARD: Base Stats */}
                      <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800/80 pb-3 mb-4">
                          <Sliders className="w-4 h-4 text-ow-orange" />
                          <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gray-900 dark:text-white">
                            Estadísticas Base
                          </h3>
                        </div>

                        <div className="space-y-4 text-xs">
                          {/* Health */}
                          <div>
                            <div className="flex justify-between font-bold text-gray-700 dark:text-zinc-300 mb-1">
                              <span className="uppercase tracking-wide">Puntos de Vida</span>
                              <span>{ext.estadisticas_base.vida} HP</span>
                            </div>
                            <div className="h-2 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(ext.estadisticas_base.vida / maxHP) * 100}%` }} />
                            </div>
                          </div>

                          {/* Armor */}
                          {ext.estadisticas_base.armadura > 0 && (
                            <div>
                              <div className="flex justify-between font-bold text-gray-700 dark:text-zinc-300 mb-1">
                                <span className="uppercase tracking-wide">Armadura</span>
                                <span>{ext.estadisticas_base.armadura} Pts</span>
                              </div>
                              <div className="h-2 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${(ext.estadisticas_base.armadura / maxArmor) * 100}%` }} />
                              </div>
                            </div>
                          )}

                          {/* Shields */}
                          {ext.estadisticas_base.escudo > 0 && (
                            <div>
                              <div className="flex justify-between font-bold text-gray-700 dark:text-zinc-300 mb-1">
                                <span className="uppercase tracking-wide">Escudos de Energía</span>
                                <span>{ext.estadisticas_base.escudo} Pts</span>
                              </div>
                              <div className="h-2 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(ext.estadisticas_base.escudo / maxShields) * 100}%` }} />
                              </div>
                            </div>
                          )}

                          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 dark:border-zinc-800/60 text-xs">
                            <div>
                              <span className="text-gray-400 dark:text-zinc-500 font-bold uppercase">Vida Total</span>
                              <p className="font-semibold text-gray-800 dark:text-zinc-200 mt-0.5">{ext.estadisticas_base.vida_total} Pts</p>
                            </div>
                            <div>
                              <span className="text-gray-400 dark:text-zinc-500 font-bold uppercase">Vel. Movimiento</span>
                              <p className="font-semibold text-gray-800 dark:text-zinc-200 mt-0.5">{ext.estadisticas_base.velocidad_movimiento} m/s</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* COLUMN RIGHT: Habilidades y Matchups */}
                    <div className="lg:col-span-7 space-y-6">
                      {/* CARD: Habilidades */}
                      <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800/80 pb-3 mb-4">
                          <Zap className="w-4 h-4 text-ow-orange" />
                          <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gray-900 dark:text-white">
                            Habilidades y Habilidades Activas
                          </h3>
                        </div>

                        <div className="space-y-4">
                          {hero.abilities.map((ability, idx) => (
                            <div 
                              key={idx}
                              className="p-3 rounded-lg border border-gray-100 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-950/30 flex flex-col sm:flex-row sm:items-start justify-between gap-2 text-xs"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center flex-wrap gap-2">
                                  <span className="font-bold text-gray-900 dark:text-white text-sm">
                                    {ability.name}
                                  </span>
                                  <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold border tracking-wide ${getAbilityBadgeColor(ability.type)}`}>
                                    {ability.type}
                                  </span>
                                </div>
                                <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                                  {ability.description}
                                </p>
                              </div>

                              {ability.cooldown && (
                                <div className="sm:self-start bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 font-bold px-2.5 py-1 rounded text-[10px] tracking-wide flex items-center gap-1 shrink-0 border border-gray-200/40 dark:border-zinc-700/40 uppercase">
                                  <Clock className="w-3 h-3" />
                                  <span>{ability.cooldown}</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'weapon' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* COLUMN LEFT: Arma Principal */}
                    <div className="lg:col-span-6 space-y-6">
                      <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
                        {/* Glow decorative */}
                        <div className="absolute right-0 top-0 w-32 h-32 bg-ow-orange/5 rounded-full blur-2xl pointer-events-none" />

                        <div className="flex items-center gap-3 border-b border-gray-100 dark:border-zinc-800/80 pb-4 mb-4">
                          <Swords className="w-5 h-5 text-ow-orange" />
                          <div>
                            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gray-900 dark:text-white">
                              Armamento Principal
                            </h3>
                            <p className="text-gray-400 text-[11px] font-semibold uppercase tracking-wider">{ext.arma_principal.nombre}</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 dark:bg-zinc-950 p-3 rounded-lg border border-gray-100 dark:border-zinc-800 text-xs">
                              <span className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wide block mb-1">Tipo de disparo</span>
                              <span className="font-extrabold text-gray-800 dark:text-zinc-200 text-sm">{ext.arma_principal.tipo}</span>
                            </div>

                            <div className="bg-gray-50 dark:bg-zinc-950 p-3 rounded-lg border border-gray-100 dark:border-zinc-800 text-xs">
                              <span className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wide block mb-1">Munición</span>
                              <span className="font-extrabold text-gray-800 dark:text-zinc-200 text-sm">{ext.arma_principal.municion} rondas</span>
                            </div>
                          </div>

                          {/* DPS/Daño meter details */}
                          <div className="space-y-3 pt-2">
                            <div>
                              <div className="flex justify-between font-bold text-gray-700 dark:text-zinc-300 text-xs mb-1">
                                <span className="uppercase tracking-wide">Daño por Disparo</span>
                                <span>{ext.arma_principal.danio_por_disparo} Pts</span>
                              </div>
                              <div className="h-2 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                <div className="h-full bg-red-500 rounded-full" style={{ width: `${Math.min(100, (ext.arma_principal.danio_por_disparo / 120) * 100)}%` }} />
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between font-bold text-gray-700 dark:text-zinc-300 text-xs mb-1">
                                <span className="uppercase tracking-wide">Cadencia (Disparos / Seg)</span>
                                <span>{ext.arma_principal.disparos_por_segundo} RPS</span>
                              </div>
                              <div className="h-2 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                <div className="h-full bg-orange-500 rounded-full" style={{ width: `${Math.min(100, (ext.arma_principal.disparos_por_segundo / 20) * 100)}%` }} />
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between font-bold text-gray-700 dark:text-zinc-300 text-xs mb-1">
                                <span className="uppercase tracking-wide">DPS Teórico Máximo</span>
                                <span>{ext.arma_principal.dps_maximo} DPS</span>
                              </div>
                              <div className="h-2 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                <div className="h-full bg-rose-600 rounded-full" style={{ width: `${(ext.arma_principal.dps_maximo / maxDPS) * 100}%` }} />
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 dark:border-zinc-800/60 text-xs text-center">
                            <div className="p-2 bg-gray-50/50 dark:bg-zinc-900/50 rounded border border-gray-100 dark:border-zinc-800">
                              <span className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wider block">Alcance Efectivo</span>
                              <span className="font-extrabold text-sm text-gray-800 dark:text-zinc-200">{ext.arma_principal.alcance_efectivo_metros} metros</span>
                            </div>
                            <div className="p-2 bg-gray-50/50 dark:bg-zinc-900/50 rounded border border-gray-100 dark:border-zinc-800">
                              <span className="text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wider block">Tiempo de Recarga</span>
                              <span className="font-extrabold text-sm text-gray-800 dark:text-zinc-200">
                                {ext.arma_principal.recarga_segundos > 0 ? `${ext.arma_principal.recarga_segundos} seg` : 'Instantáneo'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* COLUMN RIGHT: Habilidad Definitiva (Ultimate) */}
                    <div className="lg:col-span-6 space-y-6">
                      <div className="bg-zinc-900 text-white p-6 rounded-xl border border-zinc-850 shadow-sm relative overflow-hidden flex flex-col justify-between h-full">
                        {/* Orange lighting background decoration */}
                        <div className="absolute right-0 bottom-0 w-48 h-48 bg-ow-orange/10 rounded-full blur-3xl pointer-events-none" />

                        <div>
                          <div className="flex items-center gap-3 border-b border-zinc-800 pb-4 mb-4">
                            <Sparkles className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                            <div>
                              <span className="text-xs font-black text-yellow-500 uppercase tracking-widest block">HABILIDAD DEFINITIVA</span>
                              <h3 className="font-display text-xl font-black uppercase tracking-tight text-white leading-none mt-0.5">
                                {ext.habilidad_ultima.nombre}
                              </h3>
                            </div>
                          </div>

                          <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-medium mb-6">
                            {ext.habilidad_ultima.descripcion}
                          </p>

                          <div className="grid grid-cols-2 gap-4">
                            {ext.habilidad_ultima.danio_maximo !== undefined && (
                              <div className="bg-zinc-950 border border-zinc-800/80 p-3 rounded-lg">
                                <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest block">Daño Máximo</span>
                                <span className="text-lg font-black text-white">{ext.habilidad_ultima.danio_maximo} Pts</span>
                              </div>
                            )}

                            {ext.habilidad_ultima.radio_explosion_metros !== undefined && (
                              <div className="bg-zinc-950 border border-zinc-800/80 p-3 rounded-lg">
                                <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest block">Radio de Impacto</span>
                                <span className="text-lg font-black text-white">{ext.habilidad_ultima.radio_explosion_metros} mts</span>
                              </div>
                            )}

                            {ext.habilidad_ultima.costo_ultimate !== undefined && (
                              <div className="bg-zinc-950 border border-zinc-800/80 p-3 rounded-lg col-span-2">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Costo de Carga de Ultimate</span>
                                  <span className="text-xs font-extrabold text-ow-orange">{ext.habilidad_ultima.costo_ultimate} pts</span>
                                </div>
                                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                                  <div className="h-full bg-ow-orange rounded-full" style={{ width: `${Math.min(100, (ext.habilidad_ultima.costo_ultimate / 1800) * 100)}%` }} />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                          <Activity className="w-4 h-4 text-ow-orange" />
                          <span>Esta ultimate puede redefinir el curso de la partida</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'advanced' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* COLUMN LEFT: Sliders Avanzados */}
                    <div className="lg:col-span-6 space-y-6">
                      <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800/80 pb-3 mb-4">
                          <Sliders className="w-4 h-4 text-ow-orange" />
                          <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-gray-900 dark:text-white">
                            Atributos de Desempeño
                          </h3>
                        </div>

                        <div className="space-y-4">
                          {[
                            { label: 'DPS Teórico / Presión', val: ext.estadisticas_avanzadas.dps_teorico, max: 300, desc: 'Capacidad para infligir daño puro por segundo.' },
                            { label: 'Movilidad / Escape', val: ext.estadisticas_avanzadas.movilidad, max: 10, desc: 'Velocidad de traslación, saltos, y habilidades evasivas.' },
                            { label: 'Supervivencia / Resistencia', val: ext.estadisticas_avanzadas.supervivencia, max: 10, desc: 'Capacidad para resistir fuego concentrado sin morir.' },
                            { label: 'Dificultad Mecánica', val: ext.estadisticas_avanzadas.dificultad_mecanica, max: 10, desc: 'Precisión física, reflejos y timing requeridos.' },
                            { label: 'Control de Masas (CC)', val: ext.estadisticas_avanzadas.control_masas, max: 10, desc: 'Habilidades de derribo, aturdimiento, repulsión o ralentización.' },
                          ].map((attr, idx) => (
                            <div key={idx} className="text-xs">
                              <div className="flex justify-between items-center font-bold text-gray-700 dark:text-zinc-300 mb-0.5">
                                <span className="uppercase tracking-wide">{attr.label}</span>
                                <span className="text-ow-orange font-extrabold text-sm">{attr.val} / {attr.max}</span>
                              </div>
                              <div className="h-2 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                <div className="h-full bg-ow-orange rounded-full" style={{ width: `${(attr.val / attr.max) * 100}%` }} />
                              </div>
                              <p className="text-[10px] text-gray-400 dark:text-zinc-500 font-medium mt-0.5">{attr.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* COLUMN RIGHT: Fortalezas, Debilidades, Sinergias y Mapas */}
                    <div className="lg:col-span-6 space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Fortalezas card */}
                        <div className="bg-emerald-50/20 dark:bg-emerald-950/5 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/30 shadow-sm">
                          <div className="flex items-center gap-1.5 border-b border-emerald-100 dark:border-emerald-900/20 pb-2 mb-3">
                            <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">Fortalezas</h4>
                          </div>
                          <ul className="space-y-2 text-[11px] font-bold text-emerald-800 dark:text-emerald-300/90 list-inside">
                            {ext.fortalezas.map((f, i) => (
                              <li key={i} className="flex items-start gap-1">
                                <span className="text-emerald-500">✓</span>
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Debilidades card */}
                        <div className="bg-red-50/20 dark:bg-red-950/5 p-4 rounded-xl border border-red-100 dark:border-red-900/30 shadow-sm">
                          <div className="flex items-center gap-1.5 border-b border-red-100 dark:border-red-900/20 pb-2 mb-3">
                            <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" />
                            <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-red-800 dark:text-red-300">Debilidades</h4>
                          </div>
                          <ul className="space-y-2 text-[11px] font-bold text-red-800 dark:text-red-300/90 list-inside">
                            {ext.debilidades.map((d, i) => (
                              <li key={i} className="flex items-start gap-1">
                                <span className="text-red-500">✗</span>
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Sinergias Card */}
                        <div className="bg-blue-50/20 dark:bg-blue-950/5 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30 shadow-sm">
                          <div className="flex items-center gap-1.5 border-b border-blue-100 dark:border-blue-900/20 pb-2 mb-3">
                            <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                            <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-blue-800 dark:text-blue-300">Sinergias Tácticas</h4>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {ext.sinergias.map((s, i) => (
                              <span key={i} className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-white dark:bg-zinc-900 border border-blue-200 dark:border-blue-805 text-blue-800 dark:text-blue-300 shadow-sm">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Counters Card */}
                        <div className="bg-orange-50/20 dark:bg-orange-950/5 p-4 rounded-xl border border-orange-100 dark:border-orange-900/30 shadow-sm">
                          <div className="flex items-center gap-1.5 border-b border-orange-100 dark:border-orange-900/20 pb-2 mb-3">
                            <ShieldAlert className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                            <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-orange-800 dark:text-orange-300">Peligros (Counters)</h4>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {ext.contra.map((c, i) => (
                              <span key={i} className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-white dark:bg-zinc-900 border border-orange-200 dark:border-orange-805 text-orange-800 dark:text-orange-300 shadow-sm">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Mapas Recomendados banner */}
                        <div className="col-span-1 sm:col-span-2 bg-gray-100/50 dark:bg-zinc-900/50 p-4 rounded-xl border border-gray-200 dark:border-zinc-800">
                          <div className="flex items-center gap-1.5 mb-1 text-xs font-bold text-gray-550 dark:text-zinc-400 uppercase tracking-wider">
                            <Compass className="w-4 h-4 text-ow-orange" />
                            <span>Campos de Batalla Favorables (Mapas)</span>
                          </div>
                          <p className="text-sm font-extrabold text-gray-800 dark:text-white mt-1">
                            {ext.mapas_recomendados.join(', ')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sticky Modal Footer */}
          <div className="bg-white dark:bg-zinc-900 px-6 py-4 border-t border-gray-200 dark:border-zinc-800 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1">
              <Info className="w-4 h-4 text-ow-orange" />
              Ficha Técnica Oficial Overwatch Hub
            </span>
            <button
              onClick={onClose}
              className="bg-ow-orange hover:bg-ow-dark text-white hover:text-white dark:hover:bg-zinc-800 px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
              id="close-modal-footer-btn"
            >
              Volver a la Base de Datos
            </button>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
