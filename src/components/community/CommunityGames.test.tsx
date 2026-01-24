import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CommunityGames } from './CommunityGames';

// Mock clipboard API
Object.assign(navigator, {
  clipboard: {
    writeText: vi.fn().mockResolvedValue(undefined),
  },
});

describe('CommunityGames', () => {
  const mockOnSelectGame = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders community header and games', () => {
    render(<CommunityGames onSelectGame={mockOnSelectGame} />);
    expect(screen.getByText('Community Games')).toBeInTheDocument();
  });

  it('shows like buttons for community games', () => {
    render(<CommunityGames onSelectGame={mockOnSelectGame} />);
    const likeButtons = screen.getAllByLabelText(/like/i);
    expect(likeButtons.length).toBeGreaterThan(0);
  });

  it('toggles like state when like button is clicked', async () => {
    render(<CommunityGames onSelectGame={mockOnSelectGame} />);
    const likeButtons = screen.getAllByLabelText(/like/i);

    // First click - like
    fireEvent.click(likeButtons[0]);

    await waitFor(() => {
      // Button should have filled heart indicator (data-liked attribute)
      expect(likeButtons[0]).toHaveAttribute('data-liked', 'true');
    });

    // Second click - unlike
    fireEvent.click(likeButtons[0]);

    await waitFor(() => {
      expect(likeButtons[0]).toHaveAttribute('data-liked', 'false');
    });
  });

  it('shows share buttons for community games', () => {
    render(<CommunityGames onSelectGame={mockOnSelectGame} />);
    const shareButtons = screen.getAllByLabelText(/share/i);
    expect(shareButtons.length).toBeGreaterThan(0);
  });

  it('copies game link to clipboard when share is clicked', async () => {
    render(<CommunityGames onSelectGame={mockOnSelectGame} />);
    const shareButtons = screen.getAllByLabelText(/share/i);

    fireEvent.click(shareButtons[0]);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalled();
    });
  });

  it('filters games based on search query', () => {
    render(<CommunityGames onSelectGame={mockOnSelectGame} />);
    const searchInput = screen.getByPlaceholderText(/search games/i);

    fireEvent.change(searchInput, { target: { value: 'nonexistentgame12345' } });

    expect(screen.getByText('No games found')).toBeInTheDocument();
  });

  it('changes active filter when filter button is clicked', () => {
    render(<CommunityGames onSelectGame={mockOnSelectGame} />);

    const topRatedButton = screen.getByRole('button', { name: /top rated/i });
    fireEvent.click(topRatedButton);

    expect(topRatedButton).toHaveAttribute('data-active', 'true');
  });
});
