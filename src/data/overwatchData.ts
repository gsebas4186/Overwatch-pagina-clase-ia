import emreImg from '../assets/images/emre_portrait_1782351760964.jpg';
import shionImg from '../assets/images/shion_portrait_1782351774844.jpg';
import sierraImg from '../assets/images/sierra_portrait_1782351793150.jpg';
import mizukiImg from '../assets/images/mizuki_portrait_1782351805944.jpg';
import wuyangImg from '../assets/images/wuyang_portrait_1782351820215.jpg';
import anranImg from '../assets/images/anran_portrait_1782351832417.jpg';
import vendettaImg from '../assets/images/vendetta_portrait_1782351845076.jpg';
import jetpackCatImg from '../assets/images/jetpack_cat_1782351734489.jpg';

export const CUSTOM_HERO_PORTRAITS: Record<string, string> = {
  emre: emreImg,
  shion: shionImg,
  sierra: sierraImg,
  mizuki: mizukiImg,
  wuyang: wuyangImg,
  anran: anranImg,
  vendetta: vendettaImg,
  jetpack_cat: jetpackCatImg,
};

export function getHeroPortraitUrl(heroId: string): string {
  if (CUSTOM_HERO_PORTRAITS[heroId]) {
    return CUSTOM_HERO_PORTRAITS[heroId];
  }
  const overfastId = heroId === 'soldier76' ? 'soldier-76' : heroId;
  return `https://overfast-api.tekrop.fr/static/heroes/${overfastId}/portrait.png`;
}

export interface ExtendedGeneralInfo {
  nombre_real: string;
  edad: number;
  nacionalidad: string;
  afiliacion: string;
  altura_cm: number;
}

export interface BaseStats {
  vida: number;
  armadura: number;
  escudo: number;
  vida_total: number;
  velocidad_movimiento: number;
}

export interface MainWeapon {
  nombre: string;
  tipo: string;
  danio_por_disparo: number;
  disparos_por_segundo: number;
  municion: number | string;
  alcance_efectivo_metros: number;
  recarga_segundos: number;
  dps_maximo: number;
}

export interface ExtendedAbility {
  nombre: string;
  tecla: string;
  descripcion: string;
  enfriamiento_segundos?: number;
  cargas?: number;
}

export interface UltimateAbility {
  nombre: string;
  descripcion: string;
  danio_maximo?: number;
  radio_explosion_metros?: number;
  costo_ultimate?: number;
}

export interface AdvancedStats {
  dps_teorico: number;
  movilidad: number;
  supervivencia: number;
  dificultad_mecanica: number;
  control_masas: number;
  alcance: string;
}

export interface ExtendedData {
  nombre: string;
  rol: string;
  dificultad: number;
  informacion_general: ExtendedGeneralInfo;
  estadisticas_base: BaseStats;
  arma_principal: MainWeapon;
  habilidades: ExtendedAbility[];
  habilidad_ultima: UltimateAbility;
  estadisticas_avanzadas: AdvancedStats;
  fortalezas: string[];
  debilidades: string[];
  sinergias: string[];
  contra: string[];
  mapas_recomendados: string[];
}

export interface Ability {
  name: string;
  description: string;
  type: 'Ataque principal' | 'Habilidad 1' | 'Habilidad 2' | 'Habilidad 3' | 'Pasiva' | 'Habilidad definitiva';
  cooldown?: string;
}

export interface Hero {
  id: string;
  name: string;
  role: 'Tanque' | 'Daño' | 'Apoyo';
  nationality: string;
  age: string;
  affiliation: string;
  difficulty: 1 | 2 | 3; // 1 to 3 stars
  image: string; // We can use neat SVG backgrounds or beautiful geometric icons, plus descriptions
  
  // Stats
  hp: number;
  armor: number;
  shields: number;
  dps: number;
  range: string; // Corto, Medio, Largo
  speed: string; // e.g. "5.5 m/s"
  winRate: number; // percentage
  pickRate: number; // percentage

  // Abilities
  abilities: Ability[];

  // Strengths
  bestMatchups: string[];
  synergies: string[];
  recommendedMaps: string[];

  // Weaknesses
  counters: string[];
  weakPoints: string[];
  tipsToDefeat: string[];

  // Extended (provided by user for advanced stats visualization)
  extended?: ExtendedData;
  color?: string;
}

export interface MapData {
  id: string;
  name: string;
  type: 'Control' | 'Escolta' | 'Híbrido' | 'Avance' | 'Flashpoint' | 'Clash';
  location: string;
  description: string;
  image: string;
  designType: string;
  keyFeatures: string;
  recommendedHeroes: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Actualización' | 'Guía' | 'Comunidad' | 'Esports';
  date: string;
  summary: string;
  content: string;
  author: string;
  readTime: string;
}

export interface HeroColor {
  hex: string;
  gradient: string;
  text: string;
  bg: string;
}

