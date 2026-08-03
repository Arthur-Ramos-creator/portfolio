const githubUser = "Arthur-Ramos-creator";

const projectOverrides = {
  kascasefolhas: {
    summary:
      "Catálogo digital de temperos com visual responsivo, organização de produtos e finalização orientada para WhatsApp.",
    liveUrl: "https://kascasefolhas.netlify.app/",
    accent: "#22d3ee",
    topic: "Catálogo web",
  },
  "lista-de-afazeres": {
    summary:
      "Aplicação de tarefas com login, cadastro, organização por dia da semana e fluxo simples para planejar a rotina.",
    liveUrl: "https://oquevoufazerhoje.netlify.app/",
    accent: "#8b5cf6",
    topic: "Organização pessoal",
  },
  "site-demo": {
    name: "Demonstração Aluguel",
    summary:
      "Landing page para aluguel de espaços de eventos, com seções de ambientes, planos de locação e CTA direto para reserva.",
    liveUrl: "https://demonstracaoaluguel.netlify.app/",
    accent: "#f59e0b",
    topic: "Locação de espaços",
    featured: true,
  },
  "site-demo-2": {
    name: "Demonstração Logistica",
    summary:
      "Painel de demonstração para gestão logística, com rastreamento de entregas, controle de rotas e status de pedidos.",
    accent: "#34d399",
    topic: "Logística",
  },
  portfolio: {
    hidden: true,
  },
};

const fallbackProjects = [
  {
    name: "Kasca & Folhas",
    rawName: "kascasefolhas",
    summary:
      "Catálogo digital de temperos com visual responsivo, organização de produtos e finalização orientada para WhatsApp.",
    liveUrl: "https://kascasefolhas.netlify.app/",
    sourceUrl: "https://github.com/Arthur-Ramos-creator/kascasefolhas",
    updatedAt: "2026-07-02T02:24:50Z",
    stars: 0,
    tech: ["HTML5", "CSS3", "JavaScript", "Netlify", "GitHub", "Responsive UI"],
    accent: "#22d3ee",
    topic: "Catálogo web",
  },
  {
    name: "Lista de Afazeres",
    rawName: "lista-de-afazeres",
    summary:
      "Aplicação de tarefas com foco em produtividade, organização do dia a dia e interação objetiva.",
    liveUrl: "https://oquevoufazerhoje.netlify.app/",
    sourceUrl: "https://github.com/Arthur-Ramos-creator/lista-de-afazeres",
    updatedAt: "2026-08-03T01:33:49Z",
    stars: 0,
    tech: ["HTML5", "CSS3", "JavaScript", "GitHub Pages", "GitHub", "Responsive UI"],
    accent: "#8b5cf6",
    topic: "Organização pessoal",
  },
  {
    name: "Demonstração Aluguel",
    rawName: "site-demo",
    summary:
      "Landing page para aluguel de espaços de eventos, com seções de ambientes, planos de locação e CTA direto para reserva.",
    liveUrl: "https://demonstracaoaluguel.netlify.app/",
    sourceUrl: "https://github.com/Arthur-Ramos-creator/site-demo",
    updatedAt: "2026-08-03T01:22:27Z",
    stars: 0,
    tech: ["HTML5", "CSS3", "JavaScript", "Netlify", "GitHub", "Responsive UI"],
    accent: "#f59e0b",
    topic: "Locação de espaços",
  },
  {
    name: "Demonstração Logistica",
    rawName: "site-demo-2",
    summary:
      "Painel de demonstração para gestão logística, com rastreamento de entregas, controle de rotas e status de pedidos.",
    liveUrl: "https://Arthur-Ramos-creator.github.io/site-demo-2/",
    sourceUrl: "https://github.com/Arthur-Ramos-creator/site-demo-2",
    updatedAt: "2026-08-03T01:53:14Z",
    stars: 0,
    tech: ["HTML5", "CSS3", "JavaScript", "GitHub Pages", "GitHub", "Responsive UI"],
    accent: "#34d399",
    topic: "Logística",
  },
];

const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const navLinks = document.querySelectorAll(".nav-link");
const projectGrid = document.querySelector("[data-project-grid]");
const skillGroups = document.querySelector("[data-skill-groups]");
const projectCount = document.querySelector("[data-project-count]");
const techCount = document.querySelector("[data-tech-count]");
const form = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

document.querySelector("[data-year]").textContent = new Date().getFullYear();

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    nav.classList.toggle("is-open", !isExpanded);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

document.querySelectorAll("[data-reveal]").forEach((element) => {
  revealObserver.observe(element);
});

const sections = [...document.querySelectorAll("main section[id]")];

