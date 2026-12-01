import { createFileRoute } from '@tanstack/react-router';
import { GalleryPage } from '../components/public-pages';
import { SiteHeader, SiteFooter } from '../components/site';
export const Route = createFileRoute('/gallery')({head:()=>({meta:[{title:'Behind The Work Gallery — Adviksham Enterprises'},{name:'description',content:'See materials, print details, worktables and finished packaging pieces.'},{property:'og:title',content:'Behind The Work Gallery — Adviksham Enterprises'},{property:'og:description',content:'See materials, print details, worktables and finished packaging pieces.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:()=> <><SiteHeader/><main><GalleryPage/></main><SiteFooter/></> });