export const HERO_COLORS: Record<string, HeroColor> = {
  // Tanques
  reinhardt: { hex: '#94a3b8', gradient: 'from-slate-500 to-slate-700', text: 'text-slate-400', bg: 'bg-slate-500/10' },
  dva: { hex: '#f472b6', gradient: 'from-pink-400 to-pink-600', text: 'text-pink-400', bg: 'bg-pink-500/10' },
  sigma: { hex: '#64748b', gradient: 'from-slate-600 to-zinc-800', text: 'text-slate-300', bg: 'bg-slate-500/10' },
  winston: { hex: '#3b82f6', gradient: 'from-blue-500 to-indigo-700', text: 'text-blue-400', bg: 'bg-blue-500/10' },
  domina: { hex: '#a855f7', gradient: 'from-purple-500 to-indigo-800', text: 'text-purple-400', bg: 'bg-purple-500/10' },
  doomfist: { hex: '#ef4444', gradient: 'from-red-600 to-zinc-900', text: 'text-red-400', bg: 'bg-red-500/10' },
  hazard: { hex: '#f97316', gradient: 'from-orange-500 to-yellow-600', text: 'text-orange-400', bg: 'bg-orange-500/10' },
  junker_queen: { hex: '#06b6d4', gradient: 'from-teal-500 to-cyan-700', text: 'text-teal-400', bg: 'bg-teal-500/10' },
  mauga: { hex: '#ef4444', gradient: 'from-red-500 to-orange-600', text: 'text-red-400', bg: 'bg-red-500/10' },
  orisa: { hex: '#10b981', gradient: 'from-green-500 to-emerald-700', text: 'text-green-400', bg: 'bg-green-500/10' },
  ramattra: { hex: '#a855f7', gradient: 'from-purple-600 to-zinc-800', text: 'text-purple-400', bg: 'bg-purple-500/10' },
  roadhog: { hex: '#f97316', gradient: 'from-amber-600 to-yellow-800', text: 'text-amber-400', bg: 'bg-amber-500/10' },
  wrecking_ball: { hex: '#eab308', gradient: 'from-yellow-500 to-amber-700', text: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  zarya: { hex: '#ec4899', gradient: 'from-pink-500 to-purple-600', text: 'text-pink-400', bg: 'bg-pink-500/10' },

  // Daño
  tracer: { hex: '#f97316', gradient: 'from-orange-400 to-yellow-500', text: 'text-orange-400', bg: 'bg-orange-500/10' },
  genji: { hex: '#84cc16', gradient: 'from-lime-400 to-emerald-600', text: 'text-lime-400', bg: 'bg-lime-500/10' },
  soldier76: { hex: '#3b82f6', gradient: 'from-blue-600 to-red-600', text: 'text-blue-400', bg: 'bg-blue-500/10' },
  sojourn: { hex: '#06b6d4', gradient: 'from-cyan-500 to-blue-600', text: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  ashe: { hex: '#cbd5e1', gradient: 'from-zinc-500 to-zinc-800', text: 'text-zinc-400', bg: 'bg-zinc-500/10' },
  bastion: { hex: '#475569', gradient: 'from-zinc-600 to-emerald-800', text: 'text-zinc-400', bg: 'bg-zinc-500/10' },
  cassidy: { hex: '#ef4444', gradient: 'from-red-600 to-amber-800', text: 'text-red-400', bg: 'bg-red-500/10' },
  echo: { hex: '#38bdf8', gradient: 'from-cyan-300 to-blue-500', text: 'text-cyan-300', bg: 'bg-cyan-500/10' },
  freja: { hex: '#2dd4bf', gradient: 'from-teal-400 to-blue-500', text: 'text-teal-400', bg: 'bg-teal-500/10' },
  hanzo: { hex: '#1d4ed8', gradient: 'from-blue-700 to-slate-800', text: 'text-blue-500', bg: 'bg-blue-500/10' },
  junkrat: { hex: '#eab308', gradient: 'from-yellow-500 to-orange-700', text: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  mei: { hex: '#3b82f6', gradient: 'from-sky-400 to-blue-500', text: 'text-sky-400', bg: 'bg-sky-500/10' },
  pharah: { hex: '#1d4ed8', gradient: 'from-blue-600 to-indigo-800', text: 'text-blue-400', bg: 'bg-blue-500/10' },
  reaper: { hex: '#090d16', gradient: 'from-zinc-800 to-black', text: 'text-zinc-500', bg: 'bg-zinc-500/10' },
  sombra: { hex: '#a855f7', gradient: 'from-purple-500 to-fuchsia-700', text: 'text-purple-400', bg: 'bg-purple-500/10' },
  symmetra: { hex: '#2dd4bf', gradient: 'from-cyan-400 to-teal-600', text: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  torbjorn: { hex: '#ea580c', gradient: 'from-orange-600 to-red-700', text: 'text-orange-400', bg: 'bg-orange-500/10' },
  venture: { hex: '#d97706', gradient: 'from-amber-600 to-yellow-800', text: 'text-amber-400', bg: 'bg-amber-500/10' },
  widowmaker: { hex: '#4f46e5', gradient: 'from-indigo-600 to-purple-900', text: 'text-indigo-400', bg: 'bg-indigo-500/10' },

  // Apoyo
  kiriko: { hex: '#f472b6', gradient: 'from-pink-500 to-indigo-600', text: 'text-pink-400', bg: 'bg-pink-500/10' },
  ana: { hex: '#1e3a8a', gradient: 'from-indigo-700 to-slate-800', text: 'text-indigo-400', bg: 'bg-indigo-500/10' },
  mercy: { hex: '#fde047', gradient: 'from-amber-300 to-yellow-500', text: 'text-amber-400', bg: 'bg-yellow-500/10' },
  lucio: { hex: '#22c55e', gradient: 'from-green-400 to-emerald-600', text: 'text-green-400', bg: 'bg-green-500/10' },
  baptiste: { hex: '#14b8a6', gradient: 'from-teal-500 to-emerald-700', text: 'text-teal-400', bg: 'bg-teal-500/10' },
  brigitte: { hex: '#f97316', gradient: 'from-orange-500 to-amber-700', text: 'text-orange-400', bg: 'bg-orange-500/10' },
  illari: { hex: '#eab308', gradient: 'from-yellow-500 to-red-600', text: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  juno: { hex: '#38bdf8', gradient: 'from-sky-400 to-indigo-500', text: 'text-sky-400', bg: 'bg-sky-500/10' },
  lifeweaver: { hex: '#f472b6', gradient: 'from-pink-400 to-rose-600', text: 'text-pink-300', bg: 'bg-pink-500/10' },
  moira: { hex: '#a855f7', gradient: 'from-purple-600 to-yellow-600', text: 'text-purple-400', bg: 'bg-purple-500/10' },
  emre: { hex: '#64748b', gradient: 'from-zinc-500 to-slate-700', text: 'text-zinc-400', bg: 'bg-zinc-500/10' },
  shion: { hex: '#2dd4bf', gradient: 'from-teal-400 to-cyan-600', text: 'text-teal-400', bg: 'bg-teal-500/10' },
  sierra: { hex: '#3b82f6', gradient: 'from-blue-500 to-indigo-700', text: 'text-blue-400', bg: 'bg-blue-500/10' },
  mizuki: { hex: '#38bdf8', gradient: 'from-sky-300 to-blue-600', text: 'text-sky-300', bg: 'bg-sky-500/10' },
  wuyang: { hex: '#10b981', gradient: 'from-emerald-500 to-teal-700', text: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  anran: { hex: '#f43f5e', gradient: 'from-red-500 to-rose-700', text: 'text-red-400', bg: 'bg-red-500/10' },
  vendetta: { hex: '#581c87', gradient: 'from-zinc-900 to-purple-950', text: 'text-purple-500', bg: 'bg-purple-500/10' },
  jetpack_cat: { hex: '#f472b6', gradient: 'from-orange-400 to-pink-500', text: 'text-orange-400', bg: 'bg-orange-500/10' },
};

export function getHeroTheme(hero: Hero | { id: string; role: 'Tanque' | 'Daño' | 'Apoyo' }) {
  const theme = HERO_COLORS[hero.id];
  if (theme) return theme;
  
  // Fallbacks based on role
  switch (hero.role) {
    case 'Tanque':
      return { hex: '#3b82f6', gradient: 'from-blue-500 to-blue-700', text: 'text-blue-400', bg: 'bg-blue-500/10' };
    case 'Daño':
      return { hex: '#f97316', gradient: 'from-orange-500 to-red-600', text: 'text-orange-400', bg: 'bg-orange-500/10' };
    case 'Apoyo':
      return { hex: '#10b981', gradient: 'from-emerald-500 to-emerald-700', text: 'text-emerald-400', bg: 'bg-emerald-500/10' };
    default:
      return { hex: '#f97316', gradient: 'from-orange-500 to-red-600', text: 'text-orange-400', bg: 'bg-orange-500/10' };
  }
}

export const HEROES_DATA: Hero[] = [
  {
    id: "reinhardt",
    name: "Reinhardt",
    role: "Tanque",
    nationality: "Alemán",
    age: "61",
    affiliation: "Overwatch (Anteriormente)",
    difficulty: 1,
    image: "🛡️",
    hp: 350,
    armor: 300,
    shields: 0,
    dps: 100,
    range: "Corto",
    speed: "5.5 m/s",
    winRate: 51.8,
    pickRate: 6.4,
    abilities: [
      { name: "Rocket Hammer", description: "Martillo a reacción cuerpo a cuerpo que inflige daño continuo en un arco amplio.", type: "Ataque principal" },
      { name: "Charge", description: "Embiste hacia adelante, atrapando a un enemigo y estrellándolo contra una pared.", type: "Habilidad 1", cooldown: "7s" },
      { name: "Fire Strike", description: "Lanza un proyectil de fuego ardiente que atraviesa a todos los enemigos.", type: "Habilidad 2", cooldown: "6s" },
      { name: "Barrier Field", description: "Despliega un gran escudo de energía frontal que absorbe daño masivo.", type: "Habilidad 3", cooldown: "Recarga" },
      { name: "Earthshatter", description: "Golpea el suelo con su martillo, derribando e infligiendo daño a todos los enemigos en un cono frontal.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Zarya", "Sigma", "Soldado: 76"],
    synergies: ["Lúcio", "Ana", "Brigitte"],
    recommendedMaps: ["King's Row", "Dorado", "Lijiang Tower"],
    counters: ["Reaper", "Bastion", "Pharah", "Sombra"],
    weakPoints: ["Poca movilidad", "Vulnerable por la espalda cuando sostiene el escudo", "Nulo rango de ataque directo fuera de Fire Strike"],
    tipsToDefeat: ["Ataca desde múltiples ángulos para romper su cobertura de escudo.", "Usa héroes voladores como Pharah o Echo para atacarlo desde arriba.", "Hackéalo con Sombra para desactivar su escudo al instante."]
  },
  {
    id: "dva",
    name: "D.Va",
    role: "Tanque",
    nationality: "Coreana",
    age: "21",
    affiliation: "MEKA",
    difficulty: 2,
    image: "🐰",
    hp: 325,
    armor: 325,
    shields: 0,
    dps: 146,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 52.4,
    pickRate: 5.8,
    abilities: [
      { name: "Fusion Cannons", description: "Cañones dobles rotativos que infligen daño continuo a corta distancia sin recargar.", type: "Ataque principal" },
      { name: "Boosters", description: "Vuela en la dirección a la que apunta, permitiendo saltar obstáculos y embestir enemigos.", type: "Habilidad 1", cooldown: "4s" },
      { name: "Defense Matrix", description: "Activa un campo frontal que destruye los proyectiles enemigos en el aire.", type: "Habilidad 2", cooldown: "1s (Recarga gradual)" },
      { name: "Micro Missiles", description: "Lanza una ráfaga de pequeños misiles explosivos de gran impacto.", type: "Habilidad 3", cooldown: "8s" },
      { name: "Self-Destruct", description: "Eyecta de su meca y lo configura para que explote, infligiendo daño devastador en un área enorme.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Winston", "Widowmaker", "Pharah"],
    synergies: ["Ana", "Kiriko", "Lúcio"],
    recommendedMaps: ["Gibraltar", "Numbani", "Circuit Royal"],
    counters: ["Zarya", "Symmetra", "Mei", "Roadhog"],
    weakPoints: ["Poco alcance", "Los ataques basados en rayos (Zarya, Symmetra) atraviesan su Defense Matrix", "Punto crítico muy grande en el centro del meca"],
    tipsToDefeat: ["Usa héroes con armas de energía/rayos que ignoren la Matriz de Defensa.", "Atrapa a D.Va fuera de su meca y elimínala antes de que pueda llamar a otro.", "Guarda habilidades de aturdimiento para cuando use sus Retropropulsores."]
  },
  {
    id: "sigma",
    name: "Sigma",
    role: "Tanque",
    nationality: "Neerlandés",
    age: "64",
    affiliation: "Talon (Involuntario)",
    difficulty: 3,
    image: "☄️",
    hp: 375,
    armor: 275,
    shields: 0,
    dps: 110,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 50.9,
    pickRate: 3.9,
    abilities: [
      { name: "Hyperspheres", description: "Lanza dos cargas de gravedad que rebotan en las paredes e implosionan.", type: "Ataque principal" },
      { name: "Experimental Barrier", description: "Envía una pantalla flotante de energía hacia una ubicación seleccionada que puede recuperar.", type: "Habilidad 1", cooldown: "Recarga" },
      { name: "Kinetic Grasp", description: "Detiene los proyectiles enemigos en el aire y los convierte en escudos temporales.", type: "Habilidad 2", cooldown: "12s" },
      { name: "Accretion", description: "Reúne un montón de rocas y escombros y los lanza a un enemigo para derribarlo.", type: "Habilidad 3", cooldown: "10s" },
      { name: "Gravitic Flux", description: "Manipula la gravedad local para elevar a los enemigos por los aires y azotarlos contra el suelo.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Bastion", "Soldado: 76", "Ashe"],
    synergies: ["Baptiste", "Illari", "Ana"],
    recommendedMaps: ["Circuit Royal", "Havana", "Junkertown"],
    counters: ["Sombra", "Symmetra", "Doomfist", "Reinhardt"],
    weakPoints: ["Poca movilidad", "Vulnerable a ataques cuerpo a cuerpo y armas de rayos durante el Kinetic Grasp", "Baja movilidad terrestre"],
    tipsToDefeat: ["Rodéalo o flanquéalo, su barrera solo cubre una dirección a la vez.", "Usa habilidades de control de masas para interrumpir su Agarre Kinético o Flujo Gravitacional.", "Héroes de combate cercano como Reaper pueden destrozarlo si esquivan Acreción."]
  },
  {
    id: "winston",
    name: "Winston",
    role: "Tanque",
    nationality: "Lunar (Horizon)",
    age: "31",
    affiliation: "Overwatch",
    difficulty: 2,
    image: "🦍",
    hp: 350,
    armor: 275,
    shields: 0,
    dps: 75,
    range: "Corto",
    speed: "5.5 m/s",
    winRate: 49.5,
    pickRate: 3.2,
    abilities: [
      { name: "Tesla Cannon", description: "Lanza una corriente eléctrica de corto alcance que golpea a múltiples enemigos u opción de disparo cargado a distancia.", type: "Ataque principal" },
      { name: "Jump Pack", description: "Salta por los aires, infligiendo daño y aturdiendo levemente a los enemigos al aterrizar.", type: "Habilidad 1", cooldown: "5s" },
      { name: "Barrier Projector", description: "Despliega una burbuja de energía esférica que absorbe daño hasta que es destruida.", type: "Habilidad 2", cooldown: "13s" },
      { name: "Primal Rage", description: "Entra en un estado de furia salvaje que restaura e incrementa su vida, dándole golpes cuerpo a cuerpo que repelen enemigos.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Genji", "Widowmaker", "Hanzo", "Zenyatta"],
    synergies: ["Tracer", "Genji", "Ana"],
    recommendedMaps: ["Gibraltar", "Paraíso", "Hollywood"],
    counters: ["Reaper", "Bastion", "Roadhog", "D.Va"],
    weakPoints: ["Daño limitado", "Bajo daño contra objetivos de alta vida o blindaje", "Muy dependiente de la burbuja para sobrevivir en combate"],
    tipsToDefeat: ["Reaper o Roadhog pueden destruir a Winston fácilmente en combate cercano.", "Mantente agrupado; el daño de su Cañón de Tesla es lento contra objetivos curados.", "Destruye su Proyector de Campo rápidamente para dejarlo expuesto."]
  },
  {
    id: "domina",
    name: "Domina",
    role: "Tanque",
    nationality: "Española",
    age: "32",
    affiliation: "Garras de Hierro",
    difficulty: 2,
    image: "⛓️",
    hp: 400,
    armor: 200,
    shields: 0,
    dps: 90,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 50.1,
    pickRate: 2.1,
    abilities: [
      { name: "Látigo de Cadena", description: "Ataca con su látigo de cadena infligiendo daño en un arco frontal.", type: "Ataque principal" },
      { name: "Prisión de Púas", description: "Lanza un cepo al suelo que atrapa e inmoviliza al primer enemigo que lo pise.", type: "Habilidad 1", cooldown: "9s" },
      { name: "Vórtice de Acero", description: "Gira sus cadenas creando un escudo protector que absorbe proyectiles y repele enemigos.", type: "Habilidad 2", cooldown: "10s" },
      { name: "Presencia Imponente", description: "Su sola presencia reduce ligeramente el daño infligido por los enemigos muy cercanos.", type: "Pasiva" },
      { name: "Juicio Absoluto", description: "Lanza cadenas gigantescas en un cono que arrastran a todos los enemigos hacia ella y los azotan contra el suelo.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Tracer", "Genji", "Winston"],
    synergies: ["Ana", "Soldado: 76", "Moira"],
    recommendedMaps: ["Ilios", "King's Row", "Nepal"],
    counters: ["Widowmaker", "Pharah", "Sombra"],
    weakPoints: ["Nula efectividad a larga distancia.", "Baja movilidad fuera de sus habilidades.", "Vulnerable si falla sus cadenas de control."],
    tipsToDefeat: ["Usa personajes aéreos o con alto rango para desgastarla de lejos.", "Interrumpe su Vórtice de Acero con hackeo de Sombra o jabalina de Orisa.", "Espera a que gaste la Prisión de Púas antes de lanzarte cuerpo a cuerpo."]
  },
  {
    id: "doomfist",
    name: "Doomfist",
    role: "Tanque",
    nationality: "Nigeriano",
    age: "45",
    affiliation: "Talon",
    difficulty: 3,
    image: "👊",
    hp: 375,
    armor: 150,
    shields: 0,
    dps: 90,
    range: "Corto",
    speed: "5.5 m/s",
    winRate: 49.8,
    pickRate: 4.2,
    abilities: [
      { name: "Hand Cannon", description: "Dispara metralla de corto alcance desde su mano izquierda.", type: "Ataque principal" },
      { name: "Rocket Punch", description: "Carga hacia adelante y asesta un puñetazo devastador que empuja y aturde enemigos.", type: "Habilidad 1", cooldown: "4s" },
      { name: "Seismic Slam", description: "Salta hacia adelante y golpea el suelo, infligiendo daño y atrayendo enemigos.", type: "Habilidad 2", cooldown: "6s" },
      { name: "Power Block", description: "Se protege con su puño, reduciendo el daño frontal e incrementando el poder de su siguiente Rocket Punch.", type: "Habilidad 3", cooldown: "7s" },
      { name: "Meteor Strike", description: "Salta alto por los aires y aterriza infligiendo un impacto sísmico masivo.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Widowmaker", "Zenyatta", "Ana"],
    synergies: ["Kiriko", "Ana", "Tracer"],
    recommendedMaps: ["Lijiang Tower", "Route 66", "Paraíso"],
    counters: ["Sombra", "Orisa", "Roadhog"],
    weakPoints: ["Difícil de dominar", "Altamente dependiente de sus habilidades para moverse", "Muy vulnerable al control de masas prolongado"],
    tipsToDefeat: ["Hackéalo con Sombra para cortar su movilidad y dejarlo expuesto.", "Usa el gancho de Roadhog o jabalina de Orisa para cancelar su bloqueo.", "Mantente lejos de las paredes para evitar el daño adicional de su Puño Cohete."]
  },
  {
    id: "hazard",
    name: "Hazard",
    role: "Tanque",
    nationality: "Desconocida",
    age: "Desconocida",
    affiliation: "Phreaks",
    difficulty: 2,
    image: "☣️",
    hp: 450,
    armor: 150,
    shields: 0,
    dps: 95,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 51.0,
    pickRate: 3.5,
    abilities: [
      { name: "Disparador de Púas", description: "Dispara espinas biológicas cargadas de ácido que infligen daño persistente.", type: "Ataque principal" },
      { name: "Capa de Espinas", description: "Su cuerpo se llena de espinas ácidas, devolviendo daño cuerpo a cuerpo a los atacantes.", type: "Habilidad 1", cooldown: "8s" },
      { name: "Emboscada Ácida", description: "Se desliza hacia adelante expulsando gas que ralentiza y reduce la curación recibida por los enemigos.", type: "Habilidad 2", cooldown: "11s" },
      { name: "Mutación Reactiva", description: "Genera armadura temporal al absorber daño biológico o químico continuo.", type: "Pasiva" },
      { name: "Erupción de Plasma", description: "Provoca explosiones de ácido volcánico en el suelo que dañan en un área extensa.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Reinhardt", "Winston", "D.Va"],
    synergies: ["Ana", "Lúcio", "Mei"],
    recommendedMaps: ["King's Row", "Nepal", "Esperança"],
    counters: ["Ana", "Widowmaker", "Sigma"],
    weakPoints: ["No tiene defensas de barrera física para proteger a su equipo.", "Sufre enormemente en mapas con largas distancias.", "Vulnerable al anti-curación."],
    tipsToDefeat: ["Usa la granada de Ana para bloquear su regeneración.", "Usa francotiradores para eliminarlo a distancia.", "No inicies peleas cuerpo a cuerpo mientras su Capa de Espinas esté activa."]
  },
  {
    id: "junker_queen",
    name: "Junker Queen",
    role: "Tanque",
    nationality: "Australiana",
    age: "31",
    affiliation: "Junkers",
    difficulty: 2,
    image: "🪓",
    hp: 375,
    armor: 200,
    shields: 0,
    dps: 80,
    range: "Corto",
    speed: "5.5 m/s",
    winRate: 51.5,
    pickRate: 4.1,
    abilities: [
      { name: "Scattergun", description: "Escopeta potente de corta distancia.", type: "Ataque principal" },
      { name: "Jagged Blade", description: "Lanza su cuchillo que puede recuperar manualmente para arrastrar al enemigo golpeado.", type: "Habilidad 1", cooldown: "6s" },
      { name: "Commanding Shout", description: "Otorga velocidad de movimiento y salud extra temporal a aliados cercanos y a sí misma.", type: "Habilidad 2", cooldown: "14s" },
      { name: "Carnage", description: "Golpea con su gran hacha infligiendo sangrado severo a todos los enemigos frente a ella.", type: "Habilidad 3", cooldown: "8s" },
      { name: "Rampage", description: "Carga girando sus armas metálicas, infligiendo sangrado masivo y bloqueando temporalmente la curación enemiga.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Roadhog", "Reinhardt", "Winston"],
    synergies: ["Lúcio", "Brigitte", "Kiriko"],
    recommendedMaps: ["Colosseo", "New Queen Street", "Junkertown"],
    counters: ["Kiriko", "Ana", "Widowmaker"],
    weakPoints: ["Poco alcance", "No posee escudos ni barreras", "Su definitiva se anula totalmente por el Suzu de Kiriko"],
    tipsToDefeat: ["Guarda el Suzu de Kiriko para limpiar el effecto de Masacre.", "Atácala de lejos con francotiradores antes de que se acerque.", "Oblígala a desperdiciar su Grito de Mando antes de iniciar combates grupales."]
  },
  {
    id: "mauga",
    name: "Mauga",
    role: "Tanque",
    nationality: "Samoano",
    age: "37",
    affiliation: "Talon",
    difficulty: 1,
    image: "🌋",
    hp: 350,
    armor: 300,
    shields: 0,
    dps: 200,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 50.8,
    pickRate: 4.9,
    abilities: [
      { name: "Cha-Cha y Gunny", description: "Dos ametralladoras gigantes: 'Gunny' causa quemaduras y 'Cha-Cha' asesta golpes críticos a enemigos en llamas.", type: "Ataque principal" },
      { name: "Overrun", description: "Carga de frente de forma imparable, asestando un pisotón destructor que aturde.", type: "Habilidad 1", cooldown: "6s" },
      { name: "Cardiac Overdrive", description: "Otorga curación por daño infligido y reducción de daño a Mauga y a sus aliados cercanos.", type: "Habilidad 2", cooldown: "12s" },
      { name: "Cage Fight", description: "Crea una barrera cilíndrica gigante que encierra a enemigos con Mauga, dándole munición infinita.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Roadhog", "Winston", "Orisa"],
    synergies: ["Ana", "Kiriko", "Baptiste"],
    recommendedMaps: ["Dorado", "Samoa", "King's Row"],
    counters: ["Ana", "Sigma", "D.Va"],
    weakPoints: ["Objetivo grande", "Hitbox masiva fácil de golpear", "Extremadamente dependiente de disparar para mantenerse con vida"],
    tipsToDefeat: ["Usa la granada de Ana cuando active Sobrecarga Cardíaca para dejarlo sin sustento.", "Utiliza el escudo de Sigma o Matriz de D.Va para anular sus balas.", "No te agrupes estrechamente para no facilitarle el daño crítico."]
  },
  {
    id: "orisa",
    name: "Orisa",
    role: "Tanque",
    nationality: "Numbaniana",
    age: "1",
    affiliation: "Defensora de Numbani",
    difficulty: 2,
    image: "🤖",
    hp: 325,
    armor: 300,
    shields: 0,
    dps: 130,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 50.3,
    pickRate: 4.5,
    abilities: [
      { name: "Augmented Fusion Driver", description: "Cañón automático de energía de disparo sostenido que funciona con un sistema de calor.", type: "Ataque principal" },
      { name: "Fortify", description: "Reduce el daño recibido, otorga salud temporal y la hace inmune a cualquier control de masas.", type: "Habilidad 1", cooldown: "12s" },
      { name: "Javelin Spin", description: "Bloquea proyectiles frontales, empuja enemigos y gana velocidad de movimiento.", type: "Habilidad 2", cooldown: "8s" },
      { name: "Energy Javelin", description: "Lanza una jabalina que aturde, empuja e interrumpe habilidades enemigas.", type: "Habilidad 3", cooldown: "6s" },
      { name: "Terra Surge", description: "Atrae a los enemigos cercanos, se fortifica y carga un golpe de energía sísmica devastador.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Doomfist", "Reinhardt", "Junker Queen"],
    synergies: ["Baptiste", "Illari", "Ana"],
    recommendedMaps: ["Ilios", "Lijiang Tower", "Route 66"],
    counters: ["Zarya", "Sigma", "Symmetra"],
    weakPoints: ["Movilidad limitada", "No tiene barreras fijas para proteger a aliados lejanos", "Cabeza muy grande fácil de disparar"],
    tipsToDefeat: ["Espera a que termine su Fortificación antes de tirarle habilidades de control.", "Usa a Zarya para ignorar por completo su Giro de Jabalina con el rayo.", "Mantente alejado de los abismos para que no te empuje con su jabalina."]
  },
  {
    id: "ramattra",
    name: "Ramattra",
    role: "Tanque",
    nationality: "Ómnica (Nepal)",
    age: "28",
    affiliation: "Sector Nulo",
    difficulty: 2,
    image: "💜",
    hp: 300,
    armor: 300,
    shields: 0,
    dps: 125,
    range: "Medio-Largo",
    speed: "5.5 m/s",
    winRate: 51.4,
    pickRate: 4.3,
    abilities: [
      { name: "Void Accelerator", description: "Dispara un haz continuo de proyectiles de energía de vacío.", type: "Ataque principal" },
      { name: "Nemesis Form", description: "Se transforma en un gigante de asalto cuerpo a cuerpo, ganando armadura y poderosos ataques que atraviesan escudos.", type: "Habilidad 1", cooldown: "8s" },
      { name: "Void Barrier", description: "Crea una barrera temporal de alta energía en una ubicación seleccionada.", type: "Habilidad 2", cooldown: "13s" },
      { name: "Ravenous Vortex", description: "Lanza una esfera de gravedad que ralentiza y jala hacia el suelo a los enemigos.", type: "Habilidad 3", cooldown: "12s" },
      { name: "Annihilation", description: "Entra en Forma Némesis y libera un enjambre de energía constante que drena la vida de los enemigos cercanos.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Reinhardt", "Winston", "Pharah"],
    synergies: ["Lúcio", "Ana", "Kiriko"],
    recommendedMaps: ["King's Row", "Suravasa", "Midtown"],
    counters: ["Orisa", "Roadhog", "Ana"],
    weakPoints: ["Depende de la forma Némesis", "Forma ómnica normal frágil y poco móvil", "La barrera tiene una duración extremadamente corta"],
    tipsToDefeat: ["Aléjate rápidamente para romper la conexión de su Aniquilación.", "Usa el empuje de Orisa para mantenerlo alejado en su Forma Némesis.", "Atrácalo cuando esté en forma ómnica normal."]
  },
  {
    id: "roadhog",
    name: "Roadhog",
    role: "Tanque",
    nationality: "Australiano",
    age: "50",
    affiliation: "Junkers (Anteriormente)",
    difficulty: 1,
    image: "🐷",
    hp: 700,
    armor: 0,
    shields: 0,
    dps: 150,
    range: "Corto",
    speed: "5.5 m/s",
    winRate: 49.2,
    pickRate: 3.6,
    abilities: [
      { name: "Scrap Gun", description: "Escopeta de metralla de corto alcance y ráfagas concentradas.", type: "Ataque principal" },
      { name: "Chain Hook", description: "Lanza una cadena para enganchar y arrastrar a un enemigo directamente hacia él.", type: "Habilidad 1", cooldown: "6s" },
      { name: "Take a Breather", description: "Sana un gran porcentaje de su salud máxima y reduce el daño recibido temporalmente.", type: "Habilidad 2", cooldown: "Recarga gradual" },
      { name: "Pig Pen", description: "Lanza una trampa oculta que ralentiza e inflige daño persistente en el tiempo.", type: "Habilidad 3", cooldown: "10s" },
      { name: "Whole Hog", description: "Acopla un cargador de metralla automático para empujar y dañar enemigos constantemente.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Doomfist", "Winston", "Tracer"],
    synergies: ["Kiriko", "Ana", "Juno"],
    recommendedMaps: ["Ilios (Pozo)", "Nepal", "Junkertown"],
    counters: ["Ana", "Reinhardt", "Sigma"],
    weakPoints: ["Sin movilidad", "No posee escudos ni armadura, por lo que acumula fácilmente la ultimate enemiga", "Gran tamaño físico"],
    tipsToDefeat: ["Usa la Granada Biótica de Ana para anular su Inhalador por completo.", "Coloca un escudo frontal (Reinhardt, Sigma) para interceptar su Gancho.", "Dispárale desde lejos, ya que su daño decae enormemente a media distancia."]
  },
  {
    id: "wrecking_ball",
    name: "Wrecking Ball",
    role: "Tanque",
    nationality: "Lunar (Horizon)",
    age: "16",
    affiliation: "Chatarreros de Junkertown (Anteriormente)",
    difficulty: 3,
    image: "🐹",
    hp: 475,
    armor: 175,
    shields: 0,
    dps: 125,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 48.7,
    pickRate: 2.1,
    abilities: [
      { name: "Quad Cannons", description: "Ametralladoras automáticas integradas de disparo rápido.", type: "Ataque principal" },
      { name: "Grappling Claw", description: "Lanza un gancho para columpiarse a alta velocidad y embestir enemigos infligiendo daño.", type: "Habilidad 1", cooldown: "5s" },
      { name: "Adaptive Shield", description: "Genera escudos temporales adicionales basados en la cantidad de enemigos cercanos.", type: "Habilidad 2", cooldown: "15s" },
      { name: "Piledriver", description: "Cae con fuerza desde el aire, dañando y lanzando por los aires a los enemigos.", type: "Habilidad 3", cooldown: "8s" },
      { name: "Minefield", description: "Despliega una red de minas flotantes de proximidad de alto daño en un área amplia.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Widowmaker", "Zenyatta", "Hanzo"],
    synergies: ["Tracer", "Sombra", "Kiriko"],
    recommendedMaps: ["Lijiang Tower", "Colosseo", "Gibraltar"],
    counters: ["Sombra", "Mei", "Cassidy"],
    weakPoints: ["Difícil de dominar", "No ofrece protección directa ni escudos para el resto de su equipo", "Altamente vulnerable a efectos de control de masas que frenen su velocidad"],
    tipsToDefeat: ["Usa a Sombra para hackearlo en plena columpiada; perderá todo su impulso y quedará expuesto.", "El muro de hielo de Mei puede obstruir su trayectoria por completo.", "Gasta tus habilidades de aturdimiento cuando se acerque para derribarlo."]
  },
  {
    id: "zarya",
    name: "Zarya",
    role: "Tanque",
    nationality: "Rusa",
    age: "30",
    affiliation: "Fuerzas de Defensa de Rusia",
    difficulty: 2,
    image: "⚛️",
    hp: 225,
    armor: 400,
    shields: 0,
    dps: 95,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 51.2,
    pickRate: 3.8,
    abilities: [
      { name: "Particle Cannon", description: "Dispara un rayo continuo de energía destructiva a corto alcance o bombas de energía a distancia.", type: "Ataque principal" },
      { name: "Particle Barrier", description: "Crea un escudo de energía personal que absorbe el daño y lo convierte en energía para su arma.", type: "Habilidad 1", cooldown: "10s" },
      { name: "Projected Barrier", description: "Crea un escudo protector de partículas sobre un compañero, acumulando energía al absorber daño.", type: "Habilidad 2", cooldown: "10s" },
      { name: "Graviton Surge", description: "Lanza un pozo de gravedad que atrae y aprisiona a todos los enemigos cercanos en un solo punto.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["D.Va", "Sigma", "Orisa"],
    synergies: ["Hanzo", "Genji", "Reaper"],
    recommendedMaps: ["King's Row", "Lijiang Tower", "Nepal"],
    counters: ["Reinhardt", "Widowmaker", "Sombra"],
    weakPoints: ["Movilidad limitada", "Muy dependiente de cargar energía con sus burbujas para hacer daño significativo", "Sin burbujas activas, es el tanque más frágil del juego"],
    tipsToDefeat: ["No dispares a sus barreras (burbujas) a menos de que estés seguro de eliminarla de inmediato; esto solo incrementará su daño.", "Espera a que use ambas cargas de barrera para atacarla con todo tu equipo.", "Usa a Reinhardt para bloquear su rayo y mantener la distancia corporal."]
  },
  {
    id: "tracer",
    name: "Tracer",
    role: "Daño",
    nationality: "Británica",
    age: "28",
    affiliation: "Overwatch",
    difficulty: 3,
    image: "⚡",
    hp: 175,
    armor: 0,
    shields: 0,
    dps: 220,
    range: "Corto",
    speed: "6.0 m/s",
    winRate: 53.1,
    pickRate: 6.8,
    abilities: [
      { name: "Pistolas de Pulsos", description: "Pistolas duales de disparo rápido que causan estragos a corta distancia.", type: "Ataque principal" },
      { name: "Traslación", description: "Se teletransporta horizontalmente unos metros en la dirección en la que se mueve. Almacena hasta 3 cargas.", type: "Habilidad 1", cooldown: "3s por carga" },
      { name: "Regresión", description: "Viaja en el tiempo unos segundos atrás, restaurando su posición y salud a ese momento.", type: "Habilidad 2", cooldown: "13s" },
      { name: "Sifón Temporal", description: "La velocidad de movimiento base de Tracer es un 10% superior a la normal.", type: "Pasiva" },
      { name: "Bomba de Pulsos", description: "Lanza un explosivo adhesivo que se pega a cualquier superficie o enemigo e inflige daño devastador.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Zenyatta", "Bastion", "Orisa"],
    synergies: ["Winston", "Sombra", "Kiriko"],
    recommendedMaps: ["King's Row", "Lijiang Tower", "Ilios"],
    counters: ["Cassidy", "Torbjörn", "Sombra", "Kiriko"],
    weakPoints: ["La vida más baja del juego (175 HP), cualquier disparo a la cabeza preciso o habilidad explosiva puede volverla vulnerable.", "Rango de efectividad muy corto debido a la dispersión de balas.", "Muy vulnerable si se queda sin cargas de Traslación."],
    tipsToDefeat: ["Usa la granada de Cassidy o las torretas de Torbjörn para limitar su movilidad.", "Fuerza su 'Regresión' antes de gastar habilidades importantes en ella.", "Presta atención al sonido de sus traslaciones para predecir hacia dónde irá."],
    extended: {
      nombre: "Tracer",
      rol: "Daño",
      dificultad: 2,
      informacion_general: {
        nombre_real: "Lena Oxton",
        edad: 28,
        nacionalidad: "Reino Unido",
        afiliacion: "Overwatch",
        altura_cm: 162
      },
      estadisticas_base: {
        vida: 175,
        armadura: 0,
        escudo: 0,
        vida_total: 175,
        velocidad_movimiento: 5.5
      },
      arma_principal: {
        nombre: "Pistolas de Pulso",
        tipo: "Automática",
        danio_por_disparo: 6,
        disparos_por_segundo: 20,
        municion: 40,
        alcance_efectivo_metros: 13,
        recarga_segundos: 1.15,
        dps_maximo: 240
      },
      habilidades: [
        {
          nombre: "Destello",
          tecla: "Shift",
          descripcion: "Se desplaza rápidamente en la dirección del movimiento.",
          enfriamiento_segundos: 3,
          cargas: 3
        },
        {
          nombre: "Regresión",
          tecla: "E",
          descripcion: "Retrocede en el tiempo recuperando vida y posición anteriores.",
          enfriamiento_segundos: 13
        }
      ],
      habilidad_ultima: {
        nombre: "Bomba de Pulso",
        descripcion: "Lanza una bomba adhesiva explosiva.",
        danio_maximo: 350,
        radio_explosion_metros: 3,
        costo_ultimate: 1260
      },
      estadisticas_avanzadas: {
        dps_teorico: 240,
        movilidad: 10,
        supervivencia: 6,
        dificultad_mecanica: 8,
        control_masas: 1,
        alcance: "Corto"
      },
      fortalezas: [
        "Alta movilidad",
        "Excelente contra supports",
        "Gran capacidad de flanqueo"
      ],
      debilidades: [
        "Muy poca vida",
        "Difícil de dominar",
        "Débil contra control de masas"
      ],
      sinergias: [
        "Winston",
        "Zenyatta",
        "Ana"
      ],
      contra: [
        "Widowmaker",
        "Ana",
        "Cassidy"
      ],
      mapas_recomendados: [
        "King's Row",
        "Dorado",
        "Route 66"
      ]
    }
  },
  {
    id: "genji",
    name: "Genji",
    role: "Daño",
    nationality: "Japonés",
    age: "37",
    affiliation: "Clan Shimada (Anteriormente)",
    difficulty: 3,
    image: "🥷",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 110,
    range: "Corto-Medio",
    speed: "6.0 m/s",
    winRate: 50.2,
    pickRate: 5.1,
    abilities: [
      { name: "Shuriken", description: "Lanza tres shurikens en línea recta o en un arco horizontal abanicado.", type: "Ataque principal" },
      { name: "Desvío", description: "Refleja proyectiles enemigos con su espada, enviándolos de vuelta a sus atacantes.", type: "Habilidad 1", cooldown: "8s" },
      { name: "Corte Veloz", description: "Embestida rápida hacia adelante infligiendo daño. Matar a un enemigo restablece instantáneamente su enfriamiento.", type: "Habilidad 2", cooldown: "8s" },
      { name: "Ciberagilidad", description: "Permite escalar paredes y realizar un doble salto en el aire de forma pasiva.", type: "Pasiva" },
      { name: "Hoja del Dragón", description: "Desenvaina su espada mística infligiendo golpes letales cuerpo a cuerpo por un tiempo limitado.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Widowmaker", "Bastion", "Mercy"],
    synergies: ["Ana", "Winston", "Zenyatta"],
    recommendedMaps: ["Hanamura", "Nepal", "Route 66"],
    counters: ["Mei", "Zarya", "Symmetra", "Winston", "Moira"],
    weakPoints: ["No puede desviar ataques basados en rayos (Zarya, Mei, Winston, Symmetra).", "Requiere una gran precisión y reflejos para ser efectivo.", "Muy vulnerable tras usar el Corte Veloz si no logra una baja."],
    tipsToDefeat: ["Usa héroes con armas de rayos o congelación para ignorar su habilidad de Desvío.", "Espera a que use su Desvío antes de lanzarle habilidades de gran daño.", "Si usa Hoja del Dragón, contrarréstalo con la Trascendencia de Zenyatta o la Barrera de Sonido de Lúcio."]
  },
  {
    id: "soldier76",
    name: "Soldado: 76",
    role: "Daño",
    nationality: "Estadounidense",
    age: "Desconocida",
    affiliation: "Overwatch (Anteriormente)",
    difficulty: 1,
    image: "🔫",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 160,
    range: "Medio-Largo",
    speed: "5.5 m/s",
    winRate: 50.5,
    pickRate: 4.8,
    abilities: [
      { name: "Rifle de Pulsos Pesado", description: "Rifle automático totalmente estable y preciso a media distancia.", type: "Ataque principal" },
      { name: "Sprint", description: "Aumenta significativamente su velocidad de movimiento mientras corre hacia adelante.", type: "Habilidad 1", cooldown: "Sin enfriamiento" },
      { name: "Campo Biótico", description: "Despliega un emisor en el suelo que sana a Soldado: 76 y a sus aliados dentro del área.", type: "Habilidad 2", cooldown: "15s" },
      { name: "Cohetes Hélice", description: "Lanza una ráfaga de tres cohetes pequeños que explotan al impactar, causando un gran daño en área.", type: "Pasiva", cooldown: "6s" },
      { name: "Visor Táctico", description: "Fija su mira láser en los enemigos en pantalla, guiando de manera automática todos sus disparos.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Pharah", "Mercy", "Doomfist"],
    synergies: ["Mercy", "Ana", "Reinhardt"],
    recommendedMaps: ["Route 66", "Watchpoint: Gibraltar", "Colosseo"],
    counters: ["Sigma", "Widowmaker", "Genji", "D.Va"],
    weakPoints: ["Daño sostenido que puede verse superado por ráfagas de curación masivas.", "Su Visor Táctico no inflige daño extra a la cabeza.", "Fácilmente bloqueable por barreras y coberturas."],
    tipsToDefeat: ["Usa escudos (Sigma, Reinhardt) para anular por completo su Visor Táctico.", "Widowmaker o Hanzo pueden eliminarlo fácilmente a larga distancia antes de que él se acerque.", "Oblígalo a salir de su Campo Biótico con habilidades de desplazamiento."]
  },
  {
    id: "sojourn",
    name: "Sojourn",
    role: "Daño",
    nationality: "Canadiense",
    age: "40+",
    affiliation: "Overwatch",
    difficulty: 2,
    image: "🦾",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 150,
    range: "Medio-Largo",
    speed: "5.5 m/s",
    winRate: 51.2,
    pickRate: 4.5,
    abilities: [
      { name: "Cañón de Riel", description: "Disparo automático continuo que genera energía acumulable para lanzar un potente disparo secundario de riel.", type: "Ataque principal" },
      { name: "Deslizamiento de Poder", description: "Se desliza rápidamente por el suelo y puede dar un gran salto de altura en cualquier momento.", type: "Habilidad 1", cooldown: "6s" },
      { name: "Disparo de Conmoción", description: "Lanza un campo de energía que ralentiza y daña a los enemigos atrapados dentro de él.", type: "Habilidad 2", cooldown: "15s" },
      { name: "Óptica Avanzada", description: "La precisión del disparo de riel aumenta de forma pasiva cuando se desliza.", type: "Pasiva" },
      { name: "Sobrecarga", description: "La energía de su Cañón de Riel se recarga automáticamente de forma ultra rápida por un breve periodo.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Roadhog", "Bastion", "Torbjörn"],
    synergies: ["Mercy", "Sigma", "Ana"],
    recommendedMaps: ["New Queen Street", "Esperança", "Midtown"],
    counters: ["Widowmaker", "Genji", "D.Va", "Winston"],
    weakPoints: ["Requiere excelente puntería para asestar el disparo secundario cargado (riel).", "El Disparo de Conmoción tiene un enfriamiento prolongado.", "Su supervivencia depende de la habilidad de deslizamiento."],
    tipsToDefeat: ["Usa la Matriz de Defensa de D.Va para tragar su disparo cargado de riel.", "Esquiva su Disparo de Conmoción de inmediato para no volverte un blanco fácil.", "Presiónala en combate cerrado donde su rifle automático tiene menor ventaja que escopetas."]
  },
  {
    id: "ashe",
    name: "Ashe",
    role: "Daño",
    nationality: "Estadounidense",
    age: "41",
    affiliation: "Banda Deadlock",
    difficulty: 2,
    image: "🤠",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 140,
    range: "Largo",
    speed: "5.5 m/s",
    winRate: 50.8,
    pickRate: 3.9,
    abilities: [
      { name: "Víbora", description: "Fusil semiautomático de disparo rápido sin mira, o lento y de alto daño al usar la mira.", type: "Ataque principal" },
      { name: "Dinamita", description: "Lanza un explosivo que detona tras un breve retardo o al dispararle, aplicando daño de fuego continuo.", type: "Habilidad 1", cooldown: "12s" },
      { name: "Recortada", description: "Dispara un tiro de escopeta de corto alcance que empuja a los enemigos y a Ashe hacia atrás.", type: "Habilidad 2", cooldown: "10s" },
      { name: "Recarga por Bala", description: "Recarga su rifle bala por bala individualmente, permitiendo interrumpirla para disparar.", type: "Pasiva" },
      { name: "B.O.B.", description: "Invoca a su fiel mayordomo ómnico, quien arremete de frente lanzando enemigos por el aire y disparando con su brazo cañón.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Pharah", "Mercy", "Widowmaker"],
    synergies: ["Mercy", "Sigma", "Ana"],
    recommendedMaps: ["Route 66", "Dorado", "Eichenwalde"],
    counters: ["Genji", "Tracer", "Widowmaker", "Sombra"],
    weakPoints: ["Recarga sumamente lenta si vacía todo el cargador.", "Poca movilidad vertical fuera del impulso de la Recortada.", "Vulnerable a flanqueos rápidos."],
    tipsToDefeat: ["Atácala cuando sepas que usó su Recortada para que no pueda escapar.", "Usa a Genji para desviar su Dinamita de vuelta.", "Un francotirador como Widowmaker tiene ventaja a distancias extremas."]
  },
  {
    id: "bastion",
    name: "Bastion",
    role: "Daño",
    nationality: "Desconocida",
    age: "32",
    affiliation: "Ninguna",
    difficulty: 1,
    image: "🤖",
    hp: 225,
    armor: 100,
    shields: 0,
    dps: 300,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 49.5,
    pickRate: 2.3,
    abilities: [
      { name: "Configuración: Reconocimiento", description: "Modo móvil equipado con un fusil automático preciso a media distancia.", type: "Ataque principal" },
      { name: "Granada Táctica A-36", description: "Dispara una granada rebotadora que se adhiere a superficies o enemigos y explota.", type: "Habilidad 1", cooldown: "8s" },
      { name: "Configuración: Asalto", description: "Se transforma en un tanque de asalto con una ametralladora rotativa devastadora de munición infinita.", type: "Habilidad 2", cooldown: "12s" },
      { name: "Acorazado", description: "Reduce el daño recibido un 20% de forma pasiva mientras está transformado en Modo Asalto.", type: "Pasiva" },
      { name: "Configuración: Artillería", description: "Se ancla al suelo para disparar tres proyectiles de artillería masivos sobre zonas seleccionadas del mapa.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Reinhardt", "Winston", "Doomfist"],
    synergies: ["Sigma", "Baptiste", "Mei"],
    recommendedMaps: ["Junkertown", "Havana", "Circuit Royal"],
    counters: ["Genji", "Sigma", "Sombra", "Hanzo"],
    weakPoints: ["Hitbox masiva que lo hace sumamente fácil de impactar.", "Movilidad muy reducida durante la configuración de Asalto.", "Fácilmente contrarrestado por habilidades de mitigación."],
    tipsToDefeat: ["Espera a que termine su Modo Asalto (dura 6s) antes de entablar un combate directo.", "Usa el Desvío de Genji para reflejar su torrente de balas.", "Hackéalo con Sombra para obligarlo a salir de Modo Asalto de inmediato."]
  },
  {
    id: "cassidy",
    name: "Cassidy",
    role: "Daño",
    nationality: "Estadounidense",
    age: "40",
    affiliation: "Overwatch (Anteriormente)",
    difficulty: 2,
    image: "🤠",
    hp: 275,
    armor: 0,
    shields: 0,
    dps: 140,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 50.1,
    pickRate: 4.6,
    abilities: [
      { name: "Pacificador", description: "Revólver de gran calibre. Puede disparar tiros precisos o vaciar todo el tambor rápidamente.", type: "Ataque principal" },
      { name: "Evasión", description: "Da una voltereta rápida en la dirección del movimiento, recargando instantáneamente el Pacificador.", type: "Habilidad 1", cooldown: "6s" },
      { name: "Granada Magnética", description: "Lanza una granada que busca objetivos cercanos, se adhiere e impide el uso de habilidades de movilidad.", type: "Habilidad 2", cooldown: "12s" },
      { name: "Paso de Combate", description: "Reduce el daño recibido durante la voltereta de Evasión de forma pasiva.", type: "Pasiva" },
      { name: "Sin Perdón", description: "Fija la mira en los enemigos visibles y dispara ráfagas letales automáticas con daño acumulativo.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Tracer", "Genji", "Pharah", "Sombra"],
    synergies: ["Lúcio", "Baptiste", "Reinhardt"],
    recommendedMaps: ["Lijiang Tower", "King's Row", "Nepal"],
    counters: ["Widowmaker", "Hanzo", "Sigma", "D.Va"],
    weakPoints: ["No tiene movilidad vertical ni velocidad prolongada.", "Rango de daño efectivo decae significativamente a larga distancia.", "Su ultimate lo hace extremadamente lento y vulnerable."],
    tipsToDefeat: ["Mantente alejado del rango de su Granada Magnética si usas héroes móviles.", "Usa la Matriz de D.Va para tragarte su 'Sin Perdón' por completo.", "Elimínalo de lejos usando personajes de larga distancia como Hanzo o Widowmaker."]
  },
  {
    id: "echo",
    name: "Echo",
    role: "Daño",
    nationality: "Creada en Suiza",
    age: "14",
    affiliation: "Overwatch",
    difficulty: 3,
    image: "🦋",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 150,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 51.2,
    pickRate: 2.5,
    abilities: [
      { name: "Disparo de Triángulo", description: "Dispara tres proyectiles de energía simultáneos en un patrón triangular.", type: "Ataque principal" },
      { name: "Vuelo", description: "Se impulsa rápidamente hacia adelante y puede planear y volar libremente por el aire durante unos segundos.", type: "Habilidad 1", cooldown: "6s" },
      { name: "Haz de Enfoque", description: "Canaliza un rayo de energía continuo que inflige daño masivo a objetivos con menos de la mitad de su vida.", type: "Habilidad 2", cooldown: "8s" },
      { name: "Planeo Estático", description: "Planea lentamente al caer en el aire de forma pasiva.", type: "Pasiva" },
      { name: "Duplicado", description: "Copia a un héroe enemigo seleccionado, obteniendo sus habilidades y una generación de su habilidad definitiva extremadamente rápida.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Bastion", "Reinhardt", "Junkrat"],
    synergies: ["Mercy", "Ana", "Winston"],
    recommendedMaps: ["Paraíso", "Numbani", "Oasis"],
    counters: ["Soldado: 76", "Cassidy", "Ashe", "Widowmaker"],
    weakPoints: ["Vulnerable a personajes de disparo instantáneo cuando vuela alto.", "Requiere una ejecución mecánica impecable para maximizar su daño.", "Hitbox de wings ancha en vuelo."],
    tipsToDefeat: ["Usa hitscans para derribarla mientras vuela.", "Aléjate si estás a mitad de salud para evitar el daño letal de su Haz de Enfoque.", "Si duplica a alguien, concéntrate en destruirla rápidamente para obligarla a volver a su forma normal."]
  },
  {
    id: "freja",
    name: "Freja",
    role: "Daño",
    nationality: "Sueca",
    age: "24",
    affiliation: "Gremio de Hierro",
    difficulty: 2,
    image: "⚡",
    hp: 200,
    armor: 50,
    shields: 0,
    dps: 130,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 50.4,
    pickRate: 2.8,
    abilities: [
      { name: "Lanza Rúnica", description: "Lanza proyectiles de energía rúnica que explotan al impactar e infligen daño por vibración.", type: "Ataque principal" },
      { name: "Trampa de Hielo", description: "Lanza una runa congelante al suelo que detona ralentizando y revelando la posición de los enemigos cercanos.", type: "Habilidad 1", cooldown: "9s" },
      { name: "Carga de Escarcha", description: "Se desliza velozmente infundiendo su arma con hielo, congelando el suelo a su paso para aumentar la velocidad de sus aliados.", type: "Habilidad 2", cooldown: "10s" },
      { name: "Voluntad de Hierro", description: "Al infligir daño crítico, regenera una pequeña porción de su armadura de forma pasiva.", type: "Pasiva" },
      { name: "Tormenta de Valquiria", description: "Invoca una tormenta de ventisca helada a su alrededor que inflige daño continuo y congela por completo a los enemigos tras 2 segundos.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Doomfist", "Tracer", "Winston"],
    synergies: ["Reinhardt", "Mei", "Ana"],
    recommendedMaps: ["Monasterio Shambali", "Nepal", "Volskaya Industries"],
    counters: ["Pharah", "Widowmaker", "Kiriko"],
    weakPoints: ["Poca efectividad aérea o a distancias extremas.", "Su definitiva puede ser anulada por efectos de inmunidad o limpieza.", "Movilidad limitada fuera de su deslizamiento de escarcha."],
    tipsToDefeat: ["Usa personajes con vuelo para atacarla desde zonas donde sus trampas no tengan alcance.", "Usa el Suzu de Kiriko para limpiar la congelación de su Tormenta de Valquiria.", "Gasta tus recursos de aturdimiento cuando intente usar la Carga de Escarcha."]
  },
  {
    id: "hanzo",
    name: "Hanzo",
    role: "Daño",
    nationality: "Japonés",
    age: "40",
    affiliation: "Clan Shimada (Anteriormente)",
    difficulty: 3,
    image: "🏹",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 125,
    range: "Largo",
    speed: "5.5 m/s",
    winRate: 49.3,
    pickRate: 3.5,
    abilities: [
      { name: "Arco de Tormenta", description: "Carga e impacta flechas de gran alcance que pueden infligir daño crítico devastador a la cabeza.", type: "Ataque principal" },
      { name: "Flecha de Sonar", description: "Dispara una flecha que contiene un rastreador sónico, revelando la silueta de los enemigos en el área a través de las paredes.", type: "Habilidad 1", cooldown: "12s" },
      { name: "Flecha de Tormenta", description: "Dispara rápidamente hasta 5 flechas consecutivas con daño reducido pero recarga instantánea.", type: "Habilidad 2", cooldown: "10s" },
      { name: "Zancada / Escalada", description: "Permite dar un doble salto horizontal en el aire o escalar superficies verticales de forma pasiva.", type: "Pasiva" },
      { name: "Ataque del Dragón", description: "Dispara una flecha que convoca a dos espíritus de dragones gigantescos que atraviesan paredes e infligen daño masivo continuo.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Bastion", "Widowmaker", "Zenyatta"],
    synergies: ["Zarya", "Sigma", "Mercy"],
    recommendedMaps: ["Hanamura", "King's Row", "Rialto"],
    counters: ["Genji", "Tracer", "Winston", "D.Va"],
    weakPoints: ["Altamente dependiente de la puntería y predicción de proyectiles.", "No tiene armas automáticas ni daño de ráfaga sencillo a quemarropa sin Flecha de Tormenta.", "Vulnerable a flanqueos agresivos coordinados."],
    tipsToDefeat: ["Muévete de forma impredecible para dificultar su puntería con proyectiles.", "Usa la Matriz de D.Va o el Desvío de Genji para bloquear su flecha inicial de ultimate.", "Atácalo de cerca cuando sepas que su Flecha de Tormenta está en enfriamiento."]
  },
  {
    id: "junkrat",
    name: "Junkrat",
    role: "Daño",
    nationality: "Australiano",
    age: "27",
    affiliation: "Junkers (Anteriormente)",
    difficulty: 1,
    image: "💣",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 130,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 50.7,
    pickRate: 3.1,
    abilities: [
      { name: "Lanzagranadas de Desguace", description: "Lanza granadas rebotadoras de alto impacto que explotan al impactar enemigos o tras un breve periodo.", type: "Ataque principal" },
      { name: "Mina de Conmoción", description: "Lanza una mina explosiva remota que empuja a los enemigos y a Junkrat por los aires sin causarle daño propio.", type: "Habilidad 1", cooldown: "8s (2 cargas)" },
      { name: "Trampa para Osos", description: "Lanza una trampa dentada de metal que atrapa, daña e inmoviliza por completo al enemigo que la pise.", type: "Habilidad 2", cooldown: "10s" },
      { name: "Caos Total", description: "Inmune a su propio daño de explosiones. Al morir, suelta un puñado de granadas activas que explotan instantáneamente.", type: "Pasiva" },
      { name: "Rueda Explosiva", description: "Despliega una bomba neumática teledirigida que puede trepar paredes y detonarse manualmente para causar daño crítico masivo.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Reinhardt", "Orisa", "Bastion"],
    synergies: ["Roadhog", "Mercy", "Mei"],
    recommendedMaps: ["Lijiang Tower", "King's Row", "Nepal"],
    counters: ["Pharah", "Echo", "Widowmaker", "Ashe"],
    weakPoints: ["Poca precisión de proyectiles a larga distancia.", "Fácilmente contrarrestado por personajes voladores fuera de su alcance vertical.", "La Rueda Explosiva puede ser destruida en el aire si los enemigos le disparan."],
    tipsToDefeat: ["No pases por pasillos estrechos o esquinas ciegas donde pueda spamear granadas.", "Destruye su Rueda Explosiva a distancia antes de que se acerque a tu equipo.", "Aléjate de su cadáver de inmediato para evitar morir por las granadas de Caos Total."]
  },
  {
    id: "mei",
    name: "Mei",
    role: "Daño",
    nationality: "China",
    age: "31",
    affiliation: "Overwatch (Anteriormente)",
    difficulty: 2,
    image: "❄️",
    hp: 275,
    armor: 0,
    shields: 0,
    dps: 100,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 51.0,
    pickRate: 2.6,
    abilities: [
      { name: "Pistola Endotérmica", description: "Dispara un chorro de escarcha congelante de corto alcance que ralentiza enemigos, o carámbanos de hielo a distancia.", type: "Ataque principal" },
      { name: "Criocongelación", description: "Se encierra en un bloque de hielo sólido, sanándose a sí misma y volviéndose invulnerable por unos segundos.", type: "Habilidad 1", cooldown: "12s" },
      { name: "Muro de Hielo", description: "Crea una gran barrera de hielo estructurada que obstruye el movimiento, bloquea ataques y corta líneas de visión.", type: "Habilidad 2", cooldown: "12s" },
      { name: "Capa Térmica", description: "La ralentización de su disparo endotérmico permanece un 15% más de tiempo de forma pasiva.", type: "Pasiva" },
      { name: "Ventisca", description: "Lanza un dron climatológico que desata una tormenta de nieve en un área gigante, ralentizando y congelando a los enemigos atrapados.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Reinhardt", "Winston", "D.Va", "Genji"],
    synergies: ["Reinhardt", "Ana", "Lúcio"],
    recommendedMaps: ["Lijiang Tower", "King's Row", "Nepal"],
    counters: ["Pharah", "Echo", "Widowmaker", "Reaper"],
    weakPoints: ["Bajo daño sostenido por segundo en comparación con otros DPS.", "No tiene habilidades de movilidad para escapar rápidamente.", "Su Muro de Hielo puede perjudicar a aliados si se coloca incorrectamente."],
    tipsToDefeat: ["Usa a Pharah o Echo para atacarla desde los cielos de forma totalmente segura.", "Rompé un fragmento de su Muro de Hielo concentrando fuego rápido en una sola columna.", "Espera a que use su Criocongelación antes de lanzarle ultimates de ráfaga."]
  },
  {
    id: "pharah",
    name: "Pharah",
    role: "Daño",
    nationality: "Egipcia",
    age: "34",
    affiliation: "Helix Security International",
    difficulty: 1,
    image: "🚀",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 120,
    range: "Largo",
    speed: "5.5 m/s",
    winRate: 51.5,
    pickRate: 3.3,
    abilities: [
      { name: "Lanzacohetes Falcon", description: "Dispara cohetes de gran calibre que infligen un daño directo masivo y daño por explosión colateral.", type: "Ataque principal" },
      { name: "Propulsores de Salto", description: "Se eleva rápidamente hacia los cielos, ganando altitud extrema de manera instantánea.", type: "Habilidad 1", cooldown: "10s" },
      { name: "Disparo de Conmoción", description: "Dispara un misil secundario que empuja violentamente hacia atrás a los enemigos y a Pharah.", type: "Habilidad 2", cooldown: "9s" },
      { name: "Flotadores a Reacción", description: "Permiten mantenerse planeando en el aire de forma pasiva consumiendo combustible recargable.", type: "Pasiva" },
      { name: "Bombardeo", description: "Se suspende en el aire inmóvil para lanzar una ráfaga masiva y devastadora de mini-cohetes continuos.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Reinhardt", "Junkrat", "Mei", "Brigitte"],
    synergies: ["Mercy", "Ana", "Winston"],
    recommendedMaps: ["Ilios", "Lijiang Tower", "Oasis"],
    counters: ["Widowmaker", "Ashe", "Soldado: 76", "Cassidy"],
    weakPoints: ["Extremadamente vulnerable a personajes 'hitscan' aéreos.", "Su definitiva la deja totalmente estática e indefensa en el aire.", "El daño de sus cohetes puede herirla si explotan muy cerca."],
    tipsToDefeat: ["Cambia a un héroe hitscan para derribarla con disparos directos.", "Dispara a Pharah de inmediato cuando escuches '¡Justicia lluviosa...!' para cancelarla rápidamente.", "Ignora los cohetes esquivando de lado en lugar de correr hacia atrás."]
  },
  {
    id: "reaper",
    name: "Reaper",
    role: "Daño",
    nationality: "Estadounidense",
    age: "58",
    affiliation: "Talon",
    difficulty: 1,
    image: "💀",
    hp: 300,
    armor: 0,
    shields: 0,
    dps: 200,
    range: "Corto",
    speed: "5.5 m/s",
    winRate: 50.2,
    pickRate: 3.4,
    abilities: [
      { name: "Escopetas de Fuego Infernal", description: "Escopetas duales devastadoras a corta distancia de disparo continuo.", type: "Ataque principal" },
      { name: "Forma de Espectro", description: "Se convierte en una sombra incorpórea e invulnerable, ganando velocidad e inmunidad temporal.", type: "Habilidad 1", cooldown: "8s" },
      { name: "Paso de las Sombras", description: "Se teletransporta directamente a una ubicación seleccionada dentro de su línea de visión.", type: "Habilidad 2", cooldown: "10s" },
      { name: "Segador", description: "Sana de forma pasiva un 35% del daño infligido a enemigos con sus escopetas.", type: "Pasiva" },
      { name: "Espiral de Muerte", description: "Gira velozmente sobre su eje disparando escopetazos masivos a todos los enemigos a su alrededor.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Winston", "Roadhog", "Reinhardt", "Mauga"],
    synergies: ["Lúcio", "Ana", "Zarya"],
    recommendedMaps: ["Lijiang Tower", "Nepal", "King's Row"],
    counters: ["Pharah", "Widowmaker", "Cassidy", "Ana"],
    weakPoints: ["Prácticamente inútil a media o larga distancia debido a la dispersión de balas.", "Su teletransporte emite un sonido sumamente fuerte, alertando de flanqueos.", "Vulnerable a aturdimientos que interrumpan su definitiva."],
    tipsToDefeat: ["Mantén la distancia; si Reaper no puede acercarse, su daño decae drásticamente.", "Usa el dardo sedante de Ana o la jabalina de Orisa para cancelarle la Espiral de Muerte al instante.", "Presta atención a los sonidos ambientales para predecir si intenta teletransportarse a la retaguardia."]
  },
  {
    id: "sombra",
    name: "Sombra",
    role: "Daño",
    nationality: "Mexicana",
    age: "32",
    affiliation: "Talon",
    difficulty: 3,
    image: "👾",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 120,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 49.6,
    pickRate: 3.8,
    abilities: [
      { name: "Pistola Metralleta", description: "Arma automática de fuego rápido eficaz a distancias cortas y medias.", type: "Ataque principal" },
      { name: "Hackeo", description: "Hackea a un enemigo para interrumpir habilidades y bloquear su uso brevemente, o inhabilita paquetes de salud.", type: "Habilidad 1", cooldown: "6s" },
      { name: "Translocador", description: "Lanza una baliza de teletransporte a la cual se transporta instantáneamente al activarse.", type: "Habilidad 2", cooldown: "5s" },
      { name: "Camuflaje Activo", description: "Se vuelve invisible automáticamente de forma pasiva fuera de combate. Detecta enemigos heridos a través de paredes.", type: "Pasiva" },
      { name: "PEM", description: "Libera una descarga eléctrica masiva que hackea a todos los enemigos en área y destruye sus barreras y escudos.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Winston", "Sigma", "Doomfist", "Zenyatta"],
    synergies: ["Tracer", "Winston", "D.Va"],
    recommendedMaps: ["Colosseo", "Route 66", "Esperança"],
    counters: ["Cassidy", "Torbjörn", "Mei", "Hanzo"],
    weakPoints: ["Poco daño inicial si no hackea o infecta a su objetivo.", "El camuflaje se cancela instantáneamente al recibir cualquier daño por mínimo que sea.", "Altamente dependiente de coordinar peleas con su equipo."],
    tipsToDefeat: ["Dispara ráfagas de cobertura ciegas para detectar su invisibilidad.", "Coloca torretas para vigilar la retaguardia de tus sanadores automáticamente.", "Mantente agrupado; Sombra se especializa en asesinar objetivos aislados y heridos."]
  },
  {
    id: "symmetra",
    name: "Symmetra",
    role: "Daño",
    nationality: "India",
    age: "30",
    affiliation: "Corporación Vishkar",
    difficulty: 2,
    image: "💠",
    hp: 125,
    armor: 0,
    shields: 125,
    dps: 180,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 51.8,
    pickRate: 2.2,
    abilities: [
      { name: "Proyector de Fotones", description: "Emite un rayo de energía continua cuyo daño aumenta al impactar barreras u objetivos, o esferas explosivas cargadas.", type: "Ataque principal" },
      { name: "Torretas Centinelas", description: "Lanza hasta 3 pequeñas torretas flotantes que se adhieren a paredes e infligen daño continuo y ralentización constante.", type: "Habilidad 1", cooldown: "10s" },
      { name: "Teletransportador", description: "Crea dos portales de teletransporte temporales que permiten a Symmetra y a sus aliados cruzar distancias al instante.", type: "Habilidad 2", cooldown: "12s" },
      { name: "Consumo Fotónico", description: "Disparar su rayo continuo contra escudos o barreras físicas regenera munición de forma pasiva.", type: "Pasiva" },
      { name: "Barrera de Fotones", description: "Despliega una pared de energía colosal e indestructible que atraviesa todo el mapa, absorbiendo daño ilimitado.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["D.Va", "Sigma", "Orisa", "Reinhardt"],
    synergies: ["Reinhardt", "Mei", "Baptiste"],
    recommendedMaps: ["Lijiang Tower", "Oasis", "Nepal"],
    counters: ["Pharah", "Winston", "Widowmaker", "Reaper"],
    weakPoints: ["El rayo requiere cargarse para ser realmente destructivo.", "No posee habilidades de escape terrestre rápido directas.", "Fácilmente contrarrestada a distancias muy largas."],
    tipsToDefeat: ["Destruye sus Torretas Centinelas inmediatamente.", "No dejes que use sus escudos para recargar munición de forma gratuita.", "Usa a Winston para destruir su nido de torretas en un abrir y cerrar de ojos con el Cañón de Tesla."]
  },
  {
    id: "torbjorn",
    name: "Torbjörn",
    role: "Daño",
    nationality: "Sueco",
    age: "59",
    affiliation: "Overwatch (Anteriormente)",
    difficulty: 2,
    image: "🔨",
    hp: 225,
    armor: 50,
    shields: 0,
    dps: 140,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 52.1,
    pickRate: 2.7,
    abilities: [
      { name: "Remachadora / Martillo", description: "Dispara remaches incandescentes de largo alcance, metralla caliente a corta distancia, o ataca con su martillo de forja.", type: "Ataque principal" },
      { name: "Desplegar Torreta", description: "Lanza una torreta automática que se construye sola y dispara constantemente a los enemigos visibles en su rango.", type: "Habilidad 1", cooldown: "12s" },
      { name: "Sobrecarga", description: "Adquiere armadura temporal, mayor velocidad de ataque, recarga rápida y velocidad de movimiento por unos segundos.", type: "Habilidad 2", cooldown: "10s" },
      { name: "Ingeniería de Combate", description: "Golpear su propia torreta activa con el Martillo de Forja regenera de forma pasiva su salud perdida.", type: "Pasiva" },
      { name: "Núcleo de Lava", description: "Dispara charcos de metal fundido incandescente que dañan severamente en un área e infligen daño masivo adicional a armaduras.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Tracer", "Genji", "Sombra"],
    synergies: ["Orisa", "Sigma", "Ana"],
    recommendedMaps: ["Hollywood", "Numbani", "Rialto"],
    counters: ["Hanzo", "Widowmaker", "Pharah", "Soldado: 76"],
    weakPoints: ["Hitbox de cabeza y cuerpo ancha y redonda.", "Muy dependiente de la torreta para controlar flancos traseros.", "Movilidad limitada sin la Sobrecarga activa."],
    tipsToDefeat: ["Elimina su torreta desde una distancia segura utilizando francotiradores o proyectiles de largo alcance.", "No inicies una pelea cara a cara cuando active la Sobrecarga; espera a que el efecto pase.", "Evita pisar los charcos naranjas de su Núcleo de Lava."]
  },
  {
    id: "venture",
    name: "Venture",
    role: "Daño",
    nationality: "Canadiense",
    age: "26",
    affiliation: "Sociedad de Arqueología Wayfinder",
    difficulty: 2,
    image: "⛏️",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 115,
    range: "Corto",
    speed: "5.5 m/s",
    winRate: 51.0,
    pickRate: 3.0,
    abilities: [
      { name: "Excavadora Inteligente", description: "Dispara cargas sísmicas inestables que estallan a corta distancia infligiendo daño explosivo.", type: "Ataque principal" },
      { name: "Enterrarse", description: "Se sumerge bajo el suelo volviéndose invulnerable, emergiendo con un salto potente de alto daño sísmico.", type: "Habilidad 1", cooldown: "8s" },
      { name: "Embestida de Taladro", description: "Arremete hacia adelante taladrando enemigos, infligiendo daño y apartándolos a su paso.", type: "Habilidad 2", cooldown: "8s" },
      { name: "Determinación", description: "Usar sus habilidades otorga escudos temporales adicionales de forma pasiva.", type: "Pasiva" },
      { name: "Conmoción Tectónica", description: "Dispara ondas de choque terrestres masivas en línea recta que causan gran daño a todos los enemigos en el suelo.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Widowmaker", "Zenyatta", "Ana"],
    synergies: ["Winston", "Lúcio", "Kiriko"],
    recommendedMaps: ["Paraíso", "Eichenwalde", "Suravasa"],
    counters: ["Pharah", "Echo", "Roadhog", "Cassidy"],
    weakPoints: ["Rango de ataque muy corto.", "Fácilmente castigado al emerger de Enterrarse si está rodeado.", "Vulnerable a héroes aéreos."],
    tipsToDefeat: ["Mantén el terreno elevado donde no pueda alcanzarte fácilmente con Enterrarse.", "Usa a Pharah o Echo para anular por completo su letalidad terrestre.", "Espera a que use su Embestida de Taladro para perseguirlo e interceptarlo."]
  },
  {
    id: "widowmaker",
    name: "Widowmaker",
    role: "Daño",
    nationality: "Francesa",
    age: "35",
    affiliation: "Talon",
    difficulty: 3,
    image: "🕷️",
    hp: 200,
    armor: 0,
    shields: 0,
    dps: 120,
    range: "Largo",
    speed: "5.5 m/s",
    winRate: 49.9,
    pickRate: 4.1,
    abilities: [
      { name: "Beso de la Viuda", description: "Rifle de asalto automático de corto alcance, o rifle de francotirador letal cargable con mira telescópica.", type: "Ataque principal" },
      { name: "Arpeo", description: "Lanza un gancho para impulsarse hacia cornisas, techos u obtener ángulos de tiro aéreos.", type: "Habilidad 1", cooldown: "12s" },
      { name: "Mina Venenosa", description: "Adhiere una mina de proximidad que libera un gas venenoso de daño continuo al activarse por enemigos.", type: "Habilidad 2", cooldown: "15s" },
      { name: "Sangre Fría", description: "Los disparos completamente cargados a la cabeza infligen daño crítico multiplicado de forma pasiva.", type: "Pasiva" },
      { name: "Infravisión", description: "Activa su visor de reconocimiento, revelando la silueta y posición exacta de todos los enemigos a todo su equipo.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Pharah", "Zenyatta", "Ana", "Mercy"],
    synergies: ["Mercy", "Sigma", "Winston"],
    recommendedMaps: ["Havana", "Circuit Royal", "Ilios"],
    counters: ["Genji", "Tracer", "Winston", "D.Va", "Sombra"],
    weakPoints: ["Muy baja salud máxima (200 HP).", "Muy vulnerable en distancias cortas y flanqueos.", "Enfriamiento extremadamente largo de su única habilidad de escape."],
    tipsToDefeat: ["Usa coberturas y escudos para moverte libremente fuera de sus líneas de visión.", "Elige flanqueadores veloces como Genji, Winston o Sombra para presionarla de cerca.", "No saltes en líneas rectas predecibles si sabes que te está apuntando."]
  },
  {
    id: "kiriko",
    name: "Kiriko",
    role: "Apoyo",
    nationality: "Japonesa",
    age: "20+",
    affiliation: "Yukai / Clan Yamagami",
    difficulty: 3,
    image: "🦊",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 80,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 52.8,
    pickRate: 7.2,
    abilities: [
      { name: "Ofrenda de Curación (Ofuda)", description: "Lanza talismanes de papel canalizados que buscan aliados y los curan.", type: "Ataque principal" },
      { name: "Paso Rápido", description: "Se teletransporta directamente a través de paredes y obstáculos hacia la ubicación de un aliado.", type: "Habilidad 1", cooldown: "7s" },
      { name: "Suzu de Protección", description: "Lanza una campana protectora que hace a los aliados brevemente invulnerables y los limpia de estados negativos.", type: "Habilidad 2", cooldown: "15s" },
      { name: "Kunai Crítico / Escalada", description: "Lanza kunáis afilados que infligen daño crítico multiplicado (x3) a la cabeza. Además, puede escalar paredes de forma pasiva.", type: "Pasiva" },
      { name: "Marcha del Kitsune", description: "Invoca un espíritu de zorro que crea una senda sagrada que aumenta la velocidad de movimiento, de ataque y reduce enfriamientos de aliados.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Ana", "Junker Queen", "Zenyatta"],
    synergies: ["Reinhardt", "Tracer", "Sojourn"],
    recommendedMaps: ["Shambali Monastery", "Nepal", "Paraíso"],
    counters: ["Winston", "Sombra", "Tracer", "Widowmaker"],
    weakPoints: ["La curación tiene un tiempo de vuelo físico (ofudas viajan despacio).", "El Suzu de Protección tiene un enfriamiento muy largo y debe ser usado con precisión quirúrgica.", "Su daño normal al cuerpo es sumamente bajo."],
    tipsToDefeat: ["Fuerza el uso de su Suzu de Protección con efectos menores antes de lanzar tu habilidad definitiva (como Ventisca o Autodestrucción).", "Flanquéala con Sombra o Tracer para obligarla a teletransportarse y dejar a su equipo sin apoyo.", "Evita enfrentamientos cara a cara estáticos si tiene buena puntería con Kunáis."]
  },
  {
    id: "ana",
    name: "Ana",
    role: "Apoyo",
    nationality: "Egipcia",
    age: "62",
    affiliation: "Overwatch (Anteriormente)",
    difficulty: 3,
    image: "🎯",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 75,
    range: "Largo",
    speed: "5.5 m/s",
    winRate: 51.1,
    pickRate: 7.8,
    abilities: [
      { name: "Rifle Biótico", description: "Dispara dardos que sanan progresivamente a aliados o dañan a enemigos. Zoom disponible.", type: "Ataque principal" },
      { name: "Dardo Sedante", description: "Dispara un proyectil secundario que sume a un enemigo en un profundo sueño temporal.", type: "Habilidad 1", cooldown: "14s" },
      { name: "Granada Biótica", description: "Lanza una granada que cura y potencia la sanación de aliados, mientras impide sanar a los enemigos afectados.", type: "Habilidad 2", cooldown: "12s" },
      { name: "Ojo de Halcón", description: "La velocidad de apuntado con mira se incrementa y la dispersión se reduce a cero de forma pasiva.", type: "Pasiva" },
      { name: "Nanoestimulantes", description: "Potencia temporalmente a un aliado, aumentando su daño infligido y reduciendo notablemente el daño que recibe.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Roadhog", "Mauga", "Zarya"],
    synergies: ["Genji", "Reinhardt", "Soldado: 76"],
    recommendedMaps: ["King's Row", "Dorado", "Route 66"],
    counters: ["Kiriko", "Winston", "Genji", "Tracer"],
    weakPoints: ["No tiene ninguna habilidad de movilidad o escape terrestre.", "Extremadamente vulnerable si falla el Dardo Sedante ante un flanqueador.", "Su granada puede ser limpiada por el Suzu de Kiriko."],
    tipsToDefeat: ["Usa a Kiriko para contrarrestar el anti-heal de su Granada Biótica de forma instantánea.", "Salta sobre ella con Winston o flanquéala con Tracer cuando sepas que usó su Dardo Sedante.", "Coloca barreras entre Ana y su equipo para evitar que los cure desde la distancia."]
  },
  {
    id: "mercy",
    name: "Mercy",
    role: "Apoyo",
    nationality: "Suiza",
    age: "37",
    affiliation: "Overwatch (Anteriormente)",
    difficulty: 1,
    image: "😇",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 100, // Pistol
    range: "Corto-Medio (Sana)",
    speed: "5.5 m/s",
    winRate: 48.9,
    pickRate: 6.1,
    abilities: [
      { name: "Bastón Caduceo / Pistola", description: "Conecta un rayo que cura o potencia el daño de un aliado. Opción de cambiar a una pistola automática ligera.", type: "Ataque principal" },
      { name: "Ángel Guardián", description: "Vuela rápidamente hacia un aliado, permitiendo realizar saltos impulsados en el aire.", type: "Habilidad 1", cooldown: "1.5s" },
      { name: "Resurrección", description: "Revive a un aliado fallecido en su lugar de muerte, restaurándolo con salud completa.", type: "Habilidad 2", cooldown: "30s" },
      { name: "Descenso Angélico / Regeneración", description: "Reduce la velocidad de caída en el aire. Se cura a sí misma de forma automática con el tiempo.", type: "Pasiva" },
      { name: "Valquiria", description: "Obtiene la capacidad de volar libremente; sus rayos curativos y de daño se ramifican hacia múltiples aliados.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Pharah", "Ashe", "Sojourn"],
    synergies: ["Pharah", "Soldado: 76", "Ashe"],
    recommendedMaps: ["Gibraltar", "Ilios", "Oasis"],
    counters: ["Soldado: 76", "Cassidy", "Widowmaker", "Sombra"],
    weakPoints: ["Depende al 100% de la posición y supervivencia de sus aliados para moverse.", "Nula capacidad de defensa propia mientras cura con el bastón.", "La Resurrección la deja casi inmóvil durante 1.7 segundos."],
    tipsToDefeat: ["Elimina a Mercy primero en cualquier combate antes de intentar derrotar a los tanques o atacantes que ella apoya.", "Interrumpe su Resurrección con empujones o aturdimientos; esto pondrá la habilidad en 30s de cooldown.", "Usa personajes tipo hitscan (como Cassidy o Soldado: 76) para derribarla del aire."]
  },
  {
    id: "lucio",
    name: "Lúcio",
    role: "Apoyo",
    nationality: "Brasileño",
    age: "26",
    affiliation: "Overwatch",
    difficulty: 2,
    image: "🐸",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 80,
    range: "Corto-Medio",
    speed: "5.5 m/s (Más con pasiva)",
    winRate: 50.4,
    pickRate: 3.8,
    abilities: [
      { name: "Amplificador Sónico", description: "Lanza ráfagas de 4 proyectiles de sonido o un pulso de sonido secundario (boop) para repeler enemigos.", type: "Ataque principal" },
      { name: "Cambio de Pista", description: "Alterna entre dos canciones: una que cura paulatinamente y otra que aumenta la velocidad de movimiento.", type: "Habilidad 1", cooldown: "Sin CD" },
      { name: "Subir el Volumen", description: "Aumenta significativamente el efecto de la canción actual (curación o velocidad) por unos segundos.", type: "Habilidad 2", cooldown: "12s" },
      { name: "Trotamuros (Wall Ride)", description: "Permite patinar y deslizarse sobre superficies verticales, incrementando su velocidad de forma pasiva.", type: "Pasiva" },
      { name: "Barrera de Sonido", description: "Golpea el suelo con su amplificador, otorgando una cantidad masiva de escudos temporales a todos los aliados cercanos.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Reinhardt", "Junker Queen", "Ramattra"],
    synergies: ["Reinhardt", "Reaper", "Mei"],
    recommendedMaps: ["Ilios (Faro/Pozo)", "Lijiang Tower", "Nepal (Santuario)"],
    counters: ["Sombra", "Cassidy", "Mei", "Moira"],
    weakPoints: ["Curación por segundo base muy baja fuera de 'Subir el Volumen'.", "Debe estar físicamente cerca de su equipo para otorgar beneficios.", "Su Barrera de Sonido puede ser cancelada si es aturdido antes de tocar el suelo."],
    tipsToDefeat: ["Usa el hackeo de Sombra para quitarle instantáneamente los escudos de su Barrera de Sonido y tirarlo de las paredes.", "Evita los bordes de los abismos en mapas como Ilios o Lijiang para que no te tire con su 'boop'.", "Moira o Symmetra pueden rastrearlo fácilmente con su puntería asistida, aunando su esquive de pared."]
  },
  {
    id: "baptiste",
    name: "Baptiste",
    role: "Apoyo",
    nationality: "Haitiano",
    age: "38",
    affiliation: "Overwatch (Anteriormente, Talon)",
    difficulty: 3,
    image: "🩺",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 120,
    range: "Medio-Largo",
    speed: "5.5 m/s",
    winRate: 50.3,
    pickRate: 2.8,
    abilities: [
      { name: "Lanzagranadas Biótico", description: "Dispara ráfagas de tres disparos precisos de daño, o granadas curativas en arco que sanan en área al impactar.", type: "Ataque principal" },
      { name: "Ráfaga Regeneradora", description: "Sana instantáneamente a sí mismo y a aliados cercanos, aplicando sanación en el tiempo adicional. Cura el doble a aliados con baja salud.", type: "Habilidad 1", cooldown: "15s" },
      { name: "Campo de Inmortalidad", description: "Despliega un dispositivo flotante que evita que los aliados dentro de su área mueran, impidiendo que su vida caiga por debajo de un mínimo.", type: "Habilidad 2", cooldown: "25s" },
      { name: "Botas Exo", description: "Cargarse al agacharse permite realizar un supersalto vertical de gran altura pasivamente.", type: "Pasiva" },
      { name: "Matriz de Amplificación", description: "Crea una barrera de energía flotante que duplica el daño y los efectos curativos de los proyectiles aliados que la atraviesan.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Pharah", "Reinhardt", "Soldado: 76"],
    synergies: ["Sigma", "Orisa", "Bastion"],
    recommendedMaps: ["Circuit Royal", "Havana", "King's Row"],
    counters: ["Genji", "Tracer", "Sombra", "D.Va"],
    weakPoints: ["Enfriamiento sumamente largo del Campo de Inmortalidad.", "Muy vulnerable si es flanqueado mientras el Campo de Inmortalidad está en cooldown.", "La curación requiere puntería de proyectil para impactar aliados móviles."],
    tipsToDefeat: ["Destruye el generador del Campo de Inmortalidad inmediatamente antes de gastar ultimates en la zona.", "Fuerza el Campo de Inmortalidad antes de iniciar una pelea de equipo principal.", "Atácala desde ángulos verticales para eludir su Matriz de Amplificación."]
  },
  {
    id: "brigitte",
    name: "Brigitte",
    role: "Apoyo",
    nationality: "Sueca",
    age: "25",
    affiliation: "Overwatch",
    difficulty: 1,
    image: "🦁",
    hp: 200,
    armor: 50,
    shields: 0,
    dps: 80,
    range: "Corto",
    speed: "5.5 m/s",
    winRate: 51.5,
    pickRate: 2.1,
    abilities: [
      { name: "Mangual Propulsado", description: "Arma cuerpo a cuerpo de gran alcance que golpea a múltiples enemigos simultáneamente.", type: "Ataque principal" },
      { name: "Kits de Reparación", description: "Lanza kits de curación teledirigidos a aliados que sanan de forma progresiva en el tiempo.", type: "Habilidad 1", cooldown: "6s (3 cargas)" },
      { name: "Golpe de Escudo", description: "Despliega una barrera de energía personal de 250 HP, permitiendo arremeter hacia adelante para golpear y empujar enemigos.", type: "Habilidad 2", cooldown: "5s" },
      { name: "Inspiración / Latigazo", description: "Golpear enemigos con el Mangual o Latigazo (que repele de lejos) sana de forma pasiva en área a todos los aliados cercanos.", type: "Pasiva" },
      { name: "Formación (Rally)", description: "Brigitte obtiene velocidad de movimiento, armadura adicional para ella, y otorga escudos temporales a aliados cercanos mientras mejora sustancialmente su Escudo Barrera para aturdir.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Tracer", "Genji", "Sombra", "Winston"],
    synergies: ["Ana", "Reinhardt", "Junker Queen"],
    recommendedMaps: ["Lijiang Tower", "Nepal", "Antarctica Peninsula"],
    counters: ["Pharah", "Junkrat", "Widowmaker", "Ramattra"],
    weakPoints: ["Inútil a larga distancia fuera de Latigazo.", "Muy dependiente de activar Inspiración golpeando enemigos para curar sostenidamente.", "Su escudo personal es fácil de romper si se concentra fuego."],
    tipsToDefeat: ["Atácala desde el aire con Pharah o Echo donde no pueda golpearte ni activar Inspiración.", "Mantén las distancias con personajes hitscan de alto calibre.", "Rompe su barrera de escudo de lejos para quitarle su única habilidad de escape e inicio."]
  },
  {
    id: "illari",
    name: "Illari",
    role: "Apoyo",
    nationality: "Peruana",
    age: "18",
    affiliation: "Guerreros del Sol",
    difficulty: 2,
    image: "☀️",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 110,
    range: "Medio-Largo",
    speed: "5.5 m/s",
    winRate: 50.9,
    pickRate: 2.4,
    abilities: [
      { name: "Rifle Solar", description: "Fusil de precisión que inflige daño a distancia si se deja cargar, o dispara un haz de curación continua de corto alcance.", type: "Ataque principal" },
      { name: "Pilón de Sanación", description: "Lanza un pilón que se adhiere a superficies y sana automáticamente al aliado con menos salud en su rango de visión.", type: "Habilidad 1", cooldown: "8s" },
      { name: "Estallido", description: "Se impulsa en cualquier dirección, empujando hacia atrás a los enemigos cercanos. Puede cargarse para saltar más alto.", type: "Habilidad 2", cooldown: "7s" },
      { name: "Reserva Solar", description: "La curación secundaria del rifle y el pilón se recargan automáticamente con energía solar pasivamente.", type: "Pasiva" },
      { name: "Sol Cautivo", description: "Vuela libremente y dispara una gran bola de energía solar que inflige daño e impone 'sol cautivo', ralentizando y detonando si reciben daño suficiente.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Pharah", "Genji", "Mercy"],
    synergies: ["Sigma", "Orisa", "Ramattra"],
    recommendedMaps: ["Esperança", "Runasapi", "Suravasa"],
    counters: ["Sombra", "Winston", "D.Va", "Genji"],
    weakPoints: ["Su capacidad de curación decae drásticamente si destruyen su Pilón de Sanación (CD largo de 12s si se destruye por enemigos).", "Su haz curativo del arma tiene un rango muy limitado y consume energía rápidamente.", "Requiere una gran puntería hitscan para aportar valor real."],
    tipsToDefeat: ["Busca y destruye el Pilón de Sanación en las paredes antes de empezar una pelea directa con sus aliados.", "Hackéala con Sombra o usa la matriz de D.Va para tragar su definitiva Sol Cautivo por completo.", "Presiónala de cerca justo después de que use su Estallido."]
  },
  {
    id: "juno",
    name: "Juno",
    role: "Apoyo",
    nationality: "Marciana",
    age: "19",
    affiliation: "Proyecto de Colonización de Marte",
    difficulty: 2,
    image: "👩‍🚀",
    hp: 100,
    armor: 0,
    shields: 125,
    dps: 100,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 51.2,
    pickRate: 4.5,
    abilities: [
      { name: "Bláster de Pulsos Medusa", description: "Arma de ráfagas automáticas que cura a aliados y daña a enemigos.", type: "Ataque principal" },
      { name: "Misiles Pulsar", description: "Fija la mira sobre aliados y enemigos, disparando misiles homing que curan en el tiempo a aliados y dañan a enemigos.", type: "Habilidad 1", cooldown: "10s" },
      { name: "Anillo de Hipervelocidad", description: "Despliega un anillo tecnológico que otorga un enorme incremento de velocidad de movimiento a todos los aliados que lo atraviesan.", type: "Habilidad 2", cooldown: "15s" },
      { name: "Botas de Deslizamiento", description: "Permiten planear en el aire pulsando saltar, y realizar un impulso horizontal doble pasivamente.", type: "Pasiva" },
      { name: "Rayo Orbital", description: "Invoca un rayo láser colosal desde el espacio que avanza por el terreno, curando masivamente e incrementando el daño de los aliados que estén dentro.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Reinhardt", "Roadhog", "Ana"],
    synergies: ["Winston", "D.Va", "Tracer"],
    recommendedMaps: ["New Queen Street", "Esperança", "Colosseo"],
    counters: ["Cassidy", "Widowmaker", "Sombra", "Ashe"],
    weakPoints: ["Vulnerable en el aire mientras planea lentamente.", "No posee herramientas de auto-sanación inmediata de ráfaga.", "Baja vida máxima (225 HP total) y carece de defensas físicas."],
    tipsToDefeat: ["Usa héroes hitscan (como Widowmaker, Ashe o Cassidy) para derribarla mientras se desplaza en el aire de forma predecible.", "Aléjate de la trayectoria del Rayo Orbital para neutralizar su curación definitiva.", "Asáltala cuando use sus Botas de Deslizamiento y esté en cooldown."]
  },
  {
    id: "lifeweaver",
    name: "Lifeweaver",
    role: "Apoyo",
    nationality: "Tailandés",
    age: "31",
    affiliation: "Archotech (Vishkar)",
    difficulty: 2,
    image: "🌸",
    hp: 175,
    armor: 0,
    shields: 100,
    dps: 110,
    range: "Medio-Largo",
    speed: "5.5 m/s",
    winRate: 49.2,
    pickRate: 2.2,
    abilities: [
      { name: "Flor Curativa / Espinas Vivientes", description: "Carga y lanza flores que sanan a un aliado, o cambia rápidamente a un arma secundaria que dispara ráfagas rápidas de espinas de gran alcance.", type: "Ataque principal" },
      { name: "Plataforma de Pétalo", description: "Lanza una plataforma de pétalos que se eleva por el aire al ser pisada por un héroe aliado o enemigo.", type: "Habilidad 1", cooldown: "12s" },
      { name: "Agarre Salvavidas", description: "Envuelve a un aliado en un capullo protector invulnerable y lo atrae directamente hacia su posición actual.", type: "Habilidad 2", cooldown: "19s" },
      { name: "Paso Regenerador", description: "Se desliza horizontalmente en la dirección del movimiento, sanándose a sí mismo una pequeña porción de vida pasivamente.", type: "Pasiva" },
      { name: "Árbol de la Vida", description: "Planta un árbol luminoso gigante que cura instantáneamente en área a los aliados y realiza pulsos periódicos de sanación, actuando además como cobertura física.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Zenyatta", "Orisa", "Bastion"],
    synergies: ["Reinhardt", "Mauga", "Zarya"],
    recommendedMaps: ["Samoa", "Rialto", "Paraíso"],
    counters: ["Sombra", "Genji", "Tracer", "Winston"],
    weakPoints: ["Hitbox corporal muy grande con pétalos traseros sobresalientes.", "Su daño por segundo requiere cambiar de arma y es difícil de acertar de lejos.", "Tiempos de enfriamiento muy elevados en sus habilidades de utilidad."],
    tipsToDefeat: ["Inicia peleas cuando use su Agarre Salvavidas para que no pueda rescatar a nadie.", "Hackéalo para evitar que escape usando su Plataforma de Pétalo o Paso Regenerador.", "Destruye su Árbol de la Vida concentrando fuego rápido o usando una ultimate destructiva como el PEM de Sombra."]
  },
  {
    id: "moira",
    name: "Moira",
    role: "Apoyo",
    nationality: "Irlandesa",
    age: "50",
    affiliation: "Talon (Anteriormente, Blackwatch)",
    difficulty: 1,
    image: "🧬",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 135,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 50.8,
    pickRate: 4.8,
    abilities: [
      { name: "Rayos Bióticos", description: "Emite energía biótica curativa que consume reservas de energía, o drena la vida de enemigos a media distancia para recargar su energía curativa y sanarse.", type: "Ataque principal" },
      { name: "Orbe Biótico", description: "Lanza un orbe rebotador que puede curar a aliados en su trayectoria, o infligir daño por segundo a enemigos cercanos.", type: "Habilidad 1", cooldown: "8s" },
      { name: "Desvanecerse", description: "Se vuelve invisible, invulnerable y gana velocidad de movimiento masiva, permitiendo escapar de cualquier situación crítica.", type: "Habilidad 2", cooldown: "6s" },
      { name: "Recarga Biótica", description: "Infligir daño con el Rayo Drenador restaura su propia salud y regenera de forma acelerada su reserva de sanación de forma pasiva.", type: "Pasiva" },
      { name: "Coalescencia", description: "Canaliza un haz luminoso biótico de largo alcance que atraviesa escudos, sanando intensamente a los aliados y dañando a los enemigos.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Tracer", "Genji", "Sombra"],
    synergies: ["Reaper", "Winston", "Genji"],
    recommendedMaps: ["Lijiang Tower", "King's Row", "Nepal"],
    counters: ["D.Va", "Sigma", "Widowmaker", "Ana"],
    weakPoints: ["Carece por completo de utilidad defensiva de equipo (como escudos, inmortales, o buffs).", "Rango de curación limitado y requiere gestionar activamente la energía curativa.", "Su orbe biótico puede ser tragado por habilidades de matriz."],
    tipsToDefeat: ["Espera a que use su Desvanecimiento para perseguirla y eliminarla fácilmente.", "Usa a D.Va para tragar sus Orbes Bióticos (de daño o sanación) usando la Matriz de Defensa.", "Lánzale una granada anti-curación de Ana cuando esté agrupada con su equipo."]
  },
  {
    id: "emre",
    name: "Emre",
    role: "Tanque",
    nationality: "Turco",
    age: "42",
    affiliation: "Overwatch",
    difficulty: 2,
    image: "🎖️",
    hp: 350,
    armor: 250,
    shields: 0,
    dps: 100,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 52.8,
    pickRate: 5.1,
    abilities: [
      { name: "Rifle de Choque", description: "Dispara proyectiles cargados de energía de choque que infligen daño y reducen la velocidad del objetivo.", type: "Ataque principal" },
      { name: "Escudo de Fortificación", description: "Despliega una barrera de energía pesada y compacta frente a él.", type: "Habilidad 1", cooldown: "9s" },
      { name: "Carga de Choque", description: "Embiste hacia adelante creando una onda de choque cinética que aturde y repele enemigos.", type: "Habilidad 2", cooldown: "8s" },
      { name: "Entrenamiento de Combate", description: "Otorga resistencia pasiva contra empujes y aumenta la velocidad de movimiento al avanzar hacia el peligro.", type: "Pasiva" },
      { name: "Ataque Coordinado", description: "Emite una señal que otorga un boost de daño y armadura a todos los aliados en un radio de 15 metros.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Reinhardt", "Soldado: 76", "Widowmaker"],
    synergies: ["Ana", "Lúcio", "Tracer"],
    recommendedMaps: ["King's Row", "Nepal", "Havana"],
    counters: ["Sombra", "Symmetra", "Mei", "Reaper"],
    weakPoints: ["Depende enormemente de sus habilidades para mitigar daño masivo.", "Vulnerable a ataques continuos por la espalda.", "Su definitiva requiere coordinación estrecha."],
    tipsToDefeat: ["Fuerza su Escudo de Fortificación y flanquéalo rápidamente.", "Usa a Sombra para hackearlo y anular su capacidad de carga.", "Evita agruparte cuando su carga esté lista."]
  },
  {
    id: "shion",
    name: "Shion",
    role: "Daño",
    nationality: "Japonesa",
    age: "28",
    affiliation: "Clan Shimada",
    difficulty: 3,
    image: "👹",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 130,
    range: "Corto-Medio",
    speed: "6.0 m/s",
    winRate: 51.5,
    pickRate: 3.8,
    abilities: [
      { name: "Katanas de Plasma", description: "Realiza rápidos cortes cuerpo a cuerpo o lanza proyectiles de plasma cortante a media distancia.", type: "Ataque principal" },
      { name: "Espejismo", description: "Se desliza velozmente en una dirección, volviéndose invisible temporalmente y dejando un holograma señuelo que explota si recibe daño.", type: "Habilidad 1", cooldown: "10s" },
      { name: "Pulso Sombrío", description: "Dispara un haz de energía que interrumpe e inhabilita las habilidades del enemigo durante 1.5s.", type: "Habilidad 2", cooldown: "12s" },
      { name: "Agilidad del Demonio", description: "Permite trepar por las paredes de forma similar a Genji o Hanzo pasivamente.", type: "Pasiva" },
      { name: "Ira de Oni", description: "Desenvaina sus espadas duales de plasma pesado, aumentando su velocidad y desatando ráfagas cortantes devastadoras.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Widowmaker", "Zenyatta", "Mercy"],
    synergies: ["Sombra", "Winston", "Kiriko"],
    recommendedMaps: ["Dorado", "Ilios", "Gibraltar"],
    counters: ["Winston", "Brigitte", "Mei", "Zarya"],
    weakPoints: ["Baja salud máxima y alta vulnerabilidad al control de masas.", "Requiere precisión de combate cercano.", "Si falla su Espejismo, queda expuesta sin escape."],
    tipsToDefeat: ["Usa a Winston o Mei para denegar su movilidad.", "No dispares al holograma señuelo para evitar la explosión en área.", "Mantén los ojos abiertos a la distorsión visual de su invisibilidad temporaria."]
  },
  {
    id: "sierra",
    name: "Sierra",
    role: "Daño",
    nationality: "Colombiana",
    age: "26",
    affiliation: "Libertad",
    difficulty: 2,
    image: "🎒",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 125,
    range: "Corto-Medio",
    speed: "5.5 m/s",
    winRate: 50.8,
    pickRate: 3.2,
    abilities: [
      { name: "Lanzallamas de Pulso", description: "Dispara un chorro continuo de llamas de alta temperatura que infligen daño constante y queman en el tiempo.", type: "Ataque principal" },
      { name: "Granada Ígnea", description: "Lanza un dispositivo explosivo que estalla al impacto y crea una zona de fuego ardiente por 5 segundos.", type: "Habilidad 1", cooldown: "8s" },
      { name: "Salto de Propulsión", description: "Se impulsa verticalmente mediante sus retropropulsores de calor, dañando ligeramente a enemigos cercanos al despegar.", type: "Habilidad 2", cooldown: "9s" },
      { name: "Inmunidad Térmica", description: "Reduce el daño sufrido por explosivos o efectos de fuego en un 25% pasivamente.", type: "Pasiva" },
      { name: "Supernova", description: "Sobrecarga sus turbinas térmicas para liberar una ola de calor expansiva que causa un enorme daño por segundo en área.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Mei", "Reinhardt", "Bastion"],
    synergies: ["Zarya", "Orisa", "Moira"],
    recommendedMaps: ["Lijiang Tower", "Nepal", "Samoa"],
    counters: ["D.Va", "Widowmaker", "Ashe", "Sigma"],
    weakPoints: ["Poco efectiva a largas distancias fuera de su granada.", "Su definitiva la mantiene estática y vulnerable.", "Fácilmente bloqueable por la Matriz de Defensa de D.Va."],
    tipsToDefeat: ["Usa a D.Va para devorar sus granadas e ignorar sus chorros de fuego.", "Abátela con héroes de largo rango mientras vuela verticalmente.", "Sal del área ardiente de su Granada Ígnea de inmediato."]
  },
  {
    id: "mizuki",
    name: "Mizuki",
    role: "Apoyo",
    nationality: "Japonesa",
    age: "24",
    affiliation: "Instituto de Tecnología de Tokio",
    difficulty: 2,
    image: "🧪",
    hp: 150,
    armor: 0,
    shields: 100,
    dps: 85,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 51.1,
    pickRate: 4.1,
    abilities: [
      { name: "Pistola de Hidrogel", description: "Dispara ráfagas de gel a presión que curan a aliados o infligen daño cinético a enemigos.", type: "Ataque principal" },
      { name: "Burbuja de Limpieza", description: "Dispara una burbuja de agua purificadora sobre un aliado, eliminando estados alterados y otorgando inmunidad breve.", type: "Habilidad 1", cooldown: "11s" },
      { name: "Ola de Corriente", description: "Golpea el suelo para liberar una ola que empuja a los enemigos y cura instantáneamente a los aliados en su trayectoria.", type: "Habilidad 2", cooldown: "9s" },
      { name: "Fluidez", description: "Al usar habilidades o caminar sobre agua/áreas de gel, obtiene un aumento de velocidad de movimiento del 15% pasivamente.", type: "Pasiva" },
      { name: "Tsunami Sanador", description: "Invoca un torrente gigante de agua curativa que avanza hacia adelante, sanando masivamente a aliados y ralentizando a enemigos.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Junkrat", "Ashe", "Genji"],
    synergies: ["Reinhardt", "Zarya", "Mei"],
    recommendedMaps: ["Ilios", "Rialto", "Suravasa"],
    counters: ["Sombra", "Widowmaker", "D.Va", "Winston"],
    weakPoints: ["Falta de auto-sanación inmediata fuera de la Ola de Corriente.", "La Pistola de Hidrogel tiene proyectiles con caída que requieren anticipar el movimiento.", "Vulnerable al hackeo que cancela su velocidad."],
    tipsToDefeat: ["Hackéala con Sombra para cortar su capacidad de limpieza y velocidad.", "Usa matriz defensiva para tragar sus ráfagas curativas.", "Atácala de lejos donde su Ola de Corriente no pueda alcanzarte."]
  },
  {
    id: "wuyang",
    name: "Wuyang",
    role: "Apoyo",
    nationality: "Chino",
    age: "25",
    affiliation: "Colectivo del Amanecer",
    difficulty: 2,
    image: "☯️",
    hp: 225,
    armor: 0,
    shields: 0,
    dps: 95,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 50.4,
    pickRate: 3.0,
    abilities: [
      { name: "Bláster de Energía Vital", description: "Dispara ráfagas de luz suave que sanan a aliados o infligen daño continuo a enemigos.", type: "Ataque principal" },
      { name: "Escudo de Jade", description: "Otorga un escudo espiritual temporal a un aliado que absorbe daño y previene el primer efecto de control de masas.", type: "Habilidad 1", cooldown: "10s" },
      { name: "Incienso Calmante", description: "Despliega una zona circular de incienso que cura pasivamente a los aliados y reduce la duración de efectos de aturdimiento.", type: "Habilidad 2", cooldown: "14s" },
      { name: "Meditación Activa", description: "Restaura gradualmente su propia salud por segundo si no ha recibido daño en los últimos 3 segundos pasivamente.", type: "Pasiva" },
      { name: "Poder Ancestral", description: "Invoca un majestuoso dragón de jade espiritual que sobrevuela el área, curando masivamente y aumentando la velocidad de todos los aliados.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Reinhardt", "Doomfist", "Ana"],
    synergies: ["Genji", "Winston", "Sigma"],
    recommendedMaps: ["Lijiang Tower", "Nepal", "Antarctica Peninsula"],
    counters: ["Tracer", "Sombra", "Widowmaker", "Hanzo"],
    weakPoints: ["Nula movilidad de escape fuera del posicionamiento.", "Bajo daño sostenido contra tanques.", "Su Escudo de Jade es fácil de destruir si se concentra fuego."],
    tipsToDefeat: ["Usa flanqueadores rápidos como Tracer para presionarlo debido a su baja movilidad.", "Rompe el Escudo de Jade antes de usar habilidades de control de masas contra sus aliados.", "Destruye el quemador de incienso para anular su curación zonal."]
  },
  {
    id: "anran",
    name: "Anran",
    role: "Daño",
    nationality: "China",
    age: "22",
    affiliation: "Independiente",
    difficulty: 2,
    image: "🪁",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 115,
    range: "Medio-Largo",
    speed: "5.5 m/s",
    winRate: 49.7,
    pickRate: 2.8,
    abilities: [
      { name: "Disparador de Micro-Dardos", description: "Dispara ráfagas veloces de micro-dardos mecánicos que infligen daño crítico adicional en la cabeza.", type: "Ataque principal" },
      { name: "Holograma Distractor", description: "Proyecta un holograma en movimiento idéntico a ella para engañar a los enemigos y desviar los disparos.", type: "Habilidad 1", cooldown: "9s" },
      { name: "Sensor de Movimiento", description: "Lanza un dispositivo de escaneo que revela la silueta de los enemigos detrás de paredes en un área.", type: "Habilidad 2", cooldown: "12s" },
      { name: "Agilidad Urbana", description: "Gana un aumento del 20% de velocidad de movimiento temporal al correr cerca de paredes o estructuras pasivamente.", type: "Pasiva" },
      { name: "Tormenta de Agujas", description: "Dispara una ráfaga masiva y veloz de dardos perforantes de plasma en un cono frontal ancho.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Bastion", "Torbjörn", "Hanzo"],
    synergies: ["Sigma", "Orisa", "Zenyatta"],
    recommendedMaps: ["Circuit Royal", "Havana", "Esperança"],
    counters: ["Tracer", "Genji", "Winston", "Sombra"],
    weakPoints: ["Muy vulnerable en combate a corta distancia.", "El holograma es predecible para jugadores experimentados.", "Nula capacidad de auto-sanación."],
    tipsToDefeat: ["Identifica el holograma buscando el patrón de movimiento lineal o la falta de disparos efectivos.", "Inicia peleas directas a corta distancia.", "Destruye su Sensor de Movimiento para mantenerte oculto."]
  },
  {
    id: "vendetta",
    name: "Vendetta",
    role: "Daño",
    nationality: "Italiana",
    age: "29",
    affiliation: "Talon",
    difficulty: 3,
    image: "🦅",
    hp: 250,
    armor: 0,
    shields: 0,
    dps: 140,
    range: "Medio",
    speed: "5.5 m/s",
    winRate: 49.9,
    pickRate: 2.5,
    abilities: [
      { name: "Pistolas de Carga Doble", description: "Pistolas de plasma que disparan ráfagas rápidas de alta cadencia.", type: "Ataque principal" },
      { name: "Gancho de Anclaje", description: "Lanza un cable de tensión para balancearse o trepar velozmente a repisas elevadas.", type: "Habilidad 1", cooldown: "8s" },
      { name: "Granada de Conmocion", description: "Dispara un proyectil explosivo que detona e inflige un breve aturdimiento de 0.5s y empuja a los enemigos.", type: "Habilidad 2", cooldown: "11s" },
      { name: "Sed de Venganza", description: "Pasivamente inflige un 15% de daño adicional contra el último enemigo que la eliminó o eliminó a un aliado cercano.", type: "Pasiva" },
      { name: "Fuego Sin Tregua", description: "Sobrecarga sus pistolas para disparar ráfagas omnidireccionales automáticas ultra velozmente durante 4 segundos.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Widowmaker", "Ashe", "Pharah"],
    synergies: ["Ana", "Winston", "Lúcio"],
    recommendedMaps: ["Gibraltar", "Numbani", "Paraíso"],
    counters: ["D.Va", "Winston", "Cassidy", "Sombra"],
    weakPoints: ["Altamente dependiente de acertar la Granada de Conmocion en duelos directos.", "Baja precisión a largas distancias.", "La definitiva requiere posicionarse en el centro del peligro."],
    tipsToDefeat: ["Usa la jabalina de Orisa o el gancho de Roadhog para interrumpir su Fuego Sin Tregua.", "Mantén los ojos abiertos a la distorsión visual de su invisibilidad temporaria.", "Bloquea su Gancho de Anclaje para denegar su escape vertical."]
  },
  {
    id: "jetpack_cat",
    name: "Jetpack Cat",
    role: "Apoyo",
    nationality: "Sueca",
    age: "5",
    affiliation: "Taller de Torbjörn",
    difficulty: 2,
    image: "🐱",
    hp: 100,
    armor: 50,
    shields: 50,
    dps: 75,
    range: "Corto-Medio",
    speed: "6.0 m/s",
    winRate: 51.3,
    pickRate: 4.8,
    abilities: [
      { name: "Lanzagarra Láser", description: "Dispara pequeños rayos laser continuos de gran alcance que dañan enemigos.", type: "Ataque principal" },
      { name: "Micro-Cohetes Curativos", description: "Lanza una ráfaga de cápsulas curativas teledirigidas que sanan a los aliados con menos salud en el área.", type: "Habilidad 1", cooldown: "7s" },
      { name: "Impulso de Turbina", description: "Activa un chorro de turbina vertical para ascender rápidamente, repeliendo fuertemente a los enemigos debajo de ella.", type: "Habilidad 2", cooldown: "8s" },
      { name: "Agilidad Gatuna", description: "No sufre daño por caídas y tiene una velocidad base superior con excelente control aéreo pasivamente.", type: "Pasiva" },
      { name: "¡Miau-Ataque!", description: "Emite un maullido sónico de alta frecuencia que otorga escudos temporales a los aliados y aturde brevemente a los enemigos en área.", type: "Habilidad definitiva" }
    ],
    bestMatchups: ["Zenyatta", "Reinhardt", "Hanzo"],
    synergies: ["Pharah", "Echo", "Winston"],
    recommendedMaps: ["Nepal", "Ilios", "Dorado"],
    counters: ["Cassidy", "Ashe", "Soldado: 76", "Widowmaker"],
    weakPoints: ["Baja vida de ráfaga y alta vulnerabilidad a disparos hitscan de precisión.", "La curación es intermitente y requiere recarga de habilidad.", "La hitbox pequeña es ágil pero el héroe muere de un golpe a la cabeza de francotiradores."],
    tipsToDefeat: ["Usa héroes hitscan (Ashe, Cassidy, Widowmaker) para derribarla mientras se desplaza por el aire.", "Usa el PEM de Sombra para desactivar instantáneamente su escudo y su jetpack.", "Atrapa al gato tras usar su Impulso de Turbina."]
  }
];

export const MAPS_DATA: MapData[] = [
  // --- Escolta (Escort) ---
  {
    id: "dorado",
    name: "Dorado",
    type: "Escolta",
    location: "Dorado, México",
    description: "Una hermosa noche de festival en la costa mexicana donde el equipo atacante debe guiar un generador de energía hacia la central de LumeriCo.",
    image: "🇲🇽",
    designType: "Mixto",
    keyFeatures: "Muchas rutas alternativas y zonas elevadas",
    recommendedHeroes: ["Widowmaker", "Ashe", "D.Va"]
  },
  {
    id: "havana",
    name: "Havana",
    type: "Escolta",
    location: "La Habana, Cuba",
    description: "Combate por el corazón histórico de Cuba, desde las coloridas calles del casco antiguo hasta las bodegas de ron de Don Rumbotico y un fortín costero.",
    image: "🇨🇺",
    designType: "Largo alcance",
    keyFeatures: "Amplias líneas de visión",
    recommendedHeroes: ["Widowmaker", "Ashe", "Sigma"]
  },
  {
    id: "junkertown",
    name: "Junkertown",
    type: "Escolta",
    location: "Junkertown, Australia",
    description: "Ubicado en el árido desierto australiano, los atacantes deben llevar una carga llena de oro e ideales explosivos directo al trono de la Reina.",
    image: "🇦🇺",
    designType: "Abierto",
    keyFeatures: "Espacios abiertos y numerosos chokepoints",
    recommendedHeroes: ["Sigma", "Hanzo", "Ashe"]
  },
  {
    id: "circuit-royal",
    name: "Circuit Royal",
    type: "Escolta",
    location: "Montecarlo, Mónaco",
    description: "Un glamuroso circuito alpino donde se escolta un prototipo de carreras súper lujoso bajo los resplandecientes edificios de Montecarlo.",
    image: "🇲🇨",
    designType: "Vertical",
    keyFeatures: "Muy favorable para francotiradores",
    recommendedHeroes: ["Widowmaker", "Ashe", "Sigma"]
  },
  {
    id: "rialto",
    name: "Rialto",
    type: "Escolta",
    location: "Venecia, Italia",
    description: "Las calles de Venecia sirven de escenario para un estratégico avance sobre puentes arqueados e impresionantes canales navegables.",
    image: "🇮🇹",
    designType: "Mixto",
    keyFeatures: "Calles estrechas y flanqueos",
    recommendedHeroes: ["Cassidy", "Reinhardt", "Genji"]
  },
  {
    id: "route-66",
    name: "Route 66",
    type: "Escolta",
    location: "Ruta 66, Estados Unidos",
    description: "Un espectacular cañón rocoso desértico donde un descarrilamiento de tren ha dispersado una valiosa carga tecnológica de la banda Deadlock.",
    image: "🇺🇸",
    designType: "Mixto",
    keyFeatures: "Combina espacios abiertos y cerrados",
    recommendedHeroes: ["Soldado: 76", "Cassidy", "Sigma"]
  },
  {
    id: "shambali-monastery",
    name: "Shambali Monastery",
    type: "Escolta",
    location: "Himalayas, Nepal",
    description: "Un escarpado camino ascendente cubierto de nieve en el que se guía un cargamento sagrado hacia la cúspide de un templo espiritual ómnico.",
    image: "🇳🇵",
    designType: "Vertical",
    keyFeatures: "Múltiples desniveles y rutas secundarias",
    recommendedHeroes: ["Winston", "Echo", "Genji"]
  },
  {
    id: "watchpoint-gibraltar",
    name: "Watchpoint: Gibraltar",
    type: "Escolta",
    location: "Gibraltar",
    description: "Una de las estaciones de vigilancia más importantes de Overwatch, enclavada en un peñón rocoso donde se prepara el lanzamiento de un dron satelital.",
    image: "🇬🇮",
    designType: "Muy vertical",
    keyFeatures: "Ideal para composiciones dive",
    recommendedHeroes: ["Winston", "D.Va", "Tracer"]
  },

  // --- Híbrido (Hybrid) ---
  {
    id: "blizzard-world",
    name: "Blizzard World",
    type: "Híbrido",
    location: "California, Estados Unidos",
    description: "Un sensacional parque de diversiones que rinde homenaje absoluto a los universos de Warcraft, StarCraft y Diablo en sus distintas atracciones.",
    image: "🇺🇸",
    designType: "Mixto",
    keyFeatures: "Equilibrado para la mayoría de héroes",
    recommendedHeroes: ["Reinhardt", "Cassidy", "Ana"]
  },
  {
    id: "eichenwalde",
    name: "Eichenwalde",
    type: "Híbrido",
    location: "Selva Negra, Alemania",
    description: "Un pueblo medieval alemán en ruinas dominado por un imponente castillo donde tuvo lugar una legendaria batalla defensiva de los Crusaders.",
    image: "🇩🇪",
    designType: "Mixto",
    keyFeatures: "Alterna entre espacios cerrados y abiertos",
    recommendedHeroes: ["Reinhardt", "Reaper", "Ana"]
  },
  {
    id: "hollywood",
    name: "Hollywood",
    type: "Híbrido",
    location: "California, Estados Unidos",
    description: "Escolta la limusina blindada del icónico y excéntrico director de cine ómnico Hal-Fred Glitchbot a través de los estudios de cine.",
    image: "🇺🇸",
    designType: "Abierto",
    keyFeatures: "Varias posiciones elevadas",
    recommendedHeroes: ["Ashe", "Widowmaker", "Sigma"]
  },
  {
    id: "kings-row",
    name: "King's Row",
    type: "Híbrido",
    location: "Reino Unido",
    description: "Un mapa urbano clásico que combina la captura de un punto inicial y la escolta de un convoy a través de los distritos victorianos de Londres.",
    image: "🇬🇧",
    designType: "Cerrado",
    keyFeatures: "Favorece composiciones brawl",
    recommendedHeroes: ["Reinhardt", "Reaper", "Lúcio"]
  },
  {
    id: "midtown",
    name: "Midtown",
    type: "Híbrido",
    location: "Nueva York, Estados Unidos",
    description: "Combates vertiginosos por las bulliciosas calles de la Gran Manzana, culminando en la majestuosa terminal de trenes de Grand Central.",
    image: "🇺🇸",
    designType: "Mixto",
    keyFeatures: "Muchas rutas laterales",
    recommendedHeroes: ["Cassidy", "Ana", "Sigma"]
  },
  {
    id: "numbani",
    name: "Numbani",
    type: "Híbrido",
    location: "Nigeria",
    description: "La joya de África Occidental: una metrópolis súper avanzada fundada en la coexistencia pacífica entre la humanidad y las inteligencias ómnicas.",
    image: "🇳🇬",
    designType: "Vertical",
    keyFeatures: "Gran cantidad de high ground",
    recommendedHeroes: ["Winston", "D.Va", "Genji"]
  },
  {
    id: "paraiso",
    name: "Paraíso",
    type: "Híbrido",
    location: "Brasil",
    description: "Un soleado y vibrante rincón de Río de Janeiro plagado de grafitis, clubes musicales y vistas espectaculares hacia la playa.",
    image: "🇧🇷",
    designType: "Vertical",
    keyFeatures: "Calles estrechas y desniveles",
    recommendedHeroes: ["Lúcio", "Winston", "Genji"]
  },

  // --- Control ---
  {
    id: "antarctic-peninsula",
    name: "Antarctic Peninsula",
    type: "Control",
    location: "Antártida",
    description: "Una recóndita y gélida estación científica donde los investigadores de Overwatch quedaron atrapados en criogenia durante una tormenta de hielo.",
    image: "❄️",
    designType: "Mixto",
    keyFeatures: "Amplios espacios y rutas alternativas",
    recommendedHeroes: ["Mei", "Reinhardt", "Lúcio"]
  },
  {
    id: "busan",
    name: "Busan",
    type: "Control",
    location: "Corea del Sur",
    description: "Disputa tres zonas icónicas en Corea del Sur: el pacífico Santuario, la bulliciosa Estación Urbana y la base fortificada del escuadrón MEKA.",
    image: "🇰🇷",
    designType: "Variable",
    keyFeatures: "Cada submapa favorece estilos distintos",
    recommendedHeroes: ["D.Va", "Cassidy", "Lúcio"]
  },
  {
    id: "ilios",
    name: "Ilios",
    type: "Control",
    location: "Mar Egeo, Grecia",
    description: "Un idílico pueblo mediterráneo situado en una isla volcánica. Destaca por sus combates verticales y peligros de caída letales.",
    image: "🇬🇷",
    designType: "Ambiental",
    keyFeatures: "Numerosos peligros ambientales",
    recommendedHeroes: ["Lúcio", "Roadhog", "Pharah"]
  },
  {
    id: "lijiang-tower",
    name: "Lijiang Tower",
    type: "Control",
    location: "Lijiang, China",
    description: "Un rascacielos súper moderno propiedad de Lucheng Interstellar donde se disputan jardines de bambú y mercados nocturnos tradicionales.",
    image: "🇨🇳",
    designType: "Cerrado",
    keyFeatures: "Muchos pozos y combate cercano",
    recommendedHeroes: ["Reinhardt", "Lúcio", "Reaper"]
  },
  {
    id: "nepal",
    name: "Nepal",
    type: "Control",
    location: "Nepal",
    description: "Un santuario espiritual construido en las altas y heladas cumbres de los Himalayas donde los monjes Shambali buscan la iluminación profunda.",
    image: "🇳🇵",
    designType: "Mixto",
    keyFeatures: "Combina espacios abiertos y cerrados",
    recommendedHeroes: ["Winston", "Lúcio", "Ana"]
  },
  {
    id: "oasis",
    name: "Oasis",
    type: "Control",
    location: "Oasis, Irak",
    description: "Una asombrosa utopía tecnológica construida en medio del desierto, gobernada por los científicos más prestigiosos del planeta.",
    image: "🇮🇶",
    designType: "Abierto",
    keyFeatures: "Vehículos móviles y áreas abiertas",
    recommendedHeroes: ["Sigma", "Ashe", "Soldado: 76"]
  },
  {
    id: "samoa",
    name: "Samoa",
    type: "Control",
    location: "Samoa",
    description: "Una exótica e impresionante isla polinésica caracterizada por sus playas paradisíacas, selvas espesas e imponentes cavernas de lava volcánica.",
    image: "🇼🇸",
    designType: "Mixto",
    keyFeatures: "Verticalidad y combates dinámicos",
    recommendedHeroes: ["Winston", "Echo", "Tracer"]
  },

  // --- Avance (Push) ---
  {
    id: "colosseo",
    name: "Colosseo",
    type: "Avance",
    location: "Roma, Italia",
    description: "Un majestuoso y simétrico entorno romano que serpentea frente al icónico Coliseo donde se guía al robot TS-1 empujando barricadas.",
    image: "🇮🇹",
    designType: "Simétrico",
    keyFeatures: "Calles largas y abiertos centrales",
    recommendedHeroes: ["Sigma", "Cassidy", "Ana"]
  },
  {
    id: "esperanca",
    name: "Esperança",
    type: "Avance",
    location: "Lisboa, Portugal",
    description: "Una pintoresca ciudad costera portuguesa repleta de tranvías, plazas soleadas y una gran torre central donde se libra el control del robot.",
    image: "🇵🇹",
    designType: "Vertical",
    keyFeatures: "Muchos flanqueos y movilidad",
    recommendedHeroes: ["Tracer", "Genji", "Winston"]
  },
  {
    id: "new-queen-street",
    name: "New Queen Street",
    type: "Avance",
    location: "Toronto, Canadá",
    description: "Una nevada y acogedora avenida del centro de Toronto plagada de tiendas, restaurantes y túneles en un trazado perfectamente simétrico.",
    image: "🇨🇦",
    designType: "Simétrico",
    keyFeatures: "Combates rápidos y frecuentes",
    recommendedHeroes: ["Reinhardt", "Cassidy", "Lúcio"]
  },
  {
    id: "runasapi",
    name: "Runasapi",
    type: "Avance",
    location: "Runasapi, Perú",
    description: "Un impresionante asentamiento andino que combina la herencia cultural inca, terrazas agrícolas de gran altitud y mercados vibrantes.",
    image: "🇵🇪",
    designType: "Vertical",
    keyFeatures: "Múltiples elevaciones y cobertura",
    recommendedHeroes: ["Winston", "Genji", "Echo"]
  },

  // --- Flashpoint ---
  {
    id: "suravasa",
    name: "Suravasa",
    type: "Flashpoint",
    location: "Suravasa, India",
    description: "Una inmensa ciudadela mística a orillas del río Ganges repleta de canales, templos ornamentados e imponentes estatuas doradas de elefantes.",
    image: "🇮🇳",
    designType: "Muy grande",
    keyFeatures: "Múltiples rutas y objetivos alejados",
    recommendedHeroes: ["Lúcio", "Winston", "Tracer"]
  },
  {
    id: "new-junk-city",
    name: "New Junk City",
    type: "Flashpoint",
    location: "Desierto, Australia",
    description: "Una colosal megaestructura industrial de chatarra situada en el desierto australiano que sirve de hogar a los marginados y chatarreros.",
    image: "🇦🇺",
    designType: "Muy grande",
    keyFeatures: "Amplios recorridos y flanqueos",
    recommendedHeroes: ["Wrecking Ball", "Tracer", "Lúcio"]
  },
  {
    id: "aatlis",
    name: "Aatlis",
    type: "Flashpoint",
    location: "Marruecos",
    description: "Un imponente complejo arqueológico y tecnológico situado en el desierto marroquí con cámaras excavadas y pasadizos de alta complejidad.",
    image: "🇲🇦",
    designType: "Muy grande",
    keyFeatures: "Alta movilidad y rutas complejas",
    recommendedHeroes: ["Winston", "Genji", "D.Va"]
  },

  // --- Clash ---
  {
    id: "hanaoka",
    name: "Hanaoka",
    type: "Clash",
    location: "Kioto, Japón",
    description: "Un bellísimo callejón tradicional japonés contiguo a Hanamura, famoso por sus puentes arqueados de madera, santuarios y cerezos en flor.",
    image: "🇯🇵",
    designType: "Simétrico",
    keyFeatures: "Inspirado en Hanamura",
    recommendedHeroes: ["Reinhardt", "Cassidy", "Ana"]
  },
  {
    id: "throne-of-anubis",
    name: "Throne of Anubis",
    type: "Clash",
    location: "Giza, Egipto",
    description: "Un misterioso e intrincado templo piramidal excavado que alberga la peligrosa y confinada IA de Anubis, el destructor divino.",
    image: "🇪🇬",
    designType: "Simétrico",
    keyFeatures: "Inspirado en Temple of Anubis",
    recommendedHeroes: ["Sigma", "Ashe", "Ana"]
  }
];

export const NEWS_DATA: NewsArticle[] = [
  {
    id: "balance-update",
    title: "Notas del Parche: Ajustes de Mitad de Temporada de OW2",
    category: "Actualización",
    date: "23 de Junio, 2026",
    summary: "Se aplican cambios importantes al rol de Tanque para mejorar la supervivencia y se ajusta la efectividad de las pasivas de curación.",
    content: "En este nuevo ajuste, los desarrolladores de Overwatch han introducido aumentos significativos a la armadura de Reinhardt y D.Va para consolidar su presencia en el punto. Por otro lado, los proyectiles de daño de Sojourn ahora tienen un radio de explosión ligeramente reducido para fomentar el tiro de precisión. Las notas de parche completas detallan también ajustes en el enfriamiento del Suzu de Kiriko y mejoras en la velocidad de recarga de Soldado: 76.",
    author: "Comunidad Overwatch",
    readTime: "4 min de lectura"
  },
  {
    id: "guide-climbing-rank",
    title: "Guía de Posicionamiento: Cómo Salir de Platino este Mes",
    category: "Guía",
    date: "18 de Junio, 2026",
    summary: "Consejos prácticos de analistas de la Overwatch League sobre rotación de mapas, sinergias de héroes y gestión de habilidades definitivas.",
    content: "La diferencia real entre el rango Platino y Diamante no radica únicamente en la puntería mecánica, sino en el sentido de juego y la comunicación. Esta guía cubre las tres reglas sagradas: 1) Nunca gastar más de dos habilidades definitivas en una pelea de equipo ganada, 2) Dominar el 'high ground' (terreno elevado) y obligar al rival a gastar recursos para subir, y 3) Adaptar tus elecciones de héroe al mapa en lugar de jugar un solo personaje de forma inflexible.",
    author: "ProCoach Overwatch",
    readTime: "7 min de lectura"
  },
  {
    id: "esports-world-cup",
    title: "Overwatch Championship 2026: Grupos Confirmados",
    category: "Esports",
    date: "12 de Junio, 2026",
    summary: "Se anuncian las alineaciones y los enfrentamientos oficiales de la fase de grupos del torneo internacional de exhibición.",
    content: "La emoción se desata para el campeonato mundial de este verano. Con Corea del Sur, Estados Unidos y Arabia Saudita liderando las quinielas, el torneo promete darnos un espectáculo sin precedentes. Los equipos competirán en un formato de doble eliminación que pondrá a prueba su versatilidad en los modos de Avance y Control. No te pierdas las transmisiones oficiales con recompensas exclusivas en el juego.",
    author: "Redacción Overwatch Hub",
    readTime: "5 min de lectura"
  }
];

export interface TierListItem {
  heroId: string;
  heroName: string;
  role: 'Tanque' | 'Daño' | 'Apoyo';
  tier: 'S' | 'A' | 'B' | 'C' | 'D';
  reason: string;
}

export const TIER_LIST_DATA: TierListItem[] = [
  // S Tier
  { heroId: "dva", heroName: "D.Va", role: "Tanque", tier: "S", reason: "Su Matriz de Defensa es el recurso de mitigación más fuerte del juego. Increíble control de terreno y movilidad vertical." },
  { heroId: "zarya", heroName: "Zarya", role: "Tanque", tier: "S", reason: "Capaz de acumular energía rápidamente para infligir un daño masivo, mientras protege a su equipo con burbujas de barrera." },
  { heroId: "emre", heroName: "Emre", role: "Tanque", tier: "S", reason: "Excelente capacidad de absorción y habilidades defensivas tácticas que cambian el rumbo de los combates cerrados." },
  { heroId: "tracer", heroName: "Tracer", role: "Daño", tier: "S", reason: "Movilidad absoluta y regeneración en el tiempo. Domina el meta competitivo actual gracias a la pasiva de rol de daño." },
  { heroId: "kiriko", heroName: "Kiriko", role: "Apoyo", tier: "S", reason: "Su habilidad 'Suzu' limpia cualquier estado alterado y anula ultimates completas de forma instantánea. Alta movilidad y letalidad crítica." },
  { heroId: "lucio", heroName: "Lúcio", role: "Apoyo", tier: "S", reason: "Su aumento de velocidad es clave para composiciones coordinadas de asalto y control en el meta de alta velocidad." },

  // A Tier
  { heroId: "hazard", heroName: "Hazard", role: "Tanque", tier: "A", reason: "Gran presencia en el punto con daño persistente de ácido y excelente capacidad de mitigación reactiva de daño." },
  { heroId: "ramattra", heroName: "Ramattra", role: "Tanque", tier: "A", reason: "Su forma Némesis permite atravesar barreras enemigas y crear una enorme presión en el combate cercano." },
  { heroId: "winston", heroName: "Winston", role: "Tanque", tier: "A", reason: "Fuerte iniciador de peleas con su salto y proyector de campo, ideal para aislar apoyos enemigos inmóviles." },
  { heroId: "mauga", heroName: "Mauga", role: "Tanque", tier: "A", reason: "Poder de fuego implacable y capacidad de autocuración por daño crítico, ideal para composiciones ofensivas agresivas." },
  { heroId: "sigma", heroName: "Sigma", role: "Tanque", tier: "A", reason: "Excelente en mapas con largas líneas de visión, gracias a su barrera recuperable y control de proyectiles." },
  { heroId: "shion", heroName: "Shion", role: "Daño", tier: "A", reason: "Altísima letalidad en el flanqueo, capaz de silenciar enemigos clave y crear clones que distraen la atención del equipo rival." },
  { heroId: "sojourn", heroName: "Sojourn", role: "Daño", tier: "A", reason: "Excelente daño sostenido y un disparo secundario devastador si se tiene la puntería adecuada. Deslizamiento potente." },
  { heroId: "echo", heroName: "Echo", role: "Daño", tier: "A", reason: "Incomparable versatilidad aérea y gran capacidad de ráfaga de daño con sus bombas de adherencia y rayo de enfoque." },
  { heroId: "cassidy", heroName: "Cassidy", role: "Daño", tier: "A", reason: "Excelente capacidad hitscan anti-flanqueadores gracias a su granada magnética y letalidad de tiro a la cabeza." },
  { heroId: "ashe", heroName: "Ashe", role: "Daño", tier: "A", reason: "Control de terreno excepcional con dinamita y excelente daño a distancia con mira, apoyada por la invocación de BOB." },
  { heroId: "sierra", heroName: "Sierra", role: "Daño", tier: "A", reason: "Daño en área devastador con su lanzallamas de pulso y gran movilidad aérea para dominar zonas cerradas." },
  { heroId: "symmetra", heroName: "Symmetra", role: "Daño", tier: "A", reason: "Altamente efectiva para bloquear rutas con torretas y cargar su rayo contra tanques de gran tamaño." },
  { heroId: "soldier76", heroName: "Soldado: 76", role: "Daño", tier: "A", reason: "Opción muy sólida con daño hitscan constante, gran movilidad con carrera y curación de campo." },
  { heroId: "pharah", heroName: "Pharah", role: "Daño", tier: "A", reason: "Fuerte presión aérea y daño explosivo constante, obligando al rival a cambiar a composiciones hitscan." },
  { heroId: "illari", heroName: "Illari", role: "Apoyo", tier: "A", reason: "Excelente sanación pasiva con su pilón solar y un gran potencial ofensivo hitscan que complementa el daño del equipo." },
  { heroId: "ana", heroName: "Ana", role: "Apoyo", tier: "A", reason: "La granada biótica sigue siendo una de las habilidades normales más influyentes de juego para anular la curación rival." },
  { heroId: "mizuki", heroName: "Mizuki", role: "Apoyo", tier: "A", reason: "Excelente utilidad de limpieza de efectos y control de masas con su hidrogel táctico y oleadas de corriente." },
  { heroId: "brigitte", heroName: "Brigitte", role: "Apoyo", tier: "A", reason: "Excelente defensora de la línea trasera contra flanqueadores móviles, proporcionando sanación pasiva constante." },
  { heroId: "wuyang", heroName: "Wuyang", role: "Apoyo", tier: "A", reason: "Otorga escudos protectores de jade y zonas de curación pasiva con alta resistencia a habilidades de control." },
  { heroId: "baptiste", heroName: "Baptiste", role: "Apoyo", tier: "A", reason: "Fuerte sanación grupal y daño hitscan, complementado por la mejor utilidad defensiva: el Campo de Inmortalidad." },

  // B Tier
  { heroId: "orisa", heroName: "Orisa", role: "Tanque", tier: "B", reason: "Gran resistencia física con fortificación, pero vulnerable a composiciones que eluden su posición frontal." },
  { heroId: "roadhog", heroName: "Roadhog", role: "Tanque", tier: "B", reason: "Excelente capacidad de eliminación con su gancho, pero actúa como una esponja de daño que carga las definitivas enemigas." },
  { heroId: "wrecking_ball", heroName: "Wrecking Ball", role: "Tanque", tier: "B", reason: "Alta movilidad para perturbar la formación enemiga, pero requiere una gran coordinación para conseguir eliminaciones." },
  { heroId: "domina", heroName: "Domina", role: "Tanque", tier: "B", reason: "Muy fuerte atrapando flanqueadores, pero sufre contra equipos con alto rango que la desgastan desde lejos." },
  { heroId: "reinhardt", heroName: "Reinhardt", role: "Tanque", tier: "B", reason: "Muy fuerte en composiciones de empuje coordinadas, pero sufre enormemente ante el daño de rango y control de masas." },
  { heroId: "doomfist", heroName: "Doomfist", role: "Tanque", tier: "B", reason: "Movilidad extrema y aturdimiento en área, pero muy propenso a ser castigado si comete un error en su entrada." },
  { heroId: "venture", heroName: "Venture", role: "Daño", tier: "B", reason: "Gran daño de ráfaga a corta distancia y excelente capacidad de escape bajo tierra, aunque predecible al salir." },
  { heroId: "anran", heroName: "Anran", role: "Daño", tier: "B", reason: "Excelente hostigamiento a media distancia con micro-dardos y capacidad de distracción táctica con hologramas." },
  { heroId: "genji", heroName: "Genji", role: "Daño", tier: "B", reason: "Fuerte contra snipers, pero sufre ante la alta prevalencia de rayos de energía y tanques defensivos." },
  { heroId: "bastion", heroName: "Bastion", role: "Daño", tier: "B", reason: "Inigualable daño de demolición de escudos en configuración de asalto, pero con una hitbox enorme y nula movilidad." },
  { heroId: "freja", heroName: "Freja", role: "Daño", tier: "B", reason: "Buena capacidad de control de área y zonificación, pero con enfriamientos largos que reducen su dinamismo." },
  { heroId: "junkrat", heroName: "Junkrat", role: "Daño", tier: "B", reason: "Excelente daño de rebote y control de pasillos estrechos, aunque fácil de eludir en espacios abiertos." },
  { heroId: "reaper", heroName: "Reaper", role: "Daño", tier: "B", reason: "Excelente contra composiciones de tanques grandes, pero sufre para acercarse en composiciones de rango alto." },
  { heroId: "mei", heroName: "Mei", role: "Daño", tier: "B", reason: "Su muro de hielo es una herramienta táctica espectacular para aislar enemigos, pero carece de daño explosivo para duelos." },
  { heroId: "widowmaker", heroName: "Widowmaker", role: "Daño", tier: "B", reason: "Letalidad absoluta a larga distancia, aunque sumamente vulnerable si es flanqueada o eludida por escudos coordinados." },
  { heroId: "vendetta", heroName: "Vendetta", role: "Daño", tier: "B", reason: "Daño concentrado muy fuerte y capacidad de reposicionamiento, con bonificación de daño contra objetivos de venganza." },
  { heroId: "hanzo", heroName: "Hanzo", role: "Daño", tier: "B", reason: "Disparos de proyectil letales sin recarga, pero inconsistente frente a composiciones de alta velocidad." },
  { heroId: "torbjorn", heroName: "Torbjörn", role: "Daño", tier: "B", reason: "Su torreta es excelente para denegar flancos a personajes móviles, pero el héroe en sí tiene una movilidad muy reducida." },
  { heroId: "juno", heroName: "Juno", role: "Apoyo", tier: "B", reason: "Excelente incremento de velocidad con su anillo, pero vulnerable en el aire y carece de sanación de ráfaga." },
  { heroId: "jetpack_cat", heroName: "Jetpack Cat", role: "Apoyo", tier: "B", reason: "Extrema agilidad y sanación constante con micro-cohetes dirigidos, aportando escudos y aturdimientos con su miau-ataque." },
  { heroId: "lifeweaver", heroName: "Lifeweaver", role: "Apoyo", tier: "B", reason: "Excelente capacidad de rescate con su Agarre Salvavidas, pero con una hitbox enorme que facilita su eliminación." },
  { heroId: "mercy", heroName: "Mercy", role: "Apoyo", tier: "B", reason: "Su resurrección y aumento de daño son valiosos, pero depende demasiado del rendimiento de sus compañeros de equipo." },
  { heroId: "zenyatta", heroName: "Zenyatta", role: "Apoyo", tier: "B", reason: "Su Orbe de Discordia tritura tanques, pero su nula movilidad lo convierte en la presa preferida de los flanqueadores." },

  // C Tier
  { heroId: "junker_queen", heroName: "Junker Queen", role: "Tanque", tier: "C", reason: "Fuerte en peleas cuerpo a cuerpo prolongadas, pero sufre enormemente para aproximarse contra composiciones de rango y control." },
  { heroId: "sombra", heroName: "Sombra", role: "Daño", tier: "C", reason: "Capacidad de hackeo y sigilo útil para interrumpir, pero su daño por segundo es bajo frente a curaciones agrupadas." },
  { heroId: "moira", heroName: "Moira", role: "Apoyo", tier: "C", reason: "Gran volumen de sanación bruta y supervivencia personal, pero aporta nula utilidad defensiva o amplificación de daño al equipo." }
];
