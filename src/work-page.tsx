import {useEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, X} from 'lucide-react';
import {categories, workItems, type WorkItem} from './work-data';

const ordered = [...workItems].sort((a,b)=>Number(b.featured)-Number(a.featured));

export default function WorkPage({onContact}:{onContact:()=>void}) {
  const [category,setCategory]=useState<string>('All');
  const [selected,setSelected]=useState<WorkItem|null>(null);
  const viewer=useRef<HTMLDialogElement>(null);
  const visible=ordered.filter(item=>category==='All'||item.category===category);
  const position=selected?visible.findIndex(item=>item.id===selected.id):-1;
  const previous=()=>setSelected(visible[(position-1+visible.length)%visible.length]);
  const next=()=>setSelected(visible[(position+1)%visible.length]);
  useEffect(()=>{
    if(selected) viewer.current?.showModal();
    else viewer.current?.close();
  },[selected]);
  return <main id="main" className="work-page">
    <section className="work-hero">
      <div className="work-hero-top"><p className="eyebrow"><span className="status-dot"/> OUR WORK / DESIGN LIBRARY</p><a href="/">Back to the studio <ArrowUpRight size={14}/></a></div>
      <div className="work-hero-body"><h1>A world of<br/><em>possibilities.</em><span className="work-star">✳</span></h1><div className="work-intro"><p>Different businesses.<br/>Different personalities.<br/>A website that feels like <em>you.</em></p><a href="#designs">Explore the collection <ArrowDown size={17}/></a></div></div>
      <div className="work-hero-bottom"><span>58 VISUAL DIRECTIONS TO EXPLORE</span><span>CURATED REFERENCES · NOT CLIENT PROJECTS</span></div>
    </section>
    <section className="work-collection" id="designs" aria-label="Design collection">
      <div className="collection-top"><div><p className="eyebrow">THE COLLECTION</p><h2>Find your <em>direction.</em></h2></div><p>From bold restaurant websites to expressive portfolios,<br className="desktop-break"/> explore the details that make a digital experience stand out.</p></div>
      <div className="work-filter-bar"><div className="work-filters" role="group" aria-label="Filter designs by category">{categories.map(item=><button key={item} aria-pressed={category===item} className={category===item?'filter active':'filter'} onClick={()=>setCategory(item)}>{item}<span>{item==='All'?workItems.length:workItems.filter(work=>work.category===item).length}</span></button>)}</div><p className="filter-count" aria-live="polite">{visible.length} {visible.length===1?'design':'designs'}</p></div>
      <div className="work-grid">{visible.map((item,index)=><article className="work-card" key={item.id}>
        <button className={`work-image-button tone-${item.category.toLowerCase().replace(/[^a-z]/g,'')}`} onClick={()=>setSelected(item)} aria-label={`Preview ${item.title}`}><div className="work-image-wrap"><img src={item.image} alt={`${item.title} design reference`} width={item.width} height={item.height} loading={index<6?'eager':'lazy'}/></div><span className="preview-badge">Take a closer look <ArrowUpRight size={15}/></span><span className="work-card-number">{String(workItems.findIndex(x=>x.id===item.id)+1).padStart(2,'0')}</span></button>
        <div className="work-card-heading"><h3><button onClick={()=>setSelected(item)}>{item.title}</button></h3><span>{item.category}</span></div><p>{item.description}</p>
      </article>)}</div>
      <div className="collection-note"><span>✳</span><p>A library of possibilities, selected from the references you shared.<br/>Each one is a starting point for a website with its own personality.</p></div>
    </section>
    <section className="work-next"><p className="eyebrow">YOUR NEXT CHAPTER</p><h2>See something<br/>that feels like <em>you?</em></h2><button className="contact-cta" onClick={onContact}>Let’s make it yours <ArrowUpRight size={22}/></button><a href="/">Back to the studio <ArrowLeft size={14}/></a></section>
    <dialog ref={viewer} className="design-viewer" aria-labelledby="design-title" onCancel={()=>setSelected(null)} onClick={e=>{if(e.target===viewer.current)setSelected(null)}} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();next()}if(e.key==='ArrowLeft'){e.preventDefault();previous()}}}>
      {selected&&<><div className="viewer-top"><span>{selected.category} / DESIGN REFERENCE</span><button onClick={()=>setSelected(null)} aria-label="Close design preview"><X size={22}/></button></div><div className="viewer-image"><img src={selected.image} width={selected.width} height={selected.height} alt={`${selected.title} full design reference`}/></div><div className="viewer-caption"><div><h2 id="design-title">{selected.title}</h2><p>{selected.description}</p></div><div className="viewer-arrows"><button onClick={previous} aria-label="Previous design"><ArrowLeft size={19}/></button><button onClick={next} aria-label="Next design"><ArrowRight size={19}/></button></div></div><p className="viewer-footnote">Curated reference, not an Ekohra client project. {position+1} / {visible.length}</p></>}
    </dialog>
  </main>
}

