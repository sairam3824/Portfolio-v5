export interface ProjectMetric {
    label: string;
    value: string;
}

export interface ProjectData {
    title: string;
    description: string;
    tech: string[];
    github?: string;
    link?: string;
    category: string;
    iconName: string;
    featured?: boolean;
    tagline?: string;
    status: string;
    year: string;
    metrics: ProjectMetric[];
    outcomes: string[];
}

export interface Skill {
    name: string;
    level: "Advanced" | "Intermediate" | "Beginner";
    url?: string;
    company?: string;
}

export interface SkillCategory {
    category: string;
    iconName: string;
    color: string;
    description: string;
    skills: Skill[];
}

export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    tags: string[];
    icon: string;
    iconColor: string;
    content?: string;
    externalLink?: string;
}

export interface Certification {
    title: string;
    link: string;
}

export interface CodingProfileData {
    label: string;
    href: string;
    stats: string;
    desc: string;
    color: string;
    iconName: string;
    featured?: boolean;
}

export const projectsData: ProjectData[] = [
    {
        title: "Orion Ops Console",
        description:
            "Standalone dummy AI operations workspace showing alert triage, issue summaries, and recruiter-friendly proof panels for platform teams.",
        tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "OpenAI", "Docker"],
        github: "https://github.com/example/orion-ops-console",
        link: "https://example.com/orion-ops-console",
        category: "AI Platform",
        iconName: "Brain",
        featured: true,
        tagline: "Incident intelligence with proof-heavy delivery cards",
        status: "Live demo",
        year: "2026",
        metrics: [
            { label: "Users", value: "100+" },
            { label: "Latency", value: "-30%" },
            { label: "Stack", value: "Cloud-ready" },
        ],
        outcomes: [
            "Dummy product showing platform-style AI workflows",
            "Recruiter-friendly case study with clear proof tiles",
            "Useful example of full-stack and dashboard execution",
        ],
    },
    {
        title: "Atlas Research Copilot",
        description:
            "Dummy multi-step research assistant that turns a question into sources, evidence cards, and a decision memo for internal teams.",
        tech: ["Next.js", "LangGraph", "OpenAI", "Supabase", "Vercel"],
        github: "https://github.com/example/atlas-research-copilot",
        link: "https://example.com/atlas-research-copilot",
        category: "AI Agent",
        iconName: "Search",
        featured: true,
        tagline: "Source-aware research pipeline with visible reasoning",
        status: "Live demo",
        year: "2026",
        metrics: [
            { label: "Flow", value: "Multi-step" },
            { label: "Output", value: "Decision memo" },
            { label: "Sources", value: "Visible" },
        ],
        outcomes: [
            "Shows evidence-first AI UX patterns",
            "Highlights applied-agent workflows without real dependencies",
            "Keeps Version 5 completely dummy and standalone",
        ],
    },
    {
        title: "Northstar Hiring Lens",
        description:
            "Dummy recruiter workspace ranking candidate fit signals, portfolio proof, and interview-readiness metrics in one interface.",
        tech: ["React", "TypeScript", "Node.js", "Prisma", "SQLite", "Charting"],
        github: "https://github.com/example/northstar-hiring-lens",
        link: "https://example.com/northstar-hiring-lens",
        category: "Recruiter Dashboard",
        iconName: "BarChart3",
        featured: true,
        tagline: "Hiring analytics without clutter",
        status: "Live demo",
        year: "2026",
        metrics: [
            { label: "View", value: "Fit-first" },
            { label: "Mode", value: "Dashboard" },
            { label: "Audience", value: "Recruiters" },
        ],
        outcomes: [
            "Highly aligned with recruiter evaluation workflows",
            "Strong fit for this portfolio's proof-first design language",
            "Useful example of product-minded interface design",
        ],
    },
    {
        title: "PromptGuard Studio",
        description:
            "Security-focused dummy sandbox for testing prompt injection defenses, moderation checks, and review queues for LLM products.",
        tech: ["Python", "Next.js", "OpenAI", "Tailwind CSS", "pytest", "Docker"],
        github: "https://github.com/example/promptguard-studio",
        link: "https://example.com/promptguard-studio",
        category: "AI Security",
        iconName: "Shield",
        featured: true,
        tagline: "Safety workflows for production-style LLM systems",
        status: "Live demo",
        year: "2026",
        metrics: [
            { label: "Focus", value: "Safety" },
            { label: "Queue", value: "Review" },
            { label: "Approach", value: "Hybrid" },
        ],
        outcomes: [
            "Adds hard-edged safety proof to the dummy portfolio",
            "Shows the candidate as production-aware, not only prompt-focused",
            "Keeps all references decoupled from real work",
        ],
    },
    {
        title: "Vector Search Lab",
        description:
            "Dummy retrieval playground for embeddings, evaluation, and semantic search quality benchmarks across document sets.",
        tech: ["Python", "pgvector", "FAISS", "Chroma", "FastAPI", "Streamlit"],
        github: "https://github.com/example/vector-search-lab",
        link: "https://example.com/vector-search-lab",
        category: "AI Search",
        iconName: "Database",
        featured: false,
        tagline: "Evaluation-oriented retrieval prototype",
        status: "Demo repository",
        year: "2026",
        metrics: [
            { label: "Mode", value: "Retrieval" },
            { label: "Benchmarks", value: "Visible" },
            { label: "Stack", value: "Python" },
        ],
        outcomes: [
            "Strengthens the dummy AI search story",
            "Makes the portfolio feel broader than chat-only apps",
            "Preserves standalone example data throughout",
        ],
    },
    {
        title: "Cloud Sprint Board",
        description:
            "Dummy delivery management concept tracking releases, infrastructure health, and team momentum for distributed product teams.",
        tech: ["React", "AWS", "Terraform", "GitHub Actions", "PostgreSQL", "Docker"],
        github: "https://github.com/example/cloud-sprint-board",
        link: "https://example.com/cloud-sprint-board",
        category: "Cloud Delivery",
        iconName: "Cloud",
        featured: false,
        tagline: "Release visibility and execution signal",
        status: "Demo repository",
        year: "2025",
        metrics: [
            { label: "Focus", value: "Delivery" },
            { label: "Infra", value: "Cloud" },
            { label: "Signal", value: "Team health" },
        ],
        outcomes: [
            "Adds delivery and DevOps depth to the portfolio",
            "Supports recruiter scans for platform and product roles",
            "Stays entirely detached from any real project links",
        ],
    },
];

