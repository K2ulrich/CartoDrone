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

// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====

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

// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====

const formulaireReco = document.getElementById("formulaire-recommandation");

if (formulaireReco !== null) {
  const champCulture = document.getElementById("choix-culture");
  const infoParcelle = document.getElementById("info-parcelle");
  const messageErreur = document.getElementById("message-erreur");
  const sectionResultat = document.getElementById("resultat");
  const sectionFiche = document.getElementById("fiche-culture");

  // On affiche tout de suite le nom de la parcelle analysée
  if (infoParcelle !== null && typeof analyseSol !== "undefined") {
    infoParcelle.textContent = analyseSol.parcelle !== null
      ? analyseSol.parcelle
      : "données à renseigner dans js/donnees.js";
  }

  // Retrouve une culture par son id dans le tableau besoinsCultures
  function trouverCulture(id) {
    return besoinsCultures.find((culture) => culture.id === id) || null;
  }

  // Formate un nombre en kg/ha (arrondi à l'entier)
  function formaterKg(valeur) {
    return Math.round(valeur) + " kg/ha";
  }

  // Quantité à ajouter pour la parcelle entière (kg)
  function quantiteParcelle(besoinParHa, solParHa, surfaceHa) {
    const manqueParHa = Math.max(0, besoinParHa - solParHa);
    return Math.round(manqueParHa * surfaceHa);
  }

  // Remplit une ligne du tableau (azote, phosphore, potassium)
  function remplirLigne(prefixe, sol, besoin, surfaceHa) {
    const manque = Math.max(0, besoin - sol);

    document.getElementById(prefixe + "-sol").textContent = Math.round(sol) + " kg/ha";
    document.getElementById(prefixe + "-besoin").textContent = Math.round(besoin) + " kg/ha";

    const statut = document.getElementById(prefixe + "-statut");
    if (manque === 0) {
      statut.textContent = "Suffisant";
      statut.classList.add("statut-ok");
    } else {
      statut.textContent = "Manque " + Math.round(manque) + " kg/ha";
      statut.classList.add("statut-manque");
    }

    document.getElementById(prefixe + "-parcelle").textContent =
      quantiteParcelle(besoin, sol, surfaceHa) + " kg";
  }

  // Vérifie si la culture peut réussir dans les conditions actuelles
  function evaluerVerdict(culture) {
    const problemes = [];

    if (analyseSol.ph < culture.phMin || analyseSol.ph > culture.phMax) {
      problemes.push("pH hors plage (" + analyseSol.ph + " au lieu de " +
        culture.phMin + "–" + culture.phMax + ")");
    }
    if (analyseSol.matiereOrganique < culture.matiereOrganiqueMin) {
      problemes.push("matière organique insuffisante (" + analyseSol.matiereOrganique +
        " % < " + culture.matiereOrganiqueMin + " %)");
    }
    if (!culture.textures.includes(analyseSol.texture)) {
      problemes.push("texture " + analyseSol.texture + " peu adaptée");
    }

    if (problemes.length === 0) {
      return {
        titre: "✅ " + culture.nom + " peut réussir sur ce sol",
        detail: "Le pH, la matière organique et la texture sont compatibles."
      };
    }
    return {
      titre: "⚠️ " + culture.nom + " est déconseillée en l'état",
      detail: "Points à corriger : " + problemes.join(" ; ") + "."
    };
  }

  // Affiche le résultat complet (verdict + tableau + note)
  function afficherResultat(culture) {
    const surfaceHa = analyseSol.surfaceHa;

    document.getElementById("resultat-culture").textContent = culture.nom;

    const verdict = evaluerVerdict(culture);
    document.getElementById("verdict-titre").textContent = verdict.titre;
    document.getElementById("verdict-detail").textContent = verdict.detail;

    remplirLigne("azote", analyseSol.azote, culture.azote, surfaceHa);
    remplirLigne("phosphore", analyseSol.phosphore, culture.phosphore, surfaceHa);
    remplirLigne("potassium", analyseSol.potassium, culture.potassium, surfaceHa);

    const noteMO = document.getElementById("note-matiere-organique");
    if (analyseSol.matiereOrganique < culture.matiereOrganiqueMin) {
      noteMO.textContent = "Matière organique : " + analyseSol.matiereOrganique +
        " % — il faudrait au moins " + culture.matiereOrganiqueMin +
        " %. Envisagez un apport de compost ou de fumier.";
    } else {
      noteMO.textContent = "Matière organique : " + analyseSol.matiereOrganique +
        " % — suffisante pour cette culture.";
    }

    sectionResultat.hidden = false;
  }

  // Affiche la fiche technique de la culture
  function afficherFiche(culture) {
    document.getElementById("fiche-nom-scientifique").textContent = culture.nomScientifique;
    document.getElementById("fiche-rendement").textContent = culture.rendementVise + " t/ha";
    document.getElementById("fiche-ph").textContent = culture.phMin + " – " + culture.phMax;
    document.getElementById("fiche-matiere-organique").textContent =
      culture.matiereOrganiqueMin + " % minimum";
    document.getElementById("fiche-textures").textContent = culture.textures.join(", ");
    document.getElementById("fiche-source").textContent = culture.source;

    const avertissement = document.getElementById("avertissement-verification");
    avertissement.hidden = !culture.aVerifier;

    sectionFiche.hidden = false;
  }

  // Masque les erreurs et les résultats précédents
  function reinitialiser() {
    messageErreur.hidden = true;
    messageErreur.textContent = "";
    sectionResultat.hidden = true;
    sectionFiche.hidden = true;
  }

  formulaireReco.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    reinitialiser();

    const idChoisi = champCulture.value;
    if (idChoisi === "") {
      messageErreur.textContent = "Veuillez choisir une culture.";
      messageErreur.hidden = false;
      return;
    }

    const culture = trouverCulture(idChoisi);
    if (culture === null) {
      messageErreur.textContent = "Culture inconnue.";
      messageErreur.hidden = false;
      return;
    }

    // Vérifie que les données du sol sont bien renseignées
    if (analyseSol.surfaceHa === null || analyseSol.azote === null ||
        analyseSol.phosphore === null || analyseSol.potassium === null ||
        analyseSol.ph === null || analyseSol.matiereOrganique === null ||
        analyseSol.texture === null) {
      messageErreur.textContent =
        "Les données du sol ne sont pas encore renseignées dans js/donnees.js.";
      messageErreur.hidden = false;
      return;
    }

    afficherResultat(culture);
    afficherFiche(culture);
  });
}