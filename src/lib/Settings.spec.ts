import { render, screen, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import Settings from './Settings.svelte';
import '@testing-library/jest-dom/vitest';

describe('Settings.svelte (JSDOM)', () => {
  afterEach(() => {
    cleanup();
  });

  const dummySettings = {
    practiceType: 'addition' as const,
    topDigits: 1,
    bottomDigits: 1,
    allowCarrying: false,
    questionCount: 10
  };

  it('should render all practice types', () => {
    render(Settings, { settings: dummySettings });
    
    expect(screen.getByText('Addition')).toBeInTheDocument();
    expect(screen.getByText('Subtraction')).toBeInTheDocument();
    expect(screen.getByText('Multiplication')).toBeInTheDocument();
    expect(screen.getByText('Division')).toBeInTheDocument();
  });

  it('should render number size options', () => {
    render(Settings, { settings: dummySettings });
    expect(screen.getByText('Top Number Size')).toBeInTheDocument();
    expect(screen.getByText('Bottom Number Size')).toBeInTheDocument();
  });

  it('should render question count options', () => {
    render(Settings, { settings: dummySettings });
    expect(screen.getByText('How Many Questions?')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('15')).toBeInTheDocument();
    expect(screen.getByText('20')).toBeInTheDocument();
  });

  it('should hide Carrying/Borrowing for division', () => {
    const divisionSettings = { ...dummySettings, practiceType: 'division' as const };
    render(Settings, { settings: divisionSettings });
    expect(screen.queryByText('Carrying / Borrowing')).not.toBeInTheDocument();
  });
});
