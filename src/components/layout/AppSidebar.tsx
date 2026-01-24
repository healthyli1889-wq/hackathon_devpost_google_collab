import { Globe, Library, Sparkles, Code2 } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarRail,
} from '../ui/sidebar';
import type { AppTab } from '../../types';

interface AppSidebarProps {
  activeTab: AppTab;
  onNavigate: (tab: AppTab) => void;
}

export function AppSidebar({ activeTab, onNavigate }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        {/* Navigation Group */}
        <SidebarGroup>
          <SidebarGroupLabel>Navigate</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === 'community'}
                  onClick={() => onNavigate('community')}
                  tooltip="Community"
                >
                  <Globe className="size-4" />
                  <span>Community</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === 'library'}
                  onClick={() => onNavigate('library')}
                  tooltip="Library"
                >
                  <Library className="size-4" />
                  <span>Library</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Create Group */}
        <SidebarGroup>
          <SidebarGroupLabel>Create</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === 'create'}
                  onClick={() => onNavigate('create')}
                  tooltip="Quick Create"
                >
                  <Sparkles className="size-4" />
                  <span>Quick Create</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === 'power'}
                  onClick={() => onNavigate('power')}
                  tooltip="Power Editor"
                >
                  <Code2 className="size-4" />
                  <span>Power Editor</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
