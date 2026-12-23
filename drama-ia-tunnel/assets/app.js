/**
 * LOGIQUE INTERACTIVE DU TUNNEL — DRAMA IA (façon Systeme.io)
 */
(function () {
  const cfg = window.TUNNEL_CONFIG || {};

  // 1. Conserver et propager les paramètres UTM + prénom
  const params = new URLSearchParams(window.location.search);
  const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  utmKeys.forEach((k) => {
    const val = params.get(k);
    if (val) sessionStorage.setItem(k, val);
  });
  const prenomParam = params.get("prenom");
  if (prenomParam) sessionStorage.setItem("drama_prenom", prenomParam);

  // Afficher le prénom personnalisé s'il existe
  const storedName = sessionStorage.getItem("drama_prenom");
  if (storedName) {
    document.querySelectorAll("[data-lead-name]").forEach((el) => {
      el.textContent = storedName;
    });
  }

  // 2. Sauvegarde locale du prénom à la soumission du formulaire Brevo
  const brevoForm = document.getElementById("sib-form");
  if (brevoForm) {
    brevoForm.addEventListener("submit", () => {
      const firstNameInput = document.getElementById("PRENOM");
      const emailInput = document.getElementById("EMAIL");
      if (firstNameInput && firstNameInput.value.trim()) {
        sessionStorage.setItem("drama_prenom", firstNameInput.value.trim());
      }
      // Sauvegarde locale de démonstration (tableau de bord)
      try {
        const leads = JSON.parse(localStorage.getItem("drama_leads") || "[]");
        leads.push({
          prenom: firstNameInput ? firstNameInput.value.trim() : "",
          email: emailInput ? emailInput.value.trim() : "",
          source: sessionStorage.getItem("utm_source") || "direct",
          date: new Date().toISOString()
        });
        localStorage.setItem("drama_leads", JSON.stringify(leads));
      } catch (e) {}
    });
  }

  // 3. Injecter automatiquement les liens depuis config.js
  document.querySelectorAll("[data-href]").forEach((el) => {
    const key = el.getAttribute("data-href");
    if (cfg[key]) el.setAttribute("href", cfg[key]);
  });

  // 4. Compte à rebours jusqu'à la date limite de l'offre
  const cdWrap = document.getElementById("countdown");
  if (cdWrap && cfg.offerDeadlineISO) {
    const target = new Date(cfg.offerDeadlineISO).getTime();
    const updateCountdown = () => {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const pad = (n) => String(n).padStart(2, "0");
      cdWrap.innerHTML = `
        <div class="cd-unit"><span class="cd-num">${pad(d)}</span><span class="cd-label">Jours</span></div>
        <div class="cd-unit"><span class="cd-num">${pad(h)}</span><span class="cd-label">Heures</span></div>
        <div class="cd-unit"><span class="cd-num">${pad(m)}</span><span class="cd-label">Min</span></div>
        <div class="cd-unit"><span class="cd-num">${pad(s)}</span><span class="cd-label">Sec</span></div>
      `;
    };
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // 5. Accordéon FAQ
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      const icon = btn.querySelector(".faq-icon");
      if (icon) icon.textContent = open ? "−" : "+";
    });
  });

  // 6. Révélation douce au scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // 7. Boutons de copie (utilisés dans index.html)
  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
  };
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-copy");
      const el = document.getElementById(targetId);
      if (!el) return;
      navigator.clipboard.writeText(el.innerText.trim()).then(() => {
        showToast("Copié dans le presse-papiers !");
      });
    });
  });

  // 8. Injection optionnelle du Pixel Meta si renseigné dans config.js
  if (cfg.tracking && cfg.tracking.metaPixelId) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0";
      n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", cfg.tracking.metaPixelId);
    window.fbq("track", "PageView");
    const pageEvent = document.body.getAttribute("data-pixel-event");
    if (pageEvent) window.fbq("track", pageEvent);
  }
})();
