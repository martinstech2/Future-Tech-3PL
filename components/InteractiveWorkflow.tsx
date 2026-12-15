'use client';
import {useState} from 'react';
import {PackageOpen,Boxes,ClipboardCheck,PackageCheck,Truck,ArrowRight} from 'lucide-react';
import {workflow} from '@/lib/content';
const icons=[PackageOpen,Boxes,ClipboardCheck,PackageCheck,Truck];
export default function InteractiveWorkflow(){const [active,setActive]=useState(0);const Icon=icons[active];return <div className="workflow-interactive"><div className="workflow-tabs" aria-label="Fulfillment stages">{workflow.map((item,i)=><button key={item.title} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}><small>0{i+1}</small><span>{item.title}</span><ArrowRight size={16}/></button>)}</div><div className="workflow-display" aria-live="polite"><div className="workflow-symbol"><Icon strokeWidth={1.1}/><span>0{active+1} / 0{workflow.length}</span></div><div><h3>{workflow[active].title}</h3><p>{workflow[active].desc}</p><button type="button" className="workflow-next" onClick={()=>setActive((active+1)%workflow.length)}>{active===workflow.length-1?'Return to receive':'Next stage'} <ArrowRight size={18}/></button></div></div></div>}
