import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { ProjectList } from "@/components/project-list"

export const metadata = { title: "Projects — Vrishn Viswa" }

export default function ProjectsPage() {
  return (
    <main className="site-shell archive">
      <Navigation />
      <Link href="/#portfolio" className="more"><ArrowLeft size={16} /> Back home</Link>
      <h1>All projects<span>.</span></h1>
      <ProjectList />
    </main>
  )
}
