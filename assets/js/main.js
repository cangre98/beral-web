/* =========================================================
   BERAL — JavaScript compartido
   - Menú móvil
   - Animaciones al hacer scroll
   - Formularios que se envían por WhatsApp
   ========================================================= */
(() => {
  "use strict";

  /* Si se abre el sitio con doble clic (file://), las rutas tipo "live/"
     no cargan index.html automáticamente. Esto lo corrige solo en local. */
  if (location.protocol === "file:") {
    document.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (/^(?:\.{1,2}\/|[\w-]+\/)+$/.test(href)) a.setAttribute("href", href + "index.html");
    });
  }

  /* ---------- Menú móvil ---------- */
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");

  if (header && toggle) {
    const setOpen = (open) => {
      header.toggleAttribute("data-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };
    toggle.addEventListener("click", () => setOpen(!header.hasAttribute("data-open")));
    header.querySelectorAll(".site-nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && header.hasAttribute("data-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => e.matches && setOpen(false));
  }

  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Animaciones de entrada ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Año del footer ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Formularios → WhatsApp ----------
     Cada <form data-whatsapp="57XXXXXXXXXX" data-intro="..."> arma un
     mensaje con los campos que tengan data-label y abre WhatsApp. */
  document.querySelectorAll("form[data-whatsapp]").forEach((form) => {
    const status = form.querySelector("[data-form-status]");
    const fields = Array.from(form.querySelectorAll(".field"));
    const control = (field) => field.querySelector("input, select, textarea");

    const validate = (field) => {
      const input = control(field);
      if (!input) return true;
      if (input.type !== "checkbox") input.value = input.value.replace(/^\s+$/, "");
      const ok = input.checkValidity();
      field.classList.toggle("is-invalid", !ok);
      input.setAttribute("aria-invalid", String(!ok));
      return ok;
    };

    fields.forEach((field) => {
      const input = control(field);
      if (!input) return;
      input.addEventListener("blur", () => {
        if (input.value || field.classList.contains("is-invalid")) validate(field);
      });
      ["input", "change"].forEach((evt) =>
        input.addEventListener(evt, () => {
          if (field.classList.contains("is-invalid")) validate(field);
        })
      );
    });

    const setStatus = (text, type) => {
      if (!status) return;
      status.textContent = text;
      status.classList.toggle("is-error", type === "error");
      status.classList.toggle("is-ok", type === "ok");
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const invalid = fields.filter((f) => !validate(f));
      if (invalid.length) {
        setStatus("Revisa los campos marcados en rojo.", "error");
        control(invalid[0]).focus();
        return;
      }

      const lines = [form.dataset.intro || "Hola, quiero más información."];
      form.querySelectorAll("[data-label]").forEach((input) => {
        const value = input.type === "checkbox" ? (input.checked ? "Sí" : "") : input.value.trim();
        if (value) lines.push(`*${input.dataset.label}:* ${value}`);
      });

      const url = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener");
      setStatus("¡Listo! Abrimos WhatsApp con tu mensaje. Solo presiona enviar.", "ok");
      form.reset();
    });
  });
})();
