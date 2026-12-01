import { ArrowRight, ArrowUpRight, Building2, Check, Construction, Factory, FileDown, ShieldCheck, Truck } from 'lucide-react'
import { Link } from 'react-router'
import { ClutchViewer } from '../components/ClutchViewer'
import { SEO } from '../components/SEO'
import { categories, products } from '../data/products'

const categoryImages: Record<string, string> = {
  rapid: 'lifting-clutch', heavy: 'ring-clutch', thread: 'swivel-lifting-eye', plastic: 'plastic-nailing-plate', magnetic: 'magnetic-box', other: 'cast-in-loop',
}

export default function Home() {
  return (
    <>
      <SEO title="Lifting & Fixing Systems for Precast Concrete" description="Red Dragon Hardware manufactures lifting clutches, precast anchors, swivel lifting devices, magnetic fixing accessories and cast-in loops in Hangzhou, China." />
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="kicker">Precast concrete lifting & fixing systems</p>
            <h1 className="display">Precast lifting.<span>Made to perform.</span></h1>
            <p className="lede">Engineered connections between crane and concrete. Explore our original 5T lifting clutch, then specify from six coordinated product systems.</p>
            <div className="button-row">
              <Link to="/contact?product=lifting-clutch" className="button button-primary">Request a Quote <ArrowUpRight size={17} /></Link>
              <Link to="/products" className="button button-outline">Explore Products <ArrowRight size={17} /></Link>
            </div>
            <div className="hero-meta">
              <span className="meta-item"><ShieldCheck size={17} /> Every clutch proof tensile tested twice</span>
              <span className="meta-item"><Check size={17} /> Unique serial traceability</span>
            </div>
          </div>
          <ClutchViewer />
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <div className="intro-statement">
            <p className="kicker">Hangzhou Red Dragon Hardware</p>
            <h2 className="section-title">Focused hardware for the entire precast handling cycle.</h2>
            <p className="lede">From mould preparation and casting to demoulding, transport and erection, our range supports the connections that keep precast production moving. Reliable products, consistent quality and responsive service — without unnecessary complexity.</p>
            <Link to="/about" className="text-link">Meet Red Dragon Hardware <ArrowRight size={17} /></Link>
          </div>
          <div className="intro-facts" aria-label="Catalogue overview">
            <div className="intro-fact"><strong>26</strong><span>Products in the 2026 catalogue</span></div>
            <div className="intro-fact"><strong>6</strong><span>Coordinated product systems</span></div>
            <div className="intro-fact"><strong>2×</strong><span>Proof tensile testing for every clutch</span></div>
            <div className="intro-fact"><strong>32T</strong><span>Largest spherical head anchor load group</span></div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} id="product-systems">
        <div className="container">
          <div className="section-header">
            <div><p className="kicker">Product systems</p><h2 className="section-title">One focused range.<br />Six ways to build.</h2></div>
            <p className="lede">Find compatible lifting, fixing and mould accessories by system, then review reference numbers and dimensions directly from our current catalogue.</p>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => {
              const product = products.find((item) => item.slug === categoryImages[category.id])!
              return (
                <Link to={`/products?category=${category.id}`} className="category-card" key={category.id}>
                  <div className="category-image"><img src={product.image} alt="" loading="lazy" /></div>
                  <div className="category-copy">
                    <span className="category-code">SYSTEM {String(index + 1).padStart(2, '0')}</span>
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                    <span className="text-link">View system <ArrowUpRight size={16} /></span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container manufacturing-feature">
          <div className="manufacturing-image">
            <img src="/images/manufacturing/robotic-welding.jpg" alt="Representative industrial robotic welding station" loading="lazy" />
            <span className="image-caption">Robotic welding technology · representative image</span>
          </div>
          <div>
            <p className="kicker">Robotic Welding & Manufacturing Capabilities</p>
            <h2 className="section-title">Repeatable welds. Controlled production.</h2>
            <p className="lede">Our welded steel components benefit from robotic welding technology, disciplined fabrication and careful inspection. The result is a production approach built around precision, consistency and efficient OEM manufacturing.</p>
            <ul className="capability-list">
              <li><Check size={18} /> Robotic and precision welding for steel components</li>
              <li><Check size={18} /> Controlled proof testing and serial traceability</li>
              <li><Check size={18} /> OEM and custom manufacturing on request</li>
            </ul>
            <div className="button-row"><Link to="/manufacturing" className="button button-light">Explore Manufacturing <ArrowRight size={17} /></Link></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div><p className="kicker">From factory to final lift</p><h2 className="section-title">Built around real precast workflows.</h2></div>
            <p className="lede">Coordinated anchors, clutches, lifting devices and mould accessories support each transfer of a precast element — with compatibility and approved lifting design at the centre.</p>
          </div>
          <div className="application-strip">
            <article className="application-item"><Factory size={27} /><h3>Precast production</h3><p>Position inserts, secure formwork and create matched recesses for reliable demoulding and in-plant handling.</p></article>
            <article className="application-item"><Truck size={27} /><h3>Yard & transport</h3><p>Move cured elements between production, storage and loading with matched, rated lifting connections.</p></article>
            <article className="application-item"><Building2 size={27} /><h3>Building erection</h3><p>Support controlled lifting and placement of walls, slabs, beams, columns and other precast components.</p></article>
            <article className="application-item"><Construction size={27} /><h3>Infrastructure</h3><p>Specify lifting and fixing hardware for heavy, repeatable concrete elements in civil construction.</p></article>
          </div>
          <div className="button-row"><Link to="/applications" className="button button-dark">Explore Applications <ArrowRight size={17} /></Link></div>
        </div>
      </section>

      <section className="quality-band">
        <div className="container quality-grid">
          <div className="quality-item"><strong>Proof tested</strong><p>Every lifting and ring clutch is proof tensile tested twice before delivery.</p></div>
          <div className="quality-item"><strong>Traceable</strong><p>Unique serial numbers connect each clutch to manufacturing and use records.</p></div>
          <div className="quality-item"><strong>Responsive</strong><p>Other sizes and special designs are available through our Hangzhou sales team.</p></div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-inner">
          <div><p className="kicker">Specify your next lift</p><h2 className="section-title">Send the reference. We’ll take it from there.</h2></div>
          <div className="cta-actions">
            <Link to="/contact" className="button button-primary">Request a Quote <ArrowUpRight size={17} /></Link>
            <a href="/documents/RedDragon-Hardware-Catalogue-2026.pdf" className="button button-outline" download><FileDown size={17} /> 2026 Catalogue</a>
          </div>
        </div>
      </section>
    </>
  )
}
