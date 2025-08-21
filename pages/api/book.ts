import type { NextApiRequest, NextApiResponse } from 'next'
import { createBooking } from './_store'
export default function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method !== 'POST') return res.status(405).json({ error:'method not allowed' })
  const b = createBooking(req.body || {})
  res.status(200).json({ ok:true, booking: b })
}
