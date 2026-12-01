import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { QuoteForm } from '../components/QuoteForm'
import { SEO } from '../components/SEO'

export default function Contact() {
  return (
    <>
      <SEO title="Contact & Request a Quote" description="Contact Hangzhou Red Dragon Hardware for precast lifting and fixing product pricing, other sizes, special designs and OEM manufacturing requirements." />
      <PageHero eyebrow="Contact us" title="Let’s specify the right hardware." description="Send a catalogue reference, required size, quantity or drawing. Our Hangzhou team will review your lifting or fixing requirement directly." />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-details">
            <div className="contact-person"><h2>Sales</h2><p>Mr. A. Abdullah</p><a href="mailto:abbi@red-dragon.com"><Mail size={17} /> abbi@red-dragon.com</a><br /><a href="tel:+8613588052542"><Phone size={17} /> +86 135 8805 2542</a><br /><a href="https://wa.me/8613588052542" target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp sales</a></div>
            <div className="contact-person"><h3>General Manager</h3><p>Mr. Hakam Bader</p><a href="mailto:hb@red-dragon.com"><Mail size={17} /> hb@red-dragon.com</a><br /><a href="tel:+8613588125078"><Phone size={17} /> +86 135 8812 5078</a></div>
            <div className="address-block"><MapPin size={26} /><p><strong>Hangzhou Red Dragon Hardware Co., Ltd.</strong><br /><br />D4 Building, Jinjiang Industrial Estate<br />No. 20 Dongqiao Road, Fuyang District<br />Hangzhou, Zhejiang Province<br />China 311400</p></div>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  )
}
