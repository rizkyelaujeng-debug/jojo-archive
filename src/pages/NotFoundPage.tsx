import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
      <Badge tone="crimson">404 — To Be Continued</Badge>
      <div className="space-y-2">
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#D4AF37]">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm text-stone-400 leading-relaxed">
          Sepertinya jalur ini terhapus oleh King Crimson. Kembali ke halaman utama untuk
          melanjutkan penjelajahan arsip Joestar.
        </p>
      </div>
      <Link to="/">
        <Button variant="primary" size="lg">
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Chronicles</span>
        </Button>
      </Link>
    </div>
  );
}
