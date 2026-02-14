import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { BookOpen, Gamepad2, Sparkles, ChevronRight, Globe, Users, Trophy, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setTimeout(() => setFadeIn(true), 100);
  }, []);

  useEffect(() => {
    setFadeIn(false);
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, [step]);

  const renderHero = () => (
    <div className={`transition-all duration-700 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="w-full px-6 py-4 flex items-center justify-between" style={{ background: 'rgba(250, 246, 241, 0.8)', backdropFilter: 'blur(12px)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #C67B5C, #D4A574)' }}>
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="font-bold text-xl" style={{ color: '#3D2B1F', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Caraka</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate('/login')} className="text-sm font-medium" style={{ color: '#6B5B4E' }}>Masuk</Button>
            <Button onClick={() => navigate('/register')} className="text-sm font-medium" style={{ background: '#C67B5C', color: 'white' }}>Daftar</Button>
          </div>
        </header>

        {/* Hero Content */}
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8" style={{ background: 'rgba(198, 123, 92, 0.1)', border: '1px solid rgba(198, 123, 92, 0.2)' }}>
              <Sparkles size={16} style={{ color: '#C67B5C' }} />
              <span className="text-sm font-medium" style={{ color: '#C67B5C' }}>Interactive Cultural Learning Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: '#3D2B1F', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Belajar Aksara Jawa
              <br />
              <span style={{ color: '#C67B5C' }}>Dengan Cara Modern</span>
            </h1>
            
            <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed" style={{ color: '#6B5B4E' }}>
              Pelajari keindahan Hanacaraka melalui permainan interaktif, tantangan seru, dan bimbingan AI. Lestarikan budaya dengan teknologi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setStep(1)} 
                className="group text-lg px-8 py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ background: '#C67B5C', color: 'white' }}
              >
                <BookOpen size={20} className="mr-2" />
                Ingin Tau Saja?
                <ChevronRight size={18} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              
              <Button 
                onClick={() => setStep(2)}
                className="group text-lg px-8 py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ background: '#3D2B1F', color: '#FAF6F1' }}
              >
                <Gamepad2 size={20} className="mr-2" />
                Ingin Belajar Lebih Lanjut?
                <ChevronRight size={18} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="px-6 py-12" style={{ background: 'rgba(232, 224, 216, 0.3)' }}>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Globe, label: 'Aksara Dipelajari', value: '20+' },
              { icon: Users, label: 'Pelajar Aktif', value: '1,200+' },
              { icon: Trophy, label: 'Tantangan Selesai', value: '5,000+' },
              { icon: Gamepad2, label: 'Mini Games', value: '10+' },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-110" style={{ background: 'rgba(198, 123, 92, 0.1)' }}>
                  <stat.icon size={24} style={{ color: '#C67B5C' }} />
                </div>
                <div className="text-2xl font-bold" style={{ color: '#3D2B1F' }}>{stat.value}</div>
                <div className="text-sm" style={{ color: '#8B7B6E' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="px-6 py-8" style={{ background: '#3D2B1F' }}>
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#C67B5C' }}>
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="font-semibold text-sm" style={{ color: '#FAF6F1' }}>Caraka Platform</span>
            </div>
            <p className="text-sm" style={{ color: '#A89B8C' }}>© 2025 Caraka. Lestarikan budaya, cintai aksara.</p>
          </div>
        </footer>
      </div>
    </div>
  );

  const renderInfoPage = () => (
    <div className={`transition-all duration-700 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      <div className="min-h-screen flex flex-col" style={{ background: '#FAF6F1' }}>
        <header className="w-full px-6 py-4 flex items-center justify-between" style={{ background: 'rgba(250, 246, 241, 0.9)', backdropFilter: 'blur(12px)' }}>
          <button onClick={() => setStep(0)} className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:opacity-80" style={{ color: '#6B5B4E' }}>
            <ChevronRight size={16} className="rotate-180" /> Kembali
          </button>
        </header>
        
        <div className="flex-1 px-6 py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#3D2B1F' }}>Tentang Hanacaraka</h2>
            <p className="text-lg mb-8" style={{ color: '#6B5B4E' }}>Aksara Jawa atau Hanacaraka adalah sistem tulisan tradisional Jawa yang memiliki sejarah panjang dan kaya makna.</p>
            
            <div className="grid gap-6">
              {[
                { title: 'Sejarah Aksara', desc: 'Hanacaraka berasal dari aksara Brahmi India dan telah berkembang di Jawa sejak abad ke-8. Setiap huruf memiliki filosofi mendalam yang terkait dengan kehidupan.' },
                { title: '20 Huruf Dasar', desc: 'Ha Na Ca Ra Ka - Da Ta Sa Wa La - Pa Dha Ja Ya Nya - Ma Ga Ba Tha Nga. Setiap huruf membentuk cerita legenda Ajisaka.' },
                { title: 'Filosofi Mendalam', desc: 'Setiap huruf Hanacaraka mengandung ajaran tentang kehidupan, dari kesetiaan hingga pengorbanan, membentuk karakter bangsa Jawa.' },
                { title: 'Warisan Budaya', desc: 'UNESCO mengakui aksara Jawa sebagai warisan budaya dunia. Melestarikannya adalah tanggung jawab generasi muda.' },
              ].map((item, i) => (
                <Card key={i} className="p-6 transition-all duration-300 hover:shadow-md" style={{ background: 'white', border: '1px solid #E8E0D8' }}>
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#3D2B1F' }}>{item.title}</h3>
                  <p className="leading-relaxed" style={{ color: '#6B5B4E' }}>{item.desc}</p>
                </Card>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Button 
                onClick={() => setStep(2)}
                className="text-lg px-8 py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                style={{ background: '#C67B5C', color: 'white' }}
              >
                Mulai Belajar Sekarang
                <ArrowRight size={20} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLearnMore = () => (
    <div className={`transition-all duration-700 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      <div className="min-h-screen flex flex-col" style={{ background: '#FAF6F1' }}>
        <header className="w-full px-6 py-4 flex items-center justify-between" style={{ background: 'rgba(250, 246, 241, 0.9)', backdropFilter: 'blur(12px)' }}>
          <button onClick={() => setStep(0)} className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:opacity-80" style={{ color: '#6B5B4E' }}>
            <ChevronRight size={16} className="rotate-180" /> Kembali
          </button>
        </header>
        
        <div className="flex-1 flex items-center justify-center px-6 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#3D2B1F' }}>Pilih Cara Belajarmu</h2>
            <p className="text-lg mb-12" style={{ color: '#6B5B4E' }}>Dua jalur menarik untuk menguasai aksara Jawa</p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card 
                className="group p-8 cursor-pointer transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
                style={{ background: 'white', border: '2px solid #E8E0D8' }}
                onClick={() => navigate('/learn-ai')}
              >
                <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center transition-transform duration-500 group-hover:scale-110" style={{ background: 'linear-gradient(135deg, rgba(139, 154, 123, 0.2), rgba(139, 154, 123, 0.1))' }}>
                  <BookOpen size={32} style={{ color: '#8B9A7B' }} />
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ color: '#3D2B1F' }}>Belajar dengan AI</h3>
                <p className="mb-6 leading-relaxed" style={{ color: '#6B5B4E' }}>Pelajari Hanacaraka Jogja dengan bimbingan kecerdasan buatan. Interaktif, personal, dan menyenangkan.</p>
                <div className="inline-flex items-center gap-2 font-semibold transition-all duration-300 group-hover:gap-3" style={{ color: '#8B9A7B' }}>
                  Mulai Belajar <ArrowRight size={18} />
                </div>
              </Card>

              <Card 
                className="group p-8 cursor-pointer transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
                style={{ background: 'white', border: '2px solid #E8E0D8' }}
                onClick={() => navigate('/login')}
              >
                <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center transition-transform duration-500 group-hover:scale-110" style={{ background: 'linear-gradient(135deg, rgba(198, 123, 92, 0.2), rgba(198, 123, 92, 0.1))' }}>
                  <Gamepad2 size={32} style={{ color: '#C67B5C' }} />
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ color: '#3D2B1F' }}>Game Interaktif</h3>
                <p className="mb-6 leading-relaxed" style={{ color: '#6B5B4E' }}>Masuk ke dunia game aksara Jawa. Kumpulkan XP, naik level, dan bersaing dengan teman-teman!</p>
                <div className="inline-flex items-center gap-2 font-semibold transition-all duration-300 group-hover:gap-3" style={{ color: '#C67B5C' }}>
                  Main Sekarang <ArrowRight size={18} />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ background: '#FAF6F1', minHeight: '100vh' }}>
      {step === 0 && renderHero()}
      {step === 1 && renderInfoPage()}
      {step === 2 && renderLearnMore()}
    </div>
  );
};

export default LandingPage;
