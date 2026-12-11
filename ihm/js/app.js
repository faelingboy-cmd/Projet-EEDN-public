// app.js : le JavaScript de l'interface (Alpine.js v3, chargé après ce fichier).


// ----- Thème clair / sombre (style-guide.md, sections 3 et 7) -----
// Clair par défaut. Le choix de Marc est mémorisé sur l'appareil (localStorage,
// clé « theme », valeur « sombre » ou « clair ») : aucune donnée personnelle.

const CLE_THEME = "theme";

function lireThemeMemorise() {
  try {
    return localStorage.getItem(CLE_THEME) === "sombre";
  } catch (e) {
    return false; // stockage indisponible : thème clair
  }
}

function appliquerTheme(sombre) {
  if (sombre) {
    document.documentElement.dataset.theme = "sombre";
  } else {
    delete document.documentElement.dataset.theme;
  }
}

// Appliqué tout de suite, avant le démarrage d'Alpine.
appliquerTheme(lireThemeMemorise());

document.addEventListener("alpine:init", () => {
  // État partagé par tous les interrupteurs de thème de la page.
  Alpine.store("theme", {
    sombre: lireThemeMemorise(),

    basculer() {
      this.sombre = !this.sombre;
      appliquerTheme(this.sombre);
      try {
        localStorage.setItem(CLE_THEME, this.sombre ? "sombre" : "clair");
      } catch (e) {
        // stockage indisponible : le choix vaut pour cette page seulement
      }
    },
  });
});


// ----- Déverrouillage : écrans M1 (téléphone) et P1 (PC) -----
// Page statique, sans base de données (décision du 10/12) :
// - tout code rempli ouvre l'outil (M2 ou D1) ; champ vide : « code incorrect » ;
// - « Code oublié ? » montre « lien envoyé » avec du réseau, sinon « connexion nécessaire » ;
// - les autres états s'ouvrent par l'adresse de la page :
//   ?etat=empreinte, trop-essais, lien-envoye, hors-connexion, nouveau-code.
// Le code n'est jamais affiché, jamais gardé après la page, jamais envoyé.

const ETATS_DEVERROUILLAGE = ["empreinte", "trop-essais", "lien-envoye", "hors-connexion", "nouveau-code"];

document.addEventListener("alpine:init", () => {
  Alpine.data("deverrouillage", (appareil, pageAccueil) => ({
    vue: "code",            // "code", "empreinte" ou "nouveau-code"
    messageEcran: "",       // "", "trop-essais", "lien-envoye" ou "hors-connexion"
    code: "",
    erreurCode: false,
    nouveau: "",
    confirmation: "",
    erreurConfirmation: false,
    cible: "nouveau",       // champ rempli par le pavé dans « nouveau code »
    annonce: "",            // lu par les lecteurs d'écran (nombre de chiffres, jamais les chiffres)

    init() {
      const etat = new URLSearchParams(location.search).get("etat");
      if (ETATS_DEVERROUILLAGE.includes(etat)) {
        if (etat === "empreinte" && appareil === "telephone") this.vue = "empreinte";
        else if (etat === "nouveau-code") this.vue = "nouveau-code";
        else if (etat !== "empreinte") this.messageEcran = etat;
      }
      // Sur PC, focus dans le champ à l'ouverture (fiche M1).
      if (appareil === "pc") this.$nextTick(() => this.focusChamp());
    },

    get bloque() {
      return this.messageEcran === "trop-essais";
    },

    focusChamp() {
      const champ = this.vue === "nouveau-code" ? this.$refs[this.cible] : this.$refs.code;
      if (champ) champ.focus();
    },

    annoncer(valeur) {
      const n = valeur.length;
      this.annonce = n === 0 ? "Aucun chiffre saisi" : n + (n > 1 ? " chiffres saisis" : " chiffre saisi");
    },

    taper(chiffre) {
      if (this.bloque) return;
      if (this.vue === "nouveau-code") {
        this[this.cible] += chiffre;
        this.annoncer(this[this.cible]);
      } else {
        this.erreurCode = false;
        this.code += chiffre;
        this.annoncer(this.code);
      }
    },

    effacer() {
      if (this.bloque) return;
      const champ = this.vue === "nouveau-code" ? this.cible : "code";
      this[champ] = this[champ].slice(0, -1);
      this.annoncer(this[champ]);
    },

    deverrouiller() {
      if (this.bloque) return;
      if (this.code !== "") {
        this.code = "";
        location.href = pageAccueil;
        return;
      }
      this.erreurCode = false;
      // Remis à faux puis à vrai : le message est annoncé de nouveau à chaque essai.
      this.$nextTick(() => {
        this.erreurCode = true;
        this.code = "";
        this.annonce = "";
        this.$refs.code.focus();
      });
    },

    codeOublie() {
      this.erreurCode = false;
      this.messageEcran = "";
      this.$nextTick(() => {
        this.messageEcran = navigator.onLine ? "lien-envoye" : "hors-connexion";
      });
    },

    utiliserEmpreinte() {
      this.erreurCode = false;
      this.messageEcran = "";
      this.vue = "empreinte";
      this.$nextTick(() => this.$refs.utiliserCode.focus());
    },

    utiliserCode() {
      this.vue = "code";
      this.$nextTick(() => this.$refs.code.focus());
    },

    enregistrerCode() {
      this.erreurConfirmation = false;
      if (this.nouveau === "") {
        this.cible = "nouveau";
        this.$refs.nouveau.focus();
        return;
      }
      this.$nextTick(() => {
        if (this.nouveau !== this.confirmation) {
          this.erreurConfirmation = true;
          this.confirmation = "";
          this.cible = "confirmation";
          this.$refs.confirmation.focus();
        } else {
          // Codes identiques : arrivée sur l'accueil (M2) ou le récapitulatif (D1).
          location.href = pageAccueil;
        }
      });
    },
  }));
});


// ----- Accueil : écran M2 (téléphone) -----
// Page statique, sans base de données : les compteurs portent sur ce navigateur (0 au départ, décision du 11/12).
// - L'encart « Hors connexion » suit le réseau du téléphone (il apparaît et disparaît tout seul).
// - Les autres états s'ouvrent par l'adresse de la page :
//   ?etat=hors-connexion, rien-a-saisir, aucune-demande, vide (les deux blocs vides).
// - À l'ouverture, le focus va sur le titre « Accueil » (fiche M2).

document.addEventListener("alpine:init", () => {
  Alpine.data("accueil", () => ({
    horsConnexion: !navigator.onLine,
    rienASaisir: false,
    aucuneDemande: false,
    lignesASaisir: [],
    demandes: { aTraiter: 0, urgentes: 0, aCompleter: 0 },

    init() {
      const etat = new URLSearchParams(location.search).get("etat");
      const horsConnexionForce = etat === "hors-connexion";
      this.compter();
      if (horsConnexionForce) this.horsConnexion = true;
      if (etat === "rien-a-saisir" || etat === "vide") this.rienASaisir = true;
      if (etat === "aucune-demande" || etat === "vide") this.aucuneDemande = true;

      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });

      this.$nextTick(() => this.$refs.titre.focus());
    },

    // Commandes et demandes enregistrées dans ce navigateur (décision du 11/12).
    compter() {
      const lignes = lireLignesSoiree().filter(({ statut }) => statut === "a-saisir");
      this.lignesASaisir = FOURNISSEURS_DE_MARC.map((nom) => ({
        nom, texte: accorder(lignes.filter(({ fournisseur }) => fournisseur === nom).length, "ligne à saisir", "lignes à saisir"),
      }));
      const maquette = etatDemande() ? lireDemandesMaquette() : lireMemoireDemande(CLE_DEMANDES_MAQUETTE) ?? [];
      const demandes = lireDemandes(maquette).filter(({ statut }) => statut === "À traiter");
      this.demandes = {
        aTraiter: demandes.length,
        urgentes: demandes.filter(({ urgente }) => urgente).length,
        aCompleter: demandes.filter(({ reference }) => !reference).length,
      };
      this.rienASaisir = lignes.length === 0;
      this.aucuneDemande = demandes.length === 0;
    },
  }));
});


// ----- Choisir le garage : écran M3 (téléphone) -----
// Page statique, sans base de données : quatre garages fictifs (Garage A à Garage D).
// - Le garage choisi est gardé dans la mémoire de l'onglet (sessionStorage, décision du 09/12) :
//   rien dans l'adresse ; effacé quand l'onglet se ferme. M4 le relit.
// - « + Nouveau garage » garde aussi le texte tapé, pour préremplir le nom dans M3b.
// - Pendant la frappe, le nombre de garages trouvés est lu par le lecteur d'écran
//   (« 2 garages trouvés », décision du 09/12, texte à valider avec Marc).
// - États par l'adresse : ?etat=aucun-garage, hors-connexion ;
//   ?depuis=m4 : « Changer de garage » (pas d'étape, « (actuel) », retour vers M4).

const CLE_GARAGE_CHOISI = "commande.garage";
const CLE_GARAGE_DEMANDE = "demande.garage";
const CLE_GARAGE_MODIFICATION_DEMANDE = "demande.modification.garage";
const CLE_NOM_PROPOSE = "garage.nomPropose";
const CLE_GARAGES_AJOUTES = "garages.ajoutes";
const CLE_MESSAGE_COMMANDE = "commande.message";

function contexteGarageDemande(origine, parametres) {
  if (origine === "t4") {
    const selection = lireSelectionDemande(parametres);
    const horsConnexion = parametres.get("etat") === "hors-connexion";
    return {
      page: cheminDemande("t4-completer-ou-modifier.html", selection, horsConnexion) + "&retour=garage",
      retourN3: cheminDemande("n3-choisir-le-garage-demande.html", selection, horsConnexion) + "&depuis=t4",
      cle: CLE_GARAGE_MODIFICATION_DEMANDE,
    };
  }
  return { page: "n4-saisir-la-demande.html", cle: CLE_GARAGE_DEMANDE };
}

// Garages fictifs de la maquette, plus ceux ajoutés dans cet onglet.
const GARAGES_FICTIFS = ["Garage A", "Garage B", "Garage C", "Garage D"];
const CLE_REPERTOIRE_GARAGES = "garages.repertoire";

function lireGaragesAjoutes() {
  try {
    return JSON.parse(lireMemoireOnglet(CLE_GARAGES_AJOUTES)) || [];
  } catch (e) {
    return [];
  }
}

function nouvelleFicheGarage(nom) {
  return { identifiant: nom, nom, anciensNoms: [] };
}

function lireRepertoireGarages() {
  const repertoire = lireMemoireDemande(CLE_REPERTOIRE_GARAGES);
  return Array.isArray(repertoire) ? repertoire : GARAGES_FICTIFS.concat(lireGaragesAjoutes()).map(nouvelleFicheGarage);
}

function nomsGarage(garage) {
  return [garage.nom, ...garage.anciensNoms];
}

function trouverFicheGarage(nom, repertoire = lireRepertoireGarages()) {
  return repertoire.find((garage) => nomsGarage(garage).some((candidat) => candidat.toLowerCase() === nom?.toLowerCase()));
}

function nettoyerAnciennesCoordonnees(garage) {
  for (const nom of nomsGarage(garage)) localStorage.removeItem(PREFIXE_MEMOIRE + cleCoordonneesGarage(nom));
}

// ----- Mémoire partagée entre les fenêtres du même navigateur (décision du 11/12) -----
// - Les données enregistrées (commandes, demandes, garages, relevés, écarts, règles) sont communes
//   aux fenêtres mobile et PC, et restent après fermeture (localStorage) : données fictives seulement.
// - Les saisies en cours et les exemples des maquettes restent propres à chaque onglet (sessionStorage).
// - Remise à zéro : bouton du sommaire (index.html).
const PREFIXE_MEMOIRE = "outil-marc.";
const CLE_REMISE_A_ZERO = PREFIXE_MEMOIRE + "remise-a-zero";
const CLES_PROPRES_A_L_ONGLET = ["garage.nomPropose", "commande.garage", "commande.lignes", "commande.ligneEnAttente", "commande.message", "demandes.maquette"];
const PREFIXES_PROPRES_A_L_ONGLET = ["demande.", "c4-apercu-ecarts:"];

function estPropreALOnglet(cle) {
  return CLES_PROPRES_A_L_ONGLET.includes(cle) || PREFIXES_PROPRES_A_L_ONGLET.some((prefixe) => cle.startsWith(prefixe));
}

// Les écrans qui affichent les données s'actualisent quand l'autre fenêtre enregistre.
// Les formulaires ne s'actualisent pas : la saisie en cours n'est jamais perdue.
const PAGES_ACTUALISEES = /\/(m2|d1|d2|d4|t1|t2|g1|c1|c4|c5|c7|c9)-[^/]*$/;

function actualiserDesQuePossible() {
  const occupe = document.querySelector("dialog[open], main input[type='checkbox']:checked")
    || document.activeElement?.matches("input:not([type='checkbox']), textarea, select");
  if (occupe) {
    setTimeout(actualiserDesQuePossible, 500);
    return;
  }
  location.reload();
}

let actualisationPrevue = false;
window.addEventListener("storage", (evenement) => {
  if (evenement.storageArea !== localStorage || (evenement.key !== null && !evenement.key.startsWith(PREFIXE_MEMOIRE))) return;
  if (evenement.key === CLE_REMISE_A_ZERO) sessionStorage.clear();
  if (actualisationPrevue || !PAGES_ACTUALISEES.test(location.pathname)) return;
  actualisationPrevue = true;
  // Court délai : un enregistrement écrit parfois plusieurs données à la suite.
  setTimeout(actualiserDesQuePossible, 200);
});

// Retour par le bouton « précédent » : la page gardée par le navigateur peut être dépassée.
window.addEventListener("pageshow", (evenement) => {
  if (evenement.persisted && PAGES_ACTUALISEES.test(location.pathname)) location.reload();
});

document.addEventListener("alpine:init", () => {
  // Sommaire (index.html) : efface les données d'essai de ce navigateur ; le choix du thème reste.
  Alpine.data("remiseAZero", () => ({
    message: "",

    effacer() {
      try {
        Object.keys(localStorage).filter((cle) => cle.startsWith(PREFIXE_MEMOIRE)).forEach((cle) => localStorage.removeItem(cle));
        localStorage.setItem(CLE_REMISE_A_ZERO, String(Date.now())); // prévient les autres fenêtres
        sessionStorage.clear();
      } catch (e) { /* rien à effacer */ }
      this.$refs.dialogue.close();
      this.message = "";
      this.$nextTick(() => { this.message = "Les données d'essai sont effacées."; });
    },
  }));
});

function lireMemoireOnglet(cle) {
  try {
    return estPropreALOnglet(cle) ? sessionStorage.getItem(cle) : localStorage.getItem(PREFIXE_MEMOIRE + cle);
  } catch (e) {
    return null;
  }
}

function ecrireMemoireOnglet(cle, valeur) {
  try {
    if (estPropreALOnglet(cle)) sessionStorage.setItem(cle, valeur);
    else localStorage.setItem(PREFIXE_MEMOIRE + cle, valeur);
    return true;
  } catch (e) {
    // mémoire indisponible : la page suivante ne connaîtra pas le choix
    return false;
  }
}


// ----- Validation commune des formulaires (choix de Jimmy du 09/12) -----
// Pour les nouveaux formulaires (T4, R1, G1, C2, C6, C10). Les formulaires déjà faits
// (M1, M3b, M4, D3, N4, T3) gardent leur propre validation.
// Dans la page : <form novalidate @submit.prevent="validerFormulaire($el) && enregistrer()">.
// Chaque champ vérifié a un id, un libellé (label for), aria-describedby="[id]-message"
// et, sous lui, une zone <div id="[id]-message" role="alert"></div> toujours présente.
// Ce qui est vérifié vient du HTML :
//   required       → « [Libellé] : remplissez ce champ. »
//   type="email"   → « Email : vérifiez l'adresse. »          (décision du 07/12, M3b)
//   type="tel"     → « Téléphone : vérifiez le numéro. »      (même règle que M3b)
//   data-min="1"   → « [Libellé] : indiquez au moins 1. »     (nombre entier, décision du 04/12, M4)
// Les règles propres à une page (ex. « une référence ou une note ») s'ajoutent après, dans la page.
// Retour : true si tout est bon (la page continue), false sinon (focus sur le premier champ en erreur).

const ICONE_ALERTE = '<svg class="icone" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>';

function validerFormulaire(formulaire) {
  let premierEnErreur = null;
  for (const champ of formulaire.querySelectorAll("input, textarea, select")) {
    // Champs inactifs, en lecture seule ou cachés : rien à vérifier.
    if (champ.disabled || champ.readOnly || champ.type === "hidden" || !champ.offsetParent) continue;
    const message = messageErreurChamp(champ);
    afficherErreurChamp(champ, message);
    if (message && !premierEnErreur) premierEnErreur = champ;
  }
  if (premierEnErreur) premierEnErreur.focus();
  return !premierEnErreur;
}

function messageErreurChamp(champ) {
  const libelle = champ.labels?.[0]?.textContent ?? champ.getAttribute("aria-label") ?? "";
  const nom = libelle.replace(/\s*\((obligatoire|facultatif)\)\s*/i, "").trim();
  const valeur = champ.value.trim();
  if (champ.required && !valeur) return `${nom} : remplissez ce champ.`;
  if (!valeur) return "";
  if (champ.type === "email" && champ.validity.typeMismatch) return "Email : vérifiez l'adresse.";
  if (champ.type === "tel" && !MOTIF_TELEPHONE.test(valeur)) return "Téléphone : vérifiez le numéro.";
  if (champ.dataset.min !== undefined && !(/^\d+$/.test(valeur) && Number(valeur) >= Number(champ.dataset.min))) {
    return `${nom} : indiquez au moins ${champ.dataset.min}.`;
  }
  return "";
}

function afficherErreurChamp(champ, message) {
  const zone = document.getElementById(champ.id + "-message");
  const cadre = champ.closest(".champ-cadre");
  cadre?.querySelector(".champ-icone-validation")?.remove();
  if (!message) {
    champ.removeAttribute("aria-invalid");
    if (zone) zone.replaceChildren();
    return;
  }
  champ.setAttribute("aria-invalid", "true");
  if (cadre) {
    // Icône ⚠ dans le champ, comme M3b ; cachée aux lecteurs d'écran.
    cadre.insertAdjacentHTML("beforeend", ICONE_ALERTE.replace('class="icone"', 'class="icone champ-icone champ-icone-validation"'));
  }
  if (zone) {
    const texte = document.createElement("span");
    texte.textContent = message;
    const paragraphe = document.createElement("p");
    paragraphe.className = "message message-champ message-alerte";
    paragraphe.innerHTML = ICONE_ALERTE;
    paragraphe.append(texte);
    zone.replaceChildren(paragraphe);
  }
  // Dès que Marc corrige le champ, le message disparaît.
  champ.addEventListener("input", () => afficherErreurChamp(champ, ""), { once: true });
}

document.addEventListener("alpine:init", () => {
  Alpine.data("choixGarage", (pageSuivante, pageNouveauGarage, demande = false) => ({
    garages: lireRepertoireGarages().filter((garage) => !garage.retire).map((garage) => garage.nom),
    texte: "",
    depuisChanger: false,
    origineDemande: "",
    actuel: null,
    horsConnexion: !navigator.onLine,

    init() {
      const parametres = new URLSearchParams(location.search);
      const etat = parametres.get("etat");
      const depuis = parametres.get("depuis");
      if (demande && (depuis === "n4" || depuis === "t4")) this.origineDemande = depuis;
      this.depuisChanger = demande ? this.origineDemande !== "" : depuis === "m4";
      if (etat === "aucun-garage") this.garages = [];
      const horsConnexionForce = etat === "hors-connexion";
      if (horsConnexionForce) this.horsConnexion = true;
      if (this.depuisChanger) {
        // Garage de la commande en cours ; « Garage A » comme dans la maquette si rien n'est gardé.
        const nom = lireMemoireOnglet(this.contexte.cle) || "Garage A";
        this.actuel = trouverFicheGarage(nom)?.nom ?? nom;
      }
      this.garages.sort((a, b) => a.localeCompare(b, "fr"));

      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });

      this.$nextTick(() => {
        if (this.$refs.recherche) this.$refs.recherche.focus();
      });
    },

    get contexte() {
      return demande ? contexteGarageDemande(this.origineDemande, new URLSearchParams(location.search))
        : { page: pageSuivante, cle: CLE_GARAGE_CHOISI };
    },

    get resultats() {
      const t = this.texte.trim().toLowerCase();
      return this.garages.filter((g) => g.toLowerCase().includes(t));
    },

    get annonce() {
      const n = this.resultats.length;
      if (this.texte.trim() === "" || n === 0) return "";
      return n === 1 ? "1 garage trouvé" : n + " garages trouvés";
    },

    choisir(garage) {
      const { page, cle } = this.contexte;
      ecrireMemoireOnglet(cle, garage);
      location.href = page;
    },

    nouveauGarage() {
      ecrireMemoireOnglet(CLE_NOM_PROPOSE, this.texte.trim());
      if (this.origineDemande === "t4") {
        const parametres = new URLSearchParams(location.search);
        const selection = lireSelectionDemande(parametres);
        location.href = cheminDemande(pageNouveauGarage, selection, parametres.get("etat") === "hors-connexion") + "&depuis=n3&origine=t4";
        return;
      }
      const parametres = demande ? "?depuis=n3" : "";
      const origine = this.origineDemande ? "&origine=" + this.origineDemande : "";
      location.href = pageNouveauGarage + parametres + origine;
    },
  }));
});


