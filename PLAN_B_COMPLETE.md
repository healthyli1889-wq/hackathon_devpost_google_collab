# Plan B: API Contract Design - COMPLETED

## Summary
Successfully designed and implemented the OpenAPI 3.0 specification for TextVerse Studio API, including all CRUD endpoints for games, agents, world, gameplay, and community features.

## Completion Date
2026-01-19

## What Was Accomplished

### 1. Testing Infrastructure Setup
- Installed Vitest, React Testing Library, jsdom
- Configured `vite.config.ts` with test settings
- Created `src/test/setup.ts` for test configuration
- Added `test` and `test:run` scripts to package.json

### 2. API Directory Structure
- Created `src/api/` directory
- Created `src/api/openapi.yaml` - Complete OpenAPI 3.0.3 specification

### 3. OpenAPI Specification (src/api/openapi.yaml)
Complete API contract with:

**Game Endpoints:**
- `GET /games` - List user's games
- `POST /games` - Create game
- `GET /games/{gameId}` - Get game details
- `PUT /games/{gameId}` - Update game
- `DELETE /games/{gameId}` - Delete game

**Agent Endpoints (nested):**
- `GET /games/{gameId}/agents` - List agents
- `POST /games/{gameId}/agents` - Create agent
- `GET /games/{gameId}/agents/{agentId}` - Get agent
- `PUT /games/{gameId}/agents/{agentId}` - Update agent
- `DELETE /games/{gameId}/agents/{agentId}` - Delete agent

**World Endpoints:**
- `GET /games/{gameId}/world` - Get world settings
- `PUT /games/{gameId}/world` - Update world settings

**Gameplay Endpoints:**
- `POST /games/{gameId}/actions` - Submit player action
- `GET /games/{gameId}/events` - Poll for game events

**Community Endpoints:**
- `GET /community/games` - Browse community games
- `GET /community/games/{gameId}` - Get community game
- `POST /community/games/{gameId}/rate` - Rate a game
- `POST /community/games/{gameId}/fork` - Fork a game

**Template Endpoints:**
- `GET /templates/agents` - List agent templates

### 4. TypeScript Types Generated
- `src/types/api.ts` - Auto-generated from OpenAPI spec
- Contains all API request/response types
- Fully typed paths, operations, and schemas

### 5. Domain Type Alignment
Updated `src/types/index.ts` to align with API types:
- Changed IDs from `number` to `string`
- Changed `GameMechanics` properties to match API schema
- Changed `World.rules` from `string` to `string[]`
- Changed `Agent.goal/knowledge` to `goals/knowledge` arrays
- Changed date fields from `Date` to `string` (ISO 8601)

### 6. Tests Created
- `src/api/openapi.test.ts` - 6 tests validating API types
- All tests passing

## Schema Summary

```
components/schemas:
├── Game, GameCreate, GameUpdate
├── GameMechanics
├── Agent, AgentCreate, AgentUpdate, AgentTemplate
├── World, WorldUpdate
├── PlayerAction, ActionResponse
├── GameEvent, EventsResponse
├── CommunityGame
└── Error
```

## Verification

### OpenAPI Validation
```
$ npx swagger-cli validate src/api/openapi.yaml
src/api/openapi.yaml is valid
```

### TypeScript Build
```
$ npm run build
✓ 2062 modules transformed
✓ built in 1.27s
```

### Tests
```
$ npm run test:run
✓ src/api/openapi.test.ts (6 tests)
Test Files: 1 passed
Tests: 6 passed
```

## Files Created

1. `src/api/openapi.yaml` - OpenAPI 3.0.3 specification
2. `src/types/api.ts` - Generated TypeScript types
3. `src/api/openapi.test.ts` - API type tests
4. `src/test/setup.ts` - Test configuration
5. `PLAN_B_COMPLETE.md` - This completion document

## Files Modified

1. `vite.config.ts` - Added Vitest configuration
2. `package.json` - Added test dependencies and scripts
3. `src/types/index.ts` - Aligned domain types with API types

## Next Steps (Plan C - API Implementation)

1. Create API client service layer
2. Implement fetch/axios wrappers using generated types
3. Add authentication handling
4. Create mock API server for development
5. Integrate API calls into components
