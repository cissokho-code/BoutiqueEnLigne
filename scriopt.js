
//  Recuperation de  tous les boutons WhatsApp
let boutons = document.querySelectorAll(".btn-whatsapp");

// Parcourir tous les boutons
boutons.forEach(function (bouton) {

    // Detecter le clic du client
    bouton.addEventListener("click", function () {

        // Recuperer les informations du vetement
        let nom = bouton.dataset.nom;
        let prix = Number(bouton.dataset.prix);

        // mon numero WhatsApp
        let numero = "221782201216"; // 776417823

        // Construiricton du message 
        let message = `Bonjour, je souhaite commander ce vêtement.
            Produit : ${nom}
            Prix : ${prix.toLocaleString("fr-FR")} FCFA
            Est-il disponible ?
            Merci !`;

        //  Encodage du message pour WhatsApp
        let messageEncode = encodeURIComponent(message);

        //  Construction du  lien WhatsApp
        let lien = `https://wa.me/${numero}?text=${messageEncode}`;

        // permet d'ouvrir WhatsApp
        window.open(lien, "_blank");

    });

});

const champNom = document.getElementById("nom");
const champPrenom = document.getElementById("prenom");
const champEmail = document.getElementById("email");
const champMessage = document.getElementById("message");
const erreur = document.getElementById("erreur");
const btnsubmit = document.getElementById("btnsubmit");

btnsubmit.addEventListener("click", () => {

    const nom = champNom.value.trim();
    const prenom = champPrenom.value.trim();
    const email = champEmail.value.trim();
    const message = champMessage.value.trim();

    // 1. Vérifier les champs vides
    if (nom === "" || prenom === "" || email === "" || message === "") {
        erreur.textContent = "Tous les champs sont obligatoires.";
        return;
    }

    // 2. Vérifier le nom et le prénom
    const regexNom = /^[a-zA-ZÀ-ÿ '-]+$/;

    if (!regexNom.test(nom) || !regexNom.test(prenom)) {
        erreur.textContent = "Nom ou prénom invalide.";
        return;
    }

    // 3. Vérifier l'adresse email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(email)) {
        erreur.textContent = "Adresse email invalide.";
        return;
    }

    // 4. Vérifier la longueur du message
    if (message.length < 10) {
        erreur.textContent = "Le message doit contenir au moins 10 caractères.";
        return;
    }

    // 5. Tout est correct
    erreur.textContent = "";
    alert("Votre formulaire a été envoyé avec succès !");
    champNom.value = "";
    champPrenom.value = "";
    champEmail.value = "";
    champMessage.value = "";

});


