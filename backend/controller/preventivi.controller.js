const preventivi = require('../model/Preventivi_models');
const Preventivi_Items = require('../model/Preventivi_Items_models');

exports.createPreventivo = async (req, res) => {
    const { nome_preventivo} = req.body;
    if (!nome_preventivo) {
        return res.status(400).json({ message: "Il campo nome_preventivo è obbligatorio." });
    }
    try {
        const newPreventivo = await preventivi.create({
            nome_preventivo,
            total: 0.0
        });

        res.status(201).json({
            message: "Preventivo creato con successo!",
            preventivo: {
                id: newPreventivo.id
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}

exports.deletePreventivo = async (req, res) => {
    const id = req.params.id;
    try {
        const preventivo = await preventivi.findOne({
            where: {
                id
            }
        });

        if (!preventivo) {
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

        await preventivi.destroy({
            where: {
                id
            }
        });
        res.status(200).json({ message: "Preventivo eliminato con successo!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


exports.getPreventivi = async (req, res) => {
    try {
        const preventiviList = await preventivi.findAll();
        res.status(200).json(preventiviList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.searchPreventivoByNome = async (req, res) => {
    const nome_preventivo = req.query.nome_preventivo;
    try {
        const preventiviList = await preventivi.findAll({
            where: {
                nome_preventivo: {
                    [Op.like]: `%${nome_preventivo}%`
                }
            }
        });
        res.status(200).json(preventiviList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getPreventivoById = async (req, res) => {
    const id = req.params.id;
    try {
        const preventivo = await preventivi.findOne({
            where: {
                id
            }
        });

        if (!preventivo) {
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

        res.status(200).json(preventivo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getPreventivoSummary = async (req, res) => {
    const {id} = req.params;

    try{
        const preventivo = await preventivi.findOne({
            where: {id},
            include: [
                {
                    model: Preventivi_Items,
                    as: 'Items',
                    attributes: ['quantita', 'prezzo', 'HH_Uomo', 'Consuntivo_ore', 'Consuntivo_Mat']
                }
            ]
        });
        if (!preventivo) {
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }
    
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: error.message });
        }
    }


    exports.updateRicarico = async (req, res) => {
        const {preventivo_id} = req.params;
        const {ricaricoHH, ricaricoHW} = req.body;
        try {
            const preventivo = await preventivi.findByPk(preventivo_id);

            if(!preventivo){
                return res.status(404).json({message: "Preventivo non trovato!"});
            }

            preventivo.ricaricoHH = parseFloat(ricaricoHH) || 0;
            preventivo.ricaricoHW = parseFloat(ricaricoHW) || 0;

            await preventivo.save();

            return res.json({message: "Ricarico aggiornato con successo!"});
        } catch (error) {
            console.error(error);
            res.status(500).json({message: error.message});
        }
    }


