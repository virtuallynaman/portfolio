// To add a project, add an object to this array. Images live in /public.
export const projects = [
    {
        title: "BitSpeech - AI Interview Practice Platform",
        live: "https://bitspeech.vercel.app/",
        github: "https://github.com/virtuallynaman/bitspeech",
        image: { src: "/bitspeech.webp", width: 1400, height: 679, alt: "BitSpeech" },
        bullets: [
            "Integrated the OpenAI Realtime API and Agents SDK over WebRTC for technical, behavioral, and mixed voice interviews with interruption handling and configurable roles, technologies, and difficulty levels.",
            "Generated competency scores and feedback with the OpenAI Responses API, validated outputs with Zod, and stored transcripts and evaluations in PostgreSQL using Drizzle ORM.",
            "Protected API routes with Better Auth and enabled Google and GitHub sign-in via OAuth. Enforced rate limits and per - user quotas to control spending on AI requests.",
            "Achieved Lighthouse scores of 96–99 Performance, 96–100 Accessibility, and 100 SEO on core pages.",
        ],
    },
    {
        title: "Starward Budgets",
        live: "https://starward-budgets.vercel.app/",
        github: "https://github.com/virtuallynaman/starward-budgets",
        image: { src: "/starward-budgets.webp", width: 1400, height: 679, alt: "Starward Budgets login screen" },
        bullets: [
            "Developed a budgeting app that lets users create budgets, log expenses, assign colors to label them, and track total, spent, and remaining balances with live progress bars (React, Express, Node).",
            "Designed relational tables for budgets & expenses using PostgreSQL and wrote optimized SQL queries for real-time aggregates.",
            "Implemented JWT-based signup/login to secure personal finance data and deployed the app on Vercel.",
        ],
    },
]
