# Plan B: API Contract Design (OpenAPI Specification)

## Overview
Design a RESTful API contract using OpenAPI 3.0 specification. The API will support game creation, agent management, gameplay with polling-based events, and community features.

---

## API Structure

```
Base URL: /api/v1

Resources:
├── /games                    # Game CRUD
│   ├── GET    /              # List user's games
│   ├── POST   /              # Create game
│   ├── GET    /{gameId}      # Get game details
│   ├── PUT    /{gameId}      # Update game
│   ├── DELETE /{gameId}      # Delete game
│   │
│   ├── /agents               # Agent CRUD (nested)
│   │   ├── GET    /          # List agents for game
│   │   ├── POST   /          # Create agent
│   │   ├── GET    /{agentId} # Get agent
│   │   ├── PUT    /{agentId} # Update agent
│   │   └── DELETE /{agentId} # Delete agent
│   │
│   ├── /world                # World settings (nested)
│   │   ├── GET    /          # Get world settings
│   │   └── PUT    /          # Update world settings
│   │
│   ├── /actions              # Gameplay commands
│   │   └── POST   /          # Submit player action
│   │
│   └── /events               # Gameplay events (polling)
│       └── GET    /          # Poll for new events
│
├── /community                # Community games
│   ├── GET    /games         # Browse community games
│   ├── GET    /games/{gameId}# Get community game details
│   ├── POST   /games/{gameId}/rate   # Rate a game
│   └── POST   /games/{gameId}/fork   # Fork a game
│
└── /templates                # Agent templates (optional)
    └── GET    /agents        # List agent templates
```

---

## Key Endpoints Detail

### Gameplay Flow (Polling Pattern)

#### POST `/api/v1/games/{gameId}/actions`

Submit a player action to the game.

```yaml
requestBody:
  content:
    application/json:
      schema:
        type: object
        required: [playerId, action]
        properties:
          playerId:
            type: string
          action:
            type: string
            description: "Natural language player input"
          context:
            type: object
            properties:
              location: string
              inventory: string[]
response:
  201:
    schema:
      type: object
      properties:
        actionId:
          type: string
        status:
          type: string
          enum: [queued, processing]
```

#### GET `/api/v1/games/{gameId}/events`

Poll for new game events.

```yaml
parameters:
  - name: since
    in: query
    required: true
    schema:
      type: string
    description: "Last event ID received (use '0' for initial poll)"
  - name: playerId
    in: query
    required: true
    schema:
      type: string
response:
  200:
    schema:
      type: object
      properties:
        events:
          type: array
          items:
            type: object
            properties:
              id:
                type: string
              type:
                type: string
                enum: [agent_response, action_result, system_message, game_state_update]
              content:
                type: string
              agent:
                type: string
                nullable: true
              timestamp:
                type: string
                format: date-time
        lastEventId:
          type: string
        hasMore:
          type: boolean
```

---

## OpenAPI File Structure

**File**: `src/api/openapi.yaml`

```yaml
openapi: 3.0.3
info:
  title: TextVerse Studio API
  version: 1.0.0
  description: API for AI Agent-Powered Interactive Fiction Platform

servers:
  - url: /api/v1
    description: Main API server

paths:
  /games: ...
  /games/{gameId}: ...
  /games/{gameId}/agents: ...
  /games/{gameId}/world: ...
  /games/{gameId}/actions: ...
  /games/{gameId}/events: ...
  /community/games: ...

components:
  schemas:
    Game: ...
    Agent: ...
    World: ...
    GameEvent: ...
    PlayerAction: ...
    CommunityGame: ...
    Error: ...
```

---

## API Design Tasks Checklist

| # | Task | Output |
|---|------|--------|
| 1 | Create `src/api/` directory | Directory |
| 2 | Create `openapi.yaml` base structure | openapi.yaml |
| 3 | Define Game schema and CRUD endpoints | openapi.yaml |
| 4 | Define Agent schema and CRUD endpoints | openapi.yaml |
| 5 | Define World schema and endpoints | openapi.yaml |
| 6 | Define PlayerAction and gameplay endpoints | openapi.yaml |
| 7 | Define GameEvent and polling endpoint | openapi.yaml |
| 8 | Define Community schemas and endpoints | openapi.yaml |
| 9 | Define error responses | openapi.yaml |
| 10 | Create TypeScript types from OpenAPI (optional) | src/types/api.ts |

---

## Verification

1. Validate OpenAPI spec with `npx @redocly/cli lint src/api/openapi.yaml`
2. Generate API documentation with `npx @redocly/cli build-docs src/api/openapi.yaml`
3. Optionally generate TypeScript client types
