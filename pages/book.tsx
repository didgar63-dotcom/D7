import { useState } from 'react'
import Layout from '../components/Layout'
import SEO from '../components/SEO'
export default function Book(){
  const [text,setText]=useState('کولر گازی باد خنک نمیدهد')
  const [resp,setResp]=useState<any>(null)
  async function submit(){ const r=await fetch('/api/book',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})}); setResp(await r.json()) }
  return (
    <Layout>
      <SEO title="رزرو خدمت" />
      <div className="card max-w-2xl">
        <h2 className="text-xl font-bold mb-3">رزرو خدمت</h2>
        <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full p-3 rounded mb-3" rows={5} />
        <div className="flex gap-3"><button onClick={submit} className="btn-gold">ثبت</button></div>
        {resp && <pre className="mt-4">{JSON.stringify(resp,null,2)}</pre>}
      </div>
    </Layout>
  )
}
