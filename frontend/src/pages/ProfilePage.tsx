import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../api/axios';

const AVATARS = [
    { seed: 'Felix', style: 'adventurer' },
    { seed: 'Aneka', style: 'adventurer-neutral' },
    { seed: 'Kiki', style: 'avataaars' },
    { seed: 'Jamari', style: 'big-ears' },
    { seed: 'Destiny', style: 'bottts' },
    { seed: 'Mia', style: 'croodles' },
    { seed: 'Luna', style: 'fun-emoji' },
    { seed: 'Zoe', style: 'icons' },
    { seed: 'Max', style: 'lorelei' },
    { seed: 'Leo', style: 'micah' },
];

const getAvatarUrl = (seed: string, style: string) =>
    `https://api.dicebear.com/7.x/${style}/svg?seed=${seed}`;

const ProfilePage: React.FC = () => {
    const { user, setUser } = useAuthStore();
    const [amount, setAmount] = useState<number>(100);
    const [showAvatarModal, setShowAvatarModal] = useState(false);
    const [tempAvatar, setTempAvatar] = useState<{ seed: string; style: string } | null>(null);
    const [avatarUrl, setAvatarUrl] = useState<string>(user?.avatarUrl || getAvatarUrl('Felix', 'adventurer'));

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data } = await api.get('/users/profile');
                if (data.data) {
                    setUser(data.data);
                    if (data.data.avatarUrl) setAvatarUrl(data.data.avatarUrl);
                }
            } catch (e) {
                console.error("Помилка завантаження профілю", e);
            }
        };
        fetchProfile();
    }, [setUser]);

    const handleReplenish = async () => {
        const currentUser = useAuthStore.getState().user;
        if (!currentUser?.id) {
            alert("Дані профілю ще не завантажені або ви не авторизовані.");
            return;
        }
        try {
            const { data } = await api.post('/payments/replenish', { amount: Number(amount) });
            if (data.success) {
                setUser({ ...useAuthStore.getState().user!, balance: data.newBalance });
                alert("Баланс успішно поповнено!");
            } else {
                alert(data.message || "Помилка поповнення");
            }
        } catch (error: any) {
            const msg = error.response?.data?.message || "Помилка з'єднання";
            alert(msg);
        }
    };

    const handleSaveAvatar = async () => {
        if (!tempAvatar) { setShowAvatarModal(false); return; }
        const newUrl = getAvatarUrl(tempAvatar.seed, tempAvatar.style);
        setAvatarUrl(newUrl);
        setShowAvatarModal(false);
        try {
            await api.put('/users/profile', { avatarUrl: newUrl });
        } catch (e) {
            console.error("Не вдалось зберегти аватар", e);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            padding: '40px 20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: '#0d1117'
        }}>
            <div style={{
                background: '#161b22',
                padding: '40px',
                borderRadius: '24px',
                border: '1px solid #30363d',
                width: '100%',
                maxWidth: '500px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                textAlign: 'center',
                color: '#fff',
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
            }}>
                {/* Аватар */}
                <div style={{ position: 'relative', display: 'inline-block', marginBottom: '20px' }}>
                    <img
                        src={avatarUrl}
                        onClick={() => setShowAvatarModal(true)}
                        style={{ width: '120px', height: '120px', borderRadius: '50%', cursor: 'pointer', border: '4px solid #30363d', transition: 'transform 0.3s' }}
                        alt="Avatar"
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    />
                </div>
                <h1 style={{ margin: '10px 0 5px', fontSize: '28px' }}>{user?.name || "Користувач"}</h1>
                <p style={{ margin: '0 0 30px', color: '#8b949e', fontSize: '16px' }}>{user?.email || "Email не вказано"}</p>

                {/* Статистика */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' }}>
                    <div style={{ background: '#0d1117', padding: '15px', borderRadius: '12px' }}>
                        <div style={{ color: '#8b949e', fontSize: '12px', textTransform: 'uppercase' }}>Рейтинг</div>
                        <div style={{ fontSize: '22px', fontWeight: 'bold', marginTop: '5px', color: '#f85149' }}>{user?.rating || "0.0"}</div>
                    </div>
                    <div style={{ background: '#0d1117', padding: '15px', borderRadius: '12px' }}>
                        <div style={{ color: '#8b949e', fontSize: '12px', textTransform: 'uppercase' }}>Рівень</div>
                        <div style={{ fontSize: '22px', fontWeight: 'bold', marginTop: '5px', color: '#3fb950' }}>{user?.level || "NEWBIE"}</div>
                    </div>
                </div>

                {/* Баланс */}
                <div style={{ background: '#0d1117', padding: '20px', borderRadius: '15px', border: '1px solid #30363d' }}>
                    <h3>Баланс: ₴{Number(user?.balance ?? 0).toFixed(0)}</h3>
                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            style={{ padding: '10px', borderRadius: '8px', border: '1px solid #30363d', background: '#161b22', color: '#fff', width: '90px', textAlign: 'center' }}
                        />
                        <button
                            onClick={handleReplenish}
                            style={{ padding: '10px 20px', cursor: 'pointer', background: '#238636', border: 'none', color: '#fff', borderRadius: '8px', fontWeight: 'bold' }}
                        >
                            Поповнити
                        </button>
                    </div>
                </div>
            </div>

            {/* Модальне вікно */}
            {showAvatarModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                    <div style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '20px', padding: '30px', maxWidth: '400px', width: '100%' }}>
                        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Оберіть аватар</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px' }}>
                            {AVATARS.map((av) => (
                                <img
                                    key={av.seed + av.style}
                                    src={getAvatarUrl(av.seed, av.style)}
                                    onClick={() => setTempAvatar(av)}
                                    style={{ width: '50px', height: '50px', borderRadius: '50%', cursor: 'pointer', border: tempAvatar?.seed === av.seed ? '3px solid #4CAF50' : '3px solid transparent' }}
                                    alt="Avatar option"
                                />
                            ))}
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginTop: '25px' }}>
                            <button onClick={() => setShowAvatarModal(false)} style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', background: '#30363d', color: '#fff', cursor: 'pointer' }}>Скасувати</button>
                            <button onClick={handleSaveAvatar} style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', background: '#4CAF50', color: '#fff', cursor: 'pointer' }}>Зберегти</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;