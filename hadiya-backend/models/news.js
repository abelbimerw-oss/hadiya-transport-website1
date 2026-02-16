module.exports = (sequelize, DataTypes) => {
  return sequelize.define('News', {
    id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    content: { type: DataTypes.TEXT },
    image: { type: DataTypes.STRING },
  });
};
