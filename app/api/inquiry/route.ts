import {NextResponse} from 'next/server';
import {validateInquiry,deliverInquiry,InquiryKind} from '@/lib/inquiry';
import {services} from '@/lib/content';
import {deliveryConfigured} from '@/lib/brand';
export const runtime='nodejs';
export async function POST(request:Request){
 const origin=request.headers.get('origin');if(origin){try{if(new URL(request.url).origin!==origin&&request.headers.get('host')!==new URL(origin).host)return NextResponse.json({message:'Invalid request origin.'},{status:403});}catch{return NextResponse.json({message:'Invalid request origin.'},{status:403});}}
 if(Number(request.headers.get('content-length')||0)>20000)return NextResponse.json({message:'Request too large.'},{status:413});
 if(!request.headers.get('content-type')?.startsWith('application/json'))return NextResponse.json({message:'JSON is required.'},{status:415});
 let body:unknown;try{const text=await request.text();if(text.length>20000)return NextResponse.json({message:'Request too large.'},{status:413});body=JSON.parse(text);}catch{return NextResponse.json({message:'Invalid request.'},{status:400});}
 if(!body||typeof body!=='object'||Array.isArray(body))return NextResponse.json({message:'Invalid request.'},{status:400});
 const {kind,data:raw}=body as {kind:InquiryKind;data:unknown};const {errors,data}=validateInquiry(kind,raw);
 if(Array.isArray(data.services)&&!data.services.every(s=>services.some(x=>x.name===s)))errors.services='Choose valid services.';
 if(Object.keys(errors).length)return NextResponse.json({message:'Please review your entries.',errors},{status:422});
 if(!deliveryConfigured())return NextResponse.json({message:'Inquiry delivery is not yet configured. No information has been sent.'},{status:503});
 try{const response=await deliverInquiry(kind,data,{key:process.env.RESEND_API_KEY!,from:process.env.INQUIRY_FROM!,to:process.env.INQUIRY_TO!});if(!response.ok)return NextResponse.json({message:'We could not send your inquiry. Please try again later.'},{status:502});return NextResponse.json({message:'Your inquiry was successfully sent.'},{status:200});}catch{return NextResponse.json({message:'We could not send your inquiry. Please try again later.'},{status:502});}
}
