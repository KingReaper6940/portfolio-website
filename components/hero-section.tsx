import Image from "next/image"
import { Github, Linkedin, Mail } from "lucide-react"

export function HeroSection() {
  return (
    <section className="hero-section" aria-label="Introduction">
      <div className="hero-copy">
        <h1>Vrishn Viswa<span>.</span></h1>
        <p>I build developer tools and write GPU kernels for AI models.</p>
        <p>I’m studying AI engineering at Penn State and data science at IIT Madras.</p>
        <p>
          My <a href="#open-source">open-source work</a> includes fixes for Google Cloud’s Python libraries and Azure Functions.
        </p>
        <nav className="socials" aria-label="Contact and social links">
          <a className="email" href="mailto:vms5663@psu.edu"><Mail size={17} />Email me</a>
          <a href="https://github.com/KingReaper6940" aria-label="GitHub" target="_blank" rel="noreferrer"><Github /></a>
          <a href="https://www.linkedin.com/in/vrishn-viswa-sathyamoorthy-5bb930281" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
          <a href="https://x.com/vrishnviswa" aria-label="X" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
              <path d="M2 2h6.4l5.1 6.9L19.4 2H22l-7.3 8.5L22.9 22h-6.4l-5.7-7.9L4 22H1.4l8.2-9.5L2 2Zm3.5 1.8 12 16.4h1.9L7.5 3.8h-2Z" />
            </svg>
          </a>
        </nav>
      </div>
      <Image src="/images/old-main.webp" width={1340} height={893}
        alt="A blue ink sketch of Old Main at Penn State" priority />
    </section>
  )
}
