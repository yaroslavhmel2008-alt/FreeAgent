export const formatDate = (date: string | Date) =>
    new Date(date).toLocaleString('uk', { timeZone: 'Europe/Kyiv' });

export const formatDateOnly = (date: string | Date) =>
    new Date(date).toLocaleDateString('uk', { timeZone: 'Europe/Kyiv' });

export const formatTimeOnly = (date: string | Date) =>
    new Date(date).toLocaleTimeString('uk', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Kyiv' });