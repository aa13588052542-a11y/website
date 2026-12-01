import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { SEO } from '../components/SEO'

export default function About() {
  return (
    <>
      <SEO title="About Hangzhou Red Dragon Hardware" description="Hangzhou Red Dragon Hardware manufactures lifting and fixing accessories for the international precast concrete industry from Fuyang District, Hangzhou, China." />
      <PageHero eyebrow="About Red Dragon Hardware" title="A focused manufacturer for a demanding industry." description="Reliable products, consistent quality and responsive service — a simple philosophy behind every lifting and fixing system we supply." />
      <section className="section">
        <div className="container about-grid">
          <div className="about-copy">
            <p className="kicker">Hangzhou, China</p>
            <h2 className="section-title">Built around the products we know.</h2>
            <p>Hangzhou Red Dragon Hardware Co., Ltd. manufactures lifting and fixing accessories for the precast concrete industry.</p>
            <p>Our range is deliberately focused: spherical head anchors and KK lifting clutches, heavy lifting anchors and ring clutches, swivel lifting devices, magnetic fixing accessories, plastic accessories and cast-in loops.</p>
            <p>Lifting devices are manufactured from high-grade steel, weld quality is carefully controlled, and every clutch is proof load tested and marked with a unique serial number for traceability. Other sizes and special designs are available on request through our sales team.</p>
            <div className="button-row"><Link to="/products" className="button button-dark">Explore Our Range <ArrowUpRight size={17} /></Link></div>
          </div>
          <div className="address-block">
            <MapPin size={28} />
            <h3 className="subhead" style={{ marginTop: 20 }}>Factory & office</h3>
            <p>D4 Building, Jinjiang Industrial Estate<br />No. 20 Dongqiao Road, Fuyang District<br />Hangzhou, Zhejiang Province<br />China 311400</p>
            <div style={{ marginTop: 24 }}><a href="mailto:abbi@red-dragon.com" className="text-link" style={{ color: 'inherit' }}><Mail size={17} /> abbi@red-dragon.com</a><br /><a href="tel:+8613588052542" className="text-link" style={{ color: 'inherit' }}><Phone size={17} /> +86 135 8805 2542</a></div>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header"><div><p className="kicker">How we work</p><h2 className="section-title">Three commitments. No unnecessary complexity.</h2></div><p className="lede">Clear product information and responsive communication help international B2B customers move from specification to order with confidence.</p></div>
          <div className="value-grid">
            <article className="value-item"><h3>Reliable products</h3><p>High-grade steel, controlled welding, matched system components and clearly documented reference numbers support dependable product selection.</p></article>
            <article className="value-item"><h3>Consistent quality</h3><p>Proof tensile testing and unique serial numbers make verification and traceability part of the clutch product rather than an afterthought.</p></article>
            <article className="value-item"><h3>Responsive service</h3><p>Direct access to our general manager and sales contact for standard products, other sizes, special designs and OEM requirements.</p></article>
          </div>
        </div>
      </section>
      <section className="section cta-section"><div className="container cta-inner"><h2 className="section-title">Talk directly with our Hangzhou team.</h2><Link to="/contact" className="button button-primary">Contact Red Dragon <ArrowUpRight size={17} /></Link></div></section>
    </>
  )
}
