import React from 'react';
import { Play, Heart, Download, Share2, Users, MapPin, Clock, Star, Eye, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Game, CommunityGame } from '@/types';

interface GameCardProps {
  game: Game | CommunityGame;
  variant?: 'library' | 'community' | 'featured';
  onPlay?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onLike?: () => void;
  onShare?: () => void;
  isLiked?: boolean;
  className?: string;
}

export function GameCard({
  game,
  variant = 'library',
  onPlay,
  onEdit,
  onDelete,
  onLike,
  onShare,
  isLiked = false,
  className = ''
}: GameCardProps) {
  const isCommunityGame = 'creator' in game;
  const communityGame = game as CommunityGame;

  if (variant === 'featured') {
    return (
      <Card className={`overflow-hidden border-2 border-orange-300 hover:border-orange-500 transition-all hover:shadow-xl ${className}`}>
        <div className="bg-gradient-to-br from-orange-600 to-red-600 p-6 text-white relative">
          <Badge className="absolute top-4 right-4 bg-amber-500">Featured</Badge>
          <h4 className="text-lg font-bold mb-2">{game.title}</h4>
          {isCommunityGame && (
            <div className="flex items-center gap-2 text-sm">
              <Avatar className="size-6">
                <AvatarFallback className="text-xs">{communityGame.creatorAvatar}</AvatarFallback>
              </Avatar>
              <span className="text-orange-100">{communityGame.creator}</span>
            </div>
          )}
        </div>
        <div className="p-4">
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{game.description}</p>
          {isCommunityGame && (
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3 text-sm">
                <span className="flex items-center gap-1">
                  <Eye className="size-4 text-purple-600" />
                  {(communityGame.plays / 1000).toFixed(1)}k
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="size-4 text-red-500" />
                  {(communityGame.likes / 1000).toFixed(1)}k
                </span>
                <span className="flex items-center gap-1">
                  <Star className="size-4 text-amber-500" />
                  {communityGame.rating}
                </span>
              </div>
            </div>
          )}
          {onPlay && (
            <Button
              onClick={onPlay}
              className="w-full bg-gradient-to-r from-purple-600 to-orange-600 hover:from-purple-700 hover:to-orange-700"
            >
              <Play className="size-4 mr-2" />
              Play Now
            </Button>
          )}
        </div>
      </Card>
    );
  }

  if (variant === 'community') {
    return (
      <Card className={`overflow-hidden border-2 border-purple-200 hover:border-purple-400 transition-all hover:shadow-lg ${className}`}>
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 text-white">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h4 className="font-bold mb-1">{game.title}</h4>
              {isCommunityGame && (
                <div className="flex items-center gap-2 text-sm">
                  <Avatar className="size-5">
                    <AvatarFallback className="text-xs bg-purple-700">{communityGame.creatorAvatar}</AvatarFallback>
                  </Avatar>
                  <span className="text-purple-100">{communityGame.creator}</span>
                </div>
              )}
            </div>
            <Badge className="bg-white/20 backdrop-blur">{game.genre}</Badge>
          </div>
        </div>

        <div className="p-4 space-y-3">
          <p className="text-sm text-muted-foreground line-clamp-2">{game.description}</p>

          {isCommunityGame && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Eye className="size-4" />
                  {(communityGame.plays / 1000).toFixed(1)}k
                </span>
                <span className="flex items-center gap-1 text-red-600">
                  <Heart className="size-4" />
                  {(communityGame.likes / 1000).toFixed(1)}k
                </span>
                <span className="flex items-center gap-1 text-amber-600">
                  <Star className="size-4" />
                  {communityGame.rating}
                </span>
              </div>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Download className="size-4" />
                {(communityGame.downloads / 1000).toFixed(1)}k
              </span>
            </div>
          )}

          <div>
            <div className="flex items-center gap-2 mb-1">
              <Users className="size-3 text-purple-600" />
              <span className="text-xs font-semibold text-purple-900">{game.agents.length} AI Agents</span>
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

          <div className="text-xs text-muted-foreground">
            <p><strong>Setting:</strong> {game.world.setting}</p>
            <p><strong>Tone:</strong> {game.world.tone}</p>
          </div>

          <div className="flex gap-2 pt-2">
            {onPlay && (
              <Button
                onClick={onPlay}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                <Play className="size-4 mr-2" />
                Play
              </Button>
            )}
            {onLike && (
              <Button
                variant="outline"
                size="icon"
                onClick={onLike}
                aria-label="Like game"
                data-liked={isLiked}
                className={`border-purple-300 hover:bg-purple-50 ${isLiked ? 'bg-red-50 border-red-300' : ''}`}
              >
                <Heart className={`size-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
            )}
            {onShare && (
              <Button variant="outline" size="icon" onClick={onShare} aria-label="Share game" className="border-purple-300 hover:bg-purple-50">
                <Share2 className="size-4" />
              </Button>
            )}
          </div>
        </div>
      </Card>
    );
  }

  // library variant
  return (
    <Card className={`overflow-hidden border-2 border-purple-200 hover:border-purple-400 transition-all hover:shadow-lg ${className}`}>
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-1">{game.title}</h3>
            <p className="text-purple-100 text-sm">{game.description}</p>
          </div>
          <Badge className="bg-white/20 backdrop-blur">{game.genre}</Badge>
        </div>
      </div>

      <div className="p-6 space-y-4">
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

        {'lastPlayed' in game && game.lastPlayed && (
          <div className="flex items-center justify-between pt-3 border-t">
            <div className="text-xs text-muted-foreground">
              <p>Last played: {new Date(game.lastPlayed).toLocaleDateString()}</p>
              {game.playTime && <p>Play time: {game.playTime}</p>}
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          {onPlay && (
            <Button
              onClick={onPlay}
              className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
            >
              <Play className="size-4 mr-2" />
              Play Game
            </Button>
          )}
          {onDelete && (
            <Button
              variant="outline"
              size="icon"
              onClick={onDelete}
              aria-label="Delete game"
              className="border-destructive text-destructive hover:bg-destructive hover:text-white"
            >
              <Trash2 className="size-4" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
