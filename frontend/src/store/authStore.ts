import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { IUser } from '../types';

interface AuthState {
    user: IUser | null;
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    setAuth: (user: IUser, accessToken: string, refreshToken: string) => void;
    clearAuth: () => void;
    setCoins: (coins: number) => void;
    setUser: (user: IUser) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            accessToken: localStorage.getItem('accessToken'),
            refreshToken: localStorage.getItem('refreshToken'),
            isAuthenticated: !!localStorage.getItem('accessToken'),

            setAuth: (user, accessToken, refreshToken) => {
                localStorage.setItem('accessToken', accessToken);
                localStorage.setItem('refreshToken', refreshToken);
                set({ user, accessToken, refreshToken, isAuthenticated: true });
            },

            clearAuth: () => {
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
            },

            setCoins: (coins: number) => set((state) => ({
                user: state.user ? { ...state.user, coins } : null
            })),

            setUser: (user: IUser) => set({ user }),
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({ user: state.user }), 
        }
    )
);