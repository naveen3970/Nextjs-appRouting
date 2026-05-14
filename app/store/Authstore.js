import { create } from 'zustand';
const savedAuth = JSON.parse(localStorage.getItem('auth'));
const useAuthStore = create((set) => ({
  isAuthenticated: savedAuth?.isAuthenticated || false,
  user: savedAuth?.user || null,
  loginSuccess: (userData) => {
    const newState = { isAuthenticated: true, user: userData };
    localStorage.setItem('currentUser', JSON.stringify(userData));
    localStorage.setItem('auth', JSON.stringify(newState));
    set(newState);
  },

  logout: () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('auth');
    set({ isAuthenticated: false, user: null });
  },
}));

export default useAuthStore;
