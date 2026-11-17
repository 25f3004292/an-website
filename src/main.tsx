import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowDown, ArrowUpRight, Plus, X, Check, ArrowRight} from 'lucide-react';
import TumbleDeckShowcase from './components/ui/tumble-deck-showcase';
import WorksWheel from './components/ui/works-wheel';
import DoodleCrewFooter from './components/ui/doodle-crew-footer';
import './styles.css';
import './work.css';
import './showcase-refinement.css';
import WorkPage from './work-page';
import {workItems} from './work-data';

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
  const isWork = window.location.pathname.replace(/\/$/,'') === '/work';
  useEffect(()=>{document.title=isWork ? 'Our Work — Ekohra' : 'Ekohra — A better place on the web.'},[isWork]);
  const deck = useRef<HTMLElement>(null);
  const wheel = useRef<HTMLElement>(null);
  const [menu,setMenu] = useState(false);
  const [contact,setContact] = useState(false);
  const [saved,setSaved] = useState(false);
  const [storageError,setStorageError] = useState(false);
  const [service,setService] = useState('A new website');
  const firstField = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(()=>{if(contact){dialog.current?.showModal();firstField.current?.focus()}else dialog.current?.close()},[contact]);
  const openContact=()=>{setSaved(false);setStorageError(false);setContact(true)};
  const downloadBrief=()=>{
    const form = dialog.current?.querySelector('form'); if(!form) return;
    const data = Object.fromEntries(new FormData(form));
    const blob=new Blob([JSON.stringify({...data,service},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob); const a=document.createElement('a');a.href=url;a.download='ekohra-project-brief.json';a.click();URL.revokeObjectURL(url);
  };
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="/" aria-label="Ekohra home"><span className="brand-icon">e</span>ekohra</a>
      <nav className={menu?'nav open':'nav'} aria-label="Main navigation"><a href="/work/" aria-current={isWork ? 'page' : undefined} onClick={()=>setMenu(false)}>Our work</a><a href="/#approach" onClick={()=>setMenu(false)}>Our approach</a><button onClick={()=>{setMenu(false);openContact()}}>Let’s talk <ArrowUpRight size={15}/></button></nav>
      <button className="menu-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Plus/>}</button>
    </header>
    {isWork ? <WorkPage onContact={openContact}/> : <main id="main">
      <section className="deck-track" id="work" ref={deck}>
        <div className="deck-pin">
          <div className="hero-heading"><p className="eyebrow"><span className="status-dot"/> INDEPENDENT WEB STUDIO</p><h1>A better place<br/>on the <em>web.</em><span className="spark">✳</span></h1><p className="hero-copy">We design it. We build it. We look after it.<br/>Your business, beautifully online.</p></div>
          <div className="deck-art"><TumbleDeckShowcase cards={cards} scrollTrack={deck} height="100%" aspect={4/3} depth={5} background="transparent" className="integrated-deck"/></div>
          <div className="hero-bottom"><span><span className="tiny-dot"/> MADE WITH INTENTION. MANAGED WITH CARE.</span><a href="#approach">Scroll to explore <ArrowDown size={15}/></a><span className="concept-note">CURATED WEB DESIGN / 01—06</span></div>
          <a className="section-jump" href="#approach" aria-label="Continue to our approach"><ArrowDown size={19}/></a>
        </div>
      </section>
      <section className="bridge" id="approach"><p className="eyebrow">01 / THE WAY WE SEE IT</p><div className="bridge-body"><h2>Good websites<br/>have good <em>DNA.</em></h2><div className="bridge-copy"><p>Design that feels like you. Development that works hard. And real people keeping everything running.</p><p>From your first idea to your next chapter, we’re the team behind your website.</p><a href="#explore">Take a closer look <ArrowDown size={16}/></a></div></div><div className="service-line"><span><Plus size={15}/> Thoughtful design</span><span><Plus size={15}/> Custom development</span><span><Plus size={15}/> Ongoing care</span></div></section>
      <section className="wheel-track" ref={wheel} id="explore"><div className="wheel-pin"><div className="wheel-top"><p className="eyebrow">02 / DIFFERENT BUSINESSES. DIFFERENT WORLDS.</p><span>ONE CONNECTED APPROACH</span></div><WorksWheel items={projects} label="Built around you." action="" scrollTrack={wheel} className="works-wheel"/><div className="wheel-bottom"><span>CURATED DESIGN REFERENCES</span><p>Same care. Every angle.</p><a href="/work/">Explore all 58 designs <ArrowUpRight size={15}/></a></div></div></section>

    </main>}
    <div id="contact"><DoodleCrewFooter contactHeading="See something that feels like you?" wordmark="EKOHRA" brand="ekohra" blurb="An independent team building websites and looking after the businesses behind them." tagline="A little imagination. A lot of care. Your kind of website." copyright="© 2026 Ekohra. Built with care." legal={[]} socials={[]} height="700px" palette={{background:'#f6f5ef',ink:'#20241e',accent:'#7d904b'}} columns={[{title:'Explore',links:[{label:'Our work',href:'/work/'},{label:'Our approach',href:'/#approach'},{label:'Say hello',href:'/#contact'}]},{title:'What we do',links:[{label:'Website design',href:'/#approach'},{label:'Development',href:'/#approach'},{label:'Website management',href:'/#approach'}]}]} actions={[{label:'Let’s make it yours',icon:'plane',onClick:openContact}]} crew={[{kind:'yeti',letter:0,seat:'front',scale:0.55,offset:-0.48,says:'Big ideas welcome.'},{kind:'bird',letter:1,seat:'top',says:'Hello, you!'},{kind:'mushroom',letter:2,seat:'front',says:'Room to grow.'},{kind:'kid',letter:3,seat:'top',says:'Your website next?'},{kind:'ghost',letter:4,seat:'behind',says:'We’re here for the long run.'},{kind:'cat',letter:5,seat:'front',says:'Made with care.'}]}/></div>
    <dialog ref={dialog} onCancel={()=>setContact(false)} onClick={e=>{if(e.target===dialog.current)setContact(false)}} aria-labelledby="contact-title"><div className="dialog-inner"><button className="close-dialog" onClick={()=>setContact(false)} aria-label="Close contact form"><X/></button><p className="eyebrow">LET’S MAKE SOMETHING</p><h2 id="contact-title">Your next<br/><em>good idea.</em></h2><p className="form-note">This first version saves your brief on this device. Delivery to Ekohra will be connected once your contact details are ready.</p><form onSubmit={e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));try{localStorage.setItem('ekohra-project-brief',JSON.stringify({...data,service}));setSaved(true);setStorageError(false)}catch{setStorageError(true)}}}><div className="form-row"><label>Your name<input ref={firstField} name="name" autoComplete="name" placeholder="Alex" required/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required/></label></div><label>What do you have in mind?<select value={service} onChange={e=>setService(e.target.value)}><option>A new website</option><option>A website redesign</option><option>Website management</option><option>Let’s figure it out</option></select></label><label>A little about your project<textarea name="message" placeholder="Your business, your ideas, what you’d love to build…" required rows={3}/></label>{saved?<div className="saved" role="status"><Check size={19}/> Brief saved on this device. <button type="button" onClick={downloadBrief}>Download a copy <ArrowDown size={14}/></button></div>:<button className="submit" type="submit">Save project brief <ArrowRight size={18}/></button>}{storageError&&<p role="alert">This browser couldn’t save your brief. <button type="button" onClick={downloadBrief}>Download a copy instead.</button></p>}</form></div></dialog>
  </>;
}
createRoot(document.getElementById('root')!).render(<App/>);







