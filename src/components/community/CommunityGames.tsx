import React, { useState } from 'react';
import { TrendingUp, Star, Search } from 'lucide-react';
import { Input } from '../ui/input';
import { GameCard } from '../shared/GameCard';
import { FilterButtonGroup, FilterOption } from '../shared/FilterButtonGroup';
import { COMMUNITY_GAMES } from '@/data/mockGames';
import { CommunityGame } from '@/types';

interface CommunityGamesProps {
  onSelectGame: (game: CommunityGame) => void;
}

const FILTER_OPTIONS: FilterOption[] = [
  { id: 'trending', label: 'Trending', icon: TrendingUp },
  { id: 'top-rated', label: 'Top Rated', icon: Star },
  { id: 'newest', label: 'Newest' },
];

export function CommunityGames({ onSelectGame }: CommunityGamesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('trending');
  const [likedGames, setLikedGames] = useState<Set<string>>(new Set());

  const handleLike = (gameId: string) => {
    setLikedGames((prev) => {
      const next = new Set(prev);
      if (next.has(gameId)) {
        next.delete(gameId);
      } else {
        next.add(gameId);
      }
      return next;
    });
  };

  const handleShare = async (game: CommunityGame) => {
    const shareUrl = `${window.location.origin}/games/${game.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Fallback for older browsers
      console.log('Share URL:', shareUrl);
    }
  };

  const communityGames = COMMUNITY_GAMES;

  const filteredGames = communityGames
    .filter(
      (game) =>
        game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.creator.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (activeFilter === 'trending') return b.plays - a.plays;
      if (activeFilter === 'top-rated') return b.rating - a.rating;
      if (activeFilter === 'newest') {
        const dateA = a.publishedDate ? new Date(a.publishedDate).getTime() : 0;
        const dateB = b.publishedDate ? new Date(b.publishedDate).getTime() : 0;
        return dateB - dateA;
      }
      return 0;
    });

  const featuredGames = communityGames.filter((g) => g.featured);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg border-2 border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-purple-900">Community Games</h2>
            <p className="text-muted-foreground">Discover and play games created by the community</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search games, creators, or genres..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-purple-200"
            />
          </div>
          <FilterButtonGroup
            options={FILTER_OPTIONS}
            activeFilter={activeFilter}
            onChange={setActiveFilter}
          />
        </div>
      </div>

      {/* Featured Games */}
      {!searchQuery && featuredGames.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Star className="size-5 text-orange-600" />
            <h3 className="text-xl font-bold text-orange-900">Featured Games</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                variant="featured"
                onPlay={() => onSelectGame(game)}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Games */}
      <div>
        <h3 className="text-xl font-bold text-purple-900 mb-4">
          {searchQuery ? `Search Results (${filteredGames.length})` : 'All Community Games'}
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {filteredGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              variant="community"
              onPlay={() => onSelectGame(game)}
              onLike={() => handleLike(game.id)}
              onShare={() => handleShare(game)}
              isLiked={likedGames.has(game.id)}
            />
          ))}
        </div>
      </div>

      {filteredGames.length === 0 && (
        <div className="text-center py-16">
          <div className="bg-purple-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Search className="size-10 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-purple-900 mb-2">No games found</h3>
          <p className="text-muted-foreground mb-6">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
