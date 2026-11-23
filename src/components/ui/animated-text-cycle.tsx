import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'motion/react';

/** Adapted from the supplied animated-text-cycle; keeps the existing typeface. */
export default function AnimatedTextCycle({words,interval=5000,className=''}:{words:string[];interval?:number;className?:string}){
  const [index,setIndex]=useState(0),[width,setWidth]=useState<number>();
  const measure=useRef<HTMLSpanElement>(null);
  const reduced=useReducedMotion();
  useLayoutEffect(()=>{
    const size=()=>setWidth(measure.current?.children[index]?.getBoundingClientRect().width);
    size();const observer=new ResizeObserver(size);if(measure.current)observer.observe(measure.current);
    document.fonts.ready.then(size);return()=>observer.disconnect();
  },[index,words]);
  useEffect(()=>{if(reduced||words.length<2)return;const timer=setInterval(()=>setIndex(i=>(i+1)%words.length),interval);return()=>clearInterval(timer)},[interval,reduced,words.length]);
  if(!words.length)return null;
  return <span className={'animated-text-cycle '+className}>
    <span className="atc-measure" ref={measure} aria-hidden="true">{words.map(word=><span key={word}>{word}</span>)}</span>
    <span className="sr-only">{words[0]}</span>
    <motion.span className="atc-frame" aria-hidden="true" animate={{width}} transition={reduced?{duration:0}:{type:'spring',stiffness:150,damping:22,mass:1.2}}>
      <AnimatePresence mode="wait" initial={false}><motion.span className="atc-word" key={index} initial={reduced?false:{y:-20,opacity:0,filter:'blur(8px)'}} animate={{y:0,opacity:1,filter:'blur(0px)'}} exit={reduced?undefined:{y:20,opacity:0,filter:'blur(8px)'}} transition={{duration:reduced?0:.4,ease:'easeOut'}}>{words[index]}</motion.span></AnimatePresence>
    </motion.span>
  </span>
}
