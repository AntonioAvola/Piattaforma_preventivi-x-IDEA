const {DataTypes} = require('sequelize');
const {productDB} = require('../config/Db_Connection');
const e = require('express');

const Categorie = require('./Categorie_models');

const Prodotti = productDB.define('prodotti', {
    id_prodotto: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    codice_prodotto: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    descrizione_prodotto: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    Produttore: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    fornitore1: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    fornitore2: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    fornitore3: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    prezzo: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    aggiunta1: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    aggiunta2: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    aggiunta3: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    aggiunta4: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    aggiunta5: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    id_categoria: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'categorie',
            key: 'id_categoria'
        }
    }
}, {
    tableName:'prodotti',
    timestamps: false
});

Categorie.hasMany(Prodotti, { foreignKey: 'id_categoria' });
Prodotti.belongsTo(Categorie, { foreignKey: 'id_categoria' });

module.exports = Prodotti;