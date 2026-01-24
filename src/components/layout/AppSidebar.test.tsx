import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppSidebar } from './AppSidebar';
import { SidebarProvider } from '../ui/sidebar';

const renderWithSidebar = (ui: React.ReactNode) => {
  return render(<SidebarProvider>{ui}</SidebarProvider>);
};

describe('AppSidebar', () => {
  it('renders navigation items', () => {
    renderWithSidebar(
      <AppSidebar activeTab="community" onNavigate={() => {}} />
    );
    expect(screen.getByText('Community')).toBeInTheDocument();
    expect(screen.getByText('Library')).toBeInTheDocument();
  });

  it('renders create tools', () => {
    renderWithSidebar(
      <AppSidebar activeTab="community" onNavigate={() => {}} />
    );
    expect(screen.getByText('Quick Create')).toBeInTheDocument();
    expect(screen.getByText('Power Editor')).toBeInTheDocument();
  });

  it('marks community as active when activeTab is community', () => {
    renderWithSidebar(
      <AppSidebar activeTab="community" onNavigate={() => {}} />
    );
    const communityButton = screen.getByText('Community').closest('button');
    expect(communityButton).toHaveAttribute('data-active', 'true');
  });

  it('marks library as active when activeTab is library', () => {
    renderWithSidebar(
      <AppSidebar activeTab="library" onNavigate={() => {}} />
    );
    const libraryButton = screen.getByText('Library').closest('button');
    expect(libraryButton).toHaveAttribute('data-active', 'true');
  });

  it('calls onNavigate when clicking navigation items', () => {
    const onNavigate = vi.fn();
    renderWithSidebar(
      <AppSidebar activeTab="community" onNavigate={onNavigate} />
    );

    fireEvent.click(screen.getByText('Library'));
    expect(onNavigate).toHaveBeenCalledWith('library');

    fireEvent.click(screen.getByText('Community'));
    expect(onNavigate).toHaveBeenCalledWith('community');
  });

  it('calls onNavigate with create when clicking Quick Create', () => {
    const onNavigate = vi.fn();
    renderWithSidebar(
      <AppSidebar activeTab="community" onNavigate={onNavigate} />
    );

    fireEvent.click(screen.getByText('Quick Create'));
    expect(onNavigate).toHaveBeenCalledWith('create');
  });

  it('calls onNavigate with power when clicking Power Editor', () => {
    const onNavigate = vi.fn();
    renderWithSidebar(
      <AppSidebar activeTab="community" onNavigate={onNavigate} />
    );

    fireEvent.click(screen.getByText('Power Editor'));
    expect(onNavigate).toHaveBeenCalledWith('power');
  });
});
