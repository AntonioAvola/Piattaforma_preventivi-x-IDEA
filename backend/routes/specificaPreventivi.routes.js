const express = require('express');
const router = express.Router();
const token = require('../middlewares/authMiddleware');
const specificaPreventivi_controller = require('../controller/specificaPreventivi.controller');

router.post('/addProdottoToPreventivo', token.verifyToken, specificaPreventivi_controller.addProdottoToPreventivo);
router.get('/getAllProductsFromPreventivo/:id', token.verifyToken, specificaPreventivi_controller.getAllProductsFromPreventivo);
router.put('/updateProductQuantity', token.verifyToken, specificaPreventivi_controller.updateQuantitaProdotto);
router.put('/aggiornaStatus', token.verifyToken, specificaPreventivi_controller.updatePreventivoStatus);
router.delete('/deleteProdottoDaPreventivo', token.verifyToken, specificaPreventivi_controller.deleteProdottoDaPreventivo);
router.delete('/deleteServizioDaPreventivo', token.verifyToken, specificaPreventivi_controller.deleteServizioDaPreventivo);
router.post('/addServizioToPreventivo', token.verifyToken, specificaPreventivi_controller.addServizioToPreventivo);
router.get('/getAllProductsAndServicesFromPreventivo/:id', token.verifyToken, specificaPreventivi_controller.getAllProductsAndServicesFromPreventivo);
router.put('/aggiornaPreventivo', token.verifyToken, specificaPreventivi_controller.aggiornaPreventivo);
router.put('/updateConsuntivoMateriale', token.verifyToken, specificaPreventivi_controller.updateConsuntivoMateriale);
router.put('/updateConsuntivoOre', token.verifyToken, specificaPreventivi_controller.updateConsuntivoOre);

module.exports = router;