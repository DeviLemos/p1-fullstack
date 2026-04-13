const userService = require('../services/UserService');

class UserController {
  async create(req, res) {
    const user = await userService.create(req.body);
    res.json(user);
  }

  async findAll(req, res) {
    const users = await userService.findAll();
    res.json(users);
  }

  async findById(req, res) {
    const user = await userService.findById(req.params.id);
    res.json(user);
  }

  async update(req, res) {
    await userService.update(req.params.id, req.body);
    res.send('Atualizado');
  }

  async delete(req, res) {
    await userService.delete(req.params.id);
    res.send('Deletado');
  }
}

module.exports = new UserController();