import { Cpu, Globe, Gamepad2, Microscope, Brain, ScanText, Server, Code, Cog, AppWindow, Database, Container, Sparkles } from 'lucide-react';

// Project images
import img1 from './assets/Untitled/1.png';
import TripPlaner1 from './assets/TripPlaner/Screenshot_from_2025-04-18_14-43-21.png';
import taxi1 from './assets/taxi/taxi.png';

export const LANGUAGES = ['en', 'fr'];

// Language-independent project data (links, images, icons)
const projectBase = {
  gallisa: { link: "https://app.gallisa.eu", featured: true, icon: Microscope },
  godGame: { link: "https://sidequestvr.com/app/41194/untitled-god-game", image: img1, featured: true, icon: Gamepad2 },
  tripPlaner: { link: "https://github.com/GuillaumeVernizeau/TripPlaner", image: TripPlaner1, icon: Globe },
  taxi: { link: "https://github.com/GuillaumeVernizeau/taxi", image: taxi1, icon: Cpu }
};

const en = {
  ui: {
    nav: { exp: "Exp", work: "Work", stack: "Stack", contact: "Contact" },
    switchLanguage: "Passer en français",
    badge: "Working at Keria",
    role: "AI Engineer & ",
    roleNowrap: "Full-Stack Developer",
    tagline: "Applied AI engineer. I build LLM, RAG and document-understanding systems that run in production, often on-premise under strict privacy constraints, and the full-stack applications around them.",
    viewProjects: "View Projects",
    downloadCv: "Download CV",
    cvFile: "/portfolio/cv_guillaume_vernizeau_en.pdf",
    cvDownloadName: "Guillaume_Vernizeau_CV_EN.pdf",
    terminal: {
      role: "AI & Full-Stack Engineer",
      relocation: "open",
      languages: ["French", "English"]
    },
    skills: "Skills",
    experience: "Experience",
    education: "Education",
    work: "Selected Work",
    current: "Current",
    status: "All Systems Operational"
  },

  experiences: [
    {
      title: "AI & Full-Stack Engineer",
      company: "Keria (formerly Cézam)",
      contract: "Permanent contract",
      location: "Bordeaux, France",
      period: "Aug 2025 — Present",
      current: true,
      description: [
        "Built a RAG system for long financial documents, running fully on-premise to satisfy banking-privacy constraints: hybrid search (BM25 + dense embeddings), HyDE and reverse-HyDE query expansion, cross-encoder reranking, and prompt/context engineering for long-context retrieval.",
        "Designed OCR and document-understanding pipelines for multi-layout PDFs, extracting structured and semi-structured data.",
        "Optimized GPU inference for latency, memory and batching, so on-premise LLM serving could hold up in production.",
        "Shipped the full-stack web applications that expose these AI pipelines to internal users: React/TypeScript frontend, NestJS backend with JWT auth, FastAPI services where Python was the right fit, MongoDB, MinIO (S3-compatible) object storage; deployed via Docker Compose on OVH with GitLab CI."
      ]
    },
    {
      title: "AI & Full-Stack Engineer",
      company: "Keria (formerly Cézam)",
      contract: "Apprenticeship, converted to a permanent role",
      location: "Bordeaux, France",
      period: "Sept 2023 — Aug 2025",
      description: [
        "Replaced a generic OCR with a specialized identity-document pipeline: preprocessing to detect the four corners of the card and flatten the perspective, followed by an OCR model fine-tuned for MRZ (Machine-Readable Zone) recognition, improving accuracy from 60% to 95%.",
        "Built the benchmarking tool we used to compare OCR performance across loan-document types and decide what to fix next.",
        "Added a bank-statement viewer that detects recurring transactions in the extracted data.",
        "Developed the AI team's internal tooling: pipeline visualizers, OCR-overlay document viewers, debugging interfaces, and metrics dashboards used daily by case analysts and AI engineers. Stack evolved from Flask backend to Node.js (JavaScript then TypeScript), with a React frontend and MongoDB throughout.",
        "Integrated AI-pipeline outputs into the main webapp: back-end routes and database persistence wiring model results into the product logic customers see."
      ]
    },
    {
      title: "Front-end Developer",
      company: "HealthMOV",
      contract: "Internship",
      location: "Dubai, UAE",
      period: "Apr 2023 — Sept 2023",
      description: [
        "Developed React (JavaScript) frontends with GraphQL for the customer portal and internal back-office tools, styled with Bootstrap and Material-UI.",
        "Gathered requirements from internal teams for back-office features, then built the UI and GraphQL queries behind them.",
        "Collaborated with back-end developers to define and integrate new GraphQL schema and resolvers required by front-end features."
      ]
    },
    {
      title: "Unity Developer",
      company: "Fractal Systems",
      contract: "Internship",
      location: "Dubai, UAE",
      period: "Sept 2021 — Dec 2021",
      description: [
        "Developed a minigame in Unity (C#) as part of an interactive-application project."
      ]
    }
  ],

  education: [
    {
      degree: "MSc Computer Science",
      specialization: "Specialization in Software Architecture",
      school: "Epitech",
      location: "Bordeaux, France",
      period: "Sept 2023 — Jul 2025"
    },
    {
      degree: "BSc Computer Science",
      specialization: "Information Technology Expert",
      school: "Epitech",
      location: "Bordeaux, France",
      period: "Sept 2020 — Jul 2023"
    },
    {
      degree: "Scientific Baccalaureate",
      school: "Lycée Saint-Genès La Salle",
      location: "Bordeaux, France",
      period: "Sept 2019 — Jul 2020"
    },
    {
      degree: "International schooling",
      school: "French international schools",
      location: "Dubai & Ho Chi Minh City",
      period: "2012 — 2018"
    }
  ],

  skills: [
    { label: "AI & LLMs", icon: Brain, core: true, items: ["RAG", "Hybrid search", "Dense & sparse retrieval", "Embeddings", "Reranking", "HyDE / reverse-HyDE", "Prompt & context engineering", "Long-context strategies", "Evaluation & benchmarking"] },
    { label: "Document Intelligence", icon: ScanText, core: true, items: ["OCR pipelines", "Layout-aware extraction", "Multi-layout PDF parsing", "Identity documents", "Financial documents"] },
    { label: "Model Serving & Infra", icon: Server, core: true, items: ["On-premise LLM deployment", "GPU inference optimization", "Latency / memory / batching", "FastAPI inference services"] },
    { label: "Languages", icon: Code, items: ["Python", "TypeScript", "JavaScript"] },
    { label: "Backend", icon: Cog, items: ["FastAPI", "NestJS", "Node.js", "Express", "REST", "GraphQL"] },
    { label: "Frontend", icon: AppWindow, items: ["React", "Next.js (App Router)", "HTML/CSS", "Tailwind", "Bootstrap", "MUI"] },
    { label: "Data & Storage", icon: Database, items: ["PostgreSQL", "MongoDB", "MinIO / S3"] },
    { label: "DevOps", icon: Container, items: ["Docker", "Docker Compose", "GitLab CI", "Git", "Linux"] },
    { label: "AI-Augmented Dev", icon: Sparkles, items: ["Cursor", "Claude Code", "Codex"] }
  ],

  projects: [
    {
      ...projectBase.gallisa,
      title: "Gallisa",
      description: "Medical-diagnostics web app built around a computer-vision pipeline: users photograph a Lateral Flow Assay (LFA) test and the app interprets the result. The full-stack layer is live in production; the image-analysis pipeline is in active development.",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Computer Vision"]
    },
    {
      ...projectBase.godGame,
      title: "Untitled God Game",
      description: "AR/VR god game for Meta Quest 3. Create and modify procedurally generated worlds in augmented reality.",
      tags: ["Unity", "Meta Quest 3", "AI"]
    },
    {
      ...projectBase.tripPlaner,
      title: "Trip Planer",
      description: "Full-stack app for optimized routes between French cities.",
      tags: ["React", "Go", "Leaflet"]
    },
    {
      ...projectBase.taxi,
      title: "Taxi AI",
      description: "Q-learning AI solving OpenAI Gymnasium's Taxi environment.",
      tags: ["Python", "Q-learning"]
    }
  ]
};

