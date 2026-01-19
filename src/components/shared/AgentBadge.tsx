import React from 'react';
import { Badge } from '../ui/badge';
import { getAgentColor } from '@/constants/colors';

interface AgentBadgeProps {
  name: string;
  role?: string;
  index?: number;
  variant?: 'default' | 'outline';
  className?: string;
}

export function AgentBadge({
  name,
  role,
  index = 0,
  variant = 'outline',
  className = ''
}: AgentBadgeProps) {
  const colors = getAgentColor(index);

  if (role) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <Badge variant={variant} className={`${colors.badge} text-xs`}>
          {name}
        </Badge>
        <span className="text-xs text-muted-foreground">{role}</span>
      </div>
    );
  }

  return (
    <Badge variant={variant} className={`${colors.badge} text-xs ${className}`}>
      {name}
    </Badge>
  );
}
