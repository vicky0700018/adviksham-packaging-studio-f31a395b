import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '../components/public-pages';
import { SiteHeader, SiteFooter } from '../components/site';
export const Route = createFileRoute('/contact')({head:()=>({meta:[{title:'Contact & Enquiries — Adviksham Enterprises'},{name:'description',content:'Get in touch with Adviksham Enterprises in Pune for packaging and printing requirements.'},{property:'og:title',content:'Contact & Enquiries — Adviksham Enterprises'},{property:'og:description',content:'Get in touch with Adviksham Enterprises in Pune for packaging and printing requirements.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:()=> <><SiteHeader/><main><ContactPage/></main><SiteFooter/></> });
