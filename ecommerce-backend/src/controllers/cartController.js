const data = require('../data');

const getCart = async (req, res, next) => {
  try {
    let cart = data.carts.find(c => c.user === req.user._id);
    if (cart) {
      // populate products
      const populatedItems = cart.items.map(item => {
        const prod = data.products.find(p => p._id === item.productId);
        return { ...item, product: prod };
      });
      res.json({ ...cart, items: populatedItems });
    } else {
      res.json({ user: req.user._id, items: [], totalPrice: 0 });
    }
  } catch (error) {
    next(error);
  }
};

const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const product = data.products.find(p => p._id === productId);
    
    if (!product) {
      res.status(404); throw new Error('Product not found');
    }

    let cart = data.carts.find(c => c.user === req.user._id);
    if (!cart) {
      cart = { _id: Math.random().toString(36).substr(2, 9), user: req.user._id, items: [], totalPrice: 0 };
      data.carts.push(cart);
    }

    const itemIndex = cart.items.findIndex(p => p.productId === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += Number(quantity);
    } else {
      cart.items.push({ _id: Math.random().toString(36).substr(2, 9), productId, quantity: Number(quantity) });
    }

    // Recalculate total price
    let newTotal = 0;
    cart.items.forEach(item => {
      const prod = data.products.find(p => p._id === item.productId);
      if (prod) newTotal += prod.price * item.quantity;
    });
    cart.totalPrice = newTotal;

    const populatedItems = cart.items.map(item => {
      const prod = data.products.find(p => p._id === item.productId);
      return { ...item, product: prod };
    });

    res.status(200).json({ ...cart, items: populatedItems });
  } catch (error) {
    next(error);
  }
};

const removeFromCart = async (req, res, next) => {
  try {
    let cart = data.carts.find(c => c.user === req.user._id);
    if (!cart) {
      res.status(404); throw new Error('Cart not found');
    }

    cart.items = cart.items.filter(item => item._id !== req.params.itemId);

    let newTotal = 0;
    cart.items.forEach(item => {
      const prod = data.products.find(p => p._id === item.productId);
      if (prod) newTotal += prod.price * item.quantity;
    });
    cart.totalPrice = newTotal;

    const populatedItems = cart.items.map(item => {
      const prod = data.products.find(p => p._id === item.productId);
      return { ...item, product: prod };
    });

    res.status(200).json({ ...cart, items: populatedItems });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCart, addToCart, removeFromCart };
