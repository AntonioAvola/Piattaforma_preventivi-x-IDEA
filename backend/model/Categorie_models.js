const {DataTypes} = require('sequelize');
const {productDB} = require('../config/Db_Connection');

const Categorie = productDB.define('categorie', {
    id_categoria: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome_categoria: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    },
    descrizione_categoria: {
        type: DataTypes.STRING(255),
        allowNull: true
    }
}, {
    tableName:'categorie',
    timestamps: false
});

module.exports = Categorie;