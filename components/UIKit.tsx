import Link from 'next/link';
import Image from 'next/image';
import {ArrowUpRight,Check} from 'lucide-react';
import {workflow} from '@/lib/content';
export function Button({href='/quote',children='Get a Custom Quote',variant='primary'}:{href?:string;children?:React.ReactNode;variant?:'primary'|'light'|'outline'|'dark'}){return <Link href={href} className={'button '+variant}>{children}<ArrowUpRight size={18}/></Link>}
export function Photo({image,alt,className='',priority=false,sizes='(max-width: 768px) 100vw, 50vw'}:{image:string;alt:string;className?:string;priority?:boolean;sizes?:string}){return <div className={'photo '+className}><Image src={'/images/'+image} alt={alt} fill sizes={sizes} preload={priority} quality={90}/></div>}
export function Label({children}:{children:React.ReactNode}){return <span className="eyebrow"><span/>{children}</span>}
export function CTA({title='Let’s move your business forward.',description='Tell us about your inventory, order volumes and shipping needs. We’ll help scope the logistics solution that fits.',href='/quote'}:{title?:string;description?:string;href?:string}){return <section className="cta-wrap"><div className="container cta-panel" data-reveal><div><h2>{title}</h2><p>{description}</p></div><Button href={href} variant="dark"/></div></section>}
export function Checklist({items}:{items:string[]}){return <ul className="checklist">{items.map(item=><li key={item}><Check size={18}/><span>{item}</span></li>)}</ul>}
export function Workflow({items=workflow}:{items?:{title:string;desc:string}[]}){return <div className="workflow">{items.map((item,i)=><article data-reveal key={item.title}><span className="step-number">{String(i+1).padStart(2,'0')}</span><h3>{item.title}</h3>{item.desc&&<p>{item.desc}</p>}</article>)}</div>}
export function ImageNote(){return <p className="image-note">Stock photography shown for context; not confirmed Future Tech 3PL facilities, staff or equipment.</p>}
