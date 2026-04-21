export const profileDetails = {
    name: "Test",
    alternateName: "Test",
    brand: "TEST",
    initials: "TST",
    shortRole: "AI Product Engineer",
    jobTitle: "AI Product Engineer, Applied AI Builder, and Full-Stack Developer",
    role: "Building recruiter-friendly AI products, dashboards, and cloud-backed systems end to end.",
    summary:
        "This is standalone dummy content for Version 5 so the experience stays fully functional without using any personal identity, real public profiles, or production portfolio links.",
    recruiterPitch:
        "Dummy shortlist-ready candidate profile for AI, product engineering, and full-stack roles with proof-style metrics, public-looking demo projects, and recruiter-first layout patterns.",
    location: "Remote / Demo City",
    email: "test@example.dev",
    phone: "+1 555 010 2048",
    availability: "Open to AI Product, Applied AI, and Full-Stack Roles",
    education: {
        school: "Demo Institute of Technology",
        degree: "B.Tech in Computer Science and Engineering",
        span: "2022 - 2026",
        score: "CGPA 8.31",
    },
    proofMetrics: [
        {
            label: "Projects Built",
            value: "18+",
            detail: "Standalone demos across AI, SaaS, infra, and dashboards",
        },
        {
            label: "Live Products",
            value: "6+",
            detail: "Dummy public demos recruiters can open immediately",
        },
        {
            label: "DSA Problems",
            value: "1000+",
            detail: "Interview-style problem-solving and consistency signal",
        },
        {
            label: "LeetCode",
            value: "2300+",
            detail: "Guardian-style competitive programming proof",
        },
        {
            label: "CodeChef",
            value: "3 Star",
            detail: "1600+ contest consistency signal",
        },
        {
            label: "Certifications",
            value: "12",
            detail: "Dummy Oracle, AWS, IBM, Azure, and data foundations",
        },
    ],
    hiringTags: [
        "AI product engineer",
        "Agentic systems",
        "RAG products",
        "Full-stack AI apps",
        "Cloud delivery",
        "Recruiter-friendly execution",
    ],
    recruiterChecklist: [
        "Standalone dummy GitHub-style footprint with AI, infra, and full-stack projects",
        "Competitive programming proof for problem-solving depth",
        "Dummy cloud and AI certifications that reinforce practical breadth",
        "Fast build velocity across products shipped in hours to days",
    ],
    socials: {
        portfolio: "https://test.dev",
        github: "https://github.com/example/test",
        linkedin: "https://www.linkedin.com/in/test/",
        leetcodePrimary: "https://leetcode.com/u/test/",
        leetcodeSecondary: "https://leetcode.com/u/test-2/",
        codechef: "https://www.codechef.com/users/test",
        codeforces: "https://codeforces.com/profile/test",
        interviewbit: "https://www.interviewbit.com/profile/test/",
        takeuforward: "https://takeuforward.org/plus/profile/test",
        codolio: "https://codolio.com/profile/test",
        credly: "https://www.credly.com/users/test",
    },
} as const;

export const siteMetadata = {
    siteUrl: "https://test.dev",
    title: 'Sairam Maruri | Portfolio-v5 ',
    applicationName: "Test Portfolio V5",
    defaultTitle: `${profileDetails.name} | ${profileDetails.shortRole}`,
    defaultDescription:
        "Recruiter-first dummy portfolio featuring shipped-style AI products, coding proof, certifications, and outcome-focused project storytelling.",
    manifestDescription: "Recruiter-first dummy AI engineer portfolio",
    previewImage: "/preview.png",
    twitterHandle: "@test",
    copyrightYear: 2026,
} as const;
