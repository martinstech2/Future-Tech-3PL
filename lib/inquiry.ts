export type InquiryKind='contact'|'quote';
export const fieldNames=['fullName','company','email','phone','website','businessType','services','monthlyVolume','storage','destinations','message','consent','trap'] as const;
export type InquiryField=typeof fieldNames[number];
export type InquiryData=Partial<Record<InquiryField,string|string[]|boolean>>;
export const volumes=['Under 100','100–500','501–2,000','2,001–10,000','Over 10,000','Not sure yet'];
export const labelMap:Record<InquiryField,string>={fullName:'Full name',company:'Company name',email:'Business email',phone:'Phone number',website:'Website',businessType:'Business type',services:'Required services',monthlyVolume:'Monthly order volume',storage:'Storage requirements',destinations:'Shipping destinations',message:'Message / special requirements',consent:'Privacy consent',trap:'Honeypot'};
export function validateInquiry(kind:unknown,raw:unknown):{errors:Record<string,string>;data:InquiryData}{
 const errors:Record<string,string>={};const data:InquiryData={};if((kind!=='contact'&&kind!=='quote')||!raw||typeof raw!=='object'||Array.isArray(raw))return {errors:{form:'Invalid inquiry.'},data};
 const input=raw as Record<string,unknown>;
 for(const field of fieldNames){const value=input[field];if(field==='consent'){data[field]=value===true;continue}if(field==='services'){if(Array.isArray(value)&&value.length<=12&&value.every(v=>typeof v==='string'&&v.length<=100))data[field]=value;else if(value!==undefined)errors[field]='Select a valid service.';continue}if(typeof value==='string'){const trimmed=value.trim(),max=field==='message'||field==='storage'||field==='destinations'?2000:250;if(trimmed.length>max)errors[field]='Please shorten this response.';else data[field]=trimmed;}else if(value!==undefined)errors[field]='Enter valid text.';}
 const required:InquiryField[]=['fullName','company','email','phone','services','monthlyVolume','consent',...(kind==='quote'?['businessType','storage','destinations'] as InquiryField[]:['message'] as InquiryField[])];for(const field of required){const value=data[field];if(!value||(Array.isArray(value)&&!value.length))errors[field]=field==='consent'?'Please confirm the privacy notice.':'This field is required.';}
 if(data.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email)))errors.email='Enter a valid email address.';
 if(data.phone&&(!/^[+\d][\d\s().+\-xext]{5,29}$/i.test(String(data.phone))||String(data.phone).replace(/\D/g,'').length<7))errors.phone='Enter a valid phone number.';
 if(data.website){try{const url=new URL(String(data.website));if(!['https:','http:'].includes(url.protocol))throw Error();}catch{errors.website='Enter a URL beginning with https:// or http://.';}}
 if(data.monthlyVolume&&!volumes.includes(String(data.monthlyVolume)))errors.monthlyVolume='Select an order volume.';
 if(data.trap)errors.form='Invalid inquiry.';
 return {errors,data};
}
export function emailText(kind:InquiryKind,data:InquiryData){return ['Future Tech 3PL '+kind+' inquiry','',...fieldNames.filter(k=>k!=='trap'&&k!=='consent'&&data[k]).map(k=>labelMap[k]+': '+(Array.isArray(data[k])?(data[k] as string[]).join(', '):String(data[k])))].join('\n')}
export async function deliverInquiry(kind:InquiryKind,data:InquiryData,config:{key:string;from:string;to:string},send:typeof fetch=fetch){return send('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+config.key,'Content-Type':'application/json'},body:JSON.stringify({from:config.from,to:[config.to],reply_to:String(data.email),subject:'Future Tech 3PL — '+(kind==='quote'?'Quote request':'Contact inquiry'),text:emailText(kind,data)}),signal:AbortSignal.timeout(10000)});}
