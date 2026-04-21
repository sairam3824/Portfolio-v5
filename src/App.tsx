import { useEffect, type ReactNode } from "react";
import {
    Activity,
    ArrowRight,
    ArrowUpRight,
    Award,
    BarChart3,
    Brain,
    BriefcaseBusiness,
    CheckCircle2,
    Cloud,
    Code2,
    Compass,
    Cpu,
    Database,
    ExternalLink,
    FileText,
    Github,
    Globe,
    GraduationCap,
    Layers3,
    LineChart,
    Linkedin,
    Mail,
    MapPin,
    Monitor,
    Phone,
    Rocket,
    Search,
    Server,
    Shield,
    Sparkles,
    Star,
    Target,
    Terminal,
    Trophy,
    Zap,
    type LucideIcon,
} from "lucide-react";
import {
    BrowserRouter as Router,
    Link,
    NavLink,
    Navigate,
    Outlet,
    Route,
    Routes,
    useLocation,
} from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Seo from "@/shared/Seo";
import NotFoundPage from "@/NotFoundPage";
import ChatWidget from "@/components/ChatWidget";
import PrivacyPage from "@/legal/PrivacyPage";
import TermsPage from "@/legal/TermsPage";
import { profileDetails, siteMetadata } from "@/data/siteMetadata";
import {
    blogPosts,
    certifications,
    codingProfilesData,
    projectsData,
    skillCategories,
    type BlogPost,
    type CodingProfileData,
    type ProjectData,
    type SkillCategory,
} from "@/data/portfolioData";

const navItems = [
    { to: "/", label: "Overview" },
    { to: "/projects", label: "Projects" },
    { to: "/skills", label: "Skills" },
    { to: "/contact", label: "Contact" },
] as const;

const quickWins = [
    {
        title: "Recruiter speed",
        value: "Fast scan",
        detail: "Every page repeats the strongest proof so the profile is easy to evaluate in under a minute.",
        icon: Sparkles,
    },
    {
        title: "Execution range",
        value: "AI + SaaS + infra",
        detail: "The portfolio balances applied AI, product thinking, developer tooling, and ML breadth.",
        icon: Layers3,
    },
    {
        title: "Signal density",
        value: "Outcome-heavy",
        detail: "Projects show public links, build speed, tech depth, and concrete metrics instead of filler copy.",
        icon: BarChart3,
    },
] as const;

const roleFitSignals = [
    {
        title: "Applied AI",
        detail: "Strong fit for LLM products, RAG systems, agent workflows, and evaluation-aware interfaces.",
        icon: Brain,
    },
    {
        title: "Product Engineering",
        detail: "Comfortable translating ideas into polished, recruiter-readable applications with clear user outcomes.",
        icon: BriefcaseBusiness,
    },
    {
        title: "Platform / Tooling",
        detail: "MCP servers, agent frameworks, and analytics tooling show deeper engineering instincts beyond surface demos.",
        icon: Terminal,
    },
] as const;

const recruiterFaqs = [
    {
        question: "What roles does this portfolio support best?",
        answer: "GenAI engineer, applied AI engineer, AI product engineer, and strong full-stack roles with an AI or platform edge.",
    },
    {
        question: "What are the strongest screening signals here?",
        answer: "Public projects, competitive programming proof, production-minded AI security work, and a broad but credible technical stack.",
    },
    {
        question: "Is there evidence beyond AI wrappers?",
        answer: "Yes. The portfolio includes developer tooling, infrastructure work, classic ML, computer vision, SaaS products, and strong algorithmic proof.",
    },
    {
        question: "What makes this recruiter-friendly?",
        answer: "Fast navigation, repeated proof metrics, outcome-led case studies, real links, and a contact page designed to shorten review time.",
    },
] as const;

const deliveryTimeline = [
    {
        label: "Foundation",
        detail: "B.Tech CSE at a demo institute with strong DSA discipline and a CGPA of 8.31.",
        icon: GraduationCap,
    },
    {
        label: "Proof Engine",
        detail: "LeetCode Guardian, CodeChef 3-Star, and 1000+ solved problems back up the engineering narrative.",
        icon: Trophy,
    },
    {
        label: "Applied AI",
        detail: "Moved from ML and computer vision projects into agentic systems, RAG products, and platform tooling.",
        icon: Rocket,
    },
    {
        label: "Current Focus",
        detail: "Shipping recruiter-visible AI products fast while improving systems depth, protocols, and developer tooling.",
        icon: Compass,
    },
] as const;

