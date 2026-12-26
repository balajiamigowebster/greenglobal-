const express = require('express');
const productRoutes = require('./productRoutes');
const serviceRoutes = require('./serviceRoutes');
const projectRoutes = require('./projectRoutes');
const orderRoutes = require('./orderRoutes');
const contactRoutes = require('./contactRoutes');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    success: true,
    service: 'Green Global Landscape API',
    timestamp: new Date().toISOString(),
  });
});

router.use('/products', productRoutes);
router.use('/services', serviceRoutes);
router.use('/projects', projectRoutes);
router.use('/orders', orderRoutes);
router.use('/contact', contactRoutes);

module.exports = router;
