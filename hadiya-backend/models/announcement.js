module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Announcement', {
    id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    message: { type: DataTypes.TEXT },
    pinned: { type: DataTypes.BOOLEAN, defaultValue: false },
  });
};
