import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

  it('opens settings dropdown when clicking settings button', async () => {
    const user = userEvent.setup();
    renderWithSidebar(<AppHeader />);
    const settingsButton = screen.getByRole('button', { name: /settings/i });
    await user.click(settingsButton);

    await waitFor(() => {
      expect(screen.getByText('Theme')).toBeInTheDocument();
      expect(screen.getByText('About')).toBeInTheDocument();
    });
  });

  it('opens profile dropdown when clicking profile button', async () => {
    const user = userEvent.setup();
    renderWithSidebar(<AppHeader />);
    const profileButton = screen.getByRole('button', { name: /profile/i });
    await user.click(profileButton);

    await waitFor(() => {
      expect(screen.getByText('Guest User')).toBeInTheDocument();
      expect(screen.getByText('Sign In')).toBeInTheDocument();
    });
  });
});
