export type Lang = "ru" | "en";

export type ProjectId = "onomasticon" | "wbleakguard" | "argus" | "hemoday";

export interface ProjectCase {
  id: ProjectId;
  index: string;
  name: string;
  tagline: string;
  role: string;
  domain: string;
  problem: string;
  architecture: string[];
  proof: string;
  stack: string[];
  link?: {
    label: string;
    href: string;
  };
}

export interface SecondaryItem {
  code: string;
  title: string;
  summary: string;
  stack: string[];
  span: "wide" | "narrow";
  surface: "dots" | "radial" | "plain" | "hatch";
}

export interface ExperienceItem {
  period: string;
  duration: string;
  role: string;
  company: string;
  highlights: string[];
}

export interface StackCluster {
  title: string;
  items: string[];
}

export interface PortfolioCopy {
  nav: {
    brand: string;
    links: { label: string; href: string }[];
    cta: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    subtext: string;
    cta: string;
    metaLeft: string;
    metaRight: string;
  };
  systems: {
    eyebrow: string;
    heading: string;
    lead: string;
    problemLabel: string;
    archLabel: string;
    proofLabel: string;
    cases: ProjectCase[];
  };
  scope: {
    heading: string;
    lead: string;
    items: SecondaryItem[];
  };
  experience: {
    heading: string;
    totalLabel: string;
    items: ExperienceItem[];
    stackHeading: string;
    clusters: StackCluster[];
    workFormatTitle: string;
    workFormatLines: string[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtext: string;
    copyTelegram: string;
    copied: string;
    openTelegram: string;
    openGithub: string;
    openResume: string;
    footerNote: string;
  };
}

export const LINKS = {
  telegram: "https://t.me/morphy_prod",
  telegramHandle: "@morphy_prod",
  github: "https://github.com/morphy000",
  hemodayRepo: "https://github.com/morphy000/HemoDay",
  onomasticonBot: "https://t.me/onomasticon_museum_bot",
  hhResume: "https://hh.ru/resume/2b95a47dff1165d2a60039ed1f7a3979303433",
};

export const PORTFOLIO_COPY: Record<Lang, PortfolioCopy> = {
  ru: {
    nav: {
      brand: "DMITRY",
      links: [
        { label: "Системы", href: "#systems" },
        { label: "Направления", href: "#scope" },
        { label: "Опыт", href: "#experience" },
        { label: "Контакты", href: "#contact" },
      ],
      cta: "Telegram",
    },
    hero: {
      headlineLine1: "Инженер AI-систем.",
      headlineLine2: "Автоматизация без шума.",
      subtext:
        "Проектирую доказательные LLM-сервисы, автономных Python-роботов и веб-инструменты от архитектуры до продакшена.",
      cta: "Смотреть системы",
      metaLeft: "МОСКВА · UTC+3 · REMOTE / HYBRID",
      metaRight: "PYTHON · FASTAPI · LLM · NEXT.JS",
    },
    systems: {
      eyebrow: "SELECTED SYSTEMS · 01–04",
      heading: "Ключевые IT-продукты",
      lead: "Четыре реальные системы с проверяемой архитектурой. Выберите проект, чтобы разобрать логику работы.",
      problemLabel: "Задача",
      archLabel: "Архитектура",
      proofLabel: "Проверка и результат",
      cases: [
        {
          id: "onomasticon",
          index: "01",
          name: "Ономастикон",
          tagline: "Доказательная AI-система для Еврейского музея",
          role: "Full-cycle AI & Backend Engineer",
          domain: "RAG · Verification · Museum Archive",
          problem:
            "Нужен диалоговый AI-исследователь семейной истории имён XX века, который опирается строго на 4 научных источника, не выдумывает факты и аккуратно собирает истории в архив.",
          architecture: [
            "Единое ядро на FastAPI для Telegram-бота (Webhook / Polling), веб-чата (WCAG 2.2 AA) и панели модерации.",
            "5-ступенчатый поиск по корпусу: Unicode NFC, триграммный индекс, запрет ложной транзитивности, привязка к evidence_id.",
            "LLM-шлюз с защитой от prompt-injection, конечный автомат интервью (FSM) и экспорт карточек в PDF / TXT.",
          ],
          proof:
            "Собран eval-сьют на 100 сценариев (70 train + 30 закрытых приёмочных), A/B-тесты GigaChat / LLM и автотесты pytest T01–T15.",
          stack: [
            "Python",
            "FastAPI",
            "SQLite",
            "GigaChat / LLM",
            "Telegram API",
            "pytest",
            "Docker",
            "CI",
          ],
          link: {
            label: "@onomasticon_museum_bot",
            href: LINKS.onomasticonBot,
          },
        },
        {
          id: "wbleakguard",
          index: "02",
          name: "WB LeakGuard",
          tagline: "Автопилот защиты маржи и рекламы Wildberries",
          role: "Архитектура и разработка",
          domain: "E-com Automation · Guardrails",
          problem:
            "Селлеры Wildberries теряют прибыль, когда цена пробивает точку безубыточности из-за отмен и логистики, либо реклама крутится на неготовой карточке с высоким ДРР.",
          architecture: [
            "Модульный движок роботов на asyncio с обязательным режимом DRY_RUN для безопасной проверки перед боевым запуском.",
            "Pricer Robot пересчитывает маржу с учётом отмен и логистики и обновляет цену с жёсткими guardrails (лимит шага, запрет ниже безубытка).",
            "Ads Robot отслеживает ДРР и готовность карточки (фото, описание), ставит сливающие кампании на паузу через WB Advert API и шлёт алерт в Telegram.",
          ],
          proof:
            "Автоматический контроль маржинальности и рекламного бюджета по расписанию без ручного мониторинга карточек.",
          stack: [
            "Python",
            "asyncio",
            "Wildberries API",
            "WB Advert API",
            "SQLite",
            "AI Copilot",
            "Telegram",
          ],
        },
        {
          id: "argus",
          index: "03",
          name: "ARGUS",
          tagline: "Веб-платформа B2B-лидогенерации на базе AI-агента",
          role: "Full-Stack / AI Product Builder",
          domain: "Agent Orchestration · B2B",
          problem:
            "Убрать ручной поиск B2B-клиентов и ЛПР по открытым источникам — превратить короткий текстовый бриф в структурированный список проверенных компаний.",
          architecture: [
            "Интерактивный фронтенд на React 19 + TypeScript + Tailwind CSS для постановки брифа и фильтрации выдачи.",
            "Серверный шлюз на Express.js, оркестрирующий CLI AI-агента по этапам поиска, верификации и скоринга.",
            "Отделение сырой выдачи от проверенных карточек компаний с критериями соответствия брифу.",
          ],
          proof:
            "Полный цикл от ввода клиентского брифа в браузере до структурированной базы B2B-лидов в одном интерфейсе.",
          stack: [
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "Vite",
            "Express.js",
            "CLI AI Agent",
          ],
        },
        {
          id: "hemoday",
          index: "04",
          name: "HemoDay & Nearu",
          tagline: "Мобильные приложения на Flutter и Supabase",
          role: "Mobile & Backend Developer",
          domain: "Cross-Platform · Supabase",
          problem:
            "Довести мобильные продукты от идеи до рабочего кроссплатформенного клиента с надёжной авторизацией, базой данных и файловым хранилищем.",
          architecture: [
            "Кроссплатформенный интерфейс на Flutter / Dart с чистой структурой экранов и состояний.",
            "Бэкенд на Supabase: аутентификация, реляционная схема PostgreSQL, политики доступа и Storage.",
            "Геолокационный слой для Nearu и специализированные сценарии учёта для реципиентов крови в HemoDay.",
          ],
          proof:
            "Открытый исходный код HemoDay на GitHub и рабочий прототип геолокационного приложения Nearu.",
          stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Auth", "REST API"],
          link: {
            label: "github.com/morphy000/HemoDay",
            href: LINKS.hemodayRepo,
          },
        },
      ],
    },
    scope: {
      heading: "Дополнительный инженерный контур",
      lead: "Инструменты и пайплайны, которые я регулярно собираю вокруг основных продуктов.",
      items: [
        {
          code: "SYS / A",
          title: "Telegram-пайплайны и n8n-интеграции",
          summary:
            "Асинхронный сбор и LLM-квалификация заявок с очередями на asyncio, дедупликацией и передачей в CRM / Google Sheets через вебхуки. Мультиязычные боты подписок на aiogram v3 + aiosqlite.",
          stack: ["aiogram v3", "Telethon", "asyncio", "n8n", "PostgreSQL"],
          span: "wide",
          surface: "dots",
        },
        {
          code: "SYS / B",
          title: "B2B-парсинг 2ГИС и Яндекс Карт",
          summary:
            "Сбор и нормализация баз организаций с фильтрацией по бизнес-признакам и выгрузкой в структурированный формат для отделов продаж.",
          stack: ["Python", "Playwright", "httpx", "SQLite"],
          span: "narrow",
          surface: "radial",
        },
        {
          code: "SYS / C",
          title: "AI-инструменты, MCP и скиллы",
          summary:
            "Собственная библиотека агентских скиллов и рабочих пайплайнов (Antigravity / Claude Code / Cursor / MCP), Chrome-расширение и видео-конвейер проверки рендеров.",
          stack: ["MCP", "Prompt Evals", "Chrome API", "TypeScript"],
          span: "narrow",
          surface: "hatch",
        },
        {
          code: "SYS / D",
          title: "GameDev и 3D-прототипирование",
          summary:
            "Кооп-мультиплеер (C# / Java libGDX — форк Shattered Pixel Dungeon), скрипты и механики в Roblox (Luau), 3D-пайплайны в Blender.",
          stack: ["C#", "Java libGDX", "Luau", "Blender"],
          span: "wide",
          surface: "plain",
        },
      ],
    },
    experience: {
      heading: "Опыт работы",
      totalLabel: "Общий коммерческий стаж: 2 года 3 месяца",
      items: [
        {
          period: "Август 2025 — сейчас",
          duration: "1 год 5 месяцев",
          role: "AI-разработчик / Python-разработчик",
          company: "Проектная деятельность / Фриланс",
          highlights: [
            "Проектирование и запуск доказательных AI-систем, RAG-пайплайнов и eval-сьютов под требования заказчиков.",
            "Разработка автопилотов и аналитики для маркетплейсов (Wildberries API, WB Advert API, юнит-экономика).",
            "Сборка веб- и мобильных продуктов (FastAPI, Next.js / React, Flutter + Supabase).",
          ],
        },
        {
          period: "Октябрь 2024 — Июль 2025",
          duration: "10 месяцев",
          role: "Python-разработчик / AI & Automation Engineer",
          company: "IT-TED Digital",
          highlights: [
            "Разработка backend-сервисов автоматизации, Telegram-ботов и пайплайнов сбора и обработки данных.",
            "Интеграция LLM API, вебхуков и внешних сервисов в рабочие бизнес-процессы.",
          ],
        },
      ],
      stackHeading: "Технологический стек",
      clusters: [
        {
          title: "AI & LLM Engineering",
          items: [
            "OpenAI / Anthropic / Gemini / GigaChat API",
            "RAG & Evidence Grounding",
            "Eval Suites & A/B Prompts",
            "MCP · Cursor · Claude Code",
          ],
        },
        {
          title: "Backend & Automation",
          items: [
            "Python 3.10–3.12 · asyncio",
            "FastAPI · REST · Webhooks",
            "aiogram v3 · Telethon · Playwright",
            "Wildberries API · n8n",
          ],
        },
        {
          title: "Data, Frontend & Delivery",
          items: [
            "PostgreSQL · SQLite · Supabase",
            "React · TypeScript · Next.js · Tailwind",
            "Flutter / Dart",
            "Docker · pytest · Git · Vercel",
          ],
        },
      ],
      workFormatTitle: "Формат сотрудничества",
      workFormatLines: [
        "Москва (МСК, UTC+3) · Удалённо, гибрид обсуждаемо",
        "Оформление: ИП · Самозанятость · ГПХ · ТК РФ",
      ],
    },
    contact: {
      eyebrow: "DIRECT CHANNEL",
      heading: "Обсудить задачу или роль в команде",
      subtext:
        "Открыт к позициям AI Engineer, Python Automation Engineer и AI Product Builder. Быстрее всего отвечаю в Telegram.",
      copyTelegram: "Скопировать @morphy_prod",
      copied: "Скопировано в буфер",
      openTelegram: "Написать в Telegram",
      openGithub: "GitHub",
      openResume: "Резюме на hh.ru",
      footerNote: "Дмитрий · AI & Python Engineering · 2026",
    },
  },
  en: {
    nav: {
      brand: "DMITRY",
      links: [
        { label: "Systems", href: "#systems" },
        { label: "Scope", href: "#scope" },
        { label: "Experience", href: "#experience" },
        { label: "Contact", href: "#contact" },
      ],
      cta: "Telegram",
    },
    hero: {
      headlineLine1: "AI Systems Engineer.",
      headlineLine2: "Automation without noise.",
      subtext:
        "I build evidence-grounded LLM services, autonomous Python workflows, and focused web tools from architecture to production.",
      cta: "Inspect systems",
      metaLeft: "MOSCOW · UTC+3 · REMOTE / HYBRID",
      metaRight: "PYTHON · FASTAPI · LLM · NEXT.JS",
    },
    systems: {
      eyebrow: "SELECTED SYSTEMS · 01–04",
      heading: "Flagship IT Products",
      lead: "Four shipped systems with verifiable architecture. Select any project to inspect its runtime flow.",
      problemLabel: "Problem",
      archLabel: "Architecture",
      proofLabel: "Verification & Outcome",
      cases: [
        {
          id: "onomasticon",
          index: "01",
          name: "Onomasticon",
          tagline: "Evidence-grounded AI research system for the Jewish Museum",
          role: "Full-cycle AI & Backend Engineer",
          domain: "RAG · Verification · Museum Archive",
          problem:
            "Build a conversational AI researcher for 20th-century family name history grounded strictly in 4 scholarly sources with zero hallucinated claims.",
          architecture: [
            "Single FastAPI backend serving a Telegram bot (Webhook / Polling), WCAG 2.2 AA web chat, and museum moderation panel.",
            "5-stage corpus retrieval: Unicode NFC normalization, trigram index, anti-false-transitivity gate, and mandatory evidence_id citations.",
            "LLM gateway with prompt-injection guard, interview FSM, and structured PDF / TXT card export.",
          ],
          proof:
            "100-scenario automated eval suite (70 train + 30 holdout), GigaChat / LLM A/B runs, and pytest T01–T15 suite.",
          stack: [
            "Python",
            "FastAPI",
            "SQLite",
            "GigaChat / LLM",
            "Telegram API",
            "pytest",
            "Docker",
            "CI",
          ],
          link: {
            label: "@onomasticon_museum_bot",
            href: LINKS.onomasticonBot,
          },
        },
        {
          id: "wbleakguard",
          index: "02",
          name: "WB LeakGuard",
          tagline: "Wildberries margin and ad-spend autopilot",
          role: "Architecture & Engineering",
          domain: "E-com Automation · Guardrails",
          problem:
            "Marketplace sellers lose margin when prices drop below break-even after returns and logistics, or when ads run on unready listings with high DRR.",
          architecture: [
            "Modular asyncio robot engine with mandatory DRY_RUN simulation mode prior to live execution.",
            "Pricer Robot recalculates net margin with returns/logistics and updates prices under strict guardrails (max step cap, break-even floor).",
            "Ads Robot tracks DRR and card readiness (photos, copy), pauses draining campaigns via WB Advert API, and triggers Telegram alerts.",
          ],
          proof:
            "Scheduled automated margin protection and ad-spend guardrails replacing manual catalog checks.",
          stack: [
            "Python",
            "asyncio",
            "Wildberries API",
            "WB Advert API",
            "SQLite",
            "AI Copilot",
            "Telegram",
          ],
        },
        {
          id: "argus",
          index: "03",
          name: "ARGUS",
          tagline: "AI-agent driven B2B lead generation platform",
          role: "Full-Stack / AI Product Builder",
          domain: "Agent Orchestration · B2B",
          problem:
            "Eliminate manual B2B company and decision-maker research by turning a short client brief into a verified, scored target list.",
          architecture: [
            "Interactive React 19 + TypeScript + Tailwind frontend for brief configuration and structured lead review.",
            "Express.js server gateway orchestrating a CLI AI agent through discovery, verification, and brief-fit scoring.",
            "Clean separation between raw search candidates and verified company records.",
          ],
          proof:
            "End-to-end browser workflow from client brief input to structured B2B lead output.",
          stack: [
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "Vite",
            "Express.js",
            "CLI AI Agent",
          ],
        },
        {
          id: "hemoday",
          index: "04",
          name: "HemoDay & Nearu",
          tagline: "Cross-platform mobile apps with Flutter and Supabase",
          role: "Mobile & Backend Developer",
          domain: "Cross-Platform · Supabase",
          problem:
            "Ship mobile products from concept to cross-platform client with reliable auth, relational storage, and real-time backend workflows.",
          architecture: [
            "Cross-platform Flutter / Dart client with clean screen and state architecture.",
            "Supabase backend covering Auth, PostgreSQL schema, access rules, and file Storage.",
            "Geolocation workflow in Nearu and blood-recipient tracking flows in HemoDay.",
          ],
          proof:
            "Public HemoDay repository on GitHub and working Nearu geolocation prototype.",
          stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Auth", "REST API"],
          link: {
            label: "github.com/morphy000/HemoDay",
            href: LINKS.hemodayRepo,
          },
        },
      ],
    },
    scope: {
      heading: "Extended Engineering Scope",
      lead: "Supporting pipelines and tools I regularly build alongside flagship products.",
      items: [
        {
          code: "SYS / A",
          title: "Telegram Pipelines & n8n Integrations",
          summary:
            "Async lead ingestion and LLM qualification with asyncio queues, deduplication, and webhook sync to CRM / Google Sheets. Multilingual subscription bots on aiogram v3 + aiosqlite.",
          stack: ["aiogram v3", "Telethon", "asyncio", "n8n", "PostgreSQL"],
          span: "wide",
          surface: "dots",
        },
        {
          code: "SYS / B",
          title: "B2B Scraping (2GIS & Yandex Maps)",
          summary:
            "Structured organization collection and normalization with business-signal filters for outbound teams.",
          stack: ["Python", "Playwright", "httpx", "SQLite"],
          span: "narrow",
          surface: "radial",
        },
        {
          code: "SYS / C",
          title: "AI Tooling, MCP & Agent Skills",
          summary:
            "Custom library of agent skills and workflows (Antigravity / Claude Code / Cursor / MCP), Chrome extension, and automated media verification pipelines.",
          stack: ["MCP", "Prompt Evals", "Chrome API", "TypeScript"],
          span: "narrow",
          surface: "hatch",
        },
        {
          code: "SYS / D",
          title: "GameDev & 3D Prototyping",
          summary:
            "Co-op multiplayer engineering (C# / Java libGDX fork of Shattered Pixel Dungeon), Roblox Luau systems, and Blender 3D asset pipelines.",
          stack: ["C#", "Java libGDX", "Luau", "Blender"],
          span: "wide",
          surface: "plain",
        },
      ],
    },
    experience: {
      heading: "Experience",
      totalLabel: "Verified commercial experience: 2 years 3 months",
      items: [
        {
          period: "Aug 2025 — Present",
          duration: "1 yr 5 mo",
          role: "AI Engineer / Python Developer",
          company: "Independent Projects / Freelance",
          highlights: [
            "Designing and shipping grounded AI systems, RAG pipelines, and automated evaluation suites.",
            "Building marketplace autopilots and analytics (Wildberries API, WB Advert API, unit economics).",
            "Delivering web and mobile applications (FastAPI, Next.js / React, Flutter + Supabase).",
          ],
        },
        {
          period: "Oct 2024 — Jul 2025",
          duration: "10 mo",
          role: "Python Developer / AI & Automation Engineer",
          company: "IT-TED Digital",
          highlights: [
            "Built Python automation services, Telegram bots, and structured data pipelines.",
            "Integrated LLM APIs, webhooks, and external services into production business workflows.",
          ],
        },
      ],
      stackHeading: "Technical Stack",
      clusters: [
        {
          title: "AI & LLM Engineering",
          items: [
            "OpenAI / Anthropic / Gemini / GigaChat API",
            "RAG & Evidence Grounding",
            "Eval Suites & A/B Prompts",
            "MCP · Cursor · Claude Code",
          ],
        },
        {
          title: "Backend & Automation",
          items: [
            "Python 3.10–3.12 · asyncio",
            "FastAPI · REST · Webhooks",
            "aiogram v3 · Telethon · Playwright",
            "Wildberries API · n8n",
          ],
        },
        {
          title: "Data, Frontend & Delivery",
          items: [
            "PostgreSQL · SQLite · Supabase",
            "React · TypeScript · Next.js · Tailwind",
            "Flutter / Dart",
            "Docker · pytest · Git · Vercel",
          ],
        },
      ],
      workFormatTitle: "Availability",
      workFormatLines: [
        "Moscow (UTC+3) · Remote preferred, hybrid open",
        "Contract / Full-time · Technical English (docs & code)",
      ],
    },
    contact: {
      eyebrow: "DIRECT CHANNEL",
      heading: "Let's discuss a system or engineering role",
      subtext:
        "Open to AI Engineer, Python Automation, and AI Product Builder roles. Fastest response is on Telegram.",
      copyTelegram: "Copy @morphy_prod",
      copied: "Copied to clipboard",
      openTelegram: "Message on Telegram",
      openGithub: "GitHub",
      openResume: "hh.ru Resume",
      footerNote: "Dmitry · AI & Python Engineering · 2026",
    },
  },
};
