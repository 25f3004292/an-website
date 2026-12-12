"use client";

import {useEffect, useRef, useState, type FormEvent} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowRight, ArrowUpRight, Check, Globe2, Instagram, Mail, MessageCircle} from 'lucide-react';
import {Button} from './button';
import {FormDots, GlobeWireframe} from './globe-wireframe';
import {CONTACT, instagramLink, prettyPhone, whatsappLink} from '../../config/contact';

type Brief={name:string;company:string;email:string;phone:string;service:string;message:string};
const initial:Brief={name:'',company:'',email:'',phone:'',service:'A portfolio website',message:''};
const services=['A portfolio website','A business website','A fresh redesign','Let’s figure it out'];
const smoothEase=[0.25,0.1,0.25,1] as const;
const DRAFT_KEY='ekohra-project-brief';
type Status='idle'|'sending'|'sent'|'error';

const briefText=(b:Brief)=>`Hi Ekohra! I’d like to talk about a website.\n\nName: ${b.name}${b.company?`\nBusiness: ${b.company}`:''}\nEmail: ${b.email}${b.phone?`\nPhone: ${b.phone}`:''}\nInterested in: ${b.service}\n\n${b.message}`;

export default function ContactWithGlobe(){
  const reduced=useReducedMotion();
  const [brief,setBrief]=useState<Brief>(initial);
  const [status,setStatus]=useState<Status>('idle');
  const [errorText,setErrorText]=useState('');
  const form=useRef<HTMLFormElement>(null);
  const [restored,setRestored]=useState(false);
  const wa=whatsappLink();
  const ig=instagramLink();
  const [copied,setCopied]=useState(false);
  useEffect(()=>{
    try{
      const previous=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');
      if(previous&&typeof previous==='object'){
        const next={...initial};
        for(const field of Object.keys(initial) as (keyof Brief)[])if(typeof previous[field]==='string')next[field]=previous[field];
        if(!services.includes(next.service))next.service=initial.service;
        if(next.name||next.email||next.message){setBrief(next);setRestored(true)}
      }
    }catch{/* A corrupt or unavailable local draft never blocks the form. */}
  },[]);
  const update=(key:keyof Brief,value:string)=>{
    setBrief(current=>{const next={...current,[key]:value};try{localStorage.setItem(DRAFT_KEY,JSON.stringify(next))}catch{/* Draft saving is optional. */}return next});
    if(status!=='sending')setStatus('idle');setRestored(false);
  };
  const finish=()=>{setStatus('sent');setBrief(initial);try{localStorage.removeItem(DRAFT_KEY)}catch{/* optional */}};
  const send=async(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    if(status==='sending')return;
    if(!CONTACT.web3formsKey){setErrorText('Online sending isn’t switched on yet.');setStatus('error');return}
    setStatus('sending');
    try{
      const honeypot=(form.current?.elements.namedItem('botcheck') as HTMLInputElement|null)?.checked??false;
      const response=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:CONTACT.web3formsKey,subject:`New website enquiry from ${brief.name}`,from_name:'Ekohra website',replyto:brief.email,botcheck:honeypot,...brief})});
      const result=await response.json().catch(()=>({}));
      if(!response.ok||result.success===false)throw new Error(result.message||'Send failed');
      finish();
    }catch{setErrorText('We couldn’t send your message just now.');setStatus('error')}
  };
  // Instagram can't pre-fill a DM, so copy the message first and open the chat; the visitor just pastes it.
  const sendOnInstagram=async()=>{
    if(!form.current?.reportValidity())return;
    try{await navigator.clipboard.writeText(briefText(brief));setCopied(true)}catch{setCopied(false)}
    window.open(`https://ig.me/m/${CONTACT.instagram}`,'_blank','noopener');
  };
  const entrance={initial:reduced?false:{opacity:0,y:22},whileInView:{opacity:1,y:0},viewport:{once:true},transition:{duration:.8,ease:smoothEase}};
  return <main id="main" className="contact-page">
    <h1 className="sr-only">Contact Ekohra</h1>

    <section className="contact-page-content" aria-label="Contact Ekohra">
      <motion.div {...entrance} className="contact-conversation">
        <div className="contact-section-label"><span>01</span> A LITTLE ABOUT US</div>
        <h2>Small team.<br/><em>Open world.</em></h2>
        <p className="conversation-copy">Real people, thoughtful design, and a website that feels like your business. Bring the idea—we’ll help shape what comes next.</p>
        {(CONTACT.email||wa||CONTACT.instagram)&&<div className="contact-details" aria-label="Contact details">
          {CONTACT.email&&<a className="contact-detail" href={`mailto:${CONTACT.email}`}><span className="contact-detail-icon"><Mail size={17}/></span><div><span className="contact-detail-label">EMAIL</span><p>{CONTACT.email}</p></div><ArrowUpRight size={16}/></a>}
          {wa&&<a className="contact-detail" href={wa} target="_blank" rel="noopener"><span className="contact-detail-icon"><MessageCircle size={16}/></span><div><span className="contact-detail-label">WHATSAPP</span><p>{prettyPhone(CONTACT.whatsapp)}</p></div><ArrowUpRight size={16}/></a>}
          {CONTACT.instagram&&<a className="contact-detail" href={instagramLink()} target="_blank" rel="noopener"><span className="contact-detail-icon"><Instagram size={16}/></span><div><span className="contact-detail-label">INSTAGRAM</span><p>@{CONTACT.instagram}</p></div><ArrowUpRight size={16}/></a>}
        </div>}
        <div className="contact-globe-scene">
          <div className="contact-globe-label"><Globe2 size={13}/><span>GOOD IDEAS CAN START ANYWHERE.</span></div>
          <GlobeWireframe className="contact-globe" variant="wireframesolid" autoRotate={!reduced} autoRotateSpeed={0.07} strokeColor="#61744a" sphereOutlineColor="#879477" strokeWidth={0.65} initialRotation={[-65,-18]}/>
          <div className="contact-globe-fade"/>
          <div className="globe-controls"><span>Drag to explore <span aria-hidden="true">↔</span></span></div>
        </div>
        <p className="contact-map-credit">Map geometry: Natural Earth, via world-atlas.</p>
      </motion.div>

      <motion.div {...entrance} transition={{...entrance.transition,delay:reduced?0:.15}} className="contact-form-panel" id="project-brief">
        <div className="contact-form-heading"><div><p className="eyebrow">02 / YOUR PROJECT</p><h2>What’s on<br/><em>your mind?</em></h2></div><span aria-hidden="true" className="form-arrow">↗</span></div>
        <p className="brief-invitation">A few details are all we need to get the idea going.</p>
        <FormDots className="contact-form-dots"/>
        <form ref={form} onSubmit={send} className="project-brief-form">
          <div className="brief-field-row"><label htmlFor="brief-name">YOUR NAME <span aria-hidden="true">*</span><input id="brief-name" name="name" value={brief.name} onChange={e=>update('name',e.target.value)} autoComplete="name" placeholder="Your name" maxLength={120} required/></label><label htmlFor="brief-company">BUSINESS <span className="optional">OPTIONAL</span><input id="brief-company" name="company" value={brief.company} onChange={e=>update('company',e.target.value)} autoComplete="organization" placeholder="Your business name" maxLength={160}/></label></div>
          <div className="brief-field-row"><label htmlFor="brief-email">EMAIL ADDRESS <span aria-hidden="true">*</span><input id="brief-email" name="email" type="email" value={brief.email} onChange={e=>update('email',e.target.value)} autoComplete="email" placeholder="you@example.com" maxLength={254} required/></label><label htmlFor="brief-phone">PHONE / WHATSAPP <span className="optional">OPTIONAL</span><input id="brief-phone" name="phone" type="tel" inputMode="tel" value={brief.phone} onChange={e=>update('phone',e.target.value)} autoComplete="tel" placeholder="+91 98765 43210" maxLength={20}/></label></div>
          <fieldset className="service-choices"><legend>WHAT CAN WE HELP WITH?</legend><div>{services.map(service=><label key={service} className={brief.service===service?'service-choice selected':'service-choice'}><input type="radio" name="service" value={service} checked={brief.service===service} onChange={()=>update('service',service)}/><span>{service}</span></label>)}</div></fieldset>
          <label htmlFor="brief-message">A LITTLE ABOUT YOUR IDEA <span aria-hidden="true">*</span><textarea id="brief-message" name="message" value={brief.message} onChange={e=>update('message',e.target.value)} placeholder="Tell us about your business, what you need, and what you’d love your website to feel like…" rows={4} maxLength={6000} required/></label>
          <input type="checkbox" name="botcheck" className="brief-botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
          <div className="brief-submit-row"><Button type="submit" className="brief-submit" disabled={status==='sending'}>{status==='sending'?'Sending…':'Send message'}<ArrowRight size={17}/></Button>{ig&&<button type="button" className="brief-instagram" onClick={sendOnInstagram}><Instagram size={17}/>Message on Instagram</button>}</div>
          <div className="brief-draft-note"><span className="draft-status-dot"/><p>We usually reply within a day. Your draft is kept on this device until you send it.</p></div>
          {status==='sent'&&<div className="brief-result" role="status"><Check size={16}/><p>Thank you! Your message is on its way. We’ll get back to you within a day.</p></div>}
          {status==='error'&&<div className="brief-result is-error" role="alert"><p>{errorText} {ig?'You can message us on Instagram instead — your details are kept.':CONTACT.email?<>You can email us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> instead.</>:'Please try again in a moment.'}</p>{ig&&<button type="button" onClick={sendOnInstagram}>Message on Instagram <ArrowUpRight size={14}/></button>}</div>}
          {copied&&<p className="restored-note" role="status">Your message is copied — just paste it into the Instagram chat.</p>}
          {restored&&status==='idle'&&<p className="restored-note">We kept the details you started typing last time.</p>}
        </form>
      </motion.div>
    </section>
    <div className="contact-page-signoff"><p>Big idea or small question.<br/>There’s always room for a conversation.</p><a href="/work/">A little inspiration? Explore our work <ArrowUpRight size={15}/></a></div>
  </main>
}
