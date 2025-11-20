// hooks/useAuth.ts
import { authUtils } from '@/utils/auth';
import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log('🪝 useAuth - Initializing');
    
    const loadUser = () => {
      const currentUser = authUtils.getUser();
      console.log('🪝 useAuth - Loaded user:', currentUser);
      setUser(currentUser);
      setIsLoading(false);
    };

    loadUser();

    // Listen for auth changes
    const handleLogin = () => {
      console.log('🪝 useAuth - Login event received');
      loadUser();
    };

    const handleLogout = () => {
      console.log('🪝 useAuth - Logout event received');
      setUser(null);
    };

    window.addEventListener('userLogin', handleLogin);
    window.addEventListener('userLogout', handleLogout);
    window.addEventListener('storage', loadUser);

    return () => {
      window.removeEventListener('userLogin', handleLogin);
      window.removeEventListener('userLogout', handleLogout);
      window.removeEventListener('storage', loadUser);
    };
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: user !== null,
    logout: () => {
      authUtils.clearAuth();
      setUser(null);
    }
  };
};