// ==========================================================
// EL DJOUAL DISTRIBUTION — CGU / CGV Page
// Handles FR / EN / AR UI chrome, sticky navbar, and PDF print.
// ==========================================================
(() => {
  const TRANSLATIONS = {
    fr: {
      meta: {
        title: "Conditions Générales d’Utilisation et de Vente — EL DJOUAL DISTRIBUTION",
        description: "Conditions Générales d’Utilisation et de Vente (CGU/CGV) B2B d’EL DJOUAL DISTRIBUTION — Distribution de téléphones mobiles et produits Samsung en Algérie."
      },
      nav: {
        aria: "Navigation principale",
        langAria: "Choisir la langue",
        home: "Accueil",
        catalogue: "Catalogue",
        accessories: "Accessoires",
        partners: "Partenaires",
        becomePartner: "Devenir partenaire",
        contact: "Contact",
        email: "E-mail",
        whatsapp: "WhatsApp",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu"
      },
      hero: {
        back: "Retour au site",
        eyebrow: "RELATIONS COMMERCIALES ENTRE PROFESSIONNELS (B2B)",
        title: "Conditions Générales d’Utilisation et de Vente.",
        subtitle: "Distribution de téléphones mobiles et de produits Samsung en Algérie — EL DJOUAL DISTRIBUTION.",
        updatedLabel: "Dernière mise à jour :",
        updatedDate: "26 novembre 2026",
        refNote: "",
        printBtn: "Imprimer / Enregistrer en PDF"
      },
      toc: {
        title: "SOMMAIRE"
      }
    },
    en: {
      meta: {
        title: "Terms of Use & B2B Terms of Sale (CGU/CGV) — EL DJOUAL DISTRIBUTION",
        description: "B2B Terms of Use and Sale for EL DJOUAL DISTRIBUTION — Samsung mobile phone distributor in Algeria."
      },
      nav: {
        aria: "Main navigation",
        langAria: "Choose language",
        home: "Home",
        catalogue: "Catalogue",
        accessories: "Accessories",
        partners: "Partners",
        becomePartner: "Become a partner",
        contact: "Contact",
        email: "Email",
        whatsapp: "WhatsApp",
        openMenu: "Open menu",
        closeMenu: "Close menu"
      },
      hero: {
        back: "Back to site",
        eyebrow: "BUSINESS-TO-BUSINESS COMMERCIAL TERMS (B2B)",
        title: "Terms of Use & Terms of Sale (CGU / CGV).",
        subtitle: "Distribution of Samsung mobile phones and products in Algeria — EL DJOUAL DISTRIBUTION.",
        updatedLabel: "Last updated:",
        updatedDate: "November 26, 2026",
        refNote: "Official B2B Terms of Use and Sale published in French under Algerian law.",
        printBtn: "Print / Save as PDF"
      },
      toc: {
        title: "CONTENTS"
      }
    },
    ar: {
      meta: {
        title: "الشروط العامة للاستخدام والبيع (CGU/CGV) — EL DJOUAL DISTRIBUTION",
        description: "الشروط العامة للاستخدام والبيع للمحترفين (B2B) لشركة EL DJOUAL DISTRIBUTION — موزع سامسونج في الجزائر."
      },
      nav: {
        aria: "القائمة الرئيسية",
        langAria: "اختر اللغة",
        home: "الرئيسية",
        catalogue: "الكتالوج",
        accessories: "الإكسسوارات",
        partners: "شركاؤنا",
        becomePartner: "كن شريكاً لنا",
        contact: "اتصل بنا",
        email: "البريد",
        whatsapp: "واتساب",
        openMenu: "فتح القائمة",
        closeMenu: "إغلاق القائمة"
      },
      hero: {
        back: "العودة إلى الموقع",
        eyebrow: "العلاقات التجارية بين المحترفين (B2B)",
        title: "الشروط العامة للاستخدام والبيع (CGU / CGV).",
        subtitle: "توزيع الهواتف المحمولة ومنتجات سامسونج في الجزائر — EL DJOUAL DISTRIBUTION.",
        updatedLabel: "آخر تحديث:",
        updatedDate: "26 نوفمبر 2026",
        refNote: "النص القانوني الرسمي المرجعي للشروط العامة للاستخدام والبيع باللغة الفرنسية وفق التشريع الجزائري.",
        printBtn: "طباعة / حفظ بصيغة PDF"
      },
      toc: {
        title: "الفهرس"
      }
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const getByPath = (obj, path) => path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);

  let currentLang = "fr";
  const getDict = () => TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  function applyLanguage(lang, persist = true) {
    currentLang = TRANSLATIONS[lang] ? lang : "fr";
    const dict = getDict();

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.title = dict.meta.title;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);

    $$("[data-i18n]").forEach(el => {
      const value = getByPath(dict, el.dataset.i18n);
      if (typeof value === "string") el.textContent = value;
    });
    $$("[data-i18n-aria]").forEach(el => {
      const value = getByPath(dict, el.dataset.i18nAria);
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });

    $$(".lang-btn").forEach(btn => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const toggle = $("#mobileMenuToggle");
    if (toggle) {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-label", isOpen ? dict.nav.closeMenu : dict.nav.openMenu);
    }

    if (persist) {
      try {
        localStorage.setItem("eldjoualLang", currentLang);
      } catch (error) {
        // Ignore storage errors.
      }
    }
  }

  function initHeaderAndMenu() {
    const header = $("#siteHeader");
    const syncHeader = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });

    const menu = $("#mobileMenu");
    const toggle = $("#mobileMenuToggle");
    if (!menu || !toggle) return;

    const setOpen = open => {
      const dict = getDict();
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      menu.toggleAttribute("inert", !open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? dict.nav.closeMenu : dict.nav.openMenu);
    };

    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", event => {
      if (event.target.closest("a, button")) setOpen(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) setOpen(false);
    });
  }

  const printBtn = $("#printCgv");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  $$(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang && btn.dataset.lang !== currentLang) {
        applyLanguage(btn.dataset.lang, true);
      }
    });
  });

  let savedLang = "fr";
  try {
    const stored = localStorage.getItem("eldjoualLang");
    if (stored && TRANSLATIONS[stored]) savedLang = stored;
  } catch (error) {
    // Default to French.
  }

  initHeaderAndMenu();
  applyLanguage(savedLang, false);
})();
