import Cart from '../models/Cart.js';

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [{ productId, quantity: 1 }] });
    } else {
      const item = cart.items.find(i => i.productId.toString() === productId);
      if (item) {
        item.quantity += 1;
      } else {
        cart.items.push({ productId, quantity: 1 });
      }
    }

    await cart.save();
    const populatedCart = await Cart.findById(cart._id).populate('items.productId');
    res.json({
      message: 'Item Added to Cart',
      cart: populatedCart
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};

// Remove item from cart
export const removeItem = async (req, res) => {
  try {
    const { userId, productId } = req.body;
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart Not Found' });
    }
    cart.items = cart.items.filter(
      i => i.productId.toString() !== productId
    );
    await cart.save();
    const populatedCart = await Cart.findById(cart._id).populate('items.productId');
    res.json({
      message: 'Item removed from Cart',
      cart: populatedCart
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};

// Update Item quantity in cart
export const updateQuantity = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart Not Found' });
    }
    const item = cart.items.find(i => i.productId.toString() === productId);
    if (!item) {
      return res.status(404).json({ message: 'Item not found in the cart' });
    }
    item.quantity = quantity;
    await cart.save();
    const populatedCart = await Cart.findById(cart._id).populate('items.productId');
    res.json({
      message: 'Item quantity updated',
      cart: populatedCart
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};

// Get cart by user Id
export const getCart = async (req, res) => {
  try {
    const { userId } = req.params;
    let cart = await Cart.findOne({ userId }).populate('items.productId');
    if (!cart) {
      cart = { userId, items: [] };
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};