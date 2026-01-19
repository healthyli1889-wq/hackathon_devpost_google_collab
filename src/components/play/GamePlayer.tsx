import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Users, MapPin, MessageCircle, Lock, Globe, Volume2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { motion, AnimatePresence } from 'motion/react';

interface GamePlayerProps {
  game: any;
  onBack: () => void;
}

type ConversationChannel = 'public' | 'private' | 'overheard';

interface Message {
  id: number;
  type: 'system' | 'user' | 'agent' | 'action';
  channel: ConversationChannel;
  agentName?: string;
  agentId?: number;
  text: string;
  timestamp: number;
  isVisible: boolean; // Can the player see this?
}

export function GamePlayer({ game, onBack }: GamePlayerProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeChannel, setActiveChannel] = useState<ConversationChannel>('public');
  const [gameState, setGameState] = useState({
    location: 'Starting Location',
    inventory: [],
    activeAgents: game.agents.slice(0, 2),
    playerPosition: 'main-hall', // Used to determine what conversations are overheard
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize game with welcome message
    const initMessages: Message[] = [
      {
        id: 1,
        type: 'system',
        channel: 'public',
        text: `Welcome to ${game.title || 'your adventure'}!`,
        timestamp: Date.now(),
        isVisible: true,
      },
      {
        id: 2,
        type: 'system',
        channel: 'public',
        text: game.description || 'Your adventure begins...',
        timestamp: Date.now() + 100,
        isVisible: true,
      },
      {
        id: 3,
        type: 'system',
        channel: 'public',
        text: `You find yourself in ${game.world.setting || 'an unknown location'}. ${game.world.tone ? `The atmosphere is ${game.world.tone}.` : ''}`,
        timestamp: Date.now() + 200,
        isVisible: true,
      },
    ];

    setMessages(initMessages);

    // Simulate background agent conversations that player might overhear
    if (game.agents.length >= 2) {
      setTimeout(() => {
        const backgroundMsg: Message = {
          id: Date.now(),
          type: 'agent',
          channel: 'overheard',
          agentName: game.agents[0].name,
          agentId: game.agents[0].id,
          text: `*whispers to ${game.agents[1].name}* "Something strange is happening here..."`,
          timestamp: Date.now(),
          isVisible: false, // Player hasn't noticed yet
        };
        setMessages(prev => [...prev, backgroundMsg]);
      }, 3000);
    }
  }, [game]);

  useEffect(() => {
    // Auto-scroll to bottom when new visible messages appear
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages.filter(m => m.isVisible).length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userMessage: Message = {
      id: Date.now(),
      type: 'user',
      channel: 'public',
      text: input,
      timestamp: Date.now(),
      isVisible: true,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);

    // Simulate natural language processing
    setTimeout(() => {
      const response = generateResponse(input, game, gameState, activeChannel);
      setMessages((prev) => [...prev, ...response]);
      
      // Possibly reveal some overheard conversations
      if (Math.random() > 0.6) {
        revealOverheardConversation();
      }
      
      setIsProcessing(false);
    }, 1000);
  };

  const revealOverheardConversation = () => {
    setMessages(prev => prev.map(msg => 
      msg.channel === 'overheard' && !msg.isVisible && Math.random() > 0.5
        ? { ...msg, isVisible: true }
        : msg
    ));
  };

  const getChannelIcon = (channel: ConversationChannel) => {
    switch (channel) {
      case 'public': return <Globe className="size-3" />;
      case 'private': return <Lock className="size-3" />;
      case 'overheard': return <Volume2 className="size-3" />;
    }
  };

  const getChannelColor = (channel: ConversationChannel) => {
    switch (channel) {
      case 'public': return 'text-green-600 bg-green-50 border-green-200';
      case 'private': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'overheard': return 'text-orange-600 bg-orange-50 border-orange-200';
    }
  };

  const visibleMessages = messages.filter(m => m.isVisible);
  const filteredMessages = activeChannel === 'public' 
    ? visibleMessages
    : visibleMessages.filter(m => m.channel === activeChannel || m.type === 'system');

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg border-2 border-purple-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="size-4" />
            </Button>
            <div>
              <h2 className="text-xl font-bold text-purple-900">{game.title || 'Untitled Game'}</h2>
              <p className="text-sm text-muted-foreground">Interactive Story</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge className="bg-green-600">Playing</Badge>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Main Game Area */}
        <div className="lg:col-span-3 space-y-4">
          {/* Conversation Channels */}
          <Card className="p-4 border-2 border-purple-200">
            <div className="flex items-center gap-2">
              <MessageCircle className="size-5 text-purple-600" />
              <span className="font-semibold text-purple-900 mr-3">Conversation Channels</span>
              <div className="flex gap-2 flex-1">
                <Button
                  variant={activeChannel === 'public' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveChannel('public')}
                  className={activeChannel === 'public' ? 'bg-green-600 hover:bg-green-700' : 'border-green-300'}
                >
                  <Globe className="size-4 mr-2" />
                  Public ({visibleMessages.filter(m => m.channel === 'public').length})
                </Button>
                <Button
                  variant={activeChannel === 'private' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveChannel('private')}
                  className={activeChannel === 'private' ? 'bg-purple-600 hover:bg-purple-700' : 'border-purple-300'}
                >
                  <Lock className="size-4 mr-2" />
                  Private ({visibleMessages.filter(m => m.channel === 'private').length})
                </Button>
                <Button
                  variant={activeChannel === 'overheard' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveChannel('overheard')}
                  className={activeChannel === 'overheard' ? 'bg-orange-600 hover:bg-orange-700' : 'border-orange-300'}
                >
                  <Volume2 className="size-4 mr-2" />
                  Overheard ({visibleMessages.filter(m => m.channel === 'overheard').length})
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {activeChannel === 'public' && '📢 Open conversations everyone can hear'}
              {activeChannel === 'private' && '🔒 One-on-one conversations with NPCs'}
              {activeChannel === 'overheard' && '👂 Background conversations you\'ve noticed'}
            </p>
          </Card>

          {/* Conversation Display */}
          <Card className="border-2 border-purple-200 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getChannelIcon(activeChannel)}
                  <h3 className="font-bold">
                    {activeChannel === 'public' && 'Public Conversation'}
                    {activeChannel === 'private' && 'Private Messages'}
                    {activeChannel === 'overheard' && 'Overheard Conversations'}
                  </h3>
                </div>
                <Badge variant="outline" className="border-white/30 text-white">
                  {filteredMessages.length} messages
                </Badge>
              </div>
            </div>

            <ScrollArea className="h-[450px] p-6 bg-gradient-to-b from-purple-50/30 to-white">
              <div className="space-y-4">
                <AnimatePresence>
                  {filteredMessages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {message.type === 'system' && (
                        <div className="text-center">
                          <div className="inline-block bg-blue-100 text-blue-900 px-4 py-2 rounded-full text-sm">
                            {message.text}
                          </div>
                        </div>
                      )}
                      
                      {message.type === 'user' && (
                        <div className="flex justify-end">
                          <div className="bg-purple-600 text-white px-4 py-3 rounded-2xl rounded-tr-sm max-w-md">
                            <p className="text-sm">{message.text}</p>
                          </div>
                        </div>
                      )}
                      
                      {message.type === 'agent' && (
                        <div className="flex gap-3">
                          <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                            {message.agentName?.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-orange-900">{message.agentName}</span>
                              <Badge variant="outline" className={`text-xs ${getChannelColor(message.channel)}`}>
                                {getChannelIcon(message.channel)}
                                <span className="ml-1">{message.channel}</span>
                              </Badge>
                            </div>
                            <div className="bg-white border-2 border-orange-200 px-4 py-3 rounded-2xl rounded-tl-sm">
                              <p className="text-sm">{message.text}</p>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {message.type === 'action' && (
                        <div className="text-center">
                          <p className="text-sm text-purple-600 italic">✨ {message.text}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {isProcessing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-3"
                  >
                    <div className="bg-gray-200 w-10 h-10 rounded-full animate-pulse"></div>
                    <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>

            {/* Input Bar */}
            <form onSubmit={handleSubmit} className="border-t-2 border-purple-200 p-4 bg-white">
              <div className="flex gap-3">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Type in ${activeChannel} channel... (e.g., "talk to ${game.agents[0]?.name}" or "look around")`}
                  className="flex-1 border-purple-200"
                  disabled={isProcessing}
                />
                <Button
                  type="submit"
                  disabled={!input.trim() || isProcessing}
                  className="bg-gradient-to-r from-purple-600 to-purple-700"
                >
                  <Send className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                💡 Use natural language. Background conversations happen even when you don't see them!
              </p>
            </form>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          {/* World Info */}
          <Card className="p-4 border-2 border-blue-200">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="size-4 text-blue-600" />
              <h4 className="font-bold text-blue-900">Current Location</h4>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <p className="text-muted-foreground">Setting</p>
                <p className="font-semibold">{game.world.setting || 'Unknown'}</p>
              </div>
              {game.world.timePeriod && (
                <div>
                  <p className="text-muted-foreground">Time</p>
                  <p className="font-semibold">{game.world.timePeriod}</p>
                </div>
              )}
            </div>
          </Card>

          {/* Active Agents */}
          <Card className="p-4 border-2 border-orange-200">
            <div className="flex items-center gap-2 mb-3">
              <Users className="size-4 text-orange-600" />
              <h4 className="font-bold text-orange-900">Nearby Characters</h4>
            </div>
            <div className="space-y-2">
              {gameState.activeAgents.map((agent: any) => (
                <div key={agent.id} className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <p className="font-semibold text-orange-900">{agent.name}</p>
                  <p className="text-xs text-muted-foreground">{agent.role}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Hidden Conversations Hint */}
          <Card className="p-4 border-2 border-purple-200 bg-purple-50">
            <h4 className="font-bold text-purple-900 mb-2">💭 Living World</h4>
            <p className="text-xs text-muted-foreground">
              Agents are having conversations in the background. Pay attention and you might overhear something important!
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Generate responses with channel awareness
function generateResponse(input: string, game: any, gameState: any, activeChannel: ConversationChannel): Message[] {
  const lowerInput = input.toLowerCase();
  const responses: Message[] = [];
  const timestamp = Date.now();

  // Look/Examine
  if (lowerInput.includes('look') || lowerInput.includes('examine')) {
    responses.push({
      id: timestamp,
      type: 'system',
      channel: 'public',
      text: `You carefully examine your surroundings. ${game.world.setting || 'The area'} ${game.world.tone ? `has a ${game.world.tone} atmosphere.` : 'is interesting.'}`,
      timestamp,
      isVisible: true,
    });
  }
  // Talk to agent
  else if (lowerInput.includes('talk') || lowerInput.includes('speak')) {
    const agent = game.agents.find((a: any) => lowerInput.includes(a.name.toLowerCase())) || game.agents[0];
    const isPrivate = lowerInput.includes('privately') || lowerInput.includes('private');
    const channel: ConversationChannel = isPrivate ? 'private' : 'public';
    
    if (agent) {
      responses.push({
        id: timestamp,
        type: 'agent',
        channel,
        agentName: agent.name,
        agentId: agent.id,
        text: agent.personality
          ? `"${agent.personality.split(',')[0]}," ${agent.name} says ${isPrivate ? 'quietly' : ''}.`
          : `"Hello," ${agent.name} responds.`,
        timestamp,
        isVisible: true,
      });
      
      if (agent.goal) {
        responses.push({
          id: timestamp + 1,
          type: 'agent',
          channel,
          agentName: agent.name,
          agentId: agent.id,
          text: `"My goal is ${agent.goal.toLowerCase()}. ${isPrivate ? 'Between you and me, ' : ''}Perhaps you can help?"`,
          timestamp: timestamp + 500,
          isVisible: true,
        });
      }
    }
  }
  // Listen for overheard conversations
  else if (lowerInput.includes('listen') || lowerInput.includes('eavesdrop')) {
    responses.push({
      id: timestamp,
      type: 'system',
      channel: 'public',
      text: 'You focus on the ambient sounds around you...',
      timestamp,
      isVisible: true,
    });
    
    // Reveal an overheard conversation
    if (game.agents.length >= 2) {
      responses.push({
        id: timestamp + 1,
        type: 'agent',
        channel: 'overheard',
        agentName: game.agents[1].name,
        agentId: game.agents[1].id,
        text: `*speaking to someone else* "We need to be careful. Things aren't what they seem..."`,
        timestamp: timestamp + 1000,
        isVisible: true,
      });
    }
  }
  // Default response
  else {
    responses.push({
      id: timestamp,
      type: 'system',
      channel: 'public',
      text: `You ${input}.`,
      timestamp,
      isVisible: true,
    });

    // Sometimes an agent reacts in the current channel
    if (Math.random() > 0.5 && game.agents.length > 0) {
      const randomAgent = game.agents[Math.floor(Math.random() * Math.min(2, game.agents.length))];
      responses.push({
        id: timestamp + 1,
        type: 'agent',
        channel: activeChannel === 'private' ? 'private' : 'public',
        agentName: randomAgent.name,
        agentId: randomAgent.id,
        text: `"Interesting move," ${randomAgent.name} comments.`,
        timestamp: timestamp + 500,
        isVisible: true,
      });
    }
  }

  return responses;
}
