import { getStore } from '@netlify/blobs';

export default async (req, context) => {
  const { method } = req;
  const url = new URL(req.url);
  const key = url.searchParams.get('key');

  if (!key) {
    return new Response(JSON.stringify({ error: 'key required' }), { status: 400 });
  }

  try {
    const store = getStore('cmic-data');

    if (method === 'GET') {
      const data = await store.get(key);
      return new Response(JSON.stringify({ success: true, data }));
    }

    if (method === 'POST') {
      const body = await req.text();
      await store.set(key, body);
      return new Response(JSON.stringify({ success: true }));
    }

    if (method === 'DELETE') {
      await store.delete(key);
      return new Response(JSON.stringify({ success: true }));
    }

    return new Response(JSON.stringify({ error: 'method not allowed' }), { status: 405 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};