// ----- Ajouter un nouveau garage : écran M3b (téléphone) -----
// Page statique, sans base de données :
// - le nom tapé en M3 (recherche sans résultat) préremplit « Nom du garage » ; le focus va alors sur « Adresse » ;
// - vérification à l'appui sur « Enregistrer le garage », dans l'ordre des champs ; le focus va sur le premier en erreur :
//   nom vide ; téléphone : chiffres, espaces, points, tirets et « + » seulement ; email : forme nom@domaine.ext
//   (vérifiée par le navigateur) ; un champ facultatif vide n'est pas une erreur (règle simple, décision du 09/12,
//   à valider avec Marc) ;
// - nom déjà enregistré (sans tenir compte des majuscules) : message « Un garage porte déjà ce nom » et « Choisir ce garage » ;
// - le nom et les coordonnées saisies sont gardés dans la mémoire de l'onglet pour le répertoire ;
//   M4 affiche « Garage enregistré : [nom] ».
// - État par l'adresse : ?etat=hors-connexion.

const MOTIF_TELEPHONE = /^[0-9 .+-]*[0-9][0-9 .+-]*$/;

document.addEventListener("alpine:init", () => {
  Alpine.data("nouveauGarage", (pageSuivante) => ({
    nom: "",
    adresse: "",
    telephone: "",
    email: "",
    erreurNom: false,
    erreurTelephone: false,
    erreurEmail: false,
    doublon: null,
    doublonRetire: false,
    horsConnexion: !navigator.onLine,
    retour: "m3-choisir-le-garage.html",
    destination: pageSuivante,
    cleGarage: CLE_GARAGE_CHOISI,
    completerGarage: false,
    coordonnees: {},

    init() {
      const parametres = new URLSearchParams(location.search);
      const horsConnexionForce = parametres.get("etat") === "hors-connexion";
      if (horsConnexionForce) this.horsConnexion = true;
      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });

      if (parametres.get("depuis") === "t2") {
        const selection = lireSelectionDemande(parametres);
        if (!selection.demande) {
          location.replace("t1-liste-des-demandes.html");
          return;
        }
        this.retour = cheminDemande("t2-detail-d-une-demande.html", selection, horsConnexionForce);
        const garage = trouverFicheGarage(selection.demande.garage);
        if (!garage || garage.retire) {
          location.replace(this.retour);
          return;
        }
        this.completerGarage = true;
        document.title = "Compléter le garage – Outil du commercial";
        this.nom = garage.nom;
        this.coordonnees = lireCoordonneesGarage(this.nom);
        this.$nextTick(() => {
          if (!this.coordonnees.telephone) this.$refs.telephone.focus();
          else if (!this.coordonnees.email) this.$refs.email.focus();
          else this.$refs.nom.focus();
        });
        return;
      }

      if (parametres.get("depuis") === "n3") {
        const origine = parametres.get("origine");
        const { page, retourN3, cle } = contexteGarageDemande(origine, parametres);
        this.destination = page;
        this.cleGarage = cle;
        const suffixe = origine === "n4" || origine === "t4" ? "?depuis=" + origine : "";
        this.retour = retourN3 ?? "n3-choisir-le-garage-demande.html" + suffixe;
      }

      this.nom = lireMemoireOnglet(CLE_NOM_PROPOSE) || "";
      try { sessionStorage.removeItem(CLE_NOM_PROPOSE); } catch (e) { /* rien à effacer */ }
      this.$nextTick(() => (this.nom ? this.$refs.adresse : this.$refs.nom).focus());
    },

    enregistrer() {
      const nom = this.nom.trim();
      this.erreurNom = nom === "";
      this.erreurTelephone = this.telephone.trim() !== "" && !(this.completerGarage
        ? numeroPourAppel(this.telephone) : MOTIF_TELEPHONE.test(this.telephone.trim()));
      this.erreurEmail = this.email.trim() !== "" && this.$refs.email.validity.typeMismatch;
      this.doublon = null;
      this.doublonRetire = false;

      this.$nextTick(() => {
        if (this.erreurNom) return this.$refs.nom.focus();
        if (this.erreurTelephone) return this.$refs.telephone.focus();
        if (this.erreurEmail) return this.$refs.email.focus();

        const repertoire = lireRepertoireGarages();
        const garage = trouverFicheGarage(nom, repertoire);
        if (this.completerGarage) {
          if (!garage || garage.retire) return;
          const telephone = !this.coordonnees.telephone && numeroPourAppel(this.telephone);
          const email = !this.coordonnees.email && this.email.trim();
          if (telephone || email) {
            const coordonnees = { ...lireCoordonneesGarage(nom) };
            if (telephone && !coordonnees.telephone) coordonnees.telephone = telephone;
            if (email && !coordonnees.email) coordonnees.email = email;
            garage.coordonnees = coordonnees;
            if (!ecrireMemoireOnglet(CLE_REPERTOIRE_GARAGES, JSON.stringify(repertoire))) return;
            nettoyerAnciennesCoordonnees(garage);
            location.href = this.retour + "&coordonnees=ajoutees";
          } else {
            location.href = this.retour;
          }
          return;
        }

        if (garage) {
          this.doublon = garage.nom;
          this.doublonRetire = Boolean(garage.retire);
          return;
        }

        const nouveau = nouvelleFicheGarage(nom);
        nouveau.coordonnees = { adresse: this.adresse.trim(), telephone: this.telephone.trim(), email: this.email.trim() };
        if (!ecrireMemoireOnglet(CLE_REPERTOIRE_GARAGES, JSON.stringify(repertoire.concat(nouveau)))) return;
        ecrireMemoireOnglet(this.cleGarage, nom);
        if (this.cleGarage === CLE_GARAGE_CHOISI) ecrireMemoireOnglet(CLE_MESSAGE_COMMANDE, "Garage enregistré : " + nom);
        location.href = this.destination;
      });
    },

    choisirExistant() {
      // Garage retiré dans G1 : Marc le reprend. Il revient dans la liste du téléphone avec son historique ;
      // ses coordonnées effacées restent vides (choix de Jimmy du 09/12).
      if (this.doublonRetire) {
        const repertoire = lireRepertoireGarages();
        const garage = trouverFicheGarage(this.doublon, repertoire);
        if (garage) Object.assign(garage, { retire: false, coordonnees: {} });
        if (!ecrireMemoireOnglet(CLE_REPERTOIRE_GARAGES, JSON.stringify(repertoire))) return;
      }
      ecrireMemoireOnglet(this.cleGarage, this.doublon);
      location.href = this.destination;
    },
  }));
});


// ----- Ajouter les lignes : écran M4 (téléphone) -----
// Page statique, sans base de données :
// - banque fictive de références (décision du 10/12) : a01 à a10 chez Fournisseur 1, b01 à b10 chez Fournisseur 2,
//   c01 à c10 chez Fournisseur 3 (fournisseur proposé) ; ab01 chez Fournisseur 1 et Fournisseur 2 (M5, cas A) ;
//   toute autre référence est inconnue (M5, cas B). On peut taper « a04 », « A04 » ou « Réf. a04 ».
// - quantité de départ : 1, remise à 1 après chaque ligne (décision du 09/12, à valider avec Marc) ;
// - lignes, garage et messages gardés dans la mémoire de l'onglet (décision du 09/12) : M5 et M6 les relisent ;
// - « Ajouter la ligne » : référence vide ou quantité inférieure à 1 → erreur, focus sur le premier champ en erreur ;
//   un seul fournisseur → ligne ajoutée, message « Ligne ajoutée : … », focus sur Référence ;
//   sinon → M5, avec la ligne en attente.
// - État par l'adresse : ?etat=hors-connexion.

const CLE_LIGNES = "commande.lignes";
const CLE_LIGNE_EN_ATTENTE = "commande.ligneEnAttente";

function lireQuantite(texte) {
  const valeur = texte.trim();
  const quantite = Number(valeur);
  return /^\d+$/.test(valeur) && Number.isSafeInteger(quantite) ? quantite : null;
}

function ajusterQuantite(texte, pas) {
  const quantite = lireQuantite(texte);
  if (quantite === null && texte.trim() !== "") return null;
  const resultat = Math.max(0, (quantite ?? 0) + pas);
  return Number.isSafeInteger(resultat) ? resultat : null;
}

// Banque fictive de références : a = Fournisseur 1, b = Fournisseur 2, c = Fournisseur 3, puis le produit (01 à 10).
// Exemple : a04 = produit 4 du Fournisseur 1. À remplacer par le vrai catalogue au branchement aux données.
const CATALOGUE_FICTIF = { "ab01": ["Fournisseur 1", "Fournisseur 2"] };
[["a", "Fournisseur 1"], ["b", "Fournisseur 2"], ["c", "Fournisseur 3"]].forEach(([lettre, fournisseur]) => {
  for (let produit = 1; produit <= 10; produit += 1) {
    CATALOGUE_FICTIF[lettre + String(produit).padStart(2, "0")] = [fournisseur];
  }
});

const CLE_REFERENCES_APPRISES = "catalogue.appris";

function cleReference(reference) {
  return reference.toLowerCase().replace(/réf\.?|ref\.?|\s/g, "");
}

// Références inconnues rattachées à un fournisseur en M5 (cas B) : l'outil les propose seul ensuite.
function lireReferencesApprises() {
  try {
    return JSON.parse(lireMemoireOnglet(CLE_REFERENCES_APPRISES)) || {};
  } catch (e) {
    return {};
  }
}

function fournisseursDeLaReference(reference) {
  const cle = cleReference(reference);
  const apprise = lireReferencesApprises()[cle];
  return CATALOGUE_FICTIF[cle] || (apprise ? [apprise] : []);
}

function lireLignes() {
  try {
    return JSON.parse(lireMemoireOnglet(CLE_LIGNES)) || [];
  } catch (e) {
    return [];
  }
}

function texteLigne(ligne) {
  return ligne.reference + " · qté " + ligne.quantite;
}

document.addEventListener("alpine:init", () => {
  Alpine.data("lignesCommande", (pageFournisseur, pageResume) => ({
    garage: lireMemoireOnglet(CLE_GARAGE_CHOISI) || "Garage A", // « Garage A » comme la maquette si rien n'est gardé
    lignes: lireLignes(),
    reference: "",
    quantite: "1",
    erreurReference: false,
    erreurQuantite: false,
    messageGarage: "",
    messageLigne: "",
    annonceQuantite: "",
    horsConnexion: !navigator.onLine,

    init() {
      const horsConnexionForce = new URLSearchParams(location.search).get("etat") === "hors-connexion";
      if (horsConnexionForce) this.horsConnexion = true;
      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });

      // Message laissé par M3b (« Garage enregistré : … ») ou M5 (« Ligne ajoutée : … ») ; lu une seule fois.
      // Retour « ← » depuis M5 : la ligne en attente revient dans les champs (décision du 04/12, fiche M5).
      try {
        const enAttente = JSON.parse(lireMemoireOnglet(CLE_LIGNE_EN_ATTENTE));
        if (enAttente) {
          this.reference = enAttente.reference;
          this.quantite = String(enAttente.quantite);
        }
        sessionStorage.removeItem(CLE_LIGNE_EN_ATTENTE);
      } catch (e) { /* rien en attente */ }

      const message = lireMemoireOnglet(CLE_MESSAGE_COMMANDE) || "";
      try { sessionStorage.removeItem(CLE_MESSAGE_COMMANDE); } catch (e) { /* rien à effacer */ }
      this.$nextTick(() => {
        if (message.startsWith("Ligne ajoutée")) this.messageLigne = message;
        else if (message) this.messageGarage = message;
        this.$refs.reference.focus();
      });
    },

    get fournisseurPropose() {
      const fournisseurs = fournisseursDeLaReference(this.reference.trim());
      return fournisseurs.length === 1 ? fournisseurs[0] : "";
    },

    changerQuantite(pas) {
      const n = ajusterQuantite(this.quantite, pas);
      if (n === null) return;
      this.quantite = String(n);
      this.annonceQuantite = "Quantité : " + n;
    },

    ajouter() {
      const reference = this.reference.trim();
      const quantite = lireQuantite(this.quantite);
      this.erreurReference = reference === "";
      this.erreurQuantite = !(quantite >= 1);
      this.messageLigne = "";
      this.messageGarage = "";

      this.$nextTick(() => {
        if (this.erreurReference) return this.$refs.reference.focus();
        if (this.erreurQuantite) return this.$refs.quantite.focus();

        const ligne = { reference: reference, quantite: quantite };
        const fournisseurs = fournisseursDeLaReference(reference);
        if (fournisseurs.length !== 1) {
          // Plusieurs fournisseurs ou référence inconnue : M5 choisit, puis revient ici.
          ligne.fournisseurs = fournisseurs;
          ecrireMemoireOnglet(CLE_LIGNE_EN_ATTENTE, JSON.stringify(ligne));
          location.href = pageFournisseur;
          return;
        }

        ligne.fournisseur = fournisseurs[0];
        this.lignes.push(ligne);
        ecrireMemoireOnglet(CLE_LIGNES, JSON.stringify(this.lignes));
        this.messageLigne = "Ligne ajoutée : " + texteLigne(ligne);
        this.reference = "";
        this.quantite = "1";
        this.$refs.reference.focus();
      });
    },

    terminer() {
      if (this.lignes.length > 0) location.href = pageResume;
    },
  }));
});


// ----- Choisir le fournisseur : écran M5 (téléphone) -----
// Page statique : la ligne en attente vient de M4 (mémoire de l'onglet).
// - Cas A (plusieurs fournisseurs) : message ℹ, un choix par fournisseur ; la référence fournisseur reste « [réf.] »
//   (pas de catalogue réel).
// - Cas B (référence inconnue) : message ⚠, les trois fournisseurs de Marc ; la référence est retenue avec le
//   fournisseur choisi (mémoire de l'onglet) : M4 la propose seul la fois suivante.
// - Aucun choix au départ ; « Choisir ce fournisseur » inactif avec sa raison écrite.
// - « Choisir ce fournisseur » : ligne ajoutée, retour à M4 avec « Ligne ajoutée : … ».
//   « ← » : retour à M4, la ligne en attente revient dans les champs (M4 la relit).
// - Ouverte sans ligne en attente : cas A avec « Réf. 0000 », comme la maquette ; ?cas=b pour le cas B.
// - État par l'adresse : ?etat=hors-connexion.

const FOURNISSEURS_DE_MARC = ["Fournisseur 1", "Fournisseur 2", "Fournisseur 3"];

document.addEventListener("alpine:init", () => {
  Alpine.data("choixFournisseur", (pageLignes) => ({
    ligne: null,
    choix: "",
    horsConnexion: !navigator.onLine,

    init() {
      const parametres = new URLSearchParams(location.search);
      const horsConnexionForce = parametres.get("etat") === "hors-connexion";
      if (horsConnexionForce) this.horsConnexion = true;
      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });

      try {
        this.ligne = JSON.parse(lireMemoireOnglet(CLE_LIGNE_EN_ATTENTE));
      } catch (e) {
        this.ligne = null;
      }
      if (!this.ligne) {
        const casB = parametres.get("cas") === "b";
        this.ligne = {
          reference: "Réf. 0000",
          quantite: 1,
          fournisseurs: casB ? [] : ["Fournisseur 1", "Fournisseur 2"],
        };
      }

      // À l'ouverture, le focus va sur le message (fiche M5).
      this.$nextTick(() => this.$refs.message.focus());
    },

    get casB() {
      return this.ligne.fournisseurs.length === 0;
    },

    get choixPossibles() {
      return this.casB ? FOURNISSEURS_DE_MARC : this.ligne.fournisseurs;
    },

    choisir() {
      if (!this.choix) return;
      const ligne = { reference: this.ligne.reference, quantite: this.ligne.quantite, fournisseur: this.choix };
      if (this.casB) {
        const apprises = lireReferencesApprises();
        apprises[cleReference(ligne.reference)] = this.choix;
        ecrireMemoireOnglet(CLE_REFERENCES_APPRISES, JSON.stringify(apprises));
      }
      ecrireMemoireOnglet(CLE_LIGNES, JSON.stringify(lireLignes().concat(ligne)));
      ecrireMemoireOnglet(CLE_MESSAGE_COMMANDE, "Ligne ajoutée : " + texteLigne(ligne));
      try { sessionStorage.removeItem(CLE_LIGNE_EN_ATTENTE); } catch (e) { /* rien à effacer */ }
      location.href = pageLignes;
    },
  }));
});


// ----- Résumé de la commande : écran M6, avec les fenêtres « Modifier la ligne » et M6b (téléphone) -----
// Page statique : garage, lignes et références retenues viennent de la mémoire de l'onglet (M3 à M5).
// - Date : date du jour du téléphone, jj/mm/aaaa (décision du 09/12, format à valider avec Marc).
// - ✎ : fenêtre « Modifier la ligne » (quantité, fournisseur) ; quantité < 1 → erreur ; enregistrée → « Ligne modifiée : … »,
//   focus sur le ✎ de la ligne. Si la référence avait été retenue en M5 (cas B), le lien est corrigé aussi.
// - Corbeille : fenêtre M6b ; « Supprimer la ligne » → « Ligne supprimée », focus sur le ✎ de la ligne suivante
//   (ou précédente) ; dernière ligne → retour à M4 « liste vide », garage gardé.
// - « + Ajouter une ligne » et « ← » : retour à M4 avec toutes les lignes.
// - « Enregistrer la commande » : la commande passe à M7 (mémoire de l'onglet), les lignes en cours sont vidées.
// - Ouverte sans aucune ligne : renvoie à M4 (il n'y a rien à résumer).
// - État par l'adresse : ?etat=hors-connexion.

const CLE_COMMANDE_ENREGISTREE = "commande.enregistree";

function historiqueCommandesEnregistrees(commande) {
  return commande?.historiqueGarages ?? (commande?.garage ? [{ garage: commande.garage, commandes: 1 }] : []);
}

