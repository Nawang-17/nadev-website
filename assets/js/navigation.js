(function () {
  const body = document.body;
  const depth = Number(body.dataset.depth || 0);
  const root = depth ? "../" : "./";
  const iconPaths = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    about: '<circle cx="12" cy="8" r="3"/><path d="M5 21a7 7 0 0 1 14 0"/>',
    projects: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5"/>',
    demo: '<path d="m9 6 9 6-9 6z"/><circle cx="12" cy="12" r="9"/>',
    services: '<path d="M4 20v-6h6v6zM14 20v-9h6v9zM4 10V4h6v6zM14 8V4h6v4z"/>',
    customer: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5"/>',
    contact: '<path d="M4 5h16v14H4z"/><path d="m4 7 8 6 8-6"/>',
    order: '<path d="M5 4h14v17H5zM9 8h6M9 12h6M9 16h3"/>',
    chat: '<path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.5 8.5 0 0 1-3-.5L4 20l1.5-4A7.4 7.4 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>',
    system: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>'
  };
  window.NADEV = {
    root,
    whatsappNumber: "6281803318800",
    email: "nawangaditiya9ft@gmail.com",
    instagramUrl: "https://instagram.com/nadev.website",
    instagramHandle: "@nadev.website",
    icon(name) {
      return '<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (iconPaths[name] || iconPaths.home) + "</svg>";
    },
    url(path) { return root + path; }
  };

  const links = [
    ["Home", "index.html", "home", "home"],
    ["Tentang", "tentang.html", "about", "about"],
    ["Projek", "projek.html", "projects", "projects"],
    ["Demo", "demo/index.html", "demo", "demo"],
    ["Pelayanan", "pelayanan.html", "services", "services"],
    ["Customer", "customer/index.html", "customer", "customer"],
    ["Kontak", "kontak.html", "contact", "contact"],
    ["Order", "order/index.html", "order", "order"]
  ];
  const page = body.dataset.page;
  const active = page.startsWith("service-") ? "services"
    : page.startsWith("demo-") ? "demo"
      : page.startsWith("customer-") || page === "order-status" ? "customer"
        : page.startsWith("order") ? "order" : page;

  const themeMedia = window.matchMedia("(prefers-color-scheme: dark)");
  const themeLabels = { system: "Ikuti sistem", light: "Terang", dark: "Gelap" };
  let themeMode = "system";
  try {
    const savedTheme = window.localStorage.getItem("nadev-theme");
    if (savedTheme && Object.prototype.hasOwnProperty.call(themeLabels, savedTheme)) themeMode = savedTheme;
  } catch (error) {
    console.warn("Preferensi tema tidak dapat dibaca dari penyimpanan browser.", error);
  }
  function applyTheme() {
    const resolvedTheme = themeMode === "system" ? (themeMedia.matches ? "dark" : "light") : themeMode;
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.style.colorScheme = resolvedTheme;
  }
  applyTheme();
  function updateThemePicker(picker) {
    const iconName = themeMode === "dark" ? "moon" : themeMode === "light" ? "sun" : "system";
    picker.querySelector(".theme-picker-icon").innerHTML = window.NADEV.icon(iconName);
    picker.querySelector("select").value = themeMode;
  }

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = '<header class="site-header"><a class="brand" href="' + root + 'index.html" aria-label="NADEV Website, beranda"><img class="brand-logo" src="' + root + 'img/logo-transparent.png" alt="NADEV Website"></a><nav class="site-nav" aria-label="Navigasi utama">' +
      links.map(function (item) {
        return '<a class="nav-link ' + (item[2] === "order" ? "nav-link--order" : "") + '" href="' + root + item[1] + '"' + (item[3] === active ? ' aria-current="page"' : "") + '>' + window.NADEV.icon(item[2]) + "<span>" + item[0] + "</span></a>";
      }).join("") + '</nav><label class="theme-picker"><span class="theme-picker-icon">' + window.NADEV.icon("system") + '</span><select aria-label="Pilih tema warna" title="Pilih tema warna"><option value="system">Ikuti sistem</option><option value="light">Terang</option><option value="dark">Gelap</option></select></label><button class="menu-toggle" type="button" aria-label="Buka menu" aria-expanded="false"><span></span><span></span></button></header>';

    const nav = header.querySelector(".site-nav");
    const toggle = header.querySelector(".menu-toggle");
    const themePicker = header.querySelector(".theme-picker");
    const themeSelect = themePicker.querySelector("select");
    updateThemePicker(themePicker);
    themeSelect.addEventListener("change", function () {
      themeMode = themeSelect.value;
      try {
        window.localStorage.setItem("nadev-theme", themeMode);
      } catch (error) {
        console.warn("Preferensi tema tidak dapat disimpan di browser ini.", error);
      }
      applyTheme();
      updateThemePicker(themePicker);
    });
    themeMedia.addEventListener("change", function () {
      if (themeMode === "system") applyTheme();
    });
    toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      nav.classList.toggle("is-open", open);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Buka menu");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Buka menu");
      }
    });
    window.addEventListener("scroll", function () {
      header.firstElementChild.classList.toggle("is-scrolled", window.scrollY > 8);
    }, { passive: true });
  }
})();
