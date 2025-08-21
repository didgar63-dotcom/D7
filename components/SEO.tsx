import Head from 'next/head'
export default function SEO({title,description}:{title?:string,description?:string}){
  const site='دیدگر خدمت‌رسان برتر'
  const t = title ? `${title} | ${site}` : site
  const d = description || 'سوپرپلتفرم خدمات + آکادمی — AI تریاژ، Escrow، گارانتی کیفیت.'
  return (
    <Head>
      <title>{t}</title>
      <meta name="description" content={d} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:title" content={t} />
      <meta property="og:description" content={d} />
    </Head>
  )
}
