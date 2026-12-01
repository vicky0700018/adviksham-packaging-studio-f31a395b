import { createFileRoute } from '@tanstack/react-router';
import { AdminLogin } from '../../components/admin';
export const Route = createFileRoute('/admin/login')({head:()=>({meta:[{title:'Admin Login — Adviksham Enterprises'},{name:'description',content:'Demo admin sign-in for Adviksham Enterprises website content.'},{property:'og:title',content:'Admin Login — Adviksham Enterprises'},{property:'og:description',content:'Demo admin sign-in for Adviksham Enterprises.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:AdminLogin});
