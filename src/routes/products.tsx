import { createFileRoute } from '@tanstack/react-router';
import { ProductsPage } from '../components/public-pages';
import { SiteHeader, SiteFooter } from '../components/site';
export const Route = createFileRoute('/products')({head:()=>({meta:[{title:'Packaging & Print Solutions — Adviksham Enterprises'},{name:'description',content:'Explore practical packaging formats and printed products for your business.'},{property:'og:title',content:'Packaging & Print Solutions — Adviksham Enterprises'},{property:'og:description',content:'Explore practical packaging formats and printed products for your business.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:()=> <><SiteHeader/><main><ProductsPage/></main><SiteFooter/></> });
