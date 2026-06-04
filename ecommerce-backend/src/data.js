let data = {
  users: [],
  products: [
    {
      _id: '1',
      name: 'Premium Wireless Headphones',
      description: 'High-quality noise-canceling wireless headphones.',
      price: 299.99,
      category: 'Electronics',
      stock: 15,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'
    },
    {
      _id: '2',
      name: 'Smart Fitness Watch',
      description: 'Track your health and stay connected.',
      price: 199.99,
      category: 'Electronics',
      stock: 20,
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'
    },
    {
      _id: '3',
      name: 'Minimalist Desk Lamp',
      description: 'Modern LED desk lamp with adjustable brightness.',
      price: 89.99,
      category: 'Home',
      stock: 8,
      imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80'
    }
  ],
  carts: [], // { user: 'userId', items: [ { product: {}, quantity: 1 } ], totalPrice: 0 }
  orders: []
};

module.exports = data;
