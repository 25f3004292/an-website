import {useEffect,useLayoutEffect,useRef,useState,type CSSProperties} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'motion/react';
import DoodleCrewFooter from './doodle-crew-footer';
import {IntroCrowdBackdrop} from './cold-email-crowd-hero';
import '../../opening-intro.css';

const SESSION_KEY='ekohra-intro-seen';
export function shouldPlayOpeningIntro(){
  const navigation=performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined;
  // Refresh always replays; ordinary internal links do not repeat the intro.
  if(navigation?.type==='reload')return true;
  try{return !sessionStorage.getItem(SESSION_KEY)}catch{return true}
}
export function rememberOpeningIntro(){try{sessionStorage.setItem(SESSION_KEY,'1')}catch{/* Storage is optional. */}}

export default function OpeningIntro({onReveal,onComplete}:{onReveal:()=>void;onComplete:()=>void}){
  const reduced=useReducedMotion();
  const [phase,setPhase]=useState<'logo'|'wordmark'|'leaving'>('logo');
  const [ready,setReady]=useState(false),[minimumDone,setMinimumDone]=useState(false),[wordmarkSettled,setWordmarkSettled]=useState(false);
  const finished=useRef(false),skip=useRef<HTMLButtonElement>(null);
  const callbacks=useRef({onReveal,onComplete});callbacks.current={onReveal,onComplete};
  const finish=()=>{if(finished.current)return;finished.current=true;setPhase('leaving');callbacks.current.onReveal()};
  useLayoutEffect(()=>{
    document.getElementById('boot-intro')?.remove();
    const oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
    skip.current?.focus({preventScroll:true});
    return()=>{document.body.style.overflow=oldOverflow;requestAnimationFrame(()=>{const main=document.getElementById('main');if(main){main.setAttribute('tabindex','-1');main.focus({preventScroll:true})}})};
  },[]);
  useEffect(()=>{
    let cancelled=false,preparing=false;
    if(reduced)setWordmarkSettled(true);
    const timers:ReturnType<typeof setTimeout>[]=[];
    const logoTime=reduced?180:1000,minimumTime=reduced?650:3350;
    timers.push(setTimeout(()=>setPhase(p=>p==='leaving'?p:'wordmark'),logoTime));
    timers.push(setTimeout(()=>setMinimumDone(true),minimumTime));
    timers.push(setTimeout(finish,7000));
    const check=()=>{
      const main=document.querySelector('.site-content main');if(!main||main.getAttribute('aria-busy')==='true'||preparing)return;
      preparing=true;
      const images=[...main.querySelectorAll<HTMLImageElement>('img')].slice(0,3);
      const assets=Promise.allSettled([document.fonts.ready,...images.map(img=>img.decode().catch(()=>undefined))]);
      const timeout=new Promise(resolve=>timers.push(setTimeout(resolve,3500)));
      Promise.race([assets,timeout]).then(()=>{if(!cancelled)setReady(true)});
    };
    const observer=new MutationObserver(check);const content=document.querySelector('.site-content');if(content)observer.observe(content,{childList:true,subtree:true});check();
    const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')finish();if(event.key==='Tab'){event.preventDefault();skip.current?.focus({preventScroll:true})}};document.addEventListener('keydown',escape);
    return()=>{cancelled=true;observer.disconnect();timers.forEach(clearTimeout);document.removeEventListener('keydown',escape)};
  },[reduced]);
  useEffect(()=>{if(ready&&minimumDone&&(wordmarkSettled||reduced))finish()},[ready,minimumDone,wordmarkSettled,reduced]);
  useEffect(()=>{if(phase!=='leaving')return;const timer=setTimeout(()=>callbacks.current.onComplete(),reduced?0:560);return()=>clearTimeout(timer)},[phase,reduced]);
  return <motion.section className="opening-intro" role="dialog" aria-modal="true" aria-label="Welcome to Ekohra" data-intro-phase={phase} data-wordmark-ready={wordmarkSettled} initial={false} animate={{opacity:phase==='leaving'&&reduced?0:1}} transition={{duration:reduced?0:.48,ease:[.76,0,.24,1]}}>
    <p className="sr-only" role="status">Opening Ekohra. You can skip this introduction.</p>
    <div className="intro-curtain curtain-top" aria-hidden="true"/><div className="intro-curtain curtain-bottom" aria-hidden="true"/>
    <IntroCrowdBackdrop quiet={phase!=='logo'} reduced={!!reduced}/>
    {phase!=='logo'&&<div className="intro-transition-burst" aria-hidden="true">{Array.from({length:12},(_,i)=><span key={i} style={{'--burst-angle':(i*30)+'deg'} as CSSProperties}/>)}</div>}
    <div className="intro-center" aria-hidden="true">
      <AnimatePresence mode="wait" initial={!reduced}>{phase==='logo'?<motion.div key="logo" className="intro-logo-stage" initial={reduced?false:{opacity:0,scale:.35,y:35,rotate:-24}} animate={{opacity:1,scale:1,y:0,rotate:0}} exit={{opacity:0,scale:reduced?1:.55,y:reduced?0:-45,rotate:reduced?0:14,filter:reduced?'none':'blur(8px)'}} transition={reduced?{duration:0}:{type:'spring',stiffness:220,damping:18,mass:.8}}><div className="intro-logo-aura"/><div className="intro-orbit orbit-one"/><div className="intro-orbit orbit-two"/><img src="/ekohra-logo-transparent.png" alt="" width={1254} height={1254}/></motion.div>:<motion.div key="wordmark" className="intro-wordmark" onAnimationEnd={event=>{const letters=event.currentTarget.querySelectorAll('.dcf-letter');if(['dcf-stamp','intro-letter-stamp'].includes(event.animationName)&&event.target===letters[letters.length-1])setWordmarkSettled(true)}} initial={reduced?false:{opacity:0,y:48,scale:.87,rotateX:22}} animate={{opacity:1,y:0,scale:1,rotateX:0}} transition={reduced?{duration:0}:{type:'spring',stiffness:175,damping:20,mass:.8}}>
        <DoodleCrewFooter wordmark="EKOHRA" brand="" blurb="" tagline="" copyright="" columns={[]} actions={[]} legal={[]} socials={[]} backToTop={false} interactive={false} doodles={[]} doodleCount={0} height="0px" palette={{background:'#f6f5ef',ink:'#20241e',accent:'#7d904b'}} crew={[{kind:'yeti',letter:0,seat:'front',scale:.55,offset:-.48},{kind:'bird',letter:1,seat:'top'},{kind:'mushroom',letter:2,seat:'front'},{kind:'kid',letter:3,seat:'top'},{kind:'ghost',letter:4,seat:'behind'},{kind:'cat',letter:5,seat:'front'}]}/>
      </motion.div>}</AnimatePresence>
    </div>
    <button ref={skip} className="intro-skip" type="button" onClick={finish}>Skip intro</button>
  </motion.section>;
}

