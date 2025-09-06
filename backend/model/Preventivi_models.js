const {DataTypes} = require('sequelize');
const {productDB} = require('../config/Db_Connection');
const { all } = require('../routes/Categorie.routes');

const preventivi = productDB.define('Quote', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      nome_preventivo: { 
        type: DataTypes.STRING,
        allowNull: false,
      },
      date_creation: {
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW,
      },
      status:{
        type: DataTypes.ENUM('valutazione', 'approvato', 'rifiutato'),
        defaultValue: 'valutazione',
        allowNull: false,
      },
      total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      ricaricoHH: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0,
        allowNull: false, 
      },
      ricaricoHW: {
          type: DataTypes.DECIMAL(5, 2),
          defaultValue: 0,
          allowNull: false,
      }
    }, {
      tableName:'preventivi',
      timestamps: false
    });
    
    module.exports = preventivi;
