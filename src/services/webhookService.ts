import { callNetlifyFunction } from './api';

export async function triggerN8nWebhook(eventType: string, payload: any) {
  return await callNetlifyFunction('webhook', {
    method: 'POST',
    body: JSON.stringify({
      event: eventType,
      timestamp: new Date().toISOString(),
      sender: 'PaceOn Frontend',
      data: payload,
    }),
  });
}
