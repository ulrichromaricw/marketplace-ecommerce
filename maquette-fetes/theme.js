/* Thèmes des fêtes : choisit le thème selon la date, affiche le bandeau
   et une décoration légère. On peut forcer un thème avec ?theme=noel dans l'adresse. */
(function () {
  var THEMES = {
    normal: { nom: 'Normal', dates: 'toute l\'année' },
    noel: {
      nom: 'Noël', dates: '1er – 26 déc.', debut: '12-01', fin: '12-26', deco: 'neige',
      message: '<strong>Joyeux Noël</strong> Les cadeaux des boutiques d\'ici, livrés avant le 24 décembre.',
      code: 'NOEL10'
    },
    'nouvel-an': {
      nom: 'Nouvel An', dates: '27 déc. – 3 janv.', debut: '12-27', fin: '01-03', deco: 'confettis',
      message: '<strong>Bonne année {annee}</strong> Les soldes de janvier commencent dans toutes les boutiques.',
      code: 'BONNEANNEE'
    },
    jeunesse: {
      nom: 'Fête de la Jeunesse', dates: '5 – 11 févr.', debut: '02-05', fin: '02-11', deco: 'confettis',
      message: '<strong>Bonne fête de la Jeunesse</strong> Une sélection pensée pour les jeunes, à petits prix.',
      code: 'JEUNESSE'
    },
    'saint-valentin': {
      nom: 'Saint-Valentin', dates: '12 – 14 févr.', debut: '02-12', fin: '02-14', deco: 'coeurs',
      message: '<strong>Saint-Valentin</strong> Des idées cadeaux pour ceux qu\'on aime, livrées à temps.',
      code: 'LOVE14'
    },
    'fete-nationale': {
      nom: 'Fête nationale', dates: '15 – 20 mai', debut: '05-15', fin: '05-20', deco: 'confettis',
      message: '<strong>Bonne fête nationale</strong> Fiers du made in Cameroun : nos boutiques à l\'honneur.',
      code: '20MAI'
    },
    aid: {
      nom: 'Ramadan et Tabaski', dates: 'dates à saisir', deco: 'etoiles',
      message: '<strong>Bonne fête</strong> Tenues, épicerie et cadeaux pour les fêtes de Ramadan et de Tabaski.',
      code: 'FETE'
    },
    rentree: {
      nom: 'Rentrée scolaire', dates: '25 août – 10 sept.', debut: '08-25', fin: '09-10',
      message: '<strong>C\'est la rentrée</strong> Fournitures, uniformes et sacs, au meilleur prix.',
      code: 'RENTREE'
    }
  };

  /* Les fêtes de Ramadan et de Tabaski changent de date chaque année :
     ajouter ici les périodes, par exemple { debut: 'AAAA-MM-JJ', fin: 'AAAA-MM-JJ' }. */
  var DATES_AID = [];

  var COULEURS_DECO = {
    noel: ['rgba(180,35,24,.45)', 'rgba(15,118,110,.45)', 'rgba(255,255,255,.95)'],
    'nouvel-an': ['#CA8A04', '#A16207', '#111111', '#E8C872'],
    jeunesse: ['#15803D', '#EAB308', '#22C55E'],
    'saint-valentin': ['rgba(190,24,93,.55)', 'rgba(244,114,182,.6)'],
    'fete-nationale': ['#007A3D', '#CE1126', '#FCD116'],
    aid: ['rgba(202,138,4,.75)', 'rgba(4,120,87,.6)']
  };

  var CLE = 'theme-fete';

  function lire() { try { return localStorage.getItem(CLE); } catch (e) { return null; } }
  function ecrire(v) { try { if (v) localStorage.setItem(CLE, v); else localStorage.removeItem(CLE); } catch (e) {} }

  function deux(n) { return (n < 10 ? '0' : '') + n; }

  function themeDuJour(d) {
    var md = deux(d.getMonth() + 1) + '-' + deux(d.getDate());
    var iso = d.getFullYear() + '-' + md;
    for (var i = 0; i < DATES_AID.length; i++) {
      if (iso >= DATES_AID[i].debut && iso <= DATES_AID[i].fin) return 'aid';
    }
    for (var id in THEMES) {
      var t = THEMES[id];
      if (!t.debut) continue;
      var dedans = t.debut <= t.fin ? (md >= t.debut && md <= t.fin) : (md >= t.debut || md <= t.fin);
      if (dedans) return id;
    }
    return 'normal';
  }

  function themeChoisi() {
    var param = new URLSearchParams(location.search).get('theme');
    if (param === 'auto') ecrire(null);
    else if (param && THEMES[param]) ecrire(param);
    var garde = lire();
    if (garde && THEMES[garde]) return { id: garde, auto: false };
    return { id: themeDuJour(new Date()), auto: true };
  }

  var etat = themeChoisi();

  function appliquer() {
    if (etat.id === 'normal') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', etat.id);
  }
  appliquer();

  /* ---------- Bandeau ---------- */
  var bandeau;
  function majBandeau() {
    if (!bandeau) return;
    var t = THEMES[etat.id];
    if (!t.message) { bandeau.classList.remove('actif'); bandeau.innerHTML = ''; return; }
    var now = new Date();
    var annee = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
    bandeau.innerHTML = '<div class="fete-bandeau-in"><span>' + t.message.replace('{annee}', annee) +
      '</span><span class="fete-code">Code ' + t.code + '</span></div>';
    bandeau.classList.add('actif');
  }

  /* ---------- Décoration ---------- */
  var toile, ctx, particules = [], anim = null;
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hasard(a, b) { return a + Math.random() * (b - a); }

  function creerParticules(type) {
    var w = toile.width, h = toile.height, n, liste = [];
    var couleurs = COULEURS_DECO[etat.id] || ['#999'];
    n = type === 'neige' ? 46 : type === 'coeurs' ? 16 : type === 'etoiles' ? 26 : 34;
    for (var i = 0; i < n; i++) {
      liste.push({
        x: hasard(0, w), y: hasard(-h, h),
        r: type === 'neige' ? hasard(1.6, 3.8) : type === 'coeurs' ? hasard(6, 10) : type === 'etoiles' ? hasard(1.5, 3) : hasard(3, 6),
        vy: type === 'neige' ? hasard(.25, .7) : type === 'coeurs' ? -hasard(.2, .45) : type === 'etoiles' ? 0 : hasard(.6, 1.3),
        vx: hasard(-.25, .25),
        rot: hasard(0, Math.PI * 2), vrot: hasard(-.03, .03),
        phase: hasard(0, Math.PI * 2),
        c: couleurs[i % couleurs.length]
      });
    }
    if (type === 'etoiles') liste.forEach(function (p) { p.y = hasard(0, h * .45); });
    if (type === 'coeurs') liste.forEach(function (p) { p.y = hasard(0, h * 1.5); });
    return liste;
  }

  function coeur(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * .3);
    ctx.bezierCurveTo(x, y, x - s * .5, y, x - s * .5, y + s * .3);
    ctx.bezierCurveTo(x - s * .5, y + s * .6, x, y + s * .8, x, y + s);
    ctx.bezierCurveTo(x, y + s * .8, x + s * .5, y + s * .6, x + s * .5, y + s * .3);
    ctx.bezierCurveTo(x + s * .5, y, x, y, x, y + s * .3);
    ctx.fill();
  }

  function dessiner(type, t) {
    var w = toile.width, h = toile.height;
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < particules.length; i++) {
      var p = particules[i];
      ctx.fillStyle = p.c;
      if (type === 'neige') {
        p.y += p.vy; p.x += p.vx + Math.sin(t / 1600 + p.phase) * .25;
        if (p.y > h + 6) { p.y = -6; p.x = hasard(0, w); }
        ctx.shadowColor = 'rgba(17,17,17,.12)'; ctx.shadowBlur = 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      } else if (type === 'confettis') {
        p.y += p.vy; p.x += p.vx; p.rot += p.vrot;
        if (p.y > h + 10) { p.y = -10; p.x = hasard(0, w); }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = .7; ctx.fillRect(-p.r / 2, -p.r, p.r, p.r * 2);
        ctx.restore();
      } else if (type === 'coeurs') {
        p.y += p.vy; p.x += Math.sin(t / 2000 + p.phase) * .3;
        if (p.y < -20) { p.y = h + 20; p.x = hasard(0, w); }
        coeur(p.x, p.y, p.r);
      } else if (type === 'etoiles') {
        ctx.globalAlpha = .35 + .45 * (0.5 + 0.5 * Math.sin(t / 900 + p.phase));
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.PI / 4);
        ctx.fillRect(-p.r, -p.r / 4, p.r * 2, p.r / 2); ctx.fillRect(-p.r / 4, -p.r, p.r / 2, p.r * 2);
        ctx.restore(); ctx.globalAlpha = 1;
      }
    }
  }

  function majDeco() {
    if (anim) { cancelAnimationFrame(anim); anim = null; }
    if (!toile) return;
    var type = THEMES[etat.id].deco;
    ctx.clearRect(0, 0, toile.width, toile.height);
    if (!type || calme) { toile.style.display = 'none'; return; }
    toile.style.display = 'block';
    particules = creerParticules(type);
    (function boucle(t) { dessiner(type, t || 0); anim = requestAnimationFrame(boucle); })();
  }

  function taille() {
    if (!toile) return;
    toile.width = window.innerWidth; toile.height = window.innerHeight;
    if (THEMES[etat.id].deco) particules = creerParticules(THEMES[etat.id].deco);
  }

  /* ---------- Sélecteur (pour présenter la maquette) ---------- */
  var bouton, liste;
  function majBouton() {
    if (!bouton) return;
    bouton.innerHTML = '<span class="fete-pastille"></span>Thème : ' + THEMES[etat.id].nom + (etat.auto ? ' (auto)' : '');
    var items = liste.querySelectorAll('button');
    for (var i = 0; i < items.length; i++) {
      var v = items[i].getAttribute('data-v');
      items[i].setAttribute('aria-checked', String(etat.auto ? v === 'auto' : v === etat.id));
    }
  }

  function choisir(v) {
    if (v === 'auto') { ecrire(null); etat = { id: themeDuJour(new Date()), auto: true }; }
    else { ecrire(v); etat = { id: v, auto: false }; }
    appliquer(); majBandeau(); majDeco(); majBouton();
    var url = new URL(location.href); url.searchParams.delete('theme');
    history.replaceState(null, '', url);
  }

  function construireChoix() {
    var boite = document.createElement('div');
    boite.className = 'fete-choix';
    liste = document.createElement('ul');
    liste.className = 'fete-liste';
    liste.hidden = true;
    liste.setAttribute('role', 'menu');
    var options = [['auto', 'Automatique', 'selon la date']];
    for (var id in THEMES) options.push([id, THEMES[id].nom, THEMES[id].dates]);
    options.forEach(function (o) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'menuitemradio');
      b.setAttribute('data-v', o[0]);
      b.innerHTML = o[1] + '<small>' + o[2] + '</small>';
      b.addEventListener('click', function () { choisir(o[0]); liste.hidden = true; bouton.setAttribute('aria-expanded', 'false'); });
      li.appendChild(b); liste.appendChild(li);
    });
    bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.setAttribute('aria-haspopup', 'menu');
    bouton.setAttribute('aria-expanded', 'false');
    bouton.addEventListener('click', function (e) {
      e.stopPropagation();
      liste.hidden = !liste.hidden;
      bouton.setAttribute('aria-expanded', String(!liste.hidden));
    });
    document.addEventListener('click', function (e) {
      if (!boite.contains(e.target)) { liste.hidden = true; bouton.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { liste.hidden = true; bouton.setAttribute('aria-expanded', 'false'); }
    });
    boite.appendChild(liste); boite.appendChild(bouton);
    document.body.appendChild(boite);
    majBouton();
  }

  document.addEventListener('DOMContentLoaded', function () {
    bandeau = document.createElement('div');
    bandeau.className = 'fete-bandeau';
    bandeau.setAttribute('role', 'note');
    var app = document.getElementById('app');
    document.body.insertBefore(bandeau, app || document.body.firstChild);
    majBandeau();

    toile = document.createElement('canvas');
    toile.className = 'fete-deco';
    toile.setAttribute('aria-hidden', 'true');
    document.body.appendChild(toile);
    ctx = toile.getContext('2d');
    taille();
    window.addEventListener('resize', taille);
    majDeco();

    construireChoix();
  });
})();
