import type {MetadataRoute} from 'next';
import {brand} from '@/lib/brand';
export default function robots():MetadataRoute.Robots {const index=Boolean(process.env.SITE_URL)&&process.env.VERCEL_ENV!=='preview';return {rules:{userAgent:'*',allow:index?'/':undefined,disallow:index?'/api/':'/'},...(index?{sitemap:brand.url+'/sitemap.xml'}:{})};}
