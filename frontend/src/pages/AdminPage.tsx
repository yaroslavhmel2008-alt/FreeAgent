import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllSubmissions, reviewSubmission } from '../api/quests';
import { formatDate } from '../utils/date';

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
    pending:  { label: 'Очікує', color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' },
    approved: { label: 'Схвалено', color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' },
    rejected: { label: 'Відхилено', color: 'text-red-400 bg-red-400/10 border-red-400/20' },
};

const getYoutubeEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
        return url.replace('watch?v=', 'embed/');
    }
    if (url.includes('youtu.be/')) {
        const id = url.split('youtu.be/')[1]?.split('?')[0];
        return `https://www.youtube.com/embed/${id}`;
    }
    return null;
};

export default function AdminPage() {
    const queryClient = useQueryClient();
    const [feedback, setFeedback] = useState<Record<string, string>>({});
    const [activeVideo, setActiveVideo] = useState<string | null>(null);
    const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');

    const { data: submissions, isLoading, error } = useQuery({
        queryKey: ['admin-submissions'],
        queryFn: getAllSubmissions,
    });

    const reviewMutation = useMutation({
        mutationFn: ({ id, status, fb }: { id: string; status: 'approved' | 'rejected'; fb?: string }) =>
            reviewSubmission(id, status, fb),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-submissions'] });
        },
        onError: (err: any) => {
            alert(err.response?.data?.message || 'Помилка');
        }
    });

    const handleReview = (id: string, status: 'approved' | 'rejected') => {
        reviewMutation.mutate({ id, status, fb: feedback[id] });
    };

    const filtered = submissions?.filter(s => filter === 'all' ? true : s.status === filter) || [];

    if (isLoading) return <div className="text-center mt-10 text-slate-400">Завантаження...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">Помилка завантаження</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Адмін панель</h1>
                    <p className="text-slate-400 mt-1">Перевірка квест-заявок</p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <span className="text-slate-400">Всього:</span>
                    <span className="font-bold text-white">{submissions?.length ?? 0}</span>
                    <span className="text-yellow-400 ml-2">
                        ⏳ {submissions?.filter(s => s.status === 'pending').length ?? 0} очікують
                    </span>
                </div>
            </div>

            <div className="flex gap-3">
                {(['all', 'pending', 'approved', 'rejected'] as const).map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                            filter === f
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                    >
                        {f === 'all' ? 'Всі' : f === 'pending' ? 'Очікують' : f === 'approved' ? 'Схвалені' : 'Відхилені'}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <div className="bg-slate-900 p-8 text-center rounded-xl border border-slate-800 border-dashed text-slate-500">
                    Немає заявок у цій категорії.
                </div>
            ) : (
                <div className="space-y-4">
                    {filtered.map((submission) => {
                        const embedUrl = submission.videoUrl ? getYoutubeEmbedUrl(submission.videoUrl) : null;
                        const isYoutube = !!embedUrl;

                        return (
                            <div key={submission.id} className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
                                <div className="p-5">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-white">
                                                {submission.questTitle || 'Квест'}
                                            </h3>
                                            <p className="text-slate-400 text-sm mt-1">
                                                👤 {submission.userName || submission.userId}
                                            </p>
                                            <p className="text-slate-500 text-xs mt-1">
                                                {formatDate(submission.createdAt)}
                                            </p>
                                        </div>
                                        <span className={`text-xs px-3 py-1 rounded-full border font-semibold uppercase ${STATUS_LABELS[submission.status]?.color}`}>
                                            {STATUS_LABELS[submission.status]?.label ?? submission.status}
                                        </span>
                                    </div>

                                    <div className="mb-4">
                                        {activeVideo === submission.id ? (
                                            <div>
                                                <div className="rounded-lg overflow-hidden bg-black aspect-video">
                                                    {isYoutube ? (
                                                        <iframe
                                                            src={embedUrl!}
                                                            className="w-full h-full"
                                                            allowFullScreen
                                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                        />
                                                    ) : (
                                                        <video
                                                            src={submission.videoUrl}
                                                            controls
                                                            autoPlay
                                                            className="w-full h-full"
                                                        />
                                                    )}
                                                </div>
                                                <button
                                                    onClick={() => setActiveVideo(null)}
                                                    className="mt-2 text-xs text-slate-500 hover:text-slate-300 transition"
                                                >
                                                    Закрити відео
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => setActiveVideo(submission.id)}
                                                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition flex items-center justify-center gap-2"
                                            >
                                                ▶ Переглянути відео {isYoutube ? '(YouTube)' : ''}
                                            </button>
                                        )}
                                    </div>

                                    {submission.feedback && (
                                        <div className="mb-4 p-3 bg-slate-800 rounded-lg">
                                            <p className="text-xs text-slate-400 mb-1">Коментар адміна:</p>
                                            <p className="text-slate-300 text-sm">{submission.feedback}</p>
                                        </div>
                                    )}

                                    {submission.status === 'pending' && (
                                        <div className="space-y-3">
                                            <textarea
                                                placeholder="Коментар (необов'язково)..."
                                                value={feedback[submission.id] || ''}
                                                onChange={(e) => setFeedback(prev => ({ ...prev, [submission.id]: e.target.value }))}
                                                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                                                rows={2}
                                            />
                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => handleReview(submission.id, 'approved')}
                                                    disabled={reviewMutation.isPending}
                                                    className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold transition disabled:opacity-50"
                                                >
                                                    ✅ Схвалити
                                                </button>
                                                <button
                                                    onClick={() => handleReview(submission.id, 'rejected')}
                                                    disabled={reviewMutation.isPending}
                                                    className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold transition disabled:opacity-50"
                                                >
                                                    ❌ Відхилити
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}