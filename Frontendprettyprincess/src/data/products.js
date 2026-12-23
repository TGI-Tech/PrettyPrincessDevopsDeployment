// Sample catalog. Prices are in cents to avoid rounding errors.
export const products = [
  { id: 'bag', name: 'Bag', category: 'Accessories', price: 6500, description: 'A structured handbag with a top handle and room for the essentials.' },
  { id: 'belt', name: 'Belt', category: 'Accessories', price: 2400, description: 'A slim belt with a square buckle, made to wear over a dress or coat.' },
  { id: 'wallet', name: 'Wallet', category: 'Accessories', price: 3200, description: 'A compact folding wallet with a snap closure.' },
  { id: 'umbrella', name: 'Umbrella', category: 'Accessories', price: 2800, description: 'A full-size umbrella with a curved handle.' },
  { id: 'glasses', name: 'Glasses', category: 'Accessories', price: 3900, description: 'Round sunglasses with dark lenses.' },
  { id: 'hat', name: 'Hat', category: 'Clothing', price: 3400, description: 'A wide-brimmed hat finished with a ribbon.' },
  { id: 'scarf', name: 'Scarf', category: 'Clothing', price: 2200, description: 'A long, soft scarf with fringed ends.' },
  { id: 'watch', name: 'Watch', category: 'Jewellery', price: 8900, description: 'A round-faced watch on a narrow strap.' },
  { id: 'necklace', name: 'Necklace', category: 'Jewellery', price: 4500, description: 'A fine chain with a single drop pendant.' },
  { id: 'ring', name: 'Ring', category: 'Jewellery', price: 5200, description: 'A simple band set with one cut stone.' },
  { id: 'perfume', name: 'Perfume', category: 'Beauty', price: 5800, description: 'A floral scent in a square glass bottle.' },
  { id: 'lipstick', name: 'Lipstick', category: 'Beauty', price: 1800, description: 'A bright pink lipstick with a satin finish.' },
];

export const categories = ['All', ...new Set(products.map((p) => p.category))];

export const findProduct = (id) => products.find((p) => p.id === id);

export const formatPrice = (cents) =>
  new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(cents / 100);
