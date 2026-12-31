import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AuthSplit from './AuthSplit';

/** La «G» lleva sus cuatro colores porque lo piden las normas de marca de Google. */
const GoogleMark = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className="h-5 w-5 shrink-0">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const { signIn, signUp, resetPassword, signInWithGoogle, signInAnonymously } = useAuth();

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const { error } = await signInWithGoogle();
      if (error) throw error;
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión con Google');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const { error } = await signInAnonymously();
      if (error) throw error;
    } catch (err) {
      setError(err.message || 'Error al entrar como invitado');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResetSent(false);
    setLoading(true);

    try {
      if (isRegistering) {
        const { error } = await signUp({ email, password });
        if (error) throw error;
        setError('¡Registro exitoso! Por favor inicia sesión ahora.');
        setIsRegistering(false);
      } else {
        const { error } = await signIn({ email, password });
        if (error) throw error;
      }
    } catch (err) {
      setError(err.message || 'Error en la autenticación');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!email) {
      setError('Por favor, introduce tu correo electrónico primero.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const { error } = await resetPassword(email);
      if (error) throw error;
      setResetSent(true);
      setError('Se ha enviado un pergamino de recuperación a tu correo.');
    } catch (err) {
      setError(err.message || 'Error al enviar el correo de recuperación');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplit title="DM Center" subtitle="Inicia tu campaña">
        {error && (
          <div className={`border-l-4 p-4 rounded mb-6 text-xs font-bold flex items-center gap-3 animate-shake ${resetSent ? 'bg-green-950/40 border-green-600 text-green-200' : 'bg-red-950/40 border-red-600 text-red-200'}`}>
            <span>{resetSent ? '✉️' : '⚠️'}</span> {error}
          </div>
        )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-gray-600 bg-[#161616] py-3.5 text-sm font-bold text-gray-100 transition-all hover:border-yellow-600/60 hover:bg-[#202020] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <GoogleMark />
              Continuar con Google
            </button>

            <div className="flex items-center text-[11px] font-bold uppercase tracking-widest text-gray-400">
              <span className="h-px flex-1 bg-gray-800" />
              <span className="px-4">o con tu correo</span>
              <span className="h-px flex-1 bg-gray-800" />
            </div>

            <div className="group">
              <label className="mb-2 block text-[11px] font-black uppercase tracking-widest text-gray-400 transition-colors group-focus-within:text-yellow-500" htmlFor="email">
                Pergamino de Identidad (Email)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600">📧</span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/40 border-b-2 border-gray-800 text-white rounded-t-lg pl-12 pr-4 py-3.5 focus:outline-none focus:border-red-700 focus:bg-red-900/5 transition-all text-sm"
                  placeholder="tu@reino.com"
                  required
                />
              </div>
            </div>

            <div className="group">
              <label className="mb-2 block text-[11px] font-black uppercase tracking-widest text-gray-400 transition-colors group-focus-within:text-yellow-500" htmlFor="password">
                Sello Sagrado (Contraseña)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600">🔑</span>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/40 border-b-2 border-gray-800 text-white rounded-t-lg pl-12 pr-4 py-3.5 focus:outline-none focus:border-red-700 focus:bg-red-900/5 transition-all text-sm"
                  placeholder="••••••••"
                  required={!isRegistering}
                />
              </div>
              {!isRegistering && (
                <div className="flex justify-end mt-2">
                  <button
                    type="button"
                    onClick={handleResetPassword}
                    className="text-[11px] text-gray-400 hover:text-red-400 uppercase font-bold tracking-tight transition-colors"
                  >
                    ¿Olvidaste tu sello sagrado?
                  </button>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`relative overflow-hidden group w-full py-4 rounded-lg font-black text-xs uppercase tracking-[0.2em] mt-1 transition-all active:scale-95 ${
                loading 
                  ? 'bg-gray-800 text-gray-600 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-red-900 to-red-700 text-white hover:from-red-800 hover:to-red-600'
              }`}
            >
              <div className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <span className="animate-spin text-lg">⏳</span>
                ) : (
                  <>
                    <span>{isRegistering ? 'Forjar Cuenta' : 'Entrar al Reino'}</span>
                    <span className="group-hover:translate-x-1 transition-transform">➡</span>
                  </>
                )}
              </div>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </form>

          <div className="mt-6 flex flex-col items-center gap-4 text-center">
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
              }}
              className="text-gray-400 hover:text-yellow-500 text-[11px] font-black uppercase tracking-widest transition-all hover:scale-105"
            >
              {isRegistering
                ? '¿Ya posees linaje? Inicia sesión'
                : '¿Eres nuevo en estas tierras? Regístrate'}
            </button>

            <button
              type="button"
              onClick={handleGuestSignIn}
              disabled={loading}
              className="text-gray-400 hover:text-green-400 text-[11px] font-black uppercase tracking-widest transition-all hover:scale-105"
            >
              ⚔️ Entrar como Invitado (sin guardado)
            </button>
          </div>
    </AuthSplit>
  );
};

export default Login;
