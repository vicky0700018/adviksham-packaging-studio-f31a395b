import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { initialData, type SiteData, type Enquiry } from './site-data';

type Store = { data: SiteData; setData: React.Dispatch<React.SetStateAction<SiteData>>; addEnquiry: (entry: Omit<Enquiry,'id'|'status'|'date'>) => void };
const SiteContext = createContext<Store | null>(null);
export function SiteProvider({children}: {children: ReactNode}) {
  const [data,setData] = useState<SiteData>(initialData);
  useEffect(() => { try { const saved = localStorage.getItem('adviksham-site-v1'); if(saved) setData({...initialData,...JSON.parse(saved)}); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem('adviksham-site-v1',JSON.stringify(data)); } catch {} }, [data]);
  const addEnquiry = (entry: Omit<Enquiry,'id'|'status'|'date'>) => setData(d => ({...d,enquiries:[{...entry,id:crypto.randomUUID(),status:'New',date:new Date().toISOString().slice(0,10)},...d.enquiries]}));
  return <SiteContext.Provider value={{data,setData,addEnquiry}}>{children}</SiteContext.Provider>;
}
export function useSite() { const store = useContext(SiteContext); if(!store) throw new Error('SiteProvider missing'); return store; }
