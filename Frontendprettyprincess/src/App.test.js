import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const open = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

beforeEach(() => localStorage.clear());

test('a customer can choose products, remove one and place an order', () => {
  open('/catalog');
  fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));
  fireEvent.change(screen.getByLabelText('Product'), { target: { value: 'watch' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));
  fireEvent.click(screen.getByRole('link', { name: 'Cart' }));
  expect(screen.getByText('Total: $154')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Remove Bag' }));
  expect(screen.getByText('Total: $89')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Go to payment' }));
  fireEvent.click(screen.getByRole('button', { name: 'Place order' }));
  expect(screen.getByText(/Watch \(\$89\)/)).toBeInTheDocument();
});

test('the cart is saved after a reload', () => {
  const { unmount } = open('/product/ring');
  fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));
  unmount();
  open('/cart');
  expect(screen.getByText('Total: $52')).toBeInTheDocument();
});

test('sign up page and unknown pages show the right title', () => {
  const { unmount } = open('/signup');
  expect(screen.getByRole('heading', { name: 'Sign Up' })).toBeInTheDocument();
  unmount();
  open('/unknown');
  expect(screen.getByRole('heading', { name: '404 - Not Found' })).toBeInTheDocument();
});
