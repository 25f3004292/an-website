import {useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {ArrowDown,ArrowLeft,ArrowRight,ChevronLeft,ChevronRight,ArrowUpRight,Search,SlidersHorizontal,X} from 'lucide-react';
import catalog from '../../data/catalog.json';
import '../../catalog.css';
import CatalogScrollReveal from './catalog-scroll-reveal';
// Catalog structure follows the supplied Hirael ecommerce-04 reference
// (Mohammad Shehadeh, MIT), adapted for visual design references.
type Design=typeof catalog[number];
const kinds=['Websites','Sections','Backgrounds'];
const categories=[...new Set(catalog.map(i=>i.category))].sort();
export default function DesignCatalog(){
  const [kind,setKind]=useState('All'),[category,setCategory]=useState('All'),[tone,setTone]=useState('All'),[query,setQuery]=useState(''),[sort,setSort]=useState('curated'),[limit,setLimit]=useState(24);
  const [selected,setSelected]=useState<Design|null>(null);
  const viewer=useRef<HTMLDialogElement>(null),drawer=useRef<HTMLDialogElement>(null);
  const filtered=useMemo(()=>{const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);return catalog.filter(i=>(kind==='All'||i.kind===kind)&&(category==='All'||i.category===category)&&(tone==='All'||i.tone===tone)&&words.every(w=>[i.title,i.category,i.kind,i.description,...i.tags].join(' ').toLowerCase().includes(w))).sort((a,b)=>sort==='az'?a.title.localeCompare(b.title):sort==='za'?b.title.localeCompare(a.title):Number(b.featured)-Number(a.featured))},[kind,category,tone,query,sort]);
  const results=useRef<HTMLDivElement>(null),filtersMounted=useRef(false),filterScrollPending=useRef(false);
  const alignResults=()=>{if(results.current)window.scrollTo({top:Math.max(0,window.scrollY+results.current.getBoundingClientRect().top-108),behavior:'instant'})};
  useLayoutEffect(()=>{
    if(!filtersMounted.current){filtersMounted.current=true;return;}
    setLimit(24);
    filterScrollPending.current=!!drawer.current?.open;
    const top=results.current?window.scrollY+results.current.getBoundingClientRect().top-108:0;
    window.scrollTo({top:Math.max(0,top),behavior:'instant'});
  },[kind,category,tone,query,sort]);
  useEffect(()=>{if(selected){if(!viewer.current?.open)viewer.current?.showModal()}else viewer.current?.close()},[selected]);
  useEffect(()=>{if(!selected)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old}},[selected]);
  const reset=()=>{setKind('All');setCategory('All');setTone('All');setQuery('')};
  const position=selected?filtered.findIndex(i=>i.id===selected.id):-1;
  const step=(direction:number)=>{if(filtered.length)setSelected(filtered[(position+direction+filtered.length)%filtered.length])};
  const count=[kind,category,tone].filter(v=>v!=='All').length+(query.trim()?1:0);
  const filters=()=><div className="catalog-filter-content">
    <div className="catalog-filter-title"><span>Refine your view</span>{count>0&&<button onClick={reset}>Reset all</button>}</div>
    <fieldset><legend>WHAT ARE YOU LOOKING FOR?</legend><button className={kind==='All'?'catalog-category chosen':'catalog-category'} onClick={()=>{setKind('All');setCategory('All')}} aria-pressed={kind==='All'}>All designs <span>{catalog.length}</span></button>{kinds.map(k=><button key={k} className={kind===k?'catalog-category chosen':'catalog-category'} aria-pressed={kind===k} onClick={()=>{setKind(k);setCategory('All')}}>{k}<span>{catalog.filter(i=>i.kind===k).length}</span></button>)}</fieldset>
    <fieldset><legend>CATEGORIES</legend>{['All',...categories.filter(c=>catalog.some(i=>i.category===c&&(kind==='All'||i.kind===kind)))].map(c=><button key={c} className={category===c?'catalog-category chosen':'catalog-category'} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c==='All'?'Every category':c}<span>{catalog.filter(i=>(c==='All'||i.category===c)&&(kind==='All'||i.kind===kind)).length}</span></button>)}</fieldset>
    <fieldset><legend>COLOR & ATMOSPHERE</legend><div className="catalog-tones">{['All','Light','Dark','Colorful'].map(t=><button key={t} onClick={()=>setTone(t)} aria-pressed={tone===t} className={tone===t?'chosen':''}><span className={'tone-dot '+t.toLowerCase()}/>{t==='All'?'Any palette':t}</button>)}</div></fieldset>
    <div className="catalog-sidebar-note"><p>Start with a feeling.<br/>We’ll make it your own.</p><a href="/contact/">Talk through an idea <ArrowUpRight size={13}/></a></div>

  </div>;
  return <main id="main" className="catalog-page">
    <h1 className="sr-only">Design library</h1>
    <CatalogScrollReveal><section className="catalog-shell" aria-label="Design library"><aside className="catalog-sidebar" aria-label="Design filters">{filters()}</aside><div ref={results} className="catalog-results">
      <div className="catalog-toolbar"><label className="catalog-search"><Search size={17}/><input type="search" aria-label="Search designs" placeholder="Search designs or categories…" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={15}/></button>}</label><button className="catalog-mobile-filter" onClick={()=>drawer.current?.showModal()}><SlidersHorizontal size={15}/> Filters</button><label className="catalog-sort"><span>Sort by</span><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort designs"><option value="curated">Curated picks</option><option value="az">Name: A–Z</option><option value="za">Name: Z–A</option></select></label></div>
      <div className="catalog-results-top"><p aria-live="polite"><strong>{filtered.length}</strong> {filtered.length===1?'design':'designs'} to discover</p><span className="catalog-reference-note">CURATED REFERENCES · NOT CLIENT PROJECTS</span></div>
      {count>0&&<div className="catalog-active">{kind!=='All'&&<button onClick={()=>{setKind('All');setCategory('All')}}>{kind}<X size={12}/></button>}{category!=='All'&&<button onClick={()=>setCategory('All')}>{category}<X size={12}/></button>}{tone!=='All'&&<button onClick={()=>setTone('All')}>{tone}<X size={12}/></button>}{query.trim()&&<button onClick={()=>setQuery('')}>“{query}”<X size={12}/></button>}<button className="catalog-clear" onClick={reset}>Clear all</button></div>}
      <div className="catalog-grid">{filtered.slice(0,limit).map((item,index)=><article className="catalog-card" key={item.id}><button className="catalog-preview" onClick={()=>setSelected(item)} aria-label={'Preview '+item.title}><img src={item.image} alt={item.title+' design reference'} width={item.width} height={item.height} loading={index<6?'eager':'lazy'}/><span className="catalog-preview-action">Take a closer look <ArrowUpRight size={15}/></span>{item.featured&&<span className="catalog-pick">STUDIO PICK</span>}</button><div className="catalog-card-meta"><span>{item.kind}</span><span>{item.tone}</span></div><h2><button onClick={()=>setSelected(item)}>{item.title}<ArrowUpRight size={15}/></button></h2><p>{item.description}</p><button className="catalog-card-category" onClick={()=>setCategory(item.category)}>{item.category}</button></article>)}</div>
      {!filtered.length&&<div className="catalog-empty"><h2>A little too specific?</h2><p>Try another search or open up your filters.</p><button onClick={reset}>See all designs <ArrowRight size={16}/></button></div>}
      {limit<filtered.length&&<div className="catalog-load"><p>Showing {Math.min(limit,filtered.length)} of {filtered.length} designs</p><button onClick={()=>setLimit(v=>v+24)}>A little more inspiration <ArrowDown size={16}/></button></div>}
      <div className="catalog-bottom-note"><p>These are visual starting points.<br/>Your website will have its own story.</p><a href="/contact/">Let’s find your direction <ArrowUpRight size={15}/></a></div>
    </div></section></CatalogScrollReveal>
    <dialog ref={drawer} onClose={()=>{if(filterScrollPending.current){filterScrollPending.current=false;requestAnimationFrame(alignResults)}}} className="catalog-drawer" aria-labelledby="filter-title" onClick={e=>{if(e.target===drawer.current)drawer.current.close()}}><div className="catalog-drawer-header"><h2 id="filter-title">Find your direction</h2><button onClick={()=>drawer.current?.close()} aria-label="Close filters"><X/></button></div>{filters()}</dialog>
    <dialog ref={viewer} className="catalog-viewer" aria-labelledby="catalog-preview-title" onCancel={()=>setSelected(null)} onClick={e=>{if(e.target===viewer.current)setSelected(null)}} onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}}}>{selected&&<><div className="catalog-viewer-top"><span>{selected.kind} / {selected.category}</span><button onClick={()=>setSelected(null)} aria-label="Close preview"><X size={22}/></button></div><div className="catalog-viewer-image"><img src={selected.image} alt={selected.title+' full preview'} width={selected.width} height={selected.height}/></div><div className="catalog-viewer-caption"><div><h2 id="catalog-preview-title">{selected.title}</h2><p>{selected.description}</p><div className="catalog-tags">{selected.tags.map(t=><span key={t}>{t}</span>)}</div></div><div className="catalog-viewer-arrows"><button onClick={()=>step(-1)} aria-label="Previous design"><ChevronLeft size={19}/></button><button onClick={()=>step(1)} aria-label="Next design"><ChevronRight size={19}/></button></div></div><div className="catalog-viewer-foot"><span>REFERENCE {position+1} / {filtered.length}</span><a href="/contact/">Inspired? Let’s talk <ArrowUpRight size={14}/></a></div></>}</dialog>
  </main>
}

