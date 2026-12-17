(function () {
  const root = window.NADEV ? window.NADEV.root : "./";
  window.NADEV_PROJECTS = [
    { title: "NADEV Store", category: "Toko online", description: "Etalase digital yang rapi untuk membantu produk lokal tampil lebih meyakinkan.", tags: ["Katalog", "WhatsApp"], art: "", image: "img/nadev-store.jpeg", demoPage: "demo-store", demoUrl: "https://nawang-17.github.io/aviero-store/", href: "demo/toko-online.html" },
    { title: "NADEV POS", category: "Sistem kasir", description: "Dashboard penjualan sederhana untuk memantau transaksi dan stok dengan praktis.", tags: ["Dashboard", "Inventori"], art: "art--blue", image: "img/nadev-post.jpeg", demoPage: "demo-pos", demoUrl: "https://nawang-17.github.io/sistem-kasir/", href: "demo/pos.html" },
    { title: "Event Registration", category: "Pendaftaran event", description: "Halaman acara dengan detail agenda dan alur pendaftaran yang mudah diikuti.", tags: ["Form", "Event"], art: "art--peach", image: "img/event-regestration.jpeg", demoPage: "demo-event", demoUrl: "https://nawang-17.github.io/sistem-pendaftaran/index.html", href: "demo/event-registration.html" },
    { title: "Satu Hari", category: "Undangan digital", description: "Undangan personal yang hangat, mudah dibagikan, dan nyaman dibuka di ponsel.", tags: ["Undangan", "Mobile"], art: "art--lilac", href: "demo/undangan-digital.html" },
    { title: "Grow Better", category: "Landing page", description: "Landing page fokus-konversi untuk memperkenalkan produk atau layanan.", tags: ["Branding", "CTA"], art: "", image: "img/landing-page.jpeg", demoUrl: "https://nawang-17.github.io/landing-page/", href: "demo/landing-page.html" },
    { title: "Custom Website", category: "Website custom", description: "Solusi website yang dirancang mengikuti kebutuhan dan alur kerja bisnis Anda.", tags: ["Custom", "Responsive"], art: "art--blue", href: "order/index.html" }
  ];

  window.NADEV_PROJECT_ART = function (project) {
    if (project.image) {
      return '<div class="project-art project-art--photo"><img src="' + root + project.image + '" alt="' + project.title + ' — preview website" loading="lazy"></div>';
    }
    return '<div class="project-art ' + project.art + '"><div class="project-window"><span></span><span></span><span></span><span></span><i></i></div></div>';
  };

  window.NADEV_PROJECT_CARD = function (project, index) {
    const liveLink = project.demoUrl
      ? '<a class="button button--small" href="' + project.demoUrl + '" target="_blank" rel="noopener noreferrer">Lihat demo <span class="arrow">→</span></a>'
      : "";
    return '<article class="card project-card reveal reveal-delay-' + (index % 3 + 1) + '"><a href="' + root + project.href + '" aria-label="Lihat detail ' + project.title + '">' + window.NADEV_PROJECT_ART(project) + '</a><div class="project-info"><span class="tag">' + project.category + '</span><h3>' + project.title + '</h3><p>' + project.description + '</p><ul class="tag-list">' + project.tags.map(function (tag) { return "<li>" + tag + "</li>"; }).join("") + '</ul><div class="project-actions"><a class="text-link" href="' + root + project.href + '">Detail proyek <span class="arrow">→</span></a>' + liveLink + '</div></div></article>';
  };
})();
