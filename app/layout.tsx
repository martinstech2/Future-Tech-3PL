import type {Metadata} from 'next';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource-variable/ibm-plex-sans';
import './globals.css';
import {brand} from '@/lib/brand';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
export const metadata:Metadata={metadataBase:new URL(brand.url),title:{default:'Future Tech 3PL | North American Logistics & Fulfillment',template:'%s | Future Tech 3PL'},description:'Explore tailored warehousing, e-commerce fulfillment, inventory and North American logistics solutions with Future Tech 3PL.',robots:process.env.SITE_URL && process.env.VERCEL_ENV!=='preview'?{index:true,follow:true}:{index:false,follow:false},openGraph:{type:'website',siteName:brand.name,images:['/images/hero.webp']},icons:{icon:'/icon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en-CA"><body><a className="skip" href="#main">Skip to content</a><Header/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Organization",name:brand.name,...(process.env.SITE_URL?{url:brand.url}:{}),description:"Technology-informed logistics and fulfillment solution planning for North American businesses."}).replace(/</g,"\u003c")}}/><main id="main">{children}</main><Footer/><Reveal/></body></html>}
