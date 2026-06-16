import api from './axios';
import { AuthResponse } from '../types';

export const login = async (email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post('/users/login', { email, password });
    return data.data;
};

export const register = async (userData: {
    name: string;
    email: string;
    password: string;
    lastname?: string;
    phoneNumber?: string;
}): Promise<any> => {
    const { data } = await api.post('/users/register', userData);
    return data.data;
};

export const logout = async (refreshToken: string): Promise<void> => {
    await api.post('/users/logout', { refreshToken });
};

export const getProfile = async (): Promise<any> => {
    const { data } = await api.get('/users/profile');
    return data.data;
};

export const topUpBalance = async (amount: number): Promise<any> => {
    const { data } = await api.post('/users/balance', { amount });
    return data.data;
};