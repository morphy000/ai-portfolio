export type Lang = "ru" | "en";

export type ProjectId =
  | "onomasticon"
  | "wbleakguard"
  | "argus"
  | "hemoday"
  | "nearu";

export interface ProjectCase {
  id: ProjectId;
  name: string;
  tagline: string;
  facts: string[];
  stack: string[];
  preview: {
    src: string;
    alt: string;
  };
  link?: {
    label: string;
    href: string;
  };
}

export interface SecondaryItem {
  title: string;
  summary: string;
  stack: string[];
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
  };
  systems: {
    heading: string;
    expandLabel: string;
    cases: ProjectCase[];
  };
  scope: {
    heading: string;
    items: SecondaryItem[];
  };
  experience: {
    heading: string;
    totalLabel: string;
    items: ExperienceItem[];
    stackHeading: string;
    clusters: StackCluster[];
    workFormatTitle: string;
    workFormatLine: string;
  };
  contact: {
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
      headlineLine1: "Инженер AI-систем",
      headlineLine2: "и автоматизации.",
      subtext:
        "LLM-сервисы, Python-автоматизация и веб-инструменты от архитектуры до продакшена.",
      cta: "Смотреть системы",
    },
    systems: {
      heading: "Ключевые IT-продукты",
      expandLabel: "Увеличить",
      cases: [
        {
          id: "onomasticon",
          name: "Ономастикон",
          tagline: "Доказательная AI-система для Еврейского музея",
          facts: [
            "Единое ядро на FastAPI: Telegram-бот, веб-чат и панель модерации.",
            "5-ступенчатый поиск по 4 источникам с проверкой evidence_id и защитой от prompt-injection.",
            "Eval-сьют на 100 сценариев, A/B-тесты GigaChat / LLM и автотесты pytest.",
          ],
          stack: ["Python", "FastAPI", "SQLite", "GigaChat / LLM", "pytest", "Docker"],
          preview: {
            src: "/projects/onomasticon.jpg",
            alt: "Ономастикон — интерфейс AI-системы",
          },
          link: {
            label: "@onomasticon_museum_bot",
            href: LINKS.onomasticonBot,
          },
        },
        {
          id: "wbleakguard",
          name: "WB LeakGuard",
          tagline: "Автопилот защиты маржи и рекламы Wildberries",
          facts: [
            "Робот цен пересчитывает маржу с учётом отмен и логистики и не пускает цену ниже безубытка.",
            "Робот рекламы ставит сливающие кампании на паузу через WB Advert API с алертом в Telegram.",
            "Режим DRY_RUN и жёсткие guardrails перед боевым запуском.",
          ],
          stack: ["Python", "asyncio", "Wildberries API", "WB Advert API", "SQLite", "Telegram"],
          preview: {
            src: "/projects/wbleakguard.jpg",
            alt: "WB LeakGuard — панель контроля маржи и рекламы",
          },
        },
        {
          id: "argus",
          name: "ARGUS",
          tagline: "Веб-платформа B2B-лидогенерации на базе AI-агента",
          facts: [
            "Превращает короткий клиентский бриф в структурированную базу верифицированных компаний и ЛПР.",
            "Фронтенд на React 19 + TypeScript и серверный шлюз Express.js для оркестрации CLI-агента.",
            "Автоматическая фильтрация дублей и скоринг кандидатов по критериям брифа.",
          ],
          stack: ["React 19", "TypeScript", "Tailwind CSS", "Express.js", "CLI AI Agent"],
          preview: {
            src: "/projects/argus.png",
            alt: "ARGUS — платформа B2B-лидогенерации",
          },
        },
        {
          id: "hemoday",
          name: "HemoDay",
          tagline: "Мобильный трекер гемоглобина и анализов крови",
          facts: [
            "Приложение для реципиентов крови: учёт показателей, динамика гемоглобина и история анализов.",
            "Кроссплатформенный клиент на Flutter / Dart с бэкендом на Supabase (Auth, PostgreSQL, Storage).",
            "Открытый исходный код доступен в публичном репозитории на GitHub.",
          ],
          stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "REST API"],
          preview: {
            src: "/projects/hemoday.png",
            alt: "HemoDay — мобильный трекер гемоглобина",
          },
          link: {
            label: "github.com/morphy000/HemoDay",
            href: LINKS.hemodayRepo,
          },
        },
        {
          id: "nearu",
          name: "Nearu",
          tagline: "Геолокационное мобильное приложение",
          facts: [
            "Карта и радар ближайших точек, событий и активности пользователей поблизости.",
            "Кроссплатформенный интерфейс на Flutter / Dart и синхронизация данных через Supabase.",
            "Рабочий прототип с геопоиском по радиусу и лентой локаций в реальном времени.",
          ],
          stack: ["Flutter", "Dart", "Supabase", "Geolocation", "PostgreSQL"],
          preview: {
            src: "/projects/nearu.png",
            alt: "Nearu — геолокационное мобильное приложение",
          },
        },
      ],
    },
    scope: {
      heading: "Инженерный ствол",
      items: [
        {
          title: "Telegram-пайплайны и n8n",
          summary:
            "Сбор и LLM-квалификация заявок с очередями на asyncio, передачей в CRM и ботами на aiogram v3.",
          stack: ["aiogram v3", "Telethon", "asyncio", "n8n", "PostgreSQL"],
        },
        {
          title: "B2B-парсинг 2ГИС и Яндекс Карт",
          summary:
            "Сбор и нормализация баз организаций по бизнес-признакам в структурированный формат.",
          stack: ["Python", "Playwright", "httpx", "SQLite"],
        },
        {
          title: "AI-инструменты, MCP и скиллы",
          summary:
            "Библиотека агентских скиллов и пайплайнов (Claude Code / Cursor / MCP) и Chrome-расширения.",
          stack: ["MCP", "Prompt Evals", "Chrome API", "TypeScript"],
        },
        {
          title: "GameDev и 3D-прототипирование",
          summary:
            "Кооп-мультиплеер на C# / Java libGDX, механики в Roblox (Luau) и 3D-пайплайны в Blender.",
          stack: ["C#", "Java libGDX", "Luau", "Blender"],
        },
      ],
    },
    experience: {
      heading: "Корни и опыт",
      totalLabel: "Коммерческий стаж: 2 года 3 месяца",
      items: [
        {
          period: "Август 2025 — сейчас",
          duration: "1 год 5 месяцев",
          role: "AI-разработчик / Python-разработчик",
          company: "Проектная деятельность / Фриланс",
          highlights: [
            "Доказательные AI-системы, RAG-пайплайны, eval-сьюты и автопилоты под Wildberries API.",
            "Веб- и мобильные продукты на FastAPI, Next.js / React и Flutter + Supabase.",
          ],
        },
        {
          period: "Октябрь 2024 — Июль 2025",
          duration: "10 месяцев",
          role: "Python-разработчик / AI & Automation Engineer",
          company: "IT-TED Digital",
          highlights: [
            "Backend-автоматизация, Telegram-боты, парсинг и интеграции LLM API в бизнес-процессы.",
          ],
        },
      ],
      stackHeading: "Стек",
      clusters: [
        {
          title: "AI & LLM",
          items: [
            "OpenAI / Anthropic / Gemini / GigaChat",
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
          title: "Data & Delivery",
          items: [
            "PostgreSQL · SQLite · Supabase",
            "React · TypeScript · Next.js",
            "Flutter / Dart",
            "Docker · pytest · Git · Vercel",
          ],
        },
      ],
      workFormatTitle: "Формат сотрудничества",
      workFormatLine: "Москва (МСК, UTC+3) · Удалённо, гибрид обсуждаемо",
    },
    contact: {
      heading: "Связаться со мной",
      subtext:
        "Открыт к ролям AI Engineer, Python-разработчика и AI Product Builder. Быстрее всего отвечаю в Telegram.",
      copyTelegram: "Скопировать @morphy_prod",
      copied: "Скопировано",
      openTelegram: "Написать в Telegram",
      openGithub: "GitHub",
      openResume: "Резюме на hh.ru",
      footerNote: "Дмитрий · 2026",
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
      headlineLine1: "AI Systems &",
      headlineLine2: "Automation Engineer.",
      subtext:
        "LLM services, Python automation, and focused web tools from architecture to production.",
      cta: "View systems",
    },
    systems: {
      heading: "Flagship IT Products",
      expandLabel: "Expand",
      cases: [
        {
          id: "onomasticon",
          name: "Onomasticon",
          tagline: "Evidence-grounded AI system for the Jewish Museum",
          facts: [
            "Unified FastAPI backend serving a Telegram bot, web chat, and moderation panel.",
            "5-stage search across 4 sources with evidence_id grounding and prompt-injection guard.",
            "100-scenario eval suite, GigaChat / LLM A/B tests, and pytest automation.",
          ],
          stack: ["Python", "FastAPI", "SQLite", "GigaChat / LLM", "pytest", "Docker"],
          preview: {
            src: "/projects/onomasticon.jpg",
            alt: "Onomasticon AI research interface",
          },
          link: {
            label: "@onomasticon_museum_bot",
            href: LINKS.onomasticonBot,
          },
        },
        {
          id: "wbleakguard",
          name: "WB LeakGuard",
          tagline: "Wildberries margin and ad-spend autopilot",
          facts: [
            "Pricer robot recalculates margin with returns/logistics and enforces a break-even floor.",
            "Ads robot pauses draining campaigns via WB Advert API with instant Telegram alerts.",
            "Mandatory DRY_RUN simulation and strict step guardrails before live runs.",
          ],
          stack: ["Python", "asyncio", "Wildberries API", "WB Advert API", "SQLite", "Telegram"],
          preview: {
            src: "/projects/wbleakguard.jpg",
            alt: "WB LeakGuard autopilot dashboard",
          },
        },
        {
          id: "argus",
          name: "ARGUS",
          tagline: "AI-agent B2B lead generation platform",
          facts: [
            "Turns a short client brief into a structured list of verified companies and decision-makers.",
            "React 19 + TypeScript frontend and Express.js gateway orchestrating a CLI AI agent.",
            "Automated deduplication and brief-fit scoring inside a single workflow.",
          ],
          stack: ["React 19", "TypeScript", "Tailwind CSS", "Express.js", "CLI AI Agent"],
          preview: {
            src: "/projects/argus.png",
            alt: "ARGUS B2B lead platform",
          },
        },
        {
          id: "hemoday",
          name: "HemoDay",
          tagline: "Mobile hemoglobin and blood-work tracker",
          facts: [
            "Built for blood recipients to track hemoglobin trends, lab history, and key health records.",
            "Cross-platform Flutter / Dart client backed by Supabase Auth, PostgreSQL, and Storage.",
            "Open-source codebase available in a public GitHub repository.",
          ],
          stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "REST API"],
          preview: {
            src: "/projects/hemoday.png",
            alt: "HemoDay mobile hemoglobin tracker",
          },
          link: {
            label: "github.com/morphy000/HemoDay",
            href: LINKS.hemodayRepo,
          },
        },
        {
          id: "nearu",
          name: "Nearu",
          tagline: "Geolocation mobile app",
          facts: [
            "Proximity radar and live feed of nearby places and local events.",
            "Cross-platform Flutter / Dart client synced with a Supabase backend.",
            "Working prototype with radius-based GPS discovery and real-time location feed.",
          ],
          stack: ["Flutter", "Dart", "Supabase", "Geolocation", "PostgreSQL"],
          preview: {
            src: "/projects/nearu.png",
            alt: "Nearu geolocation mobile app",
          },
        },
      ],
    },
    scope: {
      heading: "Engineering Trunk",
      items: [
        {
          title: "Telegram Pipelines & n8n",
          summary:
            "Async lead ingestion and LLM qualification with asyncio queues, CRM webhooks, and aiogram v3 bots.",
          stack: ["aiogram v3", "Telethon", "asyncio", "n8n", "PostgreSQL"],
        },
        {
          title: "B2B Scraping (2GIS & Yandex Maps)",
          summary:
            "Structured organization collection and filtering by business signals for outbound teams.",
          stack: ["Python", "Playwright", "httpx", "SQLite"],
        },
        {
          title: "AI Tooling, MCP & Skills",
          summary:
            "Custom agent skills and workflows (Claude Code / Cursor / MCP) plus Chrome extensions.",
          stack: ["MCP", "Prompt Evals", "Chrome API", "TypeScript"],
        },
        {
          title: "GameDev & 3D Prototyping",
          summary:
            "Co-op multiplayer in C# / Java libGDX, Roblox Luau systems, and Blender 3D pipelines.",
          stack: ["C#", "Java libGDX", "Luau", "Blender"],
        },
      ],
    },
    experience: {
      heading: "Roots & Experience",
      totalLabel: "Commercial experience: 2 years 3 months",
      items: [
        {
          period: "Aug 2025 — Present",
          duration: "1 yr 5 mo",
          role: "AI Engineer / Python Developer",
          company: "Independent Projects / Freelance",
          highlights: [
            "Grounded AI systems, RAG pipelines, eval suites, and Wildberries API autopilots.",
            "Web and mobile products using FastAPI, Next.js / React, and Flutter + Supabase.",
          ],
        },
        {
          period: "Oct 2024 — Jul 2025",
          duration: "10 mo",
          role: "Python Developer / AI & Automation Engineer",
          company: "IT-TED Digital",
          highlights: [
            "Backend automation, Telegram bots, scraping, and LLM API integrations for production workflows.",
          ],
        },
      ],
      stackHeading: "Stack",
      clusters: [
        {
          title: "AI & LLM",
          items: [
            "OpenAI / Anthropic / Gemini / GigaChat",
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
          title: "Data & Delivery",
          items: [
            "PostgreSQL · SQLite · Supabase",
            "React · TypeScript · Next.js",
            "Flutter / Dart",
            "Docker · pytest · Git · Vercel",
          ],
        },
      ],
      workFormatTitle: "Availability",
      workFormatLine: "Moscow (UTC+3) · Remote, hybrid open",
    },
    contact: {
      heading: "Get in touch",
      subtext:
        "Open to AI Engineer, Python Developer, and AI Product Builder roles. Fastest response on Telegram.",
      copyTelegram: "Copy @morphy_prod",
      copied: "Copied",
      openTelegram: "Message on Telegram",
      openGithub: "GitHub",
      openResume: "hh.ru Resume",
      footerNote: "Dmitry · 2026",
    },
  },
};
