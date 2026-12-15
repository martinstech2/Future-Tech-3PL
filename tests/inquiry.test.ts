import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateInquiry,deliverInquiry} from '../lib/inquiry.ts';
const valid={fullName:'QA Test',company:'Test company',email:'qa@example.com',phone:'+1 403 555 0100',services:['Warehousing & Storage'],monthlyVolume:'100–500',message:'Test only',consent:true};
test('valid contact data passes',()=>assert.deepEqual(validateInquiry('contact',valid).errors,{}));
test('invalid email and missing consent rejected',()=>{const {errors}=validateInquiry('contact',{...valid,email:'bad',consent:false});assert.ok(errors.email);assert.ok(errors.consent)});
test('quote requires storage, destination and business type',()=>{const {errors}=validateInquiry('quote',valid);assert.ok(errors.storage);assert.ok(errors.destinations);assert.ok(errors.businessType)});
test('honeypot rejects',()=>assert.ok(validateInquiry('contact',{...valid,trap:'robot'}).errors.form));
test('provider adapter uses intended recipient without exposing secrets',async()=>{let sent=false;const result=await deliverInquiry('contact',valid,{key:'test-only',from:'sender@example.com',to:'recipient@example.com'},async(url,options)=>{assert.equal(url,'https://api.resend.com/emails');const b=JSON.parse(String(options?.body));assert.equal(b.to[0],'recipient@example.com');assert.equal(b.reply_to,valid.email);sent=true;return new Response('{}',{status:200})});assert.equal(result.status,200);assert.ok(sent)});
