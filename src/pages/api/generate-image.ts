import type { APIRoute } from 'astro';

const STABILITY_API_KEY = import.meta.env.STABILITY_API_KEY;
const STABILITY_API_URL = 'https://api.stability.ai/v1/generate';

interface ImageRequest {
  prompt: string;
}

export const POST: APIRoute = async ({ request }) => {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  try {
    const body = (await request.json()) as ImageRequest;
    const { prompt } = body;

    if (!prompt || prompt.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Debes proporcionar una descripción para generar una imagen' }),
        { status: 400 }
      );
    }

    // If no API key, return a mock response for development
    if (!STABILITY_API_KEY) {
      // Return a placeholder image from a public source for development
      const placeholderUrl = 'https://via.placeholder.com/512x512?text=Imagen+Generada+con+IA';
      return new Response(
        JSON.stringify({
          imageUrl: placeholderUrl,
          message: 'Imagen de prueba (sin API key configurada)',
        }),
        { status: 200 }
      );
    }

    // Call Stability AI API
    const response = await fetch(`${STABILITY_API_URL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${STABILITY_API_KEY}`,
      },
      body: JSON.stringify({
        prompt: prompt,
        negative_prompt:
          'blurry, low quality, distorted, watermark, text, signature',
        width: 512,
        height: 512,
        steps: 25,
        cfg_scale: 7,
        samples: 1,
        sampler: 'k_euler',
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Stability AI error:', response.status, errorData);

      return new Response(
        JSON.stringify({
          error: 'Error generando la imagen. Por favor intenta de nuevo.',
        }),
        { status: 200 }
      );
    }

    const data = (await response.json()) as {
      artifacts?: Array<{ base64: string; type: string }>;
    };

    if (data.artifacts && data.artifacts.length > 0) {
      const base64Image = data.artifacts[0].base64;
      const imageUrl = `data:image/png;base64,${base64Image}`;

      return new Response(JSON.stringify({ imageUrl }), { status: 200 });
    } else {
      return new Response(
        JSON.stringify({
          error: 'No se pudo generar la imagen. Por favor intenta con otra descripción.',
        }),
        { status: 200 }
      );
    }
  } catch (error) {
    console.error('Image generation error:', error);
    return new Response(
      JSON.stringify({
        error: 'Error procesando tu solicitud. Por favor intenta de nuevo.',
      }),
      { status: 200 }
    );
  }
};
