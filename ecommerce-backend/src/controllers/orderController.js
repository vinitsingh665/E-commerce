const data = require('../data');

const addOrderItems = async (req, res, next) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;
    let cart = data.carts.find(c => c.user === req.user._id);

    if (!cart || cart.items.length === 0) {
      res.status(400); throw new Error('No items in cart');
    }

    const orderItems = cart.items.map(item => {
      const prod = data.products.find(p => p._id === item.productId);
      return { product: prod, quantity: item.quantity, price: prod.price };
    });

    const order = {
      _id: Math.random().toString(36).substr(2, 9),
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      totalPrice: cart.totalPrice,
      isPaid: false,
      isDelivered: false,
      createdAt: new Date().toISOString()
    };

    data.orders.push(order);

    // Clear cart
    cart.items = [];
    cart.totalPrice = 0;

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

const getMyOrders = async (req, res, next) => {
  try {
    const orders = data.orders.filter(o => o.user === req.user._id);
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const order = data.orders.find(o => o._id === req.params.id);
    if (order) {
      if (order.user === req.user._id || req.user.role === 'admin') {
        // populate user minimally
        const u = data.users.find(usr => usr._id === order.user);
        const populatedOrder = { ...order, user: { _id: u._id, name: u.name, email: u.email } };
        res.json(populatedOrder);
      } else {
        res.status(401); throw new Error('Not authorized to view this order');
      }
    } else {
      res.status(404); throw new Error('Order not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { addOrderItems, getMyOrders, getOrderById };
