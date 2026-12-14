import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the image upload controls', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /reset/i })).toBeInTheDocument();
});
