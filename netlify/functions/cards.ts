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
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;

    switch (httpMethod) {
      case 'POST': {
        const payload = body ? JSON.parse(body) : {};
        const { title, list_id, description, due_date, labels, checklist } = payload;

        if (!title || !list_id) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ success: false, error: 'Título e ID da lista são obrigatórios.' }),
          };
        }

        const newCard = {
          id: `card_${Date.now()}`,
          list_id,
          title,
          description: description || '',
          due_date: due_date || null,
          is_completed: false,
          position: 0,
          labels: labels || [],
          checklist: checklist || [],
          created_at: new Date().toISOString(),
        };

        // Salvar no Supabase se tabela existir
        await supabase.from('cards').insert({
          list_id,
          title,
          description: description || '',
          due_date: due_date || null,
          is_completed: false,
        });

        // Envio para n8n se configurado
        if (n8nWebhookUrl) {
          try {
            await fetch(n8nWebhookUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                event: 'card.created',
                timestamp: new Date().toISOString(),
                card: newCard,
              }),
            });
          } catch (err) {
            console.error('Falha ao enviar evento n8n:', err);
          }
        }

        return {
          statusCode: 201,
          headers,
          body: JSON.stringify({
            success: true,
            message: 'Cartão criado com sucesso no Supabase e Serverless',
            data: newCard,
          }),
        };
      }

      case 'PUT': {
        const payload = body ? JSON.parse(body) : {};
        const { id, list_id, position, action_type } = payload;

        if (id) {
          await supabase
            .from('cards')
            .update({ list_id, position })
            .eq('id', id);
        }

        if (action_type === 'move' && n8nWebhookUrl) {
          try {
            await fetch(n8nWebhookUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                event: 'card.moved',
                timestamp: new Date().toISOString(),
                card_id: id,
                target_list_id: list_id,
                new_position: position,
              }),
            });
          } catch (err) {
            console.error('Erro ao notificar webhook de movimentação:', err);
          }
        }

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            success: true,
            message: 'Cartão atualizado com sucesso',
            data: payload,
          }),
        };
      }

      default:
        return {
          statusCode: 450,
          headers,
          body: JSON.stringify({ error: `Método ${httpMethod} não suportado` }),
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
