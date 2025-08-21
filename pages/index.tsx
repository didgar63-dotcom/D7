import Layout from '../components/Layout'
import SEO from '../components/SEO'
export default function Home(){ return (
  <Layout>
    <SEO title="دیدگر — پلتفرم خدمات لوکس" />
    <section className="grid md:grid-cols-2 gap-6 items-center">
      <div>
        <h1 className="text-4xl font-extrabold">پلتفرم خدماتی لوکس</h1>
        <p className="mt-4">AI تریاژ، پرداخت امانی، گارانتی کیفیت — همه با تجربهٔ لوکس.</p>
        <div className="mt-6"><a href="/book" className="btn-gold">رزرو فوری</a></div>
      </div>
      <div className="card">تصویر یا ویدئو هِرو اینجا قرار می‌گیرد.</div>
    </section>
  </Layout>
) }
