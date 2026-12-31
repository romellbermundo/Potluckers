import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the project home page', () => {
  render(<App />);
  const heading = screen.getByText(/where awesome happens/i);
  expect(heading).toBeInTheDocument();
});
