// Mock data for Caraka - Interactive Cultural Learning Platform

export const RANKS = [
  { id: 1, name: 'Jajar', minXP: 0, icon: '🌱', color: '#8B9A7B' },
  { id: 2, name: 'Magang', minXP: 100, icon: '📜', color: '#A3B18A' },
  { id: 3, name: 'Bekel Anom', minXP: 300, icon: '⚔️', color: '#B5C99A' },
  { id: 4, name: 'Bekel Sepuh', minXP: 600, icon: '🛡️', color: '#C67B5C' },
  { id: 5, name: 'Lurah', minXP: 1000, icon: '🏘️', color: '#D4A574' },
  { id: 6, name: 'Penewu', minXP: 1500, icon: '📋', color: '#DDA15E' },
  { id: 7, name: 'Wedono', minXP: 2200, icon: '🏛️', color: '#BC6C25' },
  { id: 8, name: 'Riya Bupati', minXP: 3000, icon: '👑', color: '#9B2226' },
  { id: 9, name: 'Bupati Anom', minXP: 4000, icon: '🎖️', color: '#AE2012' },
  { id: 10, name: 'Bupati Sepuh', minXP: 5200, icon: '🏅', color: '#BB3E03' },
  { id: 11, name: 'Bupati', minXP: 6500, icon: '🎗️', color: '#CA6702' },
  { id: 12, name: 'Kliwon', minXP: 8000, icon: '⭐', color: '#E9D8A6' },
  { id: 13, name: 'Bupati Nayoko', minXP: 10000, icon: '🌟', color: '#EE9B00' },
  { id: 14, name: 'Pangeran Sentana (KPH)', minXP: 13000, icon: '👑', color: '#FFD700' },
];

export const PROVINCES = [
  'DI Yogyakarta', 'Jawa Tengah', 'Jawa Timur', 'Jawa Barat', 'DKI Jakarta', 'Bali'
];

export const HANACARAKA_LETTERS = [
  { char: 'ꦲ', latin: 'Ha', meaning: 'Ada/Hidup', level: 1 },
  { char: 'ꦤ', latin: 'Na', meaning: 'Nabi/Utusan', level: 1 },
  { char: 'ꦕ', latin: 'Ca', meaning: 'Cahaya', level: 1 },
  { char: 'ꦫ', latin: 'Ra', meaning: 'Rasa', level: 1 },
  { char: 'ꦏ', latin: 'Ka', meaning: 'Kekuatan', level: 2 },
  { char: 'ꦢ', latin: 'Da', meaning: 'Daya', level: 2 },
  { char: 'ꦠ', latin: 'Ta', meaning: 'Tekad', level: 2 },
  { char: 'ꦱ', latin: 'Sa', meaning: 'Semangat', level: 2 },
  { char: 'ꦮ', latin: 'Wa', meaning: 'Wujud', level: 3 },
  { char: 'ꦭ', latin: 'La', meaning: 'Laku', level: 3 },
  { char: 'ꦥ', latin: 'Pa', meaning: 'Panggilan', level: 3 },
  { char: 'ꦝ', latin: 'Dha', meaning: 'Dhawuh', level: 3 },
  { char: 'ꦗ', latin: 'Ja', meaning: 'Jaya', level: 4 },
  { char: 'ꦪ', latin: 'Ya', meaning: 'Yakin', level: 4 },
  { char: 'ꦚ', latin: 'Nya', meaning: 'Nyata', level: 4 },
  { char: 'ꦩ', latin: 'Ma', meaning: 'Mulia', level: 4 },
  { char: 'ꦒ', latin: 'Ga', meaning: 'Gagah', level: 5 },
  { char: 'ꦧ', latin: 'Ba', meaning: 'Bahagia', level: 5 },
  { char: 'ꦛ', latin: 'Tha', meaning: 'Thayyib', level: 5 },
  { char: 'ꦔ', latin: 'Nga', meaning: 'Ngalah', level: 5 },
];

export const MOCK_CURRENT_USER_STUDENT = {
  id: 'student-1',
  name: 'Aisya Putri',
  email: 'aisya@example.com',
  role: 'siswa',
  sekolah: 'SMA Negeri 1 Yogyakarta',
  kelas: 'XI IPA 2',
  province: 'DI Yogyakarta',
  xp: 1250,
  level: 5,
  levelTitle: 'Penjelajah Aksara',
  rank: RANKS[4], // Lurah
  lettersLearned: 12,
  gamesPlayed: 45,
  streakDays: 7,
  badges: [
    { id: 1, name: 'Pemula Aksara', description: 'Pelajari huruf pertama', icon: 'scroll', earned: true },
    { id: 2, name: 'Rajin Belajar', description: '7 hari berturut-turut', icon: 'flame', earned: true },
    { id: 3, name: 'Penakluk Quiz', description: 'Skor sempurna 5x', icon: 'trophy', earned: true },
    { id: 4, name: 'Sang Penantang', description: 'Tantang 10 teman', icon: 'swords', earned: true },
    { id: 5, name: 'Master Hanacaraka', description: 'Pelajari semua huruf', icon: 'crown', earned: false },
    { id: 6, name: 'Legenda', description: 'Capai level 20', icon: 'star', earned: false },
  ],
};

export const MOCK_CURRENT_USER_TEACHER = {
  id: 'teacher-1',
  name: 'Pak Surya Dharma',
  email: 'surya@example.com',
  role: 'guru',
  bidang: 'Bahasa Jawa',
  sekolah: 'SMA Negeri 1 Yogyakarta',
  totalStudents: 35,
  activeStudents: 28,
};

