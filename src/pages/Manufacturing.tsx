import { ArrowUpRight, Bot, Check, FileSearch, Gauge, Layers3, PenTool, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { SEO } from '../components/SEO'

const processes = [
  { icon: PenTool, title: 'Product & OEM development', text: 'Standard catalogue products alongside other sizes and special designs prepared against customer requirements.' },
  { icon: Layers3, title: 'Steel component fabrication', text: 'Focused production of lifting clutches, anchors and related hardware using high-grade steel specified for the product.' },
  { icon: Bot, title: 'Robotic welding', text: 'Robotic welding technology supports controlled, repeatable weld paths for suitable steel component production.' },
  { icon: Gauge, title: 'Precision welding control', text: 'Careful attention to welding quality, reliable strength and surface condition across repeated production.' },
  { icon: ShieldCheck, title: 'Proof testing & marking', text: 'Every lifting and ring clutch is proof tensile tested twice and marked with a unique serial number before delivery.' },
  { icon: FileSearch, title: 'Specification support', text: 'Reference numbers, dimensions and load groups are clearly documented to support product selection and order review.' },
]

export default function Manufacturing() {
  return (
    <>
      <SEO title="Robotic Welding & Manufacturing Capabilities" description="Explore Red Dragon Hardware robotic welding, steel component fabrication, proof load testing, serial traceability and OEM manufacturing capabilities." />
      <PageHero eyebrow="Robotic Welding & Manufacturing Capabilities" title="Controlled processes. Consistent hardware." description="Robotic welding technology, steel component manufacturing and product-level verification come together in a focused precast hardware range." />
      <section className="section">
        <div className="container manufacturing-lead">
          <div className="manufacturing-lead-image"><img src="/images/manufacturing/welding-cell.jpg" alt="Representative advanced robotic welding cell" /></div>
          <div>
            <p className="kicker">Designed for repeatability</p>
            <h2 className="section-title">Precision where the load path depends on it.</h2>
            <p className="lede">Welded lifting devices demand more than a finished appearance. Our manufacturing approach combines appropriate steel, controlled welding and final verification to deliver consistent products for international precast customers.</p>
            <ul className="feature-list">
              <li><Check size={18} /> Robotic welding technology for repeatable production</li>
              <li><Check size={18} /> Intensive control of weld quality and surface condition</li>
              <li><Check size={18} /> Unique serial numbers on lifting and ring clutches</li>
              <li><Check size={18} /> OEM and custom manufacturing capabilities</li>
            </ul>
            <p className="spec-note">Equipment photography is representative; Red Dragon factory images can be substituted when supplied.</p>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header"><div><p className="kicker">Manufacturing workflow</p><h2 className="section-title">From requirement to verified delivery.</h2></div><p className="lede">A practical production process built around clear specifications, repeatable fabrication and product-specific inspection.</p></div>
          <div className="process-grid">{processes.map(({ icon: Icon, title, text }) => <article className="process-item" key={title}><Icon size={27} /><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="section dark-section">
        <div className="container manufacturing-feature">
          <div>
            <p className="kicker">Verification, not assumption</p>
            <h2 className="section-title">Two proof tests. One traceable identity.</h2>
            <p className="lede">The catalogue specifies two proof tensile tests before delivery for every lifting clutch and ring clutch. A unique serial number supports manufacturing and use traceability long after the product leaves Hangzhou.</p>
            <div className="button-row"><Link to="/products/lifting-clutch" className="button button-light">View Lifting Clutch Specifications <ArrowUpRight size={17} /></Link></div>
          </div>
          <div className="weld-callout"><p>For project-specific requirements, send the product reference, quantity, required dimensions or drawing, surface requirements, destination and any applicable testing or documentation request. Our team can then review the appropriate manufacturing route.</p></div>
        </div>
      </section>
      <section className="section cta-section"><div className="container cta-inner"><h2 className="section-title">Have a drawing or special requirement?</h2><Link to="/contact" className="button button-primary">Discuss OEM Manufacturing <ArrowUpRight size={17} /></Link></div></section>
    </>
  )
}