export const skillCategories: SkillCategory[] = [
    {
        category: "GenAI & LLMs",
        iconName: "Brain",
        color: "amber",
        description: "Dummy model stack for agentic and assistant-style applications.",
        skills: [
            { name: "GPT-4 class models", level: "Advanced", company: "OpenAI" },
            { name: "Claude family", level: "Advanced", company: "Anthropic" },
            { name: "Gemini family", level: "Intermediate", company: "Google" },
            { name: "Prompt design", level: "Advanced", company: "Technique" },
            { name: "RAG orchestration", level: "Advanced", company: "Technique" },
        ],
    },
    {
        category: "AI Coding",
        iconName: "Code2",
        color: "sky",
        description: "Modern AI-assisted coding workflow tools.",
        skills: [
            { name: "Cursor", level: "Advanced", company: "Cursor" },
            { name: "Codex", level: "Advanced", company: "OpenAI" },
            { name: "Claude Code", level: "Advanced", company: "Anthropic" },
            { name: "GitHub Copilot", level: "Intermediate", company: "GitHub" },
        ],
    },
    {
        category: "Agent Frameworks",
        iconName: "Zap",
        color: "rose",
        description: "Workflow and multi-step orchestration building blocks.",
        skills: [
            { name: "LangChain", level: "Advanced", company: "LangChain" },
            { name: "LangGraph", level: "Advanced", company: "LangChain" },
            { name: "n8n", level: "Intermediate", company: "n8n" },
            { name: "Tool routing", level: "Advanced", company: "Technique" },
        ],
    },
    {
        category: "Cloud & DevOps",
        iconName: "Cloud",
        color: "blue",
        description: "Delivery infrastructure for production-ready systems.",
        skills: [
            { name: "AWS", level: "Advanced", company: "AWS" },
            { name: "Docker", level: "Advanced", company: "Docker" },
            { name: "Terraform", level: "Intermediate", company: "HashiCorp" },
            { name: "GitHub Actions", level: "Advanced", company: "GitHub" },
        ],
    },
    {
        category: "Retrieval & Vector Search",
        iconName: "Database",
        color: "emerald",
        description: "Retrieval, embeddings, and similarity-search storage.",
        skills: [
            { name: "pgvector", level: "Advanced", company: "PostgreSQL" },
            { name: "FAISS", level: "Intermediate", company: "Meta" },
            { name: "Chroma", level: "Intermediate", company: "Chroma" },
            { name: "Embeddings evaluation", level: "Advanced", company: "Technique" },
        ],
    },
    {
        category: "Full-Stack Delivery",
        iconName: "Monitor",
        color: "slate",
        description: "UI, backend, data, and API implementation stack.",
        skills: [
            { name: "React", level: "Advanced", company: "Meta" },
            { name: "TypeScript", level: "Advanced", company: "Microsoft" },
            { name: "Node.js", level: "Advanced", company: "OpenJS" },
            { name: "FastAPI", level: "Advanced", company: "Tiangolo" },
            { name: "PostgreSQL", level: "Advanced", company: "PostgreSQL" },
            { name: "Prisma", level: "Intermediate", company: "Prisma" },
        ],
    },
    {
        category: "Infra & Delivery",
        iconName: "Server",
        color: "indigo",
        description: "Release, platform, and service operations support.",
        skills: [
            { name: "Redis", level: "Intermediate", company: "Redis" },
            { name: "CI/CD", level: "Advanced", company: "Delivery" },
            { name: "Observability", level: "Intermediate", company: "Technique" },
            { name: "Vercel", level: "Advanced", company: "Vercel" },
        ],
    },
];

