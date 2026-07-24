import { Handler } from '@netlify/functions';

export const handler: Handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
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
      body: JSON.stringify({ error: 'Método não permitido.' }),
    };
  }

  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const { action, email, password, name } = body;

    switch (action) {
      case 'login': {
        if (!email || !password) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ success: false, error: 'E-mail e senha são obrigatórios.' }),
          };
        }

        // Simulação / Integração Supabase Auth
        const mockUser = {
          id: `user_${Date.now()}`,
          name: email.split('@')[0] || 'Usuário PaceOn',
          email,
          avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${email}`,
          token: `jwt_token_paceon_${Date.now()}`,
        };

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            success: true,
            message: 'Login realizado com sucesso!',
            user: mockUser,
          }),
        };
      }

      case 'register': {
        if (!name || !email || !password) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ success: false, error: 'Nome, e-mail e senha são obrigatórios.' }),
          };
        }

        const newUser = {
          id: `user_${Date.now()}`,
          name,
          email,
          avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${email}`,
          token: `jwt_token_paceon_${Date.now()}`,
        };

        return {
          statusCode: 201,
          headers,
          body: JSON.stringify({
            success: true,
            message: 'Conta criada com sucesso! Seja bem-vindo ao PaceOn.',
            user: newUser,
          }),
        };
      }

      case 'forgot_password': {
        if (!email) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ success: false, error: 'Informe seu e-mail cadastrado.' }),
          };
        }

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            success: true,
            message: `Instruções de redefinição de senha enviadas para ${email}.`,
          }),
        };
      }

      default:
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ success: false, error: 'Ação de autenticação inválida.' }),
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
