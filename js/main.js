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
    setTimeout(() => { location.href = link.href; }, 320);
  });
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
    const data = {};
    new FormData(form).forEach((value, key) => {
      if (key === "_honey") return;
      data[key] = value;
    });
    data._subject = form.dataset.subject || "TBG Lojistik — Web sitesi formu";
    data._template = "table";
    data._captcha = "false";
    const res = await fetch("https://formsubmit.co/ajax/operation@tbglojistik.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data)
    });
    const payload = await res.json().catch(() => ({}));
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
    slot.textContent = (document.body.dataset.formError || fallback).replace("{message}", error.message);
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
      const radio = quote.querySelector(`input[name="mod"][value="${CSS.escape(mod)}"]`);
      if (radio) radio.checked = true;
    }
    ["yukleme", "teslim"].forEach((key) => {
      if (params.get(key) && quote.elements[key]) quote.elements[key].value = params.get(key);
    });

    const containerWrap = quote.querySelector("#konteyner-wrap");
    const syncContainer = () => {
      const selected = quote.querySelector("input[name='mod']:checked")?.value || "";
      const show = /FCL|LCL|Konteyner|Proje/.test(selected);
      if (containerWrap) containerWrap.hidden = !show;
    };
    quote.querySelectorAll("input[name='mod']").forEach((radio) => radio.addEventListener("change", syncContainer));
    syncContainer();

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
      const weight = quote.elements.agirlik?.value?.trim();
      let labels = { mod: "Mod", load: "Yükleme", deliver: "Teslim", inco: "Incoterms", goods: "Mal", weight: "Ağırlık" };
      try { labels = { ...labels, ...JSON.parse(quote.dataset.summary || "{}") }; } catch (e) {}
      const rows = [
        [labels.mod, val("mod")],
        [labels.load, val("yukleme")],
        [labels.deliver, val("teslim")],
        [labels.inco, val("incoterm")],
        [labels.goods, val("mal")],
        [labels.weight, weight ? weight + " kg" : "—"]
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
})();
