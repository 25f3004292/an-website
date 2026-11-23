import React, {useEffect, useRef, useState, lazy, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowDown, ArrowUpRight, Plus, X} from 'lucide-react';
import TumbleDeckShowcase from './components/ui/tumble-deck-showcase';
import WorksWheel from './components/ui/works-wheel';
import DoodleCrewFooter from './components/ui/doodle-crew-footer';
import './styles.css';
import './work.css';
import './showcase-refinement.css';
import './contact.css';
import './ui-refresh.css';
import AnimatedTextCycle from './components/ui/animated-text-cycle';
import {LiquidMetalEffects,LiquidMetalButton} from './components/ui/liquid-metal-button';
const WorkPage=lazy(()=>import('./work-page'));
import {workItems} from './work-data';
import {catalogCount} from './data/catalog-count';
const ContactWithGlobe=lazy(()=>import('./components/ui/contact-with-globe'));

const headlineVariants=['A better place','A brighter home','A fresh start'];
const deckIds = ['restaurant-homepage','fashion-store','illustrated-portfolio','brand-studio','cinematic-editorial','saas-homepage'];
const wheelSelections = [
  ['burger-menu','Restaurants'],
  ['creative-community','Community'],
  ['developer-portfolio','Portfolio'],
  ['wellness','Wellness'],
  ['interior-studio','Interiors'],
  ['live-analytics','Software'],
];
const projects = wheelSelections.map(([id,title]) => {
  const item = workItems.find(work => work.id === id)!;
  return {title, image:item.image, description:item.description, width:item.width, height:item.height};
});
const cards = deckIds.map(id=>{const item=workItems.find(work=>work.id===id)!;return {src:item.image,alt:item.category+' design reference'}});
function App(){
  const path=window.location.pathname.replace(/\/$/,'');
  const isWork = path === '/work';
  const isContact = path === '/contact';
  useEffect(()=>{document.title=isContact ? 'Contact — Ekohra' : isWork ? 'Our Work — Ekohra' : 'Ekohra — A better place on the web.'},[isWork,isContact]);
  const deck = useRef<HTMLElement>(null);
  const wheel = useRef<HTMLElement>(null);
  const [menu,setMenu] = useState(false);
  return <>
    <LiquidMetalEffects/>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="/" aria-label="Ekohra home"><span className="brand-mark"><img src="/ekohra-logo.png" width={65} height={67} alt=""/></span>ekohra</a>
      <nav className={menu?'nav open':'nav'} aria-label="Main navigation"><a href="/work/" aria-current={isWork ? 'page' : undefined} onClick={()=>setMenu(false)}>Our work</a><a href="/#approach" onClick={()=>setMenu(false)}>Our approach</a><a href="/contact/" className="nav-contact-link" aria-current={isContact ? 'page' : undefined} onClick={()=>setMenu(false)}>Let’s talk <ArrowUpRight size={15}/></a></nav>
      <LiquidMetalButton className="menu-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Plus/>}</LiquidMetalButton>
    </header>
    {isContact ? <Suspense fallback={<main id="main" className="contact-page" aria-busy="true"><p className="page-loading" role="status">Loading contact form…</p></main>}><ContactWithGlobe/></Suspense> : isWork ? <Suspense fallback={<main id="main" className="catalog-page" aria-busy="true"><p className="page-loading" role="status">Loading designs…</p></main>}><WorkPage/></Suspense> : <main id="main">
      <section className="deck-track" id="work" ref={deck}>
        <div className="deck-pin">
          <div className="hero-heading"><h1><AnimatedTextCycle words={headlineVariants} interval={4000}/><br/>on the <em>web.</em></h1><p className="hero-copy">We design it. We build it. We look after it.<br/>Your business, beautifully online.</p></div>
          <div className="deck-art"><TumbleDeckShowcase cards={cards} scrollTrack={deck} height="100%" aspect={4/3} depth={5} background="transparent" className="integrated-deck"/></div>
          <div className="hero-bottom"><span><span className="tiny-dot"/> MADE WITH INTENTION. MANAGED WITH CARE.</span><a className="liquid-link" href="#approach">Scroll to explore <ArrowDown size={15}/></a><span className="concept-note">CURATED WEB DESIGN / 01—06</span></div>
          <a className="section-jump liquid-link" href="#approach" aria-label="Continue to our approach">Explore</a>
        </div>
      </section>
      <section className="bridge" id="approach"><div className="bridge-body"><h2>Good websites<br/>have good <em>DNA.</em></h2><div className="bridge-copy"><p>Design that feels like you. Development that works hard. And real people keeping everything running.</p><p>From your first idea to your next chapter, we’re the team behind your website.</p><a className="liquid-link" href="#explore">Take a closer look <ArrowDown size={16}/></a></div></div></section>
      <section className="wheel-track" ref={wheel} id="explore"><div className="wheel-pin"><div className="wheel-top"><span>ONE CONNECTED APPROACH</span></div><WorksWheel items={projects} label="Built around you." action="" scrollTrack={wheel} className="works-wheel"/><div className="wheel-bottom"><span>CURATED DESIGN REFERENCES</span><p>Same care. Every angle.</p><a className="liquid-link" href="/work/">Explore all {catalogCount} designs <ArrowUpRight size={15}/></a></div></div></section>

    </main>}
    <div id="contact" className={isContact ? 'contact-footer' : undefined}><DoodleCrewFooter contactHeading="See something that feels like you?" wordmark="EKOHRA" brand="ekohra" blurb="An independent team building websites and looking after the businesses behind them." tagline="A little imagination. A lot of care. Your kind of website." copyright="© 2026 Ekohra. Built with care." legal={[]} socials={[]} height="700px" palette={{background:'#f6f5ef',ink:'#20241e',accent:'#7d904b'}} columns={[{title:'Explore',links:[{label:'Our work',href:'/work/'},{label:'Our approach',href:'/#approach'},{label:'Say hello',href:'/contact/'}]},{title:'What we do',links:[{label:'Website design',href:'/#approach'},{label:'Development',href:'/#approach'},{label:'Website management',href:'/#approach'}]}]} actions={[{label:'Let’s make it yours',icon:'plane',href:'/contact/'}]} crew={[{kind:'yeti',letter:0,seat:'front',scale:0.55,offset:-0.48,says:'Big ideas welcome.'},{kind:'bird',letter:1,seat:'top',says:'Hello, you!'},{kind:'mushroom',letter:2,seat:'front',says:'Room to grow.'},{kind:'kid',letter:3,seat:'top',says:'Your website next?'},{kind:'ghost',letter:4,seat:'behind',says:'We’re here for the long run.'},{kind:'cat',letter:5,seat:'front',says:'Made with care.'}]}/></div>
  </>;
}
createRoot(document.getElementById('root')!).render(<App/>);









