// =============================
// Typing Animation (Name Included)
// =============================
const typingText =
  "Kunal Jhindal — AI & ML Enthusiast | Python Developer | Data Analyst";

let index = 0;

function typeEffect() {
  if (index < typingText.length) {
    document.getElementById("typing").textContent +=
      typingText.charAt(index);
    index++;
    setTimeout(typeEffect, 60);
  }
}

window.onload = typeEffect;

// =============================
// Section Navigation
// =============================
const navButtons =
  document.querySelectorAll(".nav button");

const sections =
  document.querySelectorAll(".section");

navButtons.forEach((btn) => {

  btn.addEventListener("click", () => {

    navButtons.forEach((b) =>
      b.classList.remove("active")
    );

    btn.classList.add("active");

    const target = btn.dataset.section;

    sections.forEach((sec) => {

      sec.classList.remove("active");

      if (sec.id === target) {
        sec.classList.add("active");
      }

    });

  });

});

// =============================
// Theme Toggle
// =============================
const themeToggle =
  document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light");

  themeToggle.textContent =
    document.body.classList.contains("light")
      ? "🌞 Light Mode"
      : "🌙 Dark Mode";

});

// =============================
// Project Hub Search
// =============================
const hubSearch =
  document.getElementById("hubSearch");

// =============================
// Projects Loader
// =============================
const repoContainer =
  document.getElementById("repoContainer");

let projectData = [];

async function loadProjects() {

  try {

    const res =
      await fetch("projects.json");

    projectData =
      await res.json();

    displayManualProjects(projectData);

  } catch (error) {

    repoContainer.innerHTML =
      `<p style="color: var(--accent);">
        ⚠️ Unable to load projects.json
      </p>`;
  }

}

function displayManualProjects(projects) {

  repoContainer.innerHTML = "";

  projects.forEach((proj) => {

    const div =
      document.createElement("div");

    div.classList.add("repo");

    const tagsHTML =
      proj.tags
        .map(
          (tag) =>
            `<span class="tag">${tag}</span>`
        )
        .join(" ");

    div.innerHTML = `
      <h4>${proj.name}</h4>

      <p class="repo-tags">
        ${tagsHTML}
      </p>

      <p class="repo-desc">
        ${proj.shortDescription}
      </p>

      <a href="${proj.link}" target="_blank">
        🔗 GitHub Repo
      </a>
    `;

    repoContainer.appendChild(div);

  });

}

// =============================
// Learning Repositories Loader
// =============================
const learningContainer =
  document.getElementById("learningContainer");

let learningData = [];

async function loadLearningRepos() {

  try {

    const res =
      await fetch("learning.json");

    learningData =
      await res.json();

    displayLearningRepos(
      learningData
    );

  } catch (error) {

    learningContainer.innerHTML =
      `<p style="color: var(--accent);">
        ⚠️ Unable to load learning.json
      </p>`;
  }

}

function displayLearningRepos(repos) {

  learningContainer.innerHTML = "";

  repos.forEach((repo) => {

    const div =
      document.createElement("div");

    div.classList.add("repo");

    const tagsHTML =
      repo.tags
        .map(
          (tag) =>
            `<span class="tag">${tag}</span>`
        )
        .join(" ");

    div.innerHTML = `
      <h4>${repo.name}</h4>

      <p class="repo-tags">
        ${tagsHTML}
      </p>

      <p class="repo-desc">
        ${repo.shortDescription}
      </p>

      <a href="${repo.link}" target="_blank">
        🔗 GitHub Repo
      </a>
    `;

    learningContainer.appendChild(div);

  });

}

// =============================
// Unified Project Hub Search
// =============================
if (hubSearch) {

  hubSearch.addEventListener("input", (e) => {

    const query =
      e.target.value.toLowerCase().trim();

    const filteredProjects =
      projectData.filter((proj) =>

        proj.name
          .toLowerCase()
          .includes(query)

        ||

        proj.tags
          .join(" ")
          .toLowerCase()
          .includes(query)

      );

    const filteredLearning =
      learningData.filter((repo) =>

        repo.name
          .toLowerCase()
          .includes(query)

        ||

        repo.tags
          .join(" ")
          .toLowerCase()
          .includes(query)

      );

    displayManualProjects(filteredProjects);
    displayLearningRepos(filteredLearning);

  });

}
// =============================
// Image Popup
// =============================
const avatar =
  document.querySelector(".avatar");

const imgPopup =
  document.createElement("div");

imgPopup.id = "imgPopup";

imgPopup.innerHTML = `
  <div class="img-popup-content">
    <img
      src="profile.jpeg"
      alt="Profile Enlarged"
    />
  </div>
`;

document.body.appendChild(
  imgPopup
);

avatar.addEventListener(
  "click",
  () => {
    imgPopup.style.display =
      "flex";
  }
);

imgPopup.addEventListener(
  "click",
  (e) => {
    if (e.target.id === "imgPopup") {
      imgPopup.style.display =
        "none";
    }
  }
);

// =============================
// Fade In Animation
// =============================
const faders =
  document.querySelectorAll(
    ".fade-in"
  );

const appearOptions = {
  threshold: 0.2,
  rootMargin:
    "0px 0px -50px 0px",
};

const appearOnScroll =
  new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting)
          return;

        entry.target.classList.add(
          "visible"
        );

        observer.unobserve(
          entry.target
        );

      });

    },
    appearOptions
  );

faders.forEach((fader) =>
  appearOnScroll.observe(fader)
);

// =============================
// Certifications Toggle
// =============================

const toggleBtn = document.getElementById("toggleCerts");

