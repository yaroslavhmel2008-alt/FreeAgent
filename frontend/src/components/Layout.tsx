import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { logout } from '../api/auth';
import { Button } from '@/components/ui/button';

export default function Layout() {
    const { clearAuth, refreshToken, user } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            if (refreshToken) {
                await logout(refreshToken);
            }
        } catch (error) {
            console.error('Помилка при виході:', error);
        } finally {
            clearAuth();
            navigate('/login');
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-50">
            <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
                <div className="font-black text-2xl tracking-tight text-emerald-400">
                    FREE<span className="text-white">AGENT</span>
                </div>
                <div className="flex gap-6 items-center">
                    <Link to="/matches" className="text-slate-300 hover:text-emerald-400 transition-colors font-medium">Матчі</Link>
                    <Link to="/my-matches" className="text-slate-300 hover:text-emerald-400 transition-colors font-medium">Мої матчі</Link>
                    <Link to="/created-matches" className="text-slate-300 hover:text-emerald-400 transition-colors font-medium">Створені мною</Link>
                    <Link to="/quests" className="text-slate-300 hover:text-emerald-400 transition-colors font-medium">Квести</Link>
                    <Link to="/store" className="text-slate-300 hover:text-emerald-400 transition-colors font-medium">Магазин</Link>
                    {user?.role === 'admin' && (
                        <Link to="/admin" className="text-red-400 hover:text-red-300 font-medium">Адмін</Link>
                    )}

                    {/* Баланс в гривнях */}
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 rounded-full border border-slate-700">
                        <span className="text-green-400 font-bold">₴</span>
                        <span className="font-bold text-white">
                            {user?.balance !== undefined ? Number(user.balance).toFixed(0) : '0'}
                        </span>
                    </div>

                    <Link to="/profile" className="text-slate-300 hover:text-emerald-400 transition-colors font-medium">Профіль</Link>
                    <Button
                        variant="outline"
                        className="bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                        onClick={handleLogout}
                    >
                        Вийти
                    </Button>
                </div>
            </nav>

            <main className="p-6 max-w-7xl mx-auto">
                <Outlet />
            </main>
        </div>
    );
}