const sequelize = require('sequelize');
require('dotenv').config();

const productDB = new sequelize(process.env.DB_PRODUCT_NAME, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
}, console.log('Connected to the products database'));

const userDB = new sequelize(process.env.DB_USER_NAME, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
}, console.log('Connected to the users database'));


module.exports = {productDB, userDB};