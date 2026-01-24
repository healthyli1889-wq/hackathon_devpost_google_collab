import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppHeader } from './AppHeader';
import { SidebarProvider } from '../ui/sidebar';

const renderWithSidebar = (ui: React.ReactNode) => {
  return render(<SidebarProvider>{ui}</SidebarProvider>);
};

describe('AppHeader', () => {
  it('renders the logo and title', () => {
    renderWithSidebar(<AppHeader />);
    expect(screen.getByText('TextVerse Studio')).toBeInTheDocument();
  });

  it('renders the sidebar trigger button', () => {
    renderWithSidebar(<AppHeader />);
    expect(screen.getByRole('button', { name: /toggle sidebar/i })).toBeInTheDocument();
  });

  it('renders user action buttons', () => {
    renderWithSidebar(<AppHeader />);
    expect(screen.getByRole('button', { name: /settings/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /profile/i })).toBeInTheDocument();
  });
});
