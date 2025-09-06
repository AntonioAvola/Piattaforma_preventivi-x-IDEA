const prodotti = require('../model/Prodotti_models');

exports.creaProdotto = async (req, res) => {
    const { codice_prodotto, descrizione_prodotto, Produttore, fornitore1, fornitore2, fornitore3, prezzo, aggiunta1, aggiunta2, aggiunta3, aggiunta4, aggiunta5, id_categoria } = req.body;
    if (!codice_prodotto || !descrizione_prodotto || !prezzo || !id_categoria) {
        return res.status(400).json({ message: "I campi codice_prodotto, descrizione_prodotto, prezzo e id_categoria sono obbligatori." });
    }
    try {
        const newProdotto = await prodotti.create({
            codice_prodotto,
            descrizione_prodotto,
            Produttore,
            fornitore1,
            fornitore2,
            fornitore3,
            prezzo,
            aggiunta1,
            aggiunta2,
            aggiunta3,
            aggiunta4,
            aggiunta5,
            id_categoria
        });
        
        res.status(201).json({
            message: "Prodotto creato con successo!",
            prodotto: newProdotto
        });

    } catch (error) {
        console.error(error); 
        res.status(500).json({ message: error.message });
    }
}


exports.deleteProdotto = async (req, res) => {
    const id_prodotto = req.params.id;
    try {
        const prodotto = await prodotti.findOne({
            where: {
                id_prodotto
            }
        });
        if(!prodotto) {
            return res.status(404).json({ message: "Prodotto non trovato!" });
        }
        await prodotti.destroy({
            where: {
                id_prodotto
            }
        });
        res.status(200).json({ message: "Prodotto eliminato con successo!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getProdottoDaCategoria = async (req, res) => {
    const id_categoria = req.params.id;
    try {
        const prodottiList = await prodotti.findAll({
            where: {
                id_categoria
            }
        });
        if(prodottiList.length === 0){
            return res.status(404).json({ message: "Non sono presenti prodotti per la categoria selezionata" });
        }
        res.status(200).json(prodottiList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getTuttiIProdotti = async (req, res) => {
    try{
        const prodottiList = await prodotti.findAll();
        if(prodottiList.length === 0){
            return res.status(404).json({ message: "Non sono presenti prodotti" });
        }
        res.status(200).json(prodottiList);
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

exports.updateProdotto = async (req, res) => {
    const id_prodotto = req.params.id;
    const { codice_prodotto, descrizione_prodotto, Produttore, fornitore1, fornitore2, fornitore3, prezzo, aggiunta1, aggiunta2, aggiunta3, aggiunta4, aggiunta5, id_categoria } = req.body;
    try {
        const prodotto = await prodotti.findOne({
            where: {
                id_prodotto
            }
        });
        if(!prodotto) {
            return res.status(404).json({ message: "Prodotto non trovato!" });
        }
        await prodotti.update({
            codice_prodotto,
            descrizione_prodotto,
            Produttore,
            fornitore1,
            fornitore2,
            fornitore3,
            prezzo,
            aggiunta1,
            aggiunta2,
            aggiunta3,
            aggiunta4,
            aggiunta5,
            id_categoria
        }, {
            where: {
                id_prodotto
            }
        });
        res.status(200).json({ message: "Prodotto aggiornato con successo!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
