const express = require('express');
const contactController = require('../controllers/contactController');

const router = express.Router();

router.post('/', contactController.submitInquiry);
router.get('/', contactController.getInquiries);

module.exports = router;
