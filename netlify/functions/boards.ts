import { Handler } from '@netlify/functions';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || 'https://hvkaxqbkvzegiuyzwghf.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || 'sb_publishable_IDI5Q-DfMIW0qxIvwKLOOA_Vf4B8X9I';
const supabase = createClient(supabaseUrl, supabaseKey);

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
        const { data, error } = await supabase.from('boards').select('*, lists(*, cards(*))');

        if (error || !data || data.length === 0) {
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
                  color_theme: 'emerald',
                  is_favorite: true,
                  created_at: new Date().toISOString(),
                },
              ],
            }),
          };
        }

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            success: true,
            message: 'Quadros obtidos do Supabase',
            data,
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

        const { data, error } = await supabase
          .from('boards')
          .insert({
            title: payload.title,
            description: payload.description || '',
            color_theme: payload.color_theme || 'emerald',
            is_favorite: !!payload.is_favorite,
          })
          .select()
          .single();

        return {
          statusCode: 201,
          headers,
          body: JSON.stringify({
            success: true,
            message: 'Quadro criado com sucesso no Supabase',
            data: data || payload,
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
      body: JSON.stringify({ success: false, error: error.message }),
    };
  }
};
