import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { StoreItem, BuyResponse } from '../types';
import api from '../api/axios';

export const StorePage: React.FC = () => {
    const [items, setItems] = useState<StoreItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [buyingId, setBuyingId] = useState<string | null>(null);
    const [activeCategory, setActiveCategory] = useState('Усі');

    const { user, setCoins } = useAuthStore();

    const fetchStoreItems = async () => {
        try {
            const { data: result } = await api.get('/store');
            if (result.success) {
                setItems(result.data);
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError('Помилка завантаження вітрини');
        } finally {
            setLoading(false);
        }
    };

    const handleBuyItem = async (itemId: string, itemName: string) => {
        if (!window.confirm(`Придбати "${itemName}"?`)) return;

        setBuyingId(itemId);
        try {
            const { data: result } = await api.post<BuyResponse>('/store/buy', { itemId });
            alert(`Успіх! ${result.message}`);
            if (result.remainingCoins !== undefined) setCoins(result.remainingCoins);
        } catch (err: any) {
            const msg = err.response?.data?.message || 'Не вдалося виконати покупку';
            alert(`Помилка: ${msg}`);
        } finally {
            setBuyingId(null);
        }
    };

    useEffect(() => { fetchStoreItems(); }, []);

    const categories = ['Усі', ...Array.from(new Set(items.map(i => i.itemType)))];
    const filteredItems = activeCategory === 'Усі' ? items : items.filter(i => i.itemType === activeCategory);

    if (loading) return <div className="text-center p-20 text-white text-xl">Завантаження магазину...</div>;
    if (error) return <div className="text-red-500 text-center p-20">{error}</div>;

    return (
        <div className="max-w-6xl mx-auto p-6 bg-[#0d1117] min-h-screen">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-white">Ігровий Магазин</h1>
                <div className="flex items-center gap-2 px-4 py-2 bg-[#161b22] border border-gray-700 rounded-full">
                    <span className="text-yellow-400 text-xl">🪙</span>
                    <span className="font-bold text-white text-lg">{Number(user?.coins ?? 0).toFixed(0)}</span>
                    <span className="text-gray-400 text-sm">монет</span>
                </div>
            </div>

            <div className="flex justify-center gap-4 mb-10">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-6 py-2 rounded-full transition ${activeCategory === cat ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredItems.map((item) => (
                    <div key={item.id} className="bg-[#161b22] border border-gray-700 rounded-2xl overflow-hidden hover:border-blue-500 transition-all duration-300">
                        <div className="h-56 w-full overflow-hidden bg-gray-900">
                            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-3">
                                <h2 className="text-xl font-bold text-white">{item.name}</h2>
                                <span className="bg-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full uppercase tracking-wider">{item.itemType}</span>
                            </div>
                            <p className="text-gray-400 text-sm mb-6 h-12">{item.description}</p>

                            <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                                <div className="text-yellow-400 font-bold text-xl flex items-center gap-1">
                                    {item.priceCoins} 🪙
                                </div>
                                <button
                                    disabled={buyingId === item.id}
                                    onClick={() => handleBuyItem(item.id, item.name)}
                                    className={`px-6 py-2 rounded-xl font-bold transition ${buyingId === item.id ? 'bg-gray-600 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white'}`}
                                >
                                    {buyingId === item.id ? 'Обробка...' : 'Купити'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredItems.length === 0 && (
                <div className="text-center text-gray-500 mt-20">У цій категорії поки немає товарів.</div>
            )}
        </div>
    );
};