import { createFileRoute } from '@tanstack/react-router';
import { ProcessPage } from '../components/public-pages';
import { SiteHeader, SiteFooter } from '../components/site';
export const Route = createFileRoute('/process')({head:()=>({meta:[{title:'Our Packaging Process — Adviksham Enterprises'},{name:'description',content:'Follow the journey from requirements and material choices to finishing and delivery.'},{property:'og:title',content:'Our Packaging Process — Adviksham Enterprises'},{property:'og:description',content:'Follow the journey from requirements and material choices to finishing and delivery.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:()=> <><SiteHeader/><main><ProcessPage/></main><SiteFooter/></> });
