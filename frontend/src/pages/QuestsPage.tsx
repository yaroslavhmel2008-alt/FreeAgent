import { useState, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getQuests, submitQuestAttempt } from "@/api/quests.ts";
import { Button } from '@/components/ui/button';
import api from '../api/axios';

interface IQuestFrontend {
    id: string;
    title: string;
    description: string;
    ratingReward: number;
    videoUrl?: string;
    isLocked: boolean;
    isCompleted: boolean;
    isPending: boolean;
    submissionStatus: string | null;
}

export default function QuestsPage() {
    const queryClient = useQueryClient();
    const [selectedQuestId, setSelectedQuestId] = useState<string | null>(null);
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { data: quests, isLoading, error } = useQuery({
        queryKey: ['quests'],
        queryFn: getQuests,
    });

    const submitMutation = useMutation({
        mutationFn: async () => {
            if (!videoFile || !selectedQuestId) throw new Error('Оберіть відео');

            setUploading(true);
            setUploadProgress(0);

            const formData = new FormData();
            formData.append('video', videoFile);

            const uploadRes = await api.post('/upload/video', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: (e) => {
                    if (e.total) {
                        setUploadProgress(Math.round((e.loaded * 100) / e.total));
                    }
                },
            });

            const videoUrl = uploadRes.data.url;

            await submitQuestAttempt(selectedQuestId, videoUrl);
        },
        onSuccess: () => {
            alert('Квест успішно надіслано на перевірку!');
            setVideoFile(null);
            setSelectedQuestId(null);
            setUploadProgress(0);
            setUploading(false);
            queryClient.invalidateQueries({ queryKey: ['quests'] });
        },
        onError: (err: any) => {
            setUploading(false);
            setUploadProgress(0);
            alert(err.response?.data?.message || err.message || 'Помилка відправки квесту');
        }
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('video/')) {
            alert('Будь ласка, оберіть відео файл');
            return;
        }

        if (file.size > 100 * 1024 * 1024) {
            alert('Файл занадто великий. Максимум 100MB');
            return;
        }

        setVideoFile(file);
    };

    const handleClose = () => {
        setSelectedQuestId(null);
        setVideoFile(null);
        setUploadProgress(0);
        setUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    if (isLoading) return <div className="text-center mt-10 text-slate-400">Завантаження лінійки квестів...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">Помилка завантаження квестів</div>;

    const questsArray: IQuestFrontend[] = quests || [];

    return (
        <div className="space-y-6">
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold text-white">🏆 Режим Прогресії: Сезонні завдання</h1>
                <p className="text-slate-400 text-sm">Рухайся по ланцюжку від простих тренувань до професійних челенджів</p>
            </div>

            {questsArray.length === 0 ? (
                <div className="bg-slate-900 p-8 text-center rounded-xl border border-slate-800 border-dashed text-slate-500">
                    Активні квести відсутні.
                </div>
            ) : (
                <div className="flex flex-col space-y-4">
                    {questsArray.map((quest: IQuestFrontend, index: number) => {
                        // Динамічний розрахунок статусів на основі відповіді бекенда
                        const status = quest.submissionStatus?.toLowerCase();

                        const isCompleted = quest.isCompleted || status === 'approved';
                        const isPending = quest.isPending || status === 'pending';
                        const isRejected = status === 'rejected';
                        const isLocked = quest.isLocked && !isCompleted && !isPending && !isRejected;

                        return (
                            <div key={quest.id} className="relative flex flex-col md:flex-row items-start md:items-center justify-between bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-lg">
                                <div className="flex items-center gap-4 mb-4 md:mb-0">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-lg ${
                                        isCompleted ? 'bg-emerald-500 text-slate-950' : isPending ? 'bg-amber-500 text-slate-950' : isRejected ? 'bg-red-500 text-white' : isLocked ? 'bg-slate-950 text-slate-700 border border-slate-800' : 'bg-blue-600 text-white animate-pulse'
                                    }`}>
                                        {index + 1}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className={`text-xl font-bold ${isLocked ? 'text-slate-600 line-through' : 'text-white'}`}>
                                                {quest.title}
                                            </h3>
                                            {isLocked && <span className="text-sm">🔒</span>}
                                            {isCompleted && <span className="text-emerald-400 text-xs font-bold font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Пройдено</span>}
                                            {isPending && <span className="text-amber-400 text-xs font-bold font-mono bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">На перевірці</span>}
                                            {isRejected && <span className="text-red-400 text-xs font-bold font-mono bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">Відхилено</span>}
                                        </div>
                                        <p className={`text-sm mt-1 max-w-xl ${isLocked ? 'text-slate-700' : 'text-slate-400'}`}>
                                            {quest.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t border-slate-800/50 pt-4 md:pt-0 md:border-0">
                                    <span className={`text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wider ${
                                        isCompleted ? 'bg-emerald-500/10 text-emerald-400' : isLocked ? 'bg-slate-950 text-slate-700' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                    }`}>
                                        +{quest.ratingReward || 10} XP
                                    </span>

                                    <Button
                                        disabled={isLocked || isCompleted || isPending}
                                        className={`px-6 py-2 border-0 font-bold transition-all ${
                                            isCompleted
                                                ? 'bg-slate-950 text-emerald-500 cursor-default'
                                                : isPending
                                                    ? 'bg-slate-950 text-amber-500 cursor-default'
                                                    : isLocked
                                                        ? 'bg-slate-950 text-slate-700 cursor-not-allowed'
                                                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/10'
                                        }`}
                                        onClick={() => setSelectedQuestId(quest.id)}
                                    >
                                        {isCompleted ? 'Виконано' : isPending ? 'Очікує' : isLocked ? 'Заблоковано' : isRejected ? 'Перездати' : 'Почати'}
                                    </Button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* МОДАЛКА ЗДАЧІ КВЕСТУ */}
            {selectedQuestId && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
                    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-md shadow-2xl space-y-4">
                        <h2 className="text-xl font-bold text-white">📹 Завантажити відео виконання</h2>
                        <p className="text-sm text-slate-400">Запиши себе на камеру і завантаж відео (до 100MB)</p>

                        <div
                            className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition ${
                                videoFile ? 'border-emerald-500 bg-emerald-500/5' : 'border-slate-700 hover:border-slate-500'
                            }`}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="video/*"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                            {videoFile ? (
                                <div>
                                    <p className="text-emerald-400 font-bold">✅ {videoFile.name}</p>
                                    <p className="text-slate-500 text-xs mt-1">
                                        {(videoFile.size / 1024 / 1024).toFixed(1)} MB
                                    </p>
                                    <p className="text-slate-500 text-xs mt-2">Натисни щоб замінити</p>
                                </div>
                            ) : (
                                <div>
                                    <p className="text-4xl mb-2">🎥</p>
                                    <p className="text-slate-300 font-medium">Натисни щоб обрати відео</p>
                                    <p className="text-slate-500 text-xs mt-1">MP4, MOV, AVI — до 100MB</p>
                                </div>
                            )}
                        </div>

                        {uploading && (
                            <div>
                                <div className="flex justify-between text-xs text-slate-400 mb-1">
                                    <span>Завантаження на server...</span>
                                    <span>{uploadProgress}%</span>
                                </div>
                                <div className="w-full bg-slate-800 rounded-full h-2">
                                    <div
                                        className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                                        style={{ width: `${uploadProgress}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="flex gap-3 pt-2">
                            <Button
                                variant="outline"
                                className="flex-1 bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800"
                                onClick={handleClose}
                                disabled={uploading}
                            >
                                Скасувати
                            </Button>
                            <Button
                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                                onClick={() => submitMutation.mutate()}
                                disabled={submitMutation.isPending || !videoFile || uploading}
                            >
                                {uploading ? `Завантаження ${uploadProgress}%` : submitMutation.isPending ? 'Відправка...' : 'Надіслати'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}