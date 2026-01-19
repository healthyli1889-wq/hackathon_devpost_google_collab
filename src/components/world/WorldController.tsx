import React from 'react';
import { Globe, Clock, Palette, ScrollText } from 'lucide-react';
import { Card } from '../ui/card';
import { FormField } from '../shared/FormField';
import { ICON_COLORS, BORDERS } from '@/constants';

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
        <FormField
          id="setting"
          label="Setting / Location"
          icon={Globe}
          iconColor={ICON_COLORS.setting}
          placeholder="e.g., Victorian London, Space Station Omega, Ancient Egypt"
          value={world.setting}
          onChange={(value) => updateWorld('setting', value)}
          inputClassName={BORDERS.blue}
          helpText={mode === 'simple' ? 'Where does your story take place?' : undefined}
        />

        {/* Time Period */}
        <FormField
          id="timePeriod"
          label="Time Period"
          icon={Clock}
          iconColor={ICON_COLORS.time}
          placeholder="e.g., 1885, Year 2247, Medieval Era"
          value={world.timePeriod}
          onChange={(value) => updateWorld('timePeriod', value)}
          inputClassName={BORDERS.green}
          helpText={mode === 'simple' ? 'When does your story happen?' : undefined}
        />

        {/* Tone */}
        <FormField
          id="tone"
          label="Tone / Atmosphere"
          icon={Palette}
          iconColor={ICON_COLORS.tone}
          placeholder="e.g., Dark and mysterious, Lighthearted comedy, Tense thriller"
          value={world.tone}
          onChange={(value) => updateWorld('tone', value)}
          inputClassName={BORDERS.purple}
          helpText={mode === 'simple' ? "What's the mood of your game?" : undefined}
        />

        {/* Rules */}
        <FormField
          id="rules"
          label="World Rules & Constraints"
          type="textarea"
          icon={ScrollText}
          iconColor={ICON_COLORS.rules}
          placeholder={
            mode === 'advanced'
              ? 'Define physics, magic systems, technology level, social rules, etc.'
              : 'e.g., Magic exists but is rare, Technology is steam-powered, Society is strictly hierarchical'
          }
          value={world.rules}
          onChange={(value) => updateWorld('rules', value)}
          rows={mode === 'advanced' ? 6 : 4}
          inputClassName={BORDERS.orange}
          helpText={
            mode === 'simple'
              ? "What rules govern your world? What's possible or impossible?"
              : undefined
          }
        />
      </div>

      {mode === 'advanced' && (
        <Card className={`p-4 bg-gradient-to-br from-blue-50 to-purple-50 border-2 ${BORDERS.blue}`}>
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
