const bycrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../model/user_model');
const { use } = require('passport');
const e = require('express');

exports.register = async (req, res) => {
    console.log(req.body);
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: "I campi username, email e password sono obbligatori." });
    }

    try{
        const userExists = await User.findOne({
            where: {
                email
            }
        });
        if(userExists){
            return res.status(400).json({ message: "sei già registrato, esegui il login" });
        }

        const hashedPassword = await bycrypt.hash(password, 10);
        const user = await User.create({
            username,
            email,
            password: hashedPassword
        });

       const token = jwt.sign({ id: user.id, email: user.email, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1h" });

        return res.status(201).json({
            message: "Utente registrato con successo",
            token,
            username: user.username
        });
    }
    catch(error){
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}


exports.login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "I campi email e password sono obbligatori." });
    }
    try{
        const user = await User.findOne({
            where: {
                email
            }
        });
        if(!user){
            return res.status(404).json({ message: "l'utente non esiste" });
        }
        const isMatch = await bycrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({ message: "Password non valida" });
        }

        const token = jwt.sign({ id: user.id, email: user.email, username: user.username }, process.env.JWT_SECRET, { expiresIn: "5h" });
        res.status(200).json({ token, username: user.username, email: user.email });
    }
    catch(error){
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}


