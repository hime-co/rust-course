import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProgressBar from '../ProgressBar';

describe('ProgressBar', () => {
  it('renders with 0%', () => {
    render(<ProgressBar value={0} />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });

  it('renders with 50%', () => {
    render(<ProgressBar value={50} />);
    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('renders with 100%', () => {
    render(<ProgressBar value={100} />);
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('renders correct percentage text', () => {
    render(<ProgressBar value={73} />);
    expect(screen.getByText('73%')).toBeInTheDocument();
  });

  it('clamps value above 100 to 100%', () => {
    render(<ProgressBar value={150} />);
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('clamps negative value to 0%', () => {
    render(<ProgressBar value={-10} />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });

  it('renders label when provided', () => {
    render(<ProgressBar value={42} label="Progress" />);
    expect(screen.getByText('Progress')).toBeInTheDocument();
    expect(screen.getByText('42%')).toBeInTheDocument();
  });

  it('hides percentage when showPercent is false', () => {
    render(<ProgressBar value={42} showPercent={false} label="Test" />);
    expect(screen.queryByText('42%')).not.toBeInTheDocument();
  });
});
