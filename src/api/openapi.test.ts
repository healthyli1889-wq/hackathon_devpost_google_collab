import { describe, it, expect } from 'vitest'
import type { components } from '../types/api'

type Game = components['schemas']['Game']
type Agent = components['schemas']['Agent']
type World = components['schemas']['World']
type PlayerAction = components['schemas']['PlayerAction']
type GameEvent = components['schemas']['GameEvent']
type CommunityGame = components['schemas']['CommunityGame']

describe('OpenAPI Types', () => {
  it('Game type has required fields', () => {
    const game: Game = {
      id: 'game-1',
      title: 'Test Game',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    }
    expect(game.id).toBe('game-1')
    expect(game.title).toBe('Test Game')
  })

  it('Agent type has required fields', () => {
    const agent: Agent = {
      id: 'agent-1',
      name: 'Detective',
      role: 'investigator',
    }
    expect(agent.id).toBe('agent-1')
    expect(agent.name).toBe('Detective')
    expect(agent.role).toBe('investigator')
  })

  it('World type has optional fields', () => {
    const world: World = {
      setting: 'Victorian London',
      timePeriod: '1890s',
      tone: 'mysterious',
      rules: ['No magic', 'Realistic detective work'],
    }
    expect(world.setting).toBe('Victorian London')
  })

  it('PlayerAction type has required fields', () => {
    const action: PlayerAction = {
      playerId: 'player-1',
      action: 'look around the room',
    }
    expect(action.playerId).toBe('player-1')
    expect(action.action).toBe('look around the room')
  })

  it('GameEvent type has correct enum values', () => {
    const event: GameEvent = {
      id: 'event-1',
      type: 'agent_response',
      content: 'The detective looks up from his notes.',
      timestamp: '2024-01-01T00:00:00Z',
    }
    expect(event.type).toBe('agent_response')
    expect(['agent_response', 'action_result', 'system_message', 'game_state_update']).toContain(event.type)
  })

  it('CommunityGame type has required fields', () => {
    const communityGame: CommunityGame = {
      id: 'community-1',
      title: 'Popular Mystery',
      creator: 'TestUser',
    }
    expect(communityGame.id).toBe('community-1')
    expect(communityGame.creator).toBe('TestUser')
  })
})
