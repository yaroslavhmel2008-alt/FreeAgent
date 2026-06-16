import { useQuery } from '@tanstack/react-query';
import { getMyMatches } from '../api/matches';
import { useAuthStore } from '../store/authStore';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { formatDateOnly, formatTimeOnly } from '../utils/date';

export default function MyMatchesPage() {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const { data: myMatches, isLoading, error } = useQuery({
        queryKey: ['my-matches', user?.id],
        queryFn: () => getMyMatches(user!.id),
        enabled: !!user?.id,
    });

    if (isLoading) return <div className="text-center mt-10 text-slate-400">Завантаження твоїх матчів...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">Помилка завантаження</div>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Мої матчі</h1>
            {!myMatches || myMatches.length === 0 ? (
                <div className="bg-slate-900 p-8 text-center rounded-xl border border-slate-800 border-dashed text-slate-500">
                    Ти ще не приєднався до жодного матчу.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {myMatches.map((match) => (
                        <div key={match.id} className="bg-slate-900 p-5 rounded-xl shadow-lg border border-emerald-500/30 hover:border-emerald-500/60 transition-all relative overflow-hidden">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"></div>
                            <div className="flex justify-between items-start mb-4 ml-2">
                                <div>
                                    <span className="inline-block bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-2 py-1 rounded-full font-semibold uppercase tracking-wide">
                                        Зареєстровано
                                    </span>
                                </div>
                                <div className="text-right text-sm text-slate-400 font-medium">
                                    {formatDateOnly(match.date)} <br/>
                                    {formatTimeOnly(match.date)}
                                </div>
                            </div>
                            <div className="space-y-2 text-slate-300 ml-2 mt-4 p-3 bg-slate-950 rounded-lg border border-slate-800">
                                <p><span className="font-semibold text-slate-500">Команда:</span> <span className="text-white font-bold">{match.team}</span></p>
                                <p><span className="font-semibold text-slate-500">Позиція:</span> <span className="text-blue-400 font-bold">{match.positionAtMatch}</span></p>
                                <p><span className="font-semibold text-slate-500">Статус квитка:</span> {match.playerStatus}</p>
                            </div>
                            <Button
                                className="w-full mt-6 bg-slate-800 hover:bg-slate-700 text-white border-0 ml-2"
                                variant="outline"
                                onClick={() => navigate(`/matches/${match.id}`)}
                            >
                                Деталі матчу
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}