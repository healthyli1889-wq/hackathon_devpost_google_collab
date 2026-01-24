import React, { useState } from 'react';
import { Play, Plus } from 'lucide-react';
import { Input } from '../ui/input';
import { GameCard } from '../shared/GameCard';
import { GradientButton } from '../shared/GradientButton';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog';
import { SAMPLE_GAMES } from '@/data/mockGames';
import { BORDERS } from '@/constants';
import { Game } from '@/types';

interface GameLibraryProps {
  onSelectGame: (game: any) => void;
  onCreateNew: () => void;
}

export function GameLibrary({ onSelectGame, onCreateNew }: GameLibraryProps) {
  const [games, setGames] = useState(SAMPLE_GAMES);
  const [searchQuery, setSearchQuery] = useState('');
  const [gameToDelete, setGameToDelete] = useState<Game | null>(null);

  const handleDeleteGame = (game: Game) => {
    setGameToDelete(game);
  };

  const confirmDelete = () => {
    if (gameToDelete) {
      setGames((prev) => prev.filter((g) => g.id !== gameToDelete.id));
      setGameToDelete(null);
    }
  };

  const filteredGames = games.filter(
    (game) =>
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className={`bg-white rounded-2xl p-6 mb-6 shadow-lg border-2 ${BORDERS.purple}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-purple-900">Your Game Library</h2>
            <p className="text-muted-foreground">Browse and play your saved games</p>
          </div>
          <GradientButton onClick={onCreateNew} icon={Plus}>
            Create New Game
          </GradientButton>
        </div>
        <Input
          placeholder="Search games by title, genre, or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={BORDERS.purple}
        />
      </div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredGames.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            variant="library"
            onPlay={() => onSelectGame(game)}
            onDelete={() => handleDeleteGame(game)}
          />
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
          <GradientButton onClick={onCreateNew} icon={Plus}>
            Create New Game
          </GradientButton>
        </div>
      )}

      <AlertDialog open={!!gameToDelete} onOpenChange={(open) => !open && setGameToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{gameToDelete?.title}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
