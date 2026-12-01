import { createFileRoute } from '@tanstack/react-router';
import { PortfolioPage } from '../components/public-pages';
import { SiteHeader, SiteFooter } from '../components/site';
export const Route = createFileRoute('/portfolio')({head:()=>({meta:[{title:'Selected Work & Portfolio — Adviksham Enterprises'},{name:'description',content:'Browse packaging and printing work across bags, boxes, labels and branding.'},{property:'og:title',content:'Selected Work & Portfolio — Adviksham Enterprises'},{property:'og:description',content:'Browse packaging and printing work across bags, boxes, labels and branding.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:()=> <><SiteHeader/><main><PortfolioPage/></main><SiteFooter/></> });
