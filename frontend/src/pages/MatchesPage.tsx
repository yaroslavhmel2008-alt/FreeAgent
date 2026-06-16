import { useQuery } from '@tanstack/react-query';
import { getMatches } from '../api/matches';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { formatDateOnly, formatTimeOnly } from '../utils/date';

export default function MatchesPage() {
    const navigate = useNavigate();
    const { data: matches, isLoading, error } = useQuery({
        queryKey: ['matches'],
        queryFn: () => getMatches()
    });

    const activeMatches = matches?.filter(m => m.status !== 'ended' && m.status !== 'finished') || [];

    if (isLoading) return <div className="text-center mt-10 text-slate-400">Завантаження матчів...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">Помилка завантаження матчів</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Доступні матчі</h1>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => navigate('/matches/create')}>
                    Створити матч
                </Button>
            </div>
            {activeMatches.length === 0 ? (
                <div className="bg-slate-900 p-8 text-center rounded-xl border border-slate-800 border-dashed text-slate-500">
                    Немає запланованих матчів.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activeMatches.map((match) => (
                        <div key={match.id} className="bg-slate-900 p-5 rounded-xl shadow-lg border border-slate-800 hover:border-slate-700 transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className="inline-block bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs px-2 py-1 rounded-full font-semibold uppercase tracking-wide">
                                        {match.status}
                                    </span>
                                </div>
                                <div className="text-right text-sm text-slate-400 font-medium">
                                    {formatDateOnly(match.date)} <br/>
                                    {formatTimeOnly(match.date)}
                                </div>
                            </div>
                            <div className="space-y-2 text-slate-300">
                                <p><span className="font-semibold text-slate-500">Вільних місць:</span> до {match.maxPlayers}</p>
                                <p><span className="font-semibold text-slate-500">Ціна:</span> <span className="text-emerald-400 font-bold">{match.pricePerPlayer} ₴</span></p>
                                <p><span className="font-semibold text-slate-500">Мін. рейтинг:</span> {match.minRating} ⭐</p>
                            </div>
                            <Button
                                className="w-full mt-6 bg-slate-800 hover:bg-slate-700 text-white border-0"
                                variant="outline"
                                onClick={() => navigate(`/matches/${match.id}`)}
                            >
                                Детальніше
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}