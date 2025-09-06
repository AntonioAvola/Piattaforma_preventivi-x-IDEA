const categorieServizi = require('../model/CategorieServizi_models.js');

exports.createCategoriaServizio = async (req, res) => {
    const {nome_categoria_servizio, descrizione_categoria_servizio} = req.body;

    if(!nome_categoria_servizio){
        return res.status(400).json({message: "Il nome della categoria servizio è obbligatorio"});
    }

    try {
        const newCategorieServizi = await categorieServizi.create({
            nome_categoria_servizio,
            descrizione_categoria_servizio
        });
        res.status(201).json(newCategorieServizi);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

exports.deleteCategoriaServizio = async (req, res) => {
    const id_categoria_servizio = req.params.id;
    try {
        const categoriaServizio = await categorieServizi.findOne({
            where: {
                id_categoria_servizio
            }
        });

        if(!categoriaServizio) {
            return res.status(404).json({message: "Categoria servizio non trovata!"});
        }
        await categorieServizi.destroy({
            where: {
                id_categoria_servizio
            }
        });
        res.status(200).json({message: "Categoria servizio eliminata con successo!"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}


exports.getAllCategorieServizi = async (req, res) => {
    try {
        const categorieServiziList = await categorieServizi.findAll();
        res.status(200).json(categorieServiziList);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}