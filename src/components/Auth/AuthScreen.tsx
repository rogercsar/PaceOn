import React, { useState } from 'react';
import { PaceOnLogo } from '../UI/PaceOnLogo';
import { Mail, Lock, User as UserIcon, ArrowRight, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';

interface AuthScreenProps {
  onLogin: (email: string, pass: string) => Promise<{ success: boolean; message: string }>;
  onRegister: (name: string, email: string, pass: string) => Promise<{ success: boolean; message: string }>;
  onForgotPassword: (email: string) => Promise<{ success: boolean; message: string }>;
}

type AuthMode = 'login' | 'register' | 'forgot_password';

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin, onRegister, onForgotPassword }) => {
  const [mode, setMode] = useState<AuthMode>('login');

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Status feedback
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setStatusMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        const res = await onLogin(email, password);
        if (!res.success) setStatusMsg({ type: 'error', text: res.message });
      } else if (mode === 'register') {
        if (password !== confirmPassword) {
          setStatusMsg({ type: 'error', text: 'As senhas informadas não coincidem.' });
          setLoading(false);
          return;
        }
        const res = await onRegister(name, email, password);
        if (!res.success) setStatusMsg({ type: 'error', text: res.message });
      } else if (mode === 'forgot_password') {
        const res = await onForgotPassword(email);
        setStatusMsg({ type: 'success', text: res.message });
      }
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err.message || 'Ocorreu um erro no processamento.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Brand Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', textAlign: 'center' }}>
          <PaceOnLogo size="lg" showText={true} />
          
          {mode === 'login' && (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Entre com suas credenciais para acessar seus quadros.
            </p>
          )}

          {mode === 'register' && (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Crie sua conta para começar a gerenciar seus projetos.
            </p>
          )}

          {mode === 'forgot_password' && (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Informe seu e-mail para receber as instruções de redefinição.
            </p>
          )}
        </div>

        {/* Status Feedback Banner */}
        {statusMsg && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: statusMsg.type === 'success' ? 'rgba(24, 194, 140, 0.15)' : 'rgba(244, 63, 94, 0.15)',
              border: `1px solid ${statusMsg.type === 'success' ? 'var(--primary)' : 'var(--accent-rose)'}`,
              color: statusMsg.type === 'success' ? '#2dd4bf' : '#fda4af',
            }}
          >
            {statusMsg.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        {/* Dynamic Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Name field (Register only) */}
          {mode === 'register' && (
            <div>
              <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <UserIcon size={14} /> Nome Completo
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Ex: Carlos Silva..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          {/* Email field (All modes) */}
          <div>
            <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={14} /> Endereço de E-mail
            </label>
            <input
              type="email"
              className="input-field"
              placeholder="seu.email@empresa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password field (Login & Register) */}
          {mode !== 'forgot_password' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Lock size={14} /> Senha de Acesso
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 500 }}
                    onClick={() => switchMode('forgot_password')}
                  >
                    Esqueci minha senha
                  </button>
                )}
              </div>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          )}

          {/* Confirm Password field (Register only) */}
          {mode === 'register' && (
            <div>
              <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Lock size={14} /> Confirmar Senha
              </label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          )}

          {/* Main Action Button */}
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px', padding: '12px' }} disabled={loading}>
            <span>
              {loading
                ? 'Processando...'
                : mode === 'login'
                ? 'Acessar Plataforma'
                : mode === 'register'
                ? 'Criar Conta Gratuita'
                : 'Enviar Link de Recuperação'}
            </span>
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Footer Navigation Switcher */}
        <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
          {mode === 'login' && (
            <span>
              Ainda não possui uma conta?{' '}
              <button
                type="button"
                style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}
                onClick={() => switchMode('register')}
              >
                Cadastre-se grátis
              </button>
            </span>
          )}

          {mode === 'register' && (
            <span>
              Já possui uma conta?{' '}
              <button
                type="button"
                style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}
                onClick={() => switchMode('login')}
              >
                Fazer login
              </button>
            </span>
          )}

          {mode === 'forgot_password' && (
            <button
              type="button"
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              onClick={() => switchMode('login')}
            >
              <ArrowLeft size={14} />
              <span>Voltar para a tela de Login</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
