import { ArrowUpRight, Check, Construction, Factory, PackageCheck, Truck } from 'lucide-react'
import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { SEO } from '../components/SEO'

const applications = [
  {
    title: 'Precast plant demoulding & handling', icon: Factory,
    text: 'Matched anchors, recess formers and clutches create reusable lifting points for removing elements from moulds and moving them through the plant. Magnetic boxes, nailing plates and chamfers support accurate mould setup before casting; sealing caps help protect threaded inserts during concreting.',
    products: [['Lifting clutches', 'lifting-clutch'], ['Spherical head anchors', 'spherical-head-anchor'], ['Magnetic boxes', 'magnetic-box']],
  },
  {
    title: 'Walls, slabs & structural elements', icon: Construction,
    text: 'Rapid and heavy lifting systems support the handling of wall panels, floor elements, beams, columns and similar precast components. The appropriate anchor type depends on element geometry, lift direction, reinforcement and the approved engineering design — including turning or erection operations where specified.',
    products: [['Erection anchors', 'erection-anchor'], ['Spread anchors', 'spread-anchor'], ['Ring clutches', 'ring-clutch']],
  },
  {
    title: 'Storage, loading & transport', icon: Truck,
    text: 'Precast elements may be lifted several times between demoulding and final installation. Coordinated clutches, combination slings and cast-in loops provide defined connection points for yard handling and loading, while identification features support product and element traceability.',
    products: [['Combination lifting clutch', 'combination-lifting-clutch'], ['Cast-in loops', 'cast-in-loop'], ['Plastic data clips', 'plastic-data-clip']],
  },
  {
    title: 'Threaded connections & angled lifts', icon: PackageCheck,
    text: 'Swivel lifting eyes and screws connect to compatible threaded inserts where an adjustable lifting orientation is required. Correct thread engagement and full seating against the concrete surface are essential; every angled lift must follow the approved lifting plan and product limitations.',
    products: [['Swivel lifting eyes', 'swivel-lifting-eye'], ['Swivel lifting screws', 'swivel-lifting-screw'], ['Sealing caps', 'plastic-sealing-cap']],
  },
]

export default function Applications() {
  return (
    <>
      <SEO title="Precast Concrete Applications" description="Explore how Red Dragon lifting anchors, clutches, magnetic fixing products and cast-in loops support precast production, handling, transport and erection." />
      <PageHero eyebrow="Applications" title="From mould setup to final placement." description="Practical lifting and fixing connections for the repeated handling cycles that shape modern precast concrete production and construction." />
      <section className="application-hero-grid">
        <div className="application-hero-image"><img src="/images/applications/crane-lifting.jpg" alt="Construction workers operating a crane lift on a concrete structure" /></div>
        <div className="application-hero-copy"><p className="kicker">A coordinated lifting system</p><h2 className="section-title">The connection is only one part of the lift.</h2><p className="lede">Safe handling depends on the complete design: element weight and centre of gravity, anchor layout, concrete strength, reinforcement, lifting angle, equipment compatibility and inspection. Red Dragon supplies the hardware that fits into that engineered process.</p></div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-header"><div><p className="kicker">Typical workflow</p><h2 className="section-title">One element. Multiple controlled lifts.</h2></div><p className="lede">Our catalogue covers the hardware used before casting, during demoulding and through subsequent transport and installation stages.</p></div>
          <div className="workflow">
            <article className="workflow-step"><Factory size={25} /><h3>Prepare the mould</h3><p>Position anchors and inserts with compatible nailing plates, magnetic fixing products, recess formers and holding plates. Add chamfers where the element design requires them.</p></article>
            <article className="workflow-step"><Check size={25} /><h3>Cast and verify</h3><p>Protect threads from concrete ingress and verify the specified component placement. After curing, confirm the required concrete strength and inspect the lifting points before connection.</p></article>
            <article className="workflow-step"><Construction size={25} /><h3>Connect and lift</h3><p>Use the matched clutch or threaded lifting device within its specified load group and lifting arrangement. Follow the project’s lifting plan and inspection procedures.</p></article>
            <article className="workflow-step"><Truck size={25} /><h3>Release and repeat</h3><p>After the element is securely supported, release the reusable lifting device, inspect it and prepare for the next approved handling operation.</p></article>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header"><div><p className="kicker">Where the range works</p><h2 className="section-title">Application-led product selection.</h2></div><p className="lede">Start with the handling operation, then review the relevant product system and its catalogue specifications with your engineering team.</p></div>
          {applications.map(({ title, text, products, icon: Icon }) => (
            <article className="application-detail" key={title}>
              <div><Icon size={29} style={{ color: 'var(--accent)', marginBottom: 18 }} /><h2>{title}</h2></div>
              <div><p>{text}</p><div className="application-products">{products.map(([label, slug]) => <Link key={slug} to={`/products/${slug}`}>{label} <ArrowUpRight size={14} style={{ marginLeft: 6 }} /></Link>)}</div></div>
            </article>
          ))}
        </div>
      </section>
      <section className="section cta-section"><div className="container cta-inner"><h2 className="section-title">Discuss your element and lifting arrangement.</h2><Link to="/contact" className="button button-primary">Send Your Requirement <ArrowUpRight size={17} /></Link></div></section>
    </>
  )
}
