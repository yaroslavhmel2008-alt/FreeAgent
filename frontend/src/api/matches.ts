import api from './axios';
import { IMatch } from '../types';

export const getMatches = async (status?: string): Promise<IMatch[]> => {
    const url = status ? `/matches?status=${status}` : '/matches';
    const { data } = await api.get(url);
    return data.data;
};

export const getMatch = async (id: string): Promise<IMatch> => {
    const { data } = await api.get(`/matches/${id}`);
    return data.data;
};

export const createMatch = async (matchData: {
    date: string;
    maxPlayers: number;
    pricePerPlayer: number;
    pitchId: string;
    minRating?: number;
    duration?: number;
}): Promise<IMatch> => {
    const { data } = await api.post('/matches/create', matchData);
    return data.data;
};

export const joinMatch = async (matchId: string, playerId: string, positionAtMatch?: string, team?: string): Promise<any> => {
    const { data } = await api.post('/match-players/create', {
        matchId,
        playerId,
        positionAtMatch,
        team,
    });
    return data.data;
};

export const updateMatchStatus = async (matchId: string, status: string): Promise<IMatch> => {
    const { data } = await api.put(`/matches/${matchId}/status`, { status });
    return data.data;
};

export const getMyMatches = async (userId: string): Promise<any[]> => {
    const { data } = await api.get(`/match-players/player/${userId}`);
    return data.data;
};

export const deleteMatch = async (id: string): Promise<any> => {
    const { data } = await api.delete(`/matches/${id}`);
    return data.data;
};

export const getMatchPlayers = async (matchId: string): Promise<any[]> => {
    const { data } = await api.get(`/match-players/match/${matchId}`);
    return data.data;
};

// Отримання всіх доступних квестів
export const getQuests = async (): Promise<any[]> => {
    const { data } = await api.get('/quests/my');
    return data.data;
};

// Відправка квесту на перевірку (виконання квесту)
export const submitQuestAttempt = async (questId: string, videoUrl: string): Promise<any> => {
    const { data } = await api.post('/quest-attempts', { questId, videoUrl });
    return data.data;
};