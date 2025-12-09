import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User } from '../types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: Omit<User, 'id'> & { password: string }) => Promise<boolean>;
  updateUser: (userData: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email, password) => {
        // Mock login - in real app, this would call an API
        const mockUsers = JSON.parse(localStorage.getItem('mock-users') || '[]');
        const user = mockUsers.find((u: any) => u.email === email && u.password === password);
        
        if (user) {
          const { password: _, ...userWithoutPassword } = user;
          set({ user: userWithoutPassword, isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      register: async (userData) => {
        // Mock registration - in real app, this would call an API
        const mockUsers = JSON.parse(localStorage.getItem('mock-users') || '[]');
        const newUser = {
          id: Date.now().toString(),
          ...userData,
        };
        mockUsers.push(newUser);
        localStorage.setItem('mock-users', JSON.stringify(mockUsers));
        
        const { password: _, ...userWithoutPassword } = newUser;
        set({ user: userWithoutPassword, isAuthenticated: true });
        return true;
      },
      updateUser: (userData) => {
        const currentUser = useAuthStore.getState().user;
        if (currentUser) {
          set({ user: { ...currentUser, ...userData } });
          // Update in mock storage
          const mockUsers = JSON.parse(localStorage.getItem('mock-users') || '[]');
          const updatedUsers = mockUsers.map((u: any) =>
            u.id === currentUser.id ? { ...u, ...userData } : u
          );
          localStorage.setItem('mock-users', JSON.stringify(updatedUsers));
        }
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

