const formulaire = document.getElementById("formulaire");

 

formulaire.addEventListener("submit", async function(event) {


    event.preventDefault();

 

    const nom = document.getElementById("nom").value;


    const email = document.getElementById("email").value;


    const age = document.getElementById("age").value;

 

    // Vérification avec des expressions régulières


    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    const regexAge = /^[0-9]{1,3}$/;

 

    if (!regexEmail.test(email)) {


        alert("Email invalide");


        return;


    }

 

    if (!regexAge.test(age) || Number(age) <= 0 || Number(age) > 120) {


        alert("Age invalide");


        return;


    }

 

    const utilisateur = {


        nom: nom,


        email: email,


        age: age


    };

 

    try {


        const reponse = await fetch("http://localhost:3000/utilisateurs", {


            method: "POST",


            headers: {


                "Content-Type": "application/json"


            },


            body: JSON.stringify(utilisateur)


        });

 

        const resultat = await reponse.json();


        alert(resultat.message);

 

    } catch (erreur) {


        console.error("Erreur :", erreur);


        alert("Impossible de contacter le serveur.");


    }


});