const iconMap: Record<string, LucideIcon> = {
    Activity,
    BarChart3,
    Brain,
    BriefcaseBusiness,
    Cloud,
    Code2,
    Compass,
    Cpu,
    Database,
    Globe,
    Layers3,
    LineChart,
    Monitor,
    Rocket,
    Search,
    Server,
    Shield,
    Target,
    Terminal,
    Trophy,
    Zap,
};

const codingIconMap: Record<string, ReactNode> = {
    "leetcode-img": <img src="/LeetCode_logo_rvs.webp" alt="LeetCode" className="h-5 w-5 object-contain" loading="lazy" />,
    "codechef-img": <img src="/codechef.webp" alt="CodeChef" className="h-5 w-5 rounded-full object-cover" loading="lazy" />,
    Activity: <Activity className="h-5 w-5" />,
    Target: <Target className="h-5 w-5" />,
    Cpu: <Cpu className="h-5 w-5" />,
    Globe: <Globe className="h-5 w-5" />,
    Code: <Code2 className="h-5 w-5" />,
};

const featuredProjects = projectsData.filter((project) => project.featured);
const liveProjects = projectsData.filter((project) => Boolean(project.link));
const advancedSkills = skillCategories.reduce(
    (sum, category) => sum + category.skills.filter((skill) => skill.level === "Advanced").length,
    0,
);
const totalSkills = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);
const uniqueTechnologies = new Set(projectsData.flatMap((project) => project.tech)).size;
const projectCategories = new Set(projectsData.map((project) => project.category)).size;
const featuredCodingProfiles = codingProfilesData.filter((profile) => profile.featured);

const recurringStats = [
    {
        label: "Shipped work",
        value: profileDetails.proofMetrics[0]?.value ?? "40+",
        detail: "Public evidence across products, agents, and infrastructure",
    },
    {
        label: "Live demos",
        value: profileDetails.proofMetrics[1]?.value ?? `${liveProjects.length}+`,
        detail: "Recruiters can click through to working products quickly",
    },
    {
        label: "Problem solving",
        value: `${featuredCodingProfiles[0]?.stats ?? "2500+ • Guardian"}`,
        detail: "Competitive programming proof adds credibility to execution claims",
    },
    {
        label: "Skills mapped",
        value: `${totalSkills}+`,
        detail: `${advancedSkills} advanced skills across AI, infra, and delivery`,
    },
] as const;

