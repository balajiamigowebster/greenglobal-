const express = require('express');
const serviceController = require('../controllers/serviceController');

const router = express.Router();

router.get('/', serviceController.getAllServices);
router.get('/:slug', serviceController.getServiceBySlug);

module.exports = router;
