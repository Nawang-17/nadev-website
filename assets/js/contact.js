(function () {
  const forms = document.querySelectorAll("[data-whatsapp-form]");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const lines = Array.from(data.entries()).map(function (entry) {
        return entry[0] + ": " + String(entry[1]).trim();
      });
      const message = encodeURIComponent("Halo NADEV Website, saya ingin berkonsultasi.\n\n" + lines.join("\n"));
      window.open("https://wa.me/" + window.NADEV.whatsappNumber + "?text=" + message, "_blank", "noopener,noreferrer");
      const notice = form.querySelector("[data-form-notice]");
      if (notice) notice.textContent = "Pesan siap dikirim melalui WhatsApp. Jika tab baru tidak terbuka, hubungi kami langsung melalui tombol WhatsApp.";
    });
  });

  document.querySelectorAll("[data-order-select]").forEach(function (select) {
    const selected = new URLSearchParams(window.location.search).get("layanan");
    if (selected) {
      const option = Array.from(select.options).find(function (item) { return item.value.toLowerCase() === selected.toLowerCase(); });
      if (option) select.value = option.value;
    }
  });
})();
