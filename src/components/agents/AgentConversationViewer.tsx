import React, { useState, useEffect } from 'react';
import { MessageCircle, Sparkles, Zap } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { motion } from 'motion/react';

interface AgentConversationViewerProps {
  agents: any[];
  world: any;
}

export function AgentConversationViewer({ agents, world }: AgentConversationViewerProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Simulate AI agents having a conversation
  useEffect(() => {
    if (agents.length < 2) return;

    setMessages([]);
    setIsGenerating(true);

    // Generate a sample conversation based on agents
    const generateConversation = () => {
      const conversation = [
        {
          id: 1,
          agentId: agents[0].id,
          agentName: agents[0].name,
          text: `Hello everyone. I'm ${agents[0].name}, ${agents[0].role}. ${agents[0].goal || 'I have my own objectives here.'}`,
          timestamp: Date.now(),
        },
        {
          id: 2,
          agentId: agents[1].id,
          agentName: agents[1].name,
          text: `Greetings ${agents[0].name}. I'm ${agents[1].name}. ${agents[1].personality ? `People say I'm ${agents[1].personality.split(',')[0]}.` : ''}`,
          timestamp: Date.now() + 1000,
        },
      ];

      if (agents.length > 2) {
        conversation.push({
          id: 3,
          agentId: agents[2].id,
          agentName: agents[2].name,
          text: `Interesting to meet you both. I've been observing the situation. ${agents[2].goal || ''}`,
          timestamp: Date.now() + 2000,
        });
      }

      // Add contextual dialogue based on world
      if (world.setting) {
        conversation.push({
          id: 4,
          agentId: agents[0].id,
          agentName: agents[0].name,
          text: `This ${world.setting} is quite remarkable. What brings you here?`,
          timestamp: Date.now() + 3000,
        });
      }

      conversation.push({
        id: conversation.length + 1,
        agentId: agents[1].id,
        agentName: agents[1].name,
        text: agents[1].goal ? `I'm here because ${agents[1].goal.toLowerCase()}.` : 'I have my reasons for being here.',
        timestamp: Date.now() + 4000,
      });

      return conversation;
    };

    const conversation = generateConversation();

    // Animate messages appearing
    conversation.forEach((msg, index) => {
      setTimeout(() => {
        setMessages((prev) => [...prev, msg]);
        if (index === conversation.length - 1) {
          setIsGenerating(false);
        }
      }, index * 1500);
    });
  }, [agents, world]);

  const getAgentColor = (agentId: number) => {
    const colors = [
      'bg-purple-100 border-purple-300 text-purple-900',
      'bg-blue-100 border-blue-300 text-blue-900',
      'bg-green-100 border-green-300 text-green-900',
      'bg-orange-100 border-orange-300 text-orange-900',
      'bg-pink-100 border-pink-300 text-pink-900',
    ];
    const index = agents.findIndex((a) => a.id === agentId);
    return colors[index % colors.length];
  };

  const getAgentBadgeColor = (agentId: number) => {
    const colors = ['bg-purple-600', 'bg-blue-600', 'bg-green-600', 'bg-orange-600', 'bg-pink-600'];
    const index = agents.findIndex((a) => a.id === agentId);
    return colors[index % colors.length];
  };

  return (
    <Card className="border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white">
        <div className="flex items-center gap-2 mb-1">
          <MessageCircle className="size-5" />
          <h4 className="font-bold">Agent Conversation</h4>
        </div>
        <p className="text-sm text-purple-100">Live preview of AI agents interacting</p>
      </div>

      <ScrollArea className="h-[500px] p-4">
        <div className="space-y-4">
          {messages.length === 0 && !isGenerating && (
            <div className="text-center py-12 text-muted-foreground">
              <Sparkles className="size-12 mx-auto mb-4 opacity-50" />
              <p>Waiting for agents to start conversation...</p>
            </div>
          )}

          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`p-4 rounded-xl border-2 ${getAgentColor(message.agentId)}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={getAgentBadgeColor(message.agentId)}>{message.agentName}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-sm">{message.text}</p>
              </div>
            </motion.div>
          ))}

          {isGenerating && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-muted-foreground p-4"
            >
              <Zap className="size-4 animate-pulse" />
              <span className="text-sm">AI agents are thinking...</span>
            </motion.div>
          )}
        </div>
      </ScrollArea>

      <div className="border-t bg-purple-50 p-3">
        <p className="text-xs text-muted-foreground text-center">
          <Sparkles className="size-3 inline mr-1" />
          Agents interact autonomously based on their personalities and goals
        </p>
      </div>
    </Card>
  );
}
