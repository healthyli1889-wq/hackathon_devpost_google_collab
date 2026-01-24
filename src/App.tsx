import { useState } from 'react';
import { CreateGameWizard } from './components/create-game/CreateGameWizard';
import { PowerUserEditor } from './components/create-game/PowerUserEditor';
import { GamePlayer } from './components/play/GamePlayer';
import { GameLibrary } from './components/library/GameLibrary';
import { CommunityGames } from './components/community/CommunityGames';
import { AppHeader, AppSidebar } from './components/layout';
import { SidebarProvider, SidebarInset } from './components/ui/sidebar';
import { useSidebarPreference } from './hooks/useSidebarPreference';
import { GRADIENTS } from './constants';
import type { AppTab, Game, CommunityGame } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('community');
  const [selectedGame, setSelectedGame] = useState<Game | CommunityGame | null>(null);
  const { isOpen, setIsOpen } = useSidebarPreference();

  return (
    <SidebarProvider open={isOpen} onOpenChange={setIsOpen}>
      <AppSidebar activeTab={activeTab} onNavigate={setActiveTab} />
      <SidebarInset>
        <AppHeader />
        <main className={`flex-1 ${GRADIENTS.pageBackground}`}>
          <div className="container mx-auto px-4 py-8">
            {activeTab === 'create' && (
              <CreateGameWizard
                onBack={() => setActiveTab('community')}
                onComplete={(game) => {
                  setSelectedGame(game);
                  setActiveTab('play');
                }}
              />
            )}

            {activeTab === 'power' && (
              <PowerUserEditor
                onBack={() => setActiveTab('community')}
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
                onCreateNew={() => setActiveTab('create')}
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
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
