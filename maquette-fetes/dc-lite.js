/* dc-lite.js : petit moteur d'affichage des maquettes (HTML, CSS et JavaScript simples).
   Il lit le gabarit <template id="vue">, remplace les {{valeurs}}, répète les <sc-for>,
   affiche les <sc-if> et branche les onClick / onChange. Aucune dépendance. */
(function () {
  var composant = null;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (part) {
    var ajout = typeof part === 'function' ? part(this.state) : part;
    this.state = Object.assign({}, this.state, ajout);
    afficher();
  };
  DCLogic.prototype.forceUpdate = function () { afficher(); };
  window.DCLogic = DCLogic;

  function lire(scope, chemin) {
    chemin = chemin.trim();
    if (chemin === 'true') return true;
    if (chemin === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(chemin)) return Number(chemin);
    var v = scope;
    var parts = chemin.split('.');
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  var TROU = /\{\{\s*([^}]+?)\s*\}\}/g;
  function remplir(texte, scope) {
    var seul = texte.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);
    if (seul) return lire(scope, seul[1]);
    return texte.replace(TROU, function (_, p) { var v = lire(scope, p); return v == null ? '' : v; });
  }
  var EVENEMENTS = { onclick: 'click', oninput: 'input', onchange: 'change' };

  function rendre(noeud, scope, parent) {
    if (noeud.nodeType === 3) {
      var t = noeud.nodeValue;
      if (t.indexOf('{{') !== -1) { var r = remplir(t, scope); t = r == null ? '' : String(r); }
      parent.appendChild(document.createTextNode(t));
      return;
    }
    if (noeud.nodeType !== 1) return;
    var nom = noeud.localName;
    if (nom === 'sc-for' || noeud.hasAttribute('data-for')) {
      var liste = nom === 'sc-for' ? remplir(noeud.getAttribute('list'), scope) : lire(scope, noeud.getAttribute('data-for'));
      var alias = nom === 'sc-for' ? noeud.getAttribute('as') : noeud.getAttribute('data-as');
      (liste || []).forEach(function (el, i) {
        var s = Object.create(scope); s[alias] = el; s.$index = i;
        if (nom === 'sc-for') { noeud.childNodes.forEach(function (c) { rendre(c, s, parent); }); }
        else { var copie = noeud.cloneNode(true); copie.removeAttribute('data-for'); copie.removeAttribute('data-as'); rendre(copie, s, parent); }
      });
      return;
    }
    if (nom === 'sc-if') {
      if (remplir(noeud.getAttribute('value'), scope)) noeud.childNodes.forEach(function (c) { rendre(c, scope, parent); });
      return;
    }
    var el = document.createElementNS(noeud.namespaceURI, noeud.localName);
    Array.prototype.forEach.call(noeud.attributes, function (a) {
      var n = a.name, v = a.value;
      if (n.indexOf('hint-') === 0) return;
      if (v.indexOf('{{') !== -1) v = remplir(v, scope);
      var ev = EVENEMENTS[n.toLowerCase()];
      if (ev) {
        if (typeof v !== 'function') return;
        if (ev === 'change' && (nom === 'input' && el.type !== 'checkbox' && noeud.getAttribute('type') !== 'checkbox' || nom === 'textarea')) ev = 'input';
        el.addEventListener(ev, v);
        return;
      }
      if (v === false || v == null) return;
      if (nom === 'textarea' && n === 'value') { el.textContent = String(v); return; }
      el.setAttribute(n, v === true ? '' : String(v));
      if (n === 'checked') el.checked = true;
    });
    if ((nom === 'input' || nom === 'textarea' || nom === 'select') && !noeud.hasAttribute('value') && !noeud.hasAttribute('checked')) el.setAttribute('data-libre', '');
    noeud.childNodes.forEach(function (c) { rendre(c, scope, el); });
    parent.appendChild(el);
  }

  function chemin(el, racine) {
    var p = [];
    while (el && el !== racine) { p.unshift(Array.prototype.indexOf.call(el.parentNode.childNodes, el)); el = el.parentNode; }
    return el === racine ? p : null;
  }

  function afficher() {
    var racine = document.getElementById('app');
    var actif = document.activeElement, pos = null, sel = null;
    if (actif && racine.contains(actif)) { pos = chemin(actif, racine); try { sel = [actif.selectionStart, actif.selectionEnd]; } catch (e) { sel = null; } }
    var libres = [];
    racine.querySelectorAll('[data-libre]').forEach(function (c) { libres.push([chemin(c, racine), c.value, c.checked]); });
    var gabarit = document.getElementById('vue').content;
    var frag = document.createDocumentFragment();
    var vals = composant.renderVals();
    gabarit.childNodes.forEach(function (c) { rendre(c, vals, frag); });
    racine.replaceChildren(frag);
    libres.forEach(function (l) {
      var c = racine;
      for (var i = 0; i < l[0].length && c; i++) c = c.childNodes[l[0][i]];
      if (c && c.hasAttribute && c.hasAttribute('data-libre')) { if (c.type === 'checkbox' || c.type === 'radio') c.checked = l[2]; else c.value = l[1]; }
    });
    if (pos) {
      var cible = racine;
      for (var i = 0; i < pos.length && cible; i++) cible = cible.childNodes[pos[i]];
      if (cible && cible.focus) { cible.focus(); if (sel && sel[0] != null) { try { cible.setSelectionRange(sel[0], sel[1]); } catch (e) {} } }
    }
  }

  window.dcMount = function (Classe) {
    composant = new Classe({});
    document.addEventListener('submit', function (e) { e.preventDefault(); });
    afficher();
  };
})();
