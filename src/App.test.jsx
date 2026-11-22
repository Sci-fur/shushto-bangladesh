import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

beforeEach(() => {
  window.history.pushState({}, '', '/');
});

describe('App', () => {
  it('renders the home page with navigation, hero and emergency notice', () => {
    render(<App />);

    expect(screen.getAllByLabelText('Shustho home').length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { level: 1, name: 'Good health should be within reach.' })).toBeInTheDocument();
    expect(screen.getByText('Need emergency care?')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /find doctors/i }).length).toBeGreaterThan(0);
  });

  it('switches key homepage copy between English and Bangla', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Toggle language' }));

    expect(screen.getByRole('heading', { level: 1, name: 'মানসম্মত স্বাস্থ্যসেবা এখন হাতের নাগালে।' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('bn');
    expect(JSON.parse(localStorage.getItem('shustho_language_v1'))).toBe('bn');
  });

  it('shows the 404 page for an unknown route', () => {
    window.history.pushState({}, '', '/this-route-does-not-exist');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /couldn't find that page/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to homepage/i })).toHaveAttribute('href', '/');
  });
});
