const data = require('../data');

const getProducts = async (req, res, next) => {
  try {
    res.json(data.products);
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = data.products.find(p => p._id === req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404); throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const product = {
      _id: Math.random().toString(36).substr(2, 9),
      name: req.body.name || 'Sample name',
      price: req.body.price || 0,
      description: req.body.description || 'Sample description',
      category: req.body.category || 'Sample category',
      stock: req.body.stock || 0,
      imageUrl: req.body.imageUrl || 'https://via.placeholder.com/150'
    };
    data.products.push(product);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { name, price, description, category, stock, imageUrl } = req.body;
    const index = data.products.findIndex(p => p._id === req.params.id);

    if (index !== -1) {
      data.products[index] = {
        ...data.products[index],
        name: name || data.products[index].name,
        price: price || data.products[index].price,
        description: description || data.products[index].description,
        category: category || data.products[index].category,
        stock: stock || data.products[index].stock,
        imageUrl: imageUrl || data.products[index].imageUrl
      };
      res.json(data.products[index]);
    } else {
      res.status(404); throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const index = data.products.findIndex(p => p._id === req.params.id);
    if (index !== -1) {
      data.products.splice(index, 1);
      res.json({ message: 'Product removed' });
    } else {
      res.status(404); throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
