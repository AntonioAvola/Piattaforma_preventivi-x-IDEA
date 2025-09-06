const Preventivi_Items = require('../model/Preventivi_Items_models');
const specificaPreventivi = require('../model/Preventivi_Items_models');
const preventivi = require('../model/Preventivi_models');
const prodotti = require('../model/Prodotti_models');
const ProdottiModel = require('../model/Prodotti_models');
const Servizi = require('../model/Servizi_models');

exports.addProdottoToPreventivo = async (req, res) => {
    const { preventivo_id, prodotto_id, quantita, HH_Uomo, Consuntivo_ore, Consuntivo_Mat } = req.body;

    console.log(req.body);

    if (!preventivo_id || !prodotto_id || !quantita) {
        return res.status(400).json({ message: "Tutti i campi sono obbligatori." });
    }

    try {
        const preventivo = await preventivi.findOne({ where: { id: preventivo_id } });
        if (!preventivo) {
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

        const prodotto = await prodotti.findOne({ where: { id_prodotto: prodotto_id } });
        if (!prodotto) {
            return res.status(404).json({ message: "Prodotto non trovato!" });
        }

        const prezzoUnitario = parseFloat(prodotto.prezzo);
        const totaleQuantita = quantita * prezzoUnitario;
    

        const scostamentoMat = Consuntivo_Mat - totaleQuantita;

        const newSpecific = await specificaPreventivi.create({
            id_preventivo: preventivo_id,
            id_prodotto: prodotto_id,
            quantita: quantita,
            prezzo: prezzoUnitario,
            Tot_quantita: totaleQuantita,
            Scostamento_Mat: scostamentoMat,
            Consuntivo_Mat: Consuntivo_Mat
        });

        
        const specifiche = await specificaPreventivi.findAll({ where: { id_preventivo: preventivo_id } });

        const newTotal = specifiche.reduce((acc, specifica) => acc + (specifica.quantita * specifica.prezzo), 0);


        await preventivo.update({ total: newTotal });

        res.status(201).json({
            message: "Prodotto aggiunto al preventivo con successo!",
            specifica: newSpecific,
            totale: newTotal,
            scostamentoMat
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};


exports.addServizioToPreventivo = async (req, res) => {
    const { preventivo_id, servizio_id, HH_Uomo, Consuntivo_ore} = req.body;
    if (!preventivo_id) {
        return res.status(400).json({ message: "Non c'è un id di riferimento al preventivo" });
    }
    console.log("Dati ricevuti nel backend:", req.body);

    try{
        const preventivo = await preventivi.findOne({ where: { id: preventivo_id } });
        if (!preventivo) {
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

        const servizio = await Servizi.findOne({ where: { id_servizio: servizio_id } });
        if (!servizio) {
            return res.status(404).json({ message: "Servizio non trovato!" });
        }

        const specifica = await specificaPreventivi.findOne({
            where: { id_preventivo: preventivo_id, id_servizio: servizio_id }
        });

        const prezzoUnitario = parseFloat(servizio.costoUnitario);
        const totaleQuantita = prezzoUnitario * HH_Uomo; 
        const newTotal = parseFloat(preventivo.total) + totaleQuantita; 
        const scostamentoOre = Consuntivo_ore * servizio.costoUnitario - totaleQuantita;


        const newSpecific = await specificaPreventivi.create({
            id_preventivo: preventivo_id,
            id_servizio: servizio_id,
            quantita: 1,
            prezzo: prezzoUnitario,
            Tot_quantita: totaleQuantita,
            HH_Uomo: HH_Uomo,
            Scostamento_ore: scostamentoOre,
            Consuntivo_ore: Consuntivo_ore,
            
        });

        await preventivo.update({ total: newTotal });

        res.status(201).json({
            message: "Servizio aggiunto al preventivo con successo!",
            specifica: newSpecific,
            totale: newTotal, 
            HH_Uomo,
            scostamentoOre,
            Consuntivo_ore,
        });
    }catch(error){
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}

exports.getAllProductsAndServicesFromPreventivo = async (req, res) => {
    const preventivo_id = req.params.id;

    try {
        const preventivo = await preventivi.findOne({
            where: { id: preventivo_id },
            attributes: ['id', 'nome_preventivo', 'status', 'total'], 
            include: {
                model: Preventivi_Items,
                as: 'Items', 
                attributes: [
                    'id_prodotto', 
                    'id_servizio', 
                    'quantita', 
                    'prezzo', 
                    'HH_Uomo', 
                    'Consuntivo_ore', 
                    'Consuntivo_Mat', 
                    'Tot_quantita', 
                    'Scostamento_ore', 
                    'Scostamento_Mat'
                ], 
                include: [
                    {
                        model: prodotti,
                        as: 'Prodotti', 
                        attributes: ['codice_prodotto', 'descrizione_prodotto', 'prezzo']
                    },
                    {
                        model: Servizi,
                        as: 'Servizi', 
                        attributes: ['nome_servizio', 'costoUnitario']
                    }
                ]
            }
        });

        if (!preventivo) {
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

        
        const prodottiList = preventivo.Items.filter(item => item.id_prodotto).map(item => ({
            id_prodotto: item.id_prodotto,
            codice_prodotto: item.Prodotti?.codice_prodotto,
            descrizione_prodotto: item.Prodotti?.descrizione_prodotto,
            prezzo_unitario: item.Prodotti?.prezzo,
            prezzo: item.prezzo,
            quantita: item.quantita,
            HH_Uomo: item.HH_Uomo,
            Consuntivo_ore: item.Consuntivo_ore,
            Consuntivo_Mat: item.Consuntivo_Mat,
            Tot_quantita: item.Tot_quantita,
            Scostamento_ore: item.Scostamento_ore,
            Scostamento_Mat: item.Scostamento_Mat
        }));

        const serviziList = preventivo.Items.filter(item => item.id_servizio).map(item => ({
            id_servizio: item.id_servizio,
            nome_servizio: item.Servizi?.nome_servizio,
            costoUnitario: item.Servizi?.costoUnitario,
            prezzo: item.prezzo,
            quantita: item.quantita,
            HH_Uomo: item.HH_Uomo,
            Consuntivo_ore: item.Consuntivo_ore,
            Consuntivo_Mat: item.Consuntivo_Mat,
            Tot_quantita: item.Tot_quantita,
            Scostamento_ore: item.Scostamento_ore,
            Scostamento_Mat: item.Scostamento_Mat
        }));

        const response = {
            id: preventivo.id,
            nome_preventivo: preventivo.nome_preventivo,
            status: preventivo.status,
            total: preventivo.total,
            prodotti: prodottiList.length > 0 ? prodottiList : null,
            servizi: serviziList.length > 0 ? serviziList : null
        };

        res.status(200).json(response);
    } catch (error) {
        console.error("Errore nell'API:", error.message);
        res.status(500).json({ message: error.message });
    }
};






exports.getAllProductsFromPreventivo = async (req, res) => {
    const preventivo_id = req.params.id;

    try {
        const preventivo = await preventivi.findOne({
            where: { id: preventivo_id },
            attributes: ['id', 'nome_preventivo', 'status', 'total'],
            include: {
                model: specificaPreventivi,
                as: 'Items', 
                attributes: ['id_prodotto', 'quantita', 'prezzo'],
                include: {
                    model: prodotti,
                    as: 'Prodotti', 
                    attributes: ['codice_prodotto', 'descrizione_prodotto', 'prezzo']
                }
            }
        });

        if (!preventivo) {
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

        const prodottiList = preventivo.Items
            .filter(item => item.Prodotti) 
            .map(item => ({
                id_prodotto: item.id_prodotto,
                codice_prodotto: item.Prodotti.codice_prodotto,
                descrizione_prodotto: item.Prodotti.descrizione_prodotto,
                prezzo: item.prezzo,
                quantita: item.quantita
            }));

        const response = {
            id: preventivo.id,
            nome_preventivo: preventivo.nome_preventivo,
            status: preventivo.status,
            total: preventivo.total,
            prodotti: prodottiList.length > 0 ? prodottiList : null
        };

        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



exports.updateQuantitaProdotto = async (req, res) => {
    const { preventivo_id, prodotto_id, quantita } = req.body;

    if (!preventivo_id || !prodotto_id || !quantita) {
        return res.status(400).json({ message: "Tutti i campi sono obbligatori." });
    }

    try {
        const specificaProdotto = await specificaPreventivi.findOne({
            where: {
                id_preventivo: preventivo_id,
                id_prodotto: prodotto_id
            }
        });

        if (!specificaProdotto) {
            return res.status(404).json({ message: "Prodotto non trovato nel preventivo!" });
        }

        
        await specificaProdotto.update({ quantita });

        
        const specifiche = await specificaPreventivi.findAll({
            where: { id_preventivo: preventivo_id }
        });

        const newTotal = specifiche.reduce(
            (acc, specifica) => acc + (specifica.quantita * specifica.prezzo),
            0
        );

        
        const preventivo = await preventivi.findByPk(preventivo_id);
        if (!preventivo) {
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

        await preventivo.update({ total: newTotal });

        res.status(200).json({
            message: "Quantità prodotto aggiornata con successo!",
            totale: newTotal
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};



exports.updatePreventivoStatus = async (req, res) => {
    const { preventivo_id, status} = req.body;

    if(!preventivo_id || !status){
        return res.status(400).json({ message: "Tutti i campi sono obbligatori." });
    }

    try{
        const preventivo = await preventivi.findByPk(preventivo_id);
        if(!preventivo){
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

        await preventivo.update({ status: status });
        return res.status(200).json({ message: "Stato del preventivo aggiornato con successo!" });
    }
    catch(error){
        return res.status(500).json({ message: error.message });
    }
}

exports.deleteProdottoDaPreventivo = async (req, res) => {
    const {preventivo_id, prodotto_id} = req.body;

    if(!preventivo_id || !prodotto_id){
        return res.status(400).json({ message: "Tutti i campi sono obbligatori." });
    }

    try{
        const specificaProdotto = await specificaPreventivi.findOne({
            where: {
                id_preventivo: preventivo_id,
                id_prodotto: prodotto_id
            }
        });

        if(!specificaProdotto){
            return res.status(404).json({ message: "Prodotto non trovato nel preventivo!" });
        }

        const preventivo = await preventivi.findByPk(preventivo_id);
        if(!preventivo){
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

        const newTotal = preventivo.total - (specificaProdotto.quantita * specificaProdotto.prezzo);

        await specificaProdotto.destroy();
        await preventivo.update({ total: newTotal });

        return res.status(200).json({ message: "Prodotto eliminato dal preventivo con successo!" });
    }
    catch(error){
        return res.status(500).json({ message: error.message });
    }
}


exports.deleteServizioDaPreventivo = async (req, res) => {
    const { preventivo_id, servizio_id } = req.body;

    if (!preventivo_id || !servizio_id) {
        return res.status(400).json({ message: "Tutti i campi sono obbligatori." });
    }

    try {
        
        const specificaServizio = await specificaPreventivi.findOne({
            where: {
                id_preventivo: preventivo_id,
                id_servizio: servizio_id
            }
        });

        if (!specificaServizio) {
            return res.status(404).json({ message: "Servizio non trovato nel preventivo!" });
        }

        
        const costoTotaleServizio = specificaServizio.prezzo * specificaServizio.HH_Uomo;

        
        await specificaServizio.destroy();

        
        const preventivo = await preventivi.findByPk(preventivo_id);
        if (!preventivo) {
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

       
        const newTotal = preventivo.total - costoTotaleServizio;
        await preventivo.update({ total: newTotal });

        return res.status(200).json({
            message: "Servizio eliminato dal preventivo con successo!",
            totale: newTotal,
            costoServizioRimosso: costoTotaleServizio
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: error.message });
    }
};



exports.aggiornaPreventivo = async (req, res) => {
    const { preventivo_id, servizi, prodotti } = req.body;

    try {
        const preventivo = await preventivi.findOne({ where: { id: preventivo_id } });
        if (!preventivo) {
            return res.status(404).json({ message: "Preventivo non trovato!" });
        }

        let totaleServizi = 0;
        let totaleProdotti = 0;

        
        for (const servizio of servizi) {
            const s = await Servizi.findOne({ where: { id_servizio: servizio.servizio_id } });
            if (!s) continue;
            const costoUnitario = s.costoUnitario;
            const totaleServizio = costoUnitario * servizio.HH_Uomo;
            totaleServizi += totaleServizio;
        }

        
        for (const prodotto of prodotti) {
            const p = await ProdottiModel.findOne({ where: { id_prodotto: prodotto.prodotto_id } });
            if (!p) continue;
            const prezzoUnitario = p.prezzo;
            const totaleProdotto = prezzoUnitario * prodotto.quantita;
            totaleProdotti += totaleProdotto;
        }

        
        const totaleCompleto = totaleServizi + totaleProdotti;

        await preventivo.update({ total: totaleCompleto });

        res.status(200).json({
            message: "Preventivo aggiornato con successo!",
            totale: totaleCompleto,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

  
exports.updateConsuntivoMateriale = async (req, res) => {
    const { preventivo_id, prodotto_id, consuntivo_mat } = req.body;

    if (!preventivo_id || !prodotto_id || consuntivo_mat === undefined) {
        return res.status(400).json({ message: "Tutti i campi sono obbligatori." });
    }


    try {
        const specificaProdotto = await specificaPreventivi.findOne({
            where: {
                id_preventivo: preventivo_id,
                id_prodotto: prodotto_id
            }
        });

        if (!specificaProdotto) {
            return res.status(404).json({ message: "Prodotto non trovato nel preventivo!" });
        }

        const totale_quantità = specificaProdotto.Tot_quantita;

        const scostamento_mat = consuntivo_mat - totale_quantità;

        await specificaProdotto.update({ Consuntivo_Mat: consuntivo_mat, Scostamento_Mat : scostamento_mat });

        return res.status(200).json({ message: "Consuntivo materiale aggiornato! Il ricalcolo dello scostamento materiale è stato effettuato!" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};


exports.updateConsuntivoOre = async (req, res) => {
    const { preventivo_id, servizio_id, consuntivo_ore } = req.body;

    if (!preventivo_id || !servizio_id || consuntivo_ore === undefined) {
        return res.status(400).json({ message: "Tutti i campi sono obbligatori." });
    }

    try {
        const specificaServizio = await specificaPreventivi.findOne({
            where: {
                id_preventivo: preventivo_id,
                id_servizio: servizio_id
            }
        });

        if (!specificaServizio) {
            return res.status(404).json({ message: "Servizio non trovato nel preventivo!" });
        }

        const costo_unitario = specificaServizio.prezzo;
        const totale_quantità = specificaServizio.HH_Uomo * costo_unitario;
        const scostamento_ore = consuntivo_ore * costo_unitario - totale_quantità;

        await specificaServizio.update({ Consuntivo_ore: consuntivo_ore, Scostamento_ore: scostamento_ore });

        return res.status(200).json({ message: "Consuntivo ore aggiornato! Il ricalcolo dello scostamento ore è stato effettuato!" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

