const prodottiController = require('../controller/Prodotti.controller');
const express = require('express');
const router = express.Router();
const token = require('../middlewares/authMiddleware');

router.post('/createProduct',token.verifyToken, prodottiController.creaProdotto);
router.delete('/deleteProduct/:id',token.verifyToken, prodottiController.deleteProdotto);
router.get('/productsByCategory/:id',token.verifyToken, prodottiController.getProdottoDaCategoria);
router.get('/allProducts',token.verifyToken, prodottiController.getTuttiIProdotti);
router.put('/updateProduct/:id',token.verifyToken, prodottiController.updateProdotto);


module.exports = router;

