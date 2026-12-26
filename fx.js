(() => {
  // Card spotlight and tilt
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    addEventListener("pointermove", e => {
      const el = e.target.closest(".mini-card,.repo,.contact-item,.stat");
      if (!el) return;
      const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty("--mx", x + "px");
      el.style.setProperty("--my", y + "px");
      el.style.setProperty("--rx", (.5 - y / r.height) * 8 + "deg");
      el.style.setProperty("--ry", (x / r.width - .5) * 8 + "deg");
    });

  // GitHub stats, read directly from GitHub
  const user = "kjuhi-18", box = document.getElementById("gh");
  const get = async url => { const r = await fetch(url); if (!r.ok) throw new Error(r.status); return r.json(); };
  const fail = el => el.innerHTML = `<p>GitHub data couldn’t load right now. <a href="https://github.com/${user}" target="_blank">See the profile on GitHub</a></p>`;

  (async () => {
    try {
      let data;
      try { data = JSON.parse(localStorage.getItem("gh")); } catch {}
      if (!data || Date.now() - data.at > 36e5) {
        const [u, repos] = await Promise.all([
          get(`https://api.github.com/users/${user}`),
          get(`https://api.github.com/users/${user}/repos?per_page=100`)
        ]);
        const langs = {};
        repos.filter(r => !r.fork && r.language).forEach(r => langs[r.language] = (langs[r.language] || 0) + 1);
        data = { at: Date.now(), repos: u.public_repos, followers: u.followers,
          stars: repos.reduce((n, r) => n + r.stargazers_count, 0), langs };
        try { localStorage.setItem("gh", JSON.stringify(data)); } catch {}
      }
      const total = Object.values(data.langs).reduce((a, b) => a + b, 0);
      box.innerHTML = `<div class="gh-grid">${[["Public repositories", data.repos], ["Stars", data.stars], ["Followers", data.followers]]
        .map(([k, v]) => `<div class="stat"><strong>${v}</strong>${k}</div>`).join("")}</div>
        <h3 style="margin-top:28px">Main languages across repositories</h3>` +
        Object.entries(data.langs).sort((a, b) => b[1] - a[1]).slice(0, 6)
          .map(([k, v]) => `<div class="lang">${k} ${Math.round(v / total * 100)}%<div style="width:${v / total * 100}%"></div></div>`).join("");
    } catch { fail(box); }
  })();

  (async () => {
    const heat = document.getElementById("heat");
    try {
      const d = await get(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`);
      heat.innerHTML = d.contributions.map(c => `<i class="l${c.level}" title="${c.date}: ${c.count}"></i>`).join("");
      document.getElementById("heatTitle").textContent = `${d.total.lastYear} contributions in the last year`;
    } catch { fail(heat); heat.className = ""; }
  })();
})();

// Portfolio features
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const go = id => $(`.nav button[data-section="${id}"]`)?.click();

  // Shareable tab links
  $$(".nav button").forEach(b => b.addEventListener("click", () => history.replaceState(null, "", "#" + b.dataset.section)));
  go(location.hash.slice(1) || "about");

  // Hero actions
  $(".brand > div").insertAdjacentHTML("beforeend",
    `<button class="btn" id="seeWork">View my projects</button><a class="btn" href="resume.pdf" download>Download resume</a><button class="btn" id="copyMail">Copy email</button>`);
  $("#seeWork").onclick = () => { go("projects"); $("#projects").scrollIntoView({ behavior: "smooth" }); };
  $("#copyMail").onclick = async e => {
    const mail = "jhindalkunal457@gmail.com";
    try { await navigator.clipboard.writeText(mail); e.target.textContent = "Email copied"; }
    catch { e.target.textContent = mail; }
  };

  // Highlights, counted from the page itself so they stay accurate
  const stats = [["Projects", (window.PROJECTS || []).length], ["Certifications", $$("#certGrid > a").length],
    ["Internships", $$(".roles-card > .mini-cards b").filter(b => /Intern/.test(b.textContent)).length], ["Patent", $$(".patent-item").length]];
  $(".marquee").insertAdjacentHTML("afterend", `<div class="gh-grid highlights">${stats.map(([k, v]) => `<div class="stat"><strong data-to="${v}">${v}</strong>${k}</div>`).join("")}</div>`);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    $$("[data-to]").forEach(el => {
      const start = performance.now();
      const step = t => { el.textContent = Math.round(el.dataset.to * Math.max(0, Math.min(1, (t - start) / 1400))); if (t - start < 1400) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });

  // Project filters
  const grid = $("#repoContainer");
  grid.insertAdjacentHTML("beforebegin", `<div class="filters">${["All", "Machine Learning", "Streamlit", "SQL", "Power BI"]
    .filter(f => f === "All" || (window.PROJECTS || []).some(p => (p.tags || []).includes(f)))
    .map((f, i) => `<button class="btn${i ? "" : " on"}">${f}</button>`).join("")}</div>`);
  $(".filters").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    $$(".filters button").forEach(x => x.classList.toggle("on", x === b));
    $("#hubSearch").value = b.textContent === "All" ? "" : b.textContent;
    $("#hubSearch").dispatchEvent(new Event("input"));
  };

  // Message form that opens the visitor's email app
  $(".contact-card").insertAdjacentHTML("beforeend",
    `<hr class="divider"><h3>Send me a message</h3><form id="msg"><input name="from" placeholder="Your name" aria-label="Your name" required><textarea name="body" rows="4" placeholder="Your message" aria-label="Your message" required></textarea><button class="btn">Open in email app</button></form>`);
  $("#msg").onsubmit = e => {
    e.preventDefault();
    const f = e.target.elements;
    location.href = `mailto:jhindalkunal457@gmail.com?subject=${encodeURIComponent("Portfolio message from " + f.from.value)}&body=${encodeURIComponent(f.body.value)}`;
  };

  // Back to top
  document.body.insertAdjacentHTML("beforeend", `<button id="top" aria-label="Back to top">↑</button>`);
  const top = $("#top");
  top.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  addEventListener("scroll", () => top.classList.toggle("show", scrollY > 600), { passive: true });
})();
