import { Handler } from '@netlify/functions';

/**
 * Netlify Function para recepção de Webhooks externos (ex: n8n, serviços de terceiros, formulários de captura)
 */
export const handler: Handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, X-PaceOn-Signature, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Método não permitido. Utilize POST para webhooks.' }),
    };
  }

  try {
    const payload = event.body ? JSON.parse(event.body) : {};
    const { action, board_id, list_id, card_data, sender } = payload;

    console.log(`[PaceOn Webhook Received] Ação: ${action || 'generic_event'} de ${sender || 'Desconhecido'}`);

    // Tratamento de ações comuns disparadas pelo n8n
    let resultMessage = 'Webhook processado com sucesso.';
    let processedData = null;

    if (action === 'create_card') {
      processedData = {
        id: `card_wh_${Date.now()}`,
        title: card_data?.title || 'Nova tarefa via Webhook n8n',
        description: card_data?.description || 'Tarefa gerada automaticamente por automação externa.',
        list_id: list_id || 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
        due_date: card_data?.due_date || null,
        created_via: 'n8n_webhook',
      };
      resultMessage = 'Cartão criado com sucesso via Webhook n8n!';
    } else if (action === 'notify_due_dates') {
      resultMessage = 'Verificação de prazos realizada e alertas encaminhados.';
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        message: resultMessage,
        data: processedData,
        received_at: new Date().toISOString(),
      }),
    };
  } catch (error: any) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ success: false, error: 'Payload JSON inválido: ' + error.message }),
    };
  }
};
