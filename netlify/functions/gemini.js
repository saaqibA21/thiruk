export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: ''
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  const envSource = process.env.GEMINI_API_KEY
    ? 'GEMINI_API_KEY'
    : (process.env.VITE_GEMINI_API_KEY ? 'VITE_GEMINI_API_KEY' : 'NONE');
  const rawKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '';
  const apiKey = rawKey.trim().replace(/^['"]|['"]$/g, '').trim();
  if (!apiKey) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Server Gemini API key is not configured' })
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { prompt, systemInstruction, imageBase64, temperature = 0.1, maxOutputTokens } = body;

    const parts = [];
    if (prompt) {
      parts.push({ text: String(prompt) });
    }
    if (imageBase64 && typeof imageBase64 === 'string') {
      const match = imageBase64.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
      } else {
        parts.push({ inlineData: { mimeType: 'image/jpeg', data: imageBase64 } });
      }
    }

    if (parts.length === 0) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Prompt or image is required' })
      };
    }

    const payload = {
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: typeof temperature === 'number' ? temperature : 0.1,
        ...(typeof maxOutputTokens === 'number' ? { maxOutputTokens } : {})
      }
    };

    if (systemInstruction) {
      payload.systemInstruction = { parts: [{ text: String(systemInstruction) }] };
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!upstream.ok) {
      let detail = `Gemini upstream returned status ${upstream.status}`;
      let googleReason = '';
      try {
        const errJson = await upstream.json();
        if (errJson?.error?.message) {
          detail = errJson.error.message;
        }
        googleReason = errJson?.error?.details?.[0]?.reason || errJson?.error?.status || '';
      } catch {
        // ignore JSON parse errors
      }
      return {
        statusCode: upstream.status,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: detail,
          envSource,
          keyLength: apiKey.length,
          googleReason
        })
      };
    }

    const data = await upstream.json();
    const text = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || '')
      .join('')
      .trim() || '';

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Failed to process Gemini request' })
    };
  }
}
