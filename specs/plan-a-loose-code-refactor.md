# Plan A: Fixing Loose Code & Reusable Components

## Overview
Refactor the codebase to eliminate duplicated code, extract reusable components, centralize constants, and add strict TypeScript types.

---

## A1. Create TypeScript Type Definitions

**File**: `src/types/index.ts`

```typescript
// Core domain types
interface Agent {
  id: string;
  name: string;
  role: string;
  personality: string;
  goals: string[];
  knowledge: string[];
  avatar?: string;
}

interface World {
  setting: string;
  timePeriod: string;
  tone: string;
  rules: string[];
}

interface Game {
  id: string;
  title: string;
  description: string;
  genre: string;
  mechanics: string[];
  mechanicsFeedback?: string;
  world: World;
  agents: Agent[];
  locations?: Location[];
  dialogueTree?: DialogueNode[];
  createdAt: string;
  updatedAt: string;
}

interface GameMessage {
  id: string;
  type: 'system' | 'user' | 'agent' | 'action' | 'error';
  content: string;
  agent?: string;
  timestamp: Date;
}

interface GameState {
  location: string;
  inventory: string[];
  activeAgents: string[];
}

// Community types
interface CommunityGame extends Game {
  creator: string;
  creatorAvatar?: string;
  plays: number;
  likes: number;
  downloads: number;
  rating: number;
  tags: string[];
  featured?: boolean;
}

// UI state types
interface WizardStep {
  id: number;
  name: string;
  description: string;
}
```

---

## A2. Create Constants Files

### File: `src/constants/colors.ts`
```typescript
export const GRADIENTS = {
  primary: 'bg-gradient-to-r from-orange-600 to-red-600',
  primaryHover: 'hover:from-orange-700 hover:to-red-700',
  primaryShadow: 'shadow-lg shadow-orange-500/50',
  header: 'bg-gradient-to-r from-orange-600 to-red-600',
  // ... more gradients
} as const;

export const BORDERS = {
  primary: 'border-orange-200',
  primaryHover: 'hover:border-orange-400',
  card: 'border-2 border-orange-200',
} as const;

export const BADGES = {
  primary: 'bg-orange-100 text-orange-700',
  secondary: 'bg-slate-100 text-slate-700',
} as const;

export const AGENT_COLORS = [
  { bg: 'bg-purple-100', border: 'border-purple-300', text: 'text-purple-900' },
  { bg: 'bg-blue-100', border: 'border-blue-300', text: 'text-blue-900' },
  // ... more agent colors
] as const;
```

### File: `src/constants/ui.ts`
```typescript
export const BUTTON_STYLES = {
  primary: 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-lg shadow-orange-500/50 text-white',
  secondary: 'border-orange-200 text-orange-700 hover:bg-orange-50',
  ghost: 'text-orange-300 hover:text-white hover:bg-slate-900',
  ghostActive: 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-lg shadow-orange-500/50',
} as const;

export const CARD_STYLES = {
  base: 'border-2 border-orange-200 hover:border-orange-400 transition-colors',
  header: 'bg-gradient-to-r from-orange-600 to-red-600 p-6 text-white',
  body: 'p-6',
} as const;

export const INPUT_STYLES = {
  base: 'border-orange-200 focus:border-orange-400 focus:ring-orange-400',
} as const;
```

### File: `src/constants/limits.ts`
```typescript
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
```

---

## A3. Extract Reusable Components

**Location**: `src/components/shared/`

| Component | Purpose | Extracted From |
|-----------|---------|----------------|
| `FormField.tsx` | Label + Input/Textarea wrapper | CreateGameWizard, PowerUserEditor, WorldController |
| `GameCard.tsx` | Game display card with header/body | GameLibrary, CommunityGames, App |
| `GradientButton.tsx` | Primary gradient button | App, CreateGameWizard, CommunityGames |
| `FilterButtonGroup.tsx` | Tab-style filter buttons | CommunityGames |
| `AgentBadge.tsx` | Agent name/role badge | GamePlayer, CreateGameWizard |
| `StatsBadge.tsx` | Stats display (plays, likes, etc.) | GameLibrary, CommunityGames |
| `AgentForm.tsx` | Agent creation/edit form | CreateGameWizard (inline currently) |
| `StepIndicator.tsx` | Wizard progress indicator | CreateGameWizard |

