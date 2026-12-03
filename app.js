(() => {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyText(text, label = "Copied") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard!`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`${label} copied!`);
    }
  }

  // Populate identity & hero
  document.title = `${cfg.name} — ${cfg.role}`;
  $("#nav-brand").textContent = cfg.handle;
  $("#availability-text").textContent = cfg.availabilityText;
  $("#hero-name").textContent = cfg.name;
  $("#hero-location").textContent = cfg.location;
  $("#hero-headline").textContent = cfg.heroHeadline;
  $("#hero-subtext").textContent = cfg.heroSubtext;
  $("#terminal-title").textContent = `${cfg.handle.replace(/[^a-z0-9]/gi, "").toLowerCase()}@dev ~ /overview`;
  $("#term-name").textContent = `"${cfg.name}"`;
  $("#term-location").textContent = `"${cfg.location}"`;
  $("#term-count").textContent = `"${cfg.projects.length} Real-World Projects"`;
  $("#stat-projects").textContent = `${cfg.projects.length}+`;
  $("#footer-name").textContent = cfg.name;
  $("#footer-year").textContent = new Date().getFullYear();

  const ghUser = (cfg.links.githubUsername || "").trim();
  const ghBase = ghUser ? `https://github.com/${encodeURIComponent(ghUser)}` : "https://github.com";
  $("#hero-github-btn").href = ghBase;

  const fiverrUrl = (cfg.links.fiverr || "").trim();
  const heroFiverrBtn = $("#hero-fiverr-btn");
  if (heroFiverrBtn) {
    if (fiverrUrl) {
      heroFiverrBtn.href = fiverrUrl;
    } else {
      heroFiverrBtn.style.display = "none";
    }
  }

  // Typewriter rotating specialties
  const typeEl = $("#rotating-specialty");
  const specialties = cfg.specialties && cfg.specialties.length ? cfg.specialties : [cfg.role];
  let specIndex = 0;
  let charIndex = specialties[0].length;
  let deleting = false;

  function tickTypewriter() {
    const word = specialties[specIndex];
    if (!deleting) {
      charIndex++;
      typeEl.textContent = word.slice(0, charIndex);
      if (charIndex >= word.length) {
        deleting = true;
        setTimeout(tickTypewriter, 1900);
        return;
      }
      setTimeout(tickTypewriter, 58);
    } else {
      charIndex--;
      typeEl.textContent = word.slice(0, charIndex);
      if (charIndex <= 0) {
        deleting = false;
        specIndex = (specIndex + 1) % specialties.length;
        setTimeout(tickTypewriter, 320);
        return;
      }
      setTimeout(tickTypewriter, 32);
    }
  }
  setTimeout(() => {
    deleting = true;
    tickTypewriter();
  }, 2200);

  // Render Projects
  const projectsGrid = $("#projects-grid");
  let activeFilter = "all";

  function renderProjects(filter = "all") {
    activeFilter = filter;
    const list =
      filter === "all"
        ? cfg.projects
        : cfg.projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = list
      .map((p) => {
        const chips = p.tech
          .slice(0, 5)
          .map((t) => `<span class="chip">${escapeHtml(t)}</span>`)
          .join("");

        const liveBtn = p.liveDemoUrl
          ? `<a class="btn btn-primary" href="${escapeHtml(p.liveDemoUrl)}" target="_blank" rel="noopener">${escapeHtml(p.liveDemoLabel || "Live Demo")}</a>`
          : "";

        return `
          <article class="project-card" style="--card-accent: ${escapeHtml(p.accent || "#38bdf8")}">
            <div class="card-top">
              <span class="badge">${escapeHtml(p.categoryLabel)}</span>
              <span class="status-tag">&bull; ${escapeHtml(p.status)}</span>
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.tagline)}</p>
            <div class="chip-wrap">${chips}</div>
            <div class="card-actions">
              <button class="btn btn-outline" data-open-project="${escapeHtml(p.id)}">View Details</button>
              ${liveBtn}
            </div>
          </article>
        `;
      })
      .join("");

    projectsGrid.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
    });
  }

  renderProjects("all");

  $$(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // Project Modal
  const modal = $("#project-modal");
  const modalClose = $("#modal-close");

  function openProjectModal(projectId) {
    const p = cfg.projects.find((item) => item.id === projectId);
    if (!p) return;

    $("#modal-category").textContent = p.categoryLabel;
    $("#modal-status").textContent = `${p.status} · ${p.year}`;
    $("#modal-title").textContent = p.title;
    $("#modal-tagline").textContent = p.tagline;
    $("#modal-summary").textContent = p.summary;

    $("#modal-highlights").innerHTML = p.highlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join("");

    $("#modal-tech").innerHTML = p.tech
      .map((t) => `<span class="chip">${escapeHtml(t)}</span>`)
      .join("");

    const actions = [];
    if (p.liveDemoUrl) {
      actions.push(
        `<a class="btn btn-primary" href="${escapeHtml(p.liveDemoUrl)}" target="_blank" rel="noopener">${escapeHtml(p.liveDemoLabel || "Open Live Demo")}</a>`
      );
    }
    const repoUrl = p.repoPath
      ? `${ghBase}/${encodeURIComponent(p.repoPath)}`
      : ghBase;
    actions.push(
      `<a class="btn btn-outline" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener">View on GitHub</a>`
    );
    actions.push(
      `<a class="btn btn-outline" href="#contact" id="modal-inquire-btn">Request Similar Project</a>`
    );

    $("#modal-actions").innerHTML = actions.join("");
    $("#modal-inquire-btn")?.addEventListener("click", closeProjectModal);

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeProjectModal();
  });

  // Render Services
  const iconMap = {
    globe: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>`,
    layers: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    cpu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`
  };

  $("#services-grid").innerHTML = cfg.services
    .map((s, idx) => {
      const color = idx === 0 ? "cyan" : idx === 1 ? "purple" : "green";
      const tags = s.tags.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("");
      return `
        <article class="service-card reveal">
          <div class="skill-icon ${color}">${iconMap[s.icon] || iconMap.globe}</div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.desc)}</p>
          <div class="chip-wrap">${tags}</div>
        </article>
      `;
    })
    .join("");

  // Render Contact Cards & Socials
  const contactCards = [];
  if (fiverrUrl) {
    const fiverrLabel = fiverrUrl.replace(/^https?:\/\/(www\.)?/i, "");
    contactCards.push(`
      <div class="contact-item">
        <div>
          <small>Fiverr</small>
          <strong>${escapeHtml(fiverrLabel)}</strong>
        </div>
        <a class="copy-btn" href="${escapeHtml(fiverrUrl)}" target="_blank" rel="noopener">Order Now</a>
      </div>
    `);
  }
  if (cfg.links.discord) {
    contactCards.push(`
      <div class="contact-item">
        <div>
          <small>Discord</small>
          <strong>@${escapeHtml(cfg.links.discord)}</strong>
        </div>
        <button class="copy-btn" data-copy="${escapeHtml(cfg.links.discord)}" data-label="Discord handle">Copy</button>
      </div>
    `);
  }
  if (cfg.links.email) {
    contactCards.push(`
      <div class="contact-item">
        <div>
          <small>Email</small>
          <strong>${escapeHtml(cfg.links.email)}</strong>
        </div>
        <button class="copy-btn" data-copy="${escapeHtml(cfg.links.email)}" data-label="Email">Copy</button>
      </div>
    `);
  }
  if (ghUser) {
    contactCards.push(`
      <div class="contact-item">
        <div>
          <small>GitHub</small>
          <strong>github.com/${escapeHtml(ghUser)}</strong>
        </div>
        <a class="copy-btn" href="${escapeHtml(ghBase)}" target="_blank" rel="noopener">Open</a>
      </div>
    `);
  }
  $("#contact-cards").innerHTML = contactCards.join("");

  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy, btn.dataset.label));
  });

  const socials = [
    { label: "Fiverr", url: fiverrUrl },
    { label: "GitHub", url: ghBase },
    { label: "YouTube", url: cfg.links.youtube },
    { label: "TikTok", url: cfg.links.tiktok },
    { label: "Instagram", url: cfg.links.instagram }
  ].filter((s) => s.url && s.url.trim() !== "");

  $("#social-row").innerHTML = socials
    .map(
      (s) =>
        `<a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.label)} &nearr;</a>`
    )
    .join("");

  // Contact Brief Builder
  const submitBtn = $("#cf-submit-btn");
  const hasRealEmail = Boolean(cfg.links.email && cfg.links.email.trim() && cfg.links.email !== "your.email@example.com");
  if (submitBtn) {
    if (hasRealEmail) {
      submitBtn.textContent = "Open Email App";
    } else if (fiverrUrl) {
      submitBtn.textContent = "Copy & Order on Fiverr";
    } else {
      submitBtn.textContent = "Copy Project Message";
    }
  }

  function buildBriefText() {
    const sender = ($("#cf-name").value || "Client").trim();
    const type = $("#cf-type").value;
    const msg = ($("#cf-msg").value || "").trim();
    return `Hi ${cfg.name},\n\nI'm ${sender} and I'm interested in: ${type}.\n\nDetails:\n${msg}\n\nLet's discuss!`;
  }

  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = (cfg.links.email || "").trim();
    const subject = `Project Inquiry: ${$("#cf-type").value}`;
    const body = buildBriefText();
    if (hasRealEmail) {
      window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast("Opening your email app...");
      return;
    }
    copyText(body, "Project message");
    if (fiverrUrl) {
      window.open(fiverrUrl, "_blank", "noopener");
      showToast("Message copied! Opening Fiverr...");
    }
  });

  $("#copy-brief-btn").addEventListener("click", () => {
    const msg = ($("#cf-msg").value || "").trim();
    if (!msg) {
      showToast("Write a short project detail first!");
      $("#cf-msg").focus();
      return;
    }
    copyText(buildBriefText(), "Project message");
  });

  // Mobile Menu Toggle
  const menuToggle = $("#menu-toggle");
  const navLinks = $("#nav-links");
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll Reveal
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
  $$(".reveal").forEach((el) => observer.observe(el));

  // Lightweight Background Constellation Canvas
  const canvas = $("#bg-canvas");
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let nodes = [];

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(54, Math.floor((width * height) / 26000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: Math.random() * 1.6 + 0.8
    }));
  }

  function drawCanvas() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dist / 130) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    if (!reducedMotion) requestAnimationFrame(drawCanvas);
  }

  resizeCanvas();
  drawCanvas();
  window.addEventListener("resize", resizeCanvas);
})();
