import {useRef,useState} from 'react';
import {motion,useInView,useReducedMotion} from 'motion/react';
import {Pause,Play} from 'lucide-react';
const locations=[{name:'North America',lat:40,lng:-100},{name:'South America',lat:-15,lng:-55},{name:'Europe',lat:51,lng:9},{name:'Africa',lat:0,lng:23},{name:'Asia',lat:29,lng:105},{name:'Oceania',lat:-26,lng:134}];
const point=(lat:number,lng:number)=>({x:(lng+180)*800/360,y:(90-lat)*400/180});
export default function WorldMap(){
 const ref=useRef<HTMLDivElement>(null),visible=useInView(ref,{amount:.2});
 const reduced=useReducedMotion(),[paused,setPaused]=useState(false);
 const home=point(20,78),animate=visible&&!paused&&!reduced;
 return <div ref={ref} className="services-map"><img src="/services-world-map.svg" width="800" height="400" alt="Dotted world map showing worldwide availability"/><svg viewBox="0 0 800 400" aria-hidden="true">{locations.map((loc,i)=>{const p=point(loc.lat,loc.lng),d=`M ${home.x} ${home.y} Q ${(home.x+p.x)/2} ${Math.min(home.y,p.y)-75} ${p.x} ${p.y}`;return <g key={loc.name}><path d={d} className="map-route-track"/><motion.path d={d} className="map-route" initial={false} animate={{pathLength:animate?[0,1,1,0]:1,opacity:animate?[.3,1,1,.3]:.7}} transition={animate?{duration:7,delay:i*.24,repeat:Infinity,ease:'easeInOut'}:{duration:0}}/><circle cx={p.x} cy={p.y} r="3.5"/><text x={p.x} y={p.y+19} textAnchor="middle">{loc.name}</text></g>})}<circle cx={home.x} cy={home.y} r="5"/></svg><div className="map-caption"><span>Different time zones. The same care.</span><button onClick={()=>setPaused(v=>!v)} aria-pressed={paused} aria-label={paused?'Play map animation':'Pause map animation'}>{paused?<Play size={14}/>:<Pause size={14}/>}</button></div></div>
}
