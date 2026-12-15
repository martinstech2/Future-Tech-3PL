import type { MetadataRoute } from 'next';
import {brand} from '@/lib/brand';
import {services} from '@/lib/content';
export default function sitemap():MetadataRoute.Sitemap {return ['','/services','/industries','/warehousing','/technology','/about','/contact','/quote','/privacy',...services.map(s=>'/services/'+s.slug)].map(path=>({url:brand.url+path}));}
