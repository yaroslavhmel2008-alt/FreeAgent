import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMatch, joinMatch, getMatchPlayers } from '../api/matches';
import { useAuthStore } from '../store/authStore';
import { Button } from '@/components/ui/button';
import { formatDate } from '../utils/date';

const TEAMS = ['A', 'B'];

const TACTICAL_SCHEMES: Record<number, { id: string; name: string; style: React.CSSProperties }[]> = {
    5: [
        { id: 'GK', name: 'Воротар', style: { top: '88%', left: '50%' } },
        { id: 'LD', name: 'Лів. Захисник', style: { top: '68%', left: '20%' } },
        { id: 'RD', name: 'Прав. Захисник', style: { top: '68%', left: '80%' } },
        { id: 'LM', name: 'Півзахисник', style: { top: '48%', left: '50%' } },
        { id: 'ST', name: 'Нападник', style: { top: '15%', left: '50%' } },
    ],
    7: [
        { id: 'GK', name: 'Воротар', style: { top: '88%', left: '50%' } },
        { id: 'LB', name: 'Лів. Захисник', style: { top: '70%', left: '25%' } },
        { id: 'RB', name: 'Прав. Захисник', style: { top: '70%', left: '75%' } },
        { id: 'LCM', name: 'Лів. Півзахисник', style: { top: '45%', left: '20%' } },
        { id: 'CM', name: 'Центр. Півзахисник', style: { top: '48%', left: '50%' } },
        { id: 'RCM', name: 'Прав. Півзахисник', style: { top: '45%', left: '80%' } },
        { id: 'ST', name: 'Нападник', style: { top: '15%', left: '50%' } },
    ],
    11: [
        { id: 'GK', name: 'Воротар', style: { top: '88%', left: '50%' } },
        { id: 'LB', name: 'Лів. Захисник', style: { top: '72%', left: '15%' } },
        { id: 'LCB', name: 'Лів. Центр. Захисник', style: { top: '74%', left: '38%' } },
        { id: 'RCB', name: 'Прав. Центр. Захисник', style: { top: '74%', left: '62%' } },
        { id: 'RB', name: 'Прав. Захисник', style: { top: '72%', left: '85%' } },
        { id: 'DM', name: 'Опорний ПЗ', style: { top: '55%', left: '50%' } },
        { id: 'LCM', name: 'Лів. Півзахисник', style: { top: '42%', left: '30%' } },
        { id: 'RCM', name: 'Прав. Півзахисник', style: { top: '42%', left: '70%' } },
        { id: 'LW', name: 'Лів. Вінгер', style: { top: '18%', left: '20%' } },
        { id: 'ST', name: 'Нападник', style: { top: '14%', left: '50%' } },
        { id: 'RW', name: 'Прав. Вінгер', style: { top: '18%', left: '80%' } },
    ]
};

const DEFAULT_FIELD_POSITIONS = TACTICAL_SCHEMES[11];

