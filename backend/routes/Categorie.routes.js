const express = require('express');
const router = express.Router();
const categorieController = require('../controller/Categorie.controller');
const token = require('../middlewares/authMiddleware');

router.post('/createCategory',token.verifyToken, categorieController.createCategoria);
router.delete('/deleteCategory/:id', token.verifyToken, categorieController.deleteCategoria);
router.get('/allCategories', token.verifyToken, categorieController.getTutteLeCategorie);


module.exports = router;