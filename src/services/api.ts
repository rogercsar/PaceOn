/**
 * Cliente HTTP responsável pela ponte de comunicação com as Netlify Functions
 */
export async function callNetlifyFunction(endpoint: string, options: RequestInit = {}) {
  const url = `/.netlify/functions/${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      console.warn(`Netlify Function ${endpoint} retornou status ${response.status}. Utilizando fallback local.`);
    }

    return await response.json();
  } catch (error) {
    console.warn(`[PaceOn API] Não foi possível conectar a /.netlify/functions/${endpoint}.`, error);
    return null;
  }
}
