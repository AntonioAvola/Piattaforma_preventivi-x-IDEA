const Servizi = require('../model/Servizi_models.js');

exports.createServizio = async (req, res) => {
    const {nome_servizio, descrizione_servizio, costoUnitario, idCategoriaServizio} = req.body;

    if(!nome_servizio && !idCategoriaServizio && !costoUnitario){ 
        return res.status(400).json({message: "Il nome del servizio, la categoria del servizio e il prezzo del servizio sono obbligatori"});
    }
    try {
        const newServizi = await Servizi.create({
            nome_servizio,
            descrizione_servizio,
            costoUnitario,
            idCategoriaServizio
        });
        res.status(201).json(newServizi);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}


exports.deleteServizio = async (req, res) => {
    const id_servizio = req.params.id;
    try {
        const servizio = await Servizi.findOne({
            where: {
                id_servizio
            }
        });

        if(!servizio) {
            return res.status(404).json({message: "Servizio non trovato!"});
        }
        await Servizi.destroy({
            where: {
                id_servizio
            }
        });
        res.status(200).json({message: "Servizio eliminato con successo!"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}


exports.getServizioDaCategoria = async (req, res) => {
    const id_categoria = req.params.id;
    try {
        const serviziList = await Servizi.findAll({
            where: {
                idCategoriaServizio: id_categoria
            }
        });
        res.status(200).json(serviziList);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}


exports.updateServizio = async (req, res) => {
    const id_servizio = req.params.id;
    const {nome_servizio, descrizione_servizio, costoUnitario} = req.body;
    try {
        const servizio = await Servizi.findOne({
            where: {
                id_servizio
            }
        });

        if(!servizio) {
            return res.status(404).json({message: "Servizio non trovato!"});
        }
        
        servizio.nome_servizio = nome_servizio;
        servizio.descrizione_servizio = descrizione_servizio;
        servizio.costoUnitario = costoUnitario;

        await servizio.save();
        res.status(200).json(servizio);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}