'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
export default function Reveal(){const pathname=usePathname();useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const elements=document.querySelectorAll<HTMLElement>('[data-reveal]');const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}})},{threshold:.08});elements.forEach(el=>{el.classList.add('can-reveal');observer.observe(el)});return()=>observer.disconnect()},[pathname]);return null}
