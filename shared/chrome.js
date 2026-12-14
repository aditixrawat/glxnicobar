/* Shared Gully chrome: announcement marquee, header, brand strip, footer, bag drawer, toast, direction switch, PDP buy block. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var GL = window.GL = {};
  GL.init = function (o) {
    var cur = o.current || 1;
    document.body.classList.add("t-" + (o.theme || "light"));
    var ann = [["GL X NICOBAR · LAUNCHING 17 DEC 2026"], ["✨ Easy 30 Days Exchange"]];
    var annHtml = [1, 2, 3, 4].map(function () { return ann.map(function (a) { return "<span>" + a[0] + "</span><span><i>•</i></span>"; }).join(""); }).join("");
    var nav = (o.nav || []).map(function (n) { return '<a href="' + n[1] + '">' + n[0] + "</a>"; }).join("");
    var hdrHtml = o.header === false ? "" :
      '<header class="hdr"><a class="lk" href="#top" aria-label="Gully Labs × Nicobar, top"><img src="' + NG.logoGully + '" alt="Gully Labs"><i>×</i><b>NICOBAR</b></a>' +
      '<nav aria-label="Sections">' + nav + '</nav><div class="r"><a class="shopall" href="' + NG.shop.collectionUrl + '">Shop all</a><button class="cartb" id="bagBtn" aria-label="Open cart">Cart <b id="bagN">0</b></button></div></header>';
    document.body.insertAdjacentHTML("afterbegin",
      '<div class="ann" aria-label="Announcements"><div>' + annHtml + "</div></div>" + hdrHtml);
    document.body.insertAdjacentHTML("beforeend",
      '<div class="brandstrip" role="list"><span role="listitem">Made in India</span><span role="listitem">Handcrafted for comfort</span><span role="listitem">Top grade materials</span></div>' +
      '<footer class="gfoot"><div class="wrap"><span>Gully Labs · hand-lasted sneakers, New Delhi · with Nicobar</span><span>Directions: <a href="../collector/">1 Collector\'s</a> · <a href="../motion/">2 Motion</a> · <a href="../drop/">3 Drop</a></span></div></footer>' +
      '<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" aria-label="Cart" aria-hidden="true"><header><h3>Your cart</h3><button id="closeBag">Close</button></header><div class="lines" id="lines"></div><div class="ft"><div class="tot"><span>SUBTOTAL</span><b id="tot">₹0</b></div><button class="btn" id="checkout">Checkout</button><p>Shipping and taxes at checkout on gullylabs.com.</p></div></aside>' +
      '<div class="toast" id="toast" role="status"></div>' +
      '<div class="switch" aria-label="Directions"><a ' + (cur === 1 ? 'class="cur" ' : "") + 'href="../collector/">1 Collector\'s</a><a ' + (cur === 2 ? 'class="cur" ' : "") + 'href="../motion/">2 Motion</a><a ' + (cur === 3 ? 'class="cur" ' : "") + 'href="../drop/">3 Drop</a></div>');
    var lf = null;
    GL.openBag = function () { lf = document.activeElement; document.body.classList.add("bag-open"); $("#drawer").setAttribute("aria-hidden", "false"); $("#closeBag").focus(); };
    GL.closeBag = function () { document.body.classList.remove("bag-open"); $("#drawer").setAttribute("aria-hidden", "true"); lf && lf.focus && lf.focus(); };
    var bagBtn = $("#bagBtn"); if (bagBtn) bagBtn.onclick = GL.openBag;
    $("#closeBag").onclick = GL.closeBag; $("#scrim").onclick = GL.closeBag;
    $("#checkout").onclick = function () { NGBag.checkout(); };
    addEventListener("keydown", function (e) { if (e.key === "Escape") GL.closeBag(); });
    var bn = $("#bagN");
    NGBag.on(function (items) {
      var n = NGBag.count(); if (bn) { if (bn.textContent !== String(n)) { bn.classList.add("bump"); setTimeout(function () { bn.classList.remove("bump"); }, 350); } bn.textContent = n; } $("#tot").textContent = NG.inr(NGBag.total()); $("#checkout").disabled = !items.length;
      $("#lines").innerHTML = items.length ? items.map(function (it, k) { var p = NG.find(it.id); return '<div class="dl"><img src="' + NG.img(p.id, "three-q", it.g) + '" alt=""><div><b>' + p.name + " · " + p.colour + "</b><small>" + (it.g === "MEN" ? "Men" : "Women") + " · UK " + it.size + " · Qty " + it.q + "</small><br><small>" + NG.inr(p.price * it.q) + '</small></div><button data-k="' + k + '">Remove</button></div>'; }).join("") : '<p class="empty">Your cart is empty.</p>';
    });
    $("#lines").onclick = function (e) { var b = e.target.closest("button[data-k]"); if (b) NGBag.remove(+b.dataset.k); };
    var tt; GL.toast = function (m) { var t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("on"); }, 2200); };
  };
  /* PDP buy block: price, FOR pills, SELECT SIZE (UK), ADD TO CART — price, trio, HIGHLIGHTS */
  GL.buy = function (el, p, o) {
    o = o || {}; var st = { g: "MEN", size: null };
    el.classList.add("buy"); if (o.compact) el.classList.add("compact");
    var sizeLink = NG.shop.sizeChartUrl ? '<a href="' + NG.shop.sizeChartUrl + '">SIZE CHART</a>' : "";
    el.innerHTML = '<div class="price">' + NG.inr(p.price) + '.00</div>' +
      '<div class="for" role="group" aria-label="For"><span>FOR</span><button class="pill" aria-pressed="true" data-g="MEN">Men</button><button class="pill" aria-pressed="false" data-g="WOMEN">Women</button></div>' +
      '<div class="szh"><span>Select size (UK)</span>' + sizeLink + '</div><div class="szs" role="group" aria-label="UK size"></div>' +
      '<button class="btn add" disabled>Select a size</button>' +
      '<div class="trio"><span>Made in India</span><span>Free shipping</span><span>Handcrafted</span></div>' +
      '<div class="hl"><h4>Highlights</h4><ul>' + ["Designed in collaboration with Nicobar."].concat(p.notes).map(function (n) { return "<li>" + n + ".</li>"; }).join("").replace(/\.\./g, ".") + "</ul></div>";
    function draw() {
      el.querySelector(".szs").innerHTML = NG.sizes[st.g].map(function (z) { return '<button class="sz" aria-pressed="' + (st.size === z) + '" data-s="' + z + '">UK ' + z + "</button>"; }).join("");
      var b = el.querySelector(".add"); b.disabled = !st.size; b.classList.remove("ok");
      b.textContent = st.size ? "Add to cart — " + NG.inr(p.price) + ".00" : "Select a size";
    }
    el.querySelector(".for").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; st.g = b.dataset.g; st.size = null; Array.prototype.forEach.call(el.querySelectorAll(".for .pill"), function (x) { x.setAttribute("aria-pressed", x === b); }); draw(); o.onGender && o.onGender(st.g); };
    el.querySelector(".szs").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; st.size = +b.dataset.s; draw(); };
    el.querySelector(".add").onclick = function () {
      if (!st.size) return; var btn = this, size = st.size, g = st.g;
      NGBag.add(p.id, g, size); btn.classList.add("ok"); btn.textContent = "✓ Added · UK " + size; GL.toast(p.name + " (" + p.colour + ") added");
      o.onAdd && o.onAdd(btn); setTimeout(function () { draw(); }, 1900); if (o.openOnAdd !== false) setTimeout(GL.openBag, 650);
    };
    draw();
    return { state: st, setGender: function (g) { var b = el.querySelector('.for [data-g="' + g + '"]'); b && b.click(); }, redraw: draw };
  };
  GL.countdown = function (el, cb) {
    var L = new Date(NG.launch).getTime();
    function t() { var d = L - Date.now(); if (d <= 0) { el.innerHTML = '<div><b>Live</b><span>Now</span></div>'; cb && cb(null); return; }
      var u = [[Math.floor(d / 864e5), "Days"], [Math.floor(d / 36e5) % 24, "Hrs"], [Math.floor(d / 6e4) % 60, "Min"], [Math.floor(d / 1e3) % 60, "Sec"]];
      el.innerHTML = u.map(function (x) { return "<div><b>" + ("0" + x[0]).slice(-2) + "</b><span>" + x[1] + "</span></div>"; }).join(""); cb && cb(u); }
    t(); setInterval(t, 1000);
  };
})();
