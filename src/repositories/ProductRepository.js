const Product = require('../models/Product');

class ProductRepository {
  create(data) {
    return Product.create(data);
  }

  findAll() {
    return Product.find();
  }

  findById(id) {
    return Product.findById(id);
  }

  update(id, data) {
    return Product.findByIdAndUpdate(id, data, { new: true });
  }

  delete(id) {
    return Product.findByIdAndDelete(id);
  }
}

module.exports = new ProductRepository();