export const blogPosts: BlogPost[] = [
    {
        id: "dummy-recruiter-dashboard",
        title: "Designing Recruiter-First Portfolios That Expose Proof Fast",
        excerpt: "Dummy article on reducing recruiter decision time by foregrounding signals like shipped work, role fit, and public evidence.",
        date: "March 2026",
        readTime: "4 min read",
        tags: ["Portfolio", "Hiring", "Product Thinking"],
        icon: "BriefcaseBusiness",
        iconColor: "amber",
    },
    {
        id: "dummy-agent-panels",
        title: "Agent Demos Need Evaluation Panels, Not Just Chat Windows",
        excerpt: "Dummy note explaining how scorecards, failure states, and source coverage make AI products easier to assess.",
        date: "March 2026",
        readTime: "5 min read",
        tags: ["Agents", "Evaluation", "AI UX"],
        icon: "Brain",
        iconColor: "sky",
    },
    {
        id: "dummy-shipping-fast",
        title: "Shipping Fast Still Needs Serious Product Framing",
        excerpt: "Placeholder essay on balancing velocity, polish, and proof so rapid builds still feel credible.",
        date: "February 2026",
        readTime: "3 min read",
        tags: ["Execution", "SaaS", "Velocity"],
        icon: "Rocket",
        iconColor: "emerald",
    },
    {
        id: "dummy-security-proof",
        title: "Security Projects Make AI Portfolios More Believable",
        excerpt: "Dummy write-up showing how guardrails and prompt-defense work strengthen recruiter confidence.",
        date: "February 2026",
        readTime: "4 min read",
        tags: ["AI Security", "Guardrails", "Trust"],
        icon: "Shield",
        iconColor: "rose",
    },
];

export const certifications: Certification[] = [
    { title: "Demo Oracle Generative AI Professional", link: "https://example.com/certifications/oracle-genai" },
    { title: "Demo Oracle Vector Search Professional", link: "https://example.com/certifications/oracle-vector" },
    { title: "Demo AWS Cloud Practitioner", link: "https://example.com/certifications/aws-cloud" },
    { title: "Demo IBM RAG and Agentic AI Certificate", link: "https://example.com/certifications/ibm-rag" },
    { title: "Demo Azure Data Fundamentals", link: "https://example.com/certifications/azure-data" },
    { title: "Demo Machine Learning with Python", link: "https://example.com/certifications/ml-python" },
    { title: "Demo AWS ML Foundations", link: "https://example.com/certifications/aws-ml-foundations" },
    { title: "Demo AWS Cloud Foundations", link: "https://example.com/certifications/aws-foundations" },
    { title: "Demo AWS Cloud Architecting", link: "https://example.com/certifications/aws-architecting" },
    { title: "Demo Data Science Program", link: "https://example.com/certifications/data-science" },
    { title: "Demo Databases Certificate", link: "https://example.com/certifications/databases" },
    { title: "Demo Product Analytics Specialist", link: "https://example.com/certifications/product-analytics" },
];

export const codingProfilesData: CodingProfileData[] = [
    {
        label: "LeetCode",
        href: "https://leetcode.com/u/test/",
        stats: "2300+ • Guardian",
        desc: "Dummy competitive-programming proof for strong interview-style problem solving.",
        color: "orange",
        iconName: "leetcode-img",
        featured: true,
    },
    {
        label: "CodeChef",
        href: "https://www.codechef.com/users/test",
        stats: "3★ • 1600+",
        desc: "Placeholder contest consistency signal for recruiter scans.",
        color: "blue",
        iconName: "codechef-img",
        featured: true,
    },
    {
        label: "Problems Solved",
        href: "https://leetcode.com/u/test-2/",
        stats: "1000+",
        desc: "Daily repetition and algorithm practice represented with dummy data.",
        color: "cyan",
        iconName: "Activity",
        featured: true,
    },
    {
        label: "InterviewBit",
        href: "https://www.interviewbit.com/profile/test/",
        stats: "Active",
        desc: "Dummy interview preparation depth across curated patterns.",
        color: "indigo",
        iconName: "Target",
    },
    {
        label: "TakeUForward",
        href: "https://takeuforward.org/plus/profile/test",
        stats: "Active",
        desc: "Structured roadmap-style preparation represented with placeholder data.",
        color: "emerald",
        iconName: "Cpu",
    },
    {
        label: "Codeforces",
        href: "https://codeforces.com/profile/test",
        stats: "Active",
        desc: "Additional contest proof and breadth signal for the dummy portfolio.",
        color: "rose",
        iconName: "Globe",
    },
    {
        label: "Codolio",
        href: "https://codolio.com/profile/test",
        stats: "Unified profile",
        desc: "Placeholder aggregate programming profile for a complete-looking proof stack.",
        color: "slate",
        iconName: "Code",
    },
];
