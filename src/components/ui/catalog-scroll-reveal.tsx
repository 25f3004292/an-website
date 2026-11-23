import {useEffect,useLayoutEffect,useRef,useState,type ReactNode} from 'react';
import {motion,useMotionValue,useTransform} from 'motion/react';

// Adapted from the supplied animated-gallery perspective/scroll treatment.
// Session storage controls replay; no backend is needed for this presentation state.
function shouldReveal(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
  const navigation=performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined;
  if(navigation?.type==='back_forward')return false;
  try{return navigation?.type==='reload'||!sessionStorage.getItem('ekohra-work-reveal-seen')}catch{return true}
}
export default function CatalogScrollReveal({children}:{children:ReactNode}){
  const [enabled]=useState(shouldReveal);
  const [settled,setSettled]=useState(!enabled);
  const progress=useMotionValue(0);
  const rotateX=useTransform(progress,[0,1],[64,0]);
  const scale=useTransform(progress,[0,1],[.88,1]);
  const heading=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    if(!enabled)return;
    const previous=history.scrollRestoration;
    history.scrollRestoration='manual';
    window.scrollTo(0,0);
    return()=>{history.scrollRestoration=previous};
  },[enabled]);
  useEffect(()=>{
    try{sessionStorage.setItem('ekohra-work-reveal-seen','1')}catch{/* Storage may be disabled. */}
    if(!enabled)return;
    let frame=0,finished=false;
    const update=()=>{
      frame=0;
      const distance=heading.current?.offsetHeight||180;
      const value=Math.min(1,Math.max(0,window.scrollY/distance));
      progress.set(value);
      if(value===1){finished=true;setSettled(true);window.removeEventListener('scroll',onScroll)}
    };
    const onScroll=()=>{if(!finished&&!frame)frame=requestAnimationFrame(update)};
    update();window.addEventListener('scroll',onScroll,{passive:true});
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',onScroll)};
  },[enabled,progress]);
  const finish=()=>{
    progress.set(1);setSettled(true);
    window.scrollTo({top:heading.current?.offsetHeight||0,behavior:'instant'});
  };
  return <div className={enabled?'catalog-reveal has-reveal':'catalog-reveal'} data-catalog-reveal={settled?'complete':'tilted'}>
    {enabled&&<div ref={heading} className="catalog-reveal-heading"><p>A world of possibilities.</p><div><span>Scroll to open the collection</span><button onClick={finish}>Browse now</button></div></div>}
    <div className={settled?'catalog-perspective settled':'catalog-perspective'}>
      <motion.div className="catalog-reveal-surface" style={settled?{transform:'none'}:{rotateX,scale}} onFocusCapture={()=>{if(!settled)finish()}} onPointerDownCapture={()=>{if(!settled)finish()}}>{children}</motion.div>
    </div>
  </div>
}

