import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { HANACARAKA_LETTERS } from '../data/mock';
import { ChevronRight, ChevronLeft, Volume2, RotateCcw, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';

const LearnAIPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);
  const [learnedLetters, setLearnedLetters] = useState([]);
  const [inkAnimation, setInkAnimation] = useState(false);

  const letter = HANACARAKA_LETTERS[currentIndex];
  const progress = (learnedLetters.length / HANACARAKA_LETTERS.length) * 100;

  useEffect(() => {
    setInkAnimation(true);
    setShowMeaning(false);
    const timer = setTimeout(() => setInkAnimation(false), 1000);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  const markLearned = () => {
    if (!learnedLetters.includes(currentIndex)) {
      setLearnedLetters(prev => [...prev, currentIndex]);
    }
    if (currentIndex < HANACARAKA_LETTERS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const goNext = () => {
    if (currentIndex < HANACARAKA_LETTERS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAF6F1' }}>
      {/* Header */}
      <header className="w-full px-6 py-4 flex items-center justify-between" style={{ background: 'rgba(250, 246, 241, 0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #E8E0D8' }}>
        <Link to="/" className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:opacity-80" style={{ color: '#6B5B4E' }}>
          <ChevronRight size={16} className="rotate-180" /> Kembali
        </Link>
        <div className="flex items-center gap-2">
          <Sparkles size={16} style={{ color: '#C67B5C' }} />
          <span className="text-sm font-medium" style={{ color: '#3D2B1F' }}>Bimbingan AI</span>
        </div>
      </header>

      <div className="flex-1 px-6 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: '#6B5B4E' }}>Progress Belajar</span>
              <span className="text-sm font-medium" style={{ color: '#C67B5C' }}>{learnedLetters.length}/{HANACARAKA_LETTERS.length} huruf</span>
            </div>
            <Progress value={progress} className="h-3 rounded-full" style={{ background: '#E8E0D8' }} />
          </div>

          {/* Letter Grid Navigation */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {HANACARAKA_LETTERS.map((l, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-300 ${i === currentIndex ? 'scale-110 shadow-md' : 'hover:scale-105'}`}
                style={{
                  background: learnedLetters.includes(i) ? '#8B9A7B' : i === currentIndex ? '#C67B5C' : '#E8E0D8',
                  color: learnedLetters.includes(i) || i === currentIndex ? 'white' : '#6B5B4E',
                }}
              >
                {l.latin.substring(0, 2)}
              </button>
            ))}
          </div>

          {/* Main Letter Card */}
          <Card className="p-8 mb-6 text-center" style={{ background: 'white', border: '1px solid #E8E0D8', boxShadow: '0 8px 32px rgba(61, 43, 31, 0.06)' }}>
            <div className="flex items-center justify-between mb-4">
              <Badge style={{ background: 'rgba(198, 123, 92, 0.1)', color: '#C67B5C', border: 'none' }}>Level {letter.level}</Badge>
              <span className="text-sm" style={{ color: '#8B7B6E' }}>Huruf ke-{currentIndex + 1}</span>
            </div>

            {/* Aksara Display with Ink Animation */}
            <div className="relative my-8">
              <div 
                className={`text-9xl font-bold transition-all duration-1000 ${
                  inkAnimation ? 'opacity-0 scale-50 blur-sm' : 'opacity-100 scale-100 blur-0'
                }`}
                style={{ color: '#3D2B1F', fontFamily: 'serif', lineHeight: 1.2 }}
              >
                {letter.char}
              </div>
              {inkAnimation && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full animate-ping" style={{ background: 'rgba(198, 123, 92, 0.2)' }} />
                </div>
              )}
            </div>

            <h2 className="text-3xl font-bold mb-2" style={{ color: '#3D2B1F' }}>{letter.latin}</h2>
            
            {showMeaning ? (
              <div className="mt-4 p-4 rounded-xl transition-all duration-500" style={{ background: 'rgba(139, 154, 123, 0.08)' }}>
                <p className="text-lg" style={{ color: '#6B5B4E' }}>Makna: <strong style={{ color: '#3D2B1F' }}>{letter.meaning}</strong></p>
                <p className="text-sm mt-2" style={{ color: '#8B7B6E' }}>Aksara "{letter.latin}" melambangkan {letter.meaning.toLowerCase()} dalam filosofi Jawa.</p>
              </div>
            ) : (
              <Button
                variant="ghost"
                onClick={() => setShowMeaning(true)}
                className="mt-4 transition-all duration-300"
                style={{ color: '#8B9A7B' }}
              >
                <BookOpen size={16} className="mr-2" /> Lihat Makna
              </Button>
            )}
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="outline"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="h-12 px-6 rounded-lg transition-all duration-300"
              style={{ border: '1.5px solid #E8E0D8', color: '#6B5B4E' }}
            >
              <ChevronLeft size={18} className="mr-1" /> Sebelumnya
            </Button>

            <Button
              onClick={markLearned}
              className="h-12 px-8 rounded-lg font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-md flex-1 max-w-xs"
              style={{ background: learnedLetters.includes(currentIndex) ? '#8B9A7B' : '#C67B5C', color: 'white' }}
            >
              {learnedLetters.includes(currentIndex) ? (
                <><CheckCircle2 size={18} className="mr-2" /> Sudah Dipelajari</>
              ) : (
                <><Sparkles size={18} className="mr-2" /> Tandai Dipelajari</>
              )}
            </Button>

            <Button
              variant="outline"
              onClick={goNext}
              disabled={currentIndex === HANACARAKA_LETTERS.length - 1}
              className="h-12 px-6 rounded-lg transition-all duration-300"
              style={{ border: '1.5px solid #E8E0D8', color: '#6B5B4E' }}
            >
              Selanjutnya <ChevronRight size={18} className="ml-1" />
            </Button>
          </div>

          {/* AI Tips Section */}
          <Card className="mt-8 p-6" style={{ background: 'rgba(139, 154, 123, 0.06)', border: '1px solid rgba(139, 154, 123, 0.15)' }}>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(139, 154, 123, 0.15)' }}>
                <Sparkles size={18} style={{ color: '#8B9A7B' }} />
              </div>
              <div>
                <h3 className="font-semibold mb-1" style={{ color: '#3D2B1F' }}>Tips dari AI</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6B5B4E' }}>
                  Untuk mengingat huruf "{letter.latin}" ({letter.char}), coba bayangkan bentuknya seperti objek yang familiar. Latih menulis di kertas sambil mengucapkan bunyinya. Pengulangan adalah kunci!
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LearnAIPage;
