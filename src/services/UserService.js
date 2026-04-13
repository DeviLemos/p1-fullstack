const userRepository = require('../repositories/UserRepository');

class UserService {
  create(data) {
    return userRepository.create(data);
  }

  findAll() {
    return userRepository.findAll();
  }

  findById(id) {
    return userRepository.findById(id);
  }

  update(id, data) {
    return userRepository.update(id, data);
  }

  delete(id) {
    return userRepository.delete(id);
  }
}

module.exports = new UserService();