import type {Metadata} from 'next';
import {brand} from './brand';
export const pageMeta = (title:string,description:string,path:string):Metadata => ({title,description,alternates:{canonical:path},openGraph:{title:title+' | '+brand.name,description,url:path,type:'website',images:[{url:'/images/hero.webp',alt:'Illustrative modern logistics warehouse'}]},twitter:{card:'summary_large_image',title,description},});
