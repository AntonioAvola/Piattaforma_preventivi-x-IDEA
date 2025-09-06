const express = require('express');
const router = express.Router();
const categorieServiziController = require('../controller/CategorieServizi.controller');
const token = require('../middlewares/authMiddleware');

router.post('/createCategoriaServizio',token.verifyToken, categorieServiziController.createCategoriaServizio);
router.delete('/deleteCategoriaServizio/:id', token.verifyToken, categorieServiziController.deleteCategoriaServizio);
router.get('/getAllCategorieServizi', categorieServiziController.getAllCategorieServizi);

module.exports = router;