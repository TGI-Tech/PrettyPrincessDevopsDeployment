import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const open = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

beforeEach(() => localStorage.clear());

test('home page shows featured products', () => {
  open('/');
  expect(screen.getByRole('heading', { name: 'Featured' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Add Bag to cart' })).toBeInTheDocument();
});

test('catalog can be searched and filtered', () => {
  open('/catalog');
  expect(screen.getByRole('status')).toHaveTextContent('12 products');
  fireEvent.change(screen.getByLabelText('Category'), { target: { value: 'Beauty' } });
  expect(screen.getByRole('status')).toHaveTextContent('2 products');
  fireEvent.change(screen.getByLabelText('Search'), { target: { value: 'lipstick' } });
  expect(screen.getByRole('status')).toHaveTextContent('1 product');
});

test('a customer can add products, change quantity and place a demo order', () => {
  open('/product/bag');
  fireEvent.click(screen.getByRole('button', { name: 'Add Bag to cart' }));
  fireEvent.click(screen.getByRole('link', { name: 'Cart (1)' }));
  fireEvent.change(screen.getByLabelText('Quantity of Bag'), { target: { value: '3' } });
  expect(screen.getByText('Total: $195.00')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'Check out' }));
  fireEvent.click(screen.getByRole('button', { name: 'Place demo order' }));
  expect(screen.getByRole('heading', { name: 'Demo order placed' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Cart (0)' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: 'See your orders' }));
  expect(screen.getByText(/Bag × 3/)).toBeInTheDocument();
});

test('the cart is restored after a reload', () => {
  const { unmount } = open('/product/ring');
  fireEvent.click(screen.getByRole('button', { name: 'Add Ring to cart' }));
  unmount();
  open('/cart');
  expect(screen.getByText('Total: $52.00')).toBeInTheDocument();
});

test('unknown products and pages show a not found message', () => {
  open('/product/unknown');
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
});
