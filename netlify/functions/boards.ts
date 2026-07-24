import { Handler } from '@netlify/functions';

// Interface simples para simulação ou conexão Supabase/Postgres
interface Board {
  id: string;
  title: string;
  description?: string;
  color_theme?: string;
  is_favorite?: boolean;
}

export const handler: Handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  try {
    const { httpMethod, body } = event;

    switch (httpMethod) {
      case 'GET': {
        // Retorna boards cadastrados
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            success: true,
            message: 'Quadros obtidos com sucesso',
            data: [
              {
                id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
                title: '🚀 Lançamento PaceOn MVP',
                description: 'Quadro principal para acompanhar as tarefas de desenvolvimento e automação.',
                color_theme: 'indigo',
                is_favorite: true,
                created_at: new Date().toISOString()
              }
            ]
          }),
        };
      }

      case 'POST': {
        const payload = body ? JSON.parse(body) : {};
        if (!payload.title) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ success: false, error: 'O título do quadro é obrigatório.' }),
          };
        }

        const newBoard: Board = {
          id: `board_${Date.now()}`,
          title: payload.title,
          description: payload.description || '',
          color_theme: payload.color_theme || 'indigo',
          is_favorite: !!payload.is_favorite,
        };

        return {
          statusCode: 201,
          headers,
          body: JSON.stringify({
            success: true,
            message: 'Quadro criado com sucesso via Netlify Function',
            data: newBoard,
          }),
        };
      }

      default:
        return {
          statusCode: 450,
          headers,
          body: JSON.stringify({ error: `Método ${httpMethod} não suportado.` }),
        };
    }
  } catch (error: any) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ success: false, error: error.message || 'Erro interno no servidor' }),
    };
  }
};
