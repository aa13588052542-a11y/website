import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Product } from '../data/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.slug}`} className="product-card-image" aria-label={`View ${product.name}`}>
        <span className="product-code">{product.code}</span>
        <img src={product.image} alt={product.name} loading="lazy" width="600" height="450" />
      </Link>
      <div className="product-card-copy">
        <h2><Link to={`/products/${product.slug}`}>{product.name}</Link></h2>
        <p>{product.summary}</p>
        <Link to={`/products/${product.slug}`} className="text-link">View specifications <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </article>
  )
}
