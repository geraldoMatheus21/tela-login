import { useForm } from 'react-hook-form';
import { useState } from 'react';
import type { LoginFormData } from '../types/login.types';
import api from '../services/api';

export function LoginForm() {
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    try {
      setApiError(null);
      const response = await api.post('/auth/login', data);
      localStorage.setItem('token', response.data.token);
      alert('Login realizado com sucesso!');
      // window.location.href = '/dashboard'; // Descomente se tiver rota
    } catch (error: unknown) {
        const message =
        error && typeof error === 'object' && 'response' in error
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
        : undefined;

  setApiError(message || 'Erro ao fazer login. Tente novamente.');
}
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>Login</h2>

      {apiError && (
        <div style={{ color: 'red', marginBottom: '1rem' }} role="alert">
          {apiError}
        </div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          {...register('email', {
            required: 'E-mail é obrigatório',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'E-mail inválido',
            },
          })}
          style={{ display: 'block', width: '100%', padding: '8px' }}
        />
        {errors.email && (
          <span style={{ color: 'red', fontSize: '0.875rem' }}>
            {errors.email.message}
          </span>
        )}
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="password">Senha</label>
        <input
          id="password"
          type="password"
          {...register('password', {
            required: 'Senha é obrigatória',
            minLength: {
              value: 6,
              message: 'A senha deve ter no mínimo 6 caracteres',
            },
          })}
          style={{ display: 'block', width: '100%', padding: '8px' }}
        />
        {errors.password && (
          <span style={{ color: 'red', fontSize: '0.875rem' }}>
            {errors.password.message}
          </span>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} style={{ padding: '10px 20px' }}>
        {isSubmitting ? 'Entrando...' : 'Entrar'}
      </button>
    </form>
  );
}