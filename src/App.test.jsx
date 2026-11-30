import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App.jsx';
import { MERIDIAN_COUNT } from './Globe.jsx';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const css = readFileSync(resolve(__dirname, 'App.css'), 'utf8');

describe('App splash', () => {
  it('renders "Hello, World" as the heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Hello, World' })).toBeInTheDocument();
  });

  it('renders the globe with meridians and parallels', () => {
    render(<App />);
    const globe = screen.getByRole('img', { name: /globe/i });
    expect(globe).toBeInTheDocument();
    expect(globe.querySelectorAll('.meridian')).toHaveLength(MERIDIAN_COUNT);
    expect(globe.querySelectorAll('.parallel').length).toBeGreaterThan(0);
  });

  it('gives each meridian a static pose and a staggered animation delay', () => {
    render(<App />);
    const meridians = [...screen.getByTestId('globe').querySelectorAll('.meridian')];
    const delays = new Set(meridians.map((m) => m.style.animationDelay));
    expect(delays.size).toBe(MERIDIAN_COUNT);
    meridians.forEach((m) => expect(m.style.transform).toMatch(/^scaleX\(/));
  });
});

describe('styles', () => {
  it('spins the meridians and fades in the greeting within a second', () => {
    expect(css).toMatch(/\.globe \.meridian\s*{[^}]*animation:\s*spin/);
    const fade = css.match(/animation:\s*fade-in\s+([\d.]+)s\s+[\w-]+\s+([\d.]+)s/);
    expect(fade).not.toBeNull();
    expect(Number(fade[1]) + Number(fade[2])).toBeLessThanOrEqual(1);
  });

  it('stops the spin when prefers-reduced-motion is set', () => {
    const block = css.match(/@media \(prefers-reduced-motion: reduce\)\s*{([\s\S]*?)}\s*$/);
    expect(block).not.toBeNull();
    expect(block[1]).toMatch(/\.globe \.meridian\s*{\s*animation:\s*none/);
  });
});
