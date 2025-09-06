const {DataTypes} = require('sequelize');
const {productDB} = require('../config/Db_Connection');


const preventivi = require('./Preventivi_models');
const prodotti = require('./Prodotti_models');
const servizi = require('./Servizi_models');

const Preventivi_Items = productDB.define('Preventivi_Items', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      id_preventivo: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      id_prodotto: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      id_servizio: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      quantita: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      prezzo: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
      },
      HH_Uomo: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Consuntivo_ore: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Consuntivo_Mat: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Tot_quantita: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true
      },
      Scostamento_ore:{
      type: DataTypes.INTEGER,
      allowNull: true
      },
      Scostamento_Mat:{
        type: DataTypes.INTEGER,
        allowNull: true,
      }
    }, {
        tableName:'specifica_preventivi',
        timestamps: false
    });
    
preventivi.hasMany(Preventivi_Items, {foreignKey: 'id_preventivo', as: 'Items'});
Preventivi_Items.belongsTo(preventivi, {foreignKey: 'id_preventivo', as: 'Preventivi'});

prodotti.hasMany(Preventivi_Items, {foreignKey: 'id_prodotto', as: 'Items'});
Preventivi_Items.belongsTo(prodotti, {foreignKey: 'id_prodotto', as: 'Prodotti'});

servizi.hasMany(Preventivi_Items, {foreignKey: 'id_servizio', as: 'Items'});
Preventivi_Items.belongsTo(servizi, {foreignKey: 'id_servizio', as: 'Servizi'});

    
    module.exports = Preventivi_Items;
