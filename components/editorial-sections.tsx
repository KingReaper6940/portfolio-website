import Link from "next/link"
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react"
import { ProjectList } from "@/components/project-list"
import { Contributions } from "@/components/contributions"

const experiences = [
  {
    period: "Jun – Aug 2026",
    company: "KreupAI Technologies",
    role: "AI/ML Engineering Intern",
    description: "I worked on DaftarAI, an accounting assistant. I improved how it calls tools and handles errors.",
  },
  {
    period: "Aug – Dec 2025",
    company: "Perplexity AI",
    role: "Campus Ambassador",
    description: "I showed 500+ Penn State students how to use Perplexity for research and coursework. Over 20% of attendees became active users.",
  },
]

export function EditorialSections() {
  return (
    <>
      <section id="portfolio" className="section">
        <div className="section-header">
          <h2>Projects</h2>
          <Link className="more" href="/projects">All projects <ArrowRight size={16} /></Link>
        </div>
        <ProjectList featured />
      </section>

      <section id="experience" className="section">
        <h2>Experience</h2>
        {experiences.map(({ company, period, role, description }) => (
          <article className="job" key={company}>
            <h3>{company}</h3>
            <span>{period}</span>
            <div>
              <strong>{role}</strong>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </section>

      <Contributions />

      <footer id="contact">
        <a href="mailto:vms5663@psu.edu">vms5663@psu.edu <ArrowUpRight size={16} /></a>
        <a href="#top">Back to top <ArrowUp size={15} /></a>
      </footer>
    </>
  )
}