function IconBadge({
    icon: Icon,
    tone = "amber",
}: {
    icon: LucideIcon;
    tone?: "amber" | "blue" | "emerald" | "slate";
}) {
    const toneClass =
        tone === "blue"
            ? "bg-sky-100 text-sky-700 ring-sky-200"
            : tone === "emerald"
                ? "bg-emerald-100 text-emerald-700 ring-emerald-200"
                : tone === "slate"
                    ? "bg-slate-200 text-slate-700 ring-slate-300"
                    : "bg-amber-100 text-amber-700 ring-amber-200";

    return (
        <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${toneClass}`}>
            <Icon className="h-5 w-5" />
        </div>
    );
}

function ScrollToTop() {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, [location.pathname]);

    return null;
}

function AppLayout() {
    return (
        <div className="page-shell">
            <div className="mesh-orb mesh-orb-left" />
            <div className="mesh-orb mesh-orb-right" />

            <header className="z-40 border-b border-[color:var(--line)] bg-[rgba(248,245,239,0.88)] backdrop-blur-xl md:sticky md:top-0">
                <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-center gap-3 sm:gap-4">
                            <div className="identity-mark">
                                <span>{profileDetails.initials}</span>
                            </div>
                            <div className="min-w-0">
                                <p className="section-kicker">Version 5</p>
                                <h1 className="truncate text-lg font-semibold tracking-[-0.04em] text-[color:var(--ink)]">
                                    {profileDetails.name}
                                </h1>
                                <p className="text-sm text-[color:var(--muted)] sm:hidden">{profileDetails.shortRole}</p>
                                <p className="hidden text-sm text-[color:var(--muted)] sm:block">{profileDetails.jobTitle}</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 lg:items-end">
                            <nav className="flex max-w-full gap-2 overflow-x-auto pb-1">
                                {navItems.map((item) => (
                                    <NavLink
                                        key={item.to}
                                        to={item.to}
                                        end={item.to === "/"}
                                        className={({ isActive }) =>
                                            `nav-pill ${isActive ? "nav-pill-active" : ""}`
                                        }
                                    >
                                        {item.label}
                                    </NavLink>
                                ))}
                            </nav>

                            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
                                <a href={`mailto:${profileDetails.email}`} className="action-pill action-pill-primary justify-center sm:justify-start">
                                    <Mail className="h-4 w-4" />
                                    Email
                                </a>
                                <a href={profileDetails.socials.linkedin} target="_blank" rel="noreferrer" className="action-pill justify-center sm:justify-start">
                                    <Linkedin className="h-4 w-4" />
                                    LinkedIn
                                </a>
                                <a href={profileDetails.socials.github} target="_blank" rel="noreferrer" className="action-pill justify-center sm:justify-start">
                                    <Github className="h-4 w-4" />
                                    GitHub
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
                        {recurringStats.map((stat) => (
                            <div key={stat.label} className="stat-card">
                                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[color:var(--muted)]">
                                    {stat.label}
                                </p>
                                <div className="mt-2 text-[1.7rem] font-semibold leading-tight tracking-[-0.06em] text-[color:var(--ink)] sm:text-2xl">
                                    {stat.value}
                                </div>
                                <p className="mt-2 hidden text-sm leading-6 text-[color:var(--muted)] sm:block">{stat.detail}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
                <Outlet />
            </main>

            <footer className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
                <div className="panel-shell flex flex-col gap-6 rounded-[2rem] px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <p className="section-kicker">Portfolio Footer</p>
                        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">
                            Recruiter-ready, proof-first, and built for fast evaluation.
                        </h2>
                        <p className="mt-3 max-w-3xl text-sm leading-7 text-[color:var(--muted)]">
                            {siteMetadata.defaultDescription}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link to="/projects" className="action-pill">
                            Browse projects
                        </Link>
                        <Link to="/skills" className="action-pill">
                            Review skills
                        </Link>
                        <Link to="/contact" className="action-pill action-pill-primary">
                            Contact Candidate
                        </Link>
                    </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                    <span>© {siteMetadata.copyrightYear} {profileDetails.name}</span>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/privacy">Privacy</Link>
                        <Link to="/terms">Terms</Link>
                    </div>
                </div>
            </footer>

            <ChatWidget
                renderLink={({ to, className, children }) => (
                    <Link to={to} className={className}>
                        {children}
                    </Link>
                )}
            />
        </div>
    );
}

function OverviewPage() {
    return (
        <>
            <Seo
                title={`${profileDetails.name} | ${profileDetails.shortRole} | Recruiter Portfolio V5`}
                description={siteMetadata.defaultDescription}
            />

            <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="hero-card">
                    <p className="section-kicker">Recruiter Briefing</p>
                    <h2 className="headline-display mt-4 max-w-4xl">
                        Applied AI engineer with public proof across agent systems, product execution, and algorithmic depth.
                    </h2>
                    <p className="mt-5 max-w-3xl text-base leading-8 text-[color:var(--muted)] sm:text-lg">
                        {profileDetails.recruiterPitch}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href={`mailto:${profileDetails.email}`} className="action-pill action-pill-primary">
                            Reach out
                            <ArrowRight className="h-4 w-4" />
                        </a>
                        <Link to="/projects" className="action-pill">
                            Review case studies
                            <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <a href={profileDetails.socials.linkedin} target="_blank" rel="noreferrer" className="action-pill">
                            LinkedIn
                            <ExternalLink className="h-4 w-4" />
                        </a>
                    </div>

                    <div className="mt-10 grid gap-3 sm:grid-cols-3">
                        {quickWins.map((item) => (
                            <div key={item.title} className="subtle-card">
                                <IconBadge icon={item.icon} />
                                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--muted)]">
                                    {item.title}
                                </p>
                                <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-[color:var(--ink)]">
                                    {item.value}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{item.detail}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="panel-shell rounded-[2.2rem] p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="section-kicker">Candidate Snapshot</p>
                            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">
                                Why recruiters stop scrolling here
                            </h3>
                        </div>
                        <div className="rounded-full bg-[color:var(--ink)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-white">
                            Open to roles
                        </div>
                    </div>

                    <div className="mt-8 grid gap-4">
                        <SnapshotRow icon={BriefcaseBusiness} label="Role fit" value={profileDetails.availability} />
                        <SnapshotRow icon={MapPin} label="Location" value={profileDetails.location} />
                        <SnapshotRow icon={GraduationCap} label="Education" value={`${profileDetails.education.school} • ${profileDetails.education.score}`} />
                        <SnapshotRow icon={Award} label="Certifications" value={`${certifications.length} public credentials`} />
                    </div>

                    <div className="mt-8 rounded-[1.8rem] border border-[color:var(--line)] bg-[rgba(255,255,255,0.82)] p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--muted)]">
                            Recruiter checklist
                        </p>
                        <div className="mt-4 space-y-3">
                            {profileDetails.recruiterChecklist.map((item) => (
                                <div key={item} className="flex items-start gap-3">
                                    <CheckCircle2 className="mt-1 h-4 w-4 text-emerald-600" />
                                    <p className="text-sm leading-6 text-[color:var(--muted)]">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="mt-6 grid gap-4 lg:grid-cols-3">
                {roleFitSignals.map((item, index) => (
                    <div key={item.title} className="signal-panel-card">
                        <IconBadge icon={item.icon} tone={index === 1 ? "blue" : index === 2 ? "slate" : "amber"} />
                        <h3 className="mt-5 text-2xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">{item.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{item.detail}</p>
                    </div>
                ))}
            </section>

            <section className="mt-14">
                <SectionHeading
                    eyebrow="Featured Work"
                    title="Case studies with visible proof, live links, and role relevance."
                    description="The first projects below are intentionally chosen for recruiter scan speed: they show AI depth, delivery velocity, and public product framing without needing extra explanation."
                    action={(
                        <Link to="/projects" className="action-pill">
                            All projects
                            <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    )}
                />

                <div className="mt-6 grid gap-5 xl:grid-cols-2">
                    {featuredProjects.slice(0, 4).map((project) => (
                        <ProjectCard key={project.title} project={project} featured />
                    ))}
                </div>
            </section>

            <section className="mt-14">
                <SectionHeading
                    eyebrow="Skill Map"
                    title="A wide technical surface area, but still grouped in a way recruiters can understand."
                    description="Instead of a giant wall of tools, each cluster below is framed by what it proves: product sense, platform maturity, or AI depth."
                    action={(
                        <Link to="/skills" className="action-pill">
                            See full skills
                            <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    )}
                />

                <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {skillCategories.slice(0, 4).map((category) => (
                        <SkillClusterCard key={category.category} category={category} />
                    ))}
                </div>
            </section>

            <section className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="panel-shell rounded-[2rem] p-6 sm:p-8">
                    <p className="section-kicker">Career Narrative</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">
                        The portfolio story is simple: build fast, prove depth, and keep the work public.
                    </h3>
                    <div className="mt-8 space-y-5">
                        {deliveryTimeline.map((step) => (
                            <div key={step.label} className="timeline-row">
                                <div className="timeline-icon">
                                    <step.icon className="h-4 w-4" />
                                </div>
                                <div>
                                    <h4 className="text-base font-semibold text-[color:var(--ink)]">{step.label}</h4>
                                    <p className="mt-1 text-sm leading-6 text-[color:var(--muted)]">{step.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                    <ProofStackCard
                        eyebrow="Coding Proof"
                        title="Competitive programming still shows up everywhere."
                        description="It reinforces system thinking, interview readiness, and the ability to execute under constraints."
                        items={featuredCodingProfiles}
                        renderItem={(item) => <CodingCard key={item.label} item={item} compact />}
                    />
                    <ProofStackCard
                        eyebrow="Writing Signals"
                        title="A product-minded point of view, not just implementation output."
                        description="These notes show the ability to explain why the work matters, not only how it was built."
                        items={blogPosts}
                        renderItem={(post) => <WritingCard key={post.id} post={post} />}
                    />
                </div>
            </section>

            <section className="mt-14 rounded-[2.2rem] border border-[color:var(--line)] bg-[linear-gradient(135deg,rgba(32,45,70,0.98),rgba(12,20,31,0.98))] px-6 py-8 text-white shadow-[0_28px_90px_rgba(15,23,42,0.26)] sm:px-8">
                <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div>
                        <p className="section-kicker text-white/70">Contact</p>
                        <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                            If the role values AI execution plus visible engineering proof, this portfolio is ready for screening.
                        </h3>
                        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/74">
                            {profileDetails.summary}
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <a href={`mailto:${profileDetails.email}`} className="contact-tile">
                            <Mail className="h-4 w-4" />
                            <span>{profileDetails.email}</span>
                        </a>
                        <a href={profileDetails.socials.linkedin} target="_blank" rel="noreferrer" className="contact-tile">
                            <Linkedin className="h-4 w-4" />
                            <span>LinkedIn</span>
                        </a>
                        <a href={profileDetails.socials.github} target="_blank" rel="noreferrer" className="contact-tile">
                            <Github className="h-4 w-4" />
                            <span>GitHub</span>
                        </a>
                        <Link to="/contact" className="contact-tile">
                            <ArrowRight className="h-4 w-4" />
                            <span>Full contact page</span>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

function ProjectsPage() {
    const categoryBreakdown = Array.from(
        projectsData.reduce<Map<string, number>>((map, project) => {
            map.set(project.category, (map.get(project.category) ?? 0) + 1);
            return map;
        }, new Map()),
    ).sort((a, b) => b[1] - a[1]);

    return (
        <>
            <Seo
                title={`Projects | ${profileDetails.name}`}
                description="Selected AI, ML, SaaS, and developer-tooling projects with public proof, live demos, and outcome-focused summaries."
            />

            <PageIntro
                eyebrow="Projects"
                title="Projects designed to answer recruiter questions quickly."
                description="Each card below emphasizes category, execution signal, proof metrics, tech stack, and direct links. The goal is not just to show quantity, but to make quality legible."
                stats={[
                    { label: "Selected projects", value: `${projectsData.length}` },
                    { label: "Featured builds", value: `${featuredProjects.length}` },
                    { label: "Live products", value: `${liveProjects.length}` },
                    { label: "Tech used", value: `${uniqueTechnologies}+` },
                ]}
            />

            <div className="mt-8 grid gap-5 xl:grid-cols-2">
                {projectsData.map((project) => (
                    <ProjectCard key={project.title} project={project} featured={project.featured} />
                ))}
            </div>

            <section className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="panel-shell rounded-[2rem] p-6 sm:p-8">
                    <p className="section-kicker">Portfolio Readout</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">
                        Why this project set feels stronger than a typical student portfolio.
                    </h3>
                    <div className="mt-6 space-y-3">
                        <BulletPoint text="AI projects are paired with SaaS, infra, and developer-tooling work, which makes the overall profile more believable." />
                        <BulletPoint text="Multiple projects are live, which reduces evaluation friction for busy recruiters and hiring managers." />
                        <BulletPoint text="The set includes security, protocol, and infrastructure work instead of only frontend AI shells." />
                        <BulletPoint text="Build-speed signals show urgency and execution, while public repos preserve credibility." />
                    </div>
                </div>

                <div className="panel-shell rounded-[2rem] p-6 sm:p-8">
                    <p className="section-kicker">Category Spread</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">
                        Breadth across {projectCategories} categories.
                    </h3>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {categoryBreakdown.map(([category, count]) => (
                            <div key={category} className="subtle-card">
                                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--muted)]">{category}</p>
                                <div className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[color:var(--ink)]">{count}</div>
                                <p className="mt-2 text-sm text-[color:var(--muted)]">Projects in this lane of the portfolio.</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

function SkillsPage() {
    return (
        <>
            <Seo
                title={`Skills | ${profileDetails.name}`}
                description="Structured skill map covering GenAI, agents, cloud, vector search, full-stack development, and engineering delivery."
            />

            <PageIntro
                eyebrow="Skills"
                title="A wide stack that still reads as coherent."
                description="The strongest story is not a long list of tools. It is a set of clusters that explain how this candidate ships AI products, scales them, and supports them with credible engineering depth."
                stats={[
                    { label: "Total skills", value: `${totalSkills}+` },
                    { label: "Advanced", value: `${advancedSkills}` },
                    { label: "Skill clusters", value: `${skillCategories.length}` },
                    { label: "Certifications", value: `${certifications.length}` },
                ]}
            />

            <div className="mt-8 grid gap-5 md:grid-cols-2">
                {skillCategories.map((category) => (
                    <SkillClusterCard key={category.category} category={category} expanded />
                ))}
            </div>

            <section className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                <ProofStackCard
                    eyebrow="Coding Profiles"
                    title="Problem solving proof that makes the rest of the portfolio feel more credible."
                    description="Competitive programming does not replace product work, but it strengthens the case that the engineering is grounded in rigorous practice."
                    items={codingProfilesData}
                    renderItem={(item) => <CodingCard key={item.label} item={item} />}
                />

                <div className="panel-shell rounded-[2rem] p-6 sm:p-8">
                    <p className="section-kicker">Certifications</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">
                        External validation across AI, cloud, data, and software foundations.
                    </h3>
                    <div className="mt-6 grid gap-3">
                        {certifications.map((cert) => (
                            <a
                                key={cert.title}
                                href={cert.link}
                                target="_blank"
                                rel="noreferrer"
                                className="list-row"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="rounded-2xl bg-amber-100 p-2 text-amber-700">
                                        <Award className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-[color:var(--ink)]">{cert.title}</h4>
                                        <p className="mt-1 text-sm leading-6 text-[color:var(--muted)]">
                                            Public credential link available for quick recruiter verification.
                                        </p>
                                    </div>
                                </div>
                                <ExternalLink className="h-4 w-4 text-[color:var(--muted)]" />
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

function ContactPage() {
    return (
        <>
            <Seo
                title={`Contact | ${profileDetails.name}`}
                description="Contact and recruiter summary for this dummy candidate profile, including role fit, location, project proof, and quick links."
            />

            <PageIntro
                eyebrow="Contact"
                title="Everything a recruiter needs to move this profile forward."
                description="This page keeps the closeout simple: direct reachability, role fit, strongest screening signals, and a clear reason to continue the conversation."
                stats={[
                    { label: "Role fit", value: "GenAI / SWE" },
                    { label: "Location", value: "India" },
                    { label: "Portfolio signals", value: "Public" },
                    { label: "Response path", value: "Direct email" },
                ]}
            />

            <section className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="panel-shell rounded-[2rem] p-6 sm:p-8">
                    <p className="section-kicker">Reach Out</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">
                        Contact details and external profiles.
                    </h3>
                    <div className="mt-6 grid gap-3">
                        <ContactMethod icon={Mail} label="Email" value={profileDetails.email} href={`mailto:${profileDetails.email}`} />
                        <ContactMethod icon={Phone} label="Phone" value={profileDetails.phone} />
                        <ContactMethod icon={Linkedin} label="LinkedIn" value="linkedin.com/in/test" href={profileDetails.socials.linkedin} />
                        <ContactMethod icon={Github} label="GitHub" value="github.com/example/test" href={profileDetails.socials.github} />
                        <ContactMethod icon={Trophy} label="LeetCode" value="programmer3824" href={profileDetails.socials.leetcodePrimary} />
                        <ContactMethod icon={Globe} label="Portfolio" value="test.dev" href={profileDetails.socials.portfolio} />
                    </div>
                </div>

                <div className="grid gap-6">
                    <div className="panel-shell rounded-[2rem] p-6 sm:p-8">
                        <p className="section-kicker">Fast Summary</p>
                        <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">
                            Why this profile is shortlist-friendly.
                        </h3>
                        <div className="mt-6 space-y-3">
                            <BulletPoint text="Visible AI product work with multiple live demos and public repos." />
                            <BulletPoint text="Competitive programming proof reinforces technical depth and interview readiness." />
                            <BulletPoint text="Certifications give recruiters a second layer of external validation." />
                            <BulletPoint text="Portfolio design is deliberately optimized for quick, confident screening." />
                        </div>
                    </div>

                    <div className="panel-shell rounded-[2rem] p-6 sm:p-8">
                        <p className="section-kicker">Recruiter FAQ</p>
                        <div className="mt-5 grid gap-3">
                            {recruiterFaqs.map((item) => (
                                <div key={item.question} className="subtle-card">
                                    <h4 className="text-base font-semibold text-[color:var(--ink)]">{item.question}</h4>
                                    <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{item.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

function PageIntro({
    eyebrow,
    title,
    description,
    stats,
}: {
    eyebrow: string;
    title: string;
    description: string;
    stats: Array<{ label: string; value: string }>;
}) {
    return (
        <section className="panel-shell rounded-[2.2rem] p-6 sm:p-8">
            <p className="section-kicker">{eyebrow}</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-[color:var(--ink)] sm:text-5xl">
                {title}
            </h2>
            <p className="mt-4 max-w-4xl text-base leading-8 text-[color:var(--muted)]">
                {description}
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="subtle-card">
                        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--muted)]">{stat.label}</p>
                        <div className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">{stat.value}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

function SectionHeading({
    eyebrow,
    title,
    description,
    action,
}: {
    eyebrow: string;
    title: string;
    description: string;
    action?: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
                <p className="section-kicker">{eyebrow}</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--ink)] sm:text-4xl">
                    {title}
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-[color:var(--muted)]">
                    {description}
                </p>
            </div>
            {action}
        </div>
    );
}

function SnapshotRow({
    icon: Icon,
    label,
    value,
}: {
    icon: LucideIcon;
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-center gap-4 rounded-[1.5rem] border border-[color:var(--line)] bg-[rgba(255,255,255,0.7)] px-4 py-4">
            <IconBadge icon={Icon} tone="blue" />
            <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--muted)]">{label}</p>
                <p className="mt-1 text-sm font-medium text-[color:var(--ink)]">{value}</p>
            </div>
        </div>
    );
}

function ProjectCard({
    project,
    featured = false,
}: {
    project: ProjectData;
    featured?: boolean;
}) {
    const Icon = iconMap[project.iconName] ?? Rocket;

    return (
        <article className={`project-card ${featured ? "project-card-featured" : ""}`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                    <IconBadge icon={Icon} tone={featured ? "amber" : "slate"} />
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="info-tag">{project.category}</span>
                            <span className="info-tag info-tag-muted">{project.status}</span>
                            <span className="info-tag info-tag-muted">{project.year}</span>
                        </div>
                        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">
                            {project.title}
                        </h3>
                        {project.tagline && (
                            <p className="mt-2 text-sm font-medium text-[color:var(--accent)]">{project.tagline}</p>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="action-pill">
                            Live
                            <ExternalLink className="h-4 w-4" />
                        </a>
                    )}
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="action-pill">
                            GitHub
                            <Github className="h-4 w-4" />
                        </a>
                    )}
                </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-[color:var(--muted)]">{project.description}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                    <div key={metric.label} className="metric-box">
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--muted)]">{metric.label}</p>
                        <div className="mt-2 text-xl font-semibold tracking-[-0.04em] text-[color:var(--ink)]">{metric.value}</div>
                    </div>
                ))}
            </div>

            <div className="mt-6 space-y-3">
                {project.outcomes.map((outcome) => (
                    <BulletPoint key={outcome} text={outcome} />
                ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                    <span key={tech} className="tech-pill">
                        {tech}
                    </span>
                ))}
            </div>
        </article>
    );
}

function SkillClusterCard({
    category,
    expanded = false,
}: {
    category: SkillCategory;
    expanded?: boolean;
}) {
    const Icon = iconMap[category.iconName] ?? Code2;
    const advancedCount = category.skills.filter((skill) => skill.level === "Advanced").length;

    return (
        <article className="panel-shell rounded-[2rem] p-6">
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-4">
                    <IconBadge icon={Icon} tone="blue" />
                    <div>
                        <h3 className="text-2xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">
                            {category.category}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{category.description}</p>
                    </div>
                </div>
                <div className="rounded-full bg-[color:var(--accent-soft)] px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-[color:var(--accent)]">
                    {advancedCount} advanced
                </div>
            </div>

            <div className="mt-5 grid gap-2">
                {category.skills.slice(0, expanded ? category.skills.length : 5).map((skill) => (
                    <div key={skill.name} className="skill-row">
                        <div>
                            <p className="text-sm font-semibold text-[color:var(--ink)]">{skill.name}</p>
                            {skill.company && (
                                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                                    {skill.company}
                                </p>
                            )}
                        </div>
                        <span className={`level-pill level-${skill.level.toLowerCase()}`}>{skill.level}</span>
                    </div>
                ))}
            </div>
        </article>
    );
}

function ProofStackCard<T>({
    eyebrow,
    title,
    description,
    items,
    renderItem,
}: {
    eyebrow: string;
    title: string;
    description: string;
    items: T[];
    renderItem: (item: T) => ReactNode;
}) {
    return (
        <section className="panel-shell rounded-[2rem] p-6 sm:p-8">
            <p className="section-kicker">{eyebrow}</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--ink)]">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{description}</p>
            <div className="mt-6 grid gap-3">{items.map(renderItem)}</div>
        </section>
    );
}

function CodingCard({
    item,
    compact = false,
}: {
    item: CodingProfileData;
    compact?: boolean;
}) {
    return (
        <a href={item.href} target="_blank" rel="noreferrer" className={`list-row ${compact ? "list-row-compact" : ""}`}>
            <div className="flex items-start gap-3">
                <div className="rounded-2xl bg-[rgba(255,255,255,0.84)] p-2 text-[color:var(--ink)] ring-1 ring-[color:var(--line)]">
                    {codingIconMap[item.iconName] ?? <Code2 className="h-5 w-5" />}
                </div>
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-semibold text-[color:var(--ink)]">{item.label}</h4>
                        <span className="info-tag info-tag-muted">{item.stats}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{item.desc}</p>
                </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[color:var(--muted)]" />
        </a>
    );
}

function WritingCard({
    post,
}: {
    post: BlogPost;
}) {
    const Icon = iconMap[post.icon] ?? FileText;

    return (
        <article className="subtle-card">
            <div className="flex items-start gap-4">
                <IconBadge icon={Icon} tone="emerald" />
                <div>
                    <div className="flex flex-wrap gap-2">
                        <span className="info-tag info-tag-muted">{post.date}</span>
                        <span className="info-tag info-tag-muted">{post.readTime}</span>
                    </div>
                    <h4 className="mt-3 text-lg font-semibold tracking-[-0.03em] text-[color:var(--ink)]">{post.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{post.excerpt}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                            <span key={tag} className="tech-pill">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    );
}

function BulletPoint({ text }: { text: string }) {
    return (
        <div className="flex items-start gap-3">
            <Star className="mt-1 h-4 w-4 text-[color:var(--accent)]" />
            <p className="text-sm leading-6 text-[color:var(--muted)]">{text}</p>
        </div>
    );
}

function ContactMethod({
    icon: Icon,
    label,
    value,
    href,
}: {
    icon: LucideIcon;
    label: string;
    value: string;
    href?: string;
}) {
    const content = (
        <>
            <div className="flex items-start gap-4">
                <IconBadge icon={Icon} tone="amber" />
                <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[color:var(--muted)]">{label}</p>
                    <p className="mt-2 text-sm font-medium text-[color:var(--ink)]">{value}</p>
                </div>
            </div>
            {href && <ArrowUpRight className="h-4 w-4 text-[color:var(--muted)]" />}
        </>
    );

    if (href) {
        return (
            <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="list-row">
                {content}
            </a>
        );
    }

    return <div className="list-row">{content}</div>;
}

export default function App() {
    return (
        <HelmetProvider>
            <Router>
                <ScrollToTop />
                <Routes>
                    <Route element={<AppLayout />}>
                        <Route path="/" element={<OverviewPage />} />
                        <Route path="/projects" element={<ProjectsPage />} />
                        <Route path="/skills" element={<SkillsPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/privacy" element={<PrivacyPage />} />
                        <Route path="/terms" element={<TermsPage />} />
                        <Route path="/about" element={<Navigate to="/" replace />} />
                        <Route path="/blogs" element={<Navigate to="/" replace />} />
                        <Route path="/writing" element={<Navigate to="/" replace />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Routes>
            </Router>
        </HelmetProvider>
    );
}
