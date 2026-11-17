"use client";

import {useEffect, useRef, useState, type FormEvent} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowDown, ArrowRight, ArrowUpRight, Check, Globe2, Mail, Pause, Play, Plus, Phone} from 'lucide-react';
import {Button} from './button';
import {FormDots, GlobeWireframe} from './globe-wireframe';

type Brief={name:string;company:string;email:string;service:string;message:string};
const initial:Brief={name:'',company:'',email:'',service:'A new website',message:''};
const services=['A new website','A fresh redesign','Website management','Let’s figure it out'];
const smoothEase=[0.25,0.1,0.25,1] as const;

export default function ContactWithGlobe(){
  const reduced=useReducedMotion();
  const [paused,setPaused]=useState(false);
  const [brief,setBrief]=useState<Brief>(initial);
  const [saved,setSaved]=useState(false);
  const [saveError,setSaveError]=useState(false);
  const form=useRef<HTMLFormElement>(null);
  const [restored,setRestored]=useState(false);
  useEffect(()=>{
    try{
      const previous=JSON.parse(localStorage.getItem('ekohra-project-brief')||'null');
      if(previous&&typeof previous==='object'){
        const next={...initial};
        for(const field of Object.keys(initial) as (keyof Brief)[])if(typeof previous[field]==='string')next[field]=previous[field];
        if(!services.includes(next.service))next.service=initial.service;
        setBrief(next);setRestored(true);
      }
    }catch{/* A corrupt or unavailable local draft never blocks the form. */}
  },[]);
  const update=(key:keyof Brief,value:string)=>{setBrief(current=>({...current,[key]:value}));setSaved(false);setSaveError(false);setRestored(false)};
  const save=(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    try{localStorage.setItem('ekohra-project-brief',JSON.stringify(brief));setSaved(true);setSaveError(false)}
    catch{setSaveError(true);setSaved(false)}
  };
  const download=()=>{
    const content=`EKOHRA / PROJECT BRIEF\n\nName: ${brief.name}\nCompany: ${brief.company||'—'}\nEmail: ${brief.email}\nInterested in: ${brief.service}\n\n${brief.message}\n\nSaved draft only. This brief has not been sent to Ekohra.\n`;
    const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='ekohra-project-brief.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  const entrance={initial:reduced?false:{opacity:0,y:22},whileInView:{opacity:1,y:0},viewport:{once:true},transition:{duration:.8,ease:smoothEase}};
  return <main id="main" className="contact-page">
    <section className="contact-page-hero" aria-labelledby="contact-page-title">
      <motion.div {...entrance} className="contact-page-top"><p className="eyebrow"><span className="status-dot"/> HELLO / LET’S MAKE SOMETHING</p><span>A NEW CHAPTER STARTS HERE</span></motion.div>
      <motion.div {...entrance} className="contact-page-heading"><h1 id="contact-page-title">Good things start<br/>with a <em>conversation.</em></h1><span className="contact-flower" aria-hidden="true">✳</span></motion.div>
      <motion.div {...entrance} className="contact-page-lede"><p>A first website, a fresh perspective, or someone to look after it.<br/>Tell us what you’re thinking. We’ll take it from there.</p><a href="#project-brief">Your idea goes here <ArrowDown size={17}/></a></motion.div>
    </section>

    <section className="contact-page-content" aria-label="Contact Ekohra">
      <motion.div {...entrance} className="contact-conversation">
        <div className="contact-section-label"><span>01</span> A LITTLE ABOUT US</div>
        <h2>Small team.<br/><em>Open world.</em></h2>
        <p className="conversation-copy">Real people, thoughtful design, and a website that feels like your business. Bring the idea—we’ll help shape what comes next.</p>
        <div className="contact-details" aria-label="Sample contact details">
          <div className="contact-detail"><span className="contact-detail-icon"><Mail size={17}/></span><div><span className="contact-detail-label">EMAIL / PLACEHOLDER</span><p>hello@ekohra.example</p></div><ArrowUpRight size={16}/></div>
          <div className="contact-detail"><span className="contact-detail-icon"><Phone size={16}/></span><div><span className="contact-detail-label">PHONE / PLACEHOLDER</span><p>+91 XXXXX XXXXX</p></div><Plus size={15}/></div>
        </div>
        <div className="contact-globe-scene">
          <div className="contact-globe-label"><Globe2 size={13}/><span>GOOD IDEAS CAN START ANYWHERE.</span></div>
          <GlobeWireframe className="contact-globe" variant="wireframesolid" autoRotate={!paused&&!reduced} autoRotateSpeed={0.07} strokeColor="#61744a" sphereOutlineColor="#879477" strokeWidth={0.65} initialRotation={[-65,-18]}/>
          <div className="contact-globe-fade"/>
          <div className="globe-controls"><span>Drag to explore <span aria-hidden="true">↔</span></span>{!reduced&&<button type="button" onClick={()=>setPaused(!paused)} aria-label={paused?'Resume globe rotation':'Pause globe rotation'}>{paused?<Play size={12}/>:<Pause size={12}/>}<span>{paused?'Resume':'Pause'}</span></button>}</div>
        </div>
        <p className="contact-map-credit">Map geometry: Natural Earth, via world-atlas.</p>
      </motion.div>

      <motion.div {...entrance} transition={{...entrance.transition,delay:reduced?0:.15}} className="contact-form-panel" id="project-brief">
        <div className="contact-form-heading"><div><p className="eyebrow">02 / YOUR PROJECT</p><h2>What’s on<br/><em>your mind?</em></h2></div><span aria-hidden="true" className="form-arrow">↗</span></div>
        <p className="brief-invitation">A few details are all we need to get the idea going.</p>
        <FormDots className="contact-form-dots"/>
        <form ref={form} onSubmit={save} className="project-brief-form">
          <div className="brief-field-row"><label htmlFor="brief-name">YOUR NAME <span aria-hidden="true">*</span><input id="brief-name" name="name" value={brief.name} onChange={e=>update('name',e.target.value)} autoComplete="name" placeholder="Alex Morgan" maxLength={120} required/></label><label htmlFor="brief-company">COMPANY <span className="optional">OPTIONAL</span><input id="brief-company" name="company" value={brief.company} onChange={e=>update('company',e.target.value)} autoComplete="organization" placeholder="Your business name" maxLength={160}/></label></div>
          <label htmlFor="brief-email">EMAIL ADDRESS <span aria-hidden="true">*</span><input id="brief-email" name="email" type="email" value={brief.email} onChange={e=>update('email',e.target.value)} autoComplete="email" placeholder="you@yourcompany.com" maxLength={254} required/></label>
          <fieldset className="service-choices"><legend>WHAT CAN WE HELP WITH?</legend><div>{services.map(service=><label key={service} className={brief.service===service?'service-choice selected':'service-choice'}><input type="radio" name="service" value={service} checked={brief.service===service} onChange={()=>update('service',service)}/><span>{service}</span></label>)}</div></fieldset>
          <label htmlFor="brief-message">A LITTLE ABOUT YOUR IDEA <span aria-hidden="true">*</span><textarea id="brief-message" name="message" value={brief.message} onChange={e=>update('message',e.target.value)} placeholder="Tell us about your business, what you need, and what you’d love your website to feel like…" rows={4} maxLength={6000} required/></label>
          <div className="brief-submit-row"><Button type="submit" className="brief-submit">{saved?'Brief saved':'Save project brief'}{saved?<Check size={17}/>:<ArrowRight size={17}/>}</Button><span>EVERY GOOD IDEA<br/>STARTS SOMEWHERE.</span></div>
          <div className="brief-draft-note"><span className="draft-status-dot"/><p>Demo form · Saves on this device. Your brief is not sent to Ekohra yet.</p></div>
          {saved&&<div className="brief-result" role="status"><Check size={16}/><p>Your brief is saved on this device. You can come back and keep working on it.</p><button type="button" onClick={download}>Download a copy <ArrowDown size={14}/></button></div>}
          {saveError&&<div className="brief-result" role="alert"><p>This browser couldn’t save your draft. Download a copy to keep it.</p><button type="button" onClick={download}>Download brief <ArrowDown size={14}/></button></div>}
          {restored&&!saved&&!saveError&&<p className="restored-note">Your previously saved brief has been restored.</p>}
        </form>
      </motion.div>
    </section>
    <div className="contact-page-signoff"><span>✳</span><p>Big idea or small question.<br/>There’s always room for a conversation.</p><a href="/work/">A little inspiration? Explore our work <ArrowUpRight size={15}/></a></div>
  </main>
}