if (toggleBtn) {
    const hiddenCards = document.querySelectorAll(".hidden-cert");
    let expanded = false;

    toggleBtn.addEventListener("click", () => {
        expanded = !expanded;

        hiddenCards.forEach(card => {
            card.classList.toggle("show-cert", expanded);
        });

        toggleBtn.textContent = expanded
            ? "Show Less"
            : "View All Certifications";
    });
}
// =============================
// Workshops Toggle
// =============================
const workshopBtn = document.getElementById("toggleWorkshops");

if (workshopBtn) {
    const hiddenWorkshops = document.querySelectorAll(".hidden-workshop");
    let expanded = false;

    workshopBtn.addEventListener("click", () => {
        expanded = !expanded;

        hiddenWorkshops.forEach(card => {
            card.classList.toggle("show-workshop", expanded);
        });

        workshopBtn.textContent = expanded
            ? "Show Less"
            : "View All Workshops";
    });
}
// =============================
// Initial Load
// =============================
loadProjects();
loadLearningRepos();

// =============================
// Live GitHub Stats Dashboard
// =============================
const GITHUB_USERNAME = "kjuhi-18";
let languageChartInstance = null;

async function fetchGitHubStats() {
  const reposEl = document.getElementById("github-repos");
  const starsEl = document.getElementById("github-stars");
  const followersEl = document.getElementById("github-followers");
  const followingEl = document.getElementById("github-following");
  const activityEl = document.getElementById("activityContainer");
  const langCanvas = document.getElementById("languageChart");

  if (!reposEl) return;

  try {
    // 1. Fetch User Profile
    const profileRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
    if (profileRes.ok) {
      const profile = await profileRes.json();
      if (reposEl) reposEl.textContent = profile.public_repos ?? "--";
      if (followersEl) followersEl.textContent = profile.followers ?? "--";
      if (followingEl) followingEl.textContent = profile.following ?? "--";
    }

    // 2. Fetch User Repositories for Stars & Languages
    const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`);
    if (reposRes.ok) {
      const repos = await reposRes.json();
      const ownRepos = Array.isArray(repos) ? repos.filter(r => !r.fork) : [];

      const totalStars = ownRepos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
      if (starsEl) starsEl.textContent = totalStars;

      // Calculate languages by frequency
      const langCounts = {};
      ownRepos.forEach(r => {
        if (r.language) {
          langCounts[r.language] = (langCounts[r.language] || 0) + 1;
        }
      });

      renderLanguageChart(langCanvas, langCounts);
    }

    // 3. Fetch Recent Public Events
    const eventsRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=6`);
    if (eventsRes.ok && activityEl) {
      const events = await eventsRes.json();
      renderActivityFeed(activityEl, events);
    } else if (activityEl) {
      activityEl.innerHTML = '<p class="activity-empty">No recent activity found.</p>';
    }
  } catch (err) {
    console.error("Error fetching GitHub stats:", err);
    if (activityEl) {
      activityEl.innerHTML = '<p class="activity-empty">Failed to load live GitHub activity.</p>';
    }
  }
}

function renderLanguageChart(canvas, langCounts) {
  if (!canvas || typeof Chart === "undefined") return;

  const sortedLangs = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  if (sortedLangs.length === 0) {
    const parent = canvas.parentElement;
    if (parent) {
      parent.innerHTML = '<p class="activity-empty" style="margin-top:2rem;">No language data available.</p>';
    }
    return;
  }

  const labels = sortedLangs.map(l => l[0]);
  const data = sortedLangs.map(l => l[1]);

  const palette = [
    "#00d9ff",
    "#00b4d8",
    "#3a86ff",
    "#7209b7",
    "#f72585"
  ];

  if (languageChartInstance) {
    languageChartInstance.destroy();
  }

  const ctx = canvas.getContext("2d");
  languageChartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: labels,
      datasets: [
        {
          data: data,
          backgroundColor: palette.slice(0, labels.length),
          borderColor: "#091220",
          borderWidth: 2,
          hoverOffset: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: "#cbd5e1",
            font: { family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", size: 12 },
            padding: 14,
            usePointStyle: true
          }
        }
      }
    }
  });
}

function renderActivityFeed(container, events) {
  if (!Array.isArray(events) || events.length === 0) {
    container.innerHTML = '<p class="activity-empty">No recent public activity.</p>';
    return;
  }

  const actionMap = {
    PushEvent: "Pushed commits to",
    CreateEvent: "Created repository / branch in",
    PullRequestEvent: "Pull request activity in",
    IssuesEvent: "Issue update in",
    IssueCommentEvent: "Commented on issue in",
    WatchEvent: "Starred",
    ForkEvent: "Forked"
  };

  const iconMap = {
    PushEvent: "⬆️",
    CreateEvent: "✨",
    PullRequestEvent: "🔀",
    IssuesEvent: "🐛",
    IssueCommentEvent: "💬",
    WatchEvent: "⭐",
    ForkEvent: "🍴"
  };

  const html = events.slice(0, 5).map(ev => {
    const action = actionMap[ev.type] || "Activity in";
    const icon = iconMap[ev.type] || "📌";
    const repoName = ev.repo && ev.repo.name ? ev.repo.name.replace(`${GITHUB_USERNAME}/`, "") : "repository";
    const repoUrl = `https://github.com/${ev.repo ? ev.repo.name : ""}`;
    const date = new Date(ev.created_at).toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric"
    });

    return `
      <div class="activity-row">
        <span class="activity-badge">${icon}</span>
        <div class="activity-details">
          <span class="activity-desc">${action} <a href="${repoUrl}" target="_blank" rel="noopener noreferrer">${repoName}</a></span>
          <span class="activity-time">${date}</span>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = html;
}

fetchGitHubStats();
