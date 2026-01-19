import React, { useState } from 'react';
import { Gamepad2, Sparkles, Code2, Library, Globe } from 'lucide-react';
import { Button } from './components/ui/button';
import { CreateGameWizard } from './components/create-game/CreateGameWizard';
import { PowerUserEditor } from './components/create-game/PowerUserEditor';
import { GamePlayer } from './components/play/GamePlayer';
import { GameLibrary } from './components/library/GameLibrary';
import { CommunityGames } from './components/community/CommunityGames';
import { GradientButton } from './components/shared';
import { GRADIENTS, BORDERS, BUTTON_STYLES, CARD_STYLES, FEATURE_ICON_STYLES, FEATURE_TEXT_STYLES } from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedGame, setSelectedGame] = useState<any>(null);

  return (
    <div className={`min-h-screen ${GRADIENTS.pageBackground}`}>
      {/* Header */}
      <header className={`border-b ${BORDERS.primary} bg-white/80 backdrop-blur-sm sticky top-0 z-50`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`${GRADIENTS.purpleOrange} p-2 rounded-xl`}>
                <Gamepad2 className="size-6 text-white" />
              </div>
              <div>
                <h1 className={`text-xl font-bold ${GRADIENTS.headerText} bg-clip-text text-transparent`}>
                  TextVerse Studio
                </h1>
                <p className="text-sm text-muted-foreground">AI Agent-Powered Interactive Fiction</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={activeTab === 'home' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('home')}
                className={activeTab === 'home' ? BUTTON_STYLES.ghostActive : ''}
              >
                Home
              </Button>
              <Button
                variant={activeTab === 'library' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('library')}
                className={activeTab === 'library' ? BUTTON_STYLES.ghostActive : ''}
              >
                <Library className="size-4 mr-2" />
                Library
              </Button>
              <Button
                variant={activeTab === 'community' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('community')}
                className={activeTab === 'community' ? BUTTON_STYLES.ghostActive : ''}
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
              <h2 className={`text-4xl font-bold mb-4 ${GRADIENTS.heroText} bg-clip-text text-transparent`}>
                Create Living Game Worlds
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Build interactive text adventures powered by autonomous AI agents. Each agent has its own personality, goals, and can interact freely within your crafted world.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Regular User Card */}
              <div className={`${CARD_STYLES.base} ${BORDERS.card} ${BORDERS.cardHover} ${CARD_STYLES.bodyLarge} transition-all hover:shadow-xl`}>
                <div className={`${GRADIENTS.primary} w-16 h-16 rounded-xl flex items-center justify-center mb-4`}>
                  <Sparkles className="size-8 text-white" />
                </div>
                <h3 className={`text-2xl font-bold mb-3 ${FEATURE_TEXT_STYLES.purple}`}>Quick Create</h3>
                <p className="text-muted-foreground mb-6">
                  Use our guided framework to build engaging text adventures. Define your world, characters, and game mechanics step-by-step with AI assistance.
                </p>
                <GradientButton
                  onClick={() => setActiveTab('create')}
                  variant="purple"
                  className="w-full"
                >
                  Start Creating
                </GradientButton>
              </div>

              {/* Power User Card */}
              <div className={`${CARD_STYLES.base} border-2 border-orange-200 hover:border-orange-400 ${CARD_STYLES.bodyLarge} transition-all hover:shadow-xl`}>
                <div className={`${GRADIENTS.orange} w-16 h-16 rounded-xl flex items-center justify-center mb-4`}>
                  <Code2 className="size-8 text-white" />
                </div>
                <h3 className={`text-2xl font-bold mb-3 ${FEATURE_TEXT_STYLES.orange}`}>Power Editor</h3>
                <p className="text-muted-foreground mb-6">
                  Advanced tools for game studios. Write complex dialogue trees, manage massive character databases, and fine-tune every aspect of your world.
                </p>
                <GradientButton
                  onClick={() => setActiveTab('power')}
                  variant="orange"
                  className="w-full"
                >
                  Open Power Editor
                </GradientButton>
              </div>
            </div>

            {/* Features */}
            <div className={`${CARD_STYLES.base} ${CARD_STYLES.blue} ${CARD_STYLES.bodyLarge} shadow-lg`}>
              <h3 className={`text-2xl font-bold mb-6 ${FEATURE_TEXT_STYLES.blue}`}>Platform Features</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className={`${FEATURE_ICON_STYLES.blue} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <Sparkles className="size-6" />
                  </div>
                  <h4 className={`font-bold ${FEATURE_TEXT_STYLES.blue}`}>Autonomous AI Agents</h4>
                  <p className="text-sm text-muted-foreground">
                    Watch your characters come alive with unique personalities and independent conversations
                  </p>
                </div>
                <div className="space-y-2">
                  <div className={`${FEATURE_ICON_STYLES.green} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <Gamepad2 className="size-6" />
                  </div>
                  <h4 className={`font-bold ${FEATURE_TEXT_STYLES.green}`}>Natural Language Parser</h4>
                  <p className="text-sm text-muted-foreground">
                    Players interact using natural language - no cryptic commands required
                  </p>
                </div>
                <div className="space-y-2">
                  <div className={`${FEATURE_ICON_STYLES.purple} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <Code2 className="size-6" />
                  </div>
                  <h4 className={`font-bold ${FEATURE_TEXT_STYLES.purple}`}>World Controller</h4>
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