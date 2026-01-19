import React from 'react';
import { Globe, Clock, Palette, ScrollText } from 'lucide-react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card } from '../ui/card';

interface WorldControllerProps {
  world: {
    setting: string;
    timePeriod: string;
    tone: string;
    rules: string;
  };
  onChange: (world: any) => void;
  mode?: 'simple' | 'advanced';
}

export function WorldController({ world, onChange, mode = 'simple' }: WorldControllerProps) {
  const updateWorld = (field: string, value: string) => {
    onChange({ ...world, [field]: value });
  };

  return (
    <div className="space-y-6">
      {mode === 'simple' && (
        <div className="bg-blue-50 p-4 rounded-xl mb-4">
          <p className="text-sm text-blue-900">
            <strong>World Controller</strong> manages the setting, rules, and atmosphere of your game. Think of it as the "game master" that keeps everything consistent.
          </p>
        </div>
      )}

      <div className="space-y-5">
        {/* Setting */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Globe className="size-4 text-blue-600" />
            <Label htmlFor="setting">Setting / Location</Label>
          </div>
          <Input
            id="setting"
            placeholder="e.g., Victorian London, Space Station Omega, Ancient Egypt"
            value={world.setting}
            onChange={(e) => updateWorld('setting', e.target.value)}
            className="border-blue-200"
          />
          {mode === 'simple' && (
            <p className="text-xs text-muted-foreground mt-1">Where does your story take place?</p>
          )}
        </div>

        {/* Time Period */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Clock className="size-4 text-green-600" />
            <Label htmlFor="timePeriod">Time Period</Label>
          </div>
          <Input
            id="timePeriod"
            placeholder="e.g., 1885, Year 2247, Medieval Era"
            value={world.timePeriod}
            onChange={(e) => updateWorld('timePeriod', e.target.value)}
            className="border-green-200"
          />
          {mode === 'simple' && (
            <p className="text-xs text-muted-foreground mt-1">When does your story happen?</p>
          )}
        </div>

        {/* Tone */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Palette className="size-4 text-purple-600" />
            <Label htmlFor="tone">Tone / Atmosphere</Label>
          </div>
          <Input
            id="tone"
            placeholder="e.g., Dark and mysterious, Lighthearted comedy, Tense thriller"
            value={world.tone}
            onChange={(e) => updateWorld('tone', e.target.value)}
            className="border-purple-200"
          />
          {mode === 'simple' && (
            <p className="text-xs text-muted-foreground mt-1">What's the mood of your game?</p>
          )}
        </div>

        {/* Rules */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ScrollText className="size-4 text-orange-600" />
            <Label htmlFor="rules">World Rules & Constraints</Label>
          </div>
          <Textarea
            id="rules"
            placeholder={
              mode === 'advanced'
                ? 'Define physics, magic systems, technology level, social rules, etc.'
                : 'e.g., Magic exists but is rare, Technology is steam-powered, Society is strictly hierarchical'
            }
            value={world.rules}
            onChange={(e) => updateWorld('rules', e.target.value)}
            rows={mode === 'advanced' ? 6 : 4}
            className="border-orange-200"
          />
          {mode === 'simple' && (
            <p className="text-xs text-muted-foreground mt-1">
              What rules govern your world? What's possible or impossible?
            </p>
          )}
        </div>
      </div>

      {mode === 'advanced' && (
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
          <h4 className="font-bold text-blue-900 mb-2">World Controller Tips</h4>
          <ul className="text-sm space-y-1 text-muted-foreground">
            <li>• Be specific about what's possible in your world</li>
            <li>• Define technology/magic levels clearly</li>
            <li>• Establish social norms and taboos</li>
            <li>• Set boundaries for agent behavior</li>
          </ul>
        </Card>
      )}
    </div>
  );
}
