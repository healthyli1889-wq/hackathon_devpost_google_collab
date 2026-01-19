export const LIMITS = {
  maxAgentsDisplay: 3,
  maxAgentsPerGame: 10,
  maxQuickCommands: 5,
  maxRecentGames: 6,
  maxFeaturedGames: 3,
} as const;

export const DELAYS = {
  aiResponse: 1500,
  feedbackGeneration: 1500,
  conversationMessage: 2000,
  typingIndicator: 500,
} as const;

export const WIZARD_STEPS = [
  { id: 1, name: 'Game Basics', description: 'Title, description, and genre' },
  { id: 2, name: 'Mechanics', description: 'Game mechanics and rules' },
  { id: 3, name: 'World', description: 'Setting and atmosphere' },
  { id: 4, name: 'Agents', description: 'AI characters' },
  { id: 5, name: 'Review', description: 'Review and create' },
] as const;

export const QUICK_COMMANDS = [
  'look around',
  'check inventory',
  'talk to',
  'examine room',
  'help',
] as const;