function dateDuJour() {
  return new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

document.addEventListener("alpine:init", () => {
  Alpine.data("resumeCommande", (pageLignes, pageConfirmation) => ({
    garage: lireMemoireOnglet(CLE_GARAGE_CHOISI) || "Garage A",
    date: dateDuJour(),
    lignes: lireLignes(),
    message: "",
    enregistrement: false,
    edition: { index: -1, reference: "", quantite: "1", fournisseur: "", erreur: false },
    annonceQuantite: "",
    aSupprimer: -1,
    retourFocus: "",
    horsConnexion: !navigator.onLine,

    init() {
      if (this.lignes.length === 0) {
        location.replace(pageLignes);
        return;
      }
      const horsConnexionForce = new URLSearchParams(location.search).get("etat") === "hors-connexion";
      if (horsConnexionForce) this.horsConnexion = true;
      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });
    },

    // Nom accessible des boutons-icônes : la référence, et le numéro de ligne si deux lignes ont la même référence.
    repere(i) {
      const ref = this.lignes[i].reference;
      const doublon = this.lignes.filter((l) => cleReference(l.reference) === cleReference(ref)).length > 1;
      return ref + (doublon ? ", ligne " + (i + 1) : "");
    },

    // Fournisseurs proposés dans la fenêtre : ceux du catalogue qui ont la référence, sinon les trois (comme M5).
    get fournisseursPossibles() {
      return CATALOGUE_FICTIF[cleReference(this.edition.reference)] || FOURNISSEURS_DE_MARC;
    },

    ouvrirModification(i) {
      const ligne = this.lignes[i];
      this.edition = { index: i, reference: ligne.reference, quantite: String(ligne.quantite), fournisseur: ligne.fournisseur, erreur: false };
      this.annonceQuantite = "";
      this.retourFocus = "m6-modifier-" + i;
      this.$refs.dialogueModifier.showModal();
      this.$nextTick(() => this.$refs.titreModifier.focus());
    },

    changerQuantite(pas) {
      const n = ajusterQuantite(this.edition.quantite, pas);
      if (n === null) return;
      this.edition.quantite = String(n);
      this.annonceQuantite = "Quantité : " + n;
    },

    enregistrerLigne() {
      const quantite = lireQuantite(this.edition.quantite);
      this.edition.erreur = !(quantite >= 1);
      if (this.edition.erreur) {
        this.$nextTick(() => this.$refs.quantiteModifier.focus());
        return;
      }
      const i = this.edition.index;
      const ligne = this.lignes[i];
      if (this.edition.fournisseur !== ligne.fournisseur && !CATALOGUE_FICTIF[cleReference(ligne.reference)]) {
        // Référence retenue en M5 (cas B) : le lien référence-fournisseur est corrigé en même temps.
        const apprises = lireReferencesApprises();
        apprises[cleReference(ligne.reference)] = this.edition.fournisseur;
        ecrireMemoireOnglet(CLE_REFERENCES_APPRISES, JSON.stringify(apprises));
      }
      ligne.quantite = quantite;
      ligne.fournisseur = this.edition.fournisseur;
      ecrireMemoireOnglet(CLE_LIGNES, JSON.stringify(this.lignes));
      this.$refs.dialogueModifier.close();
      this.message = "";
      this.$nextTick(() => { this.message = "Ligne modifiée : " + texteLigne(ligne); });
    },

    ouvrirSuppression(i) {
      this.aSupprimer = i;
      this.retourFocus = "m6-supprimer-" + i;
      this.$refs.dialogueSupprimer.showModal();
    },

    supprimer() {
      const i = this.aSupprimer;
      this.lignes.splice(i, 1);
      ecrireMemoireOnglet(CLE_LIGNES, JSON.stringify(this.lignes));
      if (this.lignes.length === 0) {
        // Dernière ligne : la commande est vide, retour à M4 (garage gardé).
        location.href = pageLignes;
        return;
      }
      // Focus sur le ✎ de la ligne suivante, ou de la précédente si c’était la dernière de la liste.
      this.retourFocus = "m6-modifier-" + Math.min(i, this.lignes.length - 1);
      this.$refs.dialogueSupprimer.close();
      this.aSupprimer = -1;
      this.message = "";
      this.$nextTick(() => { this.message = "Ligne supprimée"; });
    },

    // Fermeture d’une fenêtre (Annuler, Échap, retour du téléphone, ou après l’action) :
    // le focus revient sur le bouton prévu par la fiche, même si le toucher ne lui avait pas donné le focus.
    rendreFocus() {
      this.$nextTick(() => {
        const bouton = document.getElementById(this.retourFocus);
        if (bouton) bouton.focus();
      });
    },

    enregistrerCommande() {
      if (this.enregistrement) return;
      const historiqueGarages = historiqueCommandesEnregistrees(lireMemoireDemande(CLE_COMMANDE_ENREGISTREE));
      const historique = historiqueGarages.find((entree) => entree.garage === this.garage);
      if (historique) historique.commandes += 1;
      else historiqueGarages.push({ garage: this.garage, commandes: 1 });
      const commande = { garage: this.garage, date: this.date, lignes: this.lignes, historiqueGarages };
      if (!ecrireMemoireOnglet(CLE_COMMANDE_ENREGISTREE, JSON.stringify(commande))) return;
      ajouterCommandeALaSoiree(commande);
      this.enregistrement = true;
      try {
        sessionStorage.removeItem(CLE_LIGNES);
        sessionStorage.removeItem(CLE_GARAGE_CHOISI);
        sessionStorage.removeItem(CLE_LIGNE_EN_ATTENTE);
      } catch (e) { /* rien à effacer */ }
      // replace : le résumé d’une commande enregistrée ne reste pas dans l’historique (M7 n’a pas de retour vers M6).
      location.replace(pageConfirmation);
    },
  }));
});


// ----- Confirmation d'enregistrement : écran M7 (téléphone) -----
// Page statique : le nombre de lignes vient de la commande gardée par M6 (mémoire de l'onglet) ;
// ouverte seule, la page montre la maquette avec « [n] » (décision du 09/12).
// - État : « Commande synchronisée » avec connexion, sinon « Enregistrée sur le téléphone… » ;
//   le passage hors connexion → connexion est annoncé (zone de statut).
// - À l'ouverture : « Commande enregistrée » est annoncé, puis le focus va sur « + Nouvelle commande ».
// - Bouton retour du téléphone : accueil (M2), comme « Retour à l'accueil » (décision du 07/12).
// - État par l'adresse : ?etat=hors-connexion.

document.addEventListener("alpine:init", () => {
  Alpine.data("confirmationCommande", (pageAccueil) => {
    let commande = null;
    try { commande = JSON.parse(lireMemoireOnglet(CLE_COMMANDE_ENREGISTREE) || "null"); } catch (e) { commande = null; }
    const n = commande && Array.isArray(commande.lignes) ? commande.lignes.length : null;
    return {
      nombre: n === null ? "[n]" : String(n),
      singulier: n === 1,
      horsConnexion: !navigator.onLine,
      afficherMessage: false,

      init() {
        const horsConnexionForce = new URLSearchParams(location.search).get("etat") === "hors-connexion";
        if (horsConnexionForce) this.horsConnexion = true;
        window.addEventListener("offline", () => { this.horsConnexion = true; });
        window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });

        // Retour du téléphone : on ajoute une étape à l'historique ; la quitter mène à l'accueil.
        history.pushState({ m7: true }, "", location.href);
        window.addEventListener("popstate", () => location.replace(pageAccueil));

        // Le message est écrit juste après l'ouverture, dans la zone de statut déjà présente : il est annoncé.
        this.$nextTick(() => {
          this.afficherMessage = true;
          this.$refs.nouvelleCommande.focus();
        });
      },
    };
  });
});


// ----- Demandes de prix : saisie et confirmation (N4 et N5, téléphone) -----

const CLE_BROUILLON_DEMANDE = "demande.brouillon";
const CLE_DEMANDES = "demandes.enregistrees";

function lireMemoireDemande(cle) {
  try {
    return JSON.parse(lireMemoireOnglet(cle));
  } catch (e) {
    return null;
  }
}

function lireDemandes(defaut = []) {
  const demandes = lireMemoireDemande(CLE_DEMANDES);
  return Array.isArray(demandes) ? demandes : defaut;
}

document.addEventListener("alpine:init", () => {
  Alpine.data("saisieDemande", (pageConfirmation) => ({
    garage: lireMemoireOnglet(CLE_GARAGE_DEMANDE) || "Garage A",
    reference: "",
    quantite: "",
    note: "",
    urgente: false,
    erreurContenu: false,
    erreurQuantite: false,
    enregistrement: false,
    annonceQuantite: "",
    horsConnexion: !navigator.onLine,
    horsConnexionForce: new URLSearchParams(location.search).get("etat") === "hors-connexion",

    init() {
      const brouillon = lireMemoireDemande(CLE_BROUILLON_DEMANDE);
      if (brouillon) {
        this.reference = brouillon.reference;
        this.quantite = brouillon.quantite;
        this.note = brouillon.note;
        this.urgente = brouillon.urgente;
      }
      if (this.horsConnexionForce) this.horsConnexion = true;
      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!this.horsConnexionForce) this.horsConnexion = false; });
      this.$nextTick(() => (brouillon?.retourChanger ? this.$refs.changer : this.$refs.reference).focus());
    },

    // Le brouillon est gardé dans l'onglet pour revenir à N4 avec la saisie (fiche N4, « Changer »).
    garderBrouillon(retourChanger = false) {
      const { reference, quantite, note, urgente } = this;
      ecrireMemoireOnglet(CLE_BROUILLON_DEMANDE, JSON.stringify({ reference, quantite, note, urgente, retourChanger }));
    },

    changerQuantite(pas) {
      const quantite = ajusterQuantite(this.quantite, pas);
      if (quantite === null) return;
      this.quantite = quantite === 0 ? "" : String(quantite);
      this.annonceQuantite = quantite === 0 ? "Quantité non précisée." : "Quantité : " + quantite;
      this.erreurQuantite = false;
    },

    enregistrer() {
      if (this.enregistrement) return;
      const reference = this.reference.trim();
      const note = this.note.trim();
      const quantite = lireQuantite(this.quantite);
      this.erreurContenu = !reference && !note;
      this.erreurQuantite = this.quantite.trim() !== "" && !(quantite >= 1);
      if (this.erreurContenu || this.erreurQuantite) {
        this.$nextTick(() => (this.erreurContenu ? this.$refs.reference : this.$refs.quantite).focus());
        return;
      }

      const demande = {
        garage: this.garage,
        reference,
        quantite,
        note,
        urgente: this.urgente,
        date: new Date().toISOString(),
        statut: "À traiter",
      };
      ecrireMemoireOnglet(CLE_DEMANDES, JSON.stringify(lireDemandes().concat(demande)));
      this.enregistrement = true;
      sessionStorage.removeItem(CLE_BROUILLON_DEMANDE);
      sessionStorage.removeItem(CLE_GARAGE_DEMANDE);
      location.replace(pageConfirmation + (this.horsConnexionForce ? "?etat=hors-connexion" : ""));
    },
  }));
});

// L'état de synchronisation de la maquette suit la connexion, comme en M7.
document.addEventListener("alpine:init", () => {
  Alpine.data("confirmationDemande", (pageAccueil) => ({
    demande: lireDemandes().at(-1) || { garage: "Garage A", statut: "À traiter", reference: "Réf. 0000", urgente: false },
    horsConnexion: !navigator.onLine,
    afficherMessage: false,

    init() {
      const horsConnexionForce = new URLSearchParams(location.search).get("etat") === "hors-connexion";
      if (horsConnexionForce) this.horsConnexion = true;
      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });

      history.pushState({ n5: true }, "", location.href);
      window.addEventListener("popstate", () => location.replace(pageAccueil));
      this.$nextTick(() => {
        this.afficherMessage = true;
        this.$refs.nouvelleDemande.focus();
      });
    },
  }));
});


// ----- Suivi des demandes de prix : liste T1 et son état vide T5 -----
// La liste commence vide (décision du 11/12). Les lignes de la maquette ne servent qu'aux états (?etat=…)
// et aux pages T2 à T4 ouvertes sans passer par la liste (sommaire).
const DEMANDES_MAQUETTE = [
  { garage: "Garage B", reference: "0000", quantite: "[n]", urgente: true, statut: "À traiter", dateMaquette: "[date la plus ancienne]" },
  { garage: "Garage A", reference: "", quantite: "[n]", urgente: true, statut: "À traiter" },
  { garage: "Garage C", reference: "0000", quantite: "[n]", statut: "À traiter" },
  { garage: "Garage A", reference: "0000", quantite: "[n]", statut: "À traiter", dateMaquette: "[date la plus récente]" },
  { garage: "Garage D", reference: "0000", quantite: "[n]", statut: "Répondue", dateMaquette: "[date la plus récente]" },
  { garage: "Garage B", reference: "0000", quantite: "[n]", statut: "Répondue" },
];

const FORMAT_DATE_DEMANDE = new Intl.DateTimeFormat("fr-FR");
const CLE_DEMANDES_MAQUETTE = "demandes.maquette";
const CLE_CONFIRMATION_REPONSE = "demande.reponse.confirmation";

function lireDemandesMaquette() {
  const demandes = lireMemoireDemande(CLE_DEMANDES_MAQUETTE);
  return Array.isArray(demandes) ? demandes : DEMANDES_MAQUETTE;
}

function cheminDemande(page, { indexDemande, exemple }, horsConnexionForce = false) {
  const parametres = new URLSearchParams({ [exemple ? "exemple" : "demande"]: indexDemande });
  if (horsConnexionForce) parametres.set("etat", "hors-connexion");
  return `${page}?${parametres}`;
}

document.addEventListener("alpine:init", () => {
  Alpine.data("listeDemandes", () => {
    const etat = new URLSearchParams(location.search).get("etat");
    const horsConnexionForce = etat === "hors-connexion";
    const maquette = etatDemande() ? lireDemandesMaquette() : lireMemoireDemande(CLE_DEMANDES_MAQUETTE) ?? [];
    const demandes = lireDemandes(maquette);
    const exemple = demandes === maquette;
    // Garder la position d'origine, avant les filtres et le tri de la liste.
    const demandesAvecIndex = demandes.map((demande, indexDemande) => ({ ...demande, indexDemande, exemple }));
    const onglets = [
      { statut: "À traiter", libelle: "À traiter", prefixe: "Demandée le", champDate: "date", sens: 1, vide: "Aucune demande à traiter" },
      { statut: "Répondue", libelle: "Répondues", prefixe: "Répondue le", champDate: "date_reponse", sens: -1, vide: "Aucune demande répondue." },
      { statut: "Non disponible", libelle: "Non disponibles", prefixe: "Marquée non disponible le", champDate: "date_reponse", sens: -1, vide: "Aucune demande non disponible." },
    ].map((onglet, index) => {
      const aTraiter = index === 0;
      const videForce = (etat === "tout-est-traite" && aTraiter)
        || (etat === "repondues-vides" && onglet.statut === "Répondue");
      const lignes = (videForce ? [] : demandesAvecIndex)
        .filter((demande) => demande?.statut === onglet.statut)
        .map((demande) => ({ ...demande, dateTri: Date.parse(demande[onglet.champDate]) }))
        .sort((a, b) => {
          const ordreUrgence = aTraiter ? Number(Boolean(b.urgente)) - Number(Boolean(a.urgente)) : 0;
          if (ordreUrgence) return ordreUrgence;
          const dateAbsenteA = Number(!Number.isFinite(a.dateTri));
          const dateAbsenteB = Number(!Number.isFinite(b.dateTri));
          return dateAbsenteA - dateAbsenteB || (a.dateTri - b.dateTri) * onglet.sens;
        });
      const compteur = exemple && lignes.length ? "[n]" : lignes.length;
      return { ...onglet, lignes, libelle: aTraiter ? `À traiter (${compteur})` : onglet.libelle };
    });

    return {
      onglets,
      // Sans aucune demande enregistrée, on ne dit pas qu'elles ont toutes reçu une réponse.
      aucuneDemande: demandes.length === 0,
      actif: etat === "repondues-vides" ? 1 : 0,
      horsConnexion: horsConnexionForce || !navigator.onLine,
      annonce: "",
      confirmationReponse: "",

      lienDetail(demande) {
        return cheminDemande("t2-detail-d-une-demande.html", demande, horsConnexionForce);
      },

      init() {
        const confirmation = lireMemoireOnglet(CLE_CONFIRMATION_REPONSE);
        if (confirmation) {
          sessionStorage.removeItem(CLE_CONFIRMATION_REPONSE);
          this.confirmationReponse = confirmation;
        }
        // Le texte est posé après l'affichage : une zone d'annonce déjà remplie au chargement n'est pas lue.
        this.$nextTick(() => {
          this.placerFocus();
          this.annoncerVide(this.confirmationReponse);
        });
        this.$watch("actif", () => this.annoncerVide());
      },

      // Onglet vide annoncé (fiche T1) ; pour « À traiter », tout le bloc de fin T5 (fiche T5).
      annoncerVide(confirmation = "") {
        const onglet = this.onglets[this.actif];
        let etatVide = "";
        if (!onglet.lignes.length) {
          etatVide = this.actif === 0 && !this.aucuneDemande
            ? onglet.vide + ". Toutes vos demandes ont reçu une réponse. Les demandes traitées restent dans « Répondues » et « Non disponibles »."
            : onglet.vide;
        }
        this.annonce = [confirmation, etatVide].filter(Boolean).join(" ");
      },

      connexionRetablie() {
        if (!horsConnexionForce) this.horsConnexion = false;
      },

      placerFocus() {
        const bouton = this.$refs.onglets.querySelectorAll('[role="tab"]')[this.actif];
        bouton.focus({ preventScroll: true });
        bouton.scrollIntoView({ block: "nearest", inline: "nearest" });
      },

      changerOnglet(decalage) {
        this.actif = (this.actif + decalage + this.onglets.length) % this.onglets.length;
        this.$nextTick(() => this.placerFocus());
      },

      texteDate(demande, onglet) {
        const date = Number.isFinite(demande.dateTri) ? FORMAT_DATE_DEMANDE.format(demande.dateTri) : demande.dateMaquette ?? "[date]";
        return `${onglet.prefixe} ${date}`;
      },
    };
  });
});


// ----- Suivi des demandes de prix : détail T2 -----
function lireSelectionDemande(parametres) {
  const exemple = !parametres.has("demande");
  const demandes = exemple ? lireDemandesMaquette() : lireDemandes();
  const index = parametres.get(exemple ? "exemple" : "demande");
  const indexDemande = index === null && exemple
    ? DEMANDES_MAQUETTE.findIndex((demande) => demande.garage === "Garage A" && demande.reference)
    : /^\d+$/.test(index ?? "") ? Number(index) : -1;
  return { indexDemande, exemple, demande: demandes[indexDemande] };
}

function cleCoordonneesGarage(garage) {
  return `garage.coordonnees.${garage}`;
}

function lireCoordonneesGarage(garage) {
  const fiche = trouverFicheGarage(garage);
  if (fiche?.retire) return {};
  return fiche?.coordonnees ?? lireMemoireDemande(cleCoordonneesGarage(fiche?.nom ?? garage)) ?? {};
}

function numeroPourAppel(telephone) {
  const numero = (telephone ?? "").replace(/[ .-]/g, "");
  return /^\+?\d+$/.test(numero) ? numero : "";
}

function datePourDetail(date) {
  const instant = Date.parse(date);
  return Number.isFinite(instant) ? FORMAT_DATE_DEMANDE.format(instant) : "[date]";
}

function notePourDemande(demande, exemple) {
  return demande?.note ?? (exemple && demande?.garage === "Garage A"
    ? "Plaquettes avant, le garagiste rappelle pour le modèle exact." : "");
}

document.addEventListener("alpine:init", () => {
  Alpine.data("detailDemande", () => {
    const parametres = new URLSearchParams(location.search);
    const horsConnexionForce = parametres.get("etat") === "hors-connexion";
    const selection = lireSelectionDemande(parametres);
    const { demande, exemple } = selection;
    const garage = demande ? trouverFicheGarage(demande.garage) : null;
    const coordonnees = demande ? lireCoordonneesGarage(demande.garage) : {};
    const telephone = numeroPourAppel(coordonnees.telephone);
    const objet = demande?.reference ? `Demande de prix · Réf. ${demande.reference}` : "Demande de prix";
    const statutReponse = demande?.statutReponse ?? demande?.statut;
    return {
      demande,
      dateDemande: datePourDetail(demande?.date),
      note: notePourDemande(demande, exemple),
      telephone: telephone ? `tel:${telephone}` : "",
      email: coordonnees.email ? `mailto:${encodeURIComponent(coordonnees.email).replace("%40", "@")}?subject=${encodeURIComponent(objet)}` : "",
      peutAjouterCoordonnees: Boolean(garage && !garage.retire),
      statutReponse,
      dateReponse: datePourDetail(demande?.date_reponse),
      prixReponse: demande?.prix_donne ?? (exemple ? "[prix]" : null),
      horsConnexion: horsConnexionForce || !navigator.onLine,
      message: "",
      lienReponse: cheminDemande("t3-enregistrer-la-reponse.html", selection, horsConnexionForce),
      lienModification: cheminDemande("t4-completer-ou-modifier.html", selection, horsConnexionForce),
      lienCoordonnees: cheminDemande("m3b-ajouter-un-nouveau-garage.html", selection, horsConnexionForce) + "&depuis=t2",

      init() {
        if (!this.demande) {
          location.replace("t1-liste-des-demandes.html");
          return;
        }
        this.$nextTick(() => {
          if (parametres.get("modification") === "enregistree" && this.demande.statut === "À traiter") {
            this.message = "Demande modifiée.";
            this.$refs.modifier.focus();
            parametres.delete("modification");
          } else {
            this.$refs.titre.focus();
          }
          if (parametres.get("coordonnees") === "ajoutees" && (this.telephone || this.email)) {
            this.message = "Coordonnées ajoutées.";
            parametres.delete("coordonnees");
          }
          if (parametres.toString() !== location.search.slice(1)) history.replaceState(history.state, "", `?${parametres}`);
        });
      },

      connexionRetablie() {
        if (!horsConnexionForce) this.horsConnexion = false;
      },

      remettreATraiter() {
        if (this.demande.statut === "À traiter") return;
        const demandes = (exemple ? lireDemandesMaquette() : lireDemandes()).slice();
        const actuelle = demandes[selection.indexDemande];
        if (!actuelle || actuelle.statut === "À traiter") return;
        const modifiee = { ...actuelle, statutReponse: actuelle.statut, statut: "À traiter" };
        if (exemple) delete modifiee.dateMaquette;
        demandes[selection.indexDemande] = modifiee;
        if (!ecrireMemoireOnglet(exemple ? CLE_DEMANDES_MAQUETTE : CLE_DEMANDES, JSON.stringify(demandes))) return;
        this.demande = modifiee;
        this.message = "Demande remise à traiter.";
        this.$nextTick(() => this.$refs.titre.focus());
      },
    };
  });
});


