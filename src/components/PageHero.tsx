import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

interface PageHeroProps {
  eyebrow: string
  title: string
  description: string
  parent?: { label: string; to: string }
  current?: string
}

export function PageHero({ eyebrow, title, description, parent, current }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight aria-hidden="true" />
          {parent ? <><Link to={parent.to}>{parent.label}</Link><ChevronRight aria-hidden="true" /><span>{current}</span></> : <span>{title}</span>}
        </nav>
        <p className="kicker">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
        <p className="lede">{description}</p>
      </div>
    </section>
  )
}
