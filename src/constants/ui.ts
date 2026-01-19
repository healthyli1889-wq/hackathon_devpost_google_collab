export const BUTTON_STYLES = {
  primary: 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white',
  secondary: 'border-purple-200 text-purple-700 hover:bg-purple-50',
  orange: 'bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white',
  ghost: 'text-purple-300 hover:text-white hover:bg-slate-900',
  ghostActive: 'bg-purple-600 hover:bg-purple-700 text-white',
} as const;

export const CARD_STYLES = {
  base: 'bg-white rounded-2xl shadow-lg transition-colors',
  purple: 'border-2 border-purple-200 hover:border-purple-400',
  orange: 'border-2 border-orange-200 hover:border-orange-400',
  blue: 'border-2 border-blue-200',
  header: 'bg-gradient-to-r from-purple-600 to-orange-500 p-6 text-white',
  body: 'p-6',
  bodyLarge: 'p-8',
} as const;

export const INPUT_STYLES = {
  base: 'border-purple-200 focus:border-purple-400 focus:ring-purple-400',
  orange: 'border-orange-200 focus:border-orange-400 focus:ring-orange-400',
} as const;

export const FEATURE_ICON_STYLES = {
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  purple: 'bg-purple-100 text-purple-600',
  orange: 'bg-orange-100 text-orange-600',
} as const;

export const FEATURE_TEXT_STYLES = {
  blue: 'text-blue-900',
  green: 'text-green-900',
  purple: 'text-purple-900',
  orange: 'text-orange-900',
} as const;
