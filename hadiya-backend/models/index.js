const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = require('./user')(sequelize, DataTypes);
const News = require('./news')(sequelize, DataTypes);
const Service = require('./service')(sequelize, DataTypes);
const Announcement = require('./announcement')(sequelize, DataTypes);

module.exports = { sequelize, User, News, Service, Announcement };
