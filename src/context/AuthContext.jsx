import React, { createContext, useContext, useEffect, useState } from 'react';
import pb from '../lib/pocketbase';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recoveryMode, setRecoveryMode] = useState(false);

  useEffect(() => {
    // Check if user is already logged in from a previous session
    if (pb.authStore.isValid && pb.authStore.record) {
      const record = pb.authStore.record;
      setUser({
        uid: record.id,
        id: record.id,
        email: record.email,
        isAnonymous: false
      });
    }
    setLoading(false);

    // Listen for auth state changes
    const unsubscribe = pb.authStore.onChange((token, record) => {
      if (record) {
        setUser({
          uid: record.id,
          id: record.id,
          email: record.email,
          isAnonymous: false
        });
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const value = {
    signUp: async ({ email, password }) => {
      try {
        const record = await pb.collection('users').create({
          email,
          password,
          passwordConfirm: password,
        });
        // Auto-login after signup
        await pb.collection('users').authWithPassword(email, password);
        return { data: record, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },
    signIn: async ({ email, password }) => {
      try {
        const authData = await pb.collection('users').authWithPassword(email, password);
        return { data: authData, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },
    resetPassword: async (email) => {
      try {
        await pb.collection('users').requestPasswordReset(email);
        return { error: null };
      } catch (error) {
        return { error };
      }
    },
    updatePassword: async (newPassword) => {
      try {
        if (!pb.authStore.record) throw new Error("No hay ningún usuario autenticado.");
        // PocketBase requires the old password for security; skip for now
        // Users can use the reset password flow instead
        throw new Error("Usa la opción de 'Olvidé mi contraseña' para cambiarla.");
      } catch (error) {
        return { error };
      }
    },
    signOut: async () => {
      setRecoveryMode(false);
      try {
        pb.authStore.clear();
        setUser(null);
        return { error: null };
      } catch (error) {
        return { error };
      }
    },
    signInWithGoogle: async () => {
      try {
        const authData = await pb.collection('users').authWithOAuth2({ provider: 'google' });
        return { data: authData, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },
    signInAnonymously: async () => {
      try {
        // Simulate anonymous user with localStorage-only mode
        const anonUser = {
          uid: 'anon_' + Date.now(),
          id: 'anon_' + Date.now(),
          email: null,
          isAnonymous: true
        };
        setUser(anonUser);
        return { data: anonUser, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },
    user: user,
    loading,
    recoveryMode,
    setRecoveryMode
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
