
//  Recuperation de  tous les boutons WhatsApp
let boutons = document.querySelectorAll(".btn-whatsapp");

// Parcourir tous les boutons
boutons.forEach(function (bouton) {

    // Detecter le clic du client
    bouton.addEventListener("click", function () {

        // Recuperer les informations du vetement
        let nom = bouton.dataset.nom;
        let prix = Number(bouton.dataset.prix);

        // Construiricton du message 
        let message = `Bonjour, je souhaite commander ce vêtement.
            Produit : ${nom}
            Prix : ${prix.toLocaleString("fr-FR")} FCFA
            Est-il disponible ?
            Merci !`;

        //  Encodage du message pour WhatsApp//  Recuperation de  tous les boutons WhatsApp
        const boutons = document.querySelectorAll(".btn-whatsapp");

        // mon numero WhatsApp (écrit une seule fois, utilisé pour tous les boutons)
        const numero = "221782201216";

        // Parcourir tous les boutons
        boutons.forEach(function (bouton) {

            // Detecter le clic du client
            bouton.addEventListener("click", function () {

                // Recuperer les informations du vetement
                const nom = bouton.dataset.nom;
                const prix = Number(bouton.dataset.prix);

                // Construction du message
                // (CORRIGÉ : les espaces de début de ligne ne s'envoient plus dans le message)
                const message =
                    "Bonjour, je souhaite commander ce vêtement.\n" +
                    `Produit : ${nom}\n` +
                    `Prix : ${prix.toLocaleString("fr-FR")} FCFA\n` +
                    "Est-il disponible ?\n" +
                    "Merci !";

                //  Encodage du message pour WhatsApp
                const messageEncode = encodeURIComponent(message);

                //  Construction du  lien WhatsApp
                const lien = `https://wa.me/${numero}?text=${messageEncode}`;

                // permet d'ouvrir WhatsApp (CORRIGÉ : "noopener" ajouté par sécurité)
                window.open(lien, "_blank", "noopener");

            });

        });

        const form = document.querySelector("#contacte form");
        const champNom = document.getElementById("nom");
        const champPrenom = document.getElementById("prenom");
        const champEmail = document.getElementById("email");
        const champMessage = document.getElementById("message");
        const erreur = document.getElementById("erreur");
        const btnsubmit = document.getElementById("btnsubmit");

        // CORRIGÉ : async + paramètre "e" pour pouvoir bloquer l'envoi automatique
        btnsubmit.addEventListener("click", async (e) => {

            // CORRIGÉ : on empêche l'envoi automatique du navigateur,
            // sinon la page se recharge et le message "succès" ne sert à rien
            e.preventDefault();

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

            // 5. Tout est correct : envoi réel vers Formspree
            // (CORRIGÉ : avant, le message "succès" s'affichait sans rien envoyer)
            erreur.textContent = "Envoi en cours...";
            btnsubmit.disabled = true;

            try {
                const reponse = await fetch(form.action, {
                    method: "POST",
                    body: new FormData(form),
                    headers: { Accept: "application/json" }
                });

                if (reponse.ok) {
                    erreur.textContent = "";
                    alert("Votre formulaire a été envoyé avec succès !");
                    champNom.value = "";
                    champPrenom.value = "";
                    champEmail.value = "";
                    champMessage.value = "";
                } else {
                    erreur.textContent = "L'envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp.";
                }
            } catch (err) {
                erreur.textContent = "Problème de connexion. Vérifiez votre réseau et réessayez.";
            } finally {
                btnsubmit.disabled = false;
            }

        });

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


