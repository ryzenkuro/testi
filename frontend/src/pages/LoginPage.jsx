import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';
import { Eye, EyeOff, LogIn, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Mohon isi semua field');
      return;
    }
    setLoading(true);
    
    // Mock login - check localStorage for registered users
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('caraka_users') || '[]');
      const user = users.find(u => u.email === email);
      
      if (user && user.password === password) {
        localStorage.setItem('caraka_current_user', JSON.stringify(user));
        toast.success(`Selamat datang, ${user.name}!`);
        if (user.role === 'siswa') {
          navigate('/student-dashboard');
        } else {
          navigate('/teacher-dashboard');
        }
      } else if (!user) {
        // Demo: auto-login with mock data
        if (email === 'siswa@demo.com') {
          localStorage.setItem('caraka_current_user', JSON.stringify({ name: 'Aisya Putri', email: 'siswa@demo.com', role: 'siswa' }));
          toast.success('Selamat datang, Aisya Putri!');
          navigate('/student-dashboard');
        } else if (email === 'guru@demo.com') {
          localStorage.setItem('caraka_current_user', JSON.stringify({ name: 'Pak Surya Dharma', email: 'guru@demo.com', role: 'guru' }));
          toast.success('Selamat datang, Pak Surya!');
          navigate('/teacher-dashboard');
        } else {
          toast.error('Email atau password salah');
        }
      } else {
        toast.error('Email atau password salah');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAF6F1' }}>
      <header className="w-full px-6 py-4 flex items-center" style={{ background: 'rgba(250, 246, 241, 0.9)', backdropFilter: 'blur(12px)' }}>
        <Link to="/" className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:opacity-80" style={{ color: '#6B5B4E' }}>
          <ChevronRight size={16} className="rotate-180" /> Kembali ke Beranda
        </Link>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <Card className="w-full max-w-md p-8" style={{ background: 'white', border: '1px solid #E8E0D8', boxShadow: '0 8px 32px rgba(61, 43, 31, 0.06)' }}>
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #C67B5C, #D4A574)' }}>
              <span className="text-white font-bold text-2xl">C</span>
            </div>
            <h1 className="text-2xl font-bold" style={{ color: '#3D2B1F' }}>Masuk ke Caraka</h1>
            <p className="text-sm mt-2" style={{ color: '#8B7B6E' }}>Lanjutkan petualangan aksaramu</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Email</Label>
              <Input
                type="email"
                placeholder="email@contoh.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 rounded-lg transition-all duration-300"
                style={{ border: '1.5px solid #E8E0D8', background: '#FDFCFA' }}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Password</Label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 rounded-lg pr-12 transition-all duration-300"
                  style={{ border: '1.5px solid #E8E0D8', background: '#FDFCFA' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors duration-300"
                  style={{ color: '#8B7B6E' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-lg text-base font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-md"
              style={{ background: '#C67B5C', color: 'white' }}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><LogIn size={18} className="mr-2" /> Masuk</>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm" style={{ color: '#8B7B6E' }}>
              Belum punya akun?{' '}
              <Link to="/register" className="font-semibold transition-colors duration-300 hover:opacity-80" style={{ color: '#C67B5C' }}>
                Daftar Sekarang
              </Link>
            </p>
          </div>

          <div className="mt-6 pt-6" style={{ borderTop: '1px solid #E8E0D8' }}>
            <p className="text-xs text-center mb-3" style={{ color: '#A89B8C' }}>Demo akun:</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => { setEmail('siswa@demo.com'); setPassword('demo123'); }}
                className="p-3 rounded-lg text-xs font-medium text-center transition-all duration-300 hover:shadow-sm"
                style={{ background: 'rgba(198, 123, 92, 0.08)', color: '#C67B5C', border: '1px solid rgba(198, 123, 92, 0.15)' }}
              >
                Masuk sebagai Siswa
              </button>
              <button
                onClick={() => { setEmail('guru@demo.com'); setPassword('demo123'); }}
                className="p-3 rounded-lg text-xs font-medium text-center transition-all duration-300 hover:shadow-sm"
                style={{ background: 'rgba(139, 154, 123, 0.08)', color: '#8B9A7B', border: '1px solid rgba(139, 154, 123, 0.15)' }}
              >
                Masuk sebagai Guru
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
