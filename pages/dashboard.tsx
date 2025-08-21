import useSWR from 'swr'
import Layout from '../components/Layout'
import SEO from '../components/SEO'
const fetcher = (url:string)=>fetch(url).then(r=>r.json())
export default function Dashboard(){
  const { data } = useSWR('/api/list', fetcher, { refreshInterval: 5000 })
  const bookings = data?.bookings || []
  return (
    <Layout>
      <SEO title="داشبورد" />
      <div className="grid gap-3">
        {bookings.length===0 && <div className="text-sm text-gray-500">هنوز سفارشی ثبت نشده.</div>}
        {bookings.map((b:any)=>(
          <div key={b.id} className="card"><div className="flex justify-between"><div><div className="text-sm">#{b.id.slice(0,8)}</div><div className="font-bold">{b.intent}</div></div><div className="text-right"><div className="text-sm">وضعیت</div><div>{b.status}</div></div></div></div>
        ))}
      </div>
    </Layout>
  )
}
