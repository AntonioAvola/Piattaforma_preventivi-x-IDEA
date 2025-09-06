const express = require('express');
const cors = require('cors');
const {userDB, productDB} = require('./config/Db_Connection');
const categorie = require('./model/Categorie_models');
const prodotti = require('./model/Prodotti_models');
const user = require('./model/user_model');
const Preventivi = require('./model/Preventivi_models');
const Preventivi_Items = require('./model/Preventivi_Items_models');
const CategorieServizi = require('./model/CategorieServizi_models');
const servizi = require('./model/Servizi_models');
const CategorieRoutes = require('./routes/Categorie.routes');
const ProdottiRoutes = require('./routes/Prodotti.routes');
const userRoutes = require('./routes/auth.routes');
const preventiviRoutes = require('./routes/preventivi.routes');
const specificaPreventivi = require('./routes/specificaPreventivi.routes');
const CategorieServiziRoutes = require('./routes/CategorieServizi.routes');
const ServiziRoutes = require('./routes/Servizi.routes');

const app = express();
app.use(express.json());
app.use(cors());

const port = process.env.PORT;

app.use('/api', CategorieRoutes);
app.use('/api', ProdottiRoutes);
app.use('/api', userRoutes);
app.use('/api', preventiviRoutes);
app.use('/api', specificaPreventivi);
app.use('/api', CategorieServiziRoutes);
app.use('/api', ServiziRoutes);



const syncDatabases = async () => {
    try {
        await productDB.sync();
        await userDB.sync();
        console.log("Tutti i database sono stati sincronizzati");
        
        app.listen(port, () => {
            console.log("Server in esecuzione sulla porta 3000");
        });
    } catch (error) {
        console.error("Errore nella sincronizzazione dei database:", error);
    }
};

syncDatabases();