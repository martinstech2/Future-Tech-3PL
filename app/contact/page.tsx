import {Label} from '@/components/UIKit';
import InquiryForm from '@/components/InquiryForm';
import {brand,deliveryConfigured} from '@/lib/brand';
import {pageMeta} from '@/lib/metadata';
import {MapPin,Mail,Phone,ArrowDownRight} from 'lucide-react';
export const dynamic='force-dynamic';
export const metadata=pageMeta('Contact','Contact Future Tech 3PL about your logistics requirements and proposed Calgary virtual office location.','/contact');
export default function Contact(){return <section className="contact-shell"><div className="container form-layout"><aside className="contact-info"><Label>Contact</Label><h1>Let's talk<br/>logistics.</h1><p>Tell us about your products, business and logistics goals.</p><ArrowDownRight className="contact-direction" size={80} strokeWidth={1.1}/><div className="contact-block"><MapPin/><div><h3>Proposed Calgary virtual office</h3><address>{brand.address.lines.map(l=><span key={l}>{l}</span>)}</address><p>Provider: {brand.address.provider}. {brand.address.status}</p></div></div><div className="contact-block"><Mail/><div><h3>Email</h3>{brand.email?<a href={'mailto:'+brand.email}>{brand.email}</a>:<p>Business email pending confirmation.</p>}</div></div><div className="contact-block"><Phone/><div><h3>Phone</h3>{brand.phone?<a href={'tel:'+brand.phone}>{brand.phone}</a>:<p>Business phone pending confirmation.</p>}</div></div></aside><InquiryForm kind="contact" enabled={deliveryConfigured()}/></div></section>}
