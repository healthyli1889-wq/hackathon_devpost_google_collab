import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsBadgeProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  iconColor?: string;
  className?: string;
}

export function StatsBadge({
  icon: Icon,
  label,
  value,
  iconColor = 'text-purple-600',
  className = ''
}: StatsBadgeProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Icon className={`size-4 ${iconColor}`} />
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}
