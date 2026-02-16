const { Sequelize } = require('sequelize');

const uri = process.env.DB_URI || null;
const sequelize = uri
  ? new Sequelize(uri, { dialect: 'mysql', logging: false })
  : new Sequelize(process.env.DB_NAME || 'hadiya_transport', process.env.DB_USER || 'root', process.env.DB_PASSWORD || 'abi1994abi', {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
      dialect: 'mysql',
      logging: false,
    });

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('MySQL connected and synced');
  } catch (error) {
    console.error('MySQL connection error:', error.message || error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
