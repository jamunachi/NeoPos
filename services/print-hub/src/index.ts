import express from 'express'
import { z } from 'zod'
import amqplib from 'amqplib'

const app = express()
app.use(express.json())

const PrintJob = z.object({
  doc: z.enum(['receipt','kitchen','z-report','sticker']).default('receipt'),
  orderId: z.string().optional(),
  lines: z.array(z.string()).optional(),
  html: z.string().optional(),
  printers: z.array(z.object({ name: z.string().optional(), host: z.string().optional(), usb: z.string().optional(), port: z.number().optional() })).min(1),
  options: z.object({ cut: z.boolean().optional(), drawer: z.boolean().optional() }).optional()
})

let channel
const QUEUE = 'print.jobs'

async function init(){
  const conn = await amqplib.connect(process.env.RABBIT_URL || 'amqp://localhost')
  channel = await conn.createChannel()
  await channel.assertQueue(QUEUE, { durable: true })
  console.log('Print Hub ready.')
}
init().catch(err => { console.error(err); process.exit(1) })

app.post('/print', async (req, res) => {
  try {
    const job = PrintJob.parse(req.body)
    channel.sendToQueue(QUEUE, Buffer.from(JSON.stringify(job)), { persistent: true })
    res.json({ ok: true, queued: true })
  } catch (e:any) {
    res.status(400).json({ ok: false, error: e.message })
  }
})

app.listen(8090, () => console.log('Print Hub API on :8090'))
