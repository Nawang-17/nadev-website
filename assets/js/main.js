(function () {
  const page = document.body.dataset.page || "home";
  const root = window.NADEV.root;
  const whatsappUrl = "https://wa.me/" + window.NADEV.whatsappNumber;
  const businessEmail = window.NADEV.email;
  const instagramUrl = window.NADEV.instagramUrl;
  const instagramHandle = window.NADEV.instagramHandle;
  const main = document.getElementById("main-content");
  const url = function (path) { return root + path; };
  const icon = function (name) { return window.NADEV.icon(name); };
  const projects = window.NADEV_PROJECTS || [];

  function projectCards(items) {
    return items.map(window.NADEV_PROJECT_CARD).join("");
  }
  function serviceCard(title, copy, glyph, link) {
    return '<article class="card reveal"><div class="card-icon">' + icon(glyph) + '</div><h3>' + title + '</h3><p>' + copy + '</p><a class="text-link" href="' + url(link) + '">Pelajari layanan <span class="arrow">→</span></a></article>';
  }
  function previewDemoTile(project) {
    const destination = project.demoUrl || url(project.href);
    const external = project.demoUrl ? ' target="_blank" rel="noopener noreferrer"' : "";
    const imageUrl = project.image ? new URL(url(project.image), document.baseURI).href : "";
    const imageStyle = imageUrl ? ' demo-tile--image" style="--demo-image:url(\'' + imageUrl + '\')' : "";
    return '<a class="demo-tile' + imageStyle + '" href="' + destination + '"' + external + '><strong>' + project.title + '</strong><span>Buka demo →</span></a>';
  }
  function pageHero(eyebrow, title, copy, crumb) {
    return '<section class="page-hero"><div class="container"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="' + url("index.html") + '">Home</a><span> / </span><span>' + crumb + '</span></nav><span class="eyebrow">' + eyebrow + '</span><h1>' + title + '</h1><p class="lead">' + copy + '</p></div></section>';
  }
  function cta(title, href, label) {
    return '<section class="section--tight"><div class="container"><div class="cta-band"><h2>' + title + '</h2><a class="button" href="' + url(href) + '">' + label + ' <span class="arrow">→</span></a></div></div></section>';
  }
  function form(isOrder) {
    const fields = isOrder
      ? '<div class="field"><label for="name">Nama lengkap</label><input id="name" name="Nama" autocomplete="name" required></div><div class="field"><label for="business">Nama bisnis / acara</label><input id="business" name="Bisnis atau acara"></div><div class="field"><label for="phone">Nomor WhatsApp</label><input id="phone" name="Nomor WhatsApp" type="tel" autocomplete="tel" required></div><div class="field"><label for="service">Layanan yang diminati</label><select id="service" name="Layanan" data-order-select required><option value="">Pilih layanan</option><option>Web Design</option><option>Web Development</option><option>Toko Online</option><option>Undangan Digital</option><option>Maintenance</option><option>Website Custom</option></select></div><div class="field field--full"><label for="brief">Ceritakan kebutuhan Anda</label><textarea id="brief" name="Detail kebutuhan" placeholder="Tujuan website, fitur yang dibutuhkan, referensi, dan perkiraan waktu..." required></textarea></div>'
      : '<div class="field"><label for="name">Nama</label><input id="name" name="Nama" autocomplete="name" required></div><div class="field"><label for="email">Email</label><input id="email" name="Email" type="email" autocomplete="email" required></div><div class="field field--full"><label for="topic">Topik konsultasi</label><select id="topic" name="Topik"><option>Konsultasi website</option><option>Kerja sama</option><option>Dukungan pelanggan</option><option>Lainnya</option></select></div><div class="field field--full"><label for="message">Pesan</label><textarea id="message" name="Pesan" placeholder="Ceritakan apa yang sedang Anda butuhkan..." required></textarea></div>';
    return '<form class="form-card" data-whatsapp-form><div class="form-grid">' + fields + '<div class="field field--full"><button class="button" type="submit">' + (isOrder ? "Kirim permintaan pesanan" : "Kirim pesan") + ' <span class="arrow">→</span></button><p class="form-note">Formulir ini akan membuka WhatsApp untuk mengirim pesan. Tidak ada data yang disimpan di website.</p><p class="form-note" data-form-notice aria-live="polite"></p></div></div></form>';
  }

  const home = `
    <section class="hero"><div class="container hero-grid">
      <div class="hero-copy"><span class="eyebrow">Partner digital untuk bisnis bertumbuh</span><h1>Website bagus.<br><span>Bisnis makin siap.</span></h1><p class="lead">Kami bantu ide dan bisnis Anda tampil profesional di dunia digital—dari desain yang berkesan sampai website yang siap digunakan.</p><div class="hero-actions"><a class="button" href="${url("order/index.html")}">Mulai proyek <span class="arrow">→</span></a><a class="button button--outline" href="${url("projek.html")}">Jelajahi karya</a></div><div class="hero-note"><div class="avatar-stack" aria-hidden="true"><span></span><span></span><span></span></div><span>Ruang digital yang dirancang untuk kebutuhan nyata.</span></div></div>
      <div class="hero-art" aria-label="Ilustrasi laptop dengan tampilan layanan pembuatan website NADEV"><div class="hero-orbit"></div><div class="float-tag float-tag--top">✦ Desain · Development · Website</div><div class="hero-window laptop-mockup"><div class="laptop-screen"><div class="window-top"><i></i><i></i><i></i><span>nadev.website</span></div><div class="mock-site"><div class="mock-nav"><div class="mock-logo"><b>N</b> NADEV STUDIO</div><span>Desain&nbsp;&nbsp; Website&nbsp;&nbsp; Kontak</span></div><div class="mock-layout"><div class="mock-copy-column"><span class="mock-eyebrow">JASA PEMBUATAN WEBSITE</span><div class="mock-title">Wujudkan website <span>bisnismu.</span></div><p class="mock-copy">Desain profesional. Website responsif. Siap berkembang bersama bisnismu.</p><span class="mock-button">Mulai proyek →</span></div><div class="mock-ui"><div class="mock-ui-top"><i></i><i></i><i></i><span>Website Preview</span></div><div class="mock-ui-hero"><span>YOUR NEXT<br>BIG IDEA</span><i></i></div><div class="mock-ui-lines"><b></b><b></b><b></b></div><div class="mock-ui-cards"><i></i><i></i><i></i></div></div></div></div></div><div class="laptop-base"><span></span></div></div><div class="float-tag float-tag--bottom">✳ Dari ide hingga website siap</div></div>
    </div></section>
    <section class="stats-strip"><div class="container stats-grid"><div class="stat"><strong>01</strong><span>Mulai dari strategi</span></div><div class="stat"><strong>100%</strong><span>Responsif di semua layar</span></div><div class="stat"><strong>+</strong><span>Siap dikembangkan</span></div><div class="stat"><strong>1:1</strong><span>Kolaborasi langsung</span></div></div></section>
    <section class="section"><div class="container split"><div class="visual-card reveal"><span class="mini-label">NADEV Website</span><h3>Digital bukan sekadar tampil online.</h3><p style="color:#b6c4be">Ini cara baru untuk membuat cerita bisnis Anda mudah ditemukan dan dipercaya.</p><div class="code-lines">&lt;design&gt; purposeful &lt;/design&gt;<br>&lt;experience&gt; delightful &lt;/experience&gt;<br>&lt;growth&gt; together &lt;/growth&gt;</div></div><div class="reveal"><span class="eyebrow">Kenalan dengan NADEV</span><h2>Kami merancang website dengan tujuan yang jelas.</h2><p class="lead">NADEV adalah partner kreatif dan teknologi untuk bisnis, komunitas, dan individu yang ingin punya kehadiran digital lebih kuat.</p><ul class="check-list"><li>Tampilan profesional yang mencerminkan identitas Anda.</li><li>Alur yang sederhana, cepat, dan nyaman digunakan.</li><li>Proses kolaboratif dari ide sampai website siap diluncurkan.</li></ul><a class="text-link" href="${url("tentang.html")}">Cerita kami <span class="arrow">→</span></a></div></div></section>
    <section class="section section--tight"><div class="container"><div class="section-head"><span class="eyebrow">Apa yang kami kerjakan</span><h2>Semua yang bisnis Anda perlukan untuk hadir online.</h2><p>Dari tampilan pertama hingga pengalaman digital yang lengkap, kami bantu wujudkan dengan pendekatan yang praktis.</p></div><div class="grid grid-3">
      ${serviceCard("Web Design","Identitas visual dan pengalaman pengguna yang terasa pas untuk brand Anda.","projects","layanan/web-design.html")}
      ${serviceCard("Web Development","Website cepat, responsif, dan dibangun mengikuti kebutuhan bisnis.","services","layanan/web-development.html")}
      ${serviceCard("Toko Online","Katalog produk siap jual dengan jalur pemesanan yang jelas.","order","layanan/toko-online.html")}
      ${serviceCard("Undangan Digital","Undangan personal, mudah dibagikan, dan nyaman dibuka di ponsel.","about","layanan/undangan-digital.html")}
      ${serviceCard("Website Custom","Fitur dan alur kerja yang disesuaikan dengan kebutuhan unik Anda.","customer","order/index.html")}
      ${serviceCard("Maintenance","Dukungan perawatan agar website tetap rapi, aman, dan terkini.","contact","layanan/maintenance.html")}
    </div></div></section>
    <section class="section"><div class="container"><div class="section-head"><span class="eyebrow">Pilihan karya</span><h2>Ruang digital yang dibuat dengan perhatian.</h2><p>Beberapa konsep website yang bisa menjadi titik awal untuk ide Anda.</p></div><div class="grid grid-3">${projectCards(projects.slice(0,3))}</div><div style="text-align:center;margin-top:34px"><a class="button button--outline" href="${url("projek.html")}">Lihat semua projek</a></div></div></section>
    <section class="section section--tight"><div class="container split"><div class="reveal"><span class="eyebrow">Coba sebelum memilih</span><h2>Lihat dulu. Rasakan sendiri.</h2><p class="lead">Jelajahi beberapa demo untuk melihat gambaran alur, tampilan, dan fitur yang bisa disesuaikan untuk kebutuhan Anda.</p><a class="button" href="${url("demo/index.html")}">Buka galeri demo <span class="arrow">→</span></a></div><div class="demo-preview reveal"><div class="grid grid-2">${[projects[0], projects[1], projects[2], projects[3]].map(previewDemoTile).join("")}</div></div></div></section>
    <section class="section section--dark"><div class="container"><div class="section-head center"><span class="eyebrow">Kenapa NADEV?</span><h2>Partner yang mendengar sebelum membuat.</h2><p>Kami percaya hasil terbaik datang dari proses yang jernih, komunikasi yang terbuka, dan keputusan desain yang punya alasan.</p></div><div class="grid grid-3"><article class="testimonial"><blockquote>“Fokus kami bukan hanya membuat website terlihat menarik, tapi memastikan setiap bagian membantu tujuan Anda.”</blockquote><div class="person">Pendekatan NADEV<span class="role">Cara kami bekerja</span></div></article><article class="testimonial"><blockquote>“Anda terlibat di setiap tahap penting—jadi hasil akhirnya terasa milik Anda, bukan sekadar template.”</blockquote><div class="person">Kolaborasi langsung<span class="role">Dari brief sampai launch</span></div></article><article class="testimonial"><blockquote>“Dibangun agar nyaman digunakan hari ini dan tetap punya ruang untuk berkembang besok.”</blockquote><div class="person">Siap bertumbuh<span class="role">Fondasi digital yang fleksibel</span></div></article></div><p style="text-align:center;margin:24px 0 0;font-size:.82rem">Testimoni pelanggan akan ditampilkan setelah tersedia.</p></div></section>
    ${cta("Punya ide yang ingin diwujudkan? Mari mulai dari percakapan sederhana.","order/index.html","Konsultasi sekarang")}
  `;

  const about = pageHero("Tentang NADEV","Kami membuat teknologi terasa lebih dekat.","NADEV Website membantu bisnis dan individu membangun kehadiran digital yang jelas, berkarakter, dan berguna.","Tentang") + `
    <section class="section"><div class="container split"><div><span class="eyebrow">Siapa kami</span><h2>Studio digital kecil dengan perhatian besar pada detail.</h2><p class="lead">Kami menggabungkan desain dan teknologi untuk membuat website yang mudah dipahami pengunjung dan mudah dikelola pemiliknya.</p><p>NADEV berangkat dari keyakinan sederhana: setiap bisnis punya cerita yang layak tampil dengan baik. Karena itu, setiap proyek dimulai dengan mendengarkan kebutuhan, lalu merancang solusi yang sesuai skala dan tujuan.</p></div><div class="visual-card"><span class="mini-label">Our philosophy</span><h3>Rancang dengan tujuan. Bangun dengan empati.</h3><p style="color:#b6c4be">Mengubah kebutuhan yang rumit menjadi pengalaman web yang terasa sederhana.</p></div></div></section>
    <section class="section section--tight"><div class="container"><div class="section-head"><span class="eyebrow">Arah kami</span><h2>Teknologi yang bekerja untuk manusia.</h2></div><div class="grid grid-2"><article class="card"><div class="card-icon">${icon("demo")}</div><h3>Visi</h3><p>Menjadi partner digital yang membantu lebih banyak bisnis bertumbuh melalui pengalaman online yang berkualitas dan mudah dijangkau.</p></article><article class="card"><div class="card-icon">${icon("services")}</div><h3>Misi</h3><p>Menghadirkan solusi web yang komunikatif, fungsional, responsif, serta didukung proses kerja yang transparan dan kolaboratif.</p></article></div></div></section>
    <section class="section"><div class="container split"><div><span class="eyebrow">Keahlian & teknologi</span><h2>Fondasi kuat, pilihan teknologi yang tepat.</h2><p>Kami memilih teknologi berdasarkan kebutuhan proyek, performa, kemudahan pemeliharaan, dan kenyamanan pengguna—bukan sekadar tren.</p><ul class="tag-list"><li>HTML & CSS</li><li>JavaScript</li><li>Responsive UI</li><li>Integrasi layanan</li><li>Optimasi performa</li><li>CMS sesuai kebutuhan</li></ul></div><div class="card"><h3>Perjalanan proyek</h3><ul class="check-list"><li><strong>Temukan arah:</strong> tujuan, audiens, dan kebutuhan utama.</li><li><strong>Rancang pengalaman:</strong> struktur halaman, konten, dan visual.</li><li><strong>Bangun & uji:</strong> implementasi, responsivitas, dan perbaikan.</li><li><strong>Luncurkan:</strong> serah terima dan panduan penggunaan.</li></ul></div></div></section>
    ${cta("Mari berkenalan dan ceritakan kebutuhan Anda.","kontak.html","Hubungi kami")}`;

  const projectPage = pageHero("Portfolio","Projek yang berangkat dari kebutuhan nyata.","Jelajahi beragam konsep website yang kami rancang. Setiap proyek dapat dikembangkan lagi agar sesuai identitas dan tujuan Anda.","Projek") + `
    <section class="section section--tight"><div class="container"><div class="project-filters" role="group" aria-label="Filter projek"><button class="filter-chip is-active" data-filter="all">Semua</button><button class="filter-chip" data-filter="toko online">Toko online</button><button class="filter-chip" data-filter="sistem kasir">Sistem kasir</button><button class="filter-chip" data-filter="event">Event</button><button class="filter-chip" data-filter="undangan">Undangan</button><button class="filter-chip" data-filter="landing">Landing page</button></div><div class="grid grid-3" id="project-grid">${projectCards(projects)}</div></div></section>${cta("Punya inspirasi projek sendiri?","order/index.html","Ceritakan idemu")}`;

  const services = pageHero("Pelayanan","Solusi digital yang bisa dimulai dari mana saja.","Pilih layanan yang sesuai kebutuhan hari ini. Kami bantu menentukan langkah paling efektif, tanpa proses yang membingungkan.","Pelayanan") + `
    <section class="section section--tight"><div class="container"><div class="grid grid-3">
      ${serviceCard("Web Design","Desain UI/UX yang menyatukan identitas brand, kebutuhan pengguna, dan tujuan bisnis.","projects","layanan/web-design.html")}
      ${serviceCard("Web Development","Implementasi website responsif dengan struktur yang rapi dan performa yang diperhatikan.","services","layanan/web-development.html")}
      ${serviceCard("Toko Online","Katalog produk, detail produk, dan alur pemesanan online yang praktis.","order","layanan/toko-online.html")}
      ${serviceCard("Undangan Digital","Undangan digital personal dengan detail acara dan kemudahan berbagi.","about","layanan/undangan-digital.html")}
      ${serviceCard("Website Custom","Fitur khusus yang mengikuti alur kerja dan kebutuhan spesifik proyek Anda.","customer","order/index.html")}
      ${serviceCard("Maintenance","Pembaruan konten, pemeriksaan rutin, dan bantuan menjaga website tetap optimal.","contact","layanan/maintenance.html")}
    </div></div></section><section class="section section--tight"><div class="container"><div class="section-head"><span class="eyebrow">Alur kerja</span><h2>Jelas dari awal sampai selesai.</h2></div><div class="grid grid-4 steps">${["Diskusi kebutuhan","Proposal & arah desain","Proses pengerjaan","Uji, serah terima & dukungan"].map(function (s) { return '<article class="card step-card"><h3>' + s + '</h3><p>Kami menyepakati ruang lingkup dan langkah berikutnya bersama Anda.</p></article>'; }).join("")}</div></div></section>${cta("Belum yakin layanan mana yang tepat?","kontak.html","Konsultasi gratis")}`;

  const contact = pageHero("Kontak","Punya pertanyaan atau ide? Kami siap mendengar.","Ceritakan sedikit tentang kebutuhan Anda. Kami akan membantu memetakan langkah yang paling sesuai.","Kontak") + `
    <section class="section section--tight"><div class="container split"><div><span class="eyebrow">Mari ngobrol</span><h2>Mulai dengan cerita singkat.</h2><p>Gunakan formulir untuk menyiapkan pesan WhatsApp, atau hubungi kami lewat kanal yang tersedia.</p><div class="contact-card"><div class="card-icon">${icon("chat")}</div><div><strong>WhatsApp</strong><p><a href="${whatsappUrl}" target="_blank" rel="noreferrer">Chat NADEV Website</a></p></div></div><div class="contact-card"><div class="card-icon">${icon("contact")}</div><div><strong>Email</strong><p><a href="mailto:${businessEmail}">${businessEmail}</a></p></div></div><div class="contact-card"><div class="card-icon">${icon("about")}</div><div><strong>Instagram</strong><p><a href="${instagramUrl}" target="_blank" rel="noreferrer">${instagramHandle}</a></p></div></div><div class="contact-card"><div class="card-icon">${icon("about")}</div><div><strong>Jam pelayanan</strong><p>Senin–Sabtu, 09.00–17.00 WIB</p></div></div><p class="form-note">Ganti kontak contoh dan jam pelayanan di konfigurasi situs sebelum dipublikasikan.</p></div>${form(false)}</div></section>`;

  const demos = pageHero("Demo interaktif","Coba dulu, pilih dengan lebih yakin.","Buka website demo langsung atau lihat konsep awal yang dapat disesuaikan untuk proyek Anda.","Demo") + `
    <section class="section section--tight"><div class="container"><div class="grid grid-3">${projects.map(function (project, i) { const destination = project.demoUrl || url(project.href); const external = project.demoUrl ? ' target="_blank" rel="noopener noreferrer"' : ""; const detailLink = project.demoUrl ? '<a class="text-link" href="' + url(project.href) + '">Detail konsep <span class="arrow">→</span></a>' : ""; return '<article class="card project-card">' + window.NADEV_PROJECT_ART(project) + '<div class="project-info"><span class="tag">' + project.category + '</span><h3>' + project.title + '</h3><p>' + project.description + '</p><div class="project-actions"><a class="button button--small" href="' + destination + '"' + external + '>Lihat demo <span class="arrow">→</span></a>' + detailLink + '</div></div></article>'; }).join("")}</div><p class="form-note" style="margin-top:24px">Demo Store, POS, Event, dan Landing Page membuka website live. Demo lainnya menampilkan prototipe konsep.</p></div></section>${cta("Ada demo yang menarik untuk bisnis Anda?","order/index.html","Pesan versi Anda")}`;

  const customer = pageHero("Ruang customer","Semua panduan proyek Anda, lebih mudah ditemukan.","Area informasi untuk pelanggan NADEV. Versi ini bersifat publik dan statis; data pribadi serta status spesifik proyek dikonfirmasi langsung melalui WhatsApp.","Customer") + `
    <section class="section section--tight"><div class="container"><div class="grid grid-3">
      <article class="card"><div class="card-icon">${icon("projects")}</div><h3>Katalog website</h3><p>Lihat gambaran paket dan jenis website yang tersedia untuk kebutuhan Anda.</p><a class="text-link" href="${url("customer/katalog.html")}">Buka katalog →</a></article>
      <article class="card"><div class="card-icon">${icon("about")}</div><h3>Panduan penggunaan</h3><p>Pelajari langkah dasar setelah website selesai dan diserahterimakan.</p><a class="text-link" href="${url("customer/panduan.html")}">Baca panduan →</a></article>
      <article class="card"><div class="card-icon">${icon("order")}</div><h3>Status pengerjaan</h3><p>Ketahui tahapan umum dan cara meminta pembaruan proyek kepada tim NADEV.</p><a class="text-link" href="${url("customer/status-pesanan.html")}">Cek informasi →</a></article>
    </div><div class="notice" style="margin-top:25px">Portal akun pelanggan, file source code, dan status privat memerlukan backend serta autentikasi. Hubungi NADEV untuk informasi proyek Anda.</div></div></section>${cta("Butuh bantuan untuk website Anda?","kontak.html","Hubungi support")}`;

  const customerCatalog = pageHero("Katalog customer","Solusi yang dapat dikembangkan sesuai kebutuhan.","Katalog ini memberi gambaran tipe produk digital yang tersedia. Paket dan ruang lingkup final akan dikonfirmasi saat konsultasi.","Katalog customer") + `<section class="section section--tight"><div class="container"><div class="grid grid-3">${projects.map(function (project, i) { return window.NADEV_PROJECT_CARD(project, i); }).join("")}</div></div></section>${cta("Temukan solusi untuk kebutuhan Anda.","order/index.html","Konsultasi paket")}`;
  const guide = pageHero("Panduan penggunaan","Website Anda sudah siap. Ini langkah awalnya.","Panduan ringkas untuk membantu Anda mengelola website setelah serah terima. Detail panduan akan menyesuaikan teknologi dan fitur proyek.","Panduan customer") + `<section class="section section--tight"><div class="container"><div class="grid grid-2"><article class="card"><span class="pill">01 · Akses</span><h3 style="margin-top:18px">Simpan akses dengan aman</h3><p>Gunakan password unik, aktifkan verifikasi tambahan jika tersedia, dan bagikan akses hanya kepada pengelola tepercaya.</p></article><article class="card"><span class="pill">02 · Konten</span><h3 style="margin-top:18px">Perbarui informasi secara berkala</h3><p>Pastikan detail layanan, harga, kontak, dan jam operasional selalu sesuai kondisi terbaru.</p></article><article class="card"><span class="pill">03 · Backup</span><h3 style="margin-top:18px">Jaga salinan data</h3><p>Jadwalkan backup dan simpan file penting di lokasi yang aman. Tanyakan opsi backup sesuai hosting Anda.</p></article><article class="card"><span class="pill">04 · Bantuan</span><h3 style="margin-top:18px">Minta dukungan saat dibutuhkan</h3><p>Siapkan alamat halaman dan tangkapan layar saat melaporkan kendala agar pengecekan lebih cepat.</p></article></div></div></section>${cta("Perlu panduan khusus untuk website Anda?","kontak.html","Minta bantuan")}`;

  const orderPage = pageHero("Mulai order","Mari wujudkan website yang Anda bayangkan.","Pilih layanan, ceritakan kebutuhan, lalu tim NADEV akan menghubungi Anda untuk membahas ruang lingkup dan langkah selanjutnya.","Order") + `<section class="section section--tight"><div class="container"><div class="section-head"><span class="eyebrow">Proses pemesanan</span><h2>Empat langkah, satu tujuan.</h2></div><div class="grid grid-4 steps">${["Pilih layanan","Ceritakan kebutuhan","Diskusi & konfirmasi","Pengerjaan & serah terima"].map(function (s) { return '<article class="card step-card"><h3>' + s + '</h3><p>Setiap tahap dibahas bersama agar ekspektasi dan hasil tetap sejalan.</p></article>'; }).join("")}</div><div style="text-align:center;margin-top:34px"><a class="button" href="${url("order/formulir-pemesanan.html")}">Isi formulir pemesanan <span class="arrow">→</span></a></div></div></section>`;

  const orderForm = pageHero("Formulir pemesanan","Ceritakan kebutuhan proyek Anda.","Isi informasi dasar di bawah. Setelah dikirim, WhatsApp akan terbuka dengan detail yang sudah dirangkum untuk tim NADEV.","Formulir pemesanan") + `<section class="section section--tight"><div class="container" style="max-width:820px">${form(true)}</div></section>`;
  const orderConfirm = pageHero("Konfirmasi","Terima kasih sudah menghubungi NADEV.","Pesan pemesanan akan diteruskan ke WhatsApp agar tim kami dapat mengonfirmasi kebutuhan, ruang lingkup, dan estimasi proyek bersama Anda.","Konfirmasi") + `<section class="section section--tight"><div class="container" style="max-width:760px"><div class="card"><span class="pill">Langkah berikutnya</span><h2 style="margin-top:20px">Kami lanjutkan lewat percakapan.</h2><ul class="check-list"><li>Tim NADEV meninjau kebutuhan yang Anda kirim.</li><li>Kami berdiskusi tentang fitur, referensi, dan target waktu.</li><li>Ruang lingkup serta penawaran disepakati sebelum pengerjaan.</li></ul><a class="button" href="${url("order/formulir-pemesanan.html")}">Isi formulir sekarang</a></div></div></section>`;
  const status = pageHero("Status pesanan","Ikuti progres proyek bersama tim NADEV.","Untuk menjaga privasi, status pesanan pelanggan tidak ditampilkan secara publik. Minta pembaruan langsung lewat kanal komunikasi proyek Anda.","Status pesanan") + `<section class="section section--tight"><div class="container" style="max-width:850px"><div class="status-track">${["Brief diterima","Desain & persiapan","Pengembangan","Review & serah terima"].map(function (s, i) { return '<div class="status-step"><span>TAHAP 0' + (i + 1) + '</span><strong>' + s + '</strong><span>Status diperbarui oleh tim proyek.</span></div>'; }).join("")}</div><div class="empty-state"><strong>Ingin mengetahui status pesanan Anda?</strong><p>Silakan kirim nama atau nomor referensi pesanan melalui WhatsApp. Jangan kirim password atau informasi sensitif.</p><a class="button button--small" href="' + whatsappUrl + '" target="_blank" rel="noreferrer">Tanya status pesanan</a></div></div></section>`;

  const serviceDetails = {
    "service-design": ["Web Design","Tampilan yang membuat kesan pertama terasa tepat.","Kami merancang struktur dan antarmuka website dengan fokus pada identitas brand, kebutuhan audiens, serta tindakan yang ingin dicapai.","Riset singkat dan penyelarasan kebutuhan","Struktur halaman dan wireframe","Desain responsif desktop & mobile","Prototipe untuk ditinjau sebelum pengembangan","layanan/web-design.html"],
    "service-development": ["Web Development","Dari rancangan menjadi website yang siap digunakan.","Pembangunan front-end yang responsif dengan struktur rapi, interaksi yang jelas, dan perhatian pada performa.","Implementasi sesuai desain dan ruang lingkup","Tampilan nyaman di berbagai perangkat","Integrasi formulir dan tautan penting","Pengujian dasar sebelum peluncuran","layanan/web-development.html"],
    "service-store": ["Toko Online","Buat produk Anda lebih mudah ditemukan dan dipesan.","Website katalog dan toko online yang menampilkan produk secara menarik serta membantu pelanggan melanjutkan pemesanan.","Katalog dan kategori produk","Halaman detail produk","Jalur pemesanan sesuai proses bisnis","Desain mobile-first","layanan/toko-online.html"],
    "service-invitation": ["Undangan Digital","Bagikan momen spesial dengan cara yang lebih personal.","Undangan berbasis web yang praktis dibagikan dan mudah dibuka oleh keluarga maupun sahabat.","Informasi acara dan lokasi","Desain sesuai tema pilihan","Tautan berbagi yang praktis","Tampilan responsif untuk ponsel","layanan/undangan-digital.html"],
    "service-maintenance": ["Maintenance Website","Website terawat, Anda lebih tenang.","Dukungan berkala untuk membantu menjaga konten, tampilan, dan fungsi website tetap sesuai kebutuhan.","Pembaruan konten terjadwal","Pemeriksaan tampilan dan tautan","Bantuan teknis sesuai kesepakatan","Rekomendasi perbaikan dan pengembangan","layanan/maintenance.html"]
  };

  function serviceDetail(data) {
    return pageHero("Layanan NADEV",data[0] + " yang dirancang untuk tujuan Anda.",data[1],data[0]) + `<section class="section section--tight"><div class="container split"><div><span class="eyebrow">Apa yang Anda dapatkan</span><h2>Fokus pada hal yang paling berdampak.</h2><p class="lead">${data[2]}</p><ul class="check-list">${data.slice(3,7).map(function (item) { return "<li>" + item + "</li>"; }).join("")}</ul><a class="button" href="${url("order/formulir-pemesanan.html?layanan=" + encodeURIComponent(data[0]))}">Pesan ${data[0]} <span class="arrow">→</span></a></div><div class="visual-card"><span class="mini-label">NADEV / ${data[0]}</span><h3>Pengalaman digital yang terasa pas untuk kebutuhan Anda.</h3><p style="color:#b6c4be">Fleksibel, kolaboratif, dan punya ruang untuk berkembang.</p><div class="code-lines">DISCOVER → DESIGN → DEVELOP → DELIVER</div></div></div></section>${cta("Mari bahas kebutuhan spesifik Anda.","kontak.html","Konsultasi")}`;
  }

  function demoPreview(demoPage) {
    if (demoPage === "demo-store") {
      return '<div class="demo-app"><div class="demo-app-top"><strong>NADEV STORE</strong><span>Keranjang <b data-cart-count>0</b></span></div><div class="demo-product-image"><span>DAILY<br>ESSENTIALS</span></div><span class="demo-app-label">PILIHAN HARI INI</span><h3>Botol Aruna</h3><p>Botol minum stainless steel · 500 ml</p><div class="demo-product-buy"><strong>Rp189.000</strong><button class="button button--small" type="button" data-demo-action="add-cart">Tambah</button></div><p class="demo-feedback" data-demo-status aria-live="polite">Produk siap ditambahkan ke keranjang.</p></div>';
    }
    if (demoPage === "demo-pos") {
      return '<div class="demo-app"><div class="demo-app-top"><strong>NADEV POS</strong><span class="pill">● Online</span></div><p class="demo-app-label">RINGKASAN HARI INI</p><div class="pos-stats"><div><span>Total penjualan</span><strong data-sales-total>Rp1.250.000</strong></div><div><span>Transaksi</span><strong data-sale-count>18</strong></div></div><div class="pos-list"><span>Produk terlaris</span><b>Kopi Susu Gula Aren</b><small>12 terjual · Stok 24</small></div><button class="button button--small" type="button" data-demo-action="add-sale">＋ Catat transaksi demo</button><p class="demo-feedback" data-demo-status aria-live="polite">Transaksi contoh tidak disimpan.</p></div>';
    }
    if (demoPage === "demo-event") {
      return '<div class="demo-app"><span class="demo-app-label">WORKSHOP · JAKARTA</span><h3>Designing for Good</h3><p>Sabtu, 24 Agustus · 09.00 WIB</p><div class="event-detail"><strong>LOKASI</strong><span>Ruang Kolaborasi, Jakarta Selatan</span></div><form data-demo-form="event"><label for="demo-guest">Nama peserta</label><input id="demo-guest" name="guest" autocomplete="name" required placeholder="Nama lengkap"><label for="demo-email">Email</label><input id="demo-email" name="email" type="email" autocomplete="email" required placeholder="nama@email.com"><button class="button button--small" type="submit">Daftar demo</button></form><p class="demo-feedback" data-demo-status aria-live="polite">Pendaftaran ini hanya simulasi.</p></div>';
    }
    if (demoPage === "demo-invitation") {
      return '<div class="demo-app invitation-preview"><span class="demo-app-label">THE WEDDING OF</span><h3>Rania <i>&</i> Aditya</h3><p>Dengan penuh sukacita, kami mengundang Anda berbagi hari istimewa kami.</p><div class="invitation-date">MINGGU<br><strong>18</strong><br>AGUSTUS 2026</div><button class="button button--small" type="button" data-demo-action="rsvp">Konfirmasi kehadiran</button><p class="demo-feedback" data-demo-status aria-live="polite">Pilih konfirmasi untuk mencoba demo.</p></div>';
    }
    return '<div class="demo-app landing-preview"><span class="demo-app-label">GROW BETTER · CONSULTING</span><h3>Temukan ruang untuk bertumbuh.</h3><p>Strategi yang lebih jernih untuk langkah bisnis Anda berikutnya.</p><div class="landing-orbit"><span>GROW<br>WITH<br>INTENTION</span></div><button class="button button--small" type="button" data-demo-action="discover">Jelajahi layanan</button><p class="demo-feedback" data-demo-status aria-live="polite">Satu halaman, satu tujuan yang jelas.</p></div>';
  }

  function demoDetail(demoPage, title, subtitle, content) {
    const project = projects.find(function (item) { return item.demoPage === demoPage; });
    const liveLink = project && project.demoUrl
      ? '<a class="button" href="' + project.demoUrl + '" target="_blank" rel="noopener noreferrer">Buka website demo <span class="arrow">→</span></a>'
      : "";
    const preview = project && project.image
      ? '<img class="demo-photo" src="' + url(project.image) + '" alt="Tampilan ' + project.title + '" loading="lazy">'
      : demoPreview(demoPage);
    return pageHero("Demo website",title,subtitle,"Demo") + `<section class="section section--tight"><div class="container split"><div><span class="eyebrow">Preview proyek</span><h2>${title}</h2><p>${content}</p><ul class="check-list"><li>Tampilan proyek menggunakan materi visual yang disediakan.</li><li>Website demo langsung dapat dibuka melalui tombol di bawah.</li><li>Fitur dan desain dapat dibahas untuk kebutuhan proyek Anda.</li></ul><div class="hero-actions">${liveLink}<a class="button button--outline" href="${url("order/index.html")}">Pesan website serupa</a></div></div><div class="demo-preview">${preview}</div></div></section>${cta("Jadikan konsep ini milik brand Anda.","order/index.html","Mulai pemesanan")}`;
  }

  const demoDetails = {
    "demo-store": ["NADEV Store","Contoh toko online untuk menampilkan katalog dan membantu pelanggan memesan produk.","Demo ini memperlihatkan bagaimana produk, informasi toko, dan tombol pemesanan dapat dirangkai dalam satu pengalaman yang jelas."],
    "demo-pos": ["NADEV POS","Contoh dashboard kasir untuk melihat ringkasan penjualan dan pengelolaan produk.","Konsep dashboard ini menggambarkan informasi yang mungkin dibutuhkan pemilik usaha. Sistem transaksi sesungguhnya memerlukan pengembangan backend."],
    "demo-event": ["Event Registration","Contoh halaman acara dengan informasi dan alur pendaftaran yang tertata.","Cocok untuk workshop, seminar, komunitas, atau acara bisnis. Formulir dan sistem pembayaran dapat dirancang sesuai kebutuhan."],
    "demo-invitation": ["Satu Hari — Digital Invitation","Contoh undangan digital yang personal, ringkas, dan mudah dibagikan.","Detail acara dapat ditampilkan dalam satu tautan yang praktis dibuka oleh para tamu."],
    "demo-landing": ["Grow Better — Landing Page","Contoh halaman promosi yang fokus pada nilai utama dan ajakan bertindak.","Struktur halaman dapat dirancang untuk peluncuran produk, campaign, profil layanan, atau pengumpulan leads."]
  };

  const catalogPage = {
    home, about, projects: projectPage, services, contact, demo: demos, customer,
    "customer-catalog": customerCatalog,
    "customer-guide": guide,
    "order-status": status,
    order: orderPage,
    "order-form": orderForm,
    "order-confirm": orderConfirm
  };
  const detail = serviceDetails[page] || demoDetails[page];
  if (main) {
    main.innerHTML = detail
      ? (serviceDetails[page] ? serviceDetail(detail) : demoDetail(page, detail[0], detail[1], detail[2]))
      : (catalogPage[page] || home);
  }

  main.addEventListener("click", function (event) {
    const button = event.target.closest("[data-demo-action]");
    if (!button) return;
    const statusMessage = main.querySelector("[data-demo-status]");
    if (button.dataset.demoAction === "add-cart") {
      const count = main.querySelector("[data-cart-count]");
      count.textContent = String(Number(count.textContent) + 1);
      statusMessage.textContent = "Botol Aruna ditambahkan. Jumlah keranjang diperbarui.";
    } else if (button.dataset.demoAction === "add-sale") {
      const count = main.querySelector("[data-sale-count]");
      const total = main.querySelector("[data-sales-total]");
      count.textContent = String(Number(count.textContent) + 1);
      total.textContent = "Rp" + (1250000 + (Number(count.textContent) - 18) * 45000).toLocaleString("id-ID");
      statusMessage.textContent = "Transaksi simulasi berhasil dicatat.";
    } else if (button.dataset.demoAction === "rsvp") {
      statusMessage.textContent = "Terima kasih, konfirmasi kehadiran Anda sudah tercatat di demo.";
    } else if (button.dataset.demoAction === "discover") {
      statusMessage.textContent = "Terima kasih! Bagian layanan siap dihubungkan pada website Anda.";
    }
  });
  main.querySelectorAll('[data-demo-form="event"]').forEach(function (demoForm) {
    demoForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!demoForm.reportValidity()) return;
      const guest = demoForm.elements.guest.value.trim();
      demoForm.parentElement.querySelector("[data-demo-status]").textContent = "Terima kasih, " + guest + "! Pendaftaran simulasi berhasil.";
      demoForm.reset();
    });
  });

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = '<footer class="site-footer"><div class="container"><div class="footer-grid"><div class="footer-brand"><a class="brand" href="' + url("index.html") + '" aria-label="NADEV Website, beranda"><img class="brand-logo" src="' + url("img/logo-transparent.png") + '" alt="NADEV Website"></a><p>Partner digital untuk membantu ide dan bisnis Anda tumbuh dengan website yang terasa berbeda.</p></div><div><div class="footer-title">Jelajahi</div><div class="footer-links"><a href="' + url("tentang.html") + '">Tentang kami</a><a href="' + url("projek.html") + '">Projek</a><a href="' + url("demo/index.html") + '">Demo website</a><a href="' + url("pelayanan.html") + '">Pelayanan</a></div></div><div><div class="footer-title">Untuk customer</div><div class="footer-links"><a href="' + url("customer/index.html") + '">Ruang customer</a><a href="' + url("customer/panduan.html") + '">Panduan</a><a href="' + url("customer/status-pesanan.html") + '">Status pesanan</a><a href="' + url("order/index.html") + '">Mulai order</a></div></div><div><div class="footer-title">Mari terhubung</div><div class="footer-links"><a href="' + url("kontak.html") + '">Kontak</a><a href="' + whatsappUrl + '" target="_blank" rel="noreferrer">WhatsApp</a><a href="mailto:' + businessEmail + '">' + businessEmail + '</a><span>Senin–Sabtu · 09.00–17.00 WIB</span></div></div></div><div class="footer-bottom"><p>© <span data-year></span> NADEV Website. Dibuat dengan sepenuh hati.</p><p>Desain yang baik dimulai dari percakapan.</p></div></div></footer>';
    footer.querySelector("[data-year]").textContent = new Date().getFullYear();
  }
  const floating = document.getElementById("floating-contact");
  if (floating) floating.innerHTML = '<a class="floating-contact" href="' + whatsappUrl + '" target="_blank" rel="noreferrer" aria-label="Chat dengan NADEV melalui WhatsApp">' + icon("chat") + '<span>Chat WhatsApp</span></a>';

  document.querySelectorAll(".filter-chip").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll(".filter-chip").forEach(function (chip) { chip.classList.remove("is-active"); });
      button.classList.add("is-active");
      const filter = button.dataset.filter;
      const filtered = projects.filter(function (project) {
        return filter === "all" || project.category.toLowerCase().includes(filter);
      });
      const grid = document.getElementById("project-grid");
      if (grid) grid.innerHTML = projectCards(filtered);
      observeReveals();
    });
  });

  function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-visible"); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    items.forEach(function (item) { observer.observe(item); });
  }
  observeReveals();
})();
