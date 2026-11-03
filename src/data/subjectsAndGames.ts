import { GameInfo, PlayerCrest, SubjectInfo } from '../types';

export const subjects: SubjectInfo[] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    nameHindi: 'गणित (Maths)',
    icon: '🔢',
    color: 'from-blue-600 to-indigo-700',
    bgGradient: 'bg-gradient-to-br from-blue-700 to-indigo-950',
    description: 'Arithmetic, Tables, Algebra, Geometry & Logic Drills'
  },
  {
    id: 'science',
    name: 'Science',
    nameHindi: 'विज्ञान (Science)',
    icon: '🔬',
    color: 'from-emerald-600 to-teal-800',
    bgGradient: 'bg-gradient-to-br from-emerald-700 to-teal-950',
    description: 'Physics, Biology, Solar System, Elements & Living Things'
  },
  {
    id: 'english',
    name: 'English',
    nameHindi: 'अंग्रेजी (English)',
    icon: '📚',
    color: 'from-amber-600 to-orange-800',
    bgGradient: 'bg-gradient-to-br from-amber-700 to-orange-950',
    description: 'Grammar, Spellings, Antonyms, Vocabulary & Idioms'
  },
  {
    id: 'hindi',
    name: 'Hindi',
    nameHindi: 'हिंदी व्याकरण व ज्ञान',
    icon: '🇮🇳',
    color: 'from-rose-600 to-red-800',
    bgGradient: 'bg-gradient-to-br from-rose-700 to-red-950',
    description: 'विलोम शब्द, पर्यायवाची, मुहावरे, वर्तनी और सामान्य ज्ञान'
  },
  {
    id: 'social_studies',
    name: 'Social Studies',
    nameHindi: 'सामाजिक अध्ययन (SST)',
    icon: '🌍',
    color: 'from-purple-600 to-pink-800',
    bgGradient: 'bg-gradient-to-br from-purple-700 to-pink-950',
    description: 'Geography, States & Capitals, World Maps, History & Civics'
  },
  {
    id: 'computer',
    name: 'Computer',
    nameHindi: 'कंप्यूटर विज्ञान (IT)',
    icon: '💻',
    color: 'from-cyan-600 to-blue-800',
    bgGradient: 'bg-gradient-to-br from-cyan-700 to-blue-950',
    description: 'Shortcuts, Cyber Systems, Hardware, Coding Basics & AI'
  }
];

export const games: GameInfo[] = [
  {
    id: 'bubble_shooter',
    title: 'Bubble Shooter',
    titleHindi: 'बबल शूटर गेम',
    tagline: 'Aim cannon and pop the distant answer bubble!',
    icon: '🫧',
    color: 'border-pink-500/40 bg-pink-500/10 text-pink-400',
    accentColor: 'from-pink-600 to-purple-700',
    bgGradient: 'from-pink-950 via-purple-950 to-slate-950',
    description: 'Aim your cannon from the bottom towards elevated floating bubbles. Pop the correct answer!',
    instructions: [
      'Read the question at the base of the arena.',
      'Aim your cannon barrel with high precision.',
      'Shoot the elevated bubble with the right answer.',
      '20 questions will test your full mastery!'
    ]
  },
  {
    id: 'bottle_shooter',
    title: 'Gun Bottle Shooter',
    titleHindi: 'गन बॉटल शूटर गेम',
    tagline: 'Lock laser scope and smash elevated glass bottles!',
    icon: '🎯',
    color: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
    accentColor: 'from-amber-600 to-orange-700',
    bgGradient: 'from-amber-950 via-stone-900 to-slate-950',
    description: 'Target bottles placed on an elevated gallery shelf. Aim the tactical blaster to shatter the correct answer!',
    instructions: [
      'Scan the answer labels on the raised shelf bottles.',
      'Move your tactical laser crosshair to aim.',
      'Trigger gunshot to shatter the glass cleanly.',
      'Complete 20 precision targets to win!'
    ]
  },
  {
    id: 'car_racing',
    title: 'Car Racing Quiz',
    titleHindi: 'कार रेसिंग क्विज़',
    tagline: '2-Second full throttle speed rush down the circuit!',
    icon: '🏎️',
    color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
    accentColor: 'from-emerald-600 to-teal-700',
    bgGradient: 'from-emerald-950 via-slate-900 to-slate-950',
    description: '4 GT Race Cars on a long highway track. Press the accelerator pedal to race 2 seconds straight across the finish gate!',
    instructions: [
      '4 high-speed cars await at the starting grid.',
      'Locate the car with the correct answer sign.',
      'Press that car’s accelerator pedal (Slatter) firmly!',
      'Watch your car roar down the long highway for 2 seconds!'
    ]
  },
  {
    id: 'basketball',
    title: 'Basketball Quiz',
    titleHindi: 'बास्केटबॉल क्विज़',
    tagline: 'Elevated hoop slam dunk challenge!',
    icon: '🏀',
    color: 'border-orange-500/40 bg-orange-500/10 text-orange-400',
    accentColor: 'from-orange-600 to-rose-700',
    bgGradient: 'from-orange-950 via-stone-900 to-slate-950',
    description: 'Launch basketballs across the court into the elevated rim and net with smooth swish physics!',
    instructions: [
      'Study the quiz challenge on the scoreboard.',
      'Select the basketball bearing the correct solution.',
      'Watch the ball arc through the air and swish the net!',
      'Reach the highest score across all 20 shots!'
    ]
  }
];

export const playerCrests: PlayerCrest[] = [
  { id: 'phoenix', name: 'Phoenix Blaze', title: 'Agile Scholar', iconSvg: '🔥', color: 'from-amber-500 to-rose-600' },
  { id: 'falcon', name: 'Cyber Falcon', title: 'Speed Thinker', iconSvg: '⚡', color: 'from-cyan-500 to-blue-600' },
  { id: 'titan', name: 'Titan Knight', title: 'Quiz Master', iconSvg: '🛡️', color: 'from-purple-500 to-indigo-600' },
  { id: 'viper', name: 'Neon Viper', title: 'Precision Ace', iconSvg: '🎯', color: 'from-emerald-500 to-teal-600' },
  { id: 'chrono', name: 'Chrono Bot', title: 'Logic Prodigy', iconSvg: '🤖', color: 'from-blue-500 to-cyan-500' },
  { id: 'astral', name: 'Astral Star', title: 'Cosmic Genius', iconSvg: '✨', color: 'from-pink-500 to-purple-600' }
];
