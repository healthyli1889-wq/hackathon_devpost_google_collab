import React, { useState } from 'react';
import { Users } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

interface AgentFormProps {
  onAddAgent: (agent: AgentFormData) => void;
  className?: string;
}

export interface AgentFormData {
  name: string;
  role: string;
  personality: string;
  goal: string;
}

export function AgentForm({ onAddAgent, className = '' }: AgentFormProps) {
  const [agent, setAgent] = useState<AgentFormData>({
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
    <div className={`space-y-4 p-4 bg-green-50 border-2 border-green-200 rounded-xl ${className}`}>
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
