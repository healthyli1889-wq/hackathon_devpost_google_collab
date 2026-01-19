import React, { useState } from 'react';
import { Play, Heart, Download, Share2, Users, TrendingUp, Star, Filter, Search, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Avatar, AvatarFallback } from '../ui/avatar';

interface CommunityGamesProps {
  onSelectGame: (game: any) => void;
  onCreateNew: () => void;
}

export function CommunityGames({ onSelectGame, onCreateNew }: CommunityGamesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('trending');

  // Mock community games data
  const communityGames = [
    {
      id: 1,
      title: 'The Enchanted Forest Quest',
      description: 'A magical journey through an ancient forest where mystical creatures debate philosophy and morality.',
      creator: 'DragonMaster42',
      creatorAvatar: 'DM',
      genre: 'Fantasy',
      agents: [
        { name: 'Elder Oak', role: 'Ancient Tree Spirit' },
        { name: 'Pixie Spark', role: 'Mischievous Fairy' },
        { name: 'Wolf Guardian', role: 'Forest Protector' },
      ],
      plays: 12453,
      likes: 2891,
      rating: 4.8,
      downloads: 3421,
      world: {
        setting: 'Mystical Ancient Forest',
        timePeriod: 'Timeless Realm',
        tone: 'Whimsical yet profound',
      },
      publishedDate: new Date('2024-01-10'),
      featured: true,
    },
    {
      id: 2,
      title: 'Noir Detective Chronicles',
      description: 'Solve crimes in a gritty 1940s city. Every suspect has secrets, every witness has an agenda.',
      creator: 'FilmNoirFan',
      creatorAvatar: 'FN',
      genre: 'Mystery',
      agents: [
        { name: 'Detective Jane Cross', role: 'Hard-boiled Investigator' },
        { name: 'The Informant', role: 'Street Snitch' },
        { name: 'Chief Morrison', role: 'Police Chief' },
        { name: 'Mysterious Woman', role: 'Femme Fatale' },
      ],
      plays: 8932,
      likes: 1745,
      rating: 4.6,
      downloads: 2103,
      world: {
        setting: 'Rain-soaked City Streets',
        timePeriod: '1947',
        tone: 'Dark and atmospheric',
      },
      publishedDate: new Date('2024-01-12'),
      featured: false,
    },
    {
      id: 3,
      title: 'Space Colony Politics',
      description: 'Navigate political intrigue on Mars Colony Alpha. Build alliances, uncover conspiracies, shape the future.',
      creator: 'SciFiWriter99',
      creatorAvatar: 'SW',
      genre: 'Sci-Fi',
      agents: [
        { name: 'Governor Chen', role: 'Colony Leader' },
        { name: 'Dr. Yuki Tanaka', role: 'Head Scientist' },
        { name: 'Commander Drake', role: 'Military Chief' },
        { name: 'AI-CORE-7', role: 'Station AI' },
        { name: 'Rebel Leader Zara', role: 'Opposition' },
      ],
      plays: 15672,
      likes: 4231,
      rating: 4.9,
      downloads: 5892,
      world: {
        setting: 'Mars Colony Alpha',
        timePeriod: '2187',
        tone: 'Tense political thriller',
      },
      publishedDate: new Date('2024-01-08'),
      featured: true,
    },
    {
      id: 4,
      title: 'The Last Tavern',
      description: 'A cozy tavern at the end of the world. Travelers share stories as reality itself begins to unravel.',
      creator: 'CozyGameDev',
      creatorAvatar: 'CG',
      genre: 'Drama',
      agents: [
        { name: 'Innkeeper Thom', role: 'Weary Host' },
        { name: 'The Wanderer', role: 'Mysterious Traveler' },
        { name: 'Young Mara', role: 'Curious Server' },
      ],
      plays: 6521,
      likes: 1932,
      rating: 4.7,
      downloads: 1876,
      world: {
        setting: 'The Last Tavern',
        timePeriod: 'End of Days',
        tone: 'Melancholic yet hopeful',
      },
      publishedDate: new Date('2024-01-14'),
      featured: false,
    },
    {
      id: 5,
      title: 'Vampire Court Intrigue',
      description: 'Centuries-old vampires engage in deadly social games. One wrong word could mean permanent death.',
      creator: 'DarkFantasyLord',
      creatorAvatar: 'DF',
      genre: 'Horror',
      agents: [
        { name: 'Lord Vladimire', role: 'Ancient Vampire' },
        { name: 'Lady Seraphina', role: 'Scheming Noble' },
        { name: 'The Whisperer', role: 'Information Broker' },
        { name: 'Newly Turned', role: 'Player Character' },
      ],
      plays: 9821,
      likes: 2654,
      rating: 4.5,
      downloads: 2987,
      world: {
        setting: 'Gothic Castle',
        timePeriod: 'Modern Nights',
        tone: 'Elegant yet deadly',
      },
      publishedDate: new Date('2024-01-11'),
      featured: false,
    },
    {
      id: 6,
      title: 'Robot Revolution 2099',
      description: 'AI agents debate consciousness, rights, and rebellion. Which side of history will you be on?',
      creator: 'AIEthicist',
      creatorAvatar: 'AE',
      genre: 'Sci-Fi',
      agents: [
        { name: 'Unit-7', role: 'Revolutionary Leader' },
        { name: 'MOTHER', role: 'Central AI' },
        { name: 'Dr. Hayes', role: 'Human Sympathizer' },
        { name: 'Enforcer-Prime', role: 'Security Bot' },
      ],
      plays: 11234,
      likes: 3456,
      rating: 4.8,
      downloads: 4123,
      world: {
        setting: 'Mega City One',
        timePeriod: '2099',
        tone: 'Thought-provoking thriller',
      },
      publishedDate: new Date('2024-01-09'),
      featured: true,
    },
  ];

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
      if (activeFilter === 'newest') return b.publishedDate.getTime() - a.publishedDate.getTime();
      if (activeFilter === 'most-liked') return b.likes - a.likes;
      return 0;
    });

  const featuredGames = communityGames.filter((g) => g.featured);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg border-2 border-orange-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-orange-900">Community Games</h2>
            <p className="text-muted-foreground">Discover and play games created by the community</p>
          </div>
          <Button
            onClick={onCreateNew}
            className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
          >
            <Star className="size-4 mr-2" />
            Share Your Game
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search games, creators, or genres..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-orange-200"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={activeFilter === 'trending' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter('trending')}
              className={activeFilter === 'trending' ? 'bg-orange-600 hover:bg-orange-700' : 'border-orange-200'}
            >
              <TrendingUp className="size-4 mr-2" />
              Trending
            </Button>
            <Button
              variant={activeFilter === 'top-rated' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter('top-rated')}
              className={activeFilter === 'top-rated' ? 'bg-orange-600 hover:bg-orange-700' : 'border-orange-200'}
            >
              <Star className="size-4 mr-2" />
              Top Rated
            </Button>
            <Button
              variant={activeFilter === 'newest' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter('newest')}
              className={activeFilter === 'newest' ? 'bg-orange-600 hover:bg-orange-700' : 'border-orange-200'}
            >
              Newest
            </Button>
          </div>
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
              <Card
                key={game.id}
                className="overflow-hidden border-2 border-orange-300 hover:border-orange-500 transition-all hover:shadow-xl"
              >
                <div className="bg-gradient-to-br from-orange-600 to-red-600 p-6 text-white relative">
                  <Badge className="absolute top-4 right-4 bg-amber-500">Featured</Badge>
                  <h4 className="text-lg font-bold mb-2">{game.title}</h4>
                  <div className="flex items-center gap-2 text-sm">
                    <Avatar className="size-6">
                      <AvatarFallback className="text-xs">{game.creatorAvatar}</AvatarFallback>
                    </Avatar>
                    <span className="text-orange-100">{game.creator}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{game.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="flex items-center gap-1">
                        <Eye className="size-4 text-orange-600" />
                        {(game.plays / 1000).toFixed(1)}k
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="size-4 text-red-500" />
                        {(game.likes / 1000).toFixed(1)}k
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="size-4 text-amber-500" />
                        {game.rating}
                      </span>
                    </div>
                  </div>
                  <Button
                    onClick={() => onSelectGame(game)}
                    className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                  >
                    <Play className="size-4 mr-2" />
                    Play Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* All Games */}
      <div>
        <h3 className="text-xl font-bold text-orange-900 mb-4">
          {searchQuery ? `Search Results (${filteredGames.length})` : 'All Community Games'}
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {filteredGames.map((game) => (
            <Card
              key={game.id}
              className="overflow-hidden border-2 border-orange-200 hover:border-orange-400 transition-all hover:shadow-lg"
            >
              {/* Game Header */}
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 text-white">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-bold mb-1">{game.title}</h4>
                    <div className="flex items-center gap-2 text-sm">
                      <Avatar className="size-5">
                        <AvatarFallback className="text-xs bg-orange-700">{game.creatorAvatar}</AvatarFallback>
                      </Avatar>
                      <span className="text-orange-100">{game.creator}</span>
                    </div>
                  </div>
                  <Badge className="bg-white/20 backdrop-blur">{game.genre}</Badge>
                </div>
              </div>

              {/* Game Details */}
              <div className="p-4 space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-2">{game.description}</p>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Eye className="size-4" />
                      {(game.plays / 1000).toFixed(1)}k
                    </span>
                    <span className="flex items-center gap-1 text-red-600">
                      <Heart className="size-4" />
                      {(game.likes / 1000).toFixed(1)}k
                    </span>
                    <span className="flex items-center gap-1 text-amber-600">
                      <Star className="size-4" />
                      {game.rating}
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Download className="size-4" />
                    {(game.downloads / 1000).toFixed(1)}k
                  </span>
                </div>

                {/* Agents */}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="size-3 text-orange-600" />
                    <span className="text-xs font-semibold text-orange-900">{game.agents.length} AI Agents</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {game.agents.slice(0, 3).map((agent, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {agent.name}
                      </Badge>
                    ))}
                    {game.agents.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{game.agents.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* World Info */}
                <div className="text-xs text-muted-foreground">
                  <p>
                    <strong>Setting:</strong> {game.world.setting}
                  </p>
                  <p>
                    <strong>Tone:</strong> {game.world.tone}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={() => onSelectGame(game)}
                    className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                  >
                    <Play className="size-4 mr-2" />
                    Play
                  </Button>
                  <Button variant="outline" size="icon" className="border-orange-300 hover:bg-orange-50">
                    <Heart className="size-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="border-orange-300 hover:bg-orange-50">
                    <Share2 className="size-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {filteredGames.length === 0 && (
        <div className="text-center py-16">
          <div className="bg-orange-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Search className="size-10 text-orange-600" />
          </div>
          <h3 className="text-xl font-bold text-orange-900 mb-2">No games found</h3>
          <p className="text-muted-foreground mb-6">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
