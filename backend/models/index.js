const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const sequelize = require('../db');

const db = {};

const models = fs.readdirSync(__dirname)
  .filter(file => file.endsWith('.js') && file !== 'index.js');

models.forEach((model) => {
  const modelName = model.replace('.js', '');
  const model = require(`./${model}`)(sequelize, Sequelize.DataTypes);
  db[modelName] = model;
});

// Associate models
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

module.exports = db;