const fr = {
  ui: {
    nav: { exp: "Exp", work: "Projets", stack: "Stack", contact: "Contact" },
    switchLanguage: "Switch to English",
    badge: "En poste chez Keria",
    role: "Ingénieur IA & ",
    roleNowrap: "Développeur Full-Stack",
    tagline: "Ingénieur en IA appliquée. Je développe des systèmes LLM, RAG et de compréhension documentaire qui tournent en production, souvent on-premise sous de fortes contraintes de confidentialité, ainsi que les applications full-stack qui les entourent.",
    viewProjects: "Voir les projets",
    downloadCv: "Télécharger le CV",
    cvFile: "/portfolio/cv_guillaume_vernizeau_fr.pdf",
    cvDownloadName: "Guillaume_Vernizeau_CV_FR.pdf",
    terminal: {
      role: "Ingénieur IA & Full-Stack",
      relocation: "ouvert",
      languages: ["Français", "Anglais"]
    },
    skills: "Compétences",
    experience: "Expérience professionnelle",
    education: "Formation",
    work: "Projets sélectionnés",
    current: "En poste",
    status: "Tous les systèmes opérationnels"
  },

  experiences: [
    {
      title: "Ingénieur IA & Full-Stack",
      company: "Keria (ex-Cézam)",
      contract: "CDI",
      location: "Bordeaux, France",
      period: "Août 2025 — Aujourd'hui",
      current: true,
      description: [
        "Développé un système RAG sur des documents financiers longs, entièrement on-premise pour répondre aux contraintes de confidentialité bancaire : recherche hybride (BM25 + embeddings denses), expansion de requêtes HyDE et reverse-HyDE, reranking par cross-encoder, et prompt/context engineering pour la recherche en contexte long.",
        "Conçu des pipelines d'OCR et de compréhension documentaire pour des PDF à mises en page multiples, avec extraction de données structurées et semi-structurées.",
        "Optimisé l'inférence sur GPU (latence, mémoire, batching) pour que le serving de LLM on-premise tienne la charge en production.",
        "Livré les applications web full-stack qui exposent ces pipelines aux utilisateurs internes : frontend React/TypeScript, backend NestJS avec authentification JWT, services FastAPI là où Python s'imposait, MongoDB, stockage objet MinIO (compatible S3) ; déploiement par Docker Compose sur OVH avec GitLab CI."
      ]
    },
    {
      title: "Ingénieur IA & Full-Stack",
      company: "Keria (ex-Cézam)",
      contract: "Alternance, transformée en CDI",
      location: "Bordeaux, France",
      period: "Sept. 2023 — Août 2025",
      description: [
        "Remplacé un OCR générique par un pipeline spécialisé pour les pièces d'identité : prétraitement pour détecter les quatre coins de la carte et redresser la perspective, puis modèle OCR fine-tuné sur la reconnaissance de MRZ (Machine-Readable Zone). Précision passée de 60 % à 95 %.",
        "Développé l'outil de benchmark qui nous servait à comparer les performances de l'OCR selon les types de documents de prêt et à décider quoi corriger ensuite.",
        "Ajouté un visualiseur de relevés bancaires détectant les transactions récurrentes dans les données extraites.",
        "Développé l'outillage interne de l'équipe IA : visualiseurs de pipelines, visionneuses de documents avec surcouche OCR, interfaces de débogage et tableaux de bord de métriques, utilisés quotidiennement par les analystes dossiers et les ingénieurs IA. Stack passée d'un backend Flask à Node.js (JavaScript puis TypeScript), avec un frontend React et MongoDB tout du long.",
        "Intégré les sorties des pipelines IA dans l'application principale : routes back-end et persistance en base reliant les résultats des modèles à la logique produit vue par les clients."
      ]
    },
    {
      title: "Développeur Front-end",
      company: "HealthMOV",
      contract: "Stage",
      location: "Dubaï, EAU",
      period: "Avr. 2023 — Sept. 2023",
      description: [
        "Développé des frontends React (JavaScript) avec GraphQL pour le portail client et les outils de back-office internes, stylés avec Bootstrap et Material-UI.",
        "Recueilli les besoins des équipes internes sur les fonctionnalités de back-office, puis construit l'interface et les requêtes GraphQL correspondantes.",
        "Travaillé avec les développeurs back-end pour définir et intégrer les schémas et resolvers GraphQL nécessaires aux fonctionnalités front-end."
      ]
    },
    {
      title: "Développeur Unity",
      company: "Fractal Systems",
      contract: "Stage",
      location: "Dubaï, EAU",
      period: "Sept. 2021 — Déc. 2021",
      description: [
        "Développé un mini-jeu sous Unity (C#) dans le cadre d'un projet d'application interactive."
      ]
    }
  ],

  education: [
    {
      degree: "MSc Informatique",
      specialization: "Spécialisation Architecture Logicielle",
      school: "Epitech",
      location: "Bordeaux, France",
      period: "Sept. 2023 — Juil. 2025"
    },
    {
      degree: "Bachelor Informatique",
      specialization: "Expert en technologies de l'information",
      school: "Epitech",
      location: "Bordeaux, France",
      period: "Sept. 2020 — Juil. 2023"
    },
    {
      degree: "Baccalauréat scientifique",
      school: "Lycée Saint-Genès La Salle",
      location: "Bordeaux, France",
      period: "Sept. 2019 — Juil. 2020"
    },
    {
      degree: "Scolarité internationale",
      school: "Lycées français",
      location: "Dubaï & Hô-Chi-Minh-Ville",
      period: "2012 — 2018"
    }
  ],

  skills: [
    { label: "IA & LLM", icon: Brain, core: true, items: ["RAG", "Recherche hybride", "Retrieval dense & sparse", "Embeddings", "Reranking", "HyDE / reverse-HyDE", "Prompt & context engineering", "Stratégies long-contexte", "Évaluation & benchmark"] },
    { label: "Traitement documentaire", icon: ScanText, core: true, items: ["Pipelines OCR", "Extraction selon la mise en page", "Parsing de PDF multi-formats", "Pièces d'identité", "Documents financiers"] },
    { label: "Serving & infrastructure", icon: Server, core: true, items: ["Déploiement de LLM on-premise", "Optimisation de l'inférence GPU", "Latence / mémoire / batching", "Services d'inférence FastAPI"] },
    { label: "Langages", icon: Code, items: ["Python", "TypeScript", "JavaScript"] },
    { label: "Back-end", icon: Cog, items: ["FastAPI", "NestJS", "Node.js", "Express", "REST", "GraphQL"] },
    { label: "Front-end", icon: AppWindow, items: ["React", "Next.js (App Router)", "HTML/CSS", "Tailwind", "Bootstrap", "MUI"] },
    { label: "Données & stockage", icon: Database, items: ["PostgreSQL", "MongoDB", "MinIO / S3"] },
    { label: "DevOps", icon: Container, items: ["Docker", "Docker Compose", "GitLab CI", "Git", "Linux"] },
    { label: "Dev assisté par IA", icon: Sparkles, items: ["Cursor", "Claude Code", "Codex"] }
  ],

  projects: [
    {
      ...projectBase.gallisa,
      title: "Gallisa",
      description: "Application web de diagnostic médical construite autour d'un pipeline de vision par ordinateur : l'utilisateur photographie un test LFA (Lateral Flow Assay) et l'application analyse l'image pour en interpréter le résultat. La partie full-stack est en production ; le pipeline d'analyse d'image est en cours de développement.",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Vision par ordinateur"]
    },
    {
      ...projectBase.godGame,
      title: "Untitled God Game",
      description: "God game en AR/VR pour Meta Quest 3 : créez et modifiez des mondes générés procéduralement en réalité augmentée.",
      tags: ["Unity", "Meta Quest 3", "IA"]
    },
    {
      ...projectBase.tripPlaner,
      title: "Trip Planer",
      description: "Application full-stack de calcul d'itinéraires optimisés entre villes françaises.",
      tags: ["React", "Go", "Leaflet"]
    },
    {
      ...projectBase.taxi,
      title: "Taxi AI",
      description: "IA par Q-learning qui résout l'environnement Taxi d'OpenAI Gymnasium.",
      tags: ["Python", "Q-learning"]
    }
  ]
};

export const content = { en, fr };
