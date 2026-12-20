// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====

const boutonMenu = document.querySelector(".bouton-menu");
const menuPrincipal = document.querySelector(".pourtous nav");

if (boutonMenu !== null && menuPrincipal !== null) {
  boutonMenu.addEventListener("click", () => {
    const estOuvert = menuPrincipal.classList.toggle("ouvert");

    // Accessibilité : on indique l'état du menu
    boutonMenu.setAttribute("aria-expanded", estOuvert ? "true" : "false");
    boutonMenu.setAttribute(
      "aria-label",
      estOuvert ? "Fermer le menu" : "Ouvrir le menu"
    );
  });
}

// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====

const formulaireContact = document.querySelector(".contact-form");

if (formulaireContact !== null) {
  const champNom = document.getElementById("nom");
  const champEmail = document.getElementById("email");
  const champTelephone = document.getElementById("telephone");
  const champProfession = document.getElementById("profession");
  const champObjet = document.getElementById("objet");
  const champMessage = document.getElementById("message");

  // Crée (une seule fois) une zone de message sous le formulaire
  let zoneMessage = formulaireContact.querySelector(".message-contact");
  if (zoneMessage === null) {
    zoneMessage = document.createElement("p");
    zoneMessage.className = "message-contact";
    zoneMessage.setAttribute("role", "alert");
    formulaireContact.appendChild(zoneMessage);
  }

  // Vérifie que le numéro de téléphone contient au moins 8 chiffres
  function telephoneValide(valeur) {
    const chiffres = valeur.replace(/\D/g, "");
    return chiffres.length >= 8;
  }

  formulaireContact.addEventListener("submit", (evenement) => {
    zoneMessage.textContent = "";
    zoneMessage.classList.remove("succes", "erreur");

    // Validation simple côté client
    if (champNom.value.trim().length < 2) {
      evenement.preventDefault();
      zoneMessage.textContent = "Merci d'indiquer votre nom.";
      zoneMessage.classList.add("erreur");
      champNom.focus();
      return;
    }
    if (!champEmail.value.includes("@") || !champEmail.value.includes(".")) {
      evenement.preventDefault();
      zoneMessage.textContent = "Merci d'indiquer une adresse e-mail valide.";
      zoneMessage.classList.add("erreur");
      champEmail.focus();
      return;
    }
    if (!telephoneValide(champTelephone.value)) {
      evenement.preventDefault();
      zoneMessage.textContent = "Le numéro de téléphone doit contenir au moins 8 chiffres.";
      zoneMessage.classList.add("erreur");
      champTelephone.focus();
      return;
    }
    if (champProfession.value.trim() === "") {
      evenement.preventDefault();
      zoneMessage.textContent = "Merci d'indiquer votre profession.";
      zoneMessage.classList.add("erreur");
      champProfession.focus();
      return;
    }
    if (champObjet.value.trim() === "") {
      evenement.preventDefault();
      zoneMessage.textContent = "Merci d'indiquer l'objet de votre demande.";
      zoneMessage.classList.add("erreur");
      champObjet.focus();
      return;
    }
    if (champMessage.value.trim().length < 10) {
      evenement.preventDefault();
      zoneMessage.textContent = "Votre message doit contenir au moins 10 caractères.";
      zoneMessage.classList.add("erreur");
      champMessage.focus();
      return;
    }

    // Si on arrive ici, tout est valide : on ne fait PAS preventDefault().
    // Le formulaire se soumet naturellement vers FormSubmit et l'e-mail part.
  });
}