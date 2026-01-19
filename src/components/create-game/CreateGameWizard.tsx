import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Users, MapPin, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { AgentConversationViewer } from '../agents/AgentConversationViewer';
import { WorldController } from '../world/WorldController';

interface CreateGameWizardProps {
  onBack: () => void;
  onComplete: (game: any) => void;
}

export function CreateGameWizard({ onBack, onComplete }: CreateGameWizardProps) {
  const [step, setStep] = useState(1);
  const [gameData, setGameData] = useState({
    title: '',
    description: '',
    genre: '',
    mechanics: '',
    mechanicsFeedback: '',
    world: {
      setting: '',
      timePeriod: '',
      tone: '',
      rules: '',
    },
    agents: [] as any[],
  });

  const [showAgentConversation, setShowAgentConversation] = useState(false);

  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  const updateGameData = (field: string, value: any) => {
    setGameData((prev) => ({ ...prev, [field]: value }));
  };

  const addAgent = (agent: any) => {
    setGameData((prev) => ({
      ...prev,
      agents: [...prev.agents, { ...agent, id: Date.now() }],
    }));
  };

  const handleComplete = () => {
    onComplete(gameData);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Progress Header */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg border-2 border-orange-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="size-4" />
            </Button>
            <div>
              <h2 className="text-xl font-bold text-orange-900">Quick Create Wizard</h2>
              <p className="text-sm text-muted-foreground">Step {step} of {totalSteps}</p>
            </div>
          </div>
          <Badge className="bg-orange-100 text-orange-700">Regular User Mode</Badge>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Card className="p-8 border-2 border-orange-200">
            {/* Step 1: Game Basics */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-100 p-3 rounded-xl">
                    <Sparkles className="size-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-orange-900">Game Basics</h3>
                    <p className="text-sm text-muted-foreground">Tell us about your game idea</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Game Title</Label>
                    <Input
                      id="title"
                      placeholder="The Mystery of the Lost Temple"
                      value={gameData.title}
                      onChange={(e) => updateGameData('title', e.target.value)}
                      className="border-orange-200 focus:border-orange-400"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Brief Description</Label>
                    <Textarea
                      id="description"
                      placeholder="A thrilling adventure where you explore ancient ruins and solve puzzles..."
                      value={gameData.description}
                      onChange={(e) => updateGameData('description', e.target.value)}
                      rows={4}
                      className="border-orange-200 focus:border-orange-400"
                    />
                  </div>

                  <div>
                    <Label htmlFor="genre">Genre</Label>
                    <Input
                      id="genre"
                      placeholder="Mystery, Fantasy, Sci-Fi, Horror, etc."
                      value={gameData.genre}
                      onChange={(e) => updateGameData('genre', e.target.value)}
                      className="border-orange-200 focus:border-orange-400"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Game Mechanics */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-100 p-3 rounded-xl">
                    <Zap className="size-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-orange-900">Game Mechanics</h3>
                    <p className="text-sm text-muted-foreground">What gameplay features do you want?</p>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl mb-6">
                  <p className="text-sm text-blue-900">
                    <strong>What are game mechanics?</strong> These are the rules and systems that define how players interact with your game. Describe the gameplay features you envision.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="mechanics">Describe Your Game Mechanics</Label>
                    <Textarea
                      id="mechanics"
                      placeholder="e.g., Players can explore freely, engage in turn-based combat, collect items, talk to NPCs, solve puzzles..."
                      value={gameData.mechanics}
                      onChange={(e) => {
                        updateGameData('mechanics', e.target.value);
                        // Generate feedback when user types
                        if (e.target.value.length > 20) {
                          setTimeout(() => {
                            updateGameData('mechanicsFeedback', generateMechanicsFeedback(e.target.value));
                          }, 500);
                        } else {
                          updateGameData('mechanicsFeedback', '');
                        }
                      }}
                      rows={6}
                      className="border-orange-200 focus:border-orange-400"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Describe what players can do in your game. Be as detailed or broad as you like.
                    </p>
                  </div>

                  {gameData.mechanicsFeedback && (
                    <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-xl border-2 border-cyan-200">
                      <div className="flex items-start gap-3">
                        <div className="bg-cyan-500 rounded-lg p-2">
                          <Sparkles className="size-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-cyan-900 mb-2">AI Feedback</h4>
                          <p className="text-sm text-cyan-900">{gameData.mechanicsFeedback}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
                    <h4 className="font-bold text-amber-900 mb-2">💡 Examples</h4>
                    <div className="space-y-2 text-sm">
                      <p className="text-amber-900">
                        <strong>Exploration focus:</strong> "Players explore an open world, discover hidden locations, and uncover secrets through environmental storytelling."
                      </p>
                      <p className="text-amber-900">
                        <strong>Dialogue-driven:</strong> "Heavy focus on conversations. Player choices in dialogue affect relationships and story outcomes."
                      </p>
                      <p className="text-amber-900">
                        <strong>Combat-oriented:</strong> "Real-time combat system with dodging, blocking, and special abilities. Players fight enemies and bosses."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: World Settings */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <MapPin className="size-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-blue-900">World Settings</h3>
                    <p className="text-sm text-muted-foreground">Define your game world</p>
                  </div>
                </div>

                <WorldController
                  world={gameData.world}
                  onChange={(world) => updateGameData('world', world)}
                  mode="simple"
                />
              </div>
            )}

            {/* Step 4: Create AI Agents */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-100 p-3 rounded-xl">
                    <Users className="size-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-green-900">AI Agents (Characters)</h3>
                    <p className="text-sm text-muted-foreground">Create characters that will live in your world</p>
                  </div>
                </div>

                <AgentForm onAddAgent={addAgent} />

                {gameData.agents.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Your Agents ({gameData.agents.length})</Label>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setShowAgentConversation(!showAgentConversation)}
                        className="border-green-400 text-green-700 hover:bg-green-50"
                      >
                        {showAgentConversation ? 'Hide' : 'Preview'} Conversation
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {gameData.agents.map((agent) => (
                        <div key={agent.id} className="p-4 bg-green-50 border-2 border-green-200 rounded-xl">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-bold text-green-900">{agent.name}</h4>
                              <p className="text-sm text-muted-foreground">{agent.role}</p>
                              <p className="text-sm mt-2">{agent.personality}</p>
                            </div>
                            <Badge className="bg-green-600">{agent.goal}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 5: Review & Generate */}
            {step === 5 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-purple-100 p-3 rounded-xl">
                    <Check className="size-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-purple-900">Review & Generate</h3>
                    <p className="text-sm text-muted-foreground">Your game is ready!</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-purple-50 p-6 border-2 border-purple-200 rounded-xl">
                    <h4 className="font-bold text-purple-900 mb-2">{gameData.title || 'Untitled Game'}</h4>
                    <p className="text-sm text-muted-foreground mb-4">{gameData.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">{gameData.genre}</Badge>
                      <Badge variant="outline">{gameData.agents.length} Agents</Badge>
                      <Badge variant="outline">{gameData.world.setting}</Badge>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-xl">
                    <p className="text-sm text-blue-900">
                      <strong>Ready to play!</strong> Your game world has been configured with {gameData.agents.length} AI agents who will interact autonomously. Click "Start Playing" to begin your adventure.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
              >
                <ArrowLeft className="size-4 mr-2" />
                Previous
              </Button>
              {step < totalSteps ? (
                <Button
                  onClick={() => setStep((s) => s + 1)}
                  className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                >
                  Next
                  <ArrowRight className="size-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleComplete}
                  className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                >
                  Start Playing
                  <Sparkles className="size-4 ml-2" />
                </Button>
              )}
            </div>
          </Card>
        </div>

        {/* Sidebar - Agent Conversation */}
        <div className="lg:col-span-1">
          {showAgentConversation && gameData.agents.length >= 2 && (
            <AgentConversationViewer agents={gameData.agents} world={gameData.world} />
          )}
        </div>
      </div>
    </div>
  );
}

function AgentForm({ onAddAgent }: { onAddAgent: (agent: any) => void }) {
  const [agent, setAgent] = useState({
    name: '',
    role: '',
    personality: '',
    goal: '',
  });

  const handleSubmit = () => {
    if (agent.name && agent.role) {
      onAddAgent(agent);
      setAgent({ name: '', role: '', personality: '', goal: '' });
    }
  };

  return (
    <div className="space-y-4 p-4 bg-green-50 border-2 border-green-200 rounded-xl">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="agentName">Agent Name</Label>
          <Input
            id="agentName"
            placeholder="Detective Smith"
            value={agent.name}
            onChange={(e) => setAgent({ ...agent, name: e.target.value })}
            className="border-green-300"
          />
        </div>
        <div>
          <Label htmlFor="agentRole">Role</Label>
          <Input
            id="agentRole"
            placeholder="Investigator"
            value={agent.role}
            onChange={(e) => setAgent({ ...agent, role: e.target.value })}
            className="border-green-300"
          />
        </div>
      </div>
      <div>
        <Label htmlFor="agentPersonality">Personality</Label>
        <Textarea
          id="agentPersonality"
          placeholder="Brave, curious, skeptical of authority..."
          value={agent.personality}
          onChange={(e) => setAgent({ ...agent, personality: e.target.value })}
          rows={2}
          className="border-green-300"
        />
      </div>
      <div>
        <Label htmlFor="agentGoal">Goal</Label>
        <Input
          id="agentGoal"
          placeholder="Solve the mystery"
          value={agent.goal}
          onChange={(e) => setAgent({ ...agent, goal: e.target.value })}
          className="border-green-300"
        />
      </div>
      <Button
        onClick={handleSubmit}
        disabled={!agent.name || !agent.role}
        className="w-full bg-green-600 hover:bg-green-700"
      >
        <Users className="size-4 mr-2" />
        Add Agent
      </Button>
    </div>
  );
}

function generateMechanicsFeedback(mechanics: string): string {
  // Simple AI feedback generation
  if (mechanics.includes('exploration')) {
    return 'Great! Exploration is a key feature that can make your game engaging and immersive.';
  } else if (mechanics.includes('combat')) {
    return 'Combat adds a dynamic element to your game. Consider adding different types of enemies and abilities.';
  } else if (mechanics.includes('dialogue')) {
    return 'Dialogue-driven games can create deep, emotional connections with players. Think about branching storylines and character development.';
  } else if (mechanics.includes('puzzles')) {
    return 'Puzzles are a fun way to challenge players and keep them engaged. Consider different types of puzzles to fit your game world.';
  } else {
    return 'Your mechanics sound interesting! Consider adding more details to make them more specific.';
  }
}