const express = require('express');
const router = express.Router();
const { 
    getProductsByCategory, 
    getFabrics, 
    getProductDetails 
} = require('../controllers/catalogController');

// @route   GET api/catalog/products/:category
// @desc    Get items like 'Blouse', 'Kurti' based on category 'Womenswear'
// @access  Public (Screen 3)
router.get('/products/:category', getProductsByCategory);

// @route   GET api/catalog/product/:id
// @desc    Get specific details of a single product to start customizing
// @access  Public (Screen 4)
router.get('/product/:id', getProductDetails);

// @route   GET api/catalog/fabrics
// @desc    Get available fabrics (Filters by ?city=Indore query param)
// @access  Public (Screen 10)
router.get('/fabrics', getFabrics);

module.exports = router;