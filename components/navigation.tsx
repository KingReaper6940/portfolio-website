import Link from "next/link"
import { ArrowDownToLine } from "lucide-react"

export function Navigation() {
  return (
    <header id="top">
      <nav className="site-nav" aria-label="Main">
        <Link className="wordmark" href="/" aria-label="Vrishn Viswa home">VV</Link>
        <Link href="/#portfolio">Projects</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#open-source">Open source</Link>
        <a className="resume" href="/VVS%20resume.pdf" download>
          Résumé <ArrowDownToLine size={15} aria-hidden />
        </a>
      </nav>
    </header>
  )
}
