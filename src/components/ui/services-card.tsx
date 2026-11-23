import {motion,useReducedMotion} from 'motion/react';
import {Code2,ShieldCheck,Check} from 'lucide-react';
const services=[{title:'Website Development',icon:Code2,description:'A home for your business, built around you. From the first sketch to launch day, we turn your ideas into a fast, considered website.',items:['Custom design & development','Responsive on every screen','A clear path from idea to launch'],style:'build'},{title:'Website Management',icon:ShieldCheck,description:'Your website deserves care after launch, too. We keep the details in order so you can focus on the business behind it.',items:['Content updates & ongoing care','Performance & security checks','A real team to turn to'],style:'care'}];
export default function ServicesCards(){
 const reduced=useReducedMotion();
 return <div className="services-cards">{services.map((s,i)=><motion.article className={'service-card '+s.style} key={s.title} initial={reduced?false:{opacity:0,y:36}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.6,delay:i*.12}}>
 <div className="service-card-art" aria-hidden="true"><s.icon size={43} strokeWidth={1.2}/>{i===0?<div className="service-browser"><div><i/><i/><i/></div><span/><section><b/><b/><b/></section></div>:<div className="service-care-orbit"><ShieldCheck size={58} strokeWidth={1.1}/><span>UPDATES</span><span>PERFORMANCE</span><span>CARE</span></div>}</div>
 <div className="service-card-copy"><h2>{s.title}</h2><p>{s.description}</p><ul>{s.items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><a className="liquid-link" href={'#pricing'}>Explore options</a></div></motion.article>)}</div>
}
