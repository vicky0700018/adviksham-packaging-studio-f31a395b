import { createFileRoute } from '@tanstack/react-router';
import { AboutPage } from '../components/public-pages';
import { SiteHeader, SiteFooter } from '../components/site';
export const Route = createFileRoute('/about')({head:()=>({meta:[{title:'About Adviksham Enterprises — Adviksham Enterprises'},{name:'description',content:'Discover our considered approach to packaging, print, materials and finishing.'},{property:'og:title',content:'About Adviksham Enterprises — Adviksham Enterprises'},{property:'og:description',content:'Discover our considered approach to packaging, print, materials and finishing.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:()=> <><SiteHeader/><main><AboutPage/></main><SiteFooter/></> });
