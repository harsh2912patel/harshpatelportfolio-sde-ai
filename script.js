const projectDetails = {
  aegis: {
    meta: 'AI SYSTEMS · TEAM PROJECT · GOOGLE CLOUD AI PARTNER CATALYST HACKATHON',
    title: 'Aegis Budget Guardian',
    summary: 'A cost-monitoring and self-healing layer for LLM agents, built around the idea that useful AI systems need observability and a way to stop runaway sessions.',
    overview: 'Co-built a FastAPI backend that uses the Gemini API for reasoning. The project tracks cost velocity ($/min) and an output-quality score per session, and uses Datadog monitors to trigger a workflow intended to stop runaway sessions. I also helped debug a backend logic issue that was blocking integration under a tight deadline.',
    focus: ['LLM session cost and quality signals', 'Monitoring and alert-triggered workflow design', 'Backend integration and debugging', 'Observability with Datadog dashboards'],
    stack: ['Python', 'FastAPI', 'Gemini API', 'Datadog'],
    status: 'Team project. Use the repository for implementation details; add a demo and measured test results when ready.',
    link: 'https://github.com/harsh2912patel/aegis-',
    linkLabel: 'Open repository'
  },
  veridian: {
    meta: 'AI AGENTS · IN PROGRESS',
    title: 'Veridian — Eco-Reasoning Agent',
    summary: 'A multi-agent system in development to audit supply-chain carbon emissions with a structured workflow and external emissions factors.',
    overview: 'Designed around a LangGraph state graph, with prompts optimized using DSPy. DeepSeek-R1 runs locally through Ollama, and the Climatiq API supplies emissions factors. A REST API for the system has also been designed and documented from scratch.',
    focus: ['Stateful multi-agent orchestration', 'Prompt optimization with DSPy', 'Local model integration through Ollama', 'API contracts and emissions-data integration'],
    stack: ['Python', 'LangGraph', 'DSPy', 'DeepSeek-R1', 'Ollama', 'Climatiq API', 'REST APIs'],
    status: 'In progress. Architecture and scope are described from the resume; no live demo is claimed here.',
    link: 'https://github.com/harsh2912patel',
    linkLabel: 'Visit GitHub profile'
  },
  tfc: {
    meta: 'BACKEND · DATA PIPELINES',
    title: 'The Financial Chronicle',
    summary: 'An AI-powered financial SaaS platform with live market-data pipelines.',
    overview: 'Integrated the Polygon.io market-data API with background job queues to ingest and process live data. The project is a useful place to demonstrate how external API responses move through asynchronous processing and into an application workflow.',
    focus: ['External market-data API integration', 'Background jobs and asynchronous ingestion', 'Data-processing workflow design', 'Documenting reliability and error-handling decisions'],
    stack: ['Node.js', 'Polygon.io API', 'Background job queues'],
    status: 'Project details are based on the current resume. Add the repository URL, architecture, screenshots, and measured behavior before treating this as a complete case study.',
    link: 'https://github.com/harsh2912patel',
    linkLabel: 'Visit GitHub profile'
  },
  finet: {
    meta: 'FULL-STACK · TEAM PROJECT',
    title: 'FINET — Personal Finance Platform',
    summary: 'A personal finance platform built with a TypeScript/Next.js frontend and a PostgreSQL data layer.',
    overview: 'Co-built the application and collaborated with a teammate using Git and GitHub for version control. This project demonstrates experience across a modern web frontend, relational data storage, and team-based development.',
    focus: ['TypeScript and Next.js application structure', 'PostgreSQL data layer', 'Collaborative version control with Git/GitHub', 'Documenting core user flows and database design'],
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Git', 'GitHub'],
    status: 'Team project. Add screenshots and clarify your individual contribution in the repository README.',
    link: 'https://github.com/harsh2912patel/FINET',
    linkLabel: 'Open repository'
  }
};

const filterButtons = [...document.querySelectorAll('.filter-btn')];
const projectCards = [...document.querySelectorAll('.project-card')];
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    projectCards.forEach(card => {
      const categories = (card.dataset.category || '').split(' ');
      card.classList.toggle('is-hidden', filter !== 'all' && !categories.includes(filter));
    });
  });
});

const dialog = document.querySelector('#caseDialog');
const dialogTitle = document.querySelector('#dialogTitle');
const dialogMeta = document.querySelector('#dialogMeta');
const dialogSummary = document.querySelector('#dialogSummary');
const dialogOverview = document.querySelector('#dialogOverview');
const dialogFocus = document.querySelector('#dialogFocus');
const dialogStack = document.querySelector('#dialogStack');
const dialogStatus = document.querySelector('#dialogStatus');
const dialogLink = document.querySelector('#dialogLink');

document.querySelectorAll('.case-study-btn').forEach(button => {
  button.addEventListener('click', () => {
    const project = projectDetails[button.dataset.project];
    if (!project) return;
    dialogMeta.textContent = project.meta;
    dialogTitle.textContent = project.title;
    dialogSummary.textContent = project.summary;
    dialogOverview.textContent = project.overview;
    dialogFocus.replaceChildren(...project.focus.map(item => {
      const li = document.createElement('li'); li.textContent = item; return li;
    }));
    dialogStack.replaceChildren(...project.stack.map(item => {
      const tag = document.createElement('span'); tag.textContent = item; return tag;
    }));
    dialogStatus.textContent = project.status;
    dialogLink.href = project.link;
    dialogLink.innerHTML = `${project.linkLabel} <span aria-hidden="true">↗</span>`;
    dialog.showModal();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

document.querySelector('.menu-toggle').addEventListener('click', event => {
  const button = event.currentTarget;
  const nav = document.querySelector('.nav-links');
  const open = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
    document.querySelector('.nav-links').classList.remove('open');
  });
});
document.querySelector('#year').textContent = new Date().getFullYear();
