import { put, list } from '@vercel/blob';
export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      res.setHeader('Cache-Control', 'no-store');
      const { blobs } = await list({ prefix: 'content.json' });
      if (!blobs.length) return res.status(200).json({});
      const r = await fetch(blobs[0].url + '?t=' + Date.now());
      return res.status(200).json(await r.json());
    }
    if (req.method === 'PUT') {
      if (req.headers['x-admin'] !== process.env.ADMIN_PASSWORD) return res.status(401).json({ error: 'Wrong password' });
      await put('content.json', JSON.stringify(req.body), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
      return res.status(200).json({ ok: true });
    }
    res.status(405).end();
  } catch (e) { res.status(500).json({ error: e.message }); }
}