export default function MatchDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { user } = useAuthStore();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPosition, setSelectedPosition] = useState('ST');
    const [selectedTeam, setSelectedTeam] = useState('A');

    const { data: match, isLoading: isMatchLoading } = useQuery({
        queryKey: ['match', id],
        queryFn: () => getMatch(id!),
        enabled: !!id,
    });

    const { data: players, isLoading: isPlayersLoading } = useQuery({
        queryKey: ['match-players', id],
        queryFn: () => getMatchPlayers(id!),
        enabled: !!id,
    });

    const joinMutation = useMutation({
        mutationFn: () => {
            let backendPosition = selectedPosition;

            if (selectedPosition === 'LCB' || selectedPosition === 'RCB') {
                backendPosition = 'CB';
            } else if (selectedPosition === 'LCM' || selectedPosition === 'RCM' || selectedPosition === 'DM') {
                backendPosition = 'CM';
            } else if (selectedPosition === 'LW' || selectedPosition === 'RW') {
                backendPosition = 'ST';
            }

            return joinMatch(id!, user!.id, backendPosition, selectedTeam);
        },
        onSuccess: () => {
            alert('Ви успішно приєдналися до матчу!');
            queryClient.invalidateQueries({ queryKey: ['matches'] });
            queryClient.invalidateQueries({ queryKey: ['match-players', id] });
            queryClient.invalidateQueries({ queryKey: ['my-matches'] });
            setIsModalOpen(false);
        },
        onError: (err: any) => {
            alert(err.response?.data?.message || 'Помилка приєднання');
            setIsModalOpen(false);
        }
    });

    if (isMatchLoading || isPlayersLoading) return <div className="p-8 text-center text-slate-400">Завантаження деталей...</div>;
    if (!match) return <div className="p-8 text-center text-red-500">Матч не знайдено</div>;

    const isAlreadyJoined = players?.some(p => {
        if (!user?.id) return false;

        const currentUserId = String(user.id).toLowerCase();

        const pUserId = p.userId ? String(p.userId).toLowerCase() : null;
        const pPlayerId = p.playerId ? String(p.playerId).toLowerCase() : null;
        const pId = p.id ? String(p.id).toLowerCase() : null;
        const nestedPlayerId = p.player?.id ? String(p.player.id).toLowerCase() : null;
        const nestedUserId = p.user?.id ? String(p.user.id).toLowerCase() : null;

        if (
            pUserId === currentUserId ||
            pPlayerId === currentUserId ||
            nestedPlayerId === currentUserId ||
            nestedUserId === currentUserId ||
            (pId === currentUserId && !p.positionAtMatch)
        ) {
            return true;
        }

        const currentName = user.name?.toLowerCase().trim();
        const pName = (p.player?.name || p.user?.name || p.name)?.toLowerCase().trim();

        if (currentName && pName && currentName === pName) {
            return true;
        }

        return false;
    }) || false;

    const isMatchOpen = match.status === 'open';

    const isPositionOccupied = (posId: string) => {
        if (!players) return false;

        return players.some(p => {
            const teamMatch = p.team === selectedTeam;
            if (!teamMatch) return false;

            const playerPos = p.positionAtMatch || p.position;

            if ((posId === 'LCB' || posId === 'RCB') && playerPos === 'CB') {
                return true;
            }
            if ((posId === 'LCM' || posId === 'RCM' || posId === 'DM') && playerPos === 'CM') {
                return true;
            }
            if ((posId === 'LW' || posId === 'RW') && playerPos === 'ST') {
                return true;
            }

            return playerPos === posId;
        });
    };

    return (
        <div className="max-w-3xl mx-auto bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-800 text-slate-300">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-white">Деталі матчу</h1>
                <Button variant="outline" className="bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white" onClick={() => navigate(-1)}>
                    ← Назад
                </Button>
            </div>

            <div className="space-y-4 text-lg mb-6">
                <p><span className="font-semibold text-slate-500">Статус:</span> <span className="uppercase text-blue-400 font-bold">{match.status}</span></p>
                <p><span className="font-semibold text-slate-500">Дата:</span> {formatDate(match.date)}</p>
                <p><span className="font-semibold text-slate-500">Ціна:</span> <span className="text-emerald-400 font-bold">{match.pricePerPlayer} ₴</span></p>
                <p><span className="font-semibold text-slate-500">Макс. гравців:</span> {match.maxPlayers}</p>
                <p><span className="font-semibold text-slate-500">Мін. рейтинг:</span> {match.minRating} ⭐</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                <h3 className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-wider">Зареєстровані гравці:</h3>
                {players && players.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {players.map((p, index) => {
                            const displayName = p.player?.name || p.user?.name || p.name || 'Гравець';
                            const displayLastName = p.player?.lastname || p.user?.lastname || p.lastname || '';

                            return (
                                <span key={index} className="bg-slate-800 text-slate-200 text-sm px-3 py-1 rounded-lg border border-slate-700">
                                    {displayName} {displayLastName} <span className="text-emerald-400 text-xs font-bold">(Команда {p.team} - {p.positionAtMatch || p.position})</span>
                                </span>
                            );
                        })}
                    </div>
                ) : (
                    <p className="text-sm text-slate-600">Поки немає зареєстрованих гравців</p>
                )}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
                {isAlreadyJoined ? (
                    <Button className="w-full text-lg py-6 bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed" disabled>
                        Ти вже береш участь у цьому матчі
                    </Button>
                ) : (
                    <Button
                        className="w-full text-lg py-6 bg-emerald-600 hover:bg-emerald-700 text-white border-0"
                        onClick={() => setIsModalOpen(true)}
                        disabled={!isMatchOpen}
                    >
                        {isMatchOpen ? 'Приєднатися до гри' : 'Реєстрацію закрито'}
                    </Button>
                )}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 overflow-y-auto">
                    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-xl shadow-2xl space-y-6 my-8">
                        <h2 className="text-xl font-bold text-white text-center">Обери команду та позицію на полі</h2>

                        <div className="flex justify-center gap-4">
                            {TEAMS.map(team => (
                                <button
                                    key={team}
                                    type="button"
                                    onClick={() => setSelectedTeam(team)}
                                    className={`px-6 py-2 rounded-lg font-bold border transition-all ${
                                        selectedTeam === team
                                            ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-600/20'
                                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                                    }`}
                                >
                                    Команда {team}
                                </button>
                            ))}
                        </div>

                        <div className="relative w-full aspect-[3/4] max-w-[340px] mx-auto bg-emerald-950 border-4 border-white/20 rounded-xl p-4 shadow-inner">
                            <div className="absolute inset-x-0 top-1/2 h-0.5 bg-white/10 -translate-y-1/2"></div>
                            <div className="absolute top-1/2 left-1/2 w-20 h-20 border-2 border-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute top-0 left-1/2 w-32 h-12 border-2 border-t-0 border-white/10 -translate-x-1/2"></div>
                            <div className="absolute bottom-0 left-1/2 w-32 h-12 border-2 border-b-0 border-white/10 -translate-x-1/2"></div>

                            {(() => {
                                const playersPerTeam = match ? Math.floor(match.maxPlayers / 2) : 11;
                                const activeScheme = TACTICAL_SCHEMES[playersPerTeam] || DEFAULT_FIELD_POSITIONS;

                                return activeScheme.map(pos => {
                                    const occupied = isPositionOccupied(pos.id);
                                    const isSelected = selectedPosition === pos.id;

                                    return (
                                        <button
                                            key={pos.id}
                                            type="button"
                                            disabled={occupied}
                                            onClick={() => setSelectedPosition(pos.id)}
                                            className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full text-[10px] font-black border-2 flex flex-col items-center justify-center transition-all ${
                                                occupied
                                                    ? 'bg-red-950/80 text-red-500 border-red-800 line-through cursor-not-allowed opacity-60'
                                                    : isSelected
                                                        ? 'bg-emerald-400 text-slate-950 border-white font-black scale-110 shadow-lg shadow-emerald-400/40'
                                                        : 'bg-slate-900/90 text-slate-200 border-slate-600 hover:border-white hover:bg-slate-800'
                                            }`}
                                            style={pos.style}
                                            title={occupied ? 'Позиція зайнята' : pos.name}
                                        >
                                            {pos.id}
                                        </button>
                                    );
                                });
                            })()}
                        </div>

                        <div className="text-center text-sm text-slate-400 bg-slate-950/50 py-2 rounded-lg border border-slate-800">
                            Обрано: <span className="text-emerald-400 font-bold">Команда {selectedTeam}</span>, позиція <span className="text-blue-400 font-bold">{selectedPosition}</span>
                        </div>

                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                className="flex-1 bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                                onClick={() => setIsModalOpen(false)}
                            >
                                Скасувати
                            </Button>
                            <Button
                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white border-0"
                                onClick={() => joinMutation.mutate()}
                                disabled={joinMutation.isPending || isPositionOccupied(selectedPosition)}
                            >
                                {joinMutation.isPending ? 'Завантаження...' : 'Підтвердити'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}