import { useMemo, useState, type ReactNode } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { profileDetails } from "@/data/siteMetadata";
import { blogPosts, certifications, codingProfilesData, projectsData, skillCategories } from "@/data/portfolioData";

type Message = {
    role: "user" | "assistant";
    content: ReactNode;
};

type ChatWidgetProps = {
    renderLink?: (props: { to: string; className: string; children: ReactNode }) => ReactNode;
};

const starterQuestions = [
    "What roles fit this dummy profile best?",
    "Which projects should a recruiter open first?",
    "What are the strongest proof signals?",
    "How can I contact him?",
];

export default function ChatWidget({ renderLink }: ChatWidgetProps) {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content: `Hi, I can summarize ${profileDetails.name}'s projects, skills, certifications, coding profiles, and contact details.`,
        },
    ]);

    const contactLink = useMemo(() => {
        const className = "text-[color:var(--accent)] underline underline-offset-2";
        if (renderLink) {
            return renderLink({ to: "/contact", className, children: "contact page" });
        }
        return <a href="/contact" className={className}>contact page</a>;
    }, [renderLink]);

    const replyFor = (text: string): ReactNode => {
        const q = text.toLowerCase();

        if (q.includes("role") || q.includes("fit") || q.includes("hire")) {
            return "The portfolio is tuned for GenAI engineer, applied AI engineer, AI product engineer, and strong full-stack roles with clear AI or platform depth.";
        }

        if (q.includes("project") || q.includes("open first")) {
            const topProjects = projectsData.filter((project) => project.featured).slice(0, 3).map((project) => project.title);
            return `Start with ${topProjects.join(", ")}. They show live product work, AI depth, and strong execution signals quickly.`;
        }

        if (q.includes("skill")) {
            return `There are ${skillCategories.length} skill clusters and ${skillCategories.reduce((sum, category) => sum + category.skills.length, 0)} mapped skills. Strongest lanes are GenAI, agents, cloud delivery, full-stack shipping, and retrieval systems.`;
        }

        if (q.includes("proof") || q.includes("signal") || q.includes("strength")) {
            return `Top proof signals: ${projectsData.filter((project) => project.link).length} live products, ${certifications.length} public certifications, ${codingProfilesData[0]?.stats ?? "2500+ • Guardian"} on LeetCode, and 1000+ solved DSA problems.`;
        }

        if (q.includes("cert")) {
            return `There are ${certifications.length} certifications across Oracle, AWS, IBM, Azure, and data foundations.`;
        }

        if (q.includes("write") || q.includes("blog")) {
            return `The portfolio includes ${blogPosts.length} writing-style insight cards that explain product thinking, AI UX, security, and recruiter-focused presentation.`;
        }

        if (q.includes("contact") || q.includes("email")) {
            return (
                <>
                    Reach out at{" "}
                    <a href={`mailto:${profileDetails.email}`} className="text-[color:var(--accent)] underline underline-offset-2">
                        {profileDetails.email}
                    </a>
                    {" "}or use the {contactLink}.
                </>
            );
        }

        return "Try asking about roles, featured projects, proof signals, certifications, skills, or contact details.";
    };

    const submit = (text: string) => {
        const trimmed = text.trim();
        if (!trimmed) {
            return;
        }

        setMessages((previous) => [
            ...previous,
            { role: "user", content: trimmed },
            { role: "assistant", content: replyFor(trimmed) },
        ]);
        setInput("");
    };

    return (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
            {open && (
                <div className="w-[360px] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-[1.9rem] border border-[color:var(--line)] bg-[rgba(249,247,242,0.96)] shadow-[0_24px_70px_rgba(12,20,31,0.24)] backdrop-blur-xl">
                    <div className="flex items-center justify-between border-b border-[color:var(--line)] px-5 py-4">
                        <div>
                            <p className="text-sm font-semibold text-[color:var(--ink)]">Recruiter Helper</p>
                            <p className="text-xs text-[color:var(--muted)]">Quick local answers from portfolio data</p>
                        </div>
                        <button onClick={() => setOpen(false)} className="rounded-full p-2 text-[color:var(--muted)] transition hover:bg-white">
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    <div className="max-h-[420px] space-y-3 overflow-y-auto px-4 py-4">
                        {messages.map((message, index) => (
                            <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                                <div
                                    className={`max-w-[88%] rounded-[1.2rem] px-4 py-3 text-sm leading-6 ${
                                        message.role === "user"
                                            ? "bg-[color:var(--ink)] text-white"
                                            : "bg-white text-[color:var(--muted)]"
                                    }`}
                                >
                                    {message.content}
                                </div>
                            </div>
                        ))}

                        {messages.length === 1 && (
                            <div className="flex flex-wrap gap-2 pt-1">
                                {starterQuestions.map((question) => (
                                    <button
                                        key={question}
                                        onClick={() => submit(question)}
                                        className="rounded-full border border-[color:var(--line)] bg-white px-3 py-1.5 text-xs font-semibold text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                                    >
                                        {question}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="border-t border-[color:var(--line)] px-4 py-3">
                        <div className="flex items-center gap-2 rounded-full border border-[color:var(--line)] bg-white px-3 py-2">
                            <input
                                value={input}
                                onChange={(event) => setInput(event.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key === "Enter") {
                                        event.preventDefault();
                                        submit(input);
                                    }
                                }}
                                placeholder="Ask about projects or hiring fit..."
                                className="flex-1 bg-transparent text-sm text-[color:var(--ink)] outline-none placeholder:text-[color:var(--muted)]"
                            />
                            <button
                                onClick={() => submit(input)}
                                className="rounded-full bg-[color:var(--ink)] p-2 text-white transition hover:opacity-90"
                            >
                                <Send className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <button
                onClick={() => setOpen((previous) => !previous)}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--ink)] text-white shadow-[0_18px_40px_rgba(12,20,31,0.32)] transition hover:-translate-y-0.5"
                aria-label="Toggle recruiter helper"
            >
                <MessageCircle className="h-5 w-5" />
            </button>
        </div>
    );
}
