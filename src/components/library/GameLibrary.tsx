import React, { useState } from 'react';
import { Play, Plus, Trash2, Users, MapPin, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';

interface GameLibraryProps {
  onSelectGame: (game: any) => void;
  onCreateNew: () => void;
}

export function GameLibrary({ onSelectGame, onCreateNew }: GameLibraryProps) {
  // Mock saved games
  const [games] = useState([
    {
      id: 1,
      title: 'Mystery at Blackwood Manor',
      description: 'A detective investigates a murder in a Victorian mansion.',
      genre: 'Mystery',
      agents: [
        { id: 1, name: 'Detective Holmes', role: 'Investigator' },
        { id: 2, name: 'Lady Blackwood', role: 'Suspect' },
        { id: 3, name: 'Butler Jenkins', role: 'Witness' },
      ],
      world: {
        setting: 'Victorian Mansion',
        timePeriod: '1895',
        tone: 'Dark and mysterious',
        rules: 'No supernatural elements, pure detective work',
      },
      lastPlayed: new Date('2024-01-15'),
      playTime: '2h 15m',
    },
    {
      id: 2,
      title: 'Neon Shadows',
      description: 'A cyberpunk tale of corporate espionage and AI consciousness.',
      genre: 'Sci-Fi',
      agents: [
        { id: 1, name: 'Cipher', role: 'Hacker' },
        { id: 2, name: 'Nova', role: 'AI Entity' },
      ],
      world: {
        setting: 'Neo-Tokyo 2077',
        timePeriod: '2077',
        tone: 'Tense, cyberpunk noir',
        rules: 'High-tech, low-life. Augmentations common. Corporations rule.',
      },
      lastPlayed: new Date('2024-01-16'),
      playTime: '1h 45m',
    },
    {
      id: 3,
      title: 'The Last Oasis',
      description: 'Survive in a post-apocalyptic desert with limited resources.',
      genre: 'Survival',
      agents: [
        { id: 1, name: 'Malik', role: 'Trader' },
        { id: 2, name: 'Zara', role: 'Scout' },
        { id: 3, name: 'Old Timer', role: 'Elder' },
        { id: 4, name: 'Raider Chief', role: 'Antagonist' },
      ],
      world: {
        setting: 'Desert Wasteland',
        timePeriod: 'Post-Apocalypse',
        tone: 'Harsh, unforgiving',
        rules: 'Water is scarce. Trust no one. Combat is lethal.',
      },
      lastPlayed: new Date('2024-01-14'),
      playTime: '3h 30m',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = games.filter(
    (game) =>
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg border-2 border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-purple-900">Your Game Library</h2>
            <p className="text-muted-foreground">Browse and play your saved games</p>
          </div>
          <Button
            onClick={onCreateNew}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
          >
            <Plus className="size-4 mr-2" />
            Create New Game
          </Button>
        </div>
        <Input
          placeholder="Search games by title, genre, or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border-purple-200"
        />
      </div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredGames.map((game) => (
          <Card key={game.id} className="overflow-hidden border-2 border-purple-200 hover:border-purple-400 transition-all hover:shadow-lg">
            {/* Game Header */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{game.title}</h3>
                  <p className="text-purple-100 text-sm">{game.description}</p>
                </div>
                <Badge className="bg-white/20 backdrop-blur">{game.genre}</Badge>
              </div>
            </div>

            {/* Game Details */}
            <div className="p-6 space-y-4">
              {/* World Info */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="size-4 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Setting</p>
                    <p className="font-semibold">{game.world.setting}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="size-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Time Period</p>
                    <p className="font-semibold">{game.world.timePeriod}</p>
                  </div>
                </div>
              </div>

              {/* Agents */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Users className="size-4 text-purple-600" />
                  <span className="text-sm font-semibold text-purple-900">
                    {game.agents.length} AI Agents
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {game.agents.slice(0, 3).map((agent) => (
                    <Badge key={agent.id} variant="outline" className="text-xs">
                      {agent.name}
                    </Badge>
                  ))}
                  {game.agents.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{game.agents.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between pt-3 border-t">
                <div className="text-xs text-muted-foreground">
                  <p>Last played: {game.lastPlayed.toLocaleDateString()}</p>
                  <p>Play time: {game.playTime}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  onClick={() => onSelectGame(game)}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                >
                  <Play className="size-4 mr-2" />
                  Play Game
                </Button>
                <Button variant="outline" size="icon" className="border-destructive text-destructive hover:bg-destructive hover:text-white">
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredGames.length === 0 && (
        <div className="text-center py-16">
          <div className="bg-purple-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Play className="size-10 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-purple-900 mb-2">No games found</h3>
          <p className="text-muted-foreground mb-6">
            {searchQuery ? 'Try adjusting your search query' : 'Create your first game to get started'}
          </p>
          <Button
            onClick={onCreateNew}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
          >
            <Plus className="size-4 mr-2" />
            Create New Game
          </Button>
        </div>
      )}
    </div>
  );
}
