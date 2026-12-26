const crypto = require('crypto');
const products = require('../data/products');
const { readCollection, appendToCollection } = require('../data/store');

const ORDERS_FILE = 'orders.json';

exports.createOrder = (req, res) => {
  const { customer, items, notes } = req.body;

  if (!customer || !customer.fullName || !customer.phone || !customer.address) {
    return res.status(400).json({
      success: false,
      message: 'Customer full name, phone number, and delivery address are required.',
    });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Your cart is empty. Add at least one product before checking out.',
    });
  }

  let subtotal = 0;
  const verifiedItems = [];

  for (const item of items) {
    const product = products.find((p) => p.id === Number(item.productId));
    const quantity = Math.max(1, parseInt(item.quantity, 10) || 1);
    if (!product) {
      return res.status(400).json({
        success: false,
        message: `Product ID ${item.productId} is no longer available.`,
      });
    }
    const lineTotal = product.price * quantity;
    subtotal += lineTotal;
    verifiedItems.push({
      productId: product.id,
      name: product.name,
      variant: product.variant,
      unitPrice: product.price,
      quantity,
      lineTotal,
    });
  }

  const shipping = subtotal >= 5000 ? 0 : 250;
  const total = subtotal + shipping;

  const order = {
    orderId: `GGL-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'confirmed',
    customer: {
      fullName: customer.fullName.trim(),
      email: (customer.email || '').trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
      city: (customer.city || 'Chennai').trim(),
      pincode: (customer.pincode || '').trim(),
    },
    items: verifiedItems,
    notes: (notes || '').trim(),
    pricing: {
      currency: 'INR',
      subtotal,
      shipping,
      total,
    },
  };

  appendToCollection(ORDERS_FILE, order);

  res.status(201).json({
    success: true,
    message: 'Order placed successfully! Our team will contact you shortly to confirm delivery.',
    data: order,
  });
};

exports.getOrders = (req, res) => {
  const orders = readCollection(ORDERS_FILE);
  res.json({ success: true, count: orders.length, data: orders });
};
