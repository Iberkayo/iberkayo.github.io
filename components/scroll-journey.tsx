"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {ArrowDown,ArrowUpRight} from "lucide-react";
import {projects} from "@/data/projects";
import {cases} from "@/data/evidence";
import {useLocale} from "@/components/locale";

const stops=[
 {slug:"inktoear",color:"#8fbed9",x:360,caption:["Language & audio","Dil ve ses"],line:["Read. Translate. Listen.","Oku. Çevir. Dinle."]},
 {slug:"edutarget",color:"#a8cda9",x:1020,caption:["Education intelligence","Eğitim analitiği"],line:["Signals become decisions.","Sinyaller kararlara dönüşür."]},
 {slug:"bo-football-intelligence",color:"#edc489",x:1680,caption:["Statistical modeling","İstatistiksel modelleme"],line:["Uncertainty, made measurable.","Belirsizliği ölçülebilir kılmak."]},
 {slug:"transcraft",color:"#c7b2e5",x:2340,caption:["AI research","Yapay zeka araştırması"],line:["Context is part of quality.","Bağlam, kalitenin parçasıdır."]}
];
function Plinth({color}:{color:string}){
 return <g strokeLinejoin="round"><path d="M-280 85 0-48 280 85 0 220Z" fill="#1a2831" stroke={color} strokeOpacity=".5"/><path d="M-280 85 0 220 0 249-280 112Z" fill="#111b23" stroke="#344550"/><path d="M0 220 280 85 280 112 0 249Z" fill="#1f3039" stroke="#344550"/><path d="M-245 87 0-29 245 87 0 204Z" fill="none" stroke={color} strokeOpacity=".2" strokeDasharray="4 9"/><path d="M-281 112 0 249 280 112" fill="none" stroke={color} strokeOpacity=".5"/></g>
}
function Book({x,y,color}:{x:number;y:number;color:string}){
 return <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><path d="M-70 6 0-24 70 6 0 39Z" fill="#d2d9d3"/><path d="M-70 6 0 39 0 55-70 23Z" fill="#798e9b"/><path d="M0 39 70 6 70 23 0 55Z" fill="#557184"/><path d="M-70 4 0 34 70 4 70 11 0 44-70 11Z" fill={color}/><path d="M-52 7-4-14M-40 15 6-6M13 14 48-2" stroke="#4b6470" strokeWidth="2"/></g>
}
function Monitor({x,y,color,kind}:{x:number;y:number;color:string;kind:"bars"|"text"}){
 return <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><path d="M-16 28 18 28 41 55 0 70-41 50Z" fill="#3b4b58" stroke="#71818a"/><rect x="-90" y="-80" width="180" height="118" rx="10" fill="#101b23" stroke={color} strokeWidth="2"/><rect x="-80" y="-70" width="160" height="98" rx="5" fill="#22323d"/><path d="M-69-56H68" stroke={color} strokeWidth="3" opacity=".8"/>{kind==="bars"?<g>{[25,46,35,62,51,71].map((v,i)=><rect key={i} x={-64+i*22} y={15-v} width="12" height={v} rx="2" fill={color} opacity={.46+i*.08}/>)}<path d="M-68 16H69" stroke="#82939a"/></g>:<g>{[0,1,2,3,4].map(i=><path key={i} d={`M-65 ${-38+i*12}h${i%2?100:120}`} stroke={color} strokeWidth="3" opacity={.8-i*.09}/>)}</g>}</g>
}
function Scene({index,x=0}:{index:number;x?:number}){
 const color=stops[index].color;
 return <g transform={`translate(${x} 310)`}><ellipse cx="0" cy="220" rx="280" ry="65" fill="#05090d" opacity=".44"/><Plinth color={color}/>
 {index===0&&<g><Book x={-143} y={56} color="#708ea2"/><Book x={-145} y={37} color="#a9c5d3"/><Book x={-147} y={18} color="#466f93"/>
 <g transform="translate(25 -18) rotate(-7)"><rect x="-74" y="-171" width="151" height="267" rx="24" fill="#0a1118" stroke={color} strokeWidth="3"/><rect x="-65" y="-160" width="133" height="245" rx="17" fill="#dbe4e8"/><rect x="-21" y="-153" width="45" height="9" rx="4.5" fill="#1b2a39"/><path d="M-48-117h88M-48-104h62" stroke="#536f83" strokeWidth="5"/>{[0,1,2].map(i=><g key={i} transform={`translate(-48 ${-80+i*41})`}><rect width="101" height="33" rx="5" fill="#b6cbd6"/><rect x="6" y="6" width="21" height="21" rx="4" fill="#456c8f"/><path d="M35 12h52M35 21h36" stroke="#49667b" strokeWidth="3"/></g>)}<rect x="-48" y="52" width="101" height="22" rx="6" fill="#284b70"/><path d="M-3 57v12l10-6Z" fill="#e1edf5"/></g>
 <g transform="translate(161 56)"><path d="M-40 13v-30a40 40 0 0180 0v30" fill="none" stroke="#b3d0e0" strokeWidth="11" strokeLinecap="round"/><rect x="-49" y="-8" width="21" height="43" rx="8" fill="#547b9a"/><rect x="28" y="-8" width="21" height="43" rx="8" fill="#547b9a"/></g><path d="M-44 139h15l10-14 12 30 12-48 12 37 9-13h37" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"/></g>}
 {index===1&&<g><Monitor x={-28} y={-55} color={color} kind="bars"/><g transform="translate(141 42)"><path d="M-47 0 0-27 47 0 0 29Z" fill="#6d9b7c"/><path d="M-47 0 0 29 0 86-47 57Z" fill="#315b45"/><path d="M0 29 47 0 47 57 0 86Z" fill="#48805b"/><path d="M-29 29-10 40v24l-19-11Z" fill="#a6cbb1"/><path d="M12 35 34 22v27L12 62Z" fill="#a6cbb1"/></g><g transform="translate(-160 59)"><path d="M-42 13 0-9 42 13 0 35Z" fill="#a8cda9"/><path d="M-42 13 0 35 0 57-42 35Z" fill="#466b55"/><path d="M0 35 42 13 42 35 0 57Z" fill="#6c9478"/><path d="M0-9v-64M0-73l37 13L0-44" fill="none" stroke={color} strokeWidth="4"/></g><path d="M-64 129 0 104 44 124 85 108" stroke={color} strokeWidth="3" fill="none" strokeDasharray="5 7"/></g>}
 {index===2&&<g><g transform="translate(0 43)"><path d="M-177 2 0-84 177 2 0 90Z" fill="#315b4b" stroke="#95c09d" strokeWidth="3"/><path d="M-148 2 0-68 148 2 0 74Z M-74-33 74 37" fill="none" stroke="#b0cab5" strokeWidth="2"/><ellipse cx="0" cy="3" rx="32" ry="16" fill="none" stroke="#b0cab5" strokeWidth="2"/><path d="M-148 2-108-17-74-1-114 18M148 2 108 21 74 5 114-14" fill="none" stroke="#b0cab5" strokeWidth="2"/>{[[-85,0],[-34,-27],[20,25],[73,1],[15,-12],[-9,35]].map(([a,b],i)=><g key={i}><ellipse cx={a} cy={b+5} rx="7" ry="4" fill="#152d25"/><circle cx={a} cy={b} r="6" fill={i%2?color:"#d3e0e6"}/></g>)}</g><g transform="translate(-127 -72)"><rect x="-53" y="-70" width="106" height="85" rx="7" fill="#182630" stroke={color}/><path d="M-40-1h80M-40-1v-55" stroke="#788b94"/><path d="M-39-2C-25-4-21-52 0-52S22-4 39-2" stroke={color} fill="none" strokeWidth="3"/></g><g transform="translate(140 -50)"><rect x="-45" y="-65" width="90" height="70" rx="6" fill="#182630" stroke={color}/>{[0,1,2].map(i=><g key={i}><path d={`M-30 ${-47+i*18}h60`} stroke="#455765" strokeWidth="6"/><path d={`M-30 ${-47+i*18}h${[40,23,33][i]}`} stroke={color} strokeWidth="6"/></g>)}</g></g>}
 {index===3&&<g><Book x={-140} y={43} color="#9a86bc"/><Book x={-140} y={18} color="#c4b5db"/><Monitor x={85} y={-39} color={color} kind="text"/><g transform="translate(-47 -66)">{[[0,0],[0,-78],[-78,-38],[77,-38]].map(([a,b],i)=><g key={i}>{i>0&&<path d={`M0 0 ${a} ${b}`} stroke={color} strokeWidth="2" strokeDasharray="5 5"/>}<rect x={a-22} y={b-18} width="44" height="36" rx="7" fill="#2c304c" stroke={color} strokeWidth="2"/><path d={`M${a-10} ${b}h20`} stroke={color} strokeWidth="3"/></g>)}</g><path d="M-65 118C-12 135 36 101 92 120" stroke={color} strokeWidth="3" strokeDasharray="5 7" fill="none"/><g transform="translate(148 99)"><circle r="23" fill="#403958" stroke={color}/><path d="m-10 0 7 7 14-15" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/></g></g>}
 </g>
}
function Panorama({svgRef}:{svgRef:React.RefObject<SVGSVGElement|null>}){
 return <svg ref={svgRef} className="world-panorama" viewBox="0 0 760 580" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><defs><pattern id="world-grid" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M32 0H0V32" stroke="#263743" fill="none" strokeWidth=".7"/></pattern></defs><rect x="-450" width="3600" height="680" fill="#101a23"/><rect x="-450" width="3600" height="680" fill="url(#world-grid)" opacity=".65"/><path d="M0 405H2700" stroke="#3a5263" strokeWidth="14" strokeLinecap="round" opacity=".6"/><path d="M0 405H2700" stroke="#8daab9" strokeWidth="1.6" strokeDasharray="5 10"/>{stops.map((s,i)=><g key={s.slug}><Scene index={i} x={s.x}/><circle cx={s.x} cy="92" r="4" fill={s.color}/><path d={`M${s.x-90} 92h75M${s.x+15} 92h75`} stroke={s.color} strokeOpacity=".55"/></g>)}</svg>
}
export function ScrollJourney(){
 const {lang,t}=useLocale();const root=useRef<HTMLDivElement>(null);const svg=useRef<SVGSVGElement>(null);const [active,setActive]=useState(0);
 useEffect(()=>{
  const el=root.current;if(!el||!svg.current)return;
  const media=window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
  let frame=0,last=-1;
  const update=()=>{frame=0;if(!media.matches){svg.current?.setAttribute("viewBox","0 0 760 580");return}
   const steps=Array.from(el.querySelectorAll<HTMLElement>(".world-step"));
   if(!steps.length)return;
   const target=window.innerHeight*.5;const centers=steps.map(n=>{const r=n.getBoundingClientRect();return r.top+r.height/2});
   let position=0;while(position<centers.length-2&&centers[position+1]<target)position++;
   const raw=(target-centers[position])/Math.max(1,centers[position+1]-centers[position]);const fraction=Math.max(0,Math.min(1,raw));const eased=fraction*fraction*(3-2*fraction);
   const center=stops[position].x+(stops[position+1].x-stops[position].x)*eased;
   const width=740+170*Math.sin(Math.PI*fraction); const height=width*580/760;
   svg.current?.setAttribute("viewBox",`${(center-width/2).toFixed(2)} ${((580-height)/2).toFixed(2)} ${width.toFixed(2)} ${height.toFixed(2)}`);
   const nearest=Math.min(stops.length-1,Math.round(position+fraction));if(nearest!==last){last=nearest;setActive(nearest)}
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);media.addEventListener("change",schedule);schedule();
  return()=>{window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule);if(frame)cancelAnimationFrame(frame)}
 },[]);
 return <div className="world-journey" ref={root} data-world-active={active}>
 <div className="world-stage"><div className="world-stage-head"><span className="mono">{t("An engineering journey","Bir mühendislik yolculuğu")}</span><span className="mono">0{active+1} / 04</span></div><Panorama svgRef={svg}/><div className="world-stage-foot"><span className="mono">{t("Scroll to explore","Keşfetmek için kaydır")} <ArrowDown size={13}/></span><div className="world-progress" aria-hidden="true">{stops.map((s,i)=><span key={s.slug} style={{background:i===active?s.color:undefined}}/>)}</div></div></div>
 <div className="world-steps">{stops.map((s,i)=>{const p=projects.find(p=>p.slug===s.slug)!;const c=lang==="tr"?p.tr:p;const e=cases[s.slug][lang];return <article className="world-step" key={s.slug} style={{"--scene-color":s.color} as React.CSSProperties}><div className="world-step-inner"><div className="world-mobile-art" aria-hidden="true"><svg viewBox="-300 65 600 525"><rect x="-300" y="65" width="600" height="525" fill="#101a23"/><Scene index={i}/></svg></div><div className="world-index"><span className="mono">0{i+1} / 04</span><span className="world-accent">{s.caption[lang==="tr"?1:0]}</span></div><h3>{p.title}</h3><p className="world-line">{s.line[lang==="tr"?1:0]}</p><p className="world-description">{c.approach}</p><p className="world-question">{e.question}</p><div className="world-tags">{p.technologies.slice(0,3).map(tech=><span key={tech}>{tech}</span>)}</div>{p.slug==="inktoear"&&p.href?<div className="actions"><a className="primary" href={c.href??p.href} target="_blank" rel="noopener noreferrer">{c.linkLabel??t("Download on the App Store","App Store’dan indir")}<ArrowUpRight size={16}/></a><Link className="secondary" href={"/projects/"+s.slug+"/"}>{t("Read technical case study","Teknik vaka incelemesi")}<ArrowUpRight size={17}/></Link></div>:<Link className="world-link" href={"/projects/"+s.slug+"/"}>{t("Read technical case study","Teknik vaka incelemesi")}<ArrowUpRight size={17}/></Link>}</div></article>})}</div>
 </div>
}
