const preventivi_controller = require('../controller/preventivi.controller');
const express = require('express');
const router = express.Router();
const token = require('../middlewares/authMiddleware');

router.post('/createPreventivo',token.verifyToken, preventivi_controller.createPreventivo);
router.delete('/deletePreventivo/:id',token.verifyToken, preventivi_controller.deletePreventivo);
router.get('/getPreventivi',token.verifyToken, preventivi_controller.getPreventivi);
router.get('/getPreventivoByNome/:nome_preventivo',token.verifyToken, preventivi_controller.searchPreventivoByNome);
router.get('/getPreventivoById/:id',token.verifyToken, preventivi_controller.getPreventivoById);
router.get('/getPreventivoSummary/:id',token.verifyToken, preventivi_controller.getPreventivoSummary);
router.put('/updateRicarico/:id',token.verifyToken, preventivi_controller.updateRicarico);

module.exports = router;