const activateCurrentSection = () => {
  const marker = window.scrollY + window.innerHeight * 0.26;

  sections.forEach((section) => {
    const link = document.querySelector(`.nav-link[href="#${section.id}"]`);

    if (!link) {
      return;
    }

    const inView = marker >= section.offsetTop && marker < section.offsetTop + section.offsetHeight;
    link.classList.toggle("is-active", inView);
  });
};

window.addEventListener("scroll", activateCurrentSection, { passive: true });
activateCurrentSection();

const languageLabelMap = {
  HTML: "HTML5",
  CSS: "CSS3",
  JavaScript: "JavaScript",
  TypeScript: "TypeScript",
};

const skillCategories = {
  "Frontend base": ["HTML5", "CSS3", "JavaScript", "TypeScript"],
  "Deploy e publicação": ["Netlify", "GitHub Pages", "Vercel"],
  Workflow: ["Git", "GitHub", "Responsive UI", "UI Components"],
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatRepoName(name) {
  return name
    .split("-")
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(" ");
}

function pickAccent(key) {
  const palette = ["#22d3ee", "#8b5cf6", "#34d399", "#38bdf8", "#f59e0b"];
  const total = [...key].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return palette[total % palette.length];
}

function normalizeHomepage(homepage) {
  if (!homepage) {
    return "";
  }

  if (homepage.startsWith("http://") || homepage.startsWith("https://")) {
    return homepage;
  }

  return `https://${homepage}`;
}

function deriveLiveUrl(repo, override) {
  if (override.liveUrl) {
    return override.liveUrl;
  }

  const homepage = normalizeHomepage(repo.homepage);

  if (homepage) {
    return homepage;
  }

  if (repo.has_pages) {
    return `https://${repo.owner.login}.github.io/${repo.name}/`;
  }

  return "";
}

function defaultSummary(repo) {
  if (repo.language === "HTML" || repo.language === "CSS") {
    return "Interface web responsiva publicada como projeto prático para consolidar estrutura, estilo e experiência do usuário.";
  }

  return "Projeto desenvolvido para aplicar fundamentos de programação, organização visual e evolução contínua de portfólio.";
}

function buildTechList(repo, languageKeys, override) {
  const mappedLanguages = languageKeys.map((language) => languageLabelMap[language] ?? language);
  const derived = ["Git", "GitHub"];

  if (mappedLanguages.some((item) => ["HTML5", "CSS3", "JavaScript", "TypeScript"].includes(item))) {
    derived.push("Responsive UI");
  }

  const liveUrl = deriveLiveUrl(repo, override);

  if (liveUrl.includes("netlify.app")) {
    derived.push("Netlify");
  }

  if (repo.has_pages) {
    derived.push("GitHub Pages");
  }

  return [...new Set([...mappedLanguages, ...derived])].slice(0, 6);
}

function pickFeaturedRepos(repos, limit = 6) {
  const visibleRepos = repos.filter((repo) => {
    const override = projectOverrides[repo.name];
    return !repo.fork && !repo.archived && !override?.hidden;
  });
  const featuredNames = Object.entries(projectOverrides)
    .filter(([, override]) => override.featured)
    .map(([name]) => name);

  if (!featuredNames.length) {
    return visibleRepos.slice(0, limit);
  }

  const featuredSet = new Set(featuredNames);
  const featuredRepos = visibleRepos.filter((repo) => featuredSet.has(repo.name));
  const remainingRepos = visibleRepos.filter((repo) => !featuredSet.has(repo.name));

  return [...featuredRepos, ...remainingRepos].slice(0, limit);
}

function mapRepoToProject(repo, languages) {
  const override = projectOverrides[repo.name] ?? {};
  const tech = buildTechList(repo, languages, override);

  return {
    name: override.name ?? formatRepoName(repo.name),
    rawName: repo.name,
    summary: override.summary ?? repo.description ?? defaultSummary(repo),
    liveUrl: deriveLiveUrl(repo, override),
    sourceUrl: repo.html_url,
    updatedAt: repo.updated_at,
    stars: repo.stargazers_count,
    tech,
    accent: override.accent ?? pickAccent(repo.name),
    topic: override.topic ?? repo.language ?? "Projeto web",
  };
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("pt-BR", {
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

function renderProjects(projects) {
  if (!projectGrid) {
    return;
  }

  if (!projects.length) {
    projectGrid.innerHTML = `
      <article class="project-card glass-card">
        <div class="project-copy">
          <h3>Nenhum projeto público encontrado</h3>
          <p>Assim que novos repositórios estiverem visíveis no GitHub, esta área será atualizada automaticamente.</p>
        </div>
      </article>
    `;
    return;
  }

  projectGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card glass-card" data-reveal>
          <div class="project-preview" style="--card-accent: ${project.accent};">
            <div class="preview-top">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span class="preview-label">${escapeHtml(project.topic)}</span>
            <h3 class="preview-name">${escapeHtml(project.name)}</h3>
            <div class="preview-grid">
              <div class="preview-panel">
                <div class="preview-line"></div>
                <div class="preview-line"></div>
                <div class="preview-line"></div>
              </div>
              <div class="preview-side">
                <div class="preview-block"></div>
                <div class="preview-line"></div>
              </div>
            </div>
          </div>

          <div class="project-copy">
            <h3>${escapeHtml(project.name)}</h3>
            <p>${escapeHtml(project.summary)}</p>

            <div class="project-meta">
              <span>Atualizado em ${escapeHtml(formatDate(project.updatedAt))}</span>
              <span>${escapeHtml(String(project.stars))} estrela(s)</span>
            </div>

            <div class="project-tags">
              ${project.tech.map((item) => `<span class="project-tag">${escapeHtml(item)}</span>`).join("")}
            </div>

            <div class="project-links">
              <a class="project-link project-link-primary ${project.liveUrl ? "" : "is-disabled"}" href="${escapeHtml(project.liveUrl || "#")}" ${project.liveUrl ? 'target="_blank" rel="noreferrer"' : "aria-disabled=\"true\""}>
                Ver Projeto On-line
              </a>
              <a class="project-link" href="${escapeHtml(project.sourceUrl)}" target="_blank" rel="noreferrer">
                Código Fonte
              </a>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".projects-grid [data-reveal]").forEach((element) => {
    revealObserver.observe(element);
  });
}

function buildSkillGroups(projects) {
  const skillSet = new Set(projects.flatMap((project) => project.tech));

  const categories = Object.entries(skillCategories).map(([title, preferred]) => {
    const items = preferred.filter((item) => skillSet.has(item));
    return { title, items };
  });

  const uncategorized = [...skillSet].filter(
    (item) => !Object.values(skillCategories).some((group) => group.includes(item))
  );

  if (uncategorized.length) {
    categories.push({ title: "Outras tecnologias", items: uncategorized });
  }

  return categories.filter((group) => group.items.length > 0);
}

function renderSkills(projects) {
  if (!skillGroups) {
    return;
  }

  const groups = buildSkillGroups(projects);

  skillGroups.innerHTML = groups
    .map(
      (group) => `
        <article class="skill-group glass-card" data-reveal>
          <span class="skill-group-title">${escapeHtml(group.title)}</span>
          <div class="skill-list">
            ${group.items.map((skill) => `<span class="skill-chip">${escapeHtml(skill)}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".skills-grid [data-reveal]").forEach((element) => {
    revealObserver.observe(element);
  });

  const totalSkills = new Set(projects.flatMap((project) => project.tech)).size;

  if (projectCount) {
    projectCount.textContent = String(projects.length).padStart(2, "0");
  }

  if (techCount) {
    techCount.textContent = String(totalSkills).padStart(2, "0");
  }
}

async function fetchProjects() {
  const response = await fetch(`https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=100`, {
    headers: {
      Accept: "application/vnd.github+json",
    },
  });

  if (!response.ok) {
    throw new Error("Falha ao carregar os repositórios do GitHub.");
  }

  const repos = await response.json();

  const filteredRepos = pickFeaturedRepos(repos);

  const projects = await Promise.all(
    filteredRepos.map(async (repo) => {
      try {
        const languagesResponse = await fetch(repo.languages_url, {
          headers: {
            Accept: "application/vnd.github+json",
          },
        });

        const languageMap = languagesResponse.ok ? await languagesResponse.json() : {};
        return mapRepoToProject(repo, Object.keys(languageMap));
      } catch {
        return mapRepoToProject(repo, repo.language ? [repo.language] : []);
      }
    })
  );

  return projects;
}

async function initPortfolio() {
  try {
    const projects = await fetchProjects();
    renderProjects(projects);
    renderSkills(projects);
  } catch (error) {
    renderProjects(fallbackProjects);
    renderSkills(fallbackProjects);

    if (formStatus) {
      formStatus.textContent = "Projetos carregados a partir de um conjunto de fallback local.";
    }
  }
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(`Contato pelo portfólio - ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`
    );

    window.location.href = `mailto:arthursilvaramos9@gmail.com?subject=${subject}&body=${body}`;

    if (formStatus) {
      formStatus.textContent = "Seu aplicativo de e-mail foi aberto com a mensagem preenchida.";
    }

    form.reset();
  });
}

initPortfolio();