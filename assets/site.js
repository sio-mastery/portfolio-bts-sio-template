/* =====================================================================
   Moteur du portfolio : construit les pages à partir de donnees.js.
   Tu n'as normalement pas besoin de modifier ce fichier.
   ===================================================================== */

(function () {
    'use strict';

    /* DONNEES est déclaré avec const dans donnees.js : on le lit directement */
    var D = DONNEES;
    var id = D.identite;
    var page = document.body.dataset.page;

    /* Les 6 compétences du bloc 1 (épreuve E5) */
    var COMPETENCES = {
        1: { court: 'Patrimoine', long: 'Gérer le patrimoine informatique' },
        2: { court: 'Incidents', long: 'Répondre aux incidents et aux demandes d\'assistance et d\'évolution' },
        3: { court: 'Présence en ligne', long: 'Développer la présence en ligne de l\'organisation' },
        4: { court: 'Projet', long: 'Travailler en mode projet' },
        5: { court: 'Mise à disposition', long: 'Mettre à disposition des utilisateurs un service informatique' },
        6: { court: 'Dév. professionnel', long: 'Organiser son développement professionnel' }
    };
    var CATEGORIES = {
        formation: 'Réalisations en cours de formation',
        stage1: 'Réalisations en milieu professionnel (1re année)',
        stage2: 'Réalisations en milieu professionnel (2e année)'
    };
    var OPTIONS = {
        SISR: {
            nom: 'Solutions d\'infrastructure, systèmes et réseaux',
            texte: 'L\'option SISR forme des techniciens et administrateurs capables d\'installer, de sécuriser et de maintenir l\'infrastructure informatique d\'une organisation : serveurs, réseaux, postes de travail et services.',
            metiers: ['Administrateur systèmes et réseaux', 'Technicien support et déploiement', 'Technicien réseau', 'Analyste SOC (cybersécurité)']
        },
        SLAM: {
            nom: 'Solutions logicielles et applications métiers',
            texte: 'L\'option SLAM forme des développeurs capables de concevoir, de coder, de tester et de maintenir des applications web, mobiles ou métiers, et de gérer leurs bases de données.',
            metiers: ['Développeur web ou full stack', 'Développeur d\'applications mobiles', 'Développeur d\'applications métiers', 'Testeur et intégrateur']
        }
    };

    /* ---------- Outils ---------- */
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function el(id) { return document.getElementById(id); }
    function externe(lien) { return /^https?:/.test(lien); }
    function lienDoc(d) {
        return '<a class="doc" href="' + esc(d.fichier) + '" target="_blank" rel="noopener">' + esc(d.titre) + (externe(d.fichier) ? ' ↗' : '') + '</a>';
    }
    var nomComplet = id.prenom + ' ' + id.nom;

    /* ---------- Thème clair / sombre ---------- */
    var theme;
    try { theme = localStorage.getItem('theme'); } catch (e) {}
    if (theme === 'clair') document.documentElement.classList.add('clair');

    /* ---------- En-tête et pied de page ---------- */
    var LIENS = [
        ['index.html', 'Accueil', 'accueil'],
        ['profil.html', 'Profil', 'profil'],
        ['bts-sio.html', 'BTS SIO', 'bts'],
        ['realisations.html', 'Réalisations', 'realisations'],
        ['veille.html', 'Veille technologique', 'veille'],
        ['contact.html', 'Contact', 'contact']
    ];
    var actif = page === 'realisation' ? 'realisations' : page;
    el('entete').innerHTML =
        '<a class="logo" href="index.html">' + esc(id.prenom) + ' <span>' + esc(id.nom) + '</span></a>' +
        '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>' +
        '<nav id="menu"><ul>' + LIENS.map(function (l) {
            return '<li><a href="' + l[0] + '"' + (l[2] === actif ? ' aria-current="page"' : '') + '>' + l[1] + '</a></li>';
        }).join('') + '</ul>' +
        '<button class="theme-btn" type="button" aria-label="Changer de thème">Clair / sombre</button></nav>';
    el('pied').innerHTML =
        '<p>© ' + new Date().getFullYear() + ' ' + esc(nomComplet) + ' · BTS SIO option ' + esc(id.option) + '</p>' +
        '<p>' + (id.linkedin ? '<a href="' + esc(id.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>' : '') +
        (id.github ? ' · <a href="' + esc(id.github) + '" target="_blank" rel="noopener">GitHub</a>' : '') + '</p>';

    document.querySelector('.menu-btn').addEventListener('click', function () {
        var ouvert = document.body.classList.toggle('menu-ouvert');
        this.setAttribute('aria-expanded', ouvert);
    });
    document.querySelector('.theme-btn').addEventListener('click', function () {
        var clair = document.documentElement.classList.toggle('clair');
        try { localStorage.setItem('theme', clair ? 'clair' : 'sombre'); } catch (e) {}
    });

    var titres = { accueil: 'Accueil', profil: 'Profil', bts: 'BTS SIO', realisations: 'Réalisations', veille: 'Veille technologique', contact: 'Contact' };
    if (titres[page]) document.title = titres[page] + ' | ' + nomComplet;

    var main = el('contenu');

    /* ---------- Pages ---------- */
    function accueil() {
        main.innerHTML =
            '<section class="hero">' +
            '<div><p class="surtitre">BTS SIO · option ' + esc(id.option) + '</p>' +
            '<h1>Bonjour, je m\'appelle <span>' + esc(nomComplet) + '</span></h1>' +
            '<p class="accroche">' + esc(id.accroche) + '</p>' +
            '<div class="pills">' + id.pointsForts.map(function (p) { return '<span class="pill">' + esc(p) + '</span>'; }).join('') + '</div>' +
            '<div class="actions"><a class="btn" href="realisations.html">Voir mes réalisations</a>' +
            '<a class="btn secondaire" href="' + esc(D.tableauSynthese) + '" target="_blank" rel="noopener">Tableau de synthèse</a></div></div>' +
            '<img class="photo" src="' + esc(id.photo) + '" alt="Photo de ' + esc(nomComplet) + '" width="420" height="520">' +
            '</section>' +
            '<section><h2>Accès rapides</h2><div class="grille">' +
            carteLien('profil.html', 'Mon profil', 'Parcours, expériences et CV.') +
            carteLien('realisations.html', 'Mes réalisations', D.realisations.length + ' réalisation(s) et le tableau des compétences.') +
            carteLien('veille.html', 'Ma veille technologique', D.veille.sujet + '.') +
            carteLien('contact.html', 'Me contacter', id.email) +
            '</div></section>';
    }
    function carteLien(href, titre, texte) {
        return '<a class="carte lien" href="' + href + '"><h3>' + esc(titre) + '</h3><p>' + esc(texte) + '</p><span class="fleche">→</span></a>';
    }

    function profil() {
        var P = D.profil;
        main.innerHTML =
            entete('Profil', 'Qui je suis et d\'où je viens') +
            '<section class="carte"><h2>Qui suis-je ?</h2>' + P.presentation.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</section>' +
            '<section><h2>Parcours</h2><ol class="frise">' + P.parcours.map(function (x) {
                return '<li><span class="date">' + esc(x.periode) + '</span><strong>' + esc(x.titre) + '</strong><span class="lieu">' + esc(x.lieu) + '</span></li>';
            }).join('') + '</ol></section>' +
            '<section><h2>Expériences professionnelles</h2><ol class="frise">' + P.experiences.map(function (x) {
                return '<li><span class="date">' + esc(x.periode) + '</span><strong>' + esc(x.titre) + '</strong><span class="lieu">' + esc(x.lieu) + '</span><p>' + esc(x.missions) + '</p></li>';
            }).join('') + '</ol></section>' +
            (P.certifications.length ? '<section><h2>Certifications et attestations</h2><div class="grille">' + P.certifications.map(function (c) {
                return '<a class="carte lien" href="' + esc(c.fichier) + '" target="_blank" rel="noopener"><h3>' + esc(c.titre) + '</h3><p>Voir l\'attestation (PDF)</p><span class="fleche">→</span></a>';
            }).join('') + '</div></section>' : '') +
            '<section class="carte centre"><h2>Curriculum vitae</h2><p><a class="btn" href="' + esc(id.cv) + '" target="_blank" rel="noopener">Télécharger mon CV (PDF)</a></p></section>';
    }

    function bts() {
        var O = OPTIONS[id.option] || OPTIONS.SISR;
        main.innerHTML =
            entete('BTS SIO', 'Services informatiques aux organisations') +
            '<section class="carte"><h2>La formation</h2>' +
            '<p>Le BTS SIO est une formation en deux ans qui prépare aux métiers de l\'informatique en entreprise. Après une première partie commune, on choisit une option : SISR (infrastructures et réseaux) ou SLAM (développement d\'applications).</p>' +
            '<p>Les épreuves professionnelles évaluent la mise à disposition de services informatiques (E5, avec ce portfolio), la pratique de l\'option (E6) et la cybersécurité (E7).</p></section>' +
            '<section class="carte"><h2>Mon option : ' + esc(id.option) + '</h2><p class="muted">' + esc(O.nom) + '</p><p>' + esc(O.texte) + '</p>' +
            '<h3>Exemples de métiers</h3><div class="pills">' + O.metiers.map(function (m) { return '<span class="pill">' + esc(m) + '</span>'; }).join('') + '</div></section>';
    }

    function realisations() {
        var html = entete('Réalisations', 'Ce que j\'ai réalisé pendant ma formation et en entreprise') +
            '<section class="carte"><div class="ligne"><div><h2>Tableau de synthèse</h2><p class="muted">Le récapitulatif officiel de mes réalisations pour l\'épreuve E5.</p></div>' +
            '<a class="btn" href="' + esc(D.tableauSynthese) + '" target="_blank" rel="noopener">Ouvrir le PDF</a></div>' +
            matrice() + '</section>';
        Object.keys(CATEGORIES).forEach(function (cat) {
            var liste = D.realisations.filter(function (r) { return r.categorie === cat; });
            if (!liste.length) return;
            html += '<section><h2>' + CATEGORIES[cat] + '</h2><div class="grille">' + liste.map(function (r) {
                return '<a class="carte lien realisation" href="realisation.html?id=' + encodeURIComponent(r.id) + '">' +
                    '<img src="' + esc(r.image) + '" alt="" loading="lazy">' +
                    '<h3>' + esc(r.titre) + '</h3><p>' + esc(r.resume) + '</p>' +
                    '<div class="pills petites">' + r.technos.slice(0, 4).map(function (t) { return '<span class="pill">' + esc(t) + '</span>'; }).join('') + '</div>' +
                    '<span class="fleche">→</span></a>';
            }).join('') + '</div></section>';
        });
        main.innerHTML = html;
    }

    /* Tableau réalisations × compétences, calculé automatiquement */
    function matrice() {
        var nums = [1, 2, 3, 4, 5, 6];
        var compte = {};
        nums.forEach(function (n) { compte[n] = 0; });
        D.realisations.forEach(function (r) { r.competences.forEach(function (c) { compte[c]++; }); });
        return '<div class="table"><table><thead><tr><th>Réalisation</th>' + nums.map(function (n) {
            return '<th title="' + esc(COMPETENCES[n].long) + '">' + esc(COMPETENCES[n].court) + '</th>';
        }).join('') + '</tr></thead><tbody>' + D.realisations.map(function (r) {
            return '<tr><td><a href="realisation.html?id=' + encodeURIComponent(r.id) + '">' + esc(r.titre) + '</a></td>' + nums.map(function (n) {
                return '<td class="centre">' + (r.competences.indexOf(n) !== -1 ? '<span class="coche" aria-label="oui">✓</span>' : '') + '</td>';
            }).join('') + '</tr>';
        }).join('') + '</tbody><tfoot><tr><td>Total</td>' + nums.map(function (n) {
            return '<td class="centre' + (compte[n] === 0 ? ' manque' : '') + '">' + compte[n] + '</td>';
        }).join('') + '</tr></tfoot></table></div>';
    }

    function realisation() {
        var rid = new URLSearchParams(location.search).get('id');
        var r = D.realisations.filter(function (x) { return x.id === rid; })[0];
        if (!r) {
            main.innerHTML = entete('Réalisation introuvable', '') + '<p><a class="btn" href="realisations.html">Retour aux réalisations</a></p>';
            return;
        }
        document.title = r.titre + ' | ' + nomComplet;
        main.innerHTML =
            '<p><a class="retour" href="realisations.html">← Toutes les réalisations</a></p>' +
            entete(r.titre, CATEGORIES[r.categorie]) +
            '<section class="infos">' +
            info('Période', r.periode) + info('Modalité', r.modalite) +
            info('Compétences', r.competences.map(function (c) { return COMPETENCES[c].court; }).join(', ')) +
            '</section>' +
            '<section class="carte"><h2>Contexte et besoin</h2><p>' + esc(r.contexte) + '</p></section>' +
            '<section class="carte"><h2>Environnement technique</h2><div class="pills">' + r.technos.map(function (t) { return '<span class="pill">' + esc(t) + '</span>'; }).join('') + '</div></section>' +
            '<section class="carte"><h2>Ce que j\'ai fait</h2><ol class="etapes">' + r.etapes.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ol></section>' +
            (r.tests && r.tests.length ? '<section class="carte"><h2>Tests</h2><div class="table"><table><thead><tr><th>Test</th><th>Résultat attendu</th><th>Résultat obtenu</th></tr></thead><tbody>' +
                r.tests.map(function (t) { return '<tr><td>' + esc(t.test) + '</td><td>' + esc(t.attendu) + '</td><td>' + esc(t.obtenu) + '</td></tr>'; }).join('') + '</tbody></table></div></section>' : '') +
            '<section class="carte"><h2>Bilan</h2><p>' + esc(r.bilan) + '</p></section>' +
            (r.documents.length ? '<section class="carte"><h2>Documents</h2><div class="docs">' + r.documents.map(lienDoc).join('') + '</div></section>' : '');
    }
    function info(label, valeur) { return '<div><span class="muted">' + esc(label) + '</span><strong>' + esc(valeur) + '</strong></div>'; }

    function veille() {
        var V = D.veille;
        main.innerHTML =
            entete('Veille technologique', V.sujet) +
            '<section class="carte"><h2>Mon sujet</h2><p><strong>' + esc(V.sujet) + '.</strong> ' + esc(V.pourquoi) + '</p></section>' +
            '<section><h2>Mes outils</h2><div class="grille">' + V.outils.map(function (o) {
                return '<div class="carte"><h3>' + esc(o.nom) + '</h3><p>' + esc(o.usage) + '</p></div>';
            }).join('') + '</div></section>' +
            '<section class="carte"><h2>Ma méthode</h2><p>' + esc(V.methode) + '</p></section>' +
            '<section><h2>Mes sources récentes</h2><div class="articles">' + V.articles.map(function (a) {
                return '<article class="carte"><p class="muted">' + esc(a.date) + ' · ' + esc(a.source) + '</p><h3><a href="' + esc(a.lien) + '" target="_blank" rel="noopener">' + esc(a.titre) + ' ↗</a></h3><p>' + esc(a.resume) + '</p></article>';
            }).join('') + '</div></section>' +
            (V.synthese ? '<section class="carte centre"><h2>Synthèse</h2><p><a class="btn" href="' + esc(V.synthese) + '" target="_blank" rel="noopener">Lire ma synthèse (PDF)</a></p></section>' : '');
    }

    function contact() {
        main.innerHTML =
            entete('Contact', 'Une question sur mon parcours ou mes réalisations ?') +
            '<section class="carte"><form id="form-contact" class="form">' +
            '<label for="c-nom">Nom complet</label><input id="c-nom" required autocomplete="name">' +
            '<label for="c-mail">Adresse e-mail</label><input id="c-mail" type="email" required autocomplete="email">' +
            '<label for="c-msg">Message</label><textarea id="c-msg" rows="6" required></textarea>' +
            '<button class="btn" type="submit">Envoyer par e-mail</button>' +
            '<p class="muted petit">Le bouton ouvre ta messagerie avec le message déjà rempli.</p></form></section>' +
            '<section class="grille">' +
            '<a class="carte lien" href="mailto:' + esc(id.email) + '"><h3>E-mail</h3><p>' + esc(id.email) + '</p><span class="fleche">→</span></a>' +
            (id.linkedin ? '<a class="carte lien" href="' + esc(id.linkedin) + '" target="_blank" rel="noopener"><h3>LinkedIn</h3><p>Mon profil professionnel</p><span class="fleche">→</span></a>' : '') +
            (id.github ? '<a class="carte lien" href="' + esc(id.github) + '" target="_blank" rel="noopener"><h3>GitHub</h3><p>Mes projets et mon code</p><span class="fleche">→</span></a>' : '') +
            '</section>';
        /* Aucun webhook ni aucune clé ici : un site public est lisible par tout le monde. */
        el('form-contact').addEventListener('submit', function (e) {
            e.preventDefault();
            var nom = el('c-nom').value.trim(), mail = el('c-mail').value.trim(), msg = el('c-msg').value.trim();
            location.href = 'mailto:' + id.email + '?subject=' + encodeURIComponent('Contact portfolio - ' + nom) +
                '&body=' + encodeURIComponent('Nom : ' + nom + '\nE-mail : ' + mail + '\n\n' + msg);
        });
    }

    function entete(titre, sousTitre) {
        return '<header class="page-titre"><h1>' + esc(titre) + '</h1>' + (sousTitre ? '<p class="muted">' + esc(sousTitre) + '</p>' : '') + '</header>';
    }

    var PAGES = { accueil: accueil, profil: profil, bts: bts, realisations: realisations, realisation: realisation, veille: veille, contact: contact };
    if (PAGES[page]) PAGES[page]();
})();
