import { useMemo, useState } from 'react'
import { FileDown, Search } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { PageHero } from '../components/PageHero'
import { ProductCard } from '../components/ProductCard'
import { SEO } from '../components/SEO'
import { categories, products, type CategoryId } from '../data/products'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('category')
  const active = categories.some((category) => category.id === requested) ? requested as CategoryId : 'all'
  const [query, setQuery] = useState('')
  const visible = useMemo(() => products.filter((product) => {
    const inCategory = active === 'all' || product.category === active
    const haystack = `${product.name} ${product.code} ${product.summary} ${product.table.rows.flat().join(' ')}`.toLowerCase()
    return inCategory && haystack.includes(query.trim().toLowerCase())
  }), [active, query])

  const chooseCategory = (category: string) => {
    setParams(category === 'all' ? {} : { category })
  }

  return (
    <>
      <SEO title="Precast Lifting & Fixing Products" description="Browse all 26 Red Dragon Hardware products across rapid lifting, heavy lifting, thread, plastic, magnetic and cast-in accessory systems." />
      <PageHero eyebrow="2026 product range" title="Products built to work as a system." description="Search the complete Red Dragon catalogue by product or reference. Every detail page includes the original specifications, dimensions and available configurations." />
      <section className="section">
        <div className="container">
          <div className="catalogue-tools">
            <div className="search-field">
              <Search size={19} aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search product, code or keyword…" aria-label="Search products" />
            </div>
            <div className="filter-row" aria-label="Filter by product system">
              <button className="filter-chip" type="button" aria-pressed={active === 'all'} onClick={() => chooseCategory('all')}>All systems</button>
              {categories.map((category) => <button key={category.id} className="filter-chip" type="button" aria-pressed={active === category.id} onClick={() => chooseCategory(category.id)}>{category.shortName}</button>)}
            </div>
          </div>
          <div className="results-line"><span>{visible.length} of {products.length} products</span><span>Specifications from the 2026 catalogue</span></div>
          {visible.length ? <div className="product-grid">{visible.map((product) => <ProductCard key={product.slug} product={product} />)}</div> : (
            <div className="empty-state"><h2>No matching products</h2><p>Try another product name, reference number or system.</p><button type="button" className="button button-dark" onClick={() => { setQuery(''); chooseCategory('all') }}>Clear filters</button></div>
          )}
          <div className="catalogue-download">
            <div><h2>Need the complete technical reference?</h2><p>Download our original 19-page catalogue — unchanged and ready for your project team.</p></div>
            <a className="button button-dark" href="/documents/RedDragon-Hardware-Catalogue-2026.pdf" download><FileDown size={17} /> Download PDF · 2026 edition</a>
          </div>
        </div>
      </section>
    </>
  )
}