// ----- Suivi des demandes de prix : enregistrement de la réponse T3 -----
document.addEventListener("alpine:init", () => {
  Alpine.data("enregistrementReponse", () => {
    const parametres = new URLSearchParams(location.search);
    const horsConnexionForce = parametres.get("etat") === "hors-connexion";
    const selection = lireSelectionDemande(parametres);
    const { demande, exemple, indexDemande } = selection;
    const liste = "t1-liste-des-demandes.html" + (horsConnexionForce ? "?etat=hors-connexion" : "");

    return {
      demande,
      retour: cheminDemande("t2-detail-d-une-demande.html", selection, horsConnexionForce),
      reponse: "",
      prix: "",
      erreurPrix: false,
      enregistrement: false,

      init() {
        if (!this.demande) {
          location.replace(liste);
        } else if (this.demande.statut !== "À traiter") {
          location.replace(this.retour);
        } else {
          this.$nextTick(() => this.$refs.disponible.focus());
        }
      },

      get libelleEnregistrement() {
        return this.reponse ? `Enregistrer · statut « ${this.reponse} »` : "Enregistrer la réponse";
      },

      enregistrer() {
        if (this.enregistrement || !["Répondue", "Non disponible"].includes(this.reponse)) return;
        const disponible = this.reponse === "Répondue";
        const prix = this.prix.trim();
        this.erreurPrix = disponible && !prix;
        if (this.erreurPrix) {
          this.$nextTick(() => this.$refs.prix.focus());
          return;
        }

        const demandes = (exemple ? lireDemandesMaquette() : lireDemandes()).slice();
        const actuelle = demandes[indexDemande];
        if (!actuelle || actuelle.statut !== "À traiter") {
          location.replace(actuelle ? this.retour : liste);
          return;
        }
        const modifiee = {
          ...actuelle,
          statut: this.reponse,
          date_reponse: new Date().toISOString(),
          // Point ou virgule acceptés à la saisie ; le prix est gardé et affiché avec une virgule (choix de Jimmy du 09/12).
          prix_donne: disponible ? prix.replaceAll(".", ",") : null,
        };
        delete modifiee.statutReponse;
        demandes[indexDemande] = modifiee;
        if (!ecrireMemoireOnglet(exemple ? CLE_DEMANDES_MAQUETTE : CLE_DEMANDES, JSON.stringify(demandes))) return;
        this.enregistrement = true;
        ecrireMemoireOnglet(CLE_CONFIRMATION_REPONSE, `Réponse enregistrée : ${actuelle.garage} · statut « ${modifiee.statut} ».`);
        location.replace(liste);
      },
    };
  });
});


// ----- Suivi des demandes de prix : modification T4 -----
const CLE_BROUILLON_MODIFICATION_DEMANDE = "demande.modification.brouillon";

document.addEventListener("alpine:init", () => {
  Alpine.data("modificationDemande", () => {
    const parametres = new URLSearchParams(location.search);
    const horsConnexionForce = parametres.get("etat") === "hors-connexion";
    const selection = lireSelectionDemande(parametres);
    const { demande, exemple, indexDemande } = selection;
    const brouillon = parametres.get("retour") === "garage" ? lireMemoireDemande(CLE_BROUILLON_MODIFICATION_DEMANDE) : null;
    const reprise = brouillon?.indexDemande === indexDemande && brouillon.exemple === exemple;
    // « [n] » repère une quantité dans la maquette. Seul un nombre déjà renseigné préremplit le champ.
    const quantiteExistante = lireQuantite(String(demande?.quantite ?? ""));

    return {
      demande,
      garage: (reprise && lireMemoireOnglet(CLE_GARAGE_MODIFICATION_DEMANDE)) || demande?.garage,
      reference: reprise ? brouillon.reference : demande?.reference ?? "",
      quantite: reprise ? brouillon.quantite : quantiteExistante > 0 ? String(quantiteExistante) : "",
      note: reprise ? brouillon.note : notePourDemande(demande, exemple),
      urgente: reprise ? brouillon.urgente : Boolean(demande?.urgente),
      erreurContenu: false,
      enregistrement: false,
      annonceQuantite: "",
      retour: cheminDemande("t2-detail-d-une-demande.html", selection, horsConnexionForce),
      changer: cheminDemande("n3-choisir-le-garage-demande.html", selection, horsConnexionForce) + "&depuis=t4",

      init() {
        if (!this.demande) {
          location.replace("t1-liste-des-demandes.html");
        } else if (this.demande.statut !== "À traiter") {
          location.replace(this.retour);
        } else {
          this.$nextTick(() => (reprise ? this.$refs.changer : this.reference.trim() ? this.$refs.titre : this.$refs.reference).focus());
        }
      },

      garderBrouillon(evenement) {
        const { reference, quantite, note, urgente } = this;
        const garageGarde = ecrireMemoireOnglet(CLE_GARAGE_MODIFICATION_DEMANDE, this.garage);
        const brouillonGarde = garageGarde && ecrireMemoireOnglet(CLE_BROUILLON_MODIFICATION_DEMANDE,
          JSON.stringify({ indexDemande, exemple, reference, quantite, note, urgente }));
        if (!brouillonGarde) evenement.preventDefault();
      },

      effacerBrouillon() {
        try {
          sessionStorage.removeItem(CLE_BROUILLON_MODIFICATION_DEMANDE);
          sessionStorage.removeItem(CLE_GARAGE_MODIFICATION_DEMANDE);
        } catch (e) { /* rien à effacer si la mémoire est indisponible */ }
      },

      changerQuantite(pas) {
        const quantite = ajusterQuantite(this.quantite, pas);
        if (quantite === null) return;
        this.quantite = quantite ? String(quantite) : "";
        this.annonceQuantite = quantite ? "Quantité : " + quantite : "Quantité non précisée.";
        afficherErreurChamp(this.$refs.quantite, "");
      },

      enregistrer() {
        if (this.enregistrement) return;
        const reference = this.reference.trim();
        const note = this.note.trim();
        const quantite = lireQuantite(this.quantite);
        // La validation commune contrôle le minimum. Comme dans N4, la quantité doit aussi tenir dans un entier sûr.
        if (this.quantite.trim() && quantite === null) {
          afficherErreurChamp(this.$refs.quantite, "Quantité : indiquez au moins 1.");
          this.$refs.quantite.focus();
          return;
        }
        this.erreurContenu = !reference && !note;
        if (this.erreurContenu) {
          this.$nextTick(() => this.$refs.reference.focus());
          return;
        }

        const demandes = (exemple ? lireDemandesMaquette() : lireDemandes()).slice();
        const actuelle = demandes[indexDemande];
        if (!actuelle || actuelle.statut !== "À traiter") {
          this.effacerBrouillon();
          location.replace(actuelle ? this.retour : "t1-liste-des-demandes.html");
          return;
        }
        demandes[indexDemande] = { ...actuelle, garage: this.garage, reference, quantite, note, urgente: this.urgente };
        if (!ecrireMemoireOnglet(exemple ? CLE_DEMANDES_MAQUETTE : CLE_DEMANDES, JSON.stringify(demandes))) return;
        this.enregistrement = true;
        this.effacerBrouillon();
        location.replace(this.retour + "&modification=enregistree");
      },
    };
  });
});


// ----- Soirée sur le PC : jeu de lignes fictives partagé par D1 à D4 (décision du 09/12) -----
// Page statique : pas encore de base de données. Les lignes « à saisir » de la soirée sont gardées dans
// la mémoire partagée entre les fenêtres (clé « soiree.lignes ») ; au premier passage, il n'y en a aucune (décision du 11/12).
// Le jeu ci-dessous ne sert qu'aux pages ouvertes avec un état (?etat=…), pour voir les maquettes.
// Les commandes enregistrées en M6 s'y ajoutent (décision du 10/12), même depuis une autre fenêtre du navigateur (décision du 11/12).
// Champs : id, garage, reference, quantite, fournisseur, avant (true = ligne d'avant aujourd'hui),
// statut (« a-saisir » ou « saisie »), deM6 (true = ligne d'une commande enregistrée en M6). Données fictives, à remplacer au branchement aux données.
const CLE_LIGNES_SOIREE = "soiree.lignes";
const LIGNES_FICTIVES_SOIREE = [
  { id: 1, garage: "Garage A", reference: "a01", quantite: 2, fournisseur: "Fournisseur 1", avant: true,  statut: "a-saisir" },
  { id: 2, garage: "Garage A", reference: "ab01", quantite: 1, fournisseur: "Fournisseur 1", avant: false, statut: "a-saisir" },
  { id: 3, garage: "Garage B", reference: "a01", quantite: 4, fournisseur: "Fournisseur 1", avant: false, statut: "a-saisir" },
  { id: 4, garage: "Garage C", reference: "ab01", quantite: 1, fournisseur: "Fournisseur 2", avant: false, statut: "a-saisir" },
  { id: 5, garage: "Garage D", reference: "b01", quantite: 3, fournisseur: "Fournisseur 2", avant: false, statut: "a-saisir" },
  { id: 6, garage: "Garage B", reference: "c01", quantite: 1, fournisseur: "Fournisseur 3", avant: false, statut: "a-saisir" },
  { id: 7, garage: "Garage C", reference: "c02", quantite: 2, fournisseur: "Fournisseur 3", avant: false, statut: "saisie" },
];

// Vrai quand l'adresse demande un état (?etat=…) : seul cas où les exemples des maquettes s'affichent.
function etatDemande() {
  return new URLSearchParams(location.search).has("etat");
}

function lireLignesSoiree() {
  try {
    const texte = lireMemoireOnglet(CLE_LIGNES_SOIREE);
    if (texte) return JSON.parse(texte);
  } catch (e) { /* mémoire indisponible : on repart de zéro */ }
  return etatDemande() ? LIGNES_FICTIVES_SOIREE.map((l) => ({ ...l })) : [];
}

function ecrireLignesSoiree(lignes) {
  ecrireMemoireOnglet(CLE_LIGNES_SOIREE, JSON.stringify(lignes));
}

// Appelée par M6 : les lignes de la commande enregistrée sont à saisir le soir.
function ajouterCommandeALaSoiree(commande) {
  // Sans les exemples, même si l'adresse demande un état.
  const soiree = lireMemoireDemande(CLE_LIGNES_SOIREE) ?? [];
  const dernierId = Math.max(0, ...soiree.map((l) => l.id));
  const ajouts = commande.lignes.map((ligne, i) => ({
    id: dernierId + 1 + i,
    garage: commande.garage,
    reference: ligne.reference,
    quantite: ligne.quantite,
    fournisseur: ligne.fournisseur,
    avant: false,
    statut: "a-saisir",
    deM6: true,
  }));
  ecrireLignesSoiree([...soiree, ...ajouts]);
}

// ----- Garages : répertoire G1, modification et effacement sur PC -----
// Les repères imprimés dans la maquette ne sont pas des coordonnées utilisables.
const COORDONNEES_MAQUETTE_GARAGES = {
  "Garage A": { adresse: "[adresse]", telephone: "[téléphone]", email: "[email]" },
  "Garage B": { adresse: "[adresse]" },
  "Garage C": { telephone: "[téléphone]", email: "[email]" },
  "Garage D": { adresse: "[adresse]", telephone: "[téléphone]" },
};

function lireGaragesPC() {
  const demandesEnregistrees = lireDemandes(null);
  const demandes = demandesEnregistrees ?? lireMemoireDemande(CLE_DEMANDES_MAQUETTE) ?? [];
  const lignesSoiree = lireLignesSoiree();
  const commandes = historiqueCommandesEnregistrees(lireMemoireDemande(CLE_COMMANDE_ENREGISTREE));
  return lireRepertoireGarages().filter((garage) => !garage.retire).map((garage) => {
    const noms = nomsGarage(garage);
    const nbDemandes = demandes.filter((demande) => noms.includes(demande?.garage)).length;
    const nbCommandes = commandes.filter((commande) => noms.includes(commande.garage))
      .reduce((total, commande) => total + commande.commandes, 0);
    // Lignes d'exemple du soir : sans identifiant de commande, leur nombre reste « [n] ».
    // Les lignes venues de M6 sont déjà comptées dans les commandes enregistrées.
    const lignesDuSoir = lignesSoiree.some((ligne) => !ligne.deM6 && noms.includes(ligne.garage));
    const historique = [
      lignesDuSoir ? "[n] commandes" : nbCommandes && accorder(nbCommandes, "commande", "commandes"),
      nbDemandes && (demandesEnregistrees ? accorder(nbDemandes, "demande", "demandes") : "[n] demandes"),
    ].filter(Boolean).join(" · ");
    const coordonnees = lireCoordonneesGarage(garage.nom);
    const exemples = garage.coordonnees === undefined && !Object.keys(coordonnees).length
      ? COORDONNEES_MAQUETTE_GARAGES[garage.identifiant] ?? {} : {};
    return { ...garage, coordonnees, tableau: { ...exemples, ...coordonnees }, historique };
  }).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
}

document.addEventListener("alpine:init", () => {
  Alpine.data("gestionGarages", () => ({
    garages: new URLSearchParams(location.search).get("etat") === "aucun-garage" ? [] : lireGaragesPC(),
    selection: null,
    edition: {},
    message: "",
    retourFocus: "",

    init() {
      this.$nextTick(() => this.$refs.titre.focus());
    },

    idAction(action, garage) {
      return `g1-${action}-${encodeURIComponent(garage.identifiant)}`;
    },

    rendreFocus() {
      this.$nextTick(() => (document.getElementById(this.retourFocus) || this.$refs.titre).focus());
    },

    ouvrirModification(garage) {
      this.selection = garage;
      this.retourFocus = this.idAction("modifier", garage);
      const { adresse = "", telephone = "", email = "" } = garage.coordonnees;
      this.edition = { nom: garage.nom, adresse, telephone, email };
      for (const champ of this.$refs.dialogueModifier.querySelectorAll("input")) afficherErreurChamp(champ, "");
      this.$nextTick(() => {
        this.$refs.dialogueModifier.showModal();
        this.$refs.nom.focus();
      });
    },

    enregistrer() {
      const repertoire = lireRepertoireGarages();
      const garage = repertoire.find((g) => g.identifiant === this.selection.identifiant && !g.retire);
      if (!garage) return;
      const nom = this.edition.nom.trim();
      const existant = trouverFicheGarage(nom, repertoire);
      if (existant && existant !== garage) {
        afficherErreurChamp(this.$refs.nom, `Un garage porte déjà ce nom : ${existant.nom}.`);
        this.$refs.nom.focus();
        return;
      }
      const anciensNoms = nomsGarage(garage);
      garage.nom = nom;
      garage.anciensNoms = anciensNoms.filter((ancien) => ancien !== nom);
      garage.coordonnees = {
        adresse: this.edition.adresse.trim(),
        telephone: this.edition.telephone.trim(),
        email: this.edition.email.trim(),
      };
      if (!ecrireMemoireOnglet(CLE_REPERTOIRE_GARAGES, JSON.stringify(repertoire))) return;
      nettoyerAnciennesCoordonnees(garage);
      this.garages = lireGaragesPC();
      this.$refs.dialogueModifier.close();
      this.annoncer(`Garage modifié : ${nom}`);
    },

    ouvrirSuppression(garage) {
      this.selection = garage;
      this.retourFocus = this.idAction("supprimer", garage);
      this.$nextTick(() => this.$refs.dialogueSupprimer.showModal());
    },

    supprimer() {
      const garages = lireGaragesPC();
      const position = garages.findIndex((g) => g.identifiant === this.selection.identifiant);
      const actuelle = garages[position];
      if (!actuelle) return;
      if (Boolean(actuelle.historique) !== Boolean(this.selection.historique)) {
        this.selection = actuelle;
        this.$refs.annulerSuppression.focus();
        return;
      }
      const repertoire = lireRepertoireGarages();
      const garage = repertoire.find((g) => g.identifiant === actuelle.identifiant);
      const effacement = Boolean(actuelle.historique);
      const suivant = effacement ? repertoire : repertoire.filter((g) => g !== garage);
      if (effacement) {
        garage.retire = true;
        delete garage.coordonnees;
      }
      if (!ecrireMemoireOnglet(CLE_REPERTOIRE_GARAGES, JSON.stringify(suivant))) return;
      nettoyerAnciennesCoordonnees(garage);
      this.garages = lireGaragesPC();
      const voisin = this.garages[Math.min(position, this.garages.length - 1)];
      this.retourFocus = voisin ? this.idAction("modifier", voisin) : "";
      this.$refs.dialogueSupprimer.close();
      this.annoncer(`${effacement ? "Coordonnées effacées" : "Garage supprimé"} : ${garage.nom}`);
    },

    annoncer(message) {
      this.message = "";
      this.$nextTick(() => { this.message = message; });
    },
  }));
});

// « 1 ligne », « 0 ligne », « 3 lignes » : singulier pour 0 et 1, comme la maquette (« 0 ligne à saisir »).
function accorder(n, singulier, pluriel) {
  return n + " " + (n <= 1 ? singulier : pluriel);
}


// ----- Récapitulatif du soir : écran D1 (PC) -----
// - Une carte par fournisseur, ordre fixe (Fournisseur 1, 2, 3) : lignes à saisir, garages, « dont [n] d'avant aujourd'hui ».
// - Avancement : « Lignes saisies : [n] sur [n] » + barre (masquée aux lecteurs d'écran, le texte dit tout).
// - Aucune ligne du tout : « Rien à saisir ce soir. » sans barre ni cartes.
// - Toutes les lignes saisies après une soirée de saisie : D4.
// - À l'ouverture : focus sur le titre ; en revenant de D2 (?depuis=1, 2 ou 3) : focus sur le « Ouvrir » de la carte.
// - États par l'adresse : ?etat=hors-connexion | pas-synchronise | rien-a-saisir | en-cours.

document.addEventListener("alpine:init", () => {
  Alpine.data("recapitulatifSoir", (pageDetail, pageFin) => ({
    lignes: lireLignesSoiree(),
    horsConnexion: !navigator.onLine,
    pasSynchronise: false,

    init() {
      const parametres = new URLSearchParams(location.search);
      const etat = parametres.get("etat");
      const horsConnexionForce = etat === "hors-connexion";
      if (horsConnexionForce) this.horsConnexion = true;
      if (etat === "pas-synchronise") this.pasSynchronise = true;
      if (etat === "rien-a-saisir") this.lignes = [];
      if (etat === "en-cours") {
        this.lignes = this.lignes.map((l) => (l.fournisseur === "Fournisseur 2" ? { ...l, statut: "saisie" } : l));
      }
      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });

      if (this.lignes.length > 0 && this.lignesSaisies === this.lignes.length) {
        location.replace(pageFin);
        return;
      }

      const depuis = parametres.get("depuis");
      this.$nextTick(() => {
        const bouton = depuis && document.getElementById("d1-ouvrir-" + depuis);
        (bouton || this.$refs.titre).focus();
      });
    },

    get lignesSaisies() {
      return this.lignes.filter((l) => l.statut === "saisie").length;
    },

    get cartes() {
      return FOURNISSEURS_DE_MARC.map((fournisseur, i) => {
        const aSaisir = this.lignes.filter((l) => l.fournisseur === fournisseur && l.statut === "a-saisir");
        const garages = new Set(aSaisir.map((l) => l.garage)).size;
        const avant = aSaisir.filter((l) => l.avant).length;
        return {
          numero: i + 1,
          fournisseur,
          lignes: accorder(aSaisir.length, "ligne à saisir", "lignes à saisir"),
          garages: aSaisir.length > 0 ? accorder(garages, "garage", "garages") : "",
          avant: avant > 0 ? "dont " + avant + " d'avant aujourd'hui" : "",
          lien: pageDetail + "?fournisseur=" + (i + 1),
        };
      });
    },
  }));
});


// ----- Détail d'un fournisseur : écran D2 (PC) -----
// Fournisseur choisi par l'adresse : ?fournisseur=1, 2 ou 3 (1 par défaut). Lignes : jeu fictif de la soirée et commandes de M6.
// - Ordre : « À saisir » d'abord, par garage puis par date (les plus anciennes d'abord) ; « Saisie » ensuite, même ordre.
// - Date : date du jour pour les lignes du jour ; « [date] (avant aujourd'hui) » pour les autres (décision du 09/12).
// - Réf. fournisseur : la référence fictive de la ligne, en attendant le vrai catalogue (décision du 09/12).
// - « Tout sélectionner » ne coche que les lignes « À saisir » ; état mixte quand une partie est cochée.
// - « Marquer comme saisies » : message annoncé, focus dessus ; plus rien à saisir → message d'écran + « Retour au récapitulatif ».
// - « Remettre à saisir » : immédiat, message annoncé, focus sur la case de la ligne.
// - Hors connexion : encart de D1, les actions restent possibles (décision du 09/12, à valider avec Marc).
// - « ✎ Modifier » et « Supprimer » : fenêtres D3, dans cette page (voir plus bas).
// - État par l'adresse : ?etat=hors-connexion.

