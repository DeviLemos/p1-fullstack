const mongoose = require('mongoose');

const connectMongo = async () => {
  await mongoose.connect('mongodb://localhost:27017/app_mongo');
  console.log('MongoDB conectado');
};

module.exports = connectMongo;