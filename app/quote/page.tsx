import {Label,Checklist} from '@/components/UIKit';
import InquiryForm from '@/components/InquiryForm';
import {deliveryConfigured} from '@/lib/brand';
import {pageMeta} from '@/lib/metadata';
export const dynamic='force-dynamic';
export const metadata=pageMeta('Get a Custom Quote','Share your business, inventory, order volumes and shipping requirements for a tailored logistics quote.','/quote');
export default async function Quote({searchParams}:{searchParams:Promise<{service?:string;business?:string}>}){const p=await searchParams;return <section className="section quote-shell"><div className="container form-layout"><aside className="quote-side"><Label>Custom quote</Label><h1>Build a logistics plan that fits.</h1><p>Help us understand your business. The specifics you share will guide the assessment of suitable services, coverage and requirements.</p><Checklist items={['Services tailored to your requirements','Clear scope and eligibility review','Storage and shipping needs assessed individually']}/><p className="small">No quote, service availability or timing is guaranteed until assessed and confirmed.</p></aside><InquiryForm kind="quote" enabled={deliveryConfigured()} initialService={typeof p.service==='string'?p.service:''} initialBusiness={typeof p.business==='string'?p.business:''}/></div></section>}
