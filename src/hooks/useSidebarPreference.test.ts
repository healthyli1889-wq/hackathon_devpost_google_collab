import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useSidebarPreference } from './useSidebarPreference';

describe('useSidebarPreference', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('returns true (expanded) by default on first visit', () => {
    const { result } = renderHook(() => useSidebarPreference());
    expect(result.current.isOpen).toBe(true);
  });

  it('persists collapsed state to localStorage', () => {
    const { result } = renderHook(() => useSidebarPreference());

    act(() => {
      result.current.setIsOpen(false);
    });

    expect(result.current.isOpen).toBe(false);
    expect(localStorage.getItem('sidebar_preference')).toBe('collapsed');
  });

  it('persists expanded state to localStorage', () => {
    const { result } = renderHook(() => useSidebarPreference());

    act(() => {
      result.current.setIsOpen(false);
    });
    act(() => {
      result.current.setIsOpen(true);
    });

    expect(result.current.isOpen).toBe(true);
    expect(localStorage.getItem('sidebar_preference')).toBe('expanded');
  });

  it('reads initial state from localStorage when collapsed', () => {
    localStorage.setItem('sidebar_preference', 'collapsed');

    const { result } = renderHook(() => useSidebarPreference());
    expect(result.current.isOpen).toBe(false);
  });

  it('reads initial state from localStorage when expanded', () => {
    localStorage.setItem('sidebar_preference', 'expanded');

    const { result } = renderHook(() => useSidebarPreference());
    expect(result.current.isOpen).toBe(true);
  });

  it('provides toggle function', () => {
    const { result } = renderHook(() => useSidebarPreference());

    expect(result.current.isOpen).toBe(true);

    act(() => {
      result.current.toggle();
    });

    expect(result.current.isOpen).toBe(false);

    act(() => {
      result.current.toggle();
    });

    expect(result.current.isOpen).toBe(true);
  });
});
