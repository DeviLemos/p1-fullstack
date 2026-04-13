const express = require('express');
const sequelize = require('./config/mysql');
const connectMongo = require('./config/mongo');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
app.use(express.json());

app.use(userRoutes);
app.use(productRoutes);

(async () => {
  try {
    await sequelize.sync();
    console.log('MySQL conectado');

    await connectMongo();

    app.listen(3000, () => {
      console.log('Servidor rodando 🚀');
    });

  } catch (err) {
    console.error(err);
  }
})();