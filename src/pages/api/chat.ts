import type { APIRoute } from 'astro';

const DEEPSEEK_API_KEY = import.meta.env.DEEPSEEK_API_KEY;
const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

interface MessageRequest {
  message: string;
  context?: string;
}

export const POST: APIRoute = async ({ request }) => {
  // Check if this is the right request type
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  try {
    const body = (await request.json()) as MessageRequest;
    const { message, context } = body;

    if (!message) {
      return new Response(JSON.stringify({ error: 'No message provided' }), { status: 400 });
    }

    // If no API key, return mock response for development
    if (!DEEPSEEK_API_KEY) {
      const mockResponses = [
        'Carlo es un desarrollador muy talentoso. ¿Qué te gustaría saber sobre sus proyectos o habilidades?',
        'Sus proyectos están construidos con tecnologías modernas como Vue 3, Laravel, Astro y Flutter. ¿Alguno en particular te interesa?',
        'Carlos tiene experiencia tanto en frontend como en backend. Puede ayudarte con soluciones fullstack completas.',
        'Algunos de sus proyectos notables incluyen sistemas POS para negocios y plataformas web responsivas.',
      ];
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      return new Response(JSON.stringify({ reply: randomResponse }), { status: 200 });
    }

    // Call Deepseek API
    const systemPrompt = `Eres un asistente amable que representa a Carlo, un desarrollador fullstack especializado en JavaScript, Vue, Laravel, PHP, Astro y Flutter. Tienes 3+ años de experiencia creando soluciones web y móviles.
${context ? `Contexto: ${context}` : ''}

Responde de manera profesional pero amigable. Si el usuario pregunta sobre servicios, menciona que Carlo está disponible para nuevos proyectos. Si preguntan por contacto, sugiere que se comuniquen a través de los links en el sitio.

Limita tus respuestas a 1-2 párrafos máximo para mantener una conversación fluida.`;

    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: message,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      console.error('Deepseek API error:', response.status, await response.text());
      return new Response(
        JSON.stringify({
          reply: 'Disculpa, hubo un problema con la API. Por favor intenta más tarde.',
        }),
        { status: 200 }
      );
    }

    const data = (await response.json()) as {
      choices: Array<{ message: { content: string } }>;
    };
    const reply = data.choices?.[0]?.message?.content || 'No se pudo procesar tu pregunta.';

    return new Response(JSON.stringify({ reply }), { status: 200 });
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(
      JSON.stringify({
        reply: 'Error procesando tu mensaje. Por favor intenta de nuevo.',
      }),
      { status: 200 }
    );
  }
};
