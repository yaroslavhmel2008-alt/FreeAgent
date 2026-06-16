import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMatches, deleteMatch } from '../api/matches';
import { useAuthStore } from '../store/authStore';
import { Button } from '@/components/ui/button';
import { formatDateOnly, formatTimeOnly } from '../utils/date';

export default function CreatedMatchesPage() {
    const queryClient = useQueryClient();
    const { user } = useAuthStore();

    // Завантажуємо всі матчі
    const { data: matches, isLoading, error } = useQuery({
        queryKey: ['matches'],
        queryFn: () => getMatches()
    });

    // Мутація для видалення матчу
    const deleteMutation = useMutation({
        mutationFn: (matchId: string) => deleteMatch(matchId),
        onSuccess: () => {
            alert('Матч успішно видалено!');
            // Оновлюємо всі списки, щоб видалений матч зник з екрану
            queryClient.invalidateQueries({ queryKey: ['matches'] });
            queryClient.invalidateQueries({ queryKey: ['my-matches'] });
        },
        onError: (err: any) => {
            alert(err.response?.data?.message || 'Помилка видалення матчу');
        }
    });

    if (isLoading) return <div className="text-center mt-10 text-slate-400">Завантаження...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">Помилка завантаження</div>;

    // МОЛЕКУЛА ФІЛЬТРАЦІЇ: Залишаємо тільки ті матчі, які створив поточний користувач
    const myCreatedMatches = matches?.filter(match => match.createdBy === user?.id) || [];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Створені мною матчі</h1>

            {myCreatedMatches.length === 0 ? (
                <div className="bg-slate-900 p-8 text-center rounded-xl border border-slate-800 border-dashed text-slate-500">
                    Ти ще не створив жодного матчу.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {myCreatedMatches.map((match) => (
                        <div key={match.id} className="bg-slate-900 p-5 rounded-xl shadow-lg border border-slate-800 flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <span className="inline-block bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs px-2 py-1 rounded-full font-semibold uppercase tracking-wide">
                                        {match.status}
                                    </span>
                                    <div className="text-right text-sm text-slate-400 font-medium">
                                        {formatDateOnly(match.date)} <br/>
                                        {formatTimeOnly(match.date)}
                                    </div>
                                </div>

                                <div className="space-y-2 text-slate-300">
                                    <p><span className="font-semibold text-slate-500">Макс. гравців:</span> {match.maxPlayers}</p>
                                    <p><span className="font-semibold text-slate-500">Ціна:</span> <span className="text-emerald-400 font-bold">{match.pricePerPlayer} ₴</span></p>
                                    <p><span className="font-semibold text-slate-500">Мін. рейтинг:</span> {match.minRating} ⭐</p>
                                </div>
                            </div>

                            {/* Червона кнопка видалення */}
                            <Button
                                className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white border-0"
                                onClick={() => {
                                    if (window.confirm('Ти дійсно хочеш видалити цей матч?')) {
                                        deleteMutation.mutate(match.id);
                                    }
                                }}
                                disabled={deleteMutation.isPending}
                            >
                                {deleteMutation.isPending ? 'Видалення...' : 'Видалити матч'}
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}