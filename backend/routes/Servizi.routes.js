const express = require('express');
const router = express.Router();
const serviziController = require('../controller/Servizi.controller');
const token = require('../middlewares/authMiddleware');

router.post('/createServizio',token.verifyToken, serviziController.createServizio);
router.delete('/deleteServizio/:id', token.verifyToken, serviziController.deleteServizio);
router.get('/getServizioDaCategoria/:id', serviziController.getServizioDaCategoria);
router.put('/updateServizio/:id', token.verifyToken, serviziController.updateServizio);

module.exports = router;