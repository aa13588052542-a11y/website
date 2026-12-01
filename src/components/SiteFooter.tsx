import { Link } from 'react-router'
import { Brand } from './Brand'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-intro">
            <Brand />
            <p>Lifting and fixing systems for precast concrete — manufactured in Hangzhou with controlled welding, proof testing and responsive international service.</p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <Link to="/products">Products</Link>
            <Link to="/applications">Applications</Link>
            <Link to="/manufacturing">Manufacturing</Link>
            <Link to="/about">About us</Link>
          </div>
          <div className="footer-column">
            <h2>Product systems</h2>
            <Link to="/products?category=rapid">Rapid lifting</Link>
            <Link to="/products?category=heavy">Heavy lifting</Link>
            <Link to="/products?category=thread">Thread system</Link>
            <Link to="/products?category=magnetic">Magnetic accessories</Link>
          </div>
          <div className="footer-column">
            <h2>Contact</h2>
            <a href="mailto:abbi@red-dragon.com">abbi@red-dragon.com</a>
            <a href="tel:+8613588052542">+86 135 8805 2542</a>
            <a href="/documents/RedDragon-Hardware-Catalogue-2026.pdf" download>Download catalogue</a>
            <Link to="/contact">Request a quote</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Hangzhou Red Dragon Hardware Co., Ltd.</span>
          <span>Fuyang District, Hangzhou, Zhejiang, China</span>
        </div>
      </div>
    </footer>
  )
}
