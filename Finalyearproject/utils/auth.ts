// utils/auth.ts
export interface User {
  id: string;
  email: string;
  fullName: string;
  userType: 'buyer' | 'seller';
  college?: string;
  course?: string;
  semester?: string;
  isLoggedIn: boolean;
}

export const authUtils = {
  // Get current user
  getUser: (): User | null => {
    if(typeof window === 'undefined') return null;
    
    try {
      const userData = localStorage.getItem('user');
      console.log('🔍 authUtils.getUser - localStorage data:', userData ? 'FOUND' : 'NULL');
      
      if (userData) {
        const user = JSON.parse(userData);
        console.log('✅ authUtils.getUser - Parsed user:', user);
        return user;
      }
    } catch (error) {
      console.error('❌ authUtils.getUser - Parse error:', error);
      localStorage.removeItem('user');
    }
    
    return null;
  },

  // Get token
  getToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
  },

  // Set user and token
  setAuth: (user: User, token: string): void => {
    console.log('💾 authUtils.setAuth - Storing:', { user, token: token.slice(0, 20) + '...' });
    
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    
    // Set cookies
    document.cookie = `token=${token}; path=/; max-age=${60 * 60 * 24 * 7}`;
    document.cookie = `user=${encodeURIComponent(JSON.stringify(user))}; path=/; max-age=${60 * 60 * 24 * 7}`;
    
    // Dispatch event
    window.dispatchEvent(new Event('userLogin'));
    
    console.log('✅ authUtils.setAuth - Complete');
  },

  // Clear auth
  clearAuth: (): void => {
    console.log('🧹 authUtils.clearAuth - Clearing all auth data');
    
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
    document.cookie = 'user=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
    
    window.dispatchEvent(new Event('userLogout'));
    
    console.log('✅ authUtils.clearAuth - Complete');
  },

  // Check if authenticated
  isAuthenticated: (): boolean => {
    return authUtils.getUser() !== null && authUtils.getToken() !== null;
  },

  // Get user initials
  getInitials: (fullName: string): string => {
    if (!fullName) return '?';
    
    const names = fullName.trim().split(' ');
    
    if (names.length === 1) {
      return names[0][0].toUpperCase();
    } else {
      const firstInitial = names[0][0].toUpperCase();
      const lastInitial = names[names.length - 1][0].toUpperCase();
      return firstInitial + lastInitial;
    }
  },

  // Get avatar color
  getAvatarColor: (name: string): string => {
    const colors = [
      'bg-blue-500',
      'bg-green-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-red-500',
      'bg-yellow-500',
      'bg-teal-500'
    ];
    
    const charCode = name?.charCodeAt(0) || 0;
    return colors[charCode % colors.length];
  }
};
