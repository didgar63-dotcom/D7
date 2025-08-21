import type { NextApiRequest, NextApiResponse } from 'next'
import { bookings } from './_store'
export default function handler(req: NextApiRequest, res: NextApiResponse){
  res.status(200).json({ bookings })
}
