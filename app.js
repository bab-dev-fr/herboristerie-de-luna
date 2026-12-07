(() => {
  "use strict";

  const VENTE_LIBRE = window.VENTE_LIBRE || {};
  const PLANTES = (window.PLANTES || []).map((p) => ({
    autresNoms: [], parties: [], proprietes: [], usages: [], precautions: [], confusions: null, sechage: "", preparation: "",
    ...p,
    libre: p.libre || VENTE_LIBRE[p.id] || null
  }));
  const PROPRIETES = window.PROPRIETES || {};
  const PHOTOS = window.PHOTOS || {};
  const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const MOIS_ABREGE = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const MOIS_COURT =["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const app = document.getElementById("app");

  // ---------- état ----------
  const etat = { recherche: "", propriete: "", mois: 0, afficher: "" };
  const favoris = new Set(JSON.parse(localStorage.getItem("herbier-favoris") || "[]"));
  const sauverFavoris = () => localStorage.setItem("herbier-favoris", JSON.stringify([...favoris]));

  // ---------- utilitaires ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sansAccent = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const moisDe = (p) => [...new Set(p.parties.flatMap((x) => x.mois || []))];
  const moisActuel = new Date().getMonth() + 1;

  function plage(mois) {
    // [5,6,7] -> "mai à juillet" ; gère les mois isolés
    const m = [...mois].sort((a, b) => a - b);
    if (m.length === 12) return "toute l'année";
    if (m.length === 1) return MOIS[m[0] - 1];
    const suite = m.every((v, i) => i === 0 || v === m[i - 1] + 1);
    return suite ? `${MOIS[m[0] - 1]} à ${MOIS[m[m.length - 1] - 1]}` : m.map((x) => MOIS[x - 1]).join(", ");
  }

  function photo(p, classe) {
    const ph = PHOTOS[p.id];
    if (!ph) return `<div class="${classe} sans-photo" aria-hidden="true">🌿</div>`;
    return `<img class="${classe}" src="${esc(ph.src)}" alt="${esc(p.nom)} (${esc(p.latin)})" loading="lazy">`;
  }

  function etiquettes(p) {
    return p.proprietes.map((k) => `<span class="etiquette">${esc(PROPRIETES[k] || k)}</span>`).join("");
  }

  function boutonFavori(p) {
    const on = favoris.has(p.id);
    return `<button type="button" class="favori${on ? " actif" : ""}" data-favori="${p.id}" aria-pressed="${on}" title="${on ? "Retirer des favoris" : "Ajouter aux favoris"}">${on ? "★" : "☆"}</button>`;
  }

  function carte(p) {
    const recolte = moisDe(p).includes(moisActuel);
    return `
      <article class="carte">
        <a href="#/plante/${p.id}" class="carte-lien">
          ${photo(p, "carte-photo")}
          <div class="carte-texte">
            <h2>${esc(p.nom)}</h2>
            <p class="latin">${esc(p.latin)}</p>
            <div class="etiquettes">${etiquettes(p)}</div>
            ${recolte ? `<p class="maintenant">À récolter ce mois-ci</p>` : ""}
            ${p.libre ? `<p class="libre-carte">Vente libre</p>` : ""}
          </div>
        </a>
        ${boutonFavori(p)}
      </article>`;
  }

  // ---------- vues ----------
  function filtrer() {
    const q = sansAccent(etat.recherche.trim());
    return PLANTES.filter((p) => {
      if (etat.propriete && !p.proprietes.includes(etat.propriete)) return false;
      if (etat.mois && !moisDe(p).includes(etat.mois)) return false;
      if (etat.afficher === "libre" && !p.libre) return false;
      if (etat.afficher === "pharmacie" && p.libre) return false;
      if (etat.afficher === "cueillette" && p.importee) return false;
      if (etat.afficher === "importee" && !p.importee) return false;
      if (!q) return true;
      const texte = sansAccent([p.nom, p.latin, p.famille, ...p.autresNoms, ...p.usages, ...p.proprietes.map((k) => PROPRIETES[k])].join(" "));
      return texte.includes(q);
    }).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  }

  function vueAccueil() {
    const options = Object.entries(PROPRIETES).map(([k, v]) => `<option value="${k}"${etat.propriete === k ? " selected" : ""}>${esc(v)}</option>`).join("");
    const optMois = MOIS.map((m, i) => `<option value="${i + 1}"${etat.mois === i + 1 ? " selected" : ""}>${m}${i + 1 === moisActuel ? " (ce mois-ci)" : ""}</option>`).join("");
    app.innerHTML = `
      <header class="accueil">
        <img src="charte/logo-rond.jpg" alt="L'herboristerie de Luna" class="logo-rond">
        <p>Plantes médicinales : reconnaître, récolter, utiliser avec prudence.</p>
      </header>
      <section class="filtres" aria-label="Recherche et filtres">
        <input type="search" id="recherche" placeholder="Rechercher une plante, un nom latin, un usage…" value="${esc(etat.recherche)}" autocomplete="off">
        <div class="selecteurs">
          <label>Pour <select id="propriete"><option value="">tous les usages</option>${options}</select></label>
          <label>Afficher <select id="afficher">
            <option value="">toutes les plantes</option>
            <option value="libre"${etat.afficher === "libre" ? " selected" : ""}>en vente libre</option>
            <option value="pharmacie"${etat.afficher === "pharmacie" ? " selected" : ""}>réservées aux pharmacies</option>
            <option value="cueillette"${etat.afficher === "cueillette" ? " selected" : ""}>à cueillir ou cultiver en France</option>
            <option value="importee"${etat.afficher === "importee" ? " selected" : ""}>à acheter (exotiques…)</option>
          </select></label>
          <label>Récolte en <select id="mois"><option value="0">toute l'année</option>${optMois}</select></label>
        </div>
      </section>
      <div class="barre-liste">
        <p class="compteur" id="compteur" aria-live="polite"></p>
        <button type="button" class="bouton-cartes" id="cartes-liste" data-imprimer="cartes" title="Imprimer les plantes affichées en cartes à découper">🃏 Imprimer en cartes</button>
      </div>
      <section class="grille" id="grille"></section>`;
    majGrille();
    const r = document.getElementById("recherche");
    r.addEventListener("input", () => { etat.recherche = r.value; majGrille(); });
    document.getElementById("propriete").addEventListener("change", (e) => { etat.propriete = e.target.value; majGrille(); });
    document.getElementById("mois").addEventListener("change", (e) => { etat.mois = Number(e.target.value); majGrille(); });
    document.getElementById("afficher").addEventListener("change", (e) => { etat.afficher = e.target.value; majGrille(); });
  }

  function majGrille() {
    const liste = filtrer();
    document.getElementById("compteur").textContent = `${liste.length} plante${liste.length > 1 ? "s" : ""}`;
    const bc = document.getElementById("cartes-liste");
    bc.dataset.ids = liste.map((p) => p.id).join(",");
    bc.textContent = `🃏 Imprimer ces ${liste.length} plante${liste.length > 1 ? "s" : ""} en cartes`;
    bc.hidden = !liste.length;
    document.getElementById("grille").innerHTML = liste.length
      ? liste.map(carte).join("")
      : `<p class="vide">Aucune plante ne correspond. Essayez un autre mot ou retirez un filtre.</p>`;
  }

  function calendrierPlante(p) {
    const lignes = p.parties.filter((x) => x.mois && x.mois.length).map((x) => `
      <div class="cal-ligne">
        <span class="cal-nom">${esc(x.partie)}</span>
        <div class="cal-mois">${MOIS_COURT.map((m, i) => `<span class="${x.mois.includes(i + 1) ? "on" : ""}${i + 1 === moisActuel ? " courant" : ""}" title="${MOIS[i]}">${m}</span>`).join("")}</div>
      </div>`).join("");
    return `<div class="calendrier">${lignes}</div>`;
  }

  function vuePlante(id) {
    const p = PLANTES.find((x) => x.id === id);
    if (!p) { app.innerHTML = `<p class="vide">Plante introuvable. <a href="#/">Retour à la liste</a></p>`; return; }
    const ph = PHOTOS[p.id];
    const credit = ph ? `<figcaption>Photo : ${esc(ph.auteur)} — ${ph.licenceUrl ? `<a href="${esc(ph.licenceUrl)}" target="_blank" rel="noopener">${esc(ph.licence)}</a>` : esc(ph.licence)} — <a href="${esc(ph.page)}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption>` : "";
    document.title = `${p.nom} — L'herboristerie de Luna`;
    app.innerHTML = `
      <article class="fiche">
        <img src="charte/logo-rond.jpg" alt="" class="imprime-seulement logo-impression">
        <a href="#/" class="retour">← Toutes les plantes</a>
        <div class="fiche-haut">
          <figure class="fiche-figure">${photo(p, "fiche-photo")}${credit}</figure>
          <div class="fiche-identite">
            <div class="titre-ligne"><h1>${esc(p.nom)}</h1>${boutonFavori(p)}</div>
            <div class="impression" role="group" aria-label="Imprimer cette fiche">
              <span>🖨 Imprimer :</span>
              <button type="button" data-imprimer="a4" title="Fiche complète sur une page A4">A4</button>
              <button type="button" data-imprimer="a5" title="Fiche complète au format A5 (demi-page)">A5</button>
              <button type="button" data-imprimer="cartes" data-ids="${p.id}" title="Carte à jouer 8,8 × 11,8 cm avec dos illustré, à découper et plier">Carte</button>
            </div>
            <p class="latin grand">${esc(p.latin)}</p>
            <p class="famille">Famille des ${esc(p.famille)}${p.autresNoms.length ? ` · Aussi appelée : ${p.autresNoms.map(esc).join(", ")}` : ""}</p>
            <p>${esc(p.description)}</p>
            <div class="etiquettes">${etiquettes(p)}</div>
            <p class="statut ${p.libre ? "statut-libre" : "statut-pharma"}">${p.libre
              ? `<strong>En vente libre</strong> (décret n° 2008-841) — partie autorisée : ${esc(p.libre)}`
              : `<strong>Vente réservée aux pharmacies</strong> : cette plante ne figure pas sur la liste des plantes libérées.`}</p>
          </div>
        </div>

        <section class="bloc">
          <h2>${p.importee ? "Partie utilisée" : "Récolte"}</h2>
          ${p.importee ? `<p class="note-importee">Cette plante s'achète en général séchée, chez un herboriste ou en pharmacie (plante exotique, cueillette réglementée ou réservée aux professionnels).</p>` : calendrierPlante(p)}
          <ul class="liste">${p.parties.map((x) => `<li><strong>${esc(x.partie)}</strong>${x.mois && x.mois.length ? ` (${plage(x.mois)})` : ""}${x.conseil ? ` : ${esc(x.conseil)}` : ""}</li>`).join("")}</ul>
          ${p.sechage ? `<p><strong>${p.importee ? "Conservation" : "Séchage"} :</strong> ${esc(p.sechage)}</p>` : ""}
        </section>

        ${p.confusions ? `<section class="bloc alerte-confusion"><h2>⚠ Risque de confusion</h2><p>${esc(p.confusions)}</p></section>` : ""}

        <section class="bloc">
          <h2>Propriétés et usages</h2>
          <ul class="liste">${p.usages.map((u) => `<li>${esc(u)}</li>`).join("")}</ul>
          ${p.preparation ? `<p><strong>Préparation :</strong> ${esc(p.preparation)}</p>` : ""}
        </section>

        <section class="bloc alerte-precaution">
          <h2>Précautions</h2>
          <ul class="liste">${p.precautions.map((u) => `<li>${esc(u)}</li>`).join("")}</ul>
        </section>

        <p class="note imprime-seulement">Fiche imprimée depuis L'herboristerie de Luna — ${esc(location.href.split("#")[0])}</p>
        <p class="note">Usages traditionnels d'après les monographies de l'Agence européenne du médicament (EMA) et la littérature de référence. Cette fiche ne remplace pas un avis médical.</p>
      </article>`;
    window.scrollTo(0, 0);
  }

  function vueCalendrier() {
    const choisi = etat.mois || moisActuel;
    const liste = PLANTES.flatMap((p) => p.parties.filter((x) => (x.mois || []).includes(choisi)).map((x) => ({ p, x })))
      .sort((a, b) => a.p.nom.localeCompare(b.p.nom, "fr"));
    app.innerHTML = `
      <section class="bloc">
        <h1>Que récolter en ${MOIS[choisi - 1]} ?</h1>
        <div class="mois-boutons">${MOIS.map((m, i) => `<button type="button" data-mois="${i + 1}" class="${i + 1 === choisi ? "actif" : ""}">${MOIS_ABREGE[i]}</button>`).join("")}</div>
        ${liste.length ? `<ul class="recolte-liste">${liste.map(({ p, x }) => `
          <li><a href="#/plante/${p.id}">${photo(p, "mini-photo")}<span><strong>${esc(p.nom)}</strong><br><small>${esc(x.partie)}</small></span></a></li>`).join("")}</ul>`
          : `<p class="vide">Rien à récolter ce mois-ci parmi les plantes de l'herboristerie.</p>`}
        <p class="note">Périodes indicatives pour la France tempérée de plaine : avancez ou retardez selon votre région, l'altitude et l'année.</p>
      </section>`;
    app.querySelectorAll("[data-mois]").forEach((b) => b.addEventListener("click", () => { etat.mois = Number(b.dataset.mois); vueCalendrier(); }));
  }

  function vueFavoris() {
    const liste = PLANTES.filter((p) => favoris.has(p.id)).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
    app.innerHTML = `
      <div class="barre-liste">
        <h1 class="titre-page">Mes favoris</h1>
        ${liste.length ? `<button type="button" class="bouton-cartes" data-imprimer="cartes" data-ids="${liste.map((p) => p.id).join(",")}">🃏 Imprimer mes favoris en cartes</button>` : ""}
      </div>
      <section class="grille">${liste.length ? liste.map(carte).join("") : `<p class="vide">Aucun favori pour l'instant. Touchez ☆ sur une plante pour l'ajouter.</p>`}</section>`;
  }

  function vueAPropos() {
    const credits = PLANTES.filter((p) => PHOTOS[p.id]).map((p) => {
      const ph = PHOTOS[p.id];
      return `<li>${esc(p.nom)} : ${esc(ph.auteur)}, ${esc(ph.licence)} — <a href="${esc(ph.page)}" target="_blank" rel="noopener">source</a></li>`;
    }).join("");
    app.innerHTML = `
      <section class="bloc">
        <h1>À propos</h1>
        <p>L'herboristerie de Luna rassemble des fiches pratiques sur des plantes médicinales courantes en France : comment les reconnaître, quand et comment les récolter, à quoi elles servent traditionnellement et quelles précautions prendre.</p>
        <h2>Avertissement</h2>
        <ul class="liste">
          <li>Les informations sont données à titre éducatif et ne remplacent pas l'avis d'un médecin, d'un pharmacien ou d'un herboriste.</li>
          <li>Demandez toujours conseil en cas de grossesse, d'allaitement, pour un enfant, une personne âgée, ou si vous prenez un traitement.</li>
          <li>Ne consommez jamais une plante sauvage sans être certain de son identité : certaines plantes mortelles ressemblent à des plantes médicinales.</li>
          <li>Ne cueillez pas au bord des routes, dans les champs traités ou les zones polluées, et respectez les espèces protégées : ne prélevez qu'une petite partie de chaque station.</li>
        </ul>
        <h2>Sources</h2>
        <ul class="liste">
          <li>Agence européenne du médicament (EMA), Comité des médicaments à base de plantes (HMPC) : monographies communautaires.</li>
          <li>ESCOP, monographies des plantes médicinales.</li>
          <li>Pharmacopée française, liste A des plantes médicinales.</li>
          <li>Décret n° 2008-841 du 22 août 2008 (article D4211-11 du Code de la santé publique) : liste des 148 plantes médicinales dont la vente est autorisée hors des pharmacies, avec les parties autorisées.</li>
        </ul>
        <h2>Crédits photos</h2>
        <ul class="liste petit">${credits || "<li>Aucune photo.</li>"}</ul>
        <p>Application libre et gratuite, utilisable sans connexion une fois ouverte. Sur téléphone, utilisez « Ajouter à l'écran d'accueil » pour l'installer.</p>
      </section>`;
  }

  // ---------- impression ----------
  const PAGES = {
    a4: "@page { size: A4; margin: 14mm; }",
    a5: "@page { size: A5; margin: 9mm; }",
    cartes: "@page { size: A4 portrait; margin: 10mm; }",
    // Pour un imprimeur : une page = une carte (8,8 × 11,8 cm)
    rectos: "@page { size: 88mm 118mm; margin: 0; }",
    verso: "@page { size: 88mm 118mm; margin: 0; }",
    // Avec fonds perdus de 3 mm tout autour, que l'imprimeur coupe
    fonds: "@page { size: 94mm 124mm; margin: 0; }"
  };

  // Première phrase d'un texte, coupée à n caractères au besoin
  function court(t, n) {
    const phrase = String(t || "").split(/(?<=[.!?])\s(?=[A-ZÀ-Ý])/)[0];
    return phrase.length <= n ? phrase : phrase.slice(0, n).replace(/[\s,;:—-]+\S*$/, "") + "…";
  }

  const DOS = {
    sapin: "Vert sapin", creme: "Crème", sauge: "Sauge", bleu: "Bleu", rose: "Rose", ocre: "Ocre"
  };

  function carteImpression(p, dos) {
    const ph = PHOTOS[p.id];
    const lignes = p.parties.filter((x) => x.mois && x.mois.length).slice(0, 2);
    const recolte = p.importee || !lignes.length
      ? `<p class="c-petit">S'achète séché : ${esc(p.parties.map((x) => x.partie).join(", ").toLowerCase())}.</p>`
      : lignes.map((x) => `
          <div class="c-cal"><span>${esc(court(x.partie, 40))}</span>
            <div>${MOIS_COURT.map((m, i) => `<i class="${x.mois.includes(i + 1) ? "on" : ""}">${m}</i>`).join("")}</div></div>`).join("");
    return `
      <div class="paire" style="--dos: url('charte/dos-${dos}.jpg')">
        <section class="face recto">
          <div class="c-photo">${ph ? `<img src="${esc(ph.src)}" alt="">` : `<div class="c-sans-photo">🌿</div>`}</div>
          <div class="c-corps">
            <h2>${esc(p.nom)}</h2>
            <p class="c-latin">${esc(p.latin)} <span>· ${esc(p.famille)}</span></p>
            <div class="c-tags">${p.proprietes.slice(0, 3).map((k) => `<span>${esc(PROPRIETES[k] || k)}</span>`).join("")}<span class="c-statut">${p.libre ? "✓ Vente libre" : "Pharmacie"}</span></div>
            <h4>${p.importee ? "Partie utilisée" : "Récolte"}</h4>
            ${recolte}
            <h4>Usages</h4>
            <ul>${p.usages.slice(0, 2).map((u) => `<li>${esc(court(u, 110))}</li>`).join("")}</ul>
            <div class="c-alerte">
              <h4>Précautions</h4>
              <ul>${p.precautions.slice(0, 2).map((u) => `<li>${esc(court(u, 150))}</li>`).join("")}</ul>
            </div>
            ${p.confusions ? `<p class="c-confusion">⚠ ${esc(court(p.confusions, 105))}</p>` : ""}
          </div>
          <p class="c-pied">L'herboristerie de Luna · ne remplace pas un avis médical</p>
        </section>
        <section class="face dos"><img src="charte/dos-${dos}.jpg" alt=""></section>
      </div>`;
  }

  // Si le texte d'une face déborde, on allège pas à pas (jamais les précautions ni les confusions)
  function ajusterCartes(zone) {
    const etapes = [
      (f) => { f.querySelector(".c-photo").style.height = "38mm"; },
      (f) => { const u = f.querySelectorAll(".c-corps > ul li"); if (u.length > 1) u[u.length - 1].remove(); },
      (f) => { f.querySelector(".c-photo").style.height = "31mm"; },
      (f) => { const c = f.querySelectorAll(".c-cal"); if (c.length > 1) c[c.length - 1].remove(); },
      (f) => { f.querySelector(".c-corps").style.fontSize = "6.4pt"; },
      (f) => { f.querySelector(".c-photo").style.height = "24mm"; }
    ];
    const deborde = (f) => {
      const dernier = [...f.querySelector(".c-corps").children].pop();
      return dernier.getBoundingClientRect().bottom > f.querySelector(".c-pied").getBoundingClientRect().top - 2;
    };
    zone.querySelectorAll(".recto").forEach((f) => {
      for (const etape of etapes) {
        if (!deborde(f)) break;
        etape(f);
      }
    });
  }

  // Petite fenêtre pour choisir la couleur du dos des cartes
  function choisirDos(nombre) {
    return new Promise((resolve) => {
      let d = document.getElementById("choix-dos");
      if (!d) {
        d = document.createElement("dialog");
        d.id = "choix-dos";
        document.body.appendChild(d);
      }
      const dernier = localStorage.getItem("herbier-dos") || "sapin";
      d.innerHTML = `
        <form method="dialog">
          <h2>Dos des cartes</h2>
          <p>${nombre} carte${nombre > 1 ? "s" : ""}. Choisissez un dos : un aperçu s'affiche ensuite, avec le choix entre une planche A4 à découper ou une carte par page.</p>
          <div class="dos-choix">${Object.entries(DOS).map(([k, v]) => `
            <button value="${k}" class="${k === dernier ? "actif" : ""}"><img src="charte/dos-${k}.jpg" alt=""><span>${v}</span></button>`).join("")}</div>
          <button value="" class="annuler">Annuler</button>
        </form>`;
      d.addEventListener("close", () => {
        if (d.returnValue) localStorage.setItem("herbier-dos", d.returnValue);
        resolve(d.returnValue || null);
      }, { once: true });
      d.returnValue = "";
      d.showModal();
    });
  }

  function stylePage(format, fonds = false) {
    document.getElementById("style-page")?.remove();
    const st = document.createElement("style");
    st.id = "style-page";
    st.textContent = PAGES[fonds ? "fonds" : format];
    document.head.appendChild(st);
    document.documentElement.dataset.impression = format;
    if (fonds) document.documentElement.dataset.fonds = "";
    else delete document.documentElement.dataset.fonds;
  }

  async function imprimer(format, ids) {
    if (format === "cartes") {
      // On choisit le dos, puis on passe par la page d'aperçu des cartes
      const dos = await choisirDos(ids.length);
      if (dos) {
        sessionStorage.setItem("herbier-cartes-retour", location.hash || "#/");
        location.hash = `#/cartes/${dos}/${ids.join(",")}`;
      }
      return;
    }
    stylePage(format);
    window.print();
  }

  function finImpression() {
    if (location.hash.startsWith("#/cartes/")) return; // l'aperçu reste affiché
    delete document.documentElement.dataset.impression;
    document.getElementById("style-page")?.remove();
  }
  window.addEventListener("afterprint", finImpression);

  function quitterApercu() {
    const zone = document.getElementById("zone-cartes");
    if (zone) zone.remove();
    document.body.classList.remove("apercu-cartes");
    delete document.documentElement.dataset.impression;
    delete document.documentElement.dataset.fonds;
    document.getElementById("style-page")?.remove();
  }

  async function vueApercuCartes(dos, ids) {
    if (!DOS[dos]) dos = "sapin";
    const liste = ids.map((id) => PLANTES.find((p) => p.id === id)).filter(Boolean);
    const retour = sessionStorage.getItem("herbier-cartes-retour") || "#/";
    app.innerHTML = `
      <section class="bloc apercu-barre">
        <a href="${esc(retour)}" class="retour">← Retour</a>
        <h1>Aperçu des cartes</h1>
        <p>${liste.length} carte${liste.length > 1 ? "s" : ""}. Dans la fenêtre d'impression, choisissez l'échelle <strong>« Par défaut »</strong> ou <strong>100 %</strong> (pas « Ajuster »).</p>
        <div class="apercu-actions">
          <label>Dos <select id="apercu-dos">${Object.entries(DOS).map(([k, v]) => `<option value="${k}"${k === dos ? " selected" : ""}>${v}</option>`).join("")}</select></label>
        </div>
        <div class="apercu-modes">
          <div>
            <button type="button" class="bouton-cartes" data-mode="cartes">🖨 Planche A4 à découper</button>
            <small>Recto et verso côte à côte, ${Math.ceil(liste.length / 2)} page${liste.length > 2 ? "s" : ""} A4 : découpez sur les pointillés et pliez au milieu.</small>
          </div>
          <div>
            <button type="button" class="bouton-cartes" data-mode="rectos">🖨 Rectos (1 par page)</button>
            <small>Toutes les faces dans un seul fichier, ${liste.length} page${liste.length > 1 ? "s" : ""} au format de la carte (8,8 × 11,8 cm). Choisissez « Enregistrer au format PDF ».</small>
          </div>
          <div>
            <button type="button" class="bouton-cartes" data-mode="verso">🖨 Verso (1 page)</button>
            <small>Le dos choisi, seul sur une page au format de la carte.</small>
          </div>
        </div>
        <label class="apercu-fonds"><input type="checkbox" id="apercu-fonds"${localStorage.getItem("herbier-fonds") === "0" ? "" : " checked"}>
          Fonds perdus de 3 mm pour les rectos et le verso (pour un imprimeur : pages de 9,4 × 12,4 cm, recoupées à 8,8 × 11,8 cm)</label>
      </section>`;
    stylePage("cartes");
    document.body.classList.add("apercu-cartes");
    let zone = document.getElementById("zone-cartes");
    if (!zone) {
      zone = document.createElement("div");
      zone.id = "zone-cartes";
      document.body.insertBefore(zone, document.querySelector(".pied"));
    }
    zone.innerHTML = liste.map((p) => carteImpression(p, dos)).join("");
    // On attend les photos (3 s au plus) avant de vérifier que le texte tient sur chaque carte
    await Promise.race([
      Promise.all([...zone.querySelectorAll("img")].map((i) => i.decode().catch(() => {}))),
      new Promise((r) => setTimeout(r, 3000))
    ]);
    ajusterCartes(zone);
    document.getElementById("apercu-dos").addEventListener("change", (e) => {
      localStorage.setItem("herbier-dos", e.target.value);
      location.replace(`#/cartes/${e.target.value}/${ids.join(",")}`);
    });
    document.getElementById("apercu-fonds").addEventListener("change", (e) => localStorage.setItem("herbier-fonds", e.target.checked ? "1" : "0"));
    app.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
      ajusterCartes(zone);
      const fonds = b.dataset.mode !== "cartes" && document.getElementById("apercu-fonds").checked;
      stylePage(b.dataset.mode, fonds);
      // Après l'impression, on revient à l'aperçu en planche
      window.addEventListener("afterprint", () => stylePage("cartes"), { once: true });
      window.print();
    }));
    window.scrollTo(0, 0);
  }

  app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-imprimer]");
    if (!b) return;
    imprimer(b.dataset.imprimer, (b.dataset.ids || "").split(",").filter(Boolean));
  });

  // ---------- routeur ----------
  function router() {
    const h = location.hash.replace(/^#\/?/, "");
    const [route, param, param2] = h.split("/");
    document.title = "L'herboristerie de Luna";
    if (route !== "cartes") quitterApercu();
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("actif", a.dataset.nav === (route || "accueil") || (route === "plante" && a.dataset.nav === "accueil")));
    if (route === "cartes") vueApercuCartes(param, decodeURIComponent(param2 || "").split(",").filter(Boolean));
    else if (route === "plante") vuePlante(decodeURIComponent(param || ""));
    else if (route === "calendrier") vueCalendrier();
    else if (route === "favoris") vueFavoris();
    else if (route === "apropos") vueAPropos();
    else vueAccueil();
  }

  // Favoris : délégation d'événement (fonctionne sur toutes les vues)
  app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-favori]");
    if (!b) return;
    e.preventDefault();
    const id = b.dataset.favori;
    favoris.has(id) ? favoris.delete(id) : favoris.add(id);
    sauverFavoris();
    const on = favoris.has(id);
    b.classList.toggle("actif", on);
    b.textContent = on ? "★" : "☆";
    b.setAttribute("aria-pressed", on);
    b.title = on ? "Retirer des favoris" : "Ajouter aux favoris";
    if (location.hash.startsWith("#/favoris")) vueFavoris();
  });

  // Avertissement à la première visite
  const bandeau = document.getElementById("avertissement");
  if (!localStorage.getItem("herbier-avertissement")) bandeau.hidden = false;
  document.getElementById("ok-avertissement").addEventListener("click", () => {
    localStorage.setItem("herbier-avertissement", "1");
    bandeau.hidden = true;
  });

  window.addEventListener("hashchange", router);
  router();

  // Fonctionnement hors connexion
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
