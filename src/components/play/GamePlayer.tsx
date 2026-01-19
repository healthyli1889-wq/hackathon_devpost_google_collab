import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Users, MapPin, Sparkles, Terminal } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { motion } from 'motion/react';

interface GamePlayerProps {
  game: any;
  onBack: () => void;
}

export function GamePlayer({ game, onBack }: GamePlayerProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [gameState, setGameState] = useState({
    location: 'Starting Location',
    inventory: [],
    activeAgents: game.agents.slice(0, 2),
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize game with welcome message
    setMessages([
      {
        type: 'system',
        text: `Welcome to ${game.title || 'your adventure'}!`,
        timestamp: Date.now(),
      },
      {
        type: 'system',
        text: game.description || 'Your adventure begins...',
        timestamp: Date.now() + 100,
      },
      {
        type: 'system',
        text: `You find yourself in ${game.world.setting || 'an unknown location'}. ${game.world.tone ? `The atmosphere is ${game.world.tone}.` : ''}`,
        timestamp: Date.now() + 200,
      },
    ]);

    // Agents introduce themselves
    if (game.agents.length > 0) {
      setTimeout(() => {
        game.agents.slice(0, 2).forEach((agent: any, index: number) => {
          setTimeout(() => {
            setMessages((prev) => [
              ...prev,
              {
                type: 'agent',
                agentName: agent.name,
                agentId: agent.id,
                text: `*${agent.name} appears* "${agent.personality ? agent.personality.split(',')[0] : 'Hello'}, I'm ${agent.name}."`,
                timestamp: Date.now(),
              },
            ]);
          }, index * 1500);
        });
      }, 1000);
    }
  }, [game]);

  useEffect(() => {
    // Auto-scroll to bottom
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userMessage = {
      type: 'user',
      text: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);

    // Simulate natural language processing
    setTimeout(() => {
      const response = generateResponse(input, game, gameState);
      setMessages((prev) => [...prev, ...response]);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg border-2 border-orange-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="size-4" />
            </Button>
            <div>
              <h2 className="text-xl font-bold text-orange-900">{game.title || 'Untitled Game'}</h2>
              <p className="text-sm text-muted-foreground">Text Parser Game</p>
            </div>
          </div>
          <Badge className="bg-orange-600">Playing</Badge>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Game Display */}
        <div className="lg:col-span-3">
          <Card className="border-2 border-orange-200 overflow-hidden">
            {/* Game Screen */}
            <div className="bg-gradient-to-br from-gray-900 to-orange-900 p-6">
              <div className="flex items-center gap-2 text-orange-400 mb-4">
                <Terminal className="size-5" />
                <span className="font-mono">TextVerse Parser v1.0</span>
              </div>

              <ScrollArea className="h-[500px] font-mono text-sm">
                <div className="space-y-3 pr-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {message.type === 'system' && (
                        <div className="text-cyan-400">
                          <span className="text-cyan-600">{'>'} </span>
                          {message.text}
                        </div>
                      )}
                      {message.type === 'user' && (
                        <div className="text-white">
                          <span className="text-yellow-400">You: </span>
                          {message.text}
                        </div>
                      )}
                      {message.type === 'agent' && (
                        <div className="text-green-300">
                          <span className="text-green-500">{message.agentName}: </span>
                          {message.text}
                        </div>
                      )}
                      {message.type === 'action' && (
                        <div className="text-purple-300 italic">
                          <span className="text-purple-500">* </span>
                          {message.text}
                        </div>
                      )}
                    </motion.div>
                  ))}
                  {isProcessing && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-gray-500 flex items-center gap-2"
                    >
                      <Sparkles className="size-4 animate-pulse" />
                      <span>Processing...</span>
                    </motion.div>
                  )}
                  <div ref={scrollRef} />
                </div>
              </ScrollArea>
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSubmit} className="border-t-2 border-orange-200 p-4 bg-white">
              <div className="flex gap-3">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your command in natural language... (e.g., 'talk to the detective' or 'examine the room')"
                  className="flex-1 border-orange-200 font-mono"
                  disabled={isProcessing}
                />
                <Button
                  type="submit"
                  disabled={!input.trim() || isProcessing}
                  className="bg-gradient-to-r from-orange-600 to-red-600"
                >
                  <Send className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                💡 Use natural language - no need for cryptic commands!
              </p>
            </form>
          </Card>
        </div>

        {/* Sidebar - Game Info */}
        <div className="lg:col-span-1 space-y-4">
          {/* World Info */}
          <Card className="p-4 border-2 border-blue-200">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="size-4 text-blue-600" />
              <h4 className="font-bold text-blue-900">World</h4>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <p className="text-muted-foreground">Location</p>
                <p className="font-semibold">{game.world.setting || 'Unknown'}</p>
              </div>
              {game.world.timePeriod && (
                <div>
                  <p className="text-muted-foreground">Time</p>
                  <p className="font-semibold">{game.world.timePeriod}</p>
                </div>
              )}
              {game.world.tone && (
                <div>
                  <p className="text-muted-foreground">Atmosphere</p>
                  <p className="font-semibold">{game.world.tone}</p>
                </div>
              )}
            </div>
          </Card>

          {/* Active Agents */}
          <Card className="p-4 border-2 border-green-200">
            <div className="flex items-center gap-2 mb-3">
              <Users className="size-4 text-green-600" />
              <h4 className="font-bold text-green-900">Active Agents</h4>
            </div>
            <div className="space-y-2">
              {gameState.activeAgents.map((agent: any) => (
                <div key={agent.id} className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="font-semibold text-green-900">{agent.name}</p>
                  <p className="text-xs text-muted-foreground">{agent.role}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Commands */}
          <Card className="p-4 border-2 border-orange-200">
            <h4 className="font-bold text-orange-900 mb-3">Quick Commands</h4>
            <div className="space-y-2">
              {[
                'look around',
                'talk to ' + (game.agents[0]?.name || 'someone'),
                'examine room',
                'check inventory',
              ].map((cmd) => (
                <Button
                  key={cmd}
                  variant="outline"
                  size="sm"
                  onClick={() => setInput(cmd)}
                  className="w-full justify-start text-left text-xs border-orange-200 hover:bg-orange-50"
                >
                  {cmd}
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Simulate natural language processing and game responses
function generateResponse(input: string, game: any, gameState: any): any[] {
  const lowerInput = input.toLowerCase();
  const responses: any[] = [];

  // Look/Examine
  if (lowerInput.includes('look') || lowerInput.includes('examine')) {
    responses.push({
      type: 'system',
      text: `You carefully examine your surroundings. ${game.world.setting || 'The area'} ${game.world.tone ? `has a ${game.world.tone} atmosphere.` : 'is interesting.'}`,
      timestamp: Date.now(),
    });
  }
  // Talk to agent
  else if (lowerInput.includes('talk') || lowerInput.includes('speak')) {
    const agent = game.agents.find((a: any) => lowerInput.includes(a.name.toLowerCase())) || game.agents[0];
    if (agent) {
      responses.push({
        type: 'agent',
        agentName: agent.name,
        agentId: agent.id,
        text: agent.personality
          ? `"${agent.personality.split(',')[0]}," ${agent.name} says thoughtfully.`
          : `"Hello," ${agent.name} responds.`,
        timestamp: Date.now(),
      });
      if (agent.goal) {
        responses.push({
          type: 'agent',
          agentName: agent.name,
          agentId: agent.id,
          text: `"My goal is ${agent.goal.toLowerCase()}. Perhaps you can help?"`,
          timestamp: Date.now() + 500,
        });
      }
    }
  }
  // Inventory
  else if (lowerInput.includes('inventory') || lowerInput.includes('items')) {
    responses.push({
      type: 'system',
      text: gameState.inventory.length > 0
        ? `You have: ${gameState.inventory.join(', ')}`
        : 'Your inventory is empty.',
      timestamp: Date.now(),
    });
  }
  // Default response
  else {
    responses.push({
      type: 'system',
      text: `You ${input}. The world responds to your action...`,
      timestamp: Date.now(),
    });

    // Sometimes an agent reacts
    if (Math.random() > 0.5 && game.agents.length > 0) {
      const randomAgent = game.agents[Math.floor(Math.random() * Math.min(2, game.agents.length))];
      responses.push({
        type: 'agent',
        agentName: randomAgent.name,
        agentId: randomAgent.id,
        text: `"Interesting move," ${randomAgent.name} comments.`,
        timestamp: Date.now() + 500,
      });
    }
  }

  return responses;
}