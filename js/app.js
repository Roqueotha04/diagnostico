(() => {
  "use strict";

  const CFG = window.DIAG_CONFIG || {};
  const $app = document.getElementById("app");

  /* ------------------------------------------------------------------ *
   * Íconos (trazos 24x24)
   * ------------------------------------------------------------------ */
  const I = {
    store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9v11h18V9"/><path d="M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/><path d="M10 20v-5h4v5"/>',
    truck: '<path d="M2 6h12v10H2z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    food: '<path d="M7 3v18"/><path d="M4 3v5a3 3 0 006 0V3"/><path d="M18 21V3c-2.5 1.5-3.5 4-3.5 7.5 0 2 1.5 3 3.5 3"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="1"/><path d="M8 7V4h8v3M3 12.5h18"/>',
    pulse: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
    hammer: '<path d="M14.5 3.5l6 6-2.5 2.5-6-6z"/><path d="M12.5 7.5L3.5 16.5a1.4 1.4 0 000 2l2 2a1.4 1.4 0 002 0l9-9"/>',
    factory: '<path d="M3 21V11l5 3v-3l5 3V8h4l1-5h2l1 5v13z"/><path d="M7 17h2M12 17h2"/>',
    cap: '<path d="M2 9.5L12 5l10 4.5L12 14z"/><path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5"/><path d="M22 9.5V15"/>',
    dots: '<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.3c2.1.7 3.5 2.8 3.5 5.7"/>',
    team: '<circle cx="12" cy="7" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M6.5 20c0-3.3 2.5-6 5.5-6s5.5 2.7 5.5 6M1.5 19c0-2.3 1.5-4 3.5-4M22.5 19c0-2.3-1.5-4-3.5-4"/>',
    building: '<path d="M4 21V4h11v17M15 9h5v12"/><path d="M8 8h3M8 12h3M8 16h3M2 21h20"/>',
    city: '<path d="M2 21h20M4 21V9l5-3v15M9 21V3h7v18M16 21V10h4v11"/><path d="M12 7v1M12 11v1M12 15v1"/>',
    whatsapp: '<path d="M20.5 11.6a8.5 8.5 0 01-12.4 7.6L3.5 20.5l1.3-4.4a8.5 8.5 0 1115.7-4.5z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2.3-1.7-2.8-2.8l.8-1-1-2z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8"/>',
    phone: '<path d="M5 3.5h3.5l2 5-2.5 1.5a11 11 0 005 5l1.5-2.5 5 2V18a2 2 0 01-2 2A16 16 0 013 5.5a2 2 0 012-2z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3.5 6l8.5 7 8.5-7"/>',
    cart: '<path d="M2 3h3l2.5 12h11L21 7H6"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
    chat: '<path d="M4 4h16v12H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="1"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v5M18 9.5v5"/>',
    box: '<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    megaphone: '<path d="M3 10v4h3l8 5V5L6 10z"/><path d="M17.5 9a4 4 0 010 6M6 14l1.5 6h3L9.5 15"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="1"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    paper: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M3 14h18M9 4v16M15 4v16"/>',
    monitor: '<rect x="2" y="4" width="20" height="13" rx="1"/><path d="M8 21h8M12 17v4"/>',
    shuffle: '<path d="M3 6h4l10 12h4M3 18h4l3-3.5M14 9.5L17 6h4M18 3l3 3-3 3M18 15l3 3-3 3"/>',
    head: '<path d="M8 21v-4a7 7 0 1110-6l1.5 3H18v3h-3v4"/><path d="M11 8.5a2 2 0 013 1.5c0 1-1.5 1.5-1.5 2.5"/>',
    x: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.4 1.4 0 001.2 2h12.6a1.4 1.4 0 001.2-2L14 9V3"/><path d="M7 15h10"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    pen: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="1"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    inbox: '<path d="M3 13l3-9h12l3 9v7H3z"/><path d="M3 13h5l1.5 3h5L16 13h5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    down: '<path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5M12 17h.01"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    redo: '<path d="M4 12a8 8 0 0114-5.3L20 9"/><path d="M20 4v5h-5M20 12a8 8 0 01-14 5.3"/>',
  };
  const icon = (name, cls = "") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || ""}</svg>`;

  const LOGO = `<svg viewBox="0 0 40 34" aria-hidden="true"><path d="M0 3l8 0 12 17 12-17 8 0-20 28z" fill="#f47321"/><path d="M11 3h7l2 3 2-3h7l-9 12z" fill="#ff9a52"/></svg>`;
  const logoHTML = `<span class="logo">${LOGO}<span>Estudio <b>Ve</b></span></span>`;

  /* ------------------------------------------------------------------ *
   * Preguntas
   * ------------------------------------------------------------------ */
  const STEPS = [
    {
      id: "rubro", type: "single", layout: "grid", section: "Tu negocio",
      title: "¿De qué es tu <span class='accent'>negocio</span>?",
      options: [
        { v: "tienda", l: "Tienda / comercio", i: "store" },
        { v: "distribuidora", l: "Distribuidora", i: "truck" },
        { v: "gastronomia", l: "Gastronomía", i: "food" },
        { v: "servicios", l: "Servicios", i: "briefcase" },
        { v: "salud", l: "Salud / estética", i: "pulse" },
        { v: "oficios", l: "Obra / oficios", i: "hammer" },
        { v: "industria", l: "Industria", i: "factory" },
        { v: "educacion", l: "Educación", i: "cap" },
        { v: "otro", l: "Otro", i: "dots", full: true },
      ],
    },
    {
      id: "tamano", type: "single", section: "Tu equipo",
      title: "¿Cuántas personas <span class='accent'>trabajan</span>?",
      hint: "Contándote a vos.",
      options: [
        { v: "1", l: "Solo yo", i: "user" },
        { v: "2-5", l: "De 2 a 5", i: "users" },
        { v: "6-15", l: "De 6 a 15", i: "team" },
        { v: "16-50", l: "De 16 a 50", i: "building" },
        { v: "50+", l: "Más de 50", i: "city" },
      ],
    },
    {
      id: "canales", type: "multi", section: "Canales",
      title: "¿Por dónde te llegan <span class='accent'>consultas y pedidos</span>?",
      hint: "Marcá <b>todos</b> los que usen.",
      twoCol: true,
      options: [
        { v: "whatsapp", l: "WhatsApp", i: "whatsapp" },
        { v: "instagram", l: "Instagram", i: "instagram" },
        { v: "local", l: "En el local", i: "store" },
        { v: "telefono", l: "Teléfono", i: "phone" },
        { v: "web", l: "Web / tienda online", i: "globe" },
        { v: "mail", l: "Mail", i: "mail" },
        { v: "marketplace", l: "Mercado Libre", i: "cart" },
      ],
    },
    {
      id: "tareas", type: "multi", max: 3, section: "Tu día a día",
      title: "¿Qué tareas <span class='accent'>repetitivas</span> te comen más tiempo?",
      hint: "Elegí <b>hasta 3</b>.",
      twoCol: true,
      options: [
        { v: "consultas", l: "Responder consultas", i: "chat" },
        { v: "pedidos", l: "Tomar pedidos", i: "clipboard" },
        { v: "presupuestos", l: "Armar presupuestos", i: "file" },
        { v: "cobros", l: "Facturar y cobrar", i: "cash" },
        { v: "stock", l: "Controlar stock", i: "box" },
        { v: "turnos", l: "Agenda y turnos", i: "calendar" },
        { v: "redes", l: "Publicar en redes", i: "megaphone" },
        { v: "reportes", l: "Sacar números", i: "chart" },
        { v: "carga", l: "Cargar datos a mano", i: "keyboard" },
      ],
    },
    {
      id: "gestion", type: "single", section: "Gestión",
      title: "¿Cómo llevás hoy el <span class='accent'>stock, pedidos</span> y la gestión?",
      options: [
        { v: "papel", l: "Papel o cuaderno", i: "paper" },
        { v: "excel", l: "Excel o Google Sheets", i: "table" },
        { v: "sistema", l: "Un sistema o software", i: "monitor" },
        { v: "mezcla", l: "Un poco de todo", i: "shuffle" },
        { v: "memoria", l: "De memoria / no lo llevamos", i: "head" },
      ],
    },
    {
      id: "ia_uso", type: "single", section: "IA hoy",
      title: "¿Usás <span class='accent'>ChatGPT</span> u otra IA?",
      options: [
        { v: "nunca", l: "Nunca la usé", i: "x" },
        { v: "probe", l: "La probé alguna vez", i: "flask" },
        { v: "aveces", l: "Sí, para algunas cosas", i: "sparkle" },
        { v: "diario", l: "Todos los días", i: "zap" },
      ],
    },
    {
      id: "ia_para", type: "multi", section: "IA hoy",
      when: (a) => a.ia_uso && a.ia_uso !== "nunca",
      title: "¿Para qué la <span class='accent'>usás</span>?",
      hint: "Marcá todo lo que aplique.",
      twoCol: true,
      options: [
        { v: "textos", l: "Escribir textos o posts", i: "pen" },
        { v: "clientes", l: "Responder clientes", i: "chat" },
        { v: "ideas", l: "Ideas y consultas", i: "bulb" },
        { v: "numeros", l: "Analizar números", i: "chart" },
        { v: "imagenes", l: "Imágenes o diseño", i: "image" },
        { v: "otro", l: "Otra cosa", i: "dots" },
      ],
    },
    {
      id: "problema", type: "single", section: "El problema",
      title: "¿Cuál es tu <span class='accent'>mayor dolor</span> hoy?",
      hint: "El que más te quita el sueño.",
      options: [
        { v: "consultas", l: "Se pierden consultas y ventas", s: "No llegamos a contestar a tiempo", i: "inbox" },
        { v: "tiempo", l: "No me alcanza el tiempo", s: "Todo pasa por mí", i: "clock" },
        { v: "desorden", l: "Desorden en stock o pedidos", s: "Faltantes, errores, cosas que se pierden", i: "box" },
        { v: "dependencia", l: "Todo depende de una persona", s: "Si falta, se frena el negocio", i: "lock" },
        { v: "ventas", l: "Necesito vender más", s: "Pocos clientes nuevos", i: "down" },
        { v: "numeros", l: "No sé bien mis números", s: "Ganancia, costos, qué se vende", i: "help" },
      ],
    },
    {
      id: "interes", type: "scale", section: "Interés",
      title: "¿Qué tanto te interesa <span class='accent'>sumar IA</span>?",
      hint: "1 = nada · 5 = lo quiero ya.",
      captions: {
        1: "<b>Tranqui.</b> Igual te mostramos qué se puede hacer, sin compromiso.",
        2: "<b>Con curiosidad.</b> Te mostramos ejemplos concretos de negocios como el tuyo.",
        3: "<b>Abierto a probar.</b> Arrancar por algo chico suele ser la mejor puerta.",
        4: "<b>Bastante.</b> Seguro hay 2 o 3 cosas que se pueden automatizar ya.",
        5: "<b>¡Vamos!</b> Te armamos un plan concreto para empezar esta semana.",
      },
    },
    {
      id: "contacto", type: "contact", section: "Contacto",
      title: "¿A quién le <span class='accent'>mandamos</span> el diagnóstico?",
      hint: "Te escribimos por WhatsApp con las ideas para tu negocio.",
    },
  ];

  const STAGES = ["Arrancamos", "Vamos bien", "Mitad de camino", "Último tramo", "Casi listo"];

  /* ------------------------------------------------------------------ *
   * Estado
   * ------------------------------------------------------------------ */
  const state = {
    view: "intro",      // intro | step | result
    idx: 0,             // índice en activeSteps()
    answers: {},
    contact: { nombre: "", apellido: "", telefono: "" },
    lock: false,
    result: null,
  };

  const activeSteps = () => STEPS.filter((s) => !s.when || s.when(state.answers));
  const optLabel = (stepId, v) => {
    const s = STEPS.find((x) => x.id === stepId);
    const o = s && s.options && s.options.find((x) => x.v === v);
    return o ? o.l : v;
  };
  const labels = (stepId) => {
    const val = state.answers[stepId];
    if (val == null) return "";
    return Array.isArray(val) ? val.map((v) => optLabel(stepId, v)).join(", ") : optLabel(stepId, val);
  };

  /* ------------------------------------------------------------------ *
   * Navegación (con historial: el "atrás" del celular funciona)
   * ------------------------------------------------------------------ */
  function navigate(view, idx = 0, push = true, dir = "fwd") {
    state.view = view;
    state.idx = idx;
    if (push) history.pushState({ view, idx }, "");
    render(dir);
  }

  window.addEventListener("popstate", (e) => {
    const s = e.state;
    if (!s || s.view === "intro") return navigate("intro", 0, false, "back");
    if (s.view === "result" && !state.result) return navigate("intro", 0, false, "back");
    const steps = activeSteps();
    navigate(s.view, Math.min(s.idx, steps.length - 1), false, "back");
  });

  function next() {
    const steps = activeSteps();
    if (state.idx < steps.length - 1) navigate("step", state.idx + 1);
  }
  function back() {
    if (history.state && history.state.view !== "intro") history.back();
    else navigate("intro", 0, true, "back");
  }

  /* ------------------------------------------------------------------ *
   * Render
   * ------------------------------------------------------------------ */
  function render(dir = "fwd") {
    state.lock = false;
    if (state.view === "intro") $app.innerHTML = introHTML();
    else if (state.view === "result") $app.innerHTML = resultHTML();
    else $app.innerHTML = stepHTML(dir);
    window.scrollTo(0, 0);
    bind();
    if (state.view === "result") animateMeter();
  }

  function introHTML() {
    const stars = Array.from({ length: 60 }, () => {
      const x = Math.random() * 100, y = Math.random() * 62, d = Math.random() * 4, s = Math.random() < 0.15 ? 2.5 : 1.5;
      return `<i style="left:${x}%;top:${y}%;animation-delay:${d}s;width:${s}px;height:${s}px"></i>`;
    }).join("");
    return `
      <section class="intro">
        <div class="stars">${stars}</div>
        <svg class="mountains" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 120 L40 95 L85 130 L150 70 L205 115 L250 85 L310 125 L360 90 L400 110 V200 H0Z" fill="#111a33"/>
          <path d="M0 160 L55 130 L110 155 L170 120 L235 160 L290 135 L345 165 L400 140 V200 H0Z" fill="#0a1024"/>
          <path d="M0 200 V185 L70 170 L140 188 L220 172 L300 190 L400 175 V200Z" fill="#050a18"/>
        </svg>
        <header class="intro-top">
          ${logoHTML}
          <small>DIAGNÓSTICO IA</small>
        </header>
        <div class="intro-body stagger">
          <p class="eyebrow" style="animation-delay:.05s">Estudio Ve · Mar del Plata</p>
          <h1 class="display" style="animation-delay:.12s">¿Qué puede hacer <span class="accent">la IA</span> por tu negocio?</h1>
          <p class="lead" style="animation-delay:.2s">Menos de 10 preguntas, casi todas con un toque. Al final te mostramos dónde la inteligencia artificial te da <strong>más ventas, más tiempo libre y menos estrés.</strong></p>
          <span class="chip" style="animation-delay:.28s">${icon("sparkle")} 2 min · Sin escribir · Gratis</span>
        </div>
        <div class="intro-cta">
          <button class="btn btn-primary" data-action="start">Empezar ${icon("arrow", "arrow")}</button>
        </div>
      </section>`;
  }

  function topbarHTML(steps) {
    const total = steps.length;
    const n = state.idx + 1;
    const frac = state.idx / total;
    const stage = STAGES[Math.min(STAGES.length - 1, Math.floor(frac * STAGES.length))];
    const secsLeft = (total - state.idx) * 13;
    const eta = secsLeft > 75 ? `~${Math.round(secsLeft / 60)} min` : secsLeft > 40 ? "~1 min" : "~30 seg";
    const pct = Math.max(4, (state.idx / total) * 100);
    return `
      <div class="topbar"><div class="topbar-inner">
        <div class="topbar-row">${logoHTML}<span class="count"><b>${n}</b>/${total}</span></div>
        <div class="topbar-row"><span class="stage">${stage.toUpperCase()}</span><span class="eta">${eta.toUpperCase()}</span></div>
        <div class="progress"><i style="width:${pct}%"></i></div>
      </div></div>`;
  }

  function stepHTML(dir) {
    const steps = activeSteps();
    const step = steps[state.idx];
    let body = "";
    if (step.type === "single" || step.type === "multi") body = optionsHTML(step);
    else if (step.type === "scale") body = scaleHTML(step);
    else if (step.type === "contact") body = contactHTML();

    const isLast = step.type === "contact";
    const cta = isLast
      ? `${icon("whatsapp")} Ver mi diagnóstico`
      : `Seguir ${icon("arrow", "arrow")}`;

    return `
      <section class="screen">
        ${topbarHTML(steps)}
        <main class="q ${dir === "back" ? "anim-back" : "anim-in"}">
          <p class="eyebrow">${step.section}</p>
          <h2 class="display">${step.title}</h2>
          ${step.hint ? `<p class="hint">${step.hint}</p>` : ""}
          ${body}
        </main>
        <nav class="navbar"><div class="navbar-inner">
          <button class="btn-back" data-action="back" aria-label="Volver">${icon("back")}</button>
          <button class="btn btn-primary" data-action="next" ${canContinue(step) ? "" : "disabled"}>${cta}</button>
        </div></nav>
      </section>`;
  }

  function optionsHTML(step) {
    const val = state.answers[step.id];
    const multi = step.type === "multi";
    const sel = (v) => (multi ? (val || []).includes(v) : val === v);
    const cls = ["options", "stagger", step.layout === "grid" ? "grid" : "", step.twoCol ? "two-col" : ""].join(" ");
    const items = step.options.map((o, i) => `
      <button class="opt ${multi ? "multi" : ""} ${o.full ? "full" : ""}" data-v="${o.v}"
        role="${multi ? "checkbox" : "radio"}" aria-checked="${sel(o.v)}" style="animation-delay:${0.04 * i + 0.05}s">
        <span class="ico">${icon(o.i)}</span>
        <span class="txt">${o.l}${o.s ? `<small>${o.s}</small>` : ""}</span>
        <span class="check">${icon("check")}</span>
      </button>`).join("");
    const counter = step.max ? `<p class="counter" data-counter><b>${(val || []).length}</b> de ${step.max}</p>` : "";
    return `<div class="${cls}" role="${multi ? "group" : "radiogroup"}">${items}</div>${counter}`;
  }

  function scaleHTML(step) {
    const v = state.answers[step.id];
    const btns = [1, 2, 3, 4, 5].map((n) =>
      `<button data-v="${n}" role="radio" aria-checked="${v === n}" class="${v && n < v ? "lit" : ""}" aria-label="${n} de 5">${n}</button>`
    ).join("");
    return `
      <div class="scale" role="radiogroup">${btns}</div>
      <div class="scale-legend"><span>Nada</span><span>Lo quiero ya</span></div>
      <div class="scale-caption" data-caption>${v ? step.captions[v] : "Tocá un número."}</div>`;
  }

  function contactHTML() {
    const c = state.contact;
    return `
      <form class="form" novalidate data-form>
        <div class="row-2">
          <div class="field">
            <label for="f-nombre">Nombre</label>
            <div class="input-wrap"><input id="f-nombre" name="nombre" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" placeholder="Juan" value="${esc(c.nombre)}" /></div>
            <div class="err-msg" data-err="nombre"></div>
          </div>
          <div class="field">
            <label for="f-apellido">Apellido</label>
            <div class="input-wrap"><input id="f-apellido" name="apellido" autocomplete="family-name" autocapitalize="words" enterkeyhint="next" placeholder="Pérez" value="${esc(c.apellido)}" /></div>
            <div class="err-msg" data-err="apellido"></div>
          </div>
        </div>
        <div class="field">
          <label for="f-telefono">WhatsApp</label>
          <div class="input-wrap"><span class="prefix">+54</span><input id="f-telefono" name="telefono" type="tel" inputmode="tel" autocomplete="tel-national" enterkeyhint="send" placeholder="223 512 3456" value="${esc(c.telefono)}" /></div>
          <div class="err-msg" data-err="telefono"></div>
        </div>
        <p class="privacy">${icon("shield")} Usamos tus datos solo para enviarte el diagnóstico. Nada de spam.</p>
      </form>`;
  }

  /* ------------------------------------------------------------------ *
   * Interacción
   * ------------------------------------------------------------------ */
  function canContinue(step) {
    const v = state.answers[step.id];
    if (step.type === "multi") return Array.isArray(v) && v.length > 0;
    if (step.type === "contact") return true;
    return v != null;
  }

  function bind() {
    $app.querySelectorAll("[data-action]").forEach((el) =>
      el.addEventListener("click", (e) => {
        const a = el.dataset.action;
        if (a === "start") navigate("step", 0);
        else if (a === "back") back();
        else if (a === "next") onNext(e);
        else if (a === "wa") openWhatsApp();
        else if (a === "restart") restart();
      })
    );

    if (state.view !== "step") return;
    const step = activeSteps()[state.idx];

    if (step.type === "single" || step.type === "multi") {
      $app.querySelectorAll(".opt").forEach((el) => el.addEventListener("click", () => pick(step, el.dataset.v)));
    } else if (step.type === "scale") {
      $app.querySelectorAll(".scale button").forEach((el) => el.addEventListener("click", () => pickScale(step, +el.dataset.v)));
    } else if (step.type === "contact") {
      const form = $app.querySelector("[data-form]");
      form.addEventListener("submit", (e) => { e.preventDefault(); onNext(e); });
      form.querySelectorAll("input").forEach((inp, i, all) => {
        inp.addEventListener("input", () => {
          state.contact[inp.name] = inp.value;
          clearErr(inp.name);
        });
        inp.addEventListener("keydown", (e) => {
          if (e.key !== "Enter") return;
          e.preventDefault();
          if (all[i + 1]) all[i + 1].focus();
          else onNext(e);
        });
      });
    }
  }

  function pick(step, v) {
    if (state.lock) return;
    if (step.type === "single") {
      state.answers[step.id] = v;
      // Si cambia la respuesta de IA a "nunca", se descarta la condicional.
      if (step.id === "ia_uso" && v === "nunca") delete state.answers.ia_para;
      $app.querySelectorAll(".opt").forEach((el) => el.setAttribute("aria-checked", el.dataset.v === v));
      updateNextBtn(step);
      state.lock = true;
      setTimeout(next, 280);
      return;
    }
    const arr = new Set(state.answers[step.id] || []);
    if (arr.has(v)) arr.delete(v);
    else {
      if (step.max && arr.size >= step.max) return shake($app.querySelector("[data-counter]"));
      arr.add(v);
    }
    state.answers[step.id] = [...arr];
    $app.querySelectorAll(".opt").forEach((el) => {
      const on = arr.has(el.dataset.v);
      el.setAttribute("aria-checked", on);
      el.classList.toggle("disabled", !!step.max && arr.size >= step.max && !on);
    });
    const c = $app.querySelector("[data-counter] b");
    if (c) c.textContent = arr.size;
    updateNextBtn(step);
  }

  function pickScale(step, n) {
    state.answers[step.id] = n;
    $app.querySelectorAll(".scale button").forEach((el) => {
      const v = +el.dataset.v;
      el.setAttribute("aria-checked", v === n);
      el.classList.toggle("lit", v < n);
    });
    $app.querySelector("[data-caption]").innerHTML = step.captions[n];
    updateNextBtn(step);
  }

  function updateNextBtn(step) {
    const b = $app.querySelector('[data-action="next"]');
    if (b) b.disabled = !canContinue(step);
  }

  function shake(el) {
    if (!el || !el.animate) return;
    el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 260 });
  }

  function onNext() {
    const step = activeSteps()[state.idx];
    if (!canContinue(step)) return;
    if (step.type === "contact") return submit();
    next();
  }

  // Teclado: 1-9 eligen opción, Enter sigue.
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || (e.key === "Enter" && e.target.tagName === "BUTTON")) return;
    if (state.view === "intro" && e.key === "Enter") return navigate("step", 0);
    if (state.view !== "step") return;
    const step = activeSteps()[state.idx];
    if (e.key === "Enter") { e.preventDefault(); return onNext(); }
    const n = parseInt(e.key, 10);
    if (!n) return;
    if (step.type === "scale" && n <= 5) pickScale(step, n);
    else if (step.options && step.options[n - 1]) pick(step, step.options[n - 1].v);
  });

  /* ------------------------------------------------------------------ *
   * Contacto + validación
   * ------------------------------------------------------------------ */
  function normalizePhone(raw) {
    let d = String(raw).replace(/\D/g, "");
    if (d.startsWith("54")) d = d.slice(2);
    if (d.startsWith("9") && d.length === 11) d = d.slice(1);
    if (d.startsWith("0")) d = d.slice(1);
    // Saca el "15" después del código de área (ej: 223 15 5123456).
    if (d.length === 12) {
      for (const len of [2, 3, 4]) {
        if (d.substr(len, 2) === "15") { d = d.slice(0, len) + d.slice(len + 2); break; }
      }
    }
    return d.length === 10 ? "549" + d : null;
  }

  function setErr(name, msg) {
    const el = $app.querySelector(`[data-err="${name}"]`);
    const inp = $app.querySelector(`[name="${name}"]`);
    if (el) el.textContent = msg;
    if (inp) inp.closest(".input-wrap").classList.add("err");
  }
  function clearErr(name) {
    const el = $app.querySelector(`[data-err="${name}"]`);
    const inp = $app.querySelector(`[name="${name}"]`);
    if (el) el.textContent = "";
    if (inp) inp.closest(".input-wrap").classList.remove("err");
  }

  function validate() {
    const c = state.contact;
    let first = null;
    if (c.nombre.trim().length < 2) { setErr("nombre", "Contanos tu nombre"); first = first || "nombre"; }
    if (c.apellido.trim().length < 2) { setErr("apellido", "Y tu apellido"); first = first || "apellido"; }
    if (!normalizePhone(c.telefono)) { setErr("telefono", "Código de área + número, ej: 223 512 3456"); first = first || "telefono"; }
    if (first) {
      const inp = $app.querySelector(`[name="${first}"]`);
      inp.focus();
      shake(inp.closest(".input-wrap"));
    }
    return !first;
  }

  function submit() {
    if (!validate()) return;
    const c = state.contact;
    c.nombre = cap(c.nombre.trim());
    c.apellido = cap(c.apellido.trim());
    c.telefonoE164 = normalizePhone(c.telefono);

    state.result = buildResult();
    persist(buildPayload());
    // Se abre en el mismo click (si no, los navegadores móviles lo bloquean).
    openWhatsApp();
    navigate("result", 0);
  }

  /* ------------------------------------------------------------------ *
   * Diagnóstico: qué ofrecerle
   * ------------------------------------------------------------------ */
  const RECS = {
    asistente: { t: "Asistente con IA para WhatsApp e Instagram", d: "Responde consultas al instante, 24/7, toma pedidos y te pasa solo lo que necesita una persona." },
    stockeo: { t: "Stock y pedidos ordenados con Stockeo", d: "Todo en un solo lugar: qué entra, qué sale, qué falta. Chau cuaderno y planillas sueltas." },
    presupuestos: { t: "Presupuestos y cobros automáticos", d: "La IA arma el presupuesto con tus precios en segundos y te recuerda a quién cobrar." },
    turnos: { t: "Agenda y turnos por WhatsApp", d: "Tus clientes reservan solos, reciben recordatorios y bajan las ausencias." },
    redes: { t: "Contenido para redes con IA", d: "Un mes de publicaciones planificado en una tarde, con la voz de tu marca." },
    numeros: { t: "Tablero con tus números + resumen con IA", d: "Ventas, costos y ganancia en una pantalla, con un resumen semanal en lenguaje simple." },
    carga: { t: "Automatizar la carga de datos", d: "Facturas, pedidos y planillas que se cargan solos. Menos tipeo, menos errores." },
    procesos: { t: "Procesos que no dependan de una persona", d: "Documentamos cómo se hace cada cosa y la IA ayuda al equipo a resolver sin preguntar." },
    ventas: { t: "Seguimiento automático de clientes", d: "Mensajes en el momento justo a quien consultó y no compró, o a quien hace rato no vuelve." },
    capacitacion: { t: "Capacitación en IA para tu equipo", d: "Un taller práctico para usar ChatGPT y otras herramientas en tareas reales del negocio." },
  };

  function buildResult() {
    const a = state.answers;
    const has = (k, v) => (a[k] || []).includes(v);
    const score = {};
    const add = (k, n) => (score[k] = (score[k] || 0) + n);

    const social = has("canales", "whatsapp") || has("canales", "instagram");
    if (social) add("asistente", 2);
    if (has("tareas", "consultas")) add("asistente", 3);
    if (has("tareas", "pedidos")) { add("asistente", 2); add("stockeo", 2); }
    if (a.problema === "consultas") add("asistente", 4);

    if (["papel", "excel", "mezcla", "memoria"].includes(a.gestion)) add("stockeo", 2);
    if (has("tareas", "stock")) add("stockeo", 3);
    if (a.problema === "desorden") add("stockeo", 4);
    if (["tienda", "distribuidora", "gastronomia", "industria"].includes(a.rubro)) add("stockeo", 1);

    if (has("tareas", "presupuestos")) add("presupuestos", 3);
    if (has("tareas", "cobros")) add("presupuestos", 3);
    if (["oficios", "servicios", "distribuidora"].includes(a.rubro)) add("presupuestos", 1);

    if (has("tareas", "turnos")) add("turnos", 4);
    if (["salud", "educacion"].includes(a.rubro)) add("turnos", 2);

    if (has("tareas", "redes")) add("redes", 3);
    if (a.problema === "ventas") { add("redes", 2); add("ventas", 4); }

    if (has("tareas", "reportes")) add("numeros", 3);
    if (a.problema === "numeros") add("numeros", 4);

    if (has("tareas", "carga")) add("carga", 4);
    if (a.problema === "dependencia") add("procesos", 4);
    if (a.problema === "tiempo") { add("asistente", 1); add("carga", 1); }

    if (["nunca", "probe"].includes(a.ia_uso)) add("capacitacion", 2);
    if (["6-15", "16-50", "50+"].includes(a.tamano)) add("capacitacion", 1);

    let keys = Object.keys(score).sort((x, y) => score[y] - score[x]).slice(0, 3);
    for (const fb of ["asistente", "numeros", "capacitacion"]) {
      if (keys.length >= 3) break;
      if (!keys.includes(fb)) keys.push(fb);
    }

    // Potencial de mejora (heurístico, para mostrar)
    let pot = 32;
    pot += Math.min(3, (a.tareas || []).length) * 8;
    pot += { papel: 16, memoria: 18, mezcla: 12, excel: 9, sistema: 3 }[a.gestion] || 0;
    pot += Math.min(4, (a.canales || []).length) * 3;
    pot += { nunca: 6, probe: 4, aveces: 2, diario: 0 }[a.ia_uso] || 0;
    pot = Math.max(45, Math.min(94, pot));

    const horas = Math.max(3, Math.round(((a.tareas || []).length * 2.5 + (a.canales || []).length) * (["1", "2-5"].includes(a.tamano) ? 1 : 1.8)));
    return { keys, pot, horas };
  }

  function resultHTML() {
    const r = state.result;
    const c = state.contact;
    const recs = r.keys.map((k, i) => `
      <article class="rec" style="animation-delay:${0.35 + i * 0.1}s">
        <span class="num">0${i + 1}</span>
        <div><h3>${RECS[k].t}</h3><p>${RECS[k].d}</p></div>
      </article>`).join("");
    const ig = CFG.INSTAGRAM || "estudiove.ar";
    const web = CFG.WEB || "estudiove.com";
    return `
      <section class="result">
        <div class="result-inner">
          <header class="result-head">${logoHTML}<small style="font-size:12px;font-weight:800;letter-spacing:.16em;color:var(--muted-dark)">DIAGNÓSTICO</small></header>
          <div class="stagger">
            <h1 class="display">¡Listo, <span class="accent">${esc(c.nombre)}</span>!</h1>
            <p class="sub" style="animation-delay:.08s">Con lo que nos contaste, estimamos que podrías liberar unas <strong>${r.horas} horas por semana</strong> automatizando lo repetitivo.</p>
            <div class="meter" style="animation-delay:.16s">
              <div class="meter-top"><span>Potencial de mejora con IA</span><b data-pot>0%</b></div>
              <div class="meter-bar"><i data-bar></i></div>
              <p>Cuanto más manual es hoy, más rápido se nota el cambio.</p>
            </div>
            <p class="eyebrow recs-title" style="animation-delay:.26s">Por dónde empezaríamos</p>
            <div class="recs stagger">${recs}</div>
            <div class="result-cta" style="animation-delay:.6s">
              <button class="btn btn-wa" data-action="wa">${icon("whatsapp")} Enviar por WhatsApp</button>
              <p class="sent-note">Si no se abrió WhatsApp, tocá el botón y mandá el mensaje.</p>
              <div class="socials">
                <a href="https://instagram.com/${ig}" target="_blank" rel="noopener">${icon("instagram")} @${ig}</a>
                <a href="https://${web}" target="_blank" rel="noopener">${icon("globe")} ${web}</a>
              </div>
            </div>
          </div>
          <button class="restart" data-action="restart">Hacer de nuevo</button>
        </div>
      </section>`;
  }

  function animateMeter() {
    const target = state.result.pot;
    const bar = $app.querySelector("[data-bar]");
    const num = $app.querySelector("[data-pot]");
    requestAnimationFrame(() => requestAnimationFrame(() => (bar.style.width = target + "%")));
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      num.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + "%";
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------ *
   * WhatsApp
   * ------------------------------------------------------------------ */
  function waMessage() {
    const c = state.contact;
    const a = state.answers;
    const r = state.result;
    const ig = CFG.INSTAGRAM || "estudiove.ar";
    const web = CFG.WEB || "estudiove.com";
    const lines = [
      `¡Hola Estudio Ve! 👋 Soy *${c.nombre} ${c.apellido}* y acabo de hacer el diagnóstico de IA.`,
      "",
      `🏪 Rubro: ${labels("rubro")}`,
      `👥 Equipo: ${labels("tamano")}`,
      `📥 Canales: ${labels("canales")}`,
      `⏱️ Tareas que más tiempo me llevan: ${labels("tareas")}`,
      `📋 Gestión: ${labels("gestion")}`,
      `🤖 IA: ${labels("ia_uso")}${a.ia_para && a.ia_para.length ? ` (${labels("ia_para")})` : ""}`,
      `🔥 Mayor problema: ${labels("problema")}`,
      `📈 Interés en IA: ${a.interes}/5`,
      "",
      `Me interesa saber más sobre:`,
      ...r.keys.map((k, i) => `${i + 1}. ${RECS[k].t}`),
      "",
      `📲 instagram.com/${ig}`,
      `🌐 ${web}`,
    ];
    return lines.join("\n");
  }

  function openWhatsApp() {
    const num = String(CFG.WHATSAPP_NUMBER || "").replace(/\D/g, "");
    const url = `https://wa.me/${num}?text=${encodeURIComponent(waMessage())}`;
    const w = window.open(url, "_blank");
    if (w) { try { w.opener = null; } catch (_) {} }
    else if (/Android|iPhone|iPad/i.test(navigator.userAgent)) location.href = url;
  }

  /* ------------------------------------------------------------------ *
   * Persistencia (Google Sheets: se activa con SHEETS_ENDPOINT)
   * ------------------------------------------------------------------ */
  function buildPayload() {
    const a = state.answers;
    const c = state.contact;
    return {
      fecha: new Date().toISOString(),
      nombre: c.nombre,
      apellido: c.apellido,
      telefono: c.telefonoE164,
      rubro: labels("rubro"),
      tamano: labels("tamano"),
      canales: labels("canales"),
      tareas: labels("tareas"),
      gestion: labels("gestion"),
      ia_uso: labels("ia_uso"),
      ia_para: labels("ia_para"),
      problema: labels("problema"),
      interes: a.interes,
      recomendaciones: state.result.keys.map((k) => RECS[k].t).join(" | "),
      potencial: state.result.pot,
      origen: location.href,
    };
  }

  function persist(payload) {
    try { localStorage.setItem("diag_ve_last", JSON.stringify(payload)); } catch (_) {}
    if (!CFG.SHEETS_ENDPOINT) return;
    const body = JSON.stringify(payload);
    // text/plain evita el preflight CORS de Apps Script.
    fetch(CFG.SHEETS_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body, keepalive: true })
      .catch(() => {});
  }

  /* ------------------------------------------------------------------ */
  function restart() {
    state.answers = {};
    state.contact = { nombre: "", apellido: "", telefono: "" };
    state.result = null;
    navigate("intro", 0);
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }
  function cap(s) {
    return s.toLowerCase().replace(/(^|\s|-)\S/g, (m) => m.toUpperCase());
  }

  history.replaceState({ view: "intro", idx: 0 }, "");
  render();
})();
