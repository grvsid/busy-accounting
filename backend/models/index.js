const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const db = require('../db');

const db = {};

fs.readdirSync(__dirname)
  .filter(file => file.endsWith('.js') && file !== 'index.js')
  .forEach((file) => {
    const modelName = file.replace('.js', '');
    const model = require(`./${file}`)(sequelize, Sequelize.DataTypes);
    db[modelName] = model;
  });

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

module.exports = db;