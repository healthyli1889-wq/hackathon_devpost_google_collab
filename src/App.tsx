import React, { useState } from 'react';
import { Gamepad2, Sparkles, Code2, Play, Library, Globe, Star, TrendingUp } from 'lucide-react';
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-orange-50 to-blue-50">
      {/* Header */}
      <header className="border-b border-purple-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-600 to-orange-500 p-2 rounded-xl">
                <Gamepad2 className="size-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
                  TextVerse Studio
                </h1>
                <p className="text-sm text-muted-foreground">AI Agent-Powered Interactive Fiction</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={activeTab === 'home' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('home')}
                className={activeTab === 'home' ? 'bg-purple-600 hover:bg-purple-700' : ''}
              >
                Home
              </Button>
              <Button
                variant={activeTab === 'library' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('library')}
                className={activeTab === 'library' ? 'bg-purple-600 hover:bg-purple-700' : ''}
              >
                <Library className="size-4 mr-2" />
                Library
              </Button>
              <Button
                variant={activeTab === 'community' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('community')}
                className={activeTab === 'community' ? 'bg-purple-600 hover:bg-purple-700' : ''}
              >
                <Globe className="size-4 mr-2" />
                Community
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-orange-500 to-blue-600 bg-clip-text text-transparent">
                Create Living Game Worlds
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Build interactive text adventures powered by autonomous AI agents. Each agent has its own personality, goals, and can interact freely within your crafted world.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Regular User Card */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-purple-200 hover:border-purple-400 transition-all hover:shadow-xl">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-xl flex items-center justify-center mb-4">
                  <Sparkles className="size-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-purple-900">Quick Create</h3>
                <p className="text-muted-foreground mb-6">
                  Use our guided framework to build engaging text adventures. Define your world, characters, and game mechanics step-by-step with AI assistance.
                </p>
                <Button
                  onClick={() => setActiveTab('create')}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                >
                  Start Creating
                </Button>
              </div>

              {/* Power User Card */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-orange-200 hover:border-orange-400 transition-all hover:shadow-xl">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-16 h-16 rounded-xl flex items-center justify-center mb-4">
                  <Code2 className="size-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-orange-900">Power Editor</h3>
                <p className="text-muted-foreground mb-6">
                  Advanced tools for game studios. Write complex dialogue trees, manage massive character databases, and fine-tune every aspect of your world.
                </p>
                <Button
                  onClick={() => setActiveTab('power')}
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800"
                >
                  Open Power Editor
                </Button>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-blue-200">
              <h3 className="text-2xl font-bold mb-6 text-blue-900">Platform Features</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Sparkles className="size-6 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-blue-900">Autonomous AI Agents</h4>
                  <p className="text-sm text-muted-foreground">
                    Watch your characters come alive with unique personalities and independent conversations
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Gamepad2 className="size-6 text-green-600" />
                  </div>
                  <h4 className="font-bold text-green-900">Natural Language Parser</h4>
                  <p className="text-sm text-muted-foreground">
                    Players interact using natural language - no cryptic commands required
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Code2 className="size-6 text-purple-600" />
                  </div>
                  <h4 className="font-bold text-purple-900">World Controller</h4>
                  <p className="text-sm text-muted-foreground">
                    Manage complex game rules, settings, and agent behaviors from one place
                  </p>
                </div>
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
          />
        )}
      </main>
    </div>
  );
}