import { Gamepad2, Settings, User } from 'lucide-react';
import { Button } from '../ui/button';
import { SidebarTrigger } from '../ui/sidebar';
import { GRADIENTS, BORDERS } from '../../constants';

export function AppHeader() {
  return (
    <header className={`border-b ${BORDERS.primary} bg-white/80 backdrop-blur-sm sticky top-0 z-50`}>
      <div className="flex items-center justify-between px-4 py-2">
        {/* Left side: sidebar trigger + logo */}
        <div className="flex items-center gap-3">
          <SidebarTrigger />
          <div className="flex items-center gap-2">
            <div className={`${GRADIENTS.purpleOrange} p-1.5 rounded-lg`}>
              <Gamepad2 className="size-5 text-white" />
            </div>
            <h1 className={`text-lg font-bold ${GRADIENTS.headerText} bg-clip-text text-transparent`}>
              TextVerse Studio
            </h1>
          </div>
        </div>

        {/* Right side: user actions */}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Settings">
            <Settings className="size-5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Profile">
            <User className="size-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
