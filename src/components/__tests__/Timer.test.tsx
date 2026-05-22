import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import Timer from '../Timer';

describe('Timer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders initial state as 00:00', () => {
    render(<Timer running={false} />);
    expect(screen.getByText('00:00')).toBeInTheDocument();
  });

  it('displays formatted time after ticks', () => {
    render(<Timer running={true} />);

    // Advance 65 seconds = 01:05
    act(() => {
      vi.advanceTimersByTime(65000);
    });

    expect(screen.getByText('01:05')).toBeInTheDocument();
  });

  it('stops counting when running is false', () => {
    const { rerender } = render(<Timer running={true} />);

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText('00:05')).toBeInTheDocument();

    rerender(<Timer running={false} />);

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    // Should still be 00:05 since timer stopped
    expect(screen.getByText('00:05')).toBeInTheDocument();
  });

  it('calls onTick callback each second', () => {
    const onTick = vi.fn();
    render(<Timer running={true} onTick={onTick} />);

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(onTick).toHaveBeenCalledTimes(3);
    expect(onTick).toHaveBeenLastCalledWith(3);
  });

  it('applies custom className', () => {
    render(<Timer running={false} className="custom-class" />);
    const span = screen.getByText('00:00');
    expect(span).toHaveClass('custom-class');
  });
});
