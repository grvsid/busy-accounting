const db = require('./');

Company.hasMany(db.User, { foreignKey: 'companyId' });
User.belongsTo(Company, { foreignKey: 'companyId' });

Company.hasMany(db.Company, { foreignKey: 'companyId' });
db.Company.belongsTo(Company, { foreignKey: 'companyId' });

Company.hasMany(db.Ledger, { foreignKey: 'companyId' });
db.Ledger.belongsTo(Company, { foreignKey: 'companyId' });

Company.hasMany(db.Invoice, { foreignKey: 'companyId' });
db.Invoice.belongsTo(Company, { foreignKey: 'companyId' });

Company.hasMany(db.Expense, { foreignKey: 'companyId' });
db.Expense.belongsTo(Company, { foreignKey: 'companyId' });