import React from 'react';
import { Button } from '../ui/button';
import { LucideIcon } from 'lucide-react';

interface GradientButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'purple' | 'orange' | 'green' | 'blue';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  className?: string;
  disabled?: boolean;
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const variantStyles = {
  purple: 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800',
  orange: 'bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800',
  green: 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800',
  blue: 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800',
};

export function GradientButton({
  children,
  onClick,
  variant = 'purple',
  icon: Icon,
  iconPosition = 'left',
  className = '',
  disabled = false,
  size = 'default',
}: GradientButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      size={size}
      className={`${variantStyles[variant]} text-white ${className}`}
    >
      {Icon && iconPosition === 'left' && <Icon className="size-4 mr-2" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="size-4 ml-2" />}
    </Button>
  );
}
