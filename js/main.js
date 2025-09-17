(function () {
  "use strict";
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem("theme", t);
    // update toggle icons
    document
      .querySelectorAll(".theme-toggle i")
      .forEach(
        (i) =>
          (i.className = t === "light" ? "fa-solid fa-sun" : "fa-solid fa-moon")
      );
    // ensure navbar toggler and logo are visible across themes
    document
      .querySelectorAll(".navbar-toggler-icon i, .logo-icon")
      .forEach((el) => {
        if (el)
          el.style.color =
            getComputedStyle(document.documentElement).getPropertyValue(
              "--text"
            ) || (t === "light" ? "#111" : "#e6eefb");
      });
  }
  document.addEventListener("DOMContentLoaded", function () {
    const saved = localStorage.getItem("theme") || "dark";
    applyTheme(saved);
    document.querySelectorAll(".theme-toggle").forEach((btn) =>
      btn.addEventListener("click", function () {
        const next =
          (localStorage.getItem("theme") || "dark") === "dark"
            ? "light"
            : "dark";
        applyTheme(next);
      })
    );
  });
  function showToast(message, type) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const id = "t_" + Date.now();
    const div = document.createElement("div");
    div.className = "toast align-items-start m-2";
    div.id = id;
    div.role = "alert";
    div.innerHTML = `<div class="d-flex align-items-start"><div class="me-2"><i class="fa-solid ${
      type === "success"
        ? "fa-circle-check"
        : type === "danger"
        ? "fa-circle-xmark"
        : type === "warning"
        ? "fa-triangle-exclamation"
        : "fa-circle-info"
    } fa-lg"></i></div><div class="toast-body"><strong>${
      type === "success"
        ? "Success"
        : type === "danger"
        ? "Error"
        : type === "warning"
        ? "Notice"
        : "Info"
    }</strong><div>${message}</div></div><button type="button" class="btn-close ms-3" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    container.appendChild(div);
    const t = new bootstrap.Toast(div, { delay: 3200 });
    div.addEventListener("hidden.bs.toast", () => div.remove());
    t.show();
  }
  window.Voyagio = { showToast };
  function normalizeDigits(s) {
    if (!s) return s;
    const map = {
      "٠": "0",
      "١": "1",
      "٢": "2",
      "٣": "3",
      "٤": "4",
      "٥": "5",
      "٦": "6",
      "٧": "7",
      "٨": "8",
      "٩": "9",
    };
    return s.replace(/[٠-٩]/g, (d) => map[d]);
  }
  function setFieldValidity(field, msg) {
    if (!field) return;
    if (msg) {
      field.classList.remove("is-valid");
      field.classList.add("is-invalid");
      field.setCustomValidity(msg);
    } else {
      field.classList.remove("is-invalid");
      field.classList.add("is-valid");
      field.setCustomValidity("");
    }
  }
  function attachValidation(root = document) {
    const forms = root.querySelectorAll(".needs-validation");
    forms.forEach((form) => {
      form.addEventListener("submit", function (e) {
        const phone = form.querySelector('input[name="phone"]');
        if (phone) phone.value = normalizeDigits(phone.value || "");
        if (!form.checkValidity()) {
          e.preventDefault();
          e.stopPropagation();
          Array.from(form.elements).forEach((el) => {
            if (el.classList && el.classList.contains("form-control")) {
              if (el.checkValidity()) setFieldValidity(el, "");
              else setFieldValidity(el, el.validationMessage || "Invalid");
            }
          });
          showToast("Please fix the highlighted fields", "danger");
        } else {
          e.preventDefault();
          Array.from(form.elements).forEach((el) => {
            if (el.classList && el.classList.contains("form-control"))
              setFieldValidity(el, "");
          });
          showToast("Submitted successfully ✨", "success");
          form.reset();
          form.classList.remove("was-validated");
          setTimeout(() => {
            const modal = form.closest(".modal");
            if (modal) {
              const bs = bootstrap.Modal.getInstance(modal);
              if (bs) bs.hide();
            }
            if (
              location.pathname.indexOf("index.html") === -1 &&
              location.pathname.indexOf("/") !== -1
            ) {
              location.href = "index.html";
            }
          }, 900);
        }
        form.classList.add("was-validated");
      });
    });
  }
  document.addEventListener("DOMContentLoaded", () => {
    attachValidation();
    document
      .querySelectorAll(
        'input[name="name"], input[name="phone"], input[name="email"], textarea[name="message"]'
      )
      .forEach((el) => {
        el.addEventListener("input", function () {
          const v = (this.value || "").trim();
          let msg = "";
          if (this.name === "name") {
            if (v.length < 3) msg = "Please enter at least 3 characters.";
          } else if (this.name === "phone") {
            const vv = normalizeDigits(v);
            if (!/^[+]?\d{7,15}$/.test(vv))
              msg = "Enter a valid phone (7-15 digits).";
          } else if (this.name === "email") {
            if (!/^\S+@\S+\.\S+$/.test(v)) msg = "Enter a valid email address.";
          } else if (this.name === "message") {
            if (v.length < 10) msg = "Please write at least 10 characters.";
          }
          setFieldValidity(this, msg);
          if (this.reportValidity) this.reportValidity();
        });
      });
    document.querySelectorAll("[data-modal]").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        const sel = this.getAttribute("data-modal");
        try {
          const modalEl = document.querySelector(sel);
          if (modalEl) {
            const bs = new bootstrap.Modal(modalEl);
            bs.show();
          }
        } catch (err) {
          console.warn(err);
          showToast("Could not open modal", "warning");
        }
      });
    });
    try {
      if (window.Swiper) {
        new Swiper(".mySwiper", {
          loop: true,
          slidesPerView: 1.05,
          spaceBetween: 14,
          centeredSlides: true,
          pagination: { el: ".swiper-pagination", clickable: true },
          navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          },
          breakpoints: {
            768: { slidesPerView: 2.1 },
            1200: { slidesPerView: 3 },
          },
        });
        new Swiper(".mySwiperCollections", {
          loop: true,
          slidesPerView: 1.2,
          spaceBetween: 12,
          pagination: { el: ".swiper-pagination", clickable: true },
          breakpoints: {
            768: { slidesPerView: 2.2 },
            1200: { slidesPerView: 3 },
          },
        });
      }
    } catch (e) {
      console.warn("swiper init failed", e);
    }
    try {
      if (window.AOS)
        AOS.init({ duration: 700, once: true, easing: "ease-out-cubic" });
    } catch (e) {}
    const nodes = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("revealed");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach((n) => io.observe(n));
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
    const path = location.pathname.split("/").pop();
    document.querySelectorAll(".navbar .nav-link").forEach((a) => {
      const href = a.getAttribute("href");
      if (
        href === path ||
        (href === "index.html" && (path === "" || path === "index.html"))
      ) {
        a.classList.add("active");
      } else a.classList.remove("active");
    }); // handle data-coming
    document.addEventListener("click", function (e) {
      const el = e.target.closest("[data-coming]");
      if (!el) return;
      e.preventDefault();
      try {
        if (window.Voyagio && Voyagio.showToast)
          Voyagio.showToast(
            "This feature will be available soon 🚀",
            "warning"
          );
        else showToast("This feature will be available soon 🚀", "warning");
      } catch (err) {
        console.warn(err);
      }
    });
  });
})();


/* START: navbar-dynamic-padding (adjust body padding to navbar height) */
(function () {
  function adjustBodyPaddingForNavbar() {
    const nav = document.querySelector('.navbar.fixed-top') || document.querySelector('.navbar');
    if (!nav) return;
    // get computed height (ceil to avoid sub-pixel issues)
    const navHeight = Math.ceil(nav.getBoundingClientRect().height || 0);
    document.body.style.paddingTop = navHeight + 'px';
  }

  // debounce helper
  function debounce(fn, wait) {
    let t;
    return function () {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, arguments), wait);
    };
  }

  document.addEventListener('DOMContentLoaded', function () {
    // initial adjustment
    adjustBodyPaddingForNavbar();

    // adjust on resize (debounced)
    window.addEventListener('resize', debounce(adjustBodyPaddingForNavbar, 80));

    // If Bootstrap collapse is used for the navbar, recalc when it shows/hides
    document.querySelectorAll('.navbar-collapse').forEach((cc) => {
      cc.addEventListener('shown.bs.collapse', adjustBodyPaddingForNavbar);
      cc.addEventListener('hidden.bs.collapse', adjustBodyPaddingForNavbar);
    });

    // Also observe mutations that could change the navbar height (e.g., fonts/images loaded)
    const nav = document.querySelector('.navbar');
    if (nav && window.ResizeObserver) {
      const ro = new ResizeObserver(debounce(adjustBodyPaddingForNavbar, 80));
      ro.observe(nav);
    }
  });
})();
/* END: navbar-dynamic-padding */



/* ===== FIXED PROJECT: Modal/data-modal handler =====
   Changes:
   - Ensure we create bootstrap.Modal with the actual modal element (modalEl)
   - Support both vanilla JS and jQuery (if jQuery is present) without errors.
   - Keep original design and data-modal attributes; do not change HTML structure.
*/
(function(){
  function openModalBySelector(sel) {
    try {
      const modalEl = document.querySelector(sel);
      if (!modalEl) return;
      // create or get existing bootstrap modal instance
      let instance = bootstrap.Modal.getInstance(modalEl);
      if (!instance) instance = new bootstrap.Modal(modalEl);
      instance.show();
    } catch (e) {
      console.warn('Modal open failed:', e);
    }
  }

  document.addEventListener('DOMContentLoaded', function(){
    // handle data-modal clicks (non-invasive: does not remove existing handlers)
    document.querySelectorAll('[data-modal]').forEach(btn=>{
      btn.addEventListener('click', function(e){
        e.preventDefault();
        const sel = this.getAttribute('data-modal');
        if (!sel) return;
        openModalBySelector(sel);
      });
    });

    // If jQuery is present, ensure no conflicts and provide a fallback to the same behavior.
    if (window.jQuery) {
      (function($){
        $('[data-modal]').off('click.fixedProject').on('click.fixedProject', function(e){
          e.preventDefault();
          const sel = $(this).attr('data-modal');
          if (sel) openModalBySelector(sel);
        });
      })(window.jQuery);
    }
  });
})();


document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link, .navbar .btn");
  const navbarCollapse = document.getElementById("mainNav");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show")) {
        new bootstrap.Collapse(navbarCollapse).toggle();
      }
    });
  });

  // يغلق القائمة لو ضغطت بأي مكان خارجها
  document.addEventListener("click", (e) => {
    if (navbarCollapse.classList.contains("show") &&
        !e.target.closest(".navbar")) {
      new bootstrap.Collapse(navbarCollapse).toggle();
    }
  });
});
