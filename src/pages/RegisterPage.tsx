import { useState, type FormEvent } from 'react';
import { AlertCircle, UserPlus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [standName, setStandName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || password.length < 6) {
      setError('Nama, email, dan password (minimal 6 karakter) wajib diisi.');
      return;
    }

    try {
      register({ name, email, password, standName });
      navigate('/watchlist', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mendaftar.');
    }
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
              Daftar Akun Baru
            </h1>
            <p className="text-xs text-stone-400">
              Buat profil Stand User untuk menyimpan Watchlist JoJo kamu.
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
            <label htmlFor="name" className="block text-xs font-medium text-stone-300">
              Nama Lengkap
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Giorno Giovanna"
              className="w-full px-3.5 py-2.5 bg-[#0D0C0B] border border-stone-800 rounded-lg text-sm text-[#F5F0E6] placeholder:text-stone-600 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="stand" className="block text-xs font-medium text-stone-300">
              Nama Stand (Opsional)
            </label>
            <input
              id="stand"
              type="text"
              value={standName}
              onChange={(e) => setStandName(e.target.value)}
              placeholder="Gold Experience"
              className="w-full px-3.5 py-2.5 bg-[#0D0C0B] border border-stone-800 rounded-lg text-sm text-[#F5F0E6] placeholder:text-stone-600 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-email" className="block text-xs font-medium text-stone-300">
              Email
            </label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="giorno@passione.it"
              className="w-full px-3.5 py-2.5 bg-[#0D0C0B] border border-stone-800 rounded-lg text-sm text-[#F5F0E6] placeholder:text-stone-600 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-password" className="block text-xs font-medium text-stone-300">
              Password (min. 6 karakter)
            </label>
            <input
              id="reg-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 bg-[#0D0C0B] border border-stone-800 rounded-lg text-sm text-[#F5F0E6] placeholder:text-stone-600 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            <UserPlus className="w-4 h-4" />
            <span>Daftar Sekarang</span>
          </Button>
        </form>

        <p className="text-center text-xs text-stone-400 pt-2 border-t border-stone-800">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-[#D4AF37] hover:underline font-medium">
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
