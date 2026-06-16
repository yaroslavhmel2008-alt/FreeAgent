import api from './axios';
import { IPitch } from '../types';

export const getPitches = async (): Promise<IPitch[]> => {
    const { data } = await api.get('/pitches');
    return data.data;
};

export const createPitch = async (pitch: {
    name: string;
    address: string;
    price: number;
    latitude: number;
    longitude: number
}): Promise<IPitch> => {
    const { data } = await api.post('/pitches/create', pitch);
    return data.data;
};