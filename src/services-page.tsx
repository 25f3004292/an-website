import ServiceCards from './components/ui/services-card';
import WorldMap from './components/ui/services-world-map';
import PricingSection from './components/ui/services-pricing';
import TestimonialsSection from './components/ui/services-testimonials';
import './services.css';
export default function ServicesPage(){return <main id="main" className="services-page"><header className="services-intro"><span className="services-kicker">OUR SERVICES</span><h1>Made to launch.<br/><em>Cared for, always.</em></h1><p>Websites built around your business, from first sketch to launch day.</p></header><section className="services-section services-offering" aria-label="Our services"><ServiceCards/></section><section className="services-global services-section" aria-labelledby="global-title"><div className="services-section-heading"><span className="services-kicker">WHEREVER YOU ARE</span><h2 id="global-title">Your corner of the world.<br/><em>Our next collaboration.</em></h2><p>We work remotely with businesses worldwide, bringing the same thoughtful approach across borders and time zones.</p></div><WorldMap/></section><PricingSection/><TestimonialsSection/></main>}
