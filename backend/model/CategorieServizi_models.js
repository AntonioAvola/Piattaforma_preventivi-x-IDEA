const {DataTypes} = require('sequelize');
const {productDB} = require('../config/Db_Connection');

const CategorieServizi = productDB.define('categorie_servizi', {
    id_categoria_servizio: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome_categoria_servizio: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    },
    descrizione_categoria_servizio: {
        type: DataTypes.STRING(255),
        allowNull: true
    }
}, {
    tableName:'categorie_servizi',
    timestamps: false
});

module.exports = CategorieServizi;