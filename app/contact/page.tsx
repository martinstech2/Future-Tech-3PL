import {PageHero,Label} from '@/components/UIKit';
import InquiryForm from '@/components/InquiryForm';
import {brand,deliveryConfigured} from '@/lib/brand';
import {pageMeta} from '@/lib/metadata';
import {MapPin,Mail,Phone} from 'lucide-react';
export const dynamic='force-dynamic';
export const metadata=pageMeta('Contact','Contact Future Tech 3PL about your logistics requirements and proposed Calgary virtual office location.','/contact');
export default function Contact(){return <><PageHero label="Contact us" title="Let’s talk logistics." description="Tell us about your business, your products and your logistics goals. We’ll review what needs to be confirmed to move forward."/><section className="section container form-layout"><aside className="contact-info"><Label>Business information</Label><div><MapPin/><h3>Proposed Calgary virtual office</h3><address>{brand.address.lines.map(l=><span key={l}>{l}</span>)}</address><p>Provider: {brand.address.provider}. {brand.address.status}</p></div><div><Mail/><h3>Email</h3>{brand.email?<a href={'mailto:'+brand.email}>{brand.email}</a>:<p>Business email pending confirmation.</p>}</div><div><Phone/><h3>Phone</h3>{brand.phone?<a href={'tel:'+brand.phone}>{brand.phone}</a>:<p>Business phone pending confirmation.</p>}</div></aside><InquiryForm kind="contact" enabled={deliveryConfigured()}/></section></>}