### Example: `FormField.tsx`
```typescript
interface FormFieldProps {
  label: string;
  id: string;
  type?: 'input' | 'textarea' | 'select';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  rows?: number;
  options?: { value: string; label: string }[];
}

export function FormField({ label, id, type = 'input', ...props }: FormFieldProps) {
  // Unified form field component
}
```

### Example: `GameCard.tsx`
```typescript
interface GameCardProps {
  game: Game | CommunityGame;
  variant?: 'library' | 'community' | 'featured';
  onPlay?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function GameCard({ game, variant = 'library', ...props }: GameCardProps) {
  // Unified game card component
}
```

---

## A4. Move Mock Data to Data Layer

### File: `src/data/mockGames.ts`
```typescript
import { Game, CommunityGame } from '@/types';

export const SAMPLE_GAMES: Game[] = [
  // Move from GameLibrary.tsx
];

export const COMMUNITY_GAMES: CommunityGame[] = [
  // Move from CommunityGames.tsx
];

export const FEATURED_GAMES: CommunityGame[] = [
  // Move from App.tsx hero section
];
```

### File: `src/data/mockAgents.ts`
```typescript
import { Agent } from '@/types';

export const SAMPLE_AGENTS: Agent[] = [
  // Default agent templates
];
```

---

## A5. Refactoring Tasks Checklist

| # | Task | Files Affected |
|---|------|----------------|
| 1 | Create `src/types/index.ts` with all interfaces | New file |
| 2 | Create `src/constants/colors.ts` | New file |
| 3 | Create `src/constants/ui.ts` | New file |
| 4 | Create `src/constants/limits.ts` | New file |
| 5 | Create `src/components/shared/FormField.tsx` | New file |
| 6 | Create `src/components/shared/GameCard.tsx` | New file |
| 7 | Create `src/components/shared/GradientButton.tsx` | New file |
| 8 | Create `src/components/shared/FilterButtonGroup.tsx` | New file |
| 9 | Create `src/components/shared/AgentBadge.tsx` | New file |
| 10 | Create `src/components/shared/StatsBadge.tsx` | New file |
| 11 | Extract `AgentForm.tsx` from CreateGameWizard | CreateGameWizard.tsx -> new file |
| 12 | Create `src/components/shared/StepIndicator.tsx` | New file |
| 13 | Create `src/data/mockGames.ts` | New file |
| 14 | Create `src/data/mockAgents.ts` | New file |
| 15 | Refactor `App.tsx` to use shared components | App.tsx |
| 16 | Refactor `CreateGameWizard.tsx` to use shared components | CreateGameWizard.tsx |
| 17 | Refactor `PowerUserEditor.tsx` to use shared components | PowerUserEditor.tsx |
| 18 | Refactor `GamePlayer.tsx` to use shared components | GamePlayer.tsx |
| 19 | Refactor `GameLibrary.tsx` to use shared components | GameLibrary.tsx |
| 20 | Refactor `CommunityGames.tsx` to use shared components | CommunityGames.tsx |
| 21 | Refactor `WorldController.tsx` to use shared components | WorldController.tsx |
| 22 | Add barrel exports `src/components/shared/index.ts` | New file |
| 23 | Add barrel exports `src/constants/index.ts` | New file |

---

## Verification

1. Run `npm run build` - should compile without TypeScript errors
2. Verify all components render correctly in browser
3. Check that no duplicate styling patterns remain in component files
4. Confirm constants are imported from centralized files
