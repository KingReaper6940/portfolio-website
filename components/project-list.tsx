import Image from "next/image"
import { ArrowUpRight, Github } from "lucide-react"

type Project = {
  title: string
  illustration: string
  description: string
  tech: string[]
  github?: string
  live?: string
  liveLabel?: string
  marketplace?: string
}

const projects: Project[] = [
  {
    title: "MoEscope",
    illustration: "moescope",
    description: "See how a language model routes tokens to different experts and how that affects GPU performance.",
    tech: ["Python", "Triton", "PyTorch", "OLMoE", "Astro"],
    live: "https://moescope.pages.dev/",
    github: "https://github.com/KingReaper6940/MoE-Scope",
  },
  {
    title: "MandatePass",
    illustration: "mandatepass",
    description: "Set limits on what an AI agent can do on your behalf and get a signed receipt for each action.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "MCP"],
  },
  {
    title: "RouteKernel",
    illustration: "routekernel",
    description: "A runtime that groups tokens by expert and runs them on NVIDIA and AMD GPUs.",
    tech: ["Python", "PyTorch", "Triton", "WGPU", "WGSL", "Vulkan"],
    github: "https://github.com/KingReaper6940/Route-kernel",
  },
  {
    title: "Cursor Prompt Enhancer",
    illustration: "cursor-prompt-enhancer",
    description: "Rewrite prompts without leaving your editor. 7.4K downloads on Open VSX.",
    tech: ["TypeScript", "VS Code API", "AI/ML", "Open VSX"],
    live: "https://open-vsx.org/extension/VrishnViswaSathyamoorthy/cursor-prompt-enhancer",
    liveLabel: "Open VSX",
    github: "https://github.com/KingReaper6940/CursorEnhancer",
  },
  {
    title: "Cursor for Speech",
    illustration: "cursor-for-speech",
    description: "Dictate prompts in Cursor or VS Code. 7K combined downloads and installs across Open VSX and the VS Code Marketplace.",
    tech: ["TypeScript", "Whisper", "VS Code API"],
    live: "https://open-vsx.org/extension/KingReaper96420/cursorforspeech",
    liveLabel: "Open VSX",
    marketplace: "https://marketplace.visualstudio.com/items?itemName=VrishnViswaSathyamoorthy.cursorforspeech",
    github: "https://github.com/KingReaper96420/cursorforspeech",
  },
  {
    title: "Helios.ai",
    illustration: "helios-ai",
    description: "Compare forecasts from three weather models and see severe weather alerts on a map. Built for the Google Developer Hackathon.",
    tech: ["JavaScript", "Leaflet.js", "CSS", "Gemini AI", "Vercel Functions", "OpenRouter"],
    live: "https://helios-ai-nine.vercel.app",
    github: "https://github.com/KingReaper6940/Helios.ai",
  },
  {
    title: "Terminal Arcade",
    illustration: "terminal-arcade",
    description: "Play nine multiplayer games over SSH, right in your terminal. Built at HackPSU Spring 2026.",
    tech: ["Go", "Charmbracelet", "SSH", "Google Gemini", "Bubble Tea", "Lip Gloss"],
    live: "https://devpost.com/software/terminal-games-8onpsk",
    liveLabel: "Devpost",
    github: "https://github.com/rishabhsai/terminalgames",
  },
  {
    title: "Nova Home Assistant",
    illustration: "nova-home-assistant",
    description: "A voice assistant that controls devices around the house. A finalist at the Compile 06 hackathon.",
    tech: ["React", "Vite", "FastAPI", "Python", "Vercel"],
    live: "https://novabotlanding.vercel.app/landing",
    github: "https://github.com/rishabhsai/Nova-Home-Assitant",
  },
  {
    title: "AI App Creation Agency",
    illustration: "ai-app-creation-agency",
    description: "A service that builds custom mobile and web apps for creators.",
    tech: ["Next.js", "AI/ML", "React Native", "Node.js", "OpenAI API", "Stripe API", "Firebase"],
    live: "https://v0-brillance-saa-s-landing-page-nine-teal.vercel.app/",
  },
  {
    title: "Royale Recap",
    illustration: "royale-recap",
    description: "Turn your Clash Royale battle history and stats into a downloadable poster.",
    tech: ["Next.js", "TypeScript", "Clash Royale API", "Canvas", "TailwindCSS", "Vercel"],
    live: "https://www.royalerecap.com/",
  },
  {
    title: "Aura",
    illustration: "aura",
    description: "Track your mood and spot patterns over time. Aura won the University of West London National Science Fair.",
    tech: ["React", "D3.js", "Firebase", "Material-UI", "Chart.js", "Machine Learning"],
    github: "https://github.com/KingReaper6940/Aura",
  },
  {
    title: "Vynn AIO Content",
    illustration: "vynn-aio-content",
    description: "A workspace for drafting, editing and organizing posts across different formats.",
    tech: ["Next.js", "Python", "OpenAI API", "TypeScript", "TailwindCSS", "PostgreSQL"],
    github: "https://github.com/KingReaper6940/Vynnn",
  },
  {
    title: "Clone Date AI",
    illustration: "clone-date-ai",
    description: "A dating app that suggests matches and helps start conversations.",
    tech: ["React", "Node.js", "AI/ML", "MongoDB", "Express", "Socket.io"],
    github: "https://github.com/rishabhsai/clone-date-ai",
  },
  {
    title: "Briefly",
    illustration: "briefly",
    description: "Summarize long documents and choose how short you want the result to be.",
    tech: ["Python", "NLP", "FastAPI", "React", "OpenAI API", "TensorFlow"],
    github: "https://github.com/rishabhsai/briefly",
  },
  {
    title: "Hidaya Spirit Guide",
    illustration: "hidaya-spirit-guide",
    description: "Explore Islamic teachings and find resources for daily practice.",
    tech: ["React Native", "Firebase", "AI/ML", "Node.js", "MongoDB"],
    github: "https://github.com/rishabhsai/-Hidaya-spiritguide/tree/Viswa's-Branch",
  },
  {
    title: "TrendFlip AI",
    illustration: "trendflip-ai",
    description: "Compare shopping trends across products and categories.",
    tech: ["Next.js", "Python", "TensorFlow", "PostgreSQL", "OpenAI API"],
  },
  {
    title: "Project One",
    illustration: "project-one",
    description: "My first paid web project, a site for a management company.",
    tech: ["Next.js", "TypeScript", "CSS", "JavaScript", "Vercel"],
    live: "https://project-one-j8f2-adqr6d70e-kingreaper6940s-projects.vercel.app/",
    github: "https://github.com/KingReaper6940/project-one",
  },
  {
    title: "Veswo Bot",
    illustration: "veswo-bot",
    description: "A chatbot that answers common customer support questions.",
    tech: ["Python", "NLP", "FastAPI", "React", "MongoDB"],
    github: "https://github.com/KingReaper6940/Veswo1-bot",
  },
  {
    title: "Nittany Eats",
    illustration: "nittany-eats",
    description: "Order from local restaurants and track deliveries around Penn State.",
    tech: ["React Native", "Node.js", "Express", "MongoDB", "Stripe API"],
    github: "https://github.com/KingReaper6940/nittany-eats",
  },
]

export function ProjectList({ featured = false }: { featured?: boolean }) {
  const entries = featured ? projects.slice(0, 6) : projects
  return (
    <div className="project-list">
      {entries.map(({ title, illustration, description, tech, live, liveLabel, marketplace, github }) => (
        <article key={title}>
          <Image src={`/images/projects/${illustration}.webp`} alt="" width={228} height={206} />
          <h3>{title}</h3>
          <p>{description}</p>
          <div className="project-meta">
            <span>{(featured ? tech.slice(0, 2) : tech).join(" · ")}</span>
            <div>
              {live && <a href={live} target="_blank" rel="noreferrer" aria-label={`${title} — ${liveLabel ?? "website"}`}>
                {liveLabel ?? "Visit"} <ArrowUpRight size={15} />
              </a>}
              {marketplace && <a href={marketplace} target="_blank" rel="noreferrer">
                Marketplace <ArrowUpRight size={15} />
              </a>}
              {github && <a href={github} target="_blank" rel="noreferrer" aria-label={`${title} on GitHub`}>
                <Github size={18} />
              </a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
