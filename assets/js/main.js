/* =========================================================
   ETS KABORE — Interactions
   ========================================================= */
(function () {
  "use strict";

  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Icon sprite ---------- */
  const sprite = `
  <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 19 19 5M8 5h11v11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-arrow-down" viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-chevron" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4c0 1.1-.9 2-2 2A16 16 0 0 1 3 6c0-1.1.9-2 2-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-linkedin" viewBox="0 0 24 24"><path d="M4 9h4v11H4z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="5.5" r="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 20v-6.5c0-2.2 1.5-3.5 3.5-3.5S18 11.3 18 13.5V20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="i-facebook" viewBox="0 0 24 24"><path d="M14 8.5V6.8c0-.7.4-1 1-1h2.4V2.5h-3.2C11 2.5 9.5 4.5 9.5 7v1.5H7v3.6h2.5V21h4.2v-8.9h3l.4-3.6z" fill="currentColor"/></symbol>
    <symbol id="i-instagram" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></symbol>
    <symbol id="i-gear" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="i-wrench" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.8 2.8-2.5-2.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-flame" viewBox="0 0 24 24"><path d="M12 22c4 0 7-2.7 7-6.5 0-3-2.2-5.1-3.8-7.4C13.8 6.1 13 3.9 13 2c-1.6 2.4-5 5.3-5 9.5C8 15.6 9 18 12 22z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
    <symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
    <symbol id="i-truck" viewBox="0 0 24 24"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="1.8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="18" r="1.8" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
    <symbol id="i-headset" viewBox="0 0 24 24"><path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13v4a2 2 0 0 0 2 2h1v-7H6a2 2 0 0 0-2 1zM20 13v4a2 2 0 0 1-2 2h-1v-7h1a2 2 0 0 1 2 1zM17 20c0 1.1-.9 2-2 2h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 20 6v6c0 5-3.5 7.8-8 9-4.5-1.2-8-4-8-9V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m8.5 12 2.4 2.4 4.6-4.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></symbol>
    <symbol id="i-factory" viewBox="0 0 24 24"><path d="M3 21V9l6 4V9l6 4V9l6 4v8zM3 21h18M7 17h2M12 17h2M17 17h2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></symbol>
    <symbol id="i-doc" viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m16 16 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  </svg>`;
  body.insertAdjacentHTML("afterbegin", sprite);

  /* ---------- Header ---------- */
  const header = document.getElementById("site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 34);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mega menu ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("mega-menu");
  const closeMenuBtn = document.querySelector(".mega-close");
  const toggleLabel = document.querySelector(".nav-toggle__label");
  let lastFocused = null;

  const menuOpen = () => body.classList.contains("menu-open");

  function openMenu() {
    if (!menu || !toggle || menuOpen()) return;
    lastFocused = document.activeElement;
    body.classList.add("menu-open");
    toggle.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-hidden", "false");
    if (toggleLabel) toggleLabel.textContent = "Fermer";
    window.setTimeout(() => {
      const focusTarget =
        closeMenuBtn && closeMenuBtn.offsetParent !== null
          ? closeMenuBtn
          : menu.querySelector(".mega-nav a");
      if (focusTarget) focusTarget.focus();
    }, 80);
  }

  function closeMenu(restoreFocus = true) {
    if (!menu || !toggle) return;
    body.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-hidden", "true");
    if (toggleLabel) toggleLabel.textContent = "Menu";
    if (restoreFocus) {
      const target = lastFocused && document.contains(lastFocused) ? lastFocused : toggle;
      target.focus();
    }
  }

  if (toggle && menu) {
    toggle.addEventListener("click", () => (menuOpen() ? closeMenu() : openMenu()));
    if (closeMenuBtn) closeMenuBtn.addEventListener("click", () => closeMenu());
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (!menuOpen()) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = Array.from(
        menu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- Hero slider ---------- */
  const hero = document.querySelector("[data-hero]");
  if (hero) {
    const slides = Array.from(hero.querySelectorAll(".hero-slide"));
    const progressButtons = Array.from(hero.querySelectorAll("[data-slide-to]"));
    const prevBtn = hero.querySelector("[data-prev]");
    const nextBtn = hero.querySelector("[data-next]");
    const currentEl = hero.querySelector("[data-current]");
    let index = 0;
    let timer = null;
    let paused = reduceMotion;
    let pendingVideoAdvance = false;
    let touchStartX = 0;
    let touchStartY = 0;

    function loadVideo(slide, play) {
      const video = slide.querySelector("video[data-src]");
      if (!video) return;
      if (play) {
        if (!video.getAttribute("src")) {
          video.setAttribute("src", video.dataset.src);
          video.load();
        }
        const promise = video.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {
            if (!slide.classList.contains("is-active") || paused) return;
            window.clearInterval(timer);
            timer = window.setInterval(() => setSlide(index + 1), 8000);
          });
        }
      } else {
        video.pause();
      }
    }

    function activeVideo() {
      return slides[index].querySelector("video");
    }

    function restart() {
      window.clearInterval(timer);
      if (paused || slides.length < 2 || activeVideo()) return;
      timer = window.setInterval(() => setSlide(index + 1), 8000);
    }

    function resume() {
      if (reduceMotion) return;
      paused = false;
      if (pendingVideoAdvance) {
        pendingVideoAdvance = false;
        setSlide(index + 1);
      } else {
        restart();
      }
    }

    function setSlide(next) {
      index = (next + slides.length) % slides.length;
      pendingVideoAdvance = false;
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
        if ("inert" in slide) slide.inert = !active;
        loadVideo(slide, active);
      });
      progressButtons.forEach((btn, i) => {
        btn.setAttribute("aria-current", i === index ? "true" : "false");
      });
      if (currentEl) currentEl.textContent = String(index + 1).padStart(2, "0");
      restart();
    }

    if (prevBtn) prevBtn.addEventListener("click", () => setSlide(index - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => setSlide(index + 1));
    progressButtons.forEach((btn, i) => btn.addEventListener("click", () => setSlide(i)));

    slides.forEach((slide) => {
      const video = slide.querySelector("video");
      if (!video) return;
      video.addEventListener("ended", () => {
        if (slide !== slides[index]) return;
        if (paused) {
          pendingVideoAdvance = true;
          return;
        }
        setSlide(index + 1);
      });
    });

    hero.addEventListener("mouseenter", () => {
      paused = true;
      window.clearInterval(timer);
    });
    hero.addEventListener("mouseleave", resume);
    hero.addEventListener("focusin", () => {
      paused = true;
      window.clearInterval(timer);
    });
    hero.addEventListener("focusout", (event) => {
      if (!hero.contains(event.relatedTarget)) resume();
    });

    hero.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSlide(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setSlide(index + 1);
      }
    });

    hero.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
        touchStartY = event.changedTouches[0].clientY;
      },
      { passive: true }
    );
    hero.addEventListener(
      "touchend",
      (event) => {
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
          setSlide(index + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        window.clearInterval(timer);
      } else if (!paused) {
        resume();
      }
    });

    setSlide(0);
  }

  /* ---------- Product catalogue ---------- */
  const CATEGORIES = {
    presses: { label: "Presses & cisaillement", short: "Presses" },
    machines: { label: "Machines-outils", short: "Machines-outils" },
    lignes: { label: "Lignes & automatisation", short: "Lignes" },
  };

  const PRODUCTS = [
    {
      id: "presse-hydraulique-400",
      title: "Presse hydraulique 400 T",
      ref: "PR-400",
      category: "presses",
      image: "assets/img/prod-press.jpg",
      alt: "Presse hydraulique industrielle dans un atelier",
      spec: "400 t · Table 1 200 × 800 mm",
      desc: "Conçue pour les travaux de formage intensifs, cette presse hydraulique à cadre soudé assure une force constante et une grande précision de répétition. Une machine robuste, pensée pour les cadences soutenues des ateliers africains.",
      specs: [
        ["Force nominale", "400 tonnes"],
        ["Table", "1 200 × 800 mm"],
        ["Course", "500 mm"],
        ["Puissance", "22 kW"],
        ["Commande", "CNC 3 axes"],
      ],
    },
    {
      id: "presse-plieuse-cnc",
      title: "Presse plieuse CNC",
      ref: "PL-3200",
      category: "presses",
      image: "assets/img/cat-presses.jpg",
      alt: "Opérateur réglant une presse plieuse industrielle",
      spec: "3 200 mm · 160 t · 4 axes",
      desc: "La presse plieuse CNC KABORE combine rigidité et précision pour le pliage de tôles épaisses. Son système de compensation automatique garantit des angles réguliers sur toute la longueur, même sur les grandes séries.",
      specs: [
        ["Longueur de pliage", "3 200 mm"],
        ["Force", "160 tonnes"],
        ["Nombre d'axes", "4 axes"],
        ["Précision", "± 0,05 mm"],
        ["Commande", "Delem CNC"],
      ],
    },
    {
      id: "poinconneuse-industrielle",
      title: "Poinçonneuse industrielle",
      ref: "PQ-60",
      category: "presses",
      image: "assets/img/prod-press-2.jpg",
      alt: "Détail d'une poinçonneuse industrielle",
      spec: "60 t · Épaisseur 20 mm · CNC",
      desc: "Une poinçonneuse compacte et puissante pour le perçage et le poinçonnage de profilés et de tôles. Sa tête orientable et son changeur d'outils rapide réduisent les temps de réglage au minimum.",
      specs: [
        ["Capacité", "60 tonnes"],
        ["Épaisseur max.", "20 mm"],
        ["Cadence", "45 coups/min"],
        ["Commande", "CNC"],
        ["Outillage", "Changeur rapide"],
      ],
    },
    {
      id: "cisaille-guillotine",
      title: "Cisaille guillotine hydraulique",
      ref: "CG-3000",
      category: "presses",
      image: "assets/img/prod-shear.jpg",
      alt: "Lame d'une cisaille guillotine coupant une tôle d'acier",
      spec: "3 000 mm · 12 mm · 2 vérins",
      desc: "Pour la découpe droite de tôles jusqu'à 12 mm, la cisaille guillotine KABORE offre une coupe nette et sans déformation. Ses butées motorisées et son cycle rapide en font l'alliée des ateliers de tôlerie.",
      specs: [
        ["Longueur de coupe", "3 000 mm"],
        ["Épaisseur max.", "12 mm"],
        ["Vérins", "2 hydrauliques"],
        ["Butée", "Motorisée"],
        ["Cadence", "18 coupes/min"],
      ],
    },
    {
      id: "tour-cnc",
      title: "Tour CNC à mandrin",
      ref: "TC-450",
      category: "machines",
      image: "assets/img/prod-cnc-lathe.jpg",
      alt: "Tour CNC en fonctionnement dans un atelier de mécanique",
      spec: "Ø 450 mm · 1 000 mm · 4 000 tr/min",
      desc: "Le tour CNC TC-450 est conçu pour l'usinage de pièces de révolution de grande précision. Sa broche rigide et sa tourelle motorisée permettent de combiner ébauche et finition en une seule prise de pièce.",
      specs: [
        ["Diamètre max.", "450 mm"],
        ["Longueur entre-pointes", "1 000 mm"],
        ["Vitesse de broche", "4 000 tr/min"],
        ["Commande", "Fanuc"],
        ["Tourelle", "12 postes"],
      ],
    },
    {
      id: "centre-usinage",
      title: "Centre d'usinage vertical",
      ref: "CU-850",
      category: "machines",
      image: "assets/img/prod-cnc-mill.jpg",
      alt: "Fraiseuse à commande numérique en action",
      spec: "X 850 · Y 520 · Z 550 mm",
      desc: "Un centre d'usinage vertical polyvalent pour les pièces mécaniques complexes. Sa broche à haute vitesse et son changeur d'outils automatique assurent des cycles courts et une répétabilité exemplaire.",
      specs: [
        ["Course X", "850 mm"],
        ["Course Y", "520 mm"],
        ["Course Z", "550 mm"],
        ["Broche", "12 000 tr/min"],
        ["Changeur d'outils", "24 postes"],
      ],
    },
    {
      id: "tour-parallele",
      title: "Tour parallèle renforcé",
      ref: "TP-300",
      category: "machines",
      image: "assets/img/prod-lathe.jpg",
      alt: "Tour parallèle traditionnel dans un atelier",
      spec: "Ø 300 mm · 1 500 mm · 7,5 kW",
      desc: "Le tour parallèle TP-300 est la référence des ateliers de maintenance. Simple, robuste et facile à entretenir, il convient aussi bien aux petites séries qu'aux travaux de réparation sur site.",
      specs: [
        ["Diamètre max.", "300 mm"],
        ["Entre-pointes", "1 500 mm"],
        ["Puissance", "7,5 kW"],
        ["Broche", "1 600 tr/min"],
        ["Banc", "Trempé"],
      ],
    },
    {
      id: "table-plasma",
      title: "Table de découpe plasma",
      ref: "DP-1500",
      category: "machines",
      image: "assets/img/prod-plasma.jpg",
      alt: "Découpe plasma industrielle sur une table CNC",
      spec: "1 500 × 3 000 mm · 25 mm",
      desc: "Table de découpe plasma CNC pour les tôles épaisses et les pièces de grandes dimensions. Le guidage linéaire et la torche haute définition offrent des coupes précises, prêtes à l'assemblage.",
      specs: [
        ["Format", "1 500 × 3 000 mm"],
        ["Épaisseur max.", "25 mm"],
        ["Torche", "Plasma HD"],
        ["Guidage", "Linéaire"],
        ["Commande", "CNC"],
      ],
    },
    {
      id: "perceuse-radiale",
      title: "Perceuse radiale",
      ref: "PD-40",
      category: "machines",
      image: "assets/img/prod-drill.jpg",
      alt: "Foret d'une perceuse radiale perçant une pièce métallique",
      spec: "Ø 40 mm · Bras 1 200 mm · 3 kW",
      desc: "La perceuse radiale PD-40 permet de percer des pièces lourdes sans les déplacer. Son bras articulé et sa tête inclinable couvrent une large zone de travail, pour les ateliers de chaudronnerie et de mécanique.",
      specs: [
        ["Capacité de perçage", "40 mm"],
        ["Longueur du bras", "1 200 mm"],
        ["Puissance", "3 kW"],
        ["Vitesse", "6 gammes"],
        ["Table", "Rainurée"],
      ],
    },
    {
      id: "convoyeur-modulaire",
      title: "Convoyeur modulaire",
      ref: "CV-600",
      category: "lignes",
      image: "assets/img/prod-conveyor.jpg",
      alt: "Convoyeur industriel automatisé en fonctionnement",
      spec: "Largeur 600 mm · 150 kg/m",
      desc: "Un convoyeur modulaire conçu pour s'adapter à votre implantation. Structure inox, entraînement silencieux et vitesses variables : il s'intègre facilement à une ligne existante ou à un nouvel atelier.",
      specs: [
        ["Largeur utile", "600 mm"],
        ["Vitesse", "0,2 à 1,2 m/s"],
        ["Charge", "150 kg/m"],
        ["Structure", "Inox 304"],
        ["Variation", "Variateur de fréquence"],
      ],
    },
    {
      id: "ligne-assemblage",
      title: "Ligne d'assemblage",
      ref: "LA-12",
      category: "lignes",
      image: "assets/img/prod-line.jpg",
      alt: "Ligne d'assemblage industrielle avec convoyeur",
      spec: "12 postes · 45 pièces/h",
      desc: "Ligne d'assemblage complète, étudiée autour de votre process. Postes ergonomiques, convoyeur central et supervision industrielle : nous concevons l'ensemble, de l'étude à la mise en service.",
      specs: [
        ["Nombre de postes", "12"],
        ["Cadence", "45 pièces/h"],
        ["Automate", "Siemens S7"],
        ["Supervision", "Écran tactile"],
        ["Sécurité", "Niveau SIL 2"],
      ],
    },
    {
      id: "cellule-robotisee",
      title: "Cellule robotisée",
      ref: "CR-6",
      category: "lignes",
      image: "assets/img/prod-warehouse.jpg",
      alt: "Cellule robotisée et machines automatisées dans un atelier",
      spec: "Robot 6 axes · Charge 12 kg",
      desc: "Cellule robotisée clé en main pour l'alimentation de machines, le chargement/déchargement ou l'assemblage. Enclos de sécurité, programmation et formation des opérateurs inclus.",
      specs: [
        ["Robot", "6 axes"],
        ["Charge utile", "12 kg"],
        ["Répétabilité", "± 0,05 mm"],
        ["Enclos", "Sécurisé"],
        ["Formation", "Incluse"],
      ],
    },
    {
      id: "decoupe-laser",
      title: "Découpe laser fibre",
      ref: "DL-3000",
      category: "lignes",
      image: "assets/img/prod-laser.jpg",
      alt: "Machine de découpe laser industrielle",
      spec: "3 kW · 1 500 × 3 000 mm",
      desc: "La découpe laser fibre DL-3000 offre une vitesse et une qualité de coupe inégalées sur acier, inox et aluminium. Une solution idéale pour les tôleries qui veulent élargir leur offre et réduire les reprises.",
      specs: [
        ["Puissance", "3 kW"],
        ["Format", "1 500 × 3 000 mm"],
        ["Épaisseur max.", "12 mm"],
        ["Matériaux", "Acier, inox, alu"],
        ["Commande", "CNC fibre"],
      ],
    },
  ];

  const productHost = document.querySelector("[data-products]");
  if (productHost) {
    const mode = productHost.dataset.products || "all";
    const list =
      mode === "home"
        ? Object.keys(CATEGORIES).flatMap((category) =>
            PRODUCTS.filter((product) => product.category === category).slice(0, 4)
          )
        : PRODUCTS;

    productHost.innerHTML = list
      .map(
        (product) => `
        <article class="product-card" data-category="${product.category}">
          <div class="product-media">
            <img src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async">
          </div>
          <div class="product-body">
            <span class="product-num">${product.ref} — ${CATEGORIES[product.category].short}</span>
            <h3 class="product-title">${product.title}</h3>
            <p class="product-spec">${product.spec}</p>
            <div class="product-foot">
              <span class="product-ref">Sur devis</span>
              <button class="product-link" type="button" data-product="${product.id}">
                Fiche technique
                <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg>
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");

    document.querySelectorAll("[data-count]").forEach((el) => {
      const key = el.dataset.count;
      const count =
        key === "all" ? list.length : list.filter((product) => product.category === key).length;
      el.textContent = String(count);
    });

    const visibleCountEl = document.querySelector("[data-visible-count]");
    const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
    const hashFilter = window.location.hash.replace("#", "");
    const initialFilter = filterButtons.some((btn) => btn.dataset.filter === hashFilter)
      ? hashFilter
      : (filterButtons.find((btn) => btn.getAttribute("aria-pressed") === "true") || {}).dataset
          ?.filter || "all";

    function applyFilter(filter) {
      let visible = 0;
      productHost.querySelectorAll(".product-card").forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });
      filterButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.filter === filter ? "true" : "false");
      });
      if (visibleCountEl) {
        visibleCountEl.textContent = `${visible} machine${visible > 1 ? "s" : ""} affichée${
          visible > 1 ? "s" : ""
        }`;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
    });

    applyFilter(initialFilter);
  }

  /* ---------- Dialogs ---------- */
  const productDialog = document.getElementById("product-dialog");
  const videoDialog = document.getElementById("video-dialog");

  function openDialog(dialog) {
    if (!dialog) return;
    body.classList.add("modal-open");
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      body.classList.remove("modal-open");
    }
  }

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => closeDialog(btn.closest("dialog")));
  });

  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener("close", () => {
      body.classList.remove("modal-open");
      if (dialog === videoDialog) {
        const video = dialog.querySelector("video");
        if (video) {
          video.pause();
          video.removeAttribute("src");
          video.load();
        }
      }
    });
  });

  function openProduct(id) {
    const product = PRODUCTS.find((item) => item.id === id);
    if (!product || !productDialog) return;
    const title = productDialog.querySelector("[data-modal-title]");
    const kicker = productDialog.querySelector("[data-modal-kicker]");
    const desc = productDialog.querySelector("[data-modal-desc]");
    const specs = productDialog.querySelector("[data-modal-specs]");
    const image = productDialog.querySelector("[data-modal-image]");
    const cta = productDialog.querySelector("[data-modal-cta]");
    if (title) title.textContent = product.title;
    if (kicker) kicker.textContent = `${product.ref} — ${CATEGORIES[product.category].label}`;
    if (desc) desc.textContent = product.desc;
    if (specs) {
      specs.innerHTML = product.specs
        .map(
          ([label, value]) =>
            `<div class="spec"><span>${label}</span><strong>${value}</strong></div>`
        )
        .join("");
    }
    if (image) {
      image.src = product.image;
      image.alt = product.alt;
    }
    if (cta) {
      cta.href = `contact.html?sujet=${encodeURIComponent(product.title)}`;
    }
    openDialog(productDialog);
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-product]");
    if (trigger) {
      event.preventDefault();
      openProduct(trigger.dataset.product);
    }
  });

  document.querySelectorAll("[data-video]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!videoDialog) return;
      const video = videoDialog.querySelector("video");
      const title = videoDialog.querySelector("[data-video-title]");
      const meta = videoDialog.querySelector("[data-video-meta]");
      if (video) {
        video.poster = trigger.dataset.poster || "";
        video.src = trigger.dataset.video;
        video.load();
        const promise = video.play();
        if (promise && typeof promise.catch === "function") promise.catch(() => {});
      }
      if (title) title.textContent = trigger.dataset.title || "Vidéo";
      if (meta) meta.textContent = trigger.dataset.meta || "";
      openDialog(videoDialog);
    });
  });

  /* ---------- Contact form ---------- */
  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const subjectParam = params.get("sujet");
    const subjectField = contactForm.querySelector('[name="sujet"]');
    const messageField = contactForm.querySelector('[name="message"]');
    const status = contactForm.querySelector(".form-status");

    if (subjectParam) {
      if (subjectField) subjectField.value = "Fiche technique";
      if (messageField && !messageField.value) {
        messageField.value = `Bonjour, je souhaite recevoir la fiche technique de : ${subjectParam}.`;
      }
    }

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const data = new FormData(contactForm);
      const subject = `Demande site web — ${data.get("sujet") || "Contact"}`;
      const bodyText = [
        `Nom : ${data.get("nom") || ""}`,
        `Société : ${data.get("societe") || ""}`,
        `E-mail : ${data.get("email") || ""}`,
        `Téléphone : ${data.get("telephone") || ""}`,
        "",
        `${data.get("message") || ""}`,
      ].join("\n");
      const mailto = `mailto:contact@etskabore.ci?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailto;
      if (status) {
        status.textContent =
          "Merci. Votre logiciel de messagerie va s’ouvrir avec votre demande pré-remplie. Vous pouvez aussi nous écrire directement à contact@etskabore.ci.";
        status.classList.add("is-visible");
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (revealEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
    }
  }

  /* ---------- Year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
