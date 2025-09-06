const categorie = require('../model/Categorie_models');

exports.createCategoria = async (req, res) => {
    const {nome_categoria, descrizione_categoria} = req.body;
    try {
        const newCategorie = await categorie.create({
            nome_categoria,
            descrizione_categoria
        });
        res.status(201).json(newCategorie);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

exports.deleteCategoria = async (req, res) => {
    const id_categoria = req.params.id;
    try {
        const categoria = await categorie.findOne({
            where: {
                id_categoria
            }
        });

        if(!categoria) {
            return res.status(404).json({message: "Categoria non trovata!"});
        }
        await categorie.destroy({
            where: {
                id_categoria
            }
        });
        res.status(200).json({message: "Categoria eliminata con successo!"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

exports.getTutteLeCategorie = async (req, res) => {
    try {
        const categorieList = await categorie.findAll();
        if(categorieList.length === 0){
            return res.status(404).json({message: "Non sono presenti categorie"});
        }
        res.status(200).json(categorieList);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

