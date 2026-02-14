import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { GraduationCap, Users, ChevronRight, UserPlus } from 'lucide-react';
import { toast } from 'sonner';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('siswa');
  const [loading, setLoading] = useState(false);
  
  const [studentForm, setStudentForm] = useState({
    nama: '', email: '', sekolah: '', kelas: '', noHp: '', password: ''
  });
  
  const [teacherForm, setTeacherForm] = useState({
    nama: '', bidang: '', sekolah: '', noHp: '', email: '', password: ''
  });

  const handleStudentChange = (field, value) => {
    setStudentForm(prev => ({ ...prev, [field]: value }));
  };

  const handleTeacherChange = (field, value) => {
    setTeacherForm(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const form = role === 'siswa' ? studentForm : teacherForm;
    const requiredFields = role === 'siswa' 
      ? ['nama', 'email', 'sekolah', 'kelas', 'noHp', 'password']
      : ['nama', 'bidang', 'sekolah', 'noHp', 'email', 'password'];
    
    const emptyField = requiredFields.find(f => !form[f]);
    if (emptyField) {
      toast.error('Mohon isi semua field');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      // Save to localStorage
      const users = JSON.parse(localStorage.getItem('caraka_users') || '[]');
      const newUser = {
        ...form,
        name: form.nama,
        role,
        id: `${role}-${Date.now()}`,
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      localStorage.setItem('caraka_users', JSON.stringify(users));
      
      toast.success('Registrasi berhasil! Silakan login.');
      setLoading(false);
      navigate('/login');
    }, 800);
  };

  const inputStyle = { border: '1.5px solid #E8E0D8', background: '#FDFCFA' };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAF6F1' }}>
      <header className="w-full px-6 py-4 flex items-center" style={{ background: 'rgba(250, 246, 241, 0.9)', backdropFilter: 'blur(12px)' }}>
        <Link to="/" className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:opacity-80" style={{ color: '#6B5B4E' }}>
          <ChevronRight size={16} className="rotate-180" /> Kembali ke Beranda
        </Link>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <Card className="w-full max-w-lg p-8" style={{ background: 'white', border: '1px solid #E8E0D8', boxShadow: '0 8px 32px rgba(61, 43, 31, 0.06)' }}>
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #C67B5C, #D4A574)' }}>
              <UserPlus size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold" style={{ color: '#3D2B1F' }}>Daftar Akun Baru</h1>
            <p className="text-sm mt-2" style={{ color: '#8B7B6E' }}>Mulai petualangan belajar aksara Jawa</p>
          </div>

          <Tabs value={role} onValueChange={setRole} className="w-full">
            <TabsList className="w-full h-12 rounded-lg p-1 mb-6" style={{ background: '#F0EBE5' }}>
              <TabsTrigger value="siswa" className="flex-1 h-10 rounded-md font-medium text-sm data-[state=active]:shadow-sm transition-all duration-300" style={{ color: role === 'siswa' ? '#3D2B1F' : '#8B7B6E' }}>
                <GraduationCap size={16} className="mr-2" /> Siswa
              </TabsTrigger>
              <TabsTrigger value="guru" className="flex-1 h-10 rounded-md font-medium text-sm data-[state=active]:shadow-sm transition-all duration-300" style={{ color: role === 'guru' ? '#3D2B1F' : '#8B7B6E' }}>
                <Users size={16} className="mr-2" /> Guru
              </TabsTrigger>
            </TabsList>

            <TabsContent value="siswa">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Nama Lengkap</Label>
                  <Input placeholder="Masukkan nama lengkap" value={studentForm.nama} onChange={(e) => handleStudentChange('nama', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Email</Label>
                  <Input type="email" placeholder="email@contoh.com" value={studentForm.email} onChange={(e) => handleStudentChange('email', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Sekolah</Label>
                    <Input placeholder="Nama sekolah" value={studentForm.sekolah} onChange={(e) => handleStudentChange('sekolah', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Kelas</Label>
                    <Input placeholder="Contoh: XI IPA 2" value={studentForm.kelas} onChange={(e) => handleStudentChange('kelas', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>No. HP</Label>
                    <Input type="tel" placeholder="08xxxxxxxxxx" value={studentForm.noHp} onChange={(e) => handleStudentChange('noHp', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Password</Label>
                    <Input type="password" placeholder="Min. 6 karakter" value={studentForm.password} onChange={(e) => handleStudentChange('password', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                  </div>
                </div>
                <Button type="submit" disabled={loading} className="w-full h-12 rounded-lg text-base font-semibold mt-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-md" style={{ background: '#C67B5C', color: 'white' }}>
                  {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Daftar sebagai Siswa'}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="guru">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Nama Lengkap</Label>
                  <Input placeholder="Masukkan nama lengkap" value={teacherForm.nama} onChange={(e) => handleTeacherChange('nama', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Bidang</Label>
                    <Input placeholder="Contoh: Bahasa Jawa" value={teacherForm.bidang} onChange={(e) => handleTeacherChange('bidang', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Sekolah</Label>
                    <Input placeholder="Nama sekolah" value={teacherForm.sekolah} onChange={(e) => handleTeacherChange('sekolah', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>No. HP</Label>
                    <Input type="tel" placeholder="08xxxxxxxxxx" value={teacherForm.noHp} onChange={(e) => handleTeacherChange('noHp', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Email</Label>
                    <Input type="email" placeholder="email@contoh.com" value={teacherForm.email} onChange={(e) => handleTeacherChange('email', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Password</Label>
                  <Input type="password" placeholder="Min. 6 karakter" value={teacherForm.password} onChange={(e) => handleTeacherChange('password', e.target.value)} className="h-11 rounded-lg" style={inputStyle} />
                </div>
                <Button type="submit" disabled={loading} className="w-full h-12 rounded-lg text-base font-semibold mt-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-md" style={{ background: '#8B9A7B', color: 'white' }}>
                  {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Daftar sebagai Guru'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center">
            <p className="text-sm" style={{ color: '#8B7B6E' }}>
              Sudah punya akun?{' '}
              <Link to="/login" className="font-semibold transition-colors duration-300 hover:opacity-80" style={{ color: '#C67B5C' }}>
                Masuk di sini
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RegisterPage;
