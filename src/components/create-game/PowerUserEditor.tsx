import React, { useState } from 'react';
import { ArrowLeft, Save, Play, Users, Globe, FileJson, Plus, Trash2, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { AgentConversationViewer } from '../agents/AgentConversationViewer';
import { WorldController } from '../world/WorldController';
import { ScrollArea } from '../ui/scroll-area';
import { FormField } from '../shared/FormField';
import { GradientButton } from '../shared/GradientButton';
import { BORDERS } from '@/constants';

interface PowerUserEditorProps {
  onBack: () => void;
  onComplete: (game: any) => void;
}

export function PowerUserEditor({ onBack, onComplete }: PowerUserEditorProps) {
  const [gameData, setGameData] = useState({
    title: '',
    description: '',
    world: {
      setting: '',
      timePeriod: '',
      tone: '',
      rules: '',
    },
    agents: [] as any[],
    dialogueTree: [] as any[],
    locations: [] as any[],
  });

  const [activeAgent, setActiveAgent] = useState<any>(null);
  const [showPreview, setShowPreview] = useState(false);

  const addAgent = () => {
    const newAgent = {
      id: Date.now(),
      name: 'New Agent',
      role: 'Character',
      personality: '',
      goal: '',
      knowledge: '',
      dialogues: [],
    };
    setGameData((prev) => ({ ...prev, agents: [...prev.agents, newAgent] }));
    setActiveAgent(newAgent);
  };

  const updateAgent = (id: number, updates: any) => {
    setGameData((prev) => ({
      ...prev,
      agents: prev.agents.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    }));
    if (activeAgent?.id === id) {
      setActiveAgent({ ...activeAgent, ...updates });
    }
  };

  const deleteAgent = (id: number) => {
    setGameData((prev) => ({
      ...prev,
      agents: prev.agents.filter((a) => a.id !== id),
    }));
    if (activeAgent?.id === id) {
      setActiveAgent(null);
    }
  };

  const addLocation = () => {
    const newLocation = {
      id: Date.now(),
      name: 'New Location',
      description: '',
      connections: [],
      objects: [],
    };
    setGameData((prev) => ({ ...prev, locations: [...prev.locations, newLocation] }));
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className={`bg-white rounded-2xl p-6 mb-6 shadow-lg border-2 ${BORDERS.orange}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="size-4" />
            </Button>
            <div>
              <h2 className="text-xl font-bold text-orange-900">Power Editor</h2>
              <p className="text-sm text-muted-foreground">Advanced game development tools</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowPreview(!showPreview)}
              className="border-orange-400 text-orange-700"
            >
              <Eye className="size-4 mr-2" />
              {showPreview ? 'Hide' : 'Show'} Preview
            </Button>
            <Button variant="outline" className="border-orange-400 text-orange-700">
              <Save className="size-4 mr-2" />
              Save Draft
            </Button>
            <GradientButton
              onClick={() => onComplete(gameData)}
              variant="orange"
              icon={Play}
            >
              Test Game
            </GradientButton>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-2">
          <Card className={`p-6 border-2 ${BORDERS.orange}`}>
            <Tabs defaultValue="metadata">
              <TabsList className="grid grid-cols-4 mb-6">
                <TabsTrigger value="metadata">Metadata</TabsTrigger>
                <TabsTrigger value="world">World</TabsTrigger>
                <TabsTrigger value="agents">Agents</TabsTrigger>
                <TabsTrigger value="locations">Locations</TabsTrigger>
              </TabsList>

              {/* Metadata Tab */}
              <TabsContent value="metadata" className="space-y-6">
                <FormField
                  label="Game Title"
                  id="title"
                  value={gameData.title}
                  onChange={(value) => setGameData({ ...gameData, title: value })}
                  inputClassName={BORDERS.orange}
                />
                <FormField
                  label="Description"
                  id="description"
                  type="textarea"
                  value={gameData.description}
                  onChange={(value) => setGameData({ ...gameData, description: value })}
                  rows={6}
                  inputClassName={BORDERS.orange}
                />
                <div className="bg-orange-50 p-4 rounded-xl">
                  <h4 className="font-bold text-orange-900 mb-2">Project Stats</h4>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Agents</p>
                      <p className="text-2xl font-bold text-orange-600">{gameData.agents.length}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Locations</p>
                      <p className="text-2xl font-bold text-orange-600">{gameData.locations.length}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Dialogues</p>
                      <p className="text-2xl font-bold text-orange-600">{gameData.dialogueTree.length}</p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* World Tab */}
              <TabsContent value="world">
                <WorldController
                  world={gameData.world}
                  onChange={(world) => setGameData({ ...gameData, world })}
                  mode="advanced"
                />
              </TabsContent>

              {/* Agents Tab */}
              <TabsContent value="agents" className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>AI Agents ({gameData.agents.length})</Label>
                  <GradientButton onClick={addAgent} size="sm" variant="green" icon={Plus}>
                    New Agent
                  </GradientButton>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {gameData.agents.map((agent) => (
                    <div
                      key={agent.id}
                      onClick={() => setActiveAgent(agent)}
                      className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        activeAgent?.id === agent.id
                          ? `${BORDERS.green} bg-green-50`
                          : `border-gray-200 hover:${BORDERS.green}`
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-bold">{agent.name}</h4>
                          <p className="text-sm text-muted-foreground">{agent.role}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteAgent(agent.id);
                          }}
                        >
                          <Trash2 className="size-4 text-destructive" />
                        </Button>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {agent.dialogues?.length || 0} dialogues
                      </Badge>
                    </div>
                  ))}
                </div>

                {activeAgent && (
                  <Card className={`p-6 bg-green-50 border-2 ${BORDERS.green}`}>
                    <h4 className="font-bold text-green-900 mb-4">Editing: {activeAgent.name}</h4>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          label="Name"
                          id="agent-name"
                          value={activeAgent.name}
                          onChange={(value) => updateAgent(activeAgent.id, { name: value })}
                          inputClassName="border-green-300"
                        />
                        <FormField
                          label="Role"
                          id="agent-role"
                          value={activeAgent.role}
                          onChange={(value) => updateAgent(activeAgent.id, { role: value })}
                          inputClassName="border-green-300"
                        />
                      </div>
                      <FormField
                        label="Personality Traits"
                        id="agent-personality"
                        type="textarea"
                        value={activeAgent.personality}
                        onChange={(value) => updateAgent(activeAgent.id, { personality: value })}
                        rows={3}
                        inputClassName="border-green-300"
                        placeholder="Describe personality, quirks, speech patterns..."
                      />
                      <FormField
                        label="Goals & Motivations"
                        id="agent-goal"
                        type="textarea"
                        value={activeAgent.goal}
                        onChange={(value) => updateAgent(activeAgent.id, { goal: value })}
                        rows={3}
                        inputClassName="border-green-300"
                        placeholder="What does this agent want to achieve?"
                      />
                      <FormField
                        label="Knowledge Base"
                        id="agent-knowledge"
                        type="textarea"
                        value={activeAgent.knowledge}
                        onChange={(value) => updateAgent(activeAgent.id, { knowledge: value })}
                        rows={4}
                        inputClassName="border-green-300"
                        placeholder="What does this agent know? History, secrets, information..."
                      />
                    </div>
                  </Card>
                )}
              </TabsContent>

              {/* Locations Tab */}
              <TabsContent value="locations" className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Locations ({gameData.locations.length})</Label>
                  <GradientButton onClick={addLocation} size="sm" variant="blue" icon={Plus}>
                    New Location
                  </GradientButton>
                </div>

                <div className="space-y-3">
                  {gameData.locations.map((location) => (
                    <div key={location.id} className={`p-4 bg-blue-50 border-2 ${BORDERS.blue} rounded-xl`}>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-blue-900">{location.name}</h4>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            setGameData((prev) => ({
                              ...prev,
                              locations: prev.locations.filter((l) => l.id !== location.id),
                            }))
                          }
                        >
                          <Trash2 className="size-4 text-destructive" />
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">{location.description || 'No description'}</p>
                    </div>
                  ))}
                </div>

                {gameData.locations.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <Globe className="size-12 mx-auto mb-4 opacity-50" />
                    <p>No locations yet. Create your first location to start building your world.</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </Card>
        </div>

        {/* Sidebar - Preview */}
        <div className="lg:col-span-1">
          {showPreview && (
            <Card className={`p-6 border-2 ${BORDERS.purple} sticky top-24`}>
              <h4 className="font-bold text-purple-900 mb-4">Live Preview</h4>
              {gameData.agents.length >= 2 ? (
                <AgentConversationViewer agents={gameData.agents} world={gameData.world} />
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="size-12 mx-auto mb-4 opacity-50" />
                  <p className="text-sm">Add at least 2 agents to preview their conversation</p>
                </div>
              )}
            </Card>
          )}

          {!showPreview && (
            <Card className={`p-6 border-2 ${BORDERS.orange} sticky top-24`}>
              <h4 className="font-bold text-orange-900 mb-4">Quick Tips</h4>
              <div className="space-y-4 text-sm">
                <div className="p-3 bg-orange-50 rounded-lg">
                  <p className="font-bold text-orange-900 mb-1">💡 Agent Personalities</p>
                  <p className="text-muted-foreground">
                    Be specific about speech patterns, quirks, and behaviors. This helps agents feel unique.
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-bold text-blue-900 mb-1">🌍 World Rules</p>
                  <p className="text-muted-foreground">
                    Define clear rules and constraints. This prevents agents from breaking immersion.
                  </p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-bold text-green-900 mb-1">🎯 Agent Goals</p>
                  <p className="text-muted-foreground">
                    Conflicting goals create interesting dynamics between agents.
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