document.addEventListener("alpine:init", () => {
  Alpine.data("detailFournisseur", (pageRecap) => {
    const numero = Math.min(3, Math.max(1, parseInt(new URLSearchParams(location.search).get("fournisseur"), 10) || 1));
    return {
      numero,
      fournisseur: FOURNISSEURS_DE_MARC[numero - 1],
      toutes: lireLignesSoiree(),
      dernierIdLu: Math.max(0, ...lireLignesSoiree().map(({ id }) => id)),
      coches: [],
      message: "",
      termine: false,
      horsConnexion: !navigator.onLine,
      dateDuJour: dateDuJour(),

      init() {
        const horsConnexionForce = new URLSearchParams(location.search).get("etat") === "hors-connexion";
        if (horsConnexionForce) this.horsConnexion = true;
        window.addEventListener("offline", () => { this.horsConnexion = true; });
        window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });
        this.termine = this.lignes.length > 0 && this.aSaisir.length === 0;
        this.$nextTick(() => this.$refs.titre.focus());
        // Synchronise l'état mixte de « Tout sélectionner » (pas d'attribut HTML pour lui).
        this.$watch("coches", () => this.majToutSelectionner());
      },

      get lienRecap() {
        return pageRecap + "?depuis=" + this.numero;
      },

      get lignes() {
        const ordre = (a, b) => a.garage.localeCompare(b.garage, "fr") || (b.avant - a.avant) || (a.id - b.id);
        const miennes = this.toutes.filter((l) => l.fournisseur === this.fournisseur);
        return [
          ...miennes.filter((l) => l.statut === "a-saisir").sort(ordre),
          ...miennes.filter((l) => l.statut === "saisie").sort(ordre),
        ];
      },

      get aSaisir() {
        return this.lignes.filter((l) => l.statut === "a-saisir");
      },

      get compteurASaisir() {
        return accorder(this.aSaisir.length, "ligne à saisir", "lignes à saisir");
      },

      get compteurSelection() {
        return accorder(this.coches.length, "ligne sélectionnée", "lignes sélectionnées");
      },

      date(l) {
        return l.avant ? "[date] (avant aujourd'hui)" : this.dateDuJour;
      },

      repere(l) {
        return l.garage + " · " + l.reference;
      },

      majToutSelectionner() {
        const caseTout = this.$refs.toutSelectionner;
        if (!caseTout) return;
        const n = this.coches.length;
        caseTout.checked = n > 0 && n === this.aSaisir.length;
        caseTout.indeterminate = n > 0 && n < this.aSaisir.length;
      },

      basculerTout(coche) {
        this.coches = coche ? this.aSaisir.map((l) => l.id) : [];
      },

      enregistrer() {
        // Une commande a pu arriver de la fenêtre mobile depuis l'ouverture : ses lignes sont gardées.
        const arrivees = (lireMemoireDemande(CLE_LIGNES_SOIREE) ?? []).filter(({ id }) => id > this.dernierIdLu);
        if (arrivees.length) {
          this.toutes = this.toutes.concat(arrivees);
          this.dernierIdLu = Math.max(...arrivees.map(({ id }) => id));
        }
        ecrireLignesSoiree(this.toutes);
        majChrono(this.toutes);
      },

      marquerSaisies() {
        if (this.coches.length === 0) return;
        const n = this.coches.length;
        this.toutes.forEach((l) => { if (this.coches.includes(l.id)) l.statut = "saisie"; });
        this.coches = [];
        this.enregistrer();
        this.message = "";
        if (this.aSaisir.length === 0) {
          this.termine = true;
          this.$nextTick(() => {
            const termine = document.querySelector(".d2-termine");
            if (termine) termine.focus();
          });
          return;
        }
        this.$nextTick(() => {
          this.message = n === 1 ? "1 ligne marquée comme saisie." : n + " lignes marquées comme saisies.";
          // $refs n’est pas fiable dans un x-if : on cherche le message dans sa zone, une fois affiché.
          setTimeout(() => {
            const zone = document.querySelector(".d2-message .message");
            if (zone) zone.focus();
          });
        });
      },

      // ----- Fenêtres D3 : « Modifier la ligne » et « Supprimer cette ligne ? » -----
      // Une commande = les lignes d'un même garage passées le même jour (décision du 09/12).
      edition: { id: 0, reference: "", quantite: "1", fournisseur: "", possibles: [], cas: "", erreurRef: false, erreurQte: false },
      annonceQuantite: "",
      aSupprimer: null,
      retourFocus: "",
      lienMessage: null,

      ouvrirModification(l) {
        const possibles = fournisseursDeLaReference(l.reference);
        this.edition = {
          id: l.id,
          origine: l.reference,
          reference: l.reference,
          quantite: String(l.quantite),
          fournisseur: l.fournisseur,
          possibles: possibles.includes(l.fournisseur) ? possibles : [...possibles, l.fournisseur],
          cas: "",
          erreurRef: false,
          erreurQte: false,
        };
        this.annonceQuantite = "";
        this.retourFocus = "#d2-modifier-" + l.id;
        this.$refs.dialogueModifier.showModal();
        this.$nextTick(() => this.$refs.titreModifier.focus());
      },

      // Quand Marc quitte le champ Référence (pas pendant la frappe) : la liste des fournisseurs se met à jour.
      majFournisseurs() {
        const e = this.edition;
        const ref = e.reference.trim();
        if (ref === "") return;
        if (cleReference(ref) === cleReference(e.origine)) {
          const ligne = this.toutes.find((x) => x.id === e.id);
          const possibles = fournisseursDeLaReference(ref);
          e.possibles = possibles.includes(ligne.fournisseur) ? possibles : [...possibles, ligne.fournisseur];
          e.cas = "";
          if (!e.possibles.includes(e.fournisseur)) e.fournisseur = ligne.fournisseur;
          return;
        }
        const possibles = fournisseursDeLaReference(ref);
        if (possibles.length === 0) {
          e.possibles = FOURNISSEURS_DE_MARC;
          e.cas = "inconnue";
          e.fournisseur = "";
        } else {
          e.possibles = possibles;
          e.cas = possibles.length > 1 ? "plusieurs" : "";
          if (!possibles.includes(e.fournisseur)) e.fournisseur = possibles.length === 1 ? possibles[0] : "";
        }
      },

      changerQuantite(pas) {
        const n = ajusterQuantite(this.edition.quantite, pas);
        if (n === null) return;
        this.edition.quantite = String(n);
        this.annonceQuantite = "Quantité : " + n;
      },

      enregistrerLigne() {
        const e = this.edition;
        e.reference = e.reference.trim();
        const quantite = lireQuantite(e.quantite);
        e.erreurRef = e.reference === "";
        e.erreurQte = !(quantite >= 1);
        if (e.erreurRef || e.erreurQte) {
          this.$nextTick(() => (e.erreurRef ? this.$refs.referenceModifier : this.$refs.quantiteModifier).focus());
          return;
        }
        if (!e.fournisseur) return;
        const ligne = this.toutes.find((x) => x.id === e.id);
        const ancienFournisseur = ligne.fournisseur;
        // Référence hors catalogue : elle est retenue (ou corrigée) avec le fournisseur choisi, comme en M5.
        if (!CATALOGUE_FICTIF[cleReference(e.reference)]) {
          const apprises = lireReferencesApprises();
          apprises[cleReference(e.reference)] = e.fournisseur;
          ecrireMemoireOnglet(CLE_REFERENCES_APPRISES, JSON.stringify(apprises));
        }
        ligne.reference = e.reference;
        ligne.quantite = quantite;
        ligne.fournisseur = e.fournisseur;
        this.coches = this.coches.filter((id) => id !== ligne.id || ligne.fournisseur === this.fournisseur);
        this.enregistrer();
        this.message = "";
        this.lienMessage = null;
        if (ligne.fournisseur === ancienFournisseur) {
          this.$refs.dialogueModifier.close();
          this.$nextTick(() => { this.message = "Ligne modifiée : " + this.repere(ligne) + " · qté " + ligne.quantite; });
          return;
        }
        // Autre fournisseur : la ligne quitte ce tableau ; Marc reste ici ; focus sur le message.
        const numero = FOURNISSEURS_DE_MARC.indexOf(ligne.fournisseur) + 1;
        this.retourFocus = this.verifierTermine() ? ".d2-termine" : ".d2-message .message";
        this.$refs.dialogueModifier.close();
        this.$nextTick(() => {
          this.message = "Ligne déplacée vers " + ligne.fournisseur + " : " + this.repere(ligne);
          this.lienMessage = { texte: "Voir " + ligne.fournisseur, href: "d2-detail-d-un-fournisseur.html?fournisseur=" + numero };
        });
      },

      // Plus aucune ligne à saisir chez ce fournisseur : état « fournisseur terminé » de D2.
      verifierTermine() {
        this.termine = this.aSaisir.length === 0;
        return this.termine;
      },

      derniereDeLaCommande(l) {
        return !this.toutes.some((x) => x.id !== l.id && x.garage === l.garage && x.avant === l.avant);
      },

      ouvrirSuppression(l) {
        this.aSupprimer = l;
        this.retourFocus = "#d2-supprimer-" + l.id;
        this.$refs.dialogueSupprimer.showModal();
      },

      supprimer() {
        const l = this.aSupprimer;
        const derniere = this.derniereDeLaCommande(l);
        const visibles = this.aSaisir;
        const i = visibles.findIndex((x) => x.id === l.id);
        const voisine = visibles[i + 1] || visibles[i - 1];
        this.toutes = this.toutes.filter((x) => x.id !== l.id);
        this.coches = this.coches.filter((id) => id !== l.id);
        this.enregistrer();
        this.message = "";
        this.lienMessage = null;
        // Focus : case de la ligne suivante, sinon de la précédente ; fournisseur terminé : son message.
        this.retourFocus = this.verifierTermine() ? ".d2-termine" : (voisine ? "#d2-case-" + voisine.id : "#d2-titre");
        this.$refs.dialogueSupprimer.close();
        this.$nextTick(() => {
          this.message = "Ligne supprimée : " + this.repere(l) + (derniere ? ". La commande de " + l.garage + " est supprimée." : "");
        });
      },

      // Fermeture d'une fenêtre (Annuler, Échap, ou après l'action) : focus sur l'élément prévu par la fiche.
      rendreFocus() {
        this.aSupprimer = null;
        setTimeout(() => {
          const cible = this.retourFocus && document.querySelector(this.retourFocus);
          if (cible) cible.focus();
        });
      },

      remettreASaisir(l) {
        const ligne = this.toutes.find((x) => x.id === l.id);
        ligne.statut = "a-saisir";
        this.enregistrer();
        this.termine = false;
        this.message = "";
        this.$nextTick(() => {
          this.message = "Ligne remise à saisir : " + this.repere(ligne);
          const caseLigne = document.getElementById("d2-case-" + ligne.id);
          if (caseLigne) caseLigne.focus();
        });
      },
    };
  });
});

// ----- Temps de saisie du soir (D1 → D4, décisions du 07/12 et du 09/12) -----
// - Début : premier « Ouvrir » d'un fournisseur dans D1 (regarder D1 ne compte pas).
// - Fin : plus aucune ligne « à saisir » (dernière ligne marquée, ou supprimée, en D2).
// - Ligne remise à saisir après la fin : le temps reprend et s'ajoute à celui de la soirée.
// - Pas de pause pour l'instant : le seuil d'inactivité est à définir avec Marc.
// - Gardé dans la mémoire partagée ; une vraie soirée (date du calendrier, minuit) : à définir.
const CLE_CHRONO_SOIREE = "soiree.chrono";

function lireChrono() {
  try {
    return JSON.parse(lireMemoireOnglet(CLE_CHRONO_SOIREE)) || { debut: null, duree: 0 };
  } catch (e) {
    return { debut: null, duree: 0 };
  }
}

function demarrerChrono() {
  const chrono = lireChrono();
  if (chrono.debut) return;
  chrono.debut = Date.now();
  ecrireMemoireOnglet(CLE_CHRONO_SOIREE, JSON.stringify(chrono));
}

// Appelé après chaque changement des lignes en D2.
function majChrono(lignes) {
  const chrono = lireChrono();
  const fini = !lignes.some((l) => l.statut === "a-saisir");
  if (fini && chrono.debut) {
    chrono.duree += Date.now() - chrono.debut;
    chrono.debut = null;
  } else if (!fini && !chrono.debut && chrono.duree > 0) {
    chrono.debut = Date.now();
  } else {
    return;
  }
  ecrireMemoireOnglet(CLE_CHRONO_SOIREE, JSON.stringify(chrono));
}

// Durée en toutes lettres, pour être lue en entier (checklist D4) : « 1 heure 5 minutes », « 12 minutes ».
function dureeEnLettres(ms) {
  const minutes = Math.floor(ms / 60000);
  if (minutes < 1) return "moins d'une minute";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const texteH = h > 0 ? h + (h === 1 ? " heure" : " heures") : "";
  const texteM = m > 0 ? m + (m === 1 ? " minute" : " minutes") : "";
  return [texteH, texteM].filter(Boolean).join(" ");
}


// ----- Fin de soirée : écran D4 (PC) -----
// - État de D1 quand toutes les lignes sont saisies ; sinon retour à D1 (le récapitulatif redevient D1).
// - Message de fin annoncé, focus dessus ; temps de saisie mesuré, « [durée] » s'il n'y a pas de mesure.
// - « Voir l'historique des soirées » : R1, section « Temps de saisie du soir ».
// - Cartes à « 0 ligne à saisir », « Ouvrir » toujours disponible (ne relance pas la mesure).
// - États par l'adresse : ?etat=fin (toutes les lignes saisies, pour voir D4 seule) | hors-connexion | pas-synchronise.

document.addEventListener("alpine:init", () => {
  Alpine.data("finDeSoiree", (pageDetail, pageRecap) => ({
    lignes: lireLignesSoiree(),
    horsConnexion: !navigator.onLine,
    pasSynchronise: false,
    duree: "[durée]",
    afficherMessage: false,

    init() {
      const etat = new URLSearchParams(location.search).get("etat");
      const horsConnexionForce = etat === "hors-connexion";
      if (horsConnexionForce) this.horsConnexion = true;
      if (etat === "pas-synchronise") this.pasSynchronise = true;
      if (etat === "fin") this.lignes = this.lignes.map((l) => ({ ...l, statut: "saisie" }));
      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });

      if (this.lignes.length === 0 || this.lignes.some((l) => l.statut === "a-saisir")) {
        location.replace(pageRecap);
        return;
      }
      const chrono = lireChrono();
      if (chrono.duree > 0 && !chrono.debut) this.duree = dureeEnLettres(chrono.duree);
      // Message mis dans la zone après l'ouverture, pour qu'il soit annoncé ; puis focus dessus.
      this.$nextTick(() => {
        this.afficherMessage = true;
        setTimeout(() => document.getElementById("d4-message").focus());
      });
    },

    get cartes() {
      return FOURNISSEURS_DE_MARC.map((fournisseur, i) => ({
        numero: i + 1,
        fournisseur,
        lien: pageDetail + "?fournisseur=" + (i + 1),
      }));
    },
  }));
});


// ----- Réglages : écran R1 (PC) -----
// Page statique, sans base de données (décisions du 09/12) :
// - « Code actuel » : tout code tapé est accepté ; vide → « code incorrect ». Le nombre de chiffres est à définir :
//   un nouveau code vide donne « [n] chiffres attendus. ». Les codes ne sont jamais affichés ni gardés.
// - Email : l'adresse actuelle reste « m•••@[domaine] » ; la nouvelle est masquée (première lettre + •••@domaine).
//   Aucun email n'est envoyé. « Renvoyer le lien » réannonce le message ; « Annuler le changement » revient à l'état normal.
// - Historique : 5 soirées fictives « [date 1] » à « [date 5] », plus, en haut, la soirée réellement mesurée dans D1 à D4.
//   Supprimer une soirée ne touche pas les lignes de commande, seulement le temps mesuré.
// - À l'ouverture, focus sur « Réglages » ; avec #temps-de-saisie (lien de D4), sur le titre de la section.
// - États par l'adresse : ?etat=hors-connexion | vide (historique vide, point de départ pas encore mesuré) | en-attente.

function masquerEmail(adresse) {
  const [nom, domaine] = adresse.split("@");
  return nom.charAt(0) + "•••@" + domaine;
}

