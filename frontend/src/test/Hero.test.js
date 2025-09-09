import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from '../landing_page/home/Hero';

describe('Hero Component', () => {
  test('renders hero image and content', () => {
    render(<Hero />);
    
    const heroImage = screen.getByAltText('Hero Image');
    expect(heroImage).toBeInTheDocument();
    expect(heroImage.getAttribute('src')).toContain('homeHero');

    expect(screen.getByText(/invest in everything/i)).toBeInTheDocument();
    expect(screen.getByText(/online platform/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /signup now/i })).toBeInTheDocument();
  });
});