export const MOCK_DAILY_QUESTS = [
  { id: 1, title: 'Pelajari 1 huruf baru', description: 'Buka dan pelajari aksara baru', xpReward: 25, completed: false, icon: 'book-open' },
  { id: 2, title: 'Selesaikan 1 mini game', description: 'Mainkan game tebak aksara', xpReward: 30, completed: true, icon: 'gamepad-2' },
  { id: 3, title: 'Tantang 1 teman', description: 'Kirim tantangan ke temanmu', xpReward: 20, completed: false, icon: 'swords' },
];

export const MOCK_LEADERBOARD_GLOBAL = [
  { rank: 1, name: 'Raden Wijaya', xp: 13500, province: 'DI Yogyakarta', rankTitle: 'Pangeran Sentana (KPH)', avatar: 'RW' },
  { rank: 2, name: 'Sri Maharani', xp: 11200, province: 'Jawa Tengah', rankTitle: 'Bupati Nayoko', avatar: 'SM' },
  { rank: 3, name: 'Arjuna Prasetya', xp: 9800, province: 'Jawa Timur', rankTitle: 'Kliwon', avatar: 'AP' },
  { rank: 4, name: 'Dewi Sartika', xp: 8200, province: 'DI Yogyakarta', rankTitle: 'Kliwon', avatar: 'DS' },
  { rank: 5, name: 'Aisya Putri', xp: 1250, province: 'DI Yogyakarta', rankTitle: 'Lurah', avatar: 'AP', isCurrentUser: true },
  { rank: 6, name: 'Bagus Wicaksono', xp: 6700, province: 'Jawa Tengah', rankTitle: 'Bupati', avatar: 'BW' },
  { rank: 7, name: 'Citra Lestari', xp: 5500, province: 'Jawa Barat', rankTitle: 'Bupati Sepuh', avatar: 'CL' },
  { rank: 8, name: 'Dimas Putra', xp: 4100, province: 'DKI Jakarta', rankTitle: 'Bupati Anom', avatar: 'DP' },
  { rank: 9, name: 'Endang Sari', xp: 3200, province: 'Bali', rankTitle: 'Riya Bupati', avatar: 'ES' },
  { rank: 10, name: 'Fajar Ramadhan', xp: 2400, province: 'Jawa Timur', rankTitle: 'Wedono', avatar: 'FR' },
];

export const MOCK_LEADERBOARD_PROVINCE = [
  { rank: 1, name: 'Raden Wijaya', xp: 13500, province: 'DI Yogyakarta', rankTitle: 'Pangeran Sentana (KPH)', avatar: 'RW' },
  { rank: 2, name: 'Dewi Sartika', xp: 8200, province: 'DI Yogyakarta', rankTitle: 'Kliwon', avatar: 'DS' },
  { rank: 3, name: 'Aisya Putri', xp: 1250, province: 'DI Yogyakarta', rankTitle: 'Lurah', avatar: 'AP', isCurrentUser: true },
  { rank: 4, name: 'Gunawan Saputra', xp: 950, province: 'DI Yogyakarta', rankTitle: 'Penewu', avatar: 'GS' },
  { rank: 5, name: 'Hesti Wulandari', xp: 780, province: 'DI Yogyakarta', rankTitle: 'Lurah', avatar: 'HW' },
];

export const MOCK_TEACHER_STUDENTS = [
  { id: 1, name: 'Aisya Putri', kelas: 'XI IPA 2', xp: 1250, level: 5, lettersLearned: 12, lastActive: '2 jam lalu', progress: 60 },
  { id: 2, name: 'Budi Santoso', kelas: 'XI IPA 2', xp: 980, level: 4, lettersLearned: 10, lastActive: '1 hari lalu', progress: 50 },
  { id: 3, name: 'Citra Dewi', kelas: 'XI IPA 1', xp: 1500, level: 6, lettersLearned: 15, lastActive: '30 menit lalu', progress: 75 },
  { id: 4, name: 'Doni Prabowo', kelas: 'XI IPS 1', xp: 450, level: 2, lettersLearned: 5, lastActive: '3 hari lalu', progress: 25 },
  { id: 5, name: 'Eka Fitriani', kelas: 'XI IPA 2', xp: 2100, level: 7, lettersLearned: 18, lastActive: '1 jam lalu', progress: 90 },
  { id: 6, name: 'Farhan Rizky', kelas: 'XI IPS 1', xp: 320, level: 2, lettersLearned: 4, lastActive: '5 hari lalu', progress: 20 },
  { id: 7, name: 'Gita Puspita', kelas: 'XI IPA 1', xp: 1800, level: 6, lettersLearned: 16, lastActive: '4 jam lalu', progress: 80 },
  { id: 8, name: 'Hadi Kurniawan', kelas: 'XI IPA 2', xp: 670, level: 3, lettersLearned: 8, lastActive: '2 hari lalu', progress: 40 },
];

export const MOCK_RECENT_ACTIVITY = [
  { id: 1, action: 'Menyelesaikan huruf ꦲ (Ha)', time: '10 menit lalu', xp: 25 },
  { id: 2, action: 'Menang mini game Tebak Aksara', time: '1 jam lalu', xp: 50 },
  { id: 3, action: 'Menantang Sri Maharani', time: '2 jam lalu', xp: 15 },
  { id: 4, action: 'Streak 7 hari! Bonus XP', time: '5 jam lalu', xp: 100 },
];
