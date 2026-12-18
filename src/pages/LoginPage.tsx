import { useState, type FormEvent } from 'react';
import { AlertCircle, LogIn, Sparkles } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: string } | null)?.from || '/watchlist';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError('Email dan password wajib diisi.');
      return;
    }

    try {
      login({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal masuk.');
    }
  };

  const handleDemoLogin = () => {
    setError(null);
    login({ email: 'jotaro@speedwagon.org', password: 'starplatinum' });
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-16">
      <div className="bg-[#161412] border border-stone-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-3 text-center">
          <img
            src="/images/auth.banner.jpg"
            alt="Speedwagon Foundation Emblem"
            className="w-20 h-20 rounded-xl mx-auto object-cover border border-stone-700"
          />
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-extrabold text-[#F5F0E6]">
              Masuk ke Arsip
            </h1>
            <p className="text-xs text-stone-400">
              Akses Watchlist pribadi Speedwagon Foundation kamu.
            </p>
          </div>
        </div>

        {error && (
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-red-950/50 border border-red-900/70 text-xs text-red-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-xs font-medium text-stone-300">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jotaro@speedwagon.org"
              className="w-full px-3.5 py-2.5 bg-[#0D0C0B] border border-stone-800 rounded-lg text-sm text-[#F5F0E6] placeholder:text-stone-600 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-xs font-medium text-stone-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 bg-[#0D0C0B] border border-stone-800 rounded-lg text-sm text-[#F5F0E6] placeholder:text-stone-600 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            <LogIn className="w-4 h-4" />
            <span>Masuk</span>
          </Button>
        </form>

        <div className="pt-4 border-t border-stone-800 space-y-3">
          <Button
            type="button"
            variant="outline"
            size="md"
            className="w-full"
            onClick={handleDemoLogin}
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Masuk Cepat (Akun Demo Jotaro)</span>
          </Button>

          <p className="text-center text-xs text-stone-400">
            Belum punya akun?{' '}
            <Link to="/register" className="text-[#D4AF37] hover:underline font-medium">
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
