import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import Home from '@/app/page';

afterEach(() => {
  cleanup();
});

describe('Home', () => {
  it('renders the main heading', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', { level: 1, name: /to get started/i }),
    ).toBeDefined();
  });

  it('links to the documentation', () => {
    render(<Home />);

    expect(screen.getByRole('link', { name: /documentation/i })).toBeDefined();
  });
});