document.addEventListener("alpine:init", () => {
  Alpine.data("reglages", () => ({
    horsConnexion: !navigator.onLine,
    departMesure: true,
    soirees: [],
    toutesVisibles: false,
    messageCode: "",
    messageEmail: "",
    emailEnAttente: "",
    messageSoiree: "",
    code: { actuel: "", nouveau: "", confirmation: "", erreur: "" },
    email: { actuel: "", nouvel: "", erreur: "" },
    aSupprimer: null,
    retourFocus: "",

    init() {
      const etat = new URLSearchParams(location.search).get("etat");
      const horsConnexionForce = etat === "hors-connexion";
      if (horsConnexionForce) this.horsConnexion = true;
      window.addEventListener("offline", () => { this.horsConnexion = true; });
      window.addEventListener("online", () => { if (!horsConnexionForce) this.horsConnexion = false; });

      if (etat === "vide") {
        this.departMesure = false;
      } else {
        this.soirees = [1, 2, 3, 4, 5].map((n) => ({ id: n, date: "[date " + n + "]", lignes: "[n]", duree: "[durée]" }));
        const chrono = lireChrono();
        if (chrono.duree > 0 && !chrono.debut) {
          const n = lireLignesSoiree().filter((l) => l.statut === "saisie").length;
          this.soirees.unshift({ id: 0, date: dateDuJour(), lignes: String(n), duree: dureeEnLettres(chrono.duree), mesuree: true });
        }
      }
      if (etat === "en-attente") this.emailEnAttente = "n•••@[domaine]";

      this.$nextTick(() => {
        const cible = location.hash === "#temps-de-saisie" ? "#temps-de-saisie" : "#r1-titre";
        document.querySelector(cible).focus();
      });
    },

    get soireesVisibles() {
      return this.toutesVisibles ? this.soirees : this.soirees.slice(0, 3);
    },

    resume(s) {
      const lignes = s.mesuree ? accorder(Number(s.lignes), "ligne saisie", "lignes saisies") : s.lignes + " lignes saisies";
      return "Soirée du " + s.date + " · " + lignes + " · " + s.duree;
    },

    afficherPrecedentes() {
      this.toutesVisibles = true;
      this.$nextTick(() => {
        const bouton = document.getElementById("r1-supprimer-" + this.soirees[3].id);
        if (bouton) bouton.focus();
      });
    },

    // ----- Fenêtre « Changer le code d'accès » -----
    ouvrirCode() {
      this.code = { actuel: "", nouveau: "", confirmation: "", erreur: "" };
      this.messageCode = "";
      this.retourFocus = "#r1-changer-code";
      this.$refs.dialogueCode.showModal();
    },

    enregistrerCode() {
      const c = this.code;
      c.erreur = "";
      if (c.actuel === "") c.erreur = "actuel";
      else if (c.nouveau === "") c.erreur = "nouveau";
      else if (c.nouveau !== c.confirmation) { c.erreur = "confirmation"; c.confirmation = ""; }
      if (c.erreur) {
        this.$nextTick(() => document.getElementById("r1-code-" + c.erreur).focus());
        return;
      }
      this.code = { actuel: "", nouveau: "", confirmation: "", erreur: "" };
      this.$refs.dialogueCode.close();
      this.$nextTick(() => { this.messageCode = "Code d'accès changé. Il vaut aussi sur le téléphone."; });
    },

    // ----- Fenêtre « Modifier l'email » -----
    ouvrirEmail() {
      this.email = { actuel: "", nouvel: "", erreur: "" };
      this.messageEmail = "";
      this.retourFocus = "#r1-modifier-email";
      this.$refs.dialogueEmail.showModal();
    },

    envoyerLien() {
      const e = this.email;
      const champ = document.getElementById("r1-email-nouvel");
      e.erreur = "";
      if (e.actuel === "") e.erreur = "actuel";
      else if (e.nouvel.trim() === "" || champ.validity.typeMismatch || !e.nouvel.includes(".")) e.erreur = "nouvel";
      if (e.erreur) {
        this.$nextTick(() => document.getElementById("r1-email-" + e.erreur).focus());
        return;
      }
      this.emailEnAttente = masquerEmail(e.nouvel.trim());
      this.email = { actuel: "", nouvel: "", erreur: "" };
      this.retourFocus = ".r1-message-email .message";
      this.$refs.dialogueEmail.close();
      this.$nextTick(() => { this.messageEmail = "Lien envoyé à " + this.emailEnAttente + ". Ouvrez-le pour confirmer la nouvelle adresse."; });
    },

    renvoyerLien() {
      this.messageEmail = "";
      setTimeout(() => { this.messageEmail = "Lien envoyé à " + this.emailEnAttente + ". Ouvrez-le pour confirmer la nouvelle adresse."; }, 50);
    },

    annulerChangement() {
      this.emailEnAttente = "";
      this.messageEmail = "";
      this.$nextTick(() => document.getElementById("r1-modifier-email").focus());
    },

    // ----- Fenêtre « Supprimer cette soirée ? » -----
    ouvrirSuppression(s) {
      this.aSupprimer = s;
      this.messageSoiree = "";
      this.retourFocus = "#r1-supprimer-" + s.id;
      this.$refs.dialogueSoiree.showModal();
    },

    supprimerSoiree() {
      const s = this.aSupprimer;
      const visibles = this.soireesVisibles;
      const i = visibles.findIndex((x) => x.id === s.id);
      this.soirees = this.soirees.filter((x) => x.id !== s.id);
      if (s.mesuree) ecrireMemoireOnglet(CLE_CHRONO_SOIREE, JSON.stringify({ debut: null, duree: 0 }));
      // Focus : « Supprimer » de la soirée suivante (sinon de la précédente), ou le titre de la section s'il n'en reste plus.
      const restantes = this.soireesVisibles;
      const voisine = restantes[i] || restantes[i - 1];
      this.retourFocus = voisine ? "#r1-supprimer-" + voisine.id : "#temps-de-saisie";
      this.$refs.dialogueSoiree.close();
      this.$nextTick(() => { this.messageSoiree = "Soirée du " + s.date + " supprimée."; });
    },

    rendreFocus() {
      setTimeout(() => {
        this.aSupprimer = null;
        const cible = this.retourFocus && document.querySelector(this.retourFocus);
        if (cible) cible.focus();
      });
    },
  }));

  // C1 · Commissions du mois.
  Alpine.data("commissionsDuMois", () => {
    const sansReleve = { statut: "Pas encore de relevé" };
    const aControler = {
      statut: "Relevé : À contrôler", date: "ajouté le [date]",
      ecarts: "[n] écarts à vérifier", rapport: true,
    };
    const controle = {
      statut: "Relevé : Contrôlé ✓", date: "ajouté le [date]",
      ecarts: "Aucun écart en attente", rapport: true,
    };
    const controleAvecReclamation = {
      ...controle, ecarts: "[n] écarts réclamés, en attente de régularisation",
    };
    const horsOutil = {
      statut: "Relevé : Contrôlé hors de l'outil", date: "marqué le [date]",
      ecarts: "Pas d'écart suivi dans l'outil",
    };

    const cartesParStatut = {
      manquant: sansReleve, "a-controler": aControler, controle,
      reclame: controleAvecReclamation, "hors-outil": horsOutil,
    };
    const chargerMois = () => MOIS_RELEVES_FICTIFS.map(({ id }) => ({
      id,
      releves: FOURNISSEURS_RELEVES_FICTIFS.map((fournisseur) => statutReleve(fournisseur, id)),
    }));
    const mois = chargerMois();
    const parametres = new URLSearchParams(location.search);
    const etat = parametres.get("etat");
    const moisDemande = mois.findIndex(({ id }) => id === (parametres.get("mois") || etat));
    const moisEnAttente = mois.findIndex(({ releves }) =>
      releves.some((statut) => statut === "manquant" || statut === "a-controler"));
    // Dans cette démonstration, le mois le plus récent représente le mois précédent.
    const moisPrecedent = mois.length - 1;
    const horsConnexionForce = etat === "hors-connexion";

    return {
      mois,
      indexMois: moisDemande >= 0 ? moisDemande : (moisEnAttente >= 0 ? moisEnAttente : moisPrecedent),
      horsConnexion: false,
      horsConnexionForce,
      annonceMois: "",

      init() {
        this.$nextTick(() => {
          this.$refs.titre.focus();
          this.horsConnexion = horsConnexionForce || !navigator.onLine;
        });
      },

      restaurerDepuisHistorique(evenement) {
        if (evenement.persisted) this.mois = chargerMois();
      },

      get premierMois() { return this.indexMois === 0; },
      get dernierMois() { return this.indexMois === mois.length - 1; },
      get synthese() {
        const total = this.cartes.reduce((somme, { aVerifier }) => somme + aVerifier, 0);
        const nombre = nombreDuReleve(total, this.mois[this.indexMois].id === MOIS_RELEVES_PREPARES);
        return "Écarts à vérifier ce mois-ci : " + nombre;
      },

      get cartes() {
        const exemple = this.mois[this.indexMois];
        return exemple.releves.map((statut, index) => {
          const releve = cartesParStatut[statut];
          const identifiant = FOURNISSEURS_RELEVES_FICTIFS[index];
          const fournisseur = nomFournisseurReleve(identifiant);
          const ecartsReleve = lireEcartsReleve(identifiant, exemple.id);
          const prepare = exemple.id === MOIS_RELEVES_PREPARES;
          const compter = (cherche) => ecartsReleve.filter((statutEcart) => statutEcart === cherche).length;
          const aVerifier = statut === "a-controler" ? compter("À vérifier") : 0;
          const reclames = compter("Réclamé");
          let ecarts = releve.ecarts;
          if (statut === "a-controler" && !aVerifier) ecarts = "0 écart à vérifier";
          else if (statut === "a-controler" && prepare) ecarts = accorder(aVerifier, "écart à vérifier", "écarts à vérifier");
          if (estReleveControle(statut)) {
            ecarts = !reclames ? controle.ecarts : !prepare ? controleAvecReclamation.ecarts
              : accorder(reclames, "écart réclamé", "écarts réclamés") + ", en attente de régularisation";
          }
          const action = releve.rapport ? "Ouvrir le rapport" : "+ Ajouter le relevé";
          const page = releve.rapport ? "c4-rapport-du-releve.html" : "c2-ajouter-un-releve.html";
          const parametres = new URLSearchParams({ fournisseur: identifiant, mois: exemple.id });
          return {
            ...releve, fournisseur, action, ecarts, aVerifier,
            nomAction: action + " de " + fournisseur,
            lien: page + "?" + parametres,
          };
        });
      },

      changerMois(direction) {
        if ((direction < 0 && this.premierMois) || (direction > 0 && this.dernierMois)) return;
        const bouton = direction < 0 ? this.$refs.precedent : this.$refs.suivant;
        const avaitLeFocus = document.activeElement === bouton;
        this.indexMois += direction;
        this.annonceMois = "";
        this.$nextTick(() => {
          if (avaitLeFocus && bouton.disabled) {
            (direction < 0 ? this.$refs.suivant : this.$refs.precedent).focus();
          }
          const sens = direction < 0 ? "Mois précédent" : "Mois suivant";
          this.annonceMois = sens + " · " + this.$refs.titre.textContent + ". " + this.synthese;
        });
      },
    };
  });
});

// C1 à C3b · Les seuls identifiants transmis sont ceux de cette démonstration.
const FOURNISSEURS_RELEVES_FICTIFS = ["1", "2", "3"];
const CLE_REGLES_COMMISSION = "c10-regles-commission";
const ERREUR_TAUX_COMMISSION = "Écrivez le taux en chiffres, sans le signe %.";

function lireReglesCommission() {
  try {
    return JSON.parse(lireMemoireOnglet(CLE_REGLES_COMMISSION));
  } catch {
    return null;
  }
}

// Aucun relevé au départ (décision du 11/12) : seul [mois D], sans relevé, est proposé.
// Les [mois A] à [mois C] sont les exemples des maquettes, visibles avec un état (?etat=…).
const MOIS_RELEVES_FICTIFS = [
  { id: "controle", libelle: "[mois A]", releves: ["controle", "reclame", "controle"] },
  { id: "normal", libelle: "[mois B]", releves: ["a-controler", "reclame", "manquant"] },
  { id: "hors-outil", libelle: "[mois C]", releves: ["a-controler", "reclame", "hors-outil"] },
  { id: "aucun-releve", libelle: "[mois D]", releves: ["manquant", "manquant", "manquant"] },
].filter(({ id }) => id === "aucun-releve" || etatDemande());
const CAUSES_RELEVE_ILLISIBLE = new Map([
  ["illisible", "fichier illisible"],
  ["incomplet", "fichier incomplet"],
  ["colonnes-introuvables", "colonnes « montant » ou « commission » introuvables"],
  ["lecture-incorrecte", "lecture incorrecte signalée"],
]);

function nomFournisseurReleve(fournisseur) {
  return "Fournisseur " + fournisseur;
}

function cleReleveHorsOutil(fournisseur, mois) {
  return "c1-releve-hors-outil:" + mois + ":" + fournisseur;
}

function cleStatutReleve(fournisseur, mois) {
  return "c1-statut-releve:" + mois + ":" + fournisseur;
}

function memoriserStatutReleve(fournisseur, mois, statut) {
  return ecrireMemoireOnglet(cleStatutReleve(fournisseur, mois), statut);
}

function estReleveControle(statut) {
  return statut === "controle" || statut === "reclame";
}

function statutReleve(fournisseur, mois) {
  const index = FOURNISSEURS_RELEVES_FICTIFS.indexOf(fournisseur);
  const exemple = MOIS_RELEVES_FICTIFS.find(({ id }) => id === mois);
  if (!exemple || index < 0) return null;
  const statut = exemple.releves[index];
  if (estReleveControle(statut)) return statut;
  const statutMemorise = lireReleveMemorise(fournisseur, mois).statut;
  if (["a-controler", "hors-outil", "controle", "reclame"].includes(statutMemorise)) return statutMemorise;
  return lireMemoireOnglet(cleReleveHorsOutil(fournisseur, mois)) ? "hors-outil" : statut;
}

// Le relevé peut avoir été enregistré avant le suivi des écarts, avec son seul statut.
function lireReleveMemorise(fournisseur, mois) {
  const valeur = lireMemoireOnglet(cleStatutReleve(fournisseur, mois));
  if (valeur?.startsWith("{")) {
    try { return JSON.parse(valeur); } catch (e) { return {}; }
  }
  return { statut: valeur };
}

const TYPES_ECART_RELEVE = ["Commission différente", "Commande absente du relevé", "Ligne inconnue"];
const EXEMPLES_ECART_RELEVE = [
  { id: "A", cas: "A", type: TYPES_ECART_RELEVE[0], difference: "Il manque [montant] €",
    explication: "La commission versée ne correspond pas à celle que donne votre règle." },
  { id: "B", cas: "B", type: TYPES_ECART_RELEVE[1], difference: "inconnue", sansMontant: true, sansAttendue: true,
    explication: "Votre commande n'apparaît pas dans le relevé du fournisseur." },
  { id: "C", cas: "C", type: TYPES_ECART_RELEVE[2], difference: "sans objet", sansAttendue: true,
    explication: "Le relevé contient une ligne qui ne correspond à aucune de vos commandes." },
  { id: "D", cas: "A", type: TYPES_ECART_RELEVE[0], difference: "Versé en trop : [montant] €",
    explication: "La commission versée ne correspond pas à celle que donne votre règle." },
];

// ----- Relevés préparés pour les essais (décision du 11/12) -----
// Les trois PDF de ressources/releves-fictifs/, recopiés ici : l'outil ne lit pas les fichiers.
// Seulement pour [mois D] ; les autres mois gardent les repères des maquettes (« [montant] € », « [n] »).
// Montants et taux inventés pour les essais. Les commandes comparées sont fictives : 001 à 006 de chaque
// fournisseur (la 006 manque dans le relevé, la 999 n'est pas une commande de Marc).
const MOIS_RELEVES_PREPARES = "aucun-releve";
const RELEVES_PREPARES = {
  "1": { taux: 10, lignes: [["001", 100, 10], ["002", 200, 20], ["003", 150, 15], ["004", 300, 25], ["005", 80, 10], ["999", 120, 12]] },
  "2": { taux: 8, lignes: [["001", 100, 8], ["002", 250, 20], ["003", 300, 24], ["004", 150, 10], ["005", 200, 18], ["999", 50, 4]] },
  "3": { taux: 5, lignes: [["001", 200, 10], ["002", 100, 5], ["003", 400, 20], ["004", 300, 12], ["005", 160, 10], ["999", 60, 3]] },
};
const COMMANDES_PREPAREES = ["001", "002", "003", "004", "005", "006"];

function enEuros(valeur) {
  return valeur.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "\u00a0€";
}

// Compare le relevé préparé aux commandes fictives ; null pour les autres mois.
function lireRelevePrepare(fournisseur, mois) {
  const source = mois === MOIS_RELEVES_PREPARES && RELEVES_PREPARES[fournisseur];
  if (!source) return null;
  const nommer = (numero) => "F" + fournisseur + "-" + numero;
  const lignes = source.lignes.map(([numero, montant, versee]) => {
    const attendue = montant * source.taux / 100;
    return {
      numero: nommer(numero), connue: COMMANDES_PREPAREES.includes(numero), ecart: versee - attendue,
      montant: enEuros(montant), attendue: enEuros(attendue), versee: enEuros(versee),
    };
  });
  const absente = COMMANDES_PREPAREES.find((numero) => !source.lignes.some(([lue]) => lue === numero));
  const manque = lignes.find(({ connue, ecart }) => connue && ecart < 0);
  const trop = lignes.find(({ connue, ecart }) => connue && ecart > 0);
  const somme = (colonne) => enEuros(source.lignes.reduce((total, ligne) => total + ligne[colonne], 0));
  return {
    lignes,
    taux: source.taux + " %",
    totalMontant: somme(1),
    totalVersee: somme(2),
    conformes: lignes.filter(({ connue, ecart }) => connue && ecart === 0),
    // Même ordre que EXEMPLES_ECART_RELEVE : manque, absente, inconnue, trop versé.
    ecarts: [
      { ...manque, difference: "Il manque " + enEuros(-manque.ecart) },
      { numero: nommer(absente) },
      lignes.find(({ connue }) => !connue),
      { ...trop, difference: "Versé en trop : " + enEuros(trop.ecart) },
    ],
  };
}

// Les quatre écarts d'un relevé, complétés des montants quand le relevé est préparé.
function exemplesEcartReleve(fournisseur, mois) {
  const prepare = lireRelevePrepare(fournisseur, mois);
  return EXEMPLES_ECART_RELEVE.map((exemple, index) => ({
    ...exemple,
    numero: "[n° " + exemple.id + "]", montant: "[montant] €", attendue: "[commission] €", versee: "[commission] €",
    ...prepare?.ecarts[index],
  }));
}

// « [n] » pour les repères des maquettes, le vrai nombre pour un relevé préparé.
function nombreDuReleve(nombre, prepare) {
  return prepare || nombre === 0 ? String(nombre) : "[n]";
}

const ECARTS_TRAITES = ["Réglé", "Réclamé", "Non fondé", "Réclamé"];
const ETATS_RAPPORT_RELEVE = ["toutes-les-lignes", "en-cours", "traites", "aucun-ecart", "controle",
  "hors-connexion", "confirmation", "apres-confirmation", "dernier-releve"];

function lireEcartsReleve(fournisseur, mois) {
  const memorises = lireReleveMemorise(fournisseur, mois).ecarts;
  if (Array.isArray(memorises)) return memorises;
  const statut = statutReleve(fournisseur, mois);
  if (statut === "controle") return [];
  return statut === "reclame" ? ECARTS_TRAITES : EXEMPLES_ECART_RELEVE.map(() => "À vérifier");
}

function memoriserEcartsReleve(fournisseur, mois, statut, ecarts) {
  return ecrireMemoireOnglet(cleStatutReleve(fournisseur, mois), JSON.stringify({ statut, ecarts }));
}

// Les planches forcées par l’adresse gardent leurs propres écarts pendant la consultation.
function cleApercuEcarts(fournisseur, mois, etat) {
  return "c4-apercu-ecarts:" + mois + ":" + fournisseur + ":" + etat;
}

function estApercuEcarts(etat) {
  return ["en-cours", "traites", "confirmation", "controle", "apres-confirmation", "dernier-releve"].includes(etat);
}

function afficherEcartsReleve(fournisseur, mois, etat) {
  const ecarts = lireEcartsReleve(fournisseur, mois);
  const controle = estReleveControle(statutReleve(fournisseur, mois));
  if ((controle && !ecarts.length) || (!controle && etat === "aucun-ecart")) return [];
  if (controle && ["en-cours", "traites", "confirmation"].includes(etat)) return ecarts;
  if (estApercuEcarts(etat)) {
    const memorises = lireMemoireOnglet(cleApercuEcarts(fournisseur, mois, etat));
    if (memorises) return memorises.split("|");
    if (etat === "en-cours" && !controle) return ["Réclamé", "À vérifier", "Non fondé", "Réclamé"];
    return ECARTS_TRAITES;
  }
  return ecarts;
}

function contexteReleve(fournisseurParDefaut, moisParDefaut, page) {
  const parametres = new URLSearchParams(location.search);
  const identifiant = parametres.get("fournisseur");
  const moisConnu = (id) => MOIS_RELEVES_FICTIFS.some((mois) => mois.id === id);
  const defaut = !moisParDefaut || moisConnu(moisParDefaut) ? moisParDefaut : MOIS_RELEVES_PREPARES;
  const mois = moisConnu(parametres.get("mois")) ? parametres.get("mois") : defaut;
  const contexte = {
    etat: parametres.get("etat"),
    fournisseur: FOURNISSEURS_RELEVES_FICTIFS.includes(identifiant) ? identifiant : fournisseurParDefaut,
    mois,
    moisRetour: moisConnu(parametres.get("retour")) ? parametres.get("retour") : mois,
    horsConnexion: false,
    get horsConnexionForce() { return this.etat === "hors-connexion"; },
    get nomFournisseur() { return nomFournisseurReleve(this.fournisseur); },
    get libelleMois() { return MOIS_RELEVES_FICTIFS.find(({ id }) => id === this.mois)?.libelle || "[mois]"; },
    get rappelReleve() { return "Relevé · " + this.nomFournisseur + " · " + this.libelleMois; },
    get releveControle() {
      return estReleveControle(statutReleve(this.fournisseur, this.mois));
    },
    get lienRetourCommissions() {
      return this.lienCommissions(this.moisRetour, this.horsConnexionForce);
    },
    lienCommissions(mois, horsConnexionForce = false) {
      const retour = new URLSearchParams();
      if (mois) retour.set("mois", mois);
      if (horsConnexionForce) retour.set("etat", "hors-connexion");
      return "c1-commissions-du-mois.html" + (retour.size ? "?" + retour : "");
    },
    lienReleve(page, etat = null) {
      const selection = new URLSearchParams({ fournisseur: this.fournisseur, mois: this.mois });
      if (this.moisRetour && this.moisRetour !== this.mois) selection.set("retour", this.moisRetour);
      if (etat) selection.set("etat", etat);
      return page + "?" + selection;
    },
    mettreAJourConnexion() {
      this.horsConnexion = this.horsConnexionForce || !navigator.onLine;
    },
  };
  return Object.defineProperties(contexte, Object.getOwnPropertyDescriptors(page));
}

// Aperçu sur la page courante, sans changer le choix de thème mémorisé.
function afficherPlancheSombre() {
  Alpine.store("theme").sombre = true;
  appliquerTheme(true);
}

