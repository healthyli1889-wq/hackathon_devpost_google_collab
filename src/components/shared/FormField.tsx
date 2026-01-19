import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

interface FormFieldProps {
  label: string;
  id: string;
  type?: 'input' | 'textarea';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  rows?: number;
  className?: string;
  inputClassName?: string;
  icon?: LucideIcon;
  iconColor?: string;
  helpText?: string;
}

export function FormField({
  label,
  id,
  type = 'input',
  placeholder,
  value,
  onChange,
  required = false,
  rows = 3,
  className = '',
  inputClassName = '',
  icon: Icon,
  iconColor,
  helpText,
}: FormFieldProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2 mb-2">
        {Icon && <Icon className={`size-4 ${iconColor || ''}`} />}
        <Label htmlFor={id}>
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </Label>
      </div>
      {type === 'textarea' ? (
        <Textarea
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          className={inputClassName}
        />
      ) : (
        <Input
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClassName}
        />
      )}
      {helpText && <p className="text-xs text-muted-foreground mt-1">{helpText}</p>}
    </div>
  );
}
