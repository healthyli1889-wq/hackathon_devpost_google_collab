// Gradient styles
export const GRADIENTS = {
  primary: 'bg-gradient-to-r from-purple-600 to-purple-700',
  primaryHover: 'hover:from-purple-700 hover:to-purple-800',
  orange: 'bg-gradient-to-r from-orange-600 to-orange-700',
  orangeHover: 'hover:from-orange-700 hover:to-orange-800',
  purpleBlue: 'bg-gradient-to-r from-purple-600 to-blue-600',
  purpleBlueHover: 'hover:from-purple-700 hover:to-blue-700',
  purpleOrange: 'bg-gradient-to-r from-purple-600 to-orange-600',
  purpleOrangeHover: 'hover:from-purple-700 hover:to-orange-700',
  orangeRed: 'bg-gradient-to-br from-orange-600 to-red-600',
  pageBackground: 'bg-gradient-to-br from-purple-50 via-orange-50 to-blue-50',
  headerText: 'bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent',
  heroText: 'bg-gradient-to-r from-purple-600 via-orange-500 to-blue-600 bg-clip-text text-transparent',
} as const;

// Border styles
export const BORDERS = {
  purple: 'border-purple-200',
  purpleHover: 'hover:border-purple-400',
  orange: 'border-orange-200',
  orangeHover: 'hover:border-orange-400',
  blue: 'border-blue-200',
  green: 'border-green-200',
  card: 'border-2 border-purple-200',
  cardHover: 'border-2 border-purple-200 hover:border-purple-400',
} as const;

// Badge styles
export const BADGES = {
  primary: 'bg-purple-100 text-purple-700',
  secondary: 'bg-slate-100 text-slate-700',
  genre: 'bg-white/20 backdrop-blur',
  featured: 'bg-amber-500',
} as const;

// Agent color palette for cycling through agents
export const AGENT_COLORS = [
  { bg: 'bg-purple-100', border: 'border-purple-300', text: 'text-purple-900', badge: 'bg-purple-600' },
  { bg: 'bg-blue-100', border: 'border-blue-300', text: 'text-blue-900', badge: 'bg-blue-600' },
  { bg: 'bg-green-100', border: 'border-green-300', text: 'text-green-900', badge: 'bg-green-600' },
  { bg: 'bg-orange-100', border: 'border-orange-300', text: 'text-orange-900', badge: 'bg-orange-600' },
  { bg: 'bg-pink-100', border: 'border-pink-300', text: 'text-pink-900', badge: 'bg-pink-600' },
] as const;

// Conversation channel colors
export const CHANNEL_COLORS = {
  public: {
    text: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
    button: 'bg-green-600 hover:bg-green-700',
    buttonOutline: 'border-green-300',
  },
  private: {
    text: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    button: 'bg-purple-600 hover:bg-purple-700',
    buttonOutline: 'border-purple-300',
  },
  overheard: {
    text: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    button: 'bg-orange-600 hover:bg-orange-700',
    buttonOutline: 'border-orange-300',
  },
} as const;

// Section-specific colors for wizard steps
export const SECTION_COLORS = {
  step1: { bg: 'bg-purple-100', text: 'text-purple-900', border: 'border-purple-200' },
  step2: { bg: 'bg-orange-100', text: 'text-orange-900', border: 'border-orange-200' },
  step3: { bg: 'bg-blue-100', text: 'text-blue-900', border: 'border-blue-200' },
  step4: { bg: 'bg-green-100', text: 'text-green-900', border: 'border-green-200' },
  step5: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200' },
} as const;

// Icon colors
export const ICON_COLORS = {
  setting: 'text-blue-600',
  time: 'text-green-600',
  tone: 'text-purple-600',
  rules: 'text-orange-600',
  agents: 'text-purple-600',
  plays: 'text-purple-600',
  likes: 'text-red-500',
  rating: 'text-amber-500',
  downloads: 'text-muted-foreground',
} as const;

// Helper function to get agent color by index
export function getAgentColor(index: number) {
  return AGENT_COLORS[index % AGENT_COLORS.length];
}
