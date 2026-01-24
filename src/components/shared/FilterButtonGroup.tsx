import React from 'react';
import { Button } from '../ui/button';
import { LucideIcon } from 'lucide-react';

export interface FilterOption {
  id: string;
  label: string;
  icon?: LucideIcon;
}

interface FilterButtonGroupProps {
  options: FilterOption[];
  activeFilter: string;
  onChange: (filterId: string) => void;
  className?: string;
  size?: 'default' | 'sm' | 'lg';
  activeClassName?: string;
  inactiveClassName?: string;
}

export function FilterButtonGroup({
  options,
  activeFilter,
  onChange,
  className = '',
  size = 'sm',
  activeClassName = 'bg-purple-600 hover:bg-purple-700',
  inactiveClassName = 'border-purple-200',
}: FilterButtonGroupProps) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {options.map((option) => {
        const Icon = option.icon;
        const isActive = activeFilter === option.id;

        return (
          <Button
            key={option.id}
            variant={isActive ? 'default' : 'outline'}
            size={size}
            onClick={() => onChange(option.id)}
            data-active={isActive}
            className={isActive ? activeClassName : inactiveClassName}
          >
            {Icon && <Icon className="size-4 mr-2" />}
            {option.label}
          </Button>
        );
      })}
    </div>
  );
}
