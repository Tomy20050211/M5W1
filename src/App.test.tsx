import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders product catalog title', () => {
  render(<App />);
  const titleElement = screen.getByText(/catalogo de productos/i);
  expect(titleElement).toBeInTheDocument();
});
