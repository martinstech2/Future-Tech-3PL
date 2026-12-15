import {Label,Checklist} from '@/components/UIKit';
import InquiryForm from '@/components/InquiryForm';
import {deliveryConfigured} from '@/lib/brand';
import {pageMeta} from '@/lib/metadata';
import {ArrowDownRight} from 'lucide-react';
export const dynamic='force-dynamic';
export const metadata=pageMeta('Get a Custom Quote','Share your business, inventory, order volumes and shipping requirements for a tailored logistics quote.','/quote');
export default async function Quote({searchParams}:{searchParams:Promise<{service?:string;business?:string}>}){const p=await searchParams;return <section className="quote-shell"><div className="container form-layout"><aside className="quote-side"><Label>Custom quote</Label><h1>Plan your<br/>next move.</h1><p>Share your business profile, storage needs and shipping requirements. The details guide our assessment of suitable solutions.</p><ArrowDownRight className="quote-direction" size={90} strokeWidth={1.1}/><Checklist items={['Services tailored to your requirements','Clear scope and eligibility review','Storage and shipping needs assessed individually']}/><p className="small">No quote, service availability or timing is guaranteed until assessed and confirmed.</p></aside><InquiryForm kind="quote" enabled={deliveryConfigured()} initialService={typeof p.service==='string'?p.service:''} initialBusiness={typeof p.business==='string'?p.business:''}/></div></section>}
