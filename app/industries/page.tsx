import {PageHero,Photo,Intro,CTA,ImageNote} from '@/components/UIKit';
import {industries} from '@/lib/content';
import {pageMeta} from '@/lib/metadata';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
export const metadata=pageMeta('Industries','Explore industry-specific logistics, inventory and fulfillment planning for eight business sectors.','/industries');
export default function Industries(){return <><PageHero label="Industries" title="Designed around the way your industry works." description="Different products, channels and customers require different operating models. Let's determine the right storage, packing and shipping approach for yours."/><section className="section container"><Intro label="Industry focus" title="Solutions with your business in mind."/><div className="industry-grid">{industries.map(i=><article className="industry-card" data-reveal key={i.name}><Photo image={i.image} alt={i.alt} sizes="(max-width:640px) 100vw, 480px"/><div><h3>{i.name}</h3><p>{i.desc}</p><Link className="text-link" href={'/quote?business='+encodeURIComponent(i.name)}>Discuss your needs <ArrowUpRight size={16}/></Link></div></article>)}</div><ImageNote/></section><CTA/></>}
