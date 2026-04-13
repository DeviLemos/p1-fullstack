const express = require('express');
const router = express.Router();
const userController = require('../controllers/UserController');

router.post('/users', (req, res) => userController.create(req, res));
router.get('/users', (req, res) => userController.findAll(req, res));
router.get('/users/:id', (req, res) => userController.findById(req, res));
router.put('/users/:id', (req, res) => userController.update(req, res));
router.delete('/users/:id', (req, res) => userController.delete(req, res));

module.exports = router;