// Core domain types

export interface Agent {
  id: string;
  name: string;
  role: string;
  personality?: string;
  goals?: string[];
  knowledge?: string[];
  avatar?: string;
  dialogues?: unknown[];
}

export interface World {
  setting: string;
  timePeriod: string;
  tone: string;
  rules?: string[];
}

export interface Location {
  id: string;
  name: string;
  description: string;
  connections?: string[];
  objects?: string[];
}

export interface DialogueNode {
  id: string;
  text: string;
  speaker?: string;
  choices?: DialogueChoice[];
}

export interface DialogueChoice {
  text: string;
  nextNodeId?: string;
}

export interface Game {
  id: string;
  title: string;
  description: string;
  genre: string;
  mechanics?: GameMechanics;
  world: World;
  agents: Agent[];
  locations?: Location[];
  dialogueTree?: DialogueNode[];
  lastPlayed?: string;
  playTime?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface GameMechanics {
  combat?: boolean;
  inventory?: boolean;
  dialogue?: boolean;
  exploration?: boolean;
}

// Message types for GamePlayer
export type ConversationChannel = 'public' | 'private' | 'overheard';

export type MessageType = 'system' | 'user' | 'agent' | 'action' | 'error';

export interface GameMessage {
  id: string;
  type: MessageType;
  channel: ConversationChannel;
  content?: string;
  text?: string;
  agent?: string;
  agentName?: string;
  agentId?: string;
  timestamp: string | number;
  isVisible: boolean;
}

export interface GameState {
  location: string;
  inventory: string[];
  activeAgents: Agent[];
  playerPosition?: string;
}

// Community types
export interface CommunityGame extends Omit<Game, 'lastPlayed' | 'playTime'> {
  creator: string;
  creatorAvatar?: string;
  plays: number;
  likes: number;
  downloads: number;
  rating: number;
  tags?: string[];
  featured?: boolean;
  publishedDate?: string;
}

// UI state types
export interface WizardStep {
  id: string | number;
  name: string;
  description: string;
}

// Component prop types
export interface GamePlayerProps {
  game: Game;
  onBack: () => void;
}

export interface GameLibraryProps {
  onSelectGame: (game: Game) => void;
  onCreateNew: () => void;
}

export interface CommunityGamesProps {
  onSelectGame: (game: CommunityGame) => void;
}

export interface CreateGameWizardProps {
  onBack: () => void;
  onComplete: (game: Game) => void;
}

export interface PowerUserEditorProps {
  onBack: () => void;
  onComplete: (game: Game) => void;
}

export interface WorldControllerProps {
  world: World;
  onChange: (world: World) => void;
  mode?: 'simple' | 'advanced';
}

export interface AgentConversationViewerProps {
  agents: Agent[];
  world: World;
}

// Filter types
export type FilterType = 'trending' | 'top-rated' | 'newest' | 'most-liked';

// Tab types (community-first navigation - no home)
export type AppTab = 'community' | 'library' | 'create' | 'power' | 'play';
