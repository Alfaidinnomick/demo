import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app header brand', () => {
  render(<App />);
  const linkElements = screen.getAllByText(/The Sensory Pour/i);
  expect(linkElements.length).toBeGreaterThan(0);
});