document.addEventListener("alpine:init", () => {
  // C2 · Aucune lecture du contenu. Seuls le nom affiché et le type déclaré sont utilisés.
  Alpine.data("ajouterReleve", () => {
    const etat = new URLSearchParams(location.search).get("etat");
    const fournisseur = ["a-remplacer", "deja-controle"].includes(etat) ? "1" : "3";
    const mois = etat === "deja-controle" ? "controle" : (etat ? "normal" : "");
    return contexteReleve(etat ? fournisseur : "", mois, {
      fournisseurs: FOURNISSEURS_RELEVES_FICTIFS,
      moisDisponibles: MOIS_RELEVES_FICTIFS,
      nomFichier: "",
      erreurFichier: "",
      messageFichier: "",
      messageLecture: "",
      messageReleveControle: "",
      lectureEnCours: false,

      init() {
        this.$nextTick(() => {
          this.mettreAJourConnexion();
          this.$refs.titre.focus();
          this.annoncerReleveControle();
          if (["fichier-choisi", "lecture-en-cours", "a-remplacer"].includes(etat)) {
            this.choisirFichier({ name: "[nom du fichier].pdf", type: "application/pdf" });
          }
          if (etat === "fichier-refuse") this.choisirFichier({ name: "[nom du fichier].jpg", type: "image/jpeg" });
          if (etat === "fichier-trop-lourd" && !this.depotInactif) {
            this.nomFichier = "[nom du fichier].pdf";
            this.refuserFichier("Ce fichier dépasse [taille à définir].");
          }
          if (etat === "lecture-en-cours" && !this.depotInactif) {
            this.lectureEnCours = true;
            this.$nextTick(() => { this.messageLecture = "Lecture du relevé en cours…"; });
          }
          if (etat === "a-remplacer" && this.releveARemplacer && !this.lireInactif) {
            this.ouvrirRemplacement();
          }
        });
      },

      get releveARemplacer() { return statutReleve(this.fournisseur, this.mois) === "a-controler"; },
      get depotInactif() { return this.horsConnexion || this.releveControle || this.lectureEnCours; },
      get lireInactif() { return this.depotInactif || !this.nomFichier || !!this.erreurFichier; },
      get raisonLireInactif() {
        if (this.releveControle) return "Choisissez un autre mois ou un autre fournisseur.";
        if (!this.nomFichier || this.erreurFichier) return "Choisissez le fichier du relevé pour continuer.";
        return "";
      },
      get descriptionLire() {
        if (this.horsConnexion) return "c2-hors-connexion";
        if (this.lectureEnCours) return "c2-lecture";
        return this.lireInactif ? "c2-raison" : null;
      },

      changerSelection(champ) {
        if (champ.value) afficherErreurChamp(champ, "");
        if (this.releveControle) {
          this.nomFichier = "";
          this.erreurFichier = "";
          this.messageFichier = "";
          this.$refs.fichier.value = "";
        }
        this.annoncerReleveControle();
      },

      annoncerReleveControle() {
        this.$nextTick(() => {
          this.messageReleveControle = this.releveControle
            ? "Le relevé de " + this.nomFournisseur + " pour " + this.libelleMois + " est déjà contrôlé : il ne peut pas être remplacé."
            : "";
        });
      },

      choisirFichier(fichier) {
        if (!fichier || this.depotInactif) return;
        const typePdf = !fichier.type || ["application/pdf", "application/octet-stream"].includes(fichier.type);
        this.nomFichier = fichier.name;
        this.erreurFichier = "";
        this.messageFichier = "";
        if (!/\.pdf$/i.test(fichier.name) || !typePdf) {
          this.refuserFichier("Ce fichier n'est pas un PDF. Choisissez le relevé au format PDF.");
        }
      },

      refuserFichier(message) {
        this.erreurFichier = message;
        this.$nextTick(() => { this.messageFichier = this.erreurFichier; });
      },

      lireReleve() {
        if (this.lireInactif) return;
        if (this.releveARemplacer) this.ouvrirRemplacement();
        else this.ouvrirLecture();
      },

      ouvrirRemplacement() {
        this.$refs.remplacement.showModal();
        this.$refs.annulerRemplacement.focus();
      },

      rendreFocusLecture() {
        this.$nextTick(() => (this.lireInactif ? this.$refs.titre : this.$refs.lire).focus());
      },

      ouvrirLecture() {
        if (this.lireInactif) return;
        if (CAUSES_RELEVE_ILLISIBLE.has(etat)) {
          location.assign(this.lienReleve("c3b-releve-illisible.html", etat));
          return;
        }
        const etatLecture = ["totaux-differents", "sans-total", "releve-long", "sans-regle"].includes(etat) ? etat : null;
        location.assign(this.lienReleve("c3-verifier-les-lignes-lues.html", etatLecture));
      },
    });
  });

  // C3 · Les lignes reprennent les exemples de la maquette ; [mois D] : relevé préparé. Aucun fichier n'est lu.
  Alpine.data("verifierLignesReleve", () => contexteReleve("3", "normal", {
    messageAlerte: "",
    messageComparaison: "",
    get sansRegle() {
      const regles = lireReglesCommission();
      return regles ? !regles[this.fournisseur]?.taux : this.etat === "sans-regle";
    },
    get comparaisonEnCours() { return this.etat === "comparaison-en-cours"; },
    get releveLong() { return this.etat === "releve-long"; },
    get avecTotal() { return this.etat !== "sans-total"; },
    // Une planche demandée par l'adresse garde les repères de la maquette.
    get prepare() {
      const planche = ["totaux-differents", "sans-total", "releve-long", "sans-regle"].includes(this.etat);
      return planche ? null : lireRelevePrepare(this.fournisseur, this.mois);
    },
    get nombreLignes() { return nombreDuReleve(this.lignesExemple.length, this.prepare) + " lignes lues"; },
    get totalMontant() { return this.prepare?.totalMontant ?? "[montant] €"; },
    get totalVersee() { return this.prepare?.totalVersee ?? "[commission] €"; },
    get lignesExemple() {
      if (this.prepare) return this.prepare.lignes;
      // Planches C3 : six lignes dessinées, cinq sur les planches d'alerte.
      const exemple = Array.from({ length: 6 }, () => ({ numero: "[n°]", montant: "[montant] €", versee: "[commission] €" }));
      if (this.releveLong) return exemple.concat(exemple);
      return this.sansRegle || this.etat === "totaux-differents" ? exemple.slice(0, -1) : exemple;
    },
    get comparaisonInactive() {
      return this.comparaisonEnCours || this.horsConnexion || this.sansRegle;
    },
    get descriptionComparaison() {
      if (this.comparaisonEnCours) return "c3-comparaison";
      if (this.horsConnexion) return "c3-hors-connexion";
      return "c3-alerte";
    },
    memoriserComparaison() {
      if (!this.comparaisonInactive && !this.releveControle) {
        memoriserStatutReleve(this.fournisseur, this.mois, "a-controler");
      }
    },
    init() {
      this.$nextTick(() => {
        this.mettreAJourConnexion();
        this.$refs.titre.focus();
        if (this.etat === "totaux-differents") {
          this.messageAlerte = "La somme des lignes ne correspond pas au total du relevé : une ligne a peut-être été mal lue. Vérifiez les lignes avec le PDF.";
        }
        if (this.sansRegle) {
          this.messageAlerte = "Aucune règle de commission pour " + this.nomFournisseur +
            " : la commission attendue ne peut pas être calculée. Ajoutez la règle avant de comparer.";
        }
        if (this.comparaisonEnCours) this.messageComparaison = "Comparaison avec vos commandes en cours…";
      });
    },
  }));

  // C10 · Une règle facultative par fournisseur, conservée dans l'onglet.
  Alpine.data("reglesCommission", () => contexteReleve("3", "normal", {
    cartes: [],
    depuisC3: new URLSearchParams(location.search).get("depuis") === "c3",
    messageSucces: "",
    messageConnexion: "",
    reprisePossible: false,

    get lienReprise() {
      const regle = this.cartes.find(({ fournisseur }) => fournisseur === this.fournisseur)?.origine;
      return this.lienReleve("c3-verifier-les-lignes-lues.html", regle?.taux ? null : "sans-regle");
    },

    init() {
      const planche = ["une-regle-manquante", "taux-modifie", "taux-invalide", "enregistrees",
        "enregistrees-c3", "hors-connexion", "focus", "sombre"].includes(this.etat);
      this.depuisC3 ||= this.etat === "enregistrees-c3";
      const regles = planche ? null : lireReglesCommission();
      this.cartes = FOURNISSEURS_RELEVES_FICTIFS.map((fournisseur) => {
        // Une règle déjà enregistrée reste affichée si la page est rechargée.
        const sansRegle = !regles && (this.depuisC3 ? fournisseur === this.fournisseur : planche && fournisseur === "3");
        const origine = sansRegle ? { description: "", taux: "" }
          : regles?.[fournisseur] ?? { description: "[description]", taux: "[taux]" };
        return {
          fournisseur,
          titre: nomFournisseurReleve(fournisseur),
          origine,
          ...origine,
          apercuTauxModifie: this.etat === "taux-modifie" && fournisseur === "1",
          apercuTauxInvalide: this.etat === "taux-invalide" && fournisseur === "2",
        };
      });
      if (this.etat === "taux-invalide") {
        this.cartes.find(({ fournisseur }) => fournisseur === "2").taux = "[saisie]";
      }
      if (this.etat === "sombre") afficherPlancheSombre();
      this.actualiserConnexion();

      this.$nextTick(() => {
        const cible = this.etat === "focus" ? document.getElementById("c10-description-3") : this.$refs.titre;
        cible.focus();
        if (this.etat === "taux-invalide") {
          afficherErreurChamp(document.getElementById("c10-taux-2"), ERREUR_TAUX_COMMISSION);
        }
        if (this.etat === "enregistrees" || this.etat === "enregistrees-c3") this.confirmerEnregistrement();
      });
    },

    actualiserConnexion() {
      this.mettreAJourConnexion();
      this.$nextTick(() => {
        this.messageConnexion = this.horsConnexion
          ? "Hors connexion : les règles restent lisibles, mais ne peuvent pas être modifiées. Réessayez quand la connexion revient."
          : "";
      });
    },

    confirmerEnregistrement() {
      this.reprisePossible = this.depuisC3;
      this.$nextTick(() => { this.messageSucces = "Règles enregistrées."; });
    },

    annoncerModification(zone, carte) {
      const modifie = carte.apercuTauxModifie || (!carte.apercuTauxInvalide && carte.taux !== carte.origine.taux);
      this.$nextTick(() => {
        zone.textContent = modifie
          ? "Taux modifié, non enregistré. Il s'appliquera aux relevés ajoutés après l'enregistrement."
          : "";
      });
    },

    enregistrer(formulaire) {
      if (this.horsConnexion || !validerFormulaire(formulaire)) return;
      const tauxInvalides = this.cartes.filter((carte) => {
        const taux = carte.taux.trim();
        return taux && !(carte.taux === "[taux]" && carte.taux === carte.origine.taux)
          && !/^\d+([,.]\d+)?$/.test(taux);
      });
      if (tauxInvalides.length) {
        this.$nextTick(() => {
          const champs = tauxInvalides.map(({ fournisseur }) => document.getElementById("c10-taux-" + fournisseur));
          for (const champ of champs) afficherErreurChamp(champ, ERREUR_TAUX_COMMISSION);
          champs[0].focus();
        });
        return;
      }
      const regles = Object.fromEntries(this.cartes.map(({ fournisseur, description, taux }) =>
        [fournisseur, { description: description.trim(), taux: taux.trim() }]));
      if (!ecrireMemoireOnglet(CLE_REGLES_COMMISSION, JSON.stringify(regles))) return;
      for (const carte of this.cartes) {
        carte.origine = regles[carte.fournisseur];
        Object.assign(carte, carte.origine);
        carte.apercuTauxModifie = false;
      }
      this.confirmerEnregistrement();
    },
  }));

  // C3b · Seul le marquage fictif confirmé reste en mémoire dans cet onglet.
  Alpine.data("releveIllisible", () => contexteReleve("3", "normal", {
    messageErreur: "",
    erreurMarquage: "",
    get lectureIncorrecte() { return this.etat === "lecture-incorrecte"; },
    get cause() { return CAUSES_RELEVE_ILLISIBLE.get(this.etat) || CAUSES_RELEVE_ILLISIBLE.get("illisible"); },
    init() {
      this.$nextTick(() => {
        this.mettreAJourConnexion();
        this.messageErreur = this.lectureIncorrecte
          ? "Vous avez signalé que les lignes lues ne correspondent pas au PDF."
          : "Le relevé n'a pas pu être lu entièrement.";
        this.$nextTick(() => this.$refs.erreur.focus());
      });
    },
    ouvrirConfirmation() {
      if (this.horsConnexion || this.releveControle) return;
      this.erreurMarquage = "";
      this.$refs.confirmation.showModal();
      this.$refs.annulerConfirmation.focus();
    },
    rendreFocusMarquage() {
      this.$nextTick(() => (this.horsConnexion || this.releveControle ? this.$refs.erreur : this.$refs.marquer).focus());
    },
    confirmerMarquage() {
      if (this.horsConnexion || this.releveControle) return;
      if (!memoriserStatutReleve(this.fournisseur, this.mois, "hors-outil")) {
        this.$nextTick(() => { this.erreurMarquage = "Le marquage n’a pas pu être enregistré dans cet onglet."; });
        return;
      }
      location.assign(this.lienCommissions(this.mois));
    },
  }));

  // C4 / C8 · Les exemples reprennent les planches ; [mois D] : relevé préparé, comparé à des commandes fictives.
  Alpine.data("rapportReleve", () => {
    const parametres = new URLSearchParams(location.search);
    const etatDemande = parametres.get("etat");
    const etat = ETATS_RAPPORT_RELEVE.includes(etatDemande) ? etatDemande : null;
    const retour = history.state?.rapportReleve;
    const parcoursRetour = performance.getEntriesByType("navigation")[0]?.type === "back_forward";
    const filtreDemande = parametres.get("filtre") || (parcoursRetour ? retour?.filtre : null);
    const ecartRetour = parametres.get("ecart") || (parcoursRetour ? retour?.ecart : null);

    return contexteReleve("1", "normal", {
      types: TYPES_ECART_RELEVE,
      controle: false,
      comptes: [],
      filtre: "ecarts",
      annonceFiltre: "",
      messageAucunEcart: "",
      messageFin: "",
      erreurConfirmation: "",
      get sansEcarts() { return this.comptes.length === 0; },
      get prepare() { return lireRelevePrepare(this.fournisseur, this.mois); },
      compterType(type) {
        return nombreDuReleve(this.lignes.filter((ligne) => ligne.type === type).length, this.prepare);
      },
      get lignes() {
        const conformes = ["E", "F", "G", "H", "I", "J", "K"].map((id) => ({
          id, numero: "[n° " + id + "]", montant: "[montant] €", attendue: "[commission] €", versee: "[commission] €" }));
        if (this.prepare) conformes.splice(0, conformes.length, ...this.prepare.conformes.map((ligne) => ({ ...ligne, id: ligne.numero })));
        if (this.sansEcarts) return conformes;
        const ecarts = exemplesEcartReleve(this.fournisseur, this.mois).map((ligne, index) => ({ ...ligne, statut: this.comptes[index] }));
        return ecarts.concat(conformes.slice(0, 4));
      },
      get lignesAffichees() {
        return this.filtre === "ecarts" ? this.lignes.filter(({ type }) => type) : this.lignes;
      },
      get ecartsAVerifier() {
        return this.lignes.filter(({ statut }) => statut === "À vérifier").length;
      },
      get compteurAVerifier() {
        if (this.ecartsAVerifier === 0) return "0 écart à vérifier";
        if (this.ecartsAVerifier === 1) return "1 écart à vérifier";
        return nombreDuReleve(this.ecartsAVerifier, this.prepare) + " écarts à vérifier";
      },
      get raisonControle() {
        if (this.ecartsAVerifier === 1) return "Traitez l'écart à vérifier pour terminer.";
        return "Traitez les " + nombreDuReleve(this.ecartsAVerifier, this.prepare) + " écarts à vérifier pour terminer.";
      },
      get controlePossible() {
        return !this.horsConnexion && !this.controle && this.ecartsAVerifier === 0;
      },
      get rappelConfirmation() {
        if (this.prepare) {
          const compter = (cherche) => this.comptes.filter((statut) => statut === cherche).length;
          return [this.nomFournisseur, this.libelleMois, accorder(this.prepare.lignes.length, "ligne", "lignes"),
            accorder(compter("Réclamé"), "écart réclamé", "écarts réclamés"),
            accorder(compter("Non fondé"), "non fondé", "non fondés")].join(" · ");
        }
        const reclames = this.comptes.includes("Réclamé") ? "[n] écarts réclamés" : "0 écart réclamé";
        const nonFondes = this.comptes.includes("Non fondé") ? "[n] non fondés" : "0 non fondé";
        return this.nomFournisseur + " · " + this.libelleMois + " · [n] lignes · " + reclames + " · " + nonFondes;
      },

      init() {
        this.mettreAJourRapport();
        this.filtre = ["ecarts", "toutes"].includes(filtreDemande) ? filtreDemande
          : this.sansEcarts || etat === "toutes-les-lignes" ? "toutes" : "ecarts";
        this.$nextTick(() => {
          this.mettreAJourConnexion();
          this.placerFocusRetour(ecartRetour);
          if (etat === "apres-confirmation" || etat === "dernier-releve") {
            this.annoncerFin(etat === "dernier-releve");
          }
          if (etat === "confirmation" && !ecartRetour) this.ouvrirConfirmation();
        });
      },

      mettreAJourRapport() {
        const statut = statutReleve(this.fournisseur, this.mois);
        const apercuControle = ["controle", "apres-confirmation", "dernier-releve"].includes(etat);
        this.controle = estReleveControle(statut) || apercuControle;
        this.comptes = afficherEcartsReleve(this.fournisseur, this.mois, etat);
        this.$nextTick(() => {
          this.messageAucunEcart = this.sansEcarts ? "Aucun écart : toutes les lignes du relevé sont conformes." : "";
        });
      },

      annoncerFiltre() {
        this.annonceFiltre = "";
        this.$nextTick(() => {
          if (this.prepare) {
            const nombre = this.lignesAffichees.length;
            this.annonceFiltre = this.filtre === "toutes" ? accorder(nombre, "ligne affichée", "lignes affichées")
              : accorder(nombre, "écart affiché", "écarts affichés");
          } else if (this.filtre === "toutes") this.annonceFiltre = "[n] lignes affichées";
          else this.annonceFiltre = this.sansEcarts ? "0 écart affiché" : "[n] écarts affichés";
        });
      },

      lienEcart(id) {
        const parametresEcart = new URLSearchParams({ ecart: id, filtre: this.filtre });
        return this.lienReleve("c5-detail-d-un-ecart.html", etat) + "&" + parametresEcart;
      },

      retenirRetour(id) {
        history.replaceState({ ...history.state, rapportReleve: { ecart: id, filtre: this.filtre } }, "");
      },

      placerFocusRetour(id) {
        const lien = id && this.lignesAffichees.some((ligne) => ligne.type && ligne.id === id)
          ? document.getElementById("c4-ecart-" + id) : null;
        (lien || this.$refs.titre).focus();
      },

      restaurerDepuisHistorique(evenement) {
        if (!evenement.persisted) return;
        this.mettreAJourRapport();
        this.connexionChangee();
        if (this.$refs.confirmation.open && !this.controlePossible) this.$refs.confirmation.close();
        if (history.state?.rapportReleve) {
          this.$nextTick(() => this.placerFocusRetour(history.state.rapportReleve.ecart));
        }
      },

      connexionChangee() {
        this.mettreAJourConnexion();
        if (this.horsConnexion && this.$refs.confirmation.open) this.$refs.confirmation.close();
      },

      ouvrirConfirmation() {
        if (!this.controlePossible) return;
        this.erreurConfirmation = "";
        this.$refs.confirmation.showModal();
        this.$refs.annuler.focus();
      },

      rendreFocusConfirmation() {
        this.$nextTick(() => (this.controlePossible ? this.$refs.marquer : this.$refs.titre).focus());
      },

      confirmerControle() {
        if (!this.controlePossible) return;
        if (!memoriserEcartsReleve(this.fournisseur, this.mois, "controle", this.comptes)) {
          this.$nextTick(() => { this.erreurConfirmation = "Le contrôle n’a pas pu être enregistré dans cet onglet."; });
          return;
        }
        this.controle = true;
        this.$refs.confirmation.close();
        const dernier = FOURNISSEURS_RELEVES_FICTIFS.every((fournisseur) => {
          const statutDuMois = statutReleve(fournisseur, this.mois);
          return estReleveControle(statutDuMois) || statutDuMois === "hors-outil";
        });
        this.annoncerFin(dernier);
      },

      annoncerFin(dernier) {
        this.$nextTick(() => {
          this.messageFin = "Relevé contrôlé. Il est classé dans l'historique : " + this.nomFournisseur + " · " + this.libelleMois + ".";
          if (dernier) this.messageFin += " Tous les relevés de " + this.libelleMois + " sont contrôlés.";
        });
      },
    });
  });

  // C7 · Chaque ligne est issue d'un relevé, lu dans la mémoire commune à C1, C4 et C5.
  Alpine.data("listeEcarts", () => {
    const parametres = new URLSearchParams(location.search);
    const etat = parametres.get("etat");
    const retour = parametres.has("ecart") ? {
      ecart: parametres.get("ecart"),
      onglet: parametres.get("onglet"),
      fournisseur: parametres.get("filtre-fournisseur"),
      mois: parametres.get("filtre-mois"),
    } : performance.getEntriesByType("navigation")[0]?.type === "back_forward" ? history.state?.listeEcarts : null;
    const onglets = [
      { id: "a-verifier", titre: "À vérifier", statut: "À vérifier", vide: "à vérifier" },
      { id: "reclames", titre: "Réclamés", statut: "Réclamé", vide: "réclamé" },
      { id: "regles", titre: "Réglés", statut: "Réglé", vide: "réglé" },
      { id: "non-fondes", titre: "Non fondés", statut: "Non fondé", vide: "non fondé" },
    ];
    const ongletReclames = ["apres-regle", "hors-connexion", "focus"].includes(etat);
    const ongletDemande = retour?.onglet ?? (ongletReclames ? "reclames" : etat);
    const actif = Math.max(0, onglets.findIndex(({ id }) => id === ongletDemande));

    return {
      onglets, actif,
      fournisseurs: FOURNISSEURS_RELEVES_FICTIFS,
      mois: MOIS_RELEVES_FICTIFS,
      filtreFournisseur: FOURNISSEURS_RELEVES_FICTIFS.includes(retour?.fournisseur)
        ? retour.fournisseur : (etat === "sans-resultat" ? "2" : ""),
      filtreMois: MOIS_RELEVES_FICTIFS.some(({ id }) => id === retour?.mois) ? retour.mois : "",
      ecarts: [],
      messageConnexion: "",
      messageVide: "",
      messageAction: "",
      erreurMemoire: "",
      aAnnuler: null,
      horsConnexion: false,
      nomFournisseurReleve,

      init() {
        this.chargerEcarts();
        this.connexionChangee();
        this.annoncerResultatVide();
        this.$nextTick(() => {
          if (retour) this.placerFocusRetour(retour.ecart);
          else if (etat === "focus" && !this.horsConnexion) {
            const premier = this.lignes(this.onglets[this.actif])[0];
            const bouton = premier && document.getElementById("c7-regler-" + premier.cle);
            (bouton || this.$refs.titre).focus();
          } else this.$refs.titre.focus();
          // La planche du succès utilise un écart déjà réglé dans les exemples partagés.
          if (etat === "apres-regle") {
            const exemple = this.ecarts.find(({ statut }) => statut === "Réglé");
            if (exemple) this.annoncerRegle(exemple);
          }
        });
        if (etat === "sombre") afficherPlancheSombre();
      },

      chargerEcarts() {
        this.ecarts = MOIS_RELEVES_FICTIFS.flatMap((mois) => FOURNISSEURS_RELEVES_FICTIFS.flatMap((fournisseur) => {
          const statut = statutReleve(fournisseur, mois.id);
          if (statut === "manquant" || statut === "hors-outil") return [];
          return lireEcartsReleve(fournisseur, mois.id).map((statut, index) => {
            const exemple = exemplesEcartReleve(fournisseur, mois.id)[index];
            return {
              ...exemple, statut, index, fournisseur, mois,
              cle: [mois.id, fournisseur, exemple.id].join("-"),
              nom: nomFournisseurReleve(fournisseur),
              commande: exemple.numero,
            };
          });
        }));
      },

      get ecartsFiltres() {
        return this.ecarts.filter(({ fournisseur, mois }) =>
          (!this.filtreFournisseur || fournisseur === this.filtreFournisseur)
          && (!this.filtreMois || mois.id === this.filtreMois));
      },
      lignes(onglet) { return this.ecartsFiltres.filter(({ statut }) => statut === onglet.statut); },
      texteOnglet(onglet) {
        const lignes = this.lignes(onglet);
        const prepares = lignes.every(({ mois }) => mois.id === MOIS_RELEVES_PREPARES);
        return onglet.titre + " (" + nombreDuReleve(lignes.length, prepares) + ")";
      },
      texteStatut(statut) { return statut === "À vérifier" ? statut : statut + " le [date]"; },

      annoncerResultatVide() {
        this.messageVide = "";
        this.$nextTick(() => {
          const onglet = this.onglets[this.actif];
          if (this.lignes(onglet).length) return;
          const fournisseur = this.filtreFournisseur ? " pour " + nomFournisseurReleve(this.filtreFournisseur) : "";
          const mois = this.mois.find(({ id }) => id === this.filtreMois);
          this.messageVide = "Aucun écart " + onglet.vide + fournisseur + (mois ? " en " + mois.libelle : "") + ".";
        });
      },
      boutonOnglet() { return document.getElementById("c7-onglet-" + this.onglets[this.actif].id); },
      choisirOnglet(index, auClavier = false) {
        this.actif = index;
        this.annoncerResultatVide();
        if (auClavier) this.$nextTick(() => this.boutonOnglet().focus());
      },
      clavierOnglets(evenement) {
        const dernier = this.onglets.length - 1;
        const index = { ArrowLeft: this.actif ? this.actif - 1 : dernier,
          ArrowRight: this.actif === dernier ? 0 : this.actif + 1, Home: 0, End: dernier }[evenement.key];
        if (index === undefined) return;
        evenement.preventDefault();
        this.choisirOnglet(index, true);
      },

      lienEcart(ligne) {
        const selection = new URLSearchParams({
          origine: "c7", fournisseur: ligne.fournisseur, mois: ligne.mois.id, ecart: ligne.id,
          onglet: this.onglets[this.actif].id,
          "filtre-fournisseur": this.filtreFournisseur, "filtre-mois": this.filtreMois,
        });
        if (etat === "hors-connexion") selection.set("etat", etat);
        return "c5-detail-d-un-ecart.html?" + selection;
      },
      retenirRetour(ligne) {
        history.replaceState({ ...history.state, listeEcarts: {
          ecart: ligne.cle, onglet: this.onglets[this.actif].id,
          fournisseur: this.filtreFournisseur, mois: this.filtreMois,
        } }, "");
      },
      placerFocusRetour(cle) {
        const lien = this.lignes(this.onglets[this.actif]).some((ligne) => ligne.cle === cle)
          ? document.getElementById("c7-voir-" + cle) : null;
        (lien || this.boutonOnglet()).focus();
      },
      restaurerDepuisHistorique(evenement) {
        if (!evenement.persisted) return;
        this.chargerEcarts();
        this.connexionChangee();
        this.annoncerResultatVide();
        const retour = history.state?.listeEcarts;
        if (retour) this.$nextTick(() => this.placerFocusRetour(retour.ecart));
      },
      connexionChangee() {
        this.horsConnexion = etat === "hors-connexion" || !navigator.onLine;
        this.messageConnexion = "";
        this.$nextTick(() => {
          if (this.horsConnexion) this.messageConnexion = "Hors connexion : les écarts restent lisibles, mais ne peuvent pas être modifiés. Réessayez quand la connexion revient.";
        });
      },

      changerStatut(ligne, avant, apres) {
        if (this.horsConnexion || !navigator.onLine) return false;
        const { fournisseur, mois, index } = ligne;
        const ecarts = lireEcartsReleve(fournisseur, mois.id).slice();
        if (ecarts[index] !== avant) return false;
        ecarts[index] = apres;
        this.erreurMemoire = "";
        if (!memoriserEcartsReleve(fournisseur, mois.id, statutReleve(fournisseur, mois.id), ecarts)) {
          this.$nextTick(() => { this.erreurMemoire = "La modification n’a pas pu être enregistrée dans ce navigateur."; });
          return false;
        }
        this.chargerEcarts();
        this.annoncerResultatVide();
        return true;
      },
      annoncerRegle(ligne) {
        this.aAnnuler = ligne;
        this.messageAction = "";
        this.$nextTick(() => {
          this.messageAction = "Écart marqué « Réglé » : " + ligne.nom + " · Commande " + ligne.commande + ".";
        });
      },
      marquerRegle(ligne) {
        if (!this.changerStatut(ligne, "Réclamé", "Réglé")) return;
        this.annoncerRegle(ligne);
        this.$nextTick(() => document.getElementById("c7-annuler").focus());
      },
      annulerRegle() {
        const ligne = this.aAnnuler;
        if (!ligne || !this.changerStatut(ligne, "Réglé", "Réclamé")) return;
        this.aAnnuler = null;
        this.messageAction = "";
        this.$nextTick(() => {
          const visible = this.lignes(this.onglets[this.actif]).some(({ cle }) => cle === ligne.cle);
          const bouton = visible ? document.getElementById("c7-regler-" + ligne.cle) : null;
          (bouton || this.boutonOnglet()).focus();
        });
      },
    };
  });

  // C9 · L'historique relit les mêmes exemples et statuts que les cartes de C1.
  Alpine.data("historiqueReleves", () => {
    const etat = new URLSearchParams(location.search).get("etat");
    const statuts = {
      "a-controler": "Relevé : À contrôler", controle: "Relevé : Contrôlé", reclame: "Relevé : Contrôlé",
      "hors-outil": "Relevé : Contrôlé hors de l'outil", manquant: "Pas encore de relevé",
    };
    return {
      fournisseurs: FOURNISSEURS_RELEVES_FICTIFS,
      filtreFournisseur: etat === "aucun-releve" ? "2" : (etat === "filtre" ? "1" : ""),
      apercuVide: etat === "aucun-releve",
      releves: [],
      horsConnexion: false,
      messageConnexion: "",
      messageVide: "",
      nomFournisseurReleve,

      init() {
        this.chargerReleves();
        this.connexionChangee();
        this.annoncerResultatVide();
        this.$nextTick(() => {
          const premierRapport = etat === "focus" && this.$refs.tableau.querySelector("tbody a");
          (premierRapport || this.$refs.titre).focus();
        });
        if (etat === "sombre") afficherPlancheSombre();
      },
      chargerReleves() {
        // Pour la planche vide, le mois sans relevé de C1 sert de période d'exemple.
        const moisAffiches = this.apercuVide
          ? MOIS_RELEVES_FICTIFS.filter(({ id }) => id === "aucun-releve") : MOIS_RELEVES_FICTIFS;
        this.releves = moisAffiches.slice().reverse().flatMap((mois) => {
          const releves = FOURNISSEURS_RELEVES_FICTIFS.map((fournisseur) => {
            const statut = statutReleve(fournisseur, mois.id);
            const rapport = statut !== "manquant" && statut !== "hors-outil";
            return {
              fournisseur, mois, rapport, cle: mois.id + "-" + fournisseur,
              nom: nomFournisseurReleve(fournisseur), texteStatut: statuts[statut], controle: estReleveControle(statut),
              ajout: rapport ? "[date]" : "—",
              ecarts: rapport ? nombreDuReleve(lireEcartsReleve(fournisseur, mois.id).length, mois.id === MOIS_RELEVES_PREPARES) : "—",
              manquant: statut === "manquant",
            };
          });
          return releves.some(({ manquant }) => !manquant) ? releves : [];
        });
      },
      get relevesFiltres() {
        if (!this.filtreFournisseur) return this.releves;
        const choix = this.releves.filter(({ fournisseur }) => fournisseur === this.filtreFournisseur);
        return choix.some(({ manquant }) => !manquant) ? choix : [];
      },
      changerFiltre() {
        this.apercuVide = false;
        this.chargerReleves();
        this.annoncerResultatVide();
      },
      annoncerResultatVide() {
        this.messageVide = "";
        this.$nextTick(() => {
          if (this.relevesFiltres.length) return;
          const fournisseur = this.filtreFournisseur ? " pour " + nomFournisseurReleve(this.filtreFournisseur) : "";
          this.messageVide = "Aucun relevé" + fournisseur + " en [année].";
        });
      },
      lienRapport(ligne) {
        const selection = new URLSearchParams({ fournisseur: ligne.fournisseur, mois: ligne.mois.id });
        if (etat === "hors-connexion") selection.set("etat", etat);
        return "c4-rapport-du-releve.html?" + selection;
      },
      connexionChangee() {
        this.horsConnexion = etat === "hors-connexion" || !navigator.onLine;
        this.messageConnexion = "";
        this.$nextTick(() => {
          if (this.horsConnexion) this.messageConnexion = "Hors connexion : l'historique reste lisible, mais les fichiers PDF ne peuvent pas être ouverts. Réessayez quand la connexion revient.";
        });
      },
      restaurerDepuisHistorique(evenement) {
        if (!evenement.persisted) return;
        this.chargerReleves();
        this.connexionChangee();
        this.annoncerResultatVide();
      },
    };
  });

  // C5, C5b et C6 · Le rapport et le détail lisent les mêmes statuts dans l’onglet.
  Alpine.data("detailEcart", () => {
    const parametres = new URLSearchParams(location.search);
    const etat = parametres.get("etat");
    const statutsApercu = { "non-fonde": "Non fondé", reclame: "Réclamé", regle: "Réglé" };
    const statutApercu = Object.hasOwn(statutsApercu, etat) ? statutsApercu[etat] : null;
    const ecartsParEtat = { "hors-connexion": "B", "non-fonde": "C", controle: "D" };
    const id = parametres.get("ecart") || ecartsParEtat[etat] || "A";
    const index = Math.max(0, EXEMPLES_ECART_RELEVE.findIndex((exemple) => exemple.id === id));
    const exemple = EXEMPLES_ECART_RELEVE[index];
    const depuisListe = parametres.get("origine") === "c7";
    const messageHorsConnexion = "Hors connexion : les écarts restent lisibles, mais ne peuvent pas être traités. Réessayez quand la connexion revient.";
    const cesDialogues = { nonFonde: "dialogueNonFonde", reclamer: "dialogueReclamer" };

    return contexteReleve("1", "normal", {
      ...exemple,
      controle: false,
      statut: "À vérifier",
      telephone: "",
      email: "",
      saisieTelephone: "",
      saisieEmail: "",
      dialogueActif: "",
      messageConnexion: "",
      messageAction: "",
      annonceStatut: "",
      erreurMemoire: "",
      numero: "", montant: "", attendue: "", versee: "",
      get numeroCommande() { return this.numero; },
      get prepare() { return lireRelevePrepare(this.fournisseur, this.mois); },
      get regleAppliquee() { return "[description] · " + (this.prepare?.taux ?? "[taux]"); },
      get nombreAVerifier() {
        return nombreDuReleve(this.comptes.filter((statut) => statut === "À vérifier").length, this.prepare);
      },
      get rappelEcart() {
        return this.nomFournisseur + " · Commande " + this.numeroCommande + " · " + this.libelleMois;
      },
      get rappelDifference() {
        return "Type : " + this.type.toLowerCase() + " · Différence : " + this.difference.toLowerCase();
      },
      get rappelTraitement() {
        if (this.statut === "Non fondé") return "Marqué « Non fondé » le [date].";
        if (this.statut === "Réglé") return "Réclamé le [date], réglé le [date].";
        if (this.statut !== "Réclamé") return "";
        return this.controle
          ? "Relevé contrôlé le [date]. Réclamé le [date] : seul « Réglé » reste possible."
          : "Réclamé le [date]. Quand le fournisseur a régularisé, marquez l'écart « Réglé ».";
      },
      get libelleRetour() { return depuisListe ? "Retour à la liste des écarts" : "Retour au rapport"; },
      get lienRetour() {
        if (depuisListe) {
          const retour = new URLSearchParams({ ecart: [this.mois, this.fournisseur, this.id].join("-") });
          for (const nom of ["onglet", "filtre-fournisseur", "filtre-mois"]) {
            if (parametres.has(nom)) retour.set(nom, parametres.get(nom));
          }
          if (this.horsConnexionForce) retour.set("etat", "hors-connexion");
          return "c7-liste-des-ecarts.html?" + retour;
        }
        const etatRapport = ETATS_RAPPORT_RELEVE.includes(etat) ? etat : null;
        const retour = new URLSearchParams({ ecart: this.id });
        const filtre = parametres.get("filtre");
        if (["ecarts", "toutes"].includes(filtre)) retour.set("filtre", filtre);
        return this.lienReleve("c4-rapport-du-releve.html", etatRapport) + "&" + retour;
      },
      get lienEmail() {
        const destinataire = this.email === "[email]" ? "" : encodeURIComponent(this.email).replace("%40", "@");
        const elements = ["[" + this.nomFournisseur + "]", "[Commande " + this.numeroCommande + "]", this.libelleMois];
        const objet = elements.join(" · ");
        const texte = elements.concat("[" + this.difference + "]").join("\r\n");
        return "mailto:" + destinataire + "?subject=" + encodeURIComponent(objet) + "&body=" + encodeURIComponent(texte);
      },

      cleCoordonnee(champ) {
        return "c6-fournisseur:" + this.fournisseur + ":" + champ;
      },
      get cleApercu() {
        if (statutApercu) return cleApercuEcarts(this.fournisseur, this.mois, etat) + ":" + this.id;
        const parcoursControle = this.releveControle && ["en-cours", "traites", "confirmation"].includes(etat);
        if (estApercuEcarts(etat) && !parcoursControle) {
          return cleApercuEcarts(this.fournisseur, this.mois, etat);
        }
        return null;
      },
      get comptes() {
        if (statutApercu) {
          const memorises = lireMemoireOnglet(this.cleApercu);
          if (memorises) return memorises.split("|");
          return EXEMPLES_ECART_RELEVE.map((_, position) => position === index ? statutApercu : "À vérifier");
        }
        return afficherEcartsReleve(this.fournisseur, this.mois, this.cleApercu ? etat : null);
      },
      mettreAJourDetail() {
        this.controle = this.releveControle || ["controle", "apres-confirmation", "dernier-releve"].includes(etat);
        this.statut = this.comptes[index] || "À vérifier";
        this.telephone = lireMemoireOnglet(this.cleCoordonnee("telephone")) ?? (this.fournisseur === "2" ? "" : "[numéro]");
        this.email = lireMemoireOnglet(this.cleCoordonnee("email")) ?? (this.fournisseur === "3" ? "" : "[email]");
      },
      init() {
        Object.assign(this, exemplesEcartReleve(this.fournisseur, this.mois)[index]);
        this.mettreAJourDetail();
        this.connexionChangee();
        this.$nextTick(() => this.$refs.titre.focus());
      },
      restaurerDepuisHistorique(evenement) {
        if (!evenement.persisted) return;
        this.mettreAJourDetail();
        this.connexionChangee();
      },
      connexionChangee() {
        this.mettreAJourConnexion();
        this.messageConnexion = "";
        if (this.horsConnexion && this.dialogueActif) this.$refs[cesDialogues[this.dialogueActif]].close();
        this.$nextTick(() => { this.messageConnexion = this.horsConnexion ? messageHorsConnexion : ""; });
      },
      get traitementPossible() {
        return navigator.onLine && !this.horsConnexion && !this.controle && this.statut === "À vérifier";
      },
      ouvrirDialogue(action) {
        if (!this.traitementPossible) return;
        this.erreurMemoire = "";
        this.dialogueActif = action;
        this.$refs[cesDialogues[action]].showModal();
        if (action === "nonFonde") this.$refs.annulerDialogueNonFonde.focus();
        else this.placerFocusReclamation();
      },
      placerFocusReclamation() {
        const actions = this.$refs.dialogueReclamer.querySelectorAll("input, a[href^='mailto:'], button:not(:disabled)");
        const premier = Array.from(actions).find((action) => action.getClientRects().length);
        premier?.focus();
      },
      rendreFocus(action) {
        this.dialogueActif = "";
        this.erreurMemoire = "";
        if (action === "reclamer") {
          this.saisieTelephone = "";
          this.saisieEmail = "";
          afficherErreurChamp(this.$refs.formulaireEmail.querySelector("input"), "");
        }
        this.$nextTick(() => {
          const origine = this.$refs[action];
          (origine?.offsetParent && !origine.disabled ? origine : this.$refs.titre).focus();
        });
      },
      signalerErreurMemoire() {
        this.erreurMemoire = "";
        this.$nextTick(() => { this.erreurMemoire = "La modification n’a pas pu être enregistrée dans ce navigateur."; });
      },
      changerStatut(statut, message = "") {
        const comptes = this.comptes.slice();
        comptes[index] = statut;
        const enregistrer = this.cleApercu
          ? ecrireMemoireOnglet(this.cleApercu, comptes.join("|"))
          : memoriserEcartsReleve(this.fournisseur, this.mois, statutReleve(this.fournisseur, this.mois), comptes);
        if (!enregistrer) {
          this.signalerErreurMemoire();
          return false;
        }
        this.statut = statut;
        this.erreurMemoire = "";
        this.messageAction = "";
        this.annonceStatut = "";
        this.$nextTick(() => {
          this.messageAction = message;
          if (!message) this.annonceStatut = ["Statut : " + statut, this.rappelTraitement].filter(Boolean).join(". ");
        });
        return true;
      },
      marquerNonFonde() {
        if (!this.$refs.dialogueNonFonde.open || !this.traitementPossible) return;
        if (this.changerStatut("Non fondé", "Écart marqué « Non fondé ».")) this.$refs.dialogueNonFonde.close();
      },
      marquerReclame() {
        if (!this.$refs.dialogueReclamer.open || !this.traitementPossible) return;
        if (this.changerStatut("Réclamé", "Écart marqué « Réclamé ».")) this.$refs.dialogueReclamer.close();
      },
      annulerMarquage() {
        if (!navigator.onLine || this.horsConnexion || this.controle || this.statut !== "Non fondé") return;
        if (this.changerStatut("À vérifier")) this.$nextTick(() => this.$refs.nonFonde.focus());
      },
      marquerRegle() {
        if (!navigator.onLine || this.horsConnexion || this.statut !== "Réclamé") return;
        if (this.changerStatut("Réglé")) this.$nextTick(() => this.$refs.titre.focus());
      },
      enregistrerCoordonnee(champ, formulaire) {
        if (!this.traitementPossible || !this.$refs.dialogueReclamer.open) return;
        const saisie = champ === "email" ? "saisieEmail" : "saisieTelephone";
        const valeur = this[saisie].trim();
        if (!validerFormulaire(formulaire)) {
          // La validation commune pose le focus et l'icône ; C6 fournit son propre libellé.
          const texte = formulaire.querySelector('[role="alert"] .message span');
          if (champ === "email" && texte) {
            texte.textContent = "";
            this.$nextTick(() => { texte.textContent = "Adresse incomplète : écrivez-la sous la forme nom@domaine.fr."; });
          }
          return;
        }
        if (!valeur) return;
        if (!ecrireMemoireOnglet(this.cleCoordonnee(champ), valeur)) {
          this.signalerErreurMemoire();
          return;
        }
        this[champ] = valeur;
        this[saisie] = "";
        this.erreurMemoire = "";
        this.$nextTick(() => this.placerFocusReclamation());
      },
    });
  });
});
