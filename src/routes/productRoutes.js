const express = require('express');
const router = express.Router();
const productController = require('../controllers/ProductController');

router.post('/products', (req, res) => productController.create(req, res));
router.get('/products', (req, res) => productController.findAll(req, res));
router.get('/products/:id', (req, res) => productController.findById(req, res));
router.put('/products/:id', (req, res) => productController.update(req, res));
router.delete('/products/:id', (req, res) => productController.delete(req, res));

module.exports = router;