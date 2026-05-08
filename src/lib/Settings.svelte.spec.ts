import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Settings from './Settings.svelte';

describe('Settings.svelte', () => {
  it('should render all practice types', async () => {
    render(Settings);
    
    await expect.element(page.getByText('Addition')).toBeInTheDocument();
    await expect.element(page.getByText('Subtraction')).toBeInTheDocument();
    await expect.element(page.getByText('Multiplication')).toBeInTheDocument();
    await expect.element(page.getByText('Division')).toBeInTheDocument();
  });

  it('should render number size options', async () => {
    render(Settings);
    await expect.element(page.getByText('Top Number Size')).toBeInTheDocument();
    await expect.element(page.getByText('Bottom Number Size')).toBeInTheDocument();
  });

  it('should render question count options', async () => {
    render(Settings);
    await expect.element(page.getByText('How Many Questions?')).toBeInTheDocument();
    await expect.element(page.getByText('5')).toBeInTheDocument();
    await expect.element(page.getByText('10')).toBeInTheDocument();
    await expect.element(page.getByText('15')).toBeInTheDocument();
    await expect.element(page.getByText('20')).toBeInTheDocument();
  });
});
