import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getPitches, createPitch } from '../api/pitches';
import { createMatch, joinMatch } from '../api/matches';
import { useAuthStore } from '../store/authStore';
import { Button } from '@/components/ui/button';

const POSITIONS = ['GK', 'CB', 'LB', 'RB', 'CM', 'CAM', 'ST', 'RW', 'LW'];

interface OsmPitch {
    id: number;
    lat: number;
    lon: number;
    tags: { name?: string; 'addr:street'?: string; 'addr:city'?: string };
}

export default function CreateMatchPage() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { user } = useAuthStore();

    const [pitchId, setPitchId] = useState('');
    const [selectedPitchName, setSelectedPitchName] = useState('');
    const [date, setDate] = useState('');
    const [maxPlayers, setMaxPlayers] = useState(10);
    const [pricePerPlayer, setPricePerPlayer] = useState(100);
    const [minRating, setMinRating] = useState(0);
    const [creatorPosition, setCreatorPosition] = useState('CM');

    const [showMap, setShowMap] = useState(false);
    const [osmPitches, setOsmPitches] = useState<OsmPitch[]>([]);
    const [mapLoading, setMapLoading] = useState(false);
    const [userLocation, setUserLocation] = useState<[number, number]>([50.45, 30.52]); // Київ за замовчуванням
    const mapRef = useRef<any>(null);
    const leafletMap = useRef<any>(null);
    const markersRef = useRef<any[]>([]);

    const { data: pitches, isLoading: pitchesLoading, refetch: refetchPitches } = useQuery({
        queryKey: ['pitches'],
        queryFn: getPitches
    });

    // Завантажуємо Leaflet динамічно
    useEffect(() => {
        if (!showMap) return;

        const loadLeaflet = async () => {
            if (!(window as any).L) {
                const link = document.createElement('link');
                link.rel = 'stylesheet';
                link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
                document.head.appendChild(link);

                await new Promise<void>((resolve) => {
                    const script = document.createElement('script');
                    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
                    script.onload = () => resolve();
                    document.head.appendChild(script);
                });
            }

            if (leafletMap.current) return;

            const L = (window as any).L;

            // Геолокація
            navigator.geolocation?.getCurrentPosition(
                (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
                () => {}
            );

            const map = L.map(mapRef.current).setView(userLocation, 13);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap'
            }).addTo(map);
            leafletMap.current = map;

            fetchOsmPitches(map, userLocation[0], userLocation[1]);
        };

        loadLeaflet();
    }, [showMap]);

    // Оновлюємо маркери коли змінюється локація
    useEffect(() => {
        if (!leafletMap.current) return;
        leafletMap.current.setView(userLocation, 13);
        fetchOsmPitches(leafletMap.current, userLocation[0], userLocation[1]);
    }, [userLocation]);

    const fetchOsmPitches = async (map: any, lat: number, lon: number) => {
        setMapLoading(true);
        const L = (window as any).L;

        try {
            const query = `
            [out:json][timeout:25];
            (
                way["leisure"="pitch"]["sport"="soccer"](around:5000,${lat},${lon});
                way["leisure"="pitch"]["sport"="football"](around:5000,${lat},${lon});
                node["leisure"="pitch"]["sport"="soccer"](around:5000,${lat},${lon});
                node["leisure"="pitch"]["sport"="football"](around:5000,${lat},${lon});
            );
            out center;
        `;
            const res = await fetch('https://overpass-api.de/api/interpreter', {
                method: 'POST', body: query
            });
            const data = await res.json();

            markersRef.current.forEach(m => map.removeLayer(m));
            markersRef.current = [];

            const pitchIcon = L.divIcon({
                html: '⚽', className: '', iconSize: [30, 30], iconAnchor: [15, 15],
            });

            const elements: OsmPitch[] = data.elements.map((el: any) => ({
                id: el.id,
                lat: el.lat || el.center?.lat,
                lon: el.lon || el.center?.lon,
                tags: el.tags || {}
            })).filter((el: OsmPitch) => el.lat && el.lon);

            setOsmPitches(elements);

            // Для кожного поля отримуємо адресу через Nominatim
            for (const pitch of elements) {
                const name = pitch.tags.name || 'Футбольне поле';
                let address = 'Завантаження адреси...';

                // Reverse geocoding
                try {
                    const geoRes = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?lat=${pitch.lat}&lon=${pitch.lon}&format=json`,
                        { headers: { 'Accept-Language': 'uk' } }
                    );
                    const geoData = await geoRes.json();
                    address = geoData.display_name?.split(',').slice(0, 3).join(', ') || 'Адреса невідома';
                } catch { address = 'Адреса невідома'; }

                const marker = L.marker([pitch.lat, pitch.lon], { icon: pitchIcon })
                    .addTo(map)
                    .bindPopup(`
                    <div style="font-family:sans-serif; min-width:200px">
                        <b style="font-size:14px">⚽ ${name}</b><br/>
                        <span style="color:#666; font-size:12px">${address}</span><br/>
                        <button 
                            onclick="window.selectOsmPitch(${pitch.id}, \`${address}\`)"
                            style="margin-top:8px; background:#10b981; color:white; border:none; padding:6px 12px; border-radius:6px; cursor:pointer; width:100%"
                        >
                            Обрати це поле
                        </button>
                    </div>
                `);
                markersRef.current.push(marker);
            }

            // Клік на карту — своя мітка
            map.on('click', async (e: any) => {
                const { lat, lng } = e.latlng;

                // Reverse geocoding для кліку
                let address = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
                try {
                    const geoRes = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
                        { headers: { 'Accept-Language': 'uk' } }
                    );
                    const geoData = await geoRes.json();
                    address = geoData.display_name?.split(',').slice(0, 3).join(', ') || address;
                } catch {}

                const customIcon = L.divIcon({
                    html: '📍', className: '', iconSize: [30, 30], iconAnchor: [15, 30],
                });

                const marker = L.marker([lat, lng], { icon: customIcon })
                    .addTo(map)
                    .bindPopup(`
                    <div style="font-family:sans-serif; min-width:220px">
                        <b style="font-size:14px">📍 Своя мітка</b><br/>
                        <span style="color:#666; font-size:12px">${address}</span><br/>
                        <input 
                            id="custom-pitch-name"
                            placeholder="Назва поля"
                            style="margin-top:8px; width:100%; padding:6px; border:1px solid #ccc; border-radius:4px; box-sizing:border-box"
                        /><br/>
                        <input 
                            id="custom-pitch-price"
                            type="number"
                            placeholder="Ціна (₴)"
                            style="margin-top:6px; width:100%; padding:6px; border:1px solid #ccc; border-radius:4px; box-sizing:border-box"
                        /><br/>
                        <button 
                            onclick="window.selectCustomPitch(${lat}, ${lng}, \`${address}\`)"
                            style="margin-top:8px; background:#10b981; color:white; border:none; padding:6px 12px; border-radius:6px; cursor:pointer; width:100%"
                        >
                            Створити і обрати
                        </button>
                    </div>
                `)
                    .openPopup();
                markersRef.current.push(marker);
            });

        } catch (e) {
            console.error('OSM error', e);
        }
        setMapLoading(false);
    };

    useEffect(() => {
        (window as any).selectOsmPitch = async (osmId: number, address: string) => {
            const pitch = osmPitches.find(p => p.id === osmId);
            if (!pitch) return;
            const name = pitch.tags.name || 'Футбольне поле';
            try {
                const created = await createPitch({
                    name, address, price: 0,
                    latitude: pitch.lat, longitude: pitch.lon,
                });
                await refetchPitches();
                setPitchId(created.id);
                setSelectedPitchName(name);
                setShowMap(false);
            } catch (e) { console.error(e); }
        };

        (window as any).selectCustomPitch = async (lat: number, lng: number, address: string) => {
            const name = (document.getElementById('custom-pitch-name') as HTMLInputElement)?.value?.trim();
            const price = parseFloat((document.getElementById('custom-pitch-price') as HTMLInputElement)?.value || '0');

            if (!name) { alert('Введіть назву поля'); return; }

            try {
                const created = await createPitch({
                    name, address, price,
                    latitude: lat, longitude: lng,
                });
                await refetchPitches();
                setPitchId(created.id);
                setSelectedPitchName(name);
                setShowMap(false);
            } catch (e) { console.error(e); }
        };

        return () => {
            delete (window as any).selectOsmPitch;
            delete (window as any).selectCustomPitch;
        };
    }, [osmPitches]);

    const createMutation = useMutation({
        mutationFn: async () => {
            // ФІКС ЧАСУ
            const localDate = new Date(date);
            const tzOffset = localDate.getTimezoneOffset() * 60000;
            const adjustedDate = new Date(localDate.getTime() - tzOffset).toISOString();

            const match = await createMatch({
                pitchId,
                date: adjustedDate,
                maxPlayers,
                pricePerPlayer,
                minRating
            });

            // ФІКС ПОЗИЦІЇ
            let backendPosition = creatorPosition;
            if (creatorPosition === 'CAM') {
                backendPosition = 'CM';
            } else if (creatorPosition === 'RW' || creatorPosition === 'LW') {
                backendPosition = 'ST';
            }

            await joinMatch(match.id, user!.id, backendPosition, 'A');
            return match;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['matches'] });
            queryClient.invalidateQueries({ queryKey: ['my-matches'] });
            navigate('/matches');
        },
        onError: (err: any) => {
            alert(err.response?.data?.message || 'Помилка створення матчу');
        }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createMutation.mutate();
    };

    return (
        <>
            <div className="max-w-2xl mx-auto bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-800 text-slate-100">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-white">Створити новий матч</h1>
                    <Button variant="outline" className="bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white" onClick={() => navigate(-1)}>
                        Скасувати
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Футбольне поле</label>
                        <div className="flex gap-2">
                            <select
                                className="flex-1 bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                                value={pitchId}
                                onChange={(e) => {
                                    setPitchId(e.target.value);
                                    const p = pitches?.find(p => p.id === e.target.value);
                                    setSelectedPitchName(p?.name || '');
                                }}
                                required
                            >
                                <option value="" disabled className="text-slate-500">Оберіть поле...</option>
                                {pitchesLoading ? (
                                    <option>Завантаження...</option>
                                ) : (
                                    pitches?.map(pitch => (
                                        <option key={pitch.id} value={pitch.id} className="bg-slate-950">
                                            {pitch.name} ({pitch.address}) - {pitch.price}₴
                                        </option>
                                    ))
                                )}
                            </select>
                            <Button
                                type="button"
                                onClick={() => setShowMap(true)}
                                className="bg-slate-700 hover:bg-slate-600 text-white border-0 px-3"
                                title="Обрати на карті"
                            >
                                🗺️
                            </Button>
                        </div>
                        {selectedPitchName && (
                            <p className="text-emerald-400 text-sm mt-1">✅ Обрано: {selectedPitchName}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Дата та час</label>
                        <input
                            type="datetime-local"
                            className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Макс. гравців</label>
                            <input
                                type="number" min="2" max="22"
                                className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                                value={maxPlayers}
                                onChange={(e) => setMaxPlayers(Number(e.target.value))}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Ціна з гравця (₴)</label>
                            <input
                                type="number" min="0" step="10"
                                className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                                value={pricePerPlayer}
                                onChange={(e) => setPricePerPlayer(Number(e.target.value))}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Мінімальний рейтинг (0-5)</label>
                        <input
                            type="number" min="0" max="5" step="0.5"
                            className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={minRating}
                            onChange={(e) => setMinRating(Number(e.target.value))}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Твоя позиція у цьому матчі</label>
                        <select
                            className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={creatorPosition}
                            onChange={(e) => setCreatorPosition(e.target.value)}
                            required
                        >
                            {POSITIONS.map(pos => (
                                <option key={pos} value={pos} className="bg-slate-950">{pos}</option>
                            ))}
                        </select>
                    </div>

                    <Button
                        type="submit"
                        className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 text-white border-0 py-6 text-lg"
                        disabled={createMutation.isPending}
                    >
                        {createMutation.isPending ? 'Створення...' : 'Створити матч'}
                    </Button>
                </form>
            </div>

            {showMap && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
                    zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
                }}>
                    <div style={{ background: '#0f172a', borderRadius: '16px', width: '100%', maxWidth: '800px', overflow: 'hidden', border: '1px solid #334155' }}>
                        <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155' }}>
                            <div>
                                <h3 style={{ margin: 0, color: '#fff', fontSize: '18px' }}>⚽ Оберіть футбольне поле</h3>
                                <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '13px' }}>
                                    {mapLoading ? 'Завантаження полів...' : `Знайдено: ${osmPitches.length} полів`}
                                </p>
                            </div>
                            <button
                                onClick={() => setShowMap(false)}
                                style={{ background: '#334155', border: 'none', color: '#fff', borderRadius: '8px', padding: '8px 14px', cursor: 'pointer' }}
                            >
                                ✕ Закрити
                            </button>
                        </div>
                        <div ref={mapRef} style={{ height: '500px', width: '100%' }} />
                    </div>
                </div>
            )}
        </>
    );
}