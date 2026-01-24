import { Gamepad2, Settings, User, Palette, Info, LogIn } from 'lucide-react';
import { Button } from '../ui/button';
import { SidebarTrigger } from '../ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Settings">
                <Settings className="size-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Settings</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Palette className="size-4" />
                Theme
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Info className="size-4" />
                About
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Profile">
                <User className="size-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Guest User</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogIn className="size-4" />
                Sign In
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
