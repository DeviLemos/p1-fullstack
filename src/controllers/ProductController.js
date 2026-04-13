const productService = require('../services/ProductService');

class ProductController {
  async create(req, res) {
    const product = await productService.create(req.body);
    res.json(product);
  }

  async findAll(req, res) {
    const products = await productService.findAll();
    res.json(products);
  }

  async findById(req, res) {
    const product = await productService.findById(req.params.id);
    res.json(product);
  }

  async update(req, res) {
    const updated = await productService.update(req.params.id, req.body);
    res.json(updated);
  }

  async delete(req, res) {
    await productService.delete(req.params.id);
    res.send('Deletado');
  }
}

module.exports = new ProductController();