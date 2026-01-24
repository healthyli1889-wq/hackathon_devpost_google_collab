import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { GameLibrary } from './GameLibrary';

describe('GameLibrary', () => {
  const mockOnSelectGame = vi.fn();
  const mockOnCreateNew = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders library header and games', () => {
    render(<GameLibrary onSelectGame={mockOnSelectGame} onCreateNew={mockOnCreateNew} />);
    expect(screen.getByText('Your Game Library')).toBeInTheDocument();
  });

  it('shows delete button for each game', () => {
    render(<GameLibrary onSelectGame={mockOnSelectGame} onCreateNew={mockOnCreateNew} />);
    const deleteButtons = screen.getAllByLabelText(/delete/i);
    expect(deleteButtons.length).toBeGreaterThan(0);
  });

  it('opens confirmation dialog when delete is clicked', async () => {
    render(<GameLibrary onSelectGame={mockOnSelectGame} onCreateNew={mockOnCreateNew} />);
    const deleteButtons = screen.getAllByLabelText(/delete/i);
    fireEvent.click(deleteButtons[0]);

    await waitFor(() => {
      expect(screen.getByText(/are you sure/i)).toBeInTheDocument();
    });
  });

  it('removes game from list when deletion is confirmed', async () => {
    render(<GameLibrary onSelectGame={mockOnSelectGame} onCreateNew={mockOnCreateNew} />);

    // Get initial game count
    const initialCards = screen.getAllByLabelText(/delete/i);
    const initialCount = initialCards.length;

    // Click delete on first game
    fireEvent.click(initialCards[0]);

    // Confirm deletion
    await waitFor(() => {
      expect(screen.getByText(/are you sure/i)).toBeInTheDocument();
    });

    const confirmButton = screen.getByRole('button', { name: /^delete$/i });
    fireEvent.click(confirmButton);

    // Verify game was removed
    await waitFor(() => {
      const remainingCards = screen.getAllByLabelText(/delete/i);
      expect(remainingCards.length).toBe(initialCount - 1);
    });
  });

  it('does not delete game when cancel is clicked', async () => {
    render(<GameLibrary onSelectGame={mockOnSelectGame} onCreateNew={mockOnCreateNew} />);

    const initialCards = screen.getAllByLabelText(/delete/i);
    const initialCount = initialCards.length;

    fireEvent.click(initialCards[0]);

    await waitFor(() => {
      expect(screen.getByText(/are you sure/i)).toBeInTheDocument();
    });

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    fireEvent.click(cancelButton);

    await waitFor(() => {
      const remainingCards = screen.getAllByLabelText(/delete/i);
      expect(remainingCards.length).toBe(initialCount);
    });
  });

  it('calls onCreateNew when create button is clicked', () => {
    render(<GameLibrary onSelectGame={mockOnSelectGame} onCreateNew={mockOnCreateNew} />);
    const createButton = screen.getByRole('button', { name: /create new game/i });
    fireEvent.click(createButton);
    expect(mockOnCreateNew).toHaveBeenCalled();
  });

  it('filters games based on search query', () => {
    render(<GameLibrary onSelectGame={mockOnSelectGame} onCreateNew={mockOnCreateNew} />);
    const searchInput = screen.getByPlaceholderText(/search games/i);

    fireEvent.change(searchInput, { target: { value: 'nonexistentgame12345' } });

    expect(screen.getByText('No games found')).toBeInTheDocument();
  });
});
