/* Shared bag for the three microsites. Each site draws its own drawer; this only keeps state.
   On the Gully Labs store domain, with NG.shop.handles filled in, adds also go to the real Shopify cart. */
(function () {
  var KEY = "ng_bag_v1", subs = [];
  var items = [];
  try { items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { items = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} subs.forEach(function (f) { f(items); }); }
  var onStore = /gullylabs\.com$|myshopify\.com$/.test(location.hostname);
  function shopify(it) {
    var h = NG.shop.handles && NG.shop.handles[it.id] && NG.shop.handles[it.id][it.g];
    if (!onStore || !h) return Promise.resolve(false);
    return fetch("/products/" + h + ".js").then(function (r) { return r.json(); }).then(function (p) {
      var v = p.variants.filter(function (v) { return v.options.some(function (o) { return String(o).replace(/\D/g, "") === String(it.size); }); })[0];
      if (!v) return false;
      return fetch("/cart/add.js", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: [{ id: v.id, quantity: 1 }] }) }).then(function (r) { return r.ok; });
    }).catch(function () { return false; });
  }
  window.NGBag = {
    items: function () { return items.slice(); },
    count: function () { return items.reduce(function (s, i) { return s + i.q; }, 0); },
    total: function () { return items.reduce(function (s, i) { return s + i.q * NG.find(i.id).price; }, 0); },
    add: function (id, g, size) {
      var it = items.filter(function (i) { return i.id === id && i.g === g && i.size === size; })[0];
      if (it) it.q++; else items.push({ id: id, g: g, size: size, q: 1 });
      save(); return shopify({ id: id, g: g, size: size });
    },
    remove: function (k) { items.splice(k, 1); save(); },
    on: function (f) { subs.push(f); f(items); },
    checkout: function () { location.href = NG.shop.checkoutUrl; },
    onStore: onStore
  };
  window.addEventListener("storage", function (e) { if (e.key === KEY) { try { items = JSON.parse(e.newValue) || []; } catch (x) {} subs.forEach(function (f) { f(items); }); } });
})();
