/* Suara Kelate — header, footer & senarai artikel */
(function () {
  var root = document.body.getAttribute("data-root") || ".";
  var page = document.body.getAttribute("data-page") || "";
  var r = function (p) { return root + "/" + p; };

  var BULAN = ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogo", "Sep", "Okt", "Nov", "Dis"];
  function tarikh(s) {
    var d = new Date(s + "T00:00:00");
    if (isNaN(d)) return s;
    return d.getDate() + " " + BULAN[d.getMonth()] + " " + d.getFullYear();
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Header
  var links = [
    ["index.html", "Utama", "utama"],
    ["berita.html", "Berita", "berita"],
    ["tentang.html", "Tentang Kami", "tentang"],
    ["hubungi.html", "Hubungi", "hubungi"]
  ];
  var nav = links.map(function (l) {
    return '<a href="' + r(l[0]) + '"' + (page === l[2] ? ' aria-current="page"' : "") + ">" + l[1] + "</a>";
  }).join("");

  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<div class="songket"></div>' +
    '<div class="wrap">' +
      '<a class="brand" href="' + r("index.html") + '">' +
        '<span class="brand-mark">SK</span>' +
        '<span class="brand-name">Suara Kelate<small>Suara ore Kelate</small></span>' +
      "</a>" +
      '<button class="nav-toggle" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '<nav class="nav" id="nav">' + nav + "</nav>" +
    "</div>";
  document.body.insertBefore(header, document.body.firstChild);

  var toggle = header.querySelector(".nav-toggle");
  var navEl = header.querySelector(".nav");
  toggle.addEventListener("click", function () {
    var open = navEl.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  // Footer
  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    '<div class="wrap">' +
      "<div>© " + new Date().getFullYear() + " Suara Kelate. Molek-molek baco, molek-molek kongsi.</div>" +
      '<div class="socials">' +
        '<a href="https://facebook.com/" rel="noopener">Facebook</a>' +
        '<a href="https://instagram.com/" rel="noopener">Instagram</a>' +
        '<a href="https://tiktok.com/" rel="noopener">TikTok</a>' +
      "</div>" +
    "</div>";
  document.body.appendChild(footer);

  // Kad artikel
  function card(p, feature) {
    var img = p.gambar
      ? '<img src="' + r(p.gambar) + '" alt="" loading="lazy">'
      : esc(p.tajuk.charAt(0));
    return (
      '<a class="card' + (feature ? " feature" : "") + '" href="' + r(p.fail) + '">' +
        '<div class="card-img">' + img + "</div>" +
        '<div class="card-body">' +
          '<div class="meta"><span class="tag">' + esc(p.kategori) + "</span><span>" + tarikh(p.tarikh) + "</span></div>" +
          "<h3>" + esc(p.tajuk) + "</h3>" +
          "<p>" + esc(p.ringkasan) + "</p>" +
        "</div>" +
      "</a>"
    );
  }

  var posts = window.POSTS || [];

  var latest = document.getElementById("terkini");
  if (latest) {
    latest.innerHTML = posts.slice(0, 4).map(function (p, i) { return card(p, i === 0); }).join("");
  }

  var all = document.getElementById("semua");
  var filters = document.getElementById("penapis");
  if (all) {
    var render = function (kat) {
      var list = kat ? posts.filter(function (p) { return p.kategori === kat; }) : posts;
      all.innerHTML = list.length
        ? list.map(function (p) { return card(p, false); }).join("")
        : "<p>Takdok lagi artikel dalam kategori ni.</p>";
    };
    if (filters) {
      var cats = [""].concat(posts.map(function (p) { return p.kategori; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
      filters.innerHTML = cats.map(function (c) {
        return '<button type="button" data-kat="' + esc(c) + '" aria-pressed="' + (c === "" ? "true" : "false") + '">' + (c || "Semua") + "</button>";
      }).join("");
      filters.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        filters.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        render(b.getAttribute("data-kat"));
      });
    }
    render("");
  }
})();
