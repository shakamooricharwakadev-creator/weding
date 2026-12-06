import { handleUpload } from '@vercel/blob/client';
export default async function handler(req, res) {
  try {
    const json = await handleUpload({
      body: req.body, request: req,
      onBeforeGenerateToken: async (path, payload) => {
        if (payload !== process.env.ADMIN_PASSWORD) throw new Error('Wrong password');
        return { allowedContentTypes: ['image/*', 'video/*', 'audio/*'], addRandomSuffix: true, maximumSizeInBytes: 200 * 1024 * 1024 };
      },
      onUploadCompleted: async () => {}
    });
    res.status(200).json(json);
  } catch (e) { res.status(400).json({ error: e.message }); }
}
