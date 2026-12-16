(() => {
  document.documentElement.classList.add("js");

  const intro = document.querySelector("#intro");
  if (intro && document.documentElement.classList.contains("intro-on")) {
    const finishIntro = () => {
      if (!intro.isConnected) return;
      intro.remove();
      document.documentElement.classList.remove("intro-on");
      document.documentElement.classList.add("intro-skip");
      try { sessionStorage.setItem("tbg-intro", "1"); } catch (e) {}
    };
    intro.addEventListener("animationend", (event) => {
      if (event.animationName === "introLift") finishIntro();
    });
    setTimeout(finishIntro, 3400);
  } else if (intro) {
    intro.remove();
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || link.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = link.getAttribute("href") || "";
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    let next;
    try { next = new URL(link.href, location.href); } catch (e) { return; }
    if (next.origin !== location.origin) return;
    if (next.pathname === location.pathname && next.search === location.search) return;
    event.preventDefault();
    document.body.classList.add("leaving");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const truck = document.createElement("div");
      truck.className = "leave-truck";
      truck.innerHTML = "<i></i>";
      document.documentElement.appendChild(truck);
    }
    setTimeout(() => { location.href = link.href; }, 420);
  });

  const resetLeaving = () => {
    document.body.classList.remove("leaving");
    document.querySelectorAll(".leave-truck").forEach((el) => el.remove());
  };
  window.addEventListener("pageshow", resetLeaving);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) resetLeaving(); });

  const modeScenes = document.querySelectorAll(".mode-scene");
  if (modeScenes.length) {
    if ("IntersectionObserver" in window) {
      const sceneIo = new IntersectionObserver((entries) => {
        entries.forEach((entry) => entry.target.classList.toggle("live", entry.isIntersecting));
      }, { threshold: 0.05 });
      modeScenes.forEach((el) => sceneIo.observe(el));
    } else {
      modeScenes.forEach((el) => el.classList.add("live"));
    }
  }

  const road = document.querySelector("#road-scene");
  if (road) {
    const tiles = road.querySelectorAll(".cargo-tile");
    let current = 0;
    let hold = false;
    const show = (i) => { current = i; road.dataset.active = String(i); };
    const timer = setInterval(() => {
      if (!hold && road.classList.contains("live")) show((current + 1) % tiles.length);
    }, 2600);
    tiles.forEach((tile, i) => {
      ["mouseenter", "focus"].forEach((name) => tile.addEventListener(name, () => { hold = true; show(i); }));
      ["mouseleave", "blur"].forEach((name) => tile.addEventListener(name, () => { hold = false; }));
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((entry) => road.classList.toggle("live", entry.isIntersecting));
      }, { threshold: 0.05 }).observe(road);
    } else {
      road.classList.add("live");
    }
    window.addEventListener("pagehide", () => clearInterval(timer));
  }
  const header = document.querySelector(".site-header");
  const burger = document.querySelector("#burger");
  const nav = document.querySelector("#nav");

  const setHeaderH = () => {
    if (header) document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
  };
  setHeaderH();
  window.addEventListener("resize", setHeaderH);

  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? burger.dataset.close : burger.dataset.open);
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        document.body.classList.remove("nav-open");
        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", burger.dataset.open || "");
      });
    });
  }

  document.querySelectorAll(".drop-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (window.matchMedia("(min-width: 981px)").matches) return;
      e.preventDefault();
      const drop = btn.closest(".drop");
      const open = drop.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  document.querySelectorAll(".acc button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panel = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      panel.hidden = expanded;
    });
  });

  const cookie = document.querySelector("#cookie");
  const cookieOk = document.querySelector("#cookie-ok");
  if (cookie && !localStorage.getItem("tbg-cookie")) {
    cookie.hidden = false;
    document.body.classList.add("has-cookie");
  }
  cookieOk && cookieOk.addEventListener("click", () => {
    localStorage.setItem("tbg-cookie", "1");
    cookie.hidden = true;
    document.body.classList.remove("has-cookie");
  });

  const revealables = document.querySelectorAll(".reveal");
  if (revealables.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add("in"));
  }

  async function sendForm(form) {
    if (form.querySelector("[name='_honey']")?.value) {
      return { ok: true };
    }
    const data = new FormData();
    new FormData(form).forEach((value, key) => {
      if (key === "_honey") return;
      if (value instanceof File && !value.name) return;
      data.append(key, value);
    });
    data.set("_subject", form.dataset.subject || "TBG Lojistik — Web sitesi formu");
    data.set("_template", "table");
    data.set("_captcha", "false");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    let res;
    try {
      res = await fetch("https://formsubmit.co/ajax/operation@tbglojistik.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: ctrl.signal
      });
    } catch (err) {
      throw new Error(err && err.name === "AbortError" ? "" : "");
    } finally {
      clearTimeout(timer);
    }
    const payload = await res.json().catch(() => ({}));
    if (res.ok && payload && (payload.success === false || payload.success === "false")) {
      throw new Error(payload.message || "Gönderilemedi");
    }
    if (!res.ok) {
      const message = payload.message || "Gönderilemedi";
      throw new Error(message);
    }
    return payload;
  }

  function showSuccess(form) {
    form.hidden = true;
    const box = form.parentElement.querySelector(".success");
    if (box) box.hidden = false;
  }

  function showSendError(form, error) {
    const slot = form.querySelector(".send-error");
    if (!slot) return;
    slot.hidden = false;
    const fallback = "Form şu an iletilemedi. {message}";
    slot.textContent = (document.body.dataset.formError || fallback).replace("{message} ", error.message ? error.message + " " : "").replace("{message}", error.message);
    slot.append(" ");
    const lines = [];
    new FormData(form).forEach((value, key) => {
      if (key.startsWith("_") || (value instanceof File) || !String(value).trim()) return;
      const field = form.querySelector(`[name="${key}"]`);
      const label = field && field.closest("label") ? field.closest("label").childNodes[0].textContent.trim() : key;
      lines.push(`${label || key}: ${value}`);
    });
    const subject = form.dataset.subject || "TBG Lojistik — Web sitesi formu";
    const a = document.createElement("a");
    a.className = "btn btn-navy send-mail";
    a.href = `mailto:operation@tbglojistik.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    a.textContent = document.body.dataset.formMail || "E-posta uygulamanızla gönderin";
    slot.querySelector(".send-mail")?.remove();
    slot.append(document.createElement("br"), a);
  }

  document.querySelectorAll("form[data-ajax]").forEach((form) => {
    if (form.id === "quote-form") return;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const btn = form.querySelector("[type='submit']");
      btn.disabled = true;
      try {
        await sendForm(form);
        showSuccess(form);
      } catch (error) {
        showSendError(form, error);
        btn.disabled = false;
      }
    });
  });

  const quote = document.querySelector("#quote-form");
  if (quote) {
    const panels = [...quote.querySelectorAll("[data-step]")];
    const progress = [...quote.querySelectorAll(".progress li")];
    let step = 1;

    const params = new URLSearchParams(location.search);
    const mod = params.get("mod");
    if (mod) {
      let radio = quote.querySelector(`input[name="mod"][value="${CSS.escape(mod)}"]`);
      if (!radio) radio = [...quote.querySelectorAll("input[name='mod']")].find((el) => el.value.startsWith(mod));
      if (radio) radio.checked = true;
    }
    ["yukleme", "teslim"].forEach((key) => {
      if (params.get(key) && quote.elements[key]) quote.elements[key].value = params.get(key);
    });

    const containerWrap = quote.querySelector("#konteyner-wrap");
    const scopeToggle = quote.querySelector("#scope-toggle");
    const routeIntl = quote.querySelector("#route-intl");
    let scope = "international";
    const selectedMode = () => quote.querySelector("input[name='mod']:checked");
    const applyScope = () => {
      const mode = selectedMode();
      const kind = mode?.dataset.scope || "international";
      if (kind === "both") {
        scopeToggle.hidden = false;
        if (!scopeToggle.dataset.picked) scope = "domestic";
      } else {
        scopeToggle.hidden = true;
        scope = kind;
      }
      const intl = scope === "international";
      routeIntl.hidden = !intl;
      const gate = (root, off) => root?.querySelectorAll("input, select, textarea").forEach((el) => { el.disabled = off; });
      gate(routeIntl, !intl);
      quote.querySelectorAll("[data-intl]").forEach((el) => { el.hidden = !intl; gate(el, !intl); });
      scopeToggle?.querySelectorAll("button").forEach((btn) => btn.classList.toggle("on", btn.dataset.scopePick === scope));
      const showBox = /FCL/.test(mode?.value || "");
      if (containerWrap) {
        containerWrap.hidden = !showBox;
        gate(containerWrap, !showBox);
      }
    };
    quote.querySelectorAll("input[name='mod']").forEach((radio) => radio.addEventListener("change", applyScope));
    scopeToggle?.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-scope-pick]");
      if (!btn) return;
      scope = btn.dataset.scopePick;
      scopeToggle.dataset.picked = "1";
      applyScope();
    });
    applyScope();

    const num = (value) => {
      const n = Number(String(value || "").replace(",", "."));
      return Number.isFinite(n) ? n : 0;
    };
    const measure = () => {
      let pieces = 0;
      let kg = 0;
      let m3 = 0;
      const lines = [];
      quote.querySelectorAll("[data-group]").forEach((group, index) => {
        const kap = num(group.querySelector("[data-pieces]")?.value);
        const unit = num(group.querySelector("[data-weight]")?.value);
        const l = num(group.querySelector("[data-l]")?.value);
        const w = num(group.querySelector("[data-w]")?.value);
        const h = num(group.querySelector("[data-h]")?.value);
        const vol = l && w && h ? (l * w * h) / 1000000 : 0;
        const out = group.querySelector("[data-vol]");
        if (out) out.value = vol ? vol.toFixed(3) + " m³" : "";
        pieces += kap;
        kg += kap * unit;
        m3 += kap * vol;
        if (kap || unit || l) lines.push(`Grup ${index + 1}: ${kap} kap, ${unit} kg, ${l}x${w}x${h} cm`);
      });
      const totals = quote.querySelector("#cargo-totals");
      if (totals) {
        const pieceLabel = totals.dataset.pieces || "Toplam kap";
        const kgLabel = totals.dataset.kg || "Toplam brüt";
        const m3Label = totals.dataset.m3 || "Toplam hacim";
        totals.innerHTML = `<div><span>${pieceLabel}</span><strong>${pieces || "—"}</strong></div><div><span>${kgLabel}</span><strong>${kg ? kg.toLocaleString("tr-TR") + " kg" : "—"}</strong></div><div><span>${m3Label}</span><strong>${m3 ? m3.toFixed(3) + " m³" : "—"}</strong></div>`;
      }
      const hidden = quote.querySelector("#yuk-olculeri");
      if (hidden) hidden.value = lines.join(" | ");
    };
    quote.querySelector("#cargo-groups")?.addEventListener("input", measure);
    quote.querySelector("#add-group")?.addEventListener("click", () => {
      const box = quote.querySelector("#cargo-groups");
      const first = box.querySelector("[data-group]");
      const copy = first.cloneNode(true);
      copy.querySelectorAll("input").forEach((input) => { input.value = input.dataset.pieces !== undefined ? "1" : ""; });
      copy.querySelector("strong").textContent = copy.querySelector("strong").textContent.replace(/\d+/, String(box.children.length + 1));
      box.appendChild(copy);
      measure();
    });
    measure();

    const showStep = (n) => {
      step = n;
      panels.forEach((panel) => { panel.hidden = Number(panel.dataset.step) !== n; });
      progress.forEach((item, index) => {
        item.classList.toggle("on", index + 1 === n);
        item.classList.toggle("done", index + 1 < n);
      });
      if (n === 4) fillSummary();
      setHeaderH();
    };

    const fieldOf = (el) => el.closest(".field");
    const mark = (el, bad) => fieldOf(el)?.classList.toggle("error", bad);

    const validate = (n) => {
      const panel = panels.find((item) => Number(item.dataset.step) === n);
      let ok = true;
      panel.querySelectorAll("input, select, textarea").forEach((el) => mark(el, false));
      if (n === 1) {
        const picked = !!quote.querySelector("input[name='mod']:checked");
        const err = panel.querySelector(".err");
        if (err) err.hidden = picked;
        if (!picked) ok = false;
      }
      if (n === 2 && scope === "international") {
        ["yukleme_ulke", "teslim_ulke", "incoterm"].forEach((name) => {
          const el = quote.elements[name];
          const bad = !el || !String(el.value).trim();
          mark(el, bad);
          if (bad) ok = false;
        });
      }
      panel.querySelectorAll("[required]").forEach((el) => {
        if (el.type === "radio") return;
        const bad = !el.value.trim() || (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value));
        if (el.type === "checkbox") {
          if (!el.checked) ok = false;
          return;
        }
        mark(el, bad);
        if (bad) ok = false;
      });
      return ok;
    };

    const fillSummary = () => {
      const box = quote.querySelector("#summary");
      if (!box) return;
      const val = (name) => quote.elements[name]?.value || quote.querySelector(`input[name="${name}"]:checked`)?.value || "—";
      const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
      let labels = { mod: "Mod", load: "Yükleme", deliver: "Teslim", inco: "Incoterms", goods: "Mal", weight: "Ölçüler" };
      try { labels = { ...labels, ...JSON.parse(quote.dataset.summary || "{}") }; } catch (e) {}
      const rows = [
        [labels.mod, val("mod")],
        [labels.load, [val("yukleme_ulke"), val("yukleme")].filter((item) => item && item !== "—").join(", ") || "—"],
        [labels.deliver, [val("teslim_ulke"), val("teslim")].filter((item) => item && item !== "—").join(", ") || "—"],
        [labels.inco, scope === "international" ? val("incoterm") : "—"],
        [labels.goods, val("mal")],
        [labels.weight, val("yuk_olculeri")]
      ];
      box.innerHTML = rows.map(([k, v]) => `<div><strong>${esc(k)}</strong><span>${esc(v)}</span></div>`).join("");
    };

    quote.addEventListener("click", (e) => {
      const next = e.target.closest("[data-next]");
      const prev = e.target.closest("[data-prev]");
      if (next) {
        e.preventDefault();
        if (validate(step)) showStep(step + 1);
      }
      if (prev) {
        e.preventDefault();
        showStep(step - 1);
      }
    });

    quote.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validate(4)) return;
      const btn = quote.querySelector("[type='submit']");
      btn.disabled = true;
      try {
        await sendForm(quote);
        showSuccess(quote);
      } catch (error) {
        showSendError(quote, error);
        btn.disabled = false;
      }
    });

    if (mod && params.get("yukleme") && params.get("teslim")) showStep(2);
  }

  document.querySelectorAll("[data-calc]").forEach((form) => {
    const run = () => {
      const l = Number(form.querySelector("[data-calc-l]").value.replace(",", ".")) || 0;
      const w = Number(form.querySelector("[data-calc-w]").value.replace(",", ".")) || 0;
      const h = Number(form.querySelector("[data-calc-h]").value.replace(",", ".")) || 0;
      const divisor = Number(form.dataset.calc) || 6000;
      const out = form.querySelector("[data-calc-out]");
      out.value = l && w && h ? ((l * w * h) / divisor).toFixed(2) + " kg" : "";
    };
    form.addEventListener("input", run);
  });
})();

