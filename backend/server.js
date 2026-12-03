const express = require("express");


const mysql = require("mysql2");


const cors = require("cors");

 

const app = express();

 

app.use(cors());


app.use(express.json());

 

// Connexion à MySQL


const db = mysql.createConnection({


    host: "localhost",


    user: "root",


    password: "root",


    database: "ex1js"


});

 

db.connect((err) => {


    if (err) {


        console.log("Erreur de connexion :", err);


    } else {


        console.log("Connecté à MySQL !");


    }


});

 

// API pour enregistrer un utilisateur


app.post("/utilisateurs", (req, res) => {


    const { nom, email, age } = req.body;

 

    const sql = "INSERT INTO utilisateurs (nom, email, age) VALUES (?, ?, ?)";

 

    db.query(sql, [nom, email, age], (err, result) => {


        if (err) {


            console.log(err);


            return res.status(500).json({


                message: "Erreur lors de l'enregistrement"


            });


        }

 

        res.json({


            message: "Utilisateur enregistré avec succès !"


        });


    });


});

 

// Démarrage du serveur


app.listen(3000, () => {


    console.log("Serveur lancé sur le port 3000");


});