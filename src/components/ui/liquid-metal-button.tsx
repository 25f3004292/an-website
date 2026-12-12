import {useEffect,useRef,type ButtonHTMLAttributes} from 'react';
import type {ShaderMount as ShaderInstance} from '@paper-design/shaders';
import {Sparkles} from 'lucide-react';

/** The supplied liquid-metal material, with one shared renderer for the page. */
export function LiquidMetalButton({label,viewMode='text',children,className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>&{label?:string;viewMode?:'text'|'icon'}){
  return <button {...props} data-liquid-metal="true" className={className} aria-label={props['aria-label']||label}>{children||(viewMode==='icon'?<Sparkles size={16}/>:label)}</button>
}

/** Existing native controls retain their semantics, handlers, labels and state.
 * One shader is shared across hover/focus targets rather than allocating a WebGL
 * context to every category, preview and form button in the library.
 */
export function LiquidMetalEffects(){
  const ring=useRef<HTMLDivElement>(null);
  const ripple=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const selector='button:not(.catalog-preview):not(.work-image-button):not([data-no-liquid-metal]),a.liquid-link,.site-header .nav>a,a.dcf-btn,label.service-choice';
    const enhance=()=>document.querySelectorAll<HTMLElement>(selector).forEach(el=>el.dataset.liquidMetal='true');
    enhance();const observer=new MutationObserver(enhance);observer.observe(document.getElementById('root')!,{childList:true,subtree:true});
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let shader:ShaderInstance|undefined,target:HTMLElement|null=null,disposed=false;
    const timers=new Set<ReturnType<typeof setTimeout>>();
    const later=(fn:()=>void,delay:number)=>{const id=setTimeout(()=>{timers.delete(id);fn()},delay);timers.add(id)};
    if(!reduced.matches)import('@paper-design/shaders').then(({ShaderMount,liquidMetalFragmentShader})=>{if(disposed||!ring.current)return;try{shader=new ShaderMount(ring.current,liquidMetalFragmentShader,{u_repetition:4,u_softness:.5,u_shiftRed:.3,u_shiftBlue:.3,u_distortion:0,u_contour:0,u_angle:45,u_shape:1,u_isImage:false,u_colorBack:[0,0,0,0],u_colorTint:[1,1,1,0],u_scale:8,u_rotation:0,u_offsetX:.1,u_offsetY:-.1,u_originX:.5,u_originY:.5,u_worldWidth:0,u_worldHeight:0,u_fit:2},undefined,0);position()}catch{/* CSS fallback remains visible. */}}).catch(()=>{/* CSS fallback remains visible. */});
    const position=()=>{
      if(!ring.current)return;
      if(!target||reduced.matches){ring.current.style.opacity='0';shader?.setSpeed(0);return}
      const r=target.getBoundingClientRect();Object.assign(ring.current.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:getComputedStyle(target).borderRadius,opacity:'1'});shader?.setSpeed(1);
    };
    const find=(event:Event)=>event.target instanceof Element?event.target.closest<HTMLElement>('[data-liquid-metal="true"]'):null;
    const enter=(event:Event)=>{target=find(event);position()};
    const leave=(event:Event)=>{const related=(event as MouseEvent).relatedTarget;if(target&&related instanceof Node&&target.contains(related))return;target=null;position()};
    const press=(event:PointerEvent)=>{
      const el=find(event);if(!el||reduced.matches||!ripple.current)return;const r=el.getBoundingClientRect();
      const layer=ripple.current;Object.assign(layer.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:getComputedStyle(el).borderRadius});
      const dot=document.createElement('span');dot.className='liquid-ripple';dot.style.left=event.clientX-r.left+'px';dot.style.top=event.clientY-r.top+'px';layer.append(dot);later(()=>dot.remove(),650);shader?.setSpeed(2.4);later(()=>shader?.setSpeed(target?1:0),300);
    };
    document.addEventListener('pointerover',enter);document.addEventListener('focusin',enter);document.addEventListener('pointerout',leave);document.addEventListener('focusout',leave);document.addEventListener('pointerdown',press);window.addEventListener('scroll',position,true);window.addEventListener('resize',position);reduced.addEventListener('change',position);
    return()=>{disposed=true;observer.disconnect();shader?.dispose();timers.forEach(clearTimeout);document.removeEventListener('pointerover',enter);document.removeEventListener('focusin',enter);document.removeEventListener('pointerout',leave);document.removeEventListener('focusout',leave);document.removeEventListener('pointerdown',press);window.removeEventListener('scroll',position,true);window.removeEventListener('resize',position);reduced.removeEventListener('change',position)};
  },[]);
  return <><div ref={ring} className="liquid-shader-ring" aria-hidden="true"/><div ref={ripple} className="liquid-ripple-layer" aria-hidden="true"/></>;
}
