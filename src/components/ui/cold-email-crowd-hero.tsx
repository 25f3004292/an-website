import {useEffect,useRef} from 'react';

/** Adapted from the supplied crowd hero: local people, soft color fields and
 * canvas beams become a brand-intro backdrop rather than an outbound-sales page.
 * The supplied illustrations are identified as Open Peeps / CC0 by the source.
 */
export function IntroCrowdBackdrop({quiet=false,reduced=false}:{quiet?:boolean;reduced?:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const el=canvas.current,ctx=el?.getContext('2d');if(!el||!ctx||reduced)return;
    let width=0,height=0,frame=0;
    const resize=()=>{const ratio=Math.min(devicePixelRatio||1,2);width=innerWidth;height=innerHeight;el.width=width*ratio;el.height=height*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)};
    resize();window.addEventListener('resize',resize);const start=performance.now();
    const draw=(now:number)=>{
      const t=(now-start)/1000;ctx.clearRect(0,0,width,height);
      for(let i=0;i<5;i++){
        const x=width*(.12+i*.19),y=height*.86,endX=width*.5,endY=height*.47;
        ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+endX)/2,height*.38,endX,endY);ctx.strokeStyle='rgba(113,145,96,.13)';ctx.lineWidth=1;ctx.setLineDash([3,7]);ctx.lineDashOffset=-t*16;ctx.stroke();
        const u=(t*.8+i*.17)%1,v=1-u,px=v*v*x+2*v*u*(x+endX)/2+u*u*endX,py=v*v*y+2*v*u*height*.38+u*u*endY;
        ctx.beginPath();ctx.arc(px,py,3,0,Math.PI*2);ctx.fillStyle='rgba(105,141,88,.32)';ctx.fill();
      }
      frame=requestAnimationFrame(draw);
    };
    frame=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize)};
  },[reduced]);
  return <div className={'intro-atmosphere'+(quiet?' is-quiet':'')} aria-hidden="true"><div className="intro-color-field field-one"/><div className="intro-color-field field-two"/><div className="intro-color-field field-three"/><canvas ref={canvas} className="intro-beams"/><div className="intro-crowd">{Array.from({length:6},(_,i)=><div className={'intro-person person-'+i} key={i}><img src={'/intro-people/person-'+(i+1)+'.svg'} alt="" width={200} height={270} draggable={false}/></div>)}</div></div>;
}
