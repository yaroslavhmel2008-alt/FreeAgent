import api from './axios';

// Отримання всіх доступних квестів
export const getQuests = async (): Promise<any[]> => {
    // 👑 Додали /api/quests/my
    const { data } = await api.get('/api/quests/my');
    return data.data;
};

// Відправка квесту на перевірку
export const submitQuestAttempt = async (questId: string, videoUrl: string): Promise<any> => {
    // 👑 Додали /api/quest-submissions/submit
    const { data } = await api.post('/api/quest-submissions/submit', { questId, videoUrl });
    return data.data;
};

// Отримати всі заявки (для адміна)
export const getAllSubmissions = async (): Promise<any[]> => {
    const { data } = await api.get('/api/quest-submissions/all');
    return data.data;
};

// Підтвердити або відхилити заявку
export const reviewSubmission = async (id: string, status: 'approved' | 'rejected', feedback?: string): Promise<any> => {
    const { data } = await api.put(`/api/quest-submissions/review/${id}`, { status, feedback });
    return data.data;
};