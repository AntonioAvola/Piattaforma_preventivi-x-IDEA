const {DataTypes} = require('sequelize');
const {productDB} = require('../config/Db_Connection');

const CategorieServizi = require('./CategorieServizi_models');

const Servizi = productDB.define('servizi', {
    id_servizio: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome_servizio: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    },
    idCategoriaServizio: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references:{
            model: CategorieServizi,
            key: 'id_categoria_servizio'
        }
    },
    descrizione_servizio: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    costoUnitario: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    }
}, {
    tableName:'servizi',
    timestamps: false
});

CategorieServizi.hasMany(Servizi, {foreignKey: 'idCategoriaServizio'});
Servizi.belongsTo(CategorieServizi, {foreignKey: 'idCategoriaServizio'});

module.exports = Servizi;