import { ArrowLeft, ArrowUpRight, Check, FileDown, ShieldAlert } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { PageHero } from '../components/PageHero'
import { ProductCard } from '../components/ProductCard'
import { SEO } from '../components/SEO'
import { getCategory, getProduct, products } from '../data/products'
import NotFound from './NotFound'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  if (!product) return <NotFound />
  const category = getCategory(product.category)
  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 3)

  return (
    <>
      <SEO title={`${product.name} ${product.code}`} description={`${product.summary} View Red Dragon Hardware reference numbers, dimensions and product specifications.`} />
      <PageHero eyebrow={category.name} title={product.name} description={product.summary} parent={{ label: 'Products', to: '/products' }} current={product.code} />
      <section className="section">
        <div className="container product-detail">
          <div className="product-detail-visual"><img src={product.image} alt={product.name} width="800" height="800" /></div>
          <div className="product-detail-copy">
            <p className="kicker">Product {product.code}</p>
            <h1>{product.name}</h1>
            <p className="detail-description">{product.description}</p>
            <ul className="feature-list">{product.features.map((feature) => <li key={feature}><Check size={18} /> {feature}</li>)}</ul>
            <div className="button-row">
              <Link to={`/contact?product=${product.slug}`} className="button button-primary">Request a Quote <ArrowUpRight size={17} /></Link>
              <a href="/documents/RedDragon-Hardware-Catalogue-2026.pdf" className="button button-outline" download><FileDown size={17} /> Catalogue</a>
            </div>
          </div>
        </div>
      </section>
      <section className="section spec-section">
        <div className="container">
          <div className="spec-heading"><h2>Technical specifications</h2><span>Source: Red Dragon Hardware Product Catalogue 2026</span></div>
          <div className="table-wrap" tabIndex={0} aria-label={`${product.name} specifications table`}>
            <table><thead><tr>{product.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{product.table.rows.map((row, index) => <tr key={`${row[0]}-${index}`}>{row.map((cell, cellIndex) => <td key={`${cellIndex}-${cell}`}>{cell}</td>)}</tr>)}</tbody></table>
          </div>
          {product.note && <p className="spec-note">{product.note}</p>}
          <div className="safety-note"><ShieldAlert size={23} /><p>Lifting operations require a compatible, correctly specified system and an approved lifting design. Confirm element weight, load direction, concrete strength, reinforcement, edge distances and applicable local requirements with qualified personnel before use.</p></div>
          <Link to={`/products?category=${product.category}`} className="text-link"><ArrowLeft size={17} /> Back to {category.name}</Link>
        </div>
      </section>
      {related.length > 0 && <section className="section related-section"><div className="container"><div className="section-header"><h2 className="section-title">More from this system</h2><p className="lede">Compatible and complementary products from the {category.name} range.</p></div><div className="product-grid">{related.map((item) => <ProductCard key={item.slug} product={item} />)}</div></div></section>}
    </>
  )
}
