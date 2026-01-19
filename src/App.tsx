import React, { useState } from 'react';
import { Gamepad2, Sparkles, Code2, Play, Library, Globe, Star } from 'lucide-react';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { CreateGameWizard } from './components/create-game/CreateGameWizard';
import { PowerUserEditor } from './components/create-game/PowerUserEditor';
import { GamePlayer } from './components/play/GamePlayer';
import { GameLibrary } from './components/library/GameLibrary';
import { CommunityGames } from './components/community/CommunityGames';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedGame, setSelectedGame] = useState<any>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-orange-950 to-slate-950">
      {/* Header */}
      <header className="border-b border-orange-500/30 bg-slate-950/90 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-orange-500/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2 rounded-xl shadow-lg shadow-orange-500/50">
                <Gamepad2 className="size-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-orange-400 via-amber-400 to-red-400 bg-clip-text text-transparent">
                  TextVerse Studio
                </h1>
                <p className="text-sm text-orange-300">AI Agent-Powered Interactive Fiction</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={activeTab === 'home' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('home')}
                className={activeTab === 'home' ? 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-lg shadow-orange-500/50' : 'text-orange-300 hover:text-white hover:bg-slate-900'}
              >
                Home
              </Button>
              <Button
                variant={activeTab === 'library' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('library')}
                className={activeTab === 'library' ? 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-lg shadow-orange-500/50' : 'text-orange-300 hover:text-white hover:bg-slate-900'}
              >
                <Library className="size-4 mr-2" />
                My Library
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="max-w-7xl mx-auto">
            {/* Hero Section - Create Focus */}
            <div className="text-center mb-16">
              <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-orange-400 via-amber-400 to-red-400 bg-clip-text text-transparent drop-shadow-lg">
                Build Your Game World
              </h2>
              <p className="text-xl text-orange-200 max-w-3xl mx-auto mb-8">
                Create interactive text adventures powered by autonomous AI agents. Each agent has its own personality, goals, and can interact freely within your crafted world.
              </p>
            </div>

            {/* Main Creation Section */}
            <div className="grid lg:grid-cols-3 gap-6 mb-16">
              {/* Regular User Card - LARGE */}
              <div className="lg:col-span-2 bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border-2 border-orange-500/50 hover:border-orange-400 transition-all hover:shadow-orange-500/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="bg-gradient-to-br from-orange-500 to-red-600 w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/50">
                      <Sparkles className="size-10 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold mb-3 text-orange-400">Quick Create Mode</h3>
                      <p className="text-orange-200 text-lg mb-6">
                        Perfect for beginners and rapid prototyping. Our guided framework helps you build engaging games step-by-step with AI assistance. No coding required!
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-slate-900/40 p-4 rounded-xl border border-orange-500/30">
                      <div className="text-orange-400 text-2xl font-bold mb-1">5 Steps</div>
                      <div className="text-sm text-orange-300">Simple wizard</div>
                    </div>
                    <div className="bg-slate-900/40 p-4 rounded-xl border border-orange-500/30">
                      <div className="text-amber-400 text-2xl font-bold mb-1">AI Feedback</div>
                      <div className="text-sm text-orange-300">Real-time guidance</div>
                    </div>
                    <div className="bg-slate-900/40 p-4 rounded-xl border border-orange-500/30">
                      <div className="text-red-400 text-2xl font-bold mb-1">Play Now</div>
                      <div className="text-sm text-orange-300">Instant testing</div>
                    </div>
                  </div>

                  <Button
                    onClick={() => setActiveTab('create')}
                    className="w-full py-6 text-lg bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-xl shadow-orange-500/50"
                  >
                    <Sparkles className="size-5 mr-2" />
                    Start Creating Your Game
                  </Button>
                </div>
              </div>

              {/* Power User Card - SMALLER */}
              <div className="bg-gradient-to-br from-amber-500/20 to-yellow-500/20 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-amber-500/50 hover:border-amber-400 transition-all hover:shadow-amber-500/30">
                <div className="bg-gradient-to-br from-amber-500 to-yellow-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-amber-500/50">
                  <Code2 className="size-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-amber-400">Power Editor</h3>
                <p className="text-amber-200 mb-6">
                  Advanced tools for studios and experienced creators. Full control over dialogue, characters, and world mechanics.
                </p>
                <div className="space-y-2 mb-6 text-sm text-amber-300">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                    <span>Custom dialogue trees</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                    <span>Advanced agent management</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                    <span>Import/Export capabilities</span>
                  </div>
                </div>
                <Button
                  onClick={() => setActiveTab('power')}
                  className="w-full bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 shadow-lg shadow-amber-500/50"
                >
                  Open Power Editor
                </Button>
              </div>
            </div>

            {/* Features Grid */}
            <div className="bg-slate-900/40 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border-2 border-orange-500/30 mb-16">
              <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">What You Can Build</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-14 h-14 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/50">
                    <Sparkles className="size-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-orange-400">Autonomous AI Agents</h4>
                  <p className="text-orange-300">
                    Create characters that think and act independently. They have their own goals, personalities, and can interact with each other naturally.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="bg-gradient-to-br from-amber-500 to-amber-600 w-14 h-14 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/50">
                    <Gamepad2 className="size-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-amber-400">Natural Language Parser</h4>
                  <p className="text-orange-300">
                    Players use natural language to interact with your game. No need to memorize cryptic commands - just type what you want to do.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="bg-gradient-to-br from-red-500 to-red-600 w-14 h-14 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/50">
                    <Code2 className="size-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-red-400">Dynamic World Controller</h4>
                  <p className="text-orange-300">
                    Define rules, settings, and atmosphere. The world controller ensures consistency and manages complex interactions.
                  </p>
                </div>
              </div>
            </div>

            {/* Community Section - Secondary */}
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-purple-500/30">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    Community Games
                  </h3>
                  <p className="text-orange-300">Discover amazing games created by other players</p>
                </div>
                <Button
                  onClick={() => setActiveTab('community')}
                  variant="outline"
                  className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 hover:border-purple-400"
                >
                  <Globe className="size-4 mr-2" />
                  Browse All
                </Button>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { title: 'Mystery Manor', plays: '12k', rating: '4.8', genre: 'Mystery' },
                  { title: 'Cyber Rebellion', plays: '8k', rating: '4.6', genre: 'Sci-Fi' },
                  { title: 'Fantasy Quest', plays: '15k', rating: '4.9', genre: 'Fantasy' },
                ].map((game, i) => (
                  <div key={i} className="bg-slate-900/50 p-5 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-bold text-purple-300">{game.title}</h4>
                      <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">{game.genre}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-orange-300">
                      <span className="flex items-center gap-1">
                        <Play className="size-3" />
                        {game.plays}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="size-3 text-yellow-400" />
                        {game.rating}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'create' && (
          <CreateGameWizard
            onBack={() => setActiveTab('home')}
            onComplete={(game) => {
              setSelectedGame(game);
              setActiveTab('play');
            }}
          />
        )}

        {activeTab === 'power' && (
          <PowerUserEditor
            onBack={() => setActiveTab('home')}
            onComplete={(game) => {
              setSelectedGame(game);
              setActiveTab('play');
            }}
          />
        )}

        {activeTab === 'play' && selectedGame && (
          <GamePlayer
            game={selectedGame}
            onBack={() => setActiveTab('library')}
          />
        )}

        {activeTab === 'library' && (
          <GameLibrary
            onSelectGame={(game) => {
              setSelectedGame(game);
              setActiveTab('play');
            }}
            onCreateNew={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'community' && (
          <CommunityGames
            onSelectGame={(game) => {
              setSelectedGame(game);
              setActiveTab('play');
            }}
            onCreateNew={() => setActiveTab('home')}
          />
        )}
      </main>
    </div>
  );
}