import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { SEO } from '../components/SEO'

export default function NotFound() {
  return <section className="not-found"><SEO title="Page Not Found" description="The requested Red Dragon Hardware page could not be found." /><div className="narrow-container"><p className="kicker">404 · Page not found</p><h1 className="page-title">This connection doesn’t exist.</h1><p className="lede" style={{ marginInline: 'auto' }}>Return to the product catalogue or continue to the homepage.</p><div className="button-row" style={{ justifyContent: 'center' }}><Link to="/" className="button button-dark"><ArrowLeft size={17} /> Home</Link><Link to="/products" className="button button-outline">View Products</Link></div></div></section>
}
