const productRepository = require('../repositories/ProductRepository');

class ProductService {
  create(data) {
    return productRepository.create(data);
  }

  findAll() {
    return productRepository.findAll();
  }

  findById(id) {
    return productRepository.findById(id);
  }

  update(id, data) {
    return productRepository.update(id, data);
  }

  delete(id) {
    return productRepository.delete(id);
  }
}

module.exports = new ProductService();