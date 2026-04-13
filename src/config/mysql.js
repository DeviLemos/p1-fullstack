const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('app_db', 'root', 'root', {
  host: 'localhost',
  port: 3307,
  dialect: 'mysql'
});

module.exports = sequelize;