import { useState } from 'react';

type UtilityType = 'smokes' | 'flashes' | 'molotovs' | 'he';
type TabType = 'home' | 'settings' | 'profile' | 'reviews';

interface Profile {
  nickname: string;
  age: string;
  email: string;
  avatar: string;
}

interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
}

const UTILITY_LABELS: Record<UtilityType, string> = {
  smokes: 'Смоки',
  flashes: 'Флешки',
  molotovs: 'Молотовы',
  he: 'HE-гранаты',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [activeSubsection, setActiveSubsection] = useState<string | null>(null);
  const [selectedMap, setSelectedMap] = useState<string | null>(null);
  const [selectedWeaponFilter, setSelectedWeaponFilter] = useState<string>('all');
  const [selectedQualityFilter, setSelectedQualityFilter] = useState<string>('all');
  const [selectedPriceFilter, setSelectedPriceFilter] = useState<string>('all');
  const [profile, setProfile] = useState<Profile>({
    nickname: '',
    age: '',
    email: '',
    avatar: '',
  });
  const [profileSaved, setProfileSaved] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviews, setReviews] = useState<Review[]>([
    { id: 1, author: 'pro_player99', rating: 5, text: 'Отличный сайт! Наконец-то удобный каталог смоков.', date: '2026-06-01' },
    { id: 2, author: 'csgo_fan', rating: 4, text: 'Хороший ресурс, жду больше карт.', date: '2026-06-05' },
    { id: 3, author: 'dust2_king', rating: 5, text: 'Очень помогло с изучением флешек на Mirage!', date: '2026-06-10' },
  ]);

  const handleProfileChange = (field: keyof Profile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    setProfileSaved(false);
  };

  const handleSaveProfile = () => {
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const handleAddReview = () => {
    if (!reviewText.trim()) return;
    const newReview: Review = {
      id: Date.now(),
      author: profile.nickname || 'Аноним',
      rating: reviewRating,
      text: reviewText.trim(),
      date: new Date().toISOString().split('T')[0],
    };
    setReviews(prev => [newReview, ...prev]);
    setReviewText('');
    setReviewRating(5);
  };

  const navigateToTab = (tab: TabType) => {
    setActiveTab(tab);
    setActiveSubsection(null);
    setSelectedMap(null);
  };

  const weaponCategories = [
    { id: 'all', name: 'Все оружия' },
    { id: 'rifle', name: 'Винтовки' },
    { id: 'pistol', name: 'Пистолеты' },
    { id: 'sniper', name: 'Снайперы' },
    { id: 'smg', name: 'ПП' },
    { id: 'knife', name: 'Ножи' },
    { id: 'gloves', name: 'Перчатки' },
  ];

  const qualityLevels = [
    { id: 'all', name: 'Все качества' },
    { id: 'fn', name: 'Прямо с завода' },
    { id: 'mw', name: 'Немного поношенное' },
    { id: 'ft', name: 'После боевых испытаний' },
    { id: 'ww', name: 'Поношенное в боях' },
    { id: 'bs', name: 'Закалённое в боях' },
  ];

  const priceRanges = [
    { id: 'all', name: 'Все цены' },
    { id: 'cheap', name: 'До $50' },
    { id: 'medium', name: '$50 - $200' },
    { id: 'expensive', name: '$200 - $1000' },
    { id: 'luxury', name: 'Свыше $1000' },
  ];

  const allSkins = [
    { id: 1, name: 'AK-47 | Fire Serpent', category: 'rifle', quality: 'fn', price: 3200, image: 'https://images.unsplash.com/photo-1501166222995-ff31c7e93cef?w=400&q=80' },
    { id: 2, name: 'M4A4 | Howl', category: 'rifle', quality: 'fn', price: 4200, image: 'https://images.unsplash.com/photo-1521376518656-afd2439bd765?w=400&q=80' },
    { id: 3, name: 'AK-47 | Redline', category: 'rifle', quality: 'ft', price: 45, image: 'https://images.unsplash.com/photo-1579223442783-2337d0e78566?w=400&q=80' },
    { id: 4, name: 'M4A1-S | Hyper Beast', category: 'rifle', quality: 'mw', price: 65, image: 'https://images.unsplash.com/photo-1557253588-395f7bf19cf7?w=400&q=80' },
    { id: 5, name: 'AK-47 | Neon Rider', category: 'rifle', quality: 'fn', price: 280, image: 'https://images.unsplash.com/photo-1579223442946-c1c147e96598?w=400&q=80' },
    { id: 6, name: 'M4A4 | Neo-Noir', category: 'rifle', quality: 'mw', price: 95, image: 'https://images.unsplash.com/photo-1515799251528-8e14681f214e?w=400&q=80' },
    { id: 7, name: 'AK-47 | Asiimov', category: 'rifle', quality: 'ft', price: 185, image: 'https://images.unsplash.com/photo-1595234200096-f1c7ccdf26a7?w=400&q=80' },
    { id: 8, name: 'M4A1-S | Golden Coil', category: 'rifle', quality: 'fn', price: 220, image: 'https://images.unsplash.com/photo-1585747889842-2990e19cd7ee?w=400&q=80' },
    { id: 9, name: 'AK-47 | Wasteland Rebel', category: 'rifle', quality: 'mw', price: 125, image: 'https://images.unsplash.com/photo-1680538994611-7b9f09695546?w=400&q=80' },
    { id: 10, name: 'M4A4 | Desolate Space', category: 'rifle', quality: 'ft', price: 72, image: 'https://images.unsplash.com/photo-1683125554888-33d34e38ddea?w=400&q=80' },
    { id: 11, name: 'AWP | Dragon Lore', category: 'sniper', quality: 'fn', price: 8500, image: 'https://images.unsplash.com/photo-1658165598588-eac23c4d76ff?w=400&q=80' },
    { id: 12, name: 'AWP | Asiimov', category: 'sniper', quality: 'ft', price: 120, image: 'https://images.unsplash.com/photo-1662019307725-d00a4c4011f6?w=400&q=80' },
    { id: 13, name: 'AWP | Hyper Beast', category: 'sniper', quality: 'mw', price: 95, image: 'https://images.unsplash.com/photo-1668086341828-794506af7b63?w=400&q=80' },
    { id: 14, name: 'AWP | Neo-Noir', category: 'sniper', quality: 'fn', price: 175, image: 'https://images.unsplash.com/photo-1658248165140-f58976e1551d?w=400&q=80' },
    { id: 15, name: 'AWP | Fade', category: 'sniper', quality: 'fn', price: 1850, image: 'https://images.unsplash.com/photo-1668086104243-6eb93a1f75b3?w=400&q=80' },
    { id: 16, name: 'AWP | Lightning Strike', category: 'sniper', quality: 'fn', price: 650, image: 'https://images.unsplash.com/photo-1613030733213-c7425358cc35?w=400&q=80' },
    { id: 17, name: 'AWP | Redline', category: 'sniper', quality: 'ft', price: 38, image: 'https://images.unsplash.com/photo-1726589229641-e91171ba538f?w=400&q=80' },
    { id: 18, name: 'AWP | Containment Breach', category: 'sniper', quality: 'mw', price: 145, image: 'https://images.unsplash.com/photo-1691380303320-db83bd2e0e1e?w=400&q=80' },
    { id: 19, name: 'Desert Eagle | Blaze', category: 'pistol', quality: 'fn', price: 450, image: 'https://images.unsplash.com/photo-1501166222995-ff31c7e93cef?w=400&q=80' },
    { id: 20, name: 'Glock-18 | Fade', category: 'pistol', quality: 'fn', price: 850, image: 'https://images.unsplash.com/photo-1585747889842-2990e19cd7ee?w=400&q=80' },
    { id: 21, name: 'USP-S | Kill Confirmed', category: 'pistol', quality: 'fn', price: 180, image: 'https://images.unsplash.com/photo-1579223442946-c1c147e96598?w=400&q=80' },
    { id: 22, name: 'Desert Eagle | Printstream', category: 'pistol', quality: 'mw', price: 95, image: 'https://images.unsplash.com/photo-1515799251528-8e14681f214e?w=400&q=80' },
    { id: 23, name: 'Glock-18 | Water Elemental', category: 'pistol', quality: 'fn', price: 42, image: 'https://images.unsplash.com/photo-1595234200096-f1c7ccdf26a7?w=400&q=80' },
    { id: 24, name: 'USP-S | Neo-Noir', category: 'pistol', quality: 'fn', price: 88, image: 'https://images.unsplash.com/photo-1557253588-395f7bf19cf7?w=400&q=80' },
    { id: 25, name: 'Desert Eagle | Code Red', category: 'pistol', quality: 'ft', price: 35, image: 'https://images.unsplash.com/photo-1680538994611-7b9f09695546?w=400&q=80' },
    { id: 26, name: 'P250 | Asiimov', category: 'pistol', quality: 'ft', price: 28, image: 'https://images.unsplash.com/photo-1683125554888-33d34e38ddea?w=400&q=80' },
    { id: 27, name: 'MP9 | Hot Rod', category: 'smg', quality: 'fn', price: 35, image: 'https://images.unsplash.com/photo-1658165598588-eac23c4d76ff?w=400&q=80' },
    { id: 28, name: 'P90 | Asiimov', category: 'smg', quality: 'ft', price: 28, image: 'https://images.unsplash.com/photo-1662019307725-d00a4c4011f6?w=400&q=80' },
    { id: 29, name: 'MP7 | Fade', category: 'smg', quality: 'fn', price: 185, image: 'https://images.unsplash.com/photo-1668086341828-794506af7b63?w=400&q=80' },
    { id: 30, name: 'UMP-45 | Crime Scene', category: 'smg', quality: 'mw', price: 22, image: 'https://images.unsplash.com/photo-1658248165140-f58976e1551d?w=400&q=80' },
    { id: 31, name: 'MP9 | Starlight Protector', category: 'smg', quality: 'fn', price: 48, image: 'https://images.unsplash.com/photo-1668086104243-6eb93a1f75b3?w=400&q=80' },
    { id: 32, name: 'P90 | Death by Kitty', category: 'smg', quality: 'mw', price: 115, image: 'https://images.unsplash.com/photo-1613030733213-c7425358cc35?w=400&q=80' },
    { id: 33, name: 'Karambit | Fade', category: 'knife', quality: 'fn', price: 2800, image: 'https://images.unsplash.com/photo-1521376518656-afd2439bd765?w=400&q=80' },
    { id: 34, name: 'Butterfly Knife | Doppler', category: 'knife', quality: 'fn', price: 3500, image: 'https://images.unsplash.com/photo-1579223442783-2337d0e78566?w=400&q=80' },
    { id: 35, name: 'M9 Bayonet | Tiger Tooth', category: 'knife', quality: 'fn', price: 1800, image: 'https://images.unsplash.com/photo-1557253588-395f7bf19cf7?w=400&q=80' },
    { id: 36, name: 'Karambit | Gamma Doppler', category: 'knife', quality: 'fn', price: 2200, image: 'https://images.unsplash.com/photo-1579223442946-c1c147e96598?w=400&q=80' },
    { id: 37, name: 'Butterfly Knife | Marble Fade', category: 'knife', quality: 'fn', price: 2950, image: 'https://images.unsplash.com/photo-1515799251528-8e14681f214e?w=400&q=80' },
    { id: 38, name: 'Bayonet | Autotronic', category: 'knife', quality: 'mw', price: 850, image: 'https://images.unsplash.com/photo-1595234200096-f1c7ccdf26a7?w=400&q=80' },
    { id: 39, name: 'Karambit | Slaughter', category: 'knife', quality: 'fn', price: 1650, image: 'https://images.unsplash.com/photo-1585747889842-2990e19cd7ee?w=400&q=80' },
    { id: 40, name: 'M9 Bayonet | Slaughter', category: 'knife', quality: 'mw', price: 1200, image: 'https://images.unsplash.com/photo-1680538994611-7b9f09695546?w=400&q=80' },
    { id: 41, name: 'Sport Gloves | Superconductor', category: 'gloves', quality: 'ft', price: 1200, image: 'https://images.unsplash.com/photo-1658165598588-eac23c4d76ff?w=400&q=80' },
    { id: 42, name: 'Driver Gloves | Crimson Weave', category: 'gloves', quality: 'mw', price: 2500, image: 'https://images.unsplash.com/photo-1662019307725-d00a4c4011f6?w=400&q=80' },
    { id: 43, name: 'Specialist Gloves | Fade', category: 'gloves', quality: 'ft', price: 1850, image: 'https://images.unsplash.com/photo-1668086341828-794506af7b63?w=400&q=80' },
    { id: 44, name: 'Hand Wraps | Cobalt Skulls', category: 'gloves', quality: 'mw', price: 950, image: 'https://images.unsplash.com/photo-1658248165140-f58976e1551d?w=400&q=80' },
    { id: 45, name: 'Sport Gloves | Pandoras Box', category: 'gloves', quality: 'ft', price: 3200, image: 'https://images.unsplash.com/photo-1668086104243-6eb93a1f75b3?w=400&q=80' },
    { id: 46, name: 'Driver Gloves | King Snake', category: 'gloves', quality: 'mw', price: 1450, image: 'https://images.unsplash.com/photo-1613030733213-c7425358cc35?w=400&q=80' },
    { id: 47, name: 'Specialist Gloves | Crimson Kimono', category: 'gloves', quality: 'ft', price: 2800, image: 'https://images.unsplash.com/photo-1726589229641-e91171ba538f?w=400&q=80' },
    { id: 48, name: 'Hand Wraps | Slaughter', category: 'gloves', quality: 'mw', price: 1100, image: 'https://images.unsplash.com/photo-1691380303320-db83bd2e0e1e?w=400&q=80' },
  ];

  const getFilteredSkins = () => {
    return allSkins.filter(skin => {
      const categoryMatch = selectedWeaponFilter === 'all' || skin.category === selectedWeaponFilter;
      const qualityMatch = selectedQualityFilter === 'all' || skin.quality === selectedQualityFilter;
      let priceMatch = true;
      if (selectedPriceFilter === 'cheap') priceMatch = skin.price < 50;
      else if (selectedPriceFilter === 'medium') priceMatch = skin.price >= 50 && skin.price < 200;
      else if (selectedPriceFilter === 'expensive') priceMatch = skin.price >= 200 && skin.price < 1000;
      else if (selectedPriceFilter === 'luxury') priceMatch = skin.price >= 1000;
      return categoryMatch && qualityMatch && priceMatch;
    });
  };

  const maps = [
    { id: 'dust2', name: 'Dust II' },
    { id: 'mirage', name: 'Mirage' },
    { id: 'ancient', name: 'Ancient' },
    { id: 'inferno', name: 'Inferno' },
    { id: 'nuke', name: 'Nuke' },
    { id: 'vertigo', name: 'Vertigo' },
    { id: 'anubis', name: 'Anubis' },
    { id: 'overpass', name: 'Overpass' },
  ];

  const utilityImages = [
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80',
    'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80',
    'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=800&q=80',
    'https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=800&q=80',
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80',
    'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80',
  ];

  // Reusable: map selection grid
  const renderMapGrid = (utilityType: UtilityType) => (
    <div>
      <button
        onClick={() => { setActiveSubsection(null); setSelectedMap(null); }}
        className="mb-6 px-4 py-2 bg-purple-900/40 border border-purple-500/30 rounded-lg text-purple-200 hover:bg-purple-800/60 transition-all duration-300"
      >
        ← Назад
      </button>
      <div className="text-center">
        <h1 className="text-purple-100 mb-8 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
          {UTILITY_LABELS[utilityType]}
        </h1>
        <p className="text-purple-300/80 mb-12">Выберите карту для изучения</p>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {maps.map(map => (
            <button
              key={map.id}
              onClick={() => setSelectedMap(map.id)}
              className="bg-gradient-to-br from-purple-900/50 to-violet-900/50 border border-purple-500/30 rounded-xl p-8 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 backdrop-blur-sm hover:scale-105"
            >
              <h3 className="text-purple-100 mb-2">{map.name}</h3>
              <p className="text-purple-300/60 text-sm">{UTILITY_LABELS[utilityType]} на {map.name}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // Reusable: utility images grid
  const renderUtilityGrid = (utilityType: UtilityType) => {
    const mapName = maps.find(m => m.id === selectedMap)?.name ?? '';
    return (
      <div>
        <button
          onClick={() => setSelectedMap(null)}
          className="mb-6 px-4 py-2 bg-purple-900/40 border border-purple-500/30 rounded-lg text-purple-200 hover:bg-purple-800/60 transition-all duration-300"
        >
          ← Назад к картам
        </button>
        <h1 className="text-purple-100 mb-8 text-center drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
          {UTILITY_LABELS[utilityType]} на {mapName}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {utilityImages.map((img, idx) => (
            <div key={idx} className="bg-gradient-to-br from-purple-900/50 to-violet-900/50 border border-purple-500/30 rounded-xl overflow-hidden backdrop-blur-sm hover:border-purple-400/60 transition-all duration-300">
              <img src={img} alt={`${UTILITY_LABELS[utilityType]} ${idx + 1}`} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-purple-100 mb-2">{UTILITY_LABELS[utilityType]} #{idx + 1}</h3>
                <p className="text-purple-300/60 text-sm">Позиция для {mapName}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const utilityTypes: UtilityType[] = ['smokes', 'flashes', 'molotovs', 'he'];

  return (
    <div className="size-full flex flex-col bg-gradient-to-br from-black via-purple-950 to-black animate-gradient-shift">
      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }
      `}</style>

      <header className="bg-gradient-to-r from-purple-900/30 via-violet-900/30 to-purple-900/30 border-b border-purple-500/30 shadow-lg shadow-purple-500/20 backdrop-blur-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 mr-6">
              <span className="text-purple-300 font-bold text-lg tracking-wide">CS Utility</span>
            </div>
            <div className="flex flex-1 space-x-2">
              {(['home', 'settings', 'profile'] as TabType[]).map(tab => {
                const labels: Record<TabType, string> = { home: 'Главная', settings: 'Настройки', profile: 'Профиль', reviews: 'Отзывы' };
                return (
                  <button
                    key={tab}
                    onClick={() => navigateToTab(tab)}
                    className={`px-6 py-4 border-b-2 transition-all duration-300 ${
                      activeTab === tab
                        ? 'border-purple-400 text-purple-300 shadow-lg shadow-purple-500/50'
                        : 'border-transparent text-purple-200/60 hover:text-purple-200 hover:border-purple-500/30'
                    }`}
                  >
                    {labels[tab]}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => navigateToTab('reviews')}
              className={`px-6 py-2 rounded-lg transition-all duration-300 ${
                activeTab === 'reviews'
                  ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-purple-900/40 text-purple-200 hover:bg-purple-800/60 border border-purple-500/30'
              }`}
            >
              Отзывы
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* HOME — main menu */}
        {activeTab === 'home' && !activeSubsection && (
          <div className="text-center">
            <h1 className="text-purple-100 mb-8 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">Главная страница</h1>
            <p className="text-purple-300/80 mb-12">Добро пожаловать на главную страницу</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
              {utilityTypes.map(type => (
                <button
                  key={type}
                  onClick={() => setActiveSubsection(type)}
                  className="bg-gradient-to-br from-purple-900/50 to-violet-900/50 border border-purple-500/30 rounded-xl p-8 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 backdrop-blur-sm hover:scale-105"
                >
                  <h3 className="text-purple-100 mb-2">{UTILITY_LABELS[type]}</h3>
                  <p className="text-purple-300/60 text-sm">Учи {UTILITY_LABELS[type].toLowerCase()} тут</p>
                </button>
              ))}
            </div>
            <div className="flex justify-center">
              <button
                onClick={() => setActiveSubsection('skins')}
                className="bg-gradient-to-br from-purple-900/60 to-violet-900/60 border-2 border-purple-400/50 rounded-xl p-10 hover:border-purple-300/80 hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-300 backdrop-blur-sm hover:scale-105 max-w-md w-full"
              >
                <h2 className="text-purple-100 mb-2 text-2xl">Скины</h2>
                <p className="text-purple-300/60">Каталог скинов CS2</p>
              </button>
            </div>
          </div>
        )}

        {/* UTILITY SECTIONS — map select + grid (DRY) */}
        {activeTab === 'home' && utilityTypes.includes(activeSubsection as UtilityType) && !selectedMap &&
          renderMapGrid(activeSubsection as UtilityType)
        }
        {activeTab === 'home' && utilityTypes.includes(activeSubsection as UtilityType) && selectedMap &&
          renderUtilityGrid(activeSubsection as UtilityType)
        }

        {/* SKINS */}
        {activeTab === 'home' && activeSubsection === 'skins' && (
          <div>
            <button
              onClick={() => {
                setActiveSubsection(null);
                setSelectedWeaponFilter('all');
                setSelectedQualityFilter('all');
                setSelectedPriceFilter('all');
              }}
              className="mb-6 px-4 py-2 bg-purple-900/40 border border-purple-500/30 rounded-lg text-purple-200 hover:bg-purple-800/60 transition-all duration-300"
            >
              ← Назад
            </button>
            <div className="text-center mb-8">
              <h1 className="text-purple-100 mb-4 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">Каталог скинов CS2</h1>
              <p className="text-purple-300/80">Найдите идеальный скин для себя</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-violet-900/40 border border-purple-500/30 rounded-xl p-6 mb-8 backdrop-blur-sm">
              <h3 className="text-purple-100 mb-4">Фильтры</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="text-purple-200 block mb-3">Категория оружия</label>
                  <div className="flex flex-wrap gap-2">
                    {weaponCategories.map(category => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedWeaponFilter(category.id)}
                        className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                          selectedWeaponFilter === category.id
                            ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/50'
                            : 'bg-purple-900/40 text-purple-200 hover:bg-purple-800/60 border border-purple-500/30'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-purple-200 block mb-3">Качество</label>
                  <div className="flex flex-wrap gap-2">
                    {qualityLevels.map(quality => (
                      <button
                        key={quality.id}
                        onClick={() => setSelectedQualityFilter(quality.id)}
                        className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                          selectedQualityFilter === quality.id
                            ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/50'
                            : 'bg-purple-900/40 text-purple-200 hover:bg-purple-800/60 border border-purple-500/30'
                        }`}
                      >
                        {quality.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-purple-200 block mb-3">Цена</label>
                  <div className="flex flex-wrap gap-2">
                    {priceRanges.map(range => (
                      <button
                        key={range.id}
                        onClick={() => setSelectedPriceFilter(range.id)}
                        className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                          selectedPriceFilter === range.id
                            ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/50'
                            : 'bg-purple-900/40 text-purple-200 hover:bg-purple-800/60 border border-purple-500/30'
                        }`}
                      >
                        {range.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-6 text-purple-300/80 text-center">
              Найдено: {getFilteredSkins().length} скинов
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {getFilteredSkins().map(skin => (
                <div
                  key={skin.id}
                  className="bg-gradient-to-br from-purple-900/50 to-violet-900/50 border border-purple-500/30 rounded-xl overflow-hidden backdrop-blur-sm hover:border-purple-400/60 hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative">
                    <img src={skin.image} alt={skin.name} className="w-full h-48 object-cover" />
                    <div className="absolute top-2 right-2 bg-gradient-to-r from-amber-500 to-yellow-500 backdrop-blur-sm px-3 py-1 rounded-lg shadow-lg shadow-amber-500/30">
                      <span className="text-black font-bold">${skin.price}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-purple-100 mb-2">{skin.name}</h3>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-purple-300/60">
                        {weaponCategories.find(c => c.id === skin.category)?.name}
                      </span>
                      <span className="text-purple-300/60">
                        {qualityLevels.find(q => q.id === skin.quality)?.name}
                      </span>
                    </div>
                    <button className="mt-3 w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-lg text-sm hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
                      Подробнее
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {getFilteredSkins().length === 0 && (
              <div className="text-center py-12">
                <p className="text-purple-300/60">Скины по выбранным фильтрам не найдены</p>
              </div>
            )}
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto">
            <h1 className="text-purple-100 mb-8 text-center drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">Настройки</h1>
            <div className="bg-gradient-to-br from-purple-900/50 to-violet-900/50 border border-purple-500/30 rounded-xl p-8 backdrop-blur-sm space-y-6">
              <div>
                <h3 className="text-purple-100 mb-4">Интерфейс</h3>
                <div className="space-y-3">
                  {['Анимации фона', 'Эффекты при наведении', 'Компактный вид карточек'].map(label => (
                    <label key={label} className="flex items-center justify-between cursor-pointer">
                      <span className="text-purple-200">{label}</span>
                      <div className="relative">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-purple-900/60 border border-purple-500/40 rounded-full peer peer-checked:bg-purple-600 transition-all duration-300 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:rounded-full after:bg-white after:transition-all peer-checked:after:translate-x-5"></div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              <div className="border-t border-purple-500/20 pt-6">
                <h3 className="text-purple-100 mb-4">Язык</h3>
                <select className="w-full px-4 py-2 bg-purple-900/40 border border-purple-500/30 rounded-lg text-purple-100 focus:outline-none focus:border-purple-400/60">
                  <option value="ru">Русский</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div className="border-t border-purple-500/20 pt-6">
                <h3 className="text-purple-100 mb-4">Валюта цен</h3>
                <div className="flex gap-3">
                  {['USD ($)', 'EUR (€)', 'RUB (₽)'].map(cur => (
                    <button
                      key={cur}
                      className="px-4 py-2 bg-purple-900/40 text-purple-200 hover:bg-purple-800/60 border border-purple-500/30 rounded-lg text-sm transition-all duration-300 first:bg-gradient-to-r first:from-purple-600 first:to-violet-600 first:text-white"
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PROFILE */}
        {activeTab === 'profile' && (
          <div className="max-w-2xl mx-auto">
            <h1 className="text-purple-100 mb-8 text-center drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">Профиль</h1>
            <div className="bg-gradient-to-br from-purple-900/50 to-violet-900/50 border border-purple-500/30 rounded-xl p-8 backdrop-blur-sm">
              <div className="mb-6 text-center">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-purple-800/50 border-2 border-purple-400/50 flex items-center justify-center overflow-hidden">
                  {profile.avatar ? (
                    <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-purple-300 text-4xl">👤</span>
                  )}
                </div>
                <label className="text-purple-200 text-sm">URL аватарки</label>
                <input
                  type="text"
                  value={profile.avatar}
                  onChange={e => handleProfileChange('avatar', e.target.value)}
                  placeholder="https://..."
                  className="w-full mt-2 px-4 py-2 bg-purple-900/40 border border-purple-500/30 rounded-lg text-purple-100 placeholder-purple-400/50 focus:outline-none focus:border-purple-400/60"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-purple-200 block mb-2">Никнейм</label>
                  <input
                    type="text"
                    value={profile.nickname}
                    onChange={e => handleProfileChange('nickname', e.target.value)}
                    placeholder="Введите никнейм"
                    className="w-full px-4 py-2 bg-purple-900/40 border border-purple-500/30 rounded-lg text-purple-100 placeholder-purple-400/50 focus:outline-none focus:border-purple-400/60"
                  />
                </div>
                <div>
                  <label className="text-purple-200 block mb-2">Возраст</label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={profile.age}
                    onChange={e => handleProfileChange('age', e.target.value)}
                    placeholder="Введите возраст"
                    className="w-full px-4 py-2 bg-purple-900/40 border border-purple-500/30 rounded-lg text-purple-100 placeholder-purple-400/50 focus:outline-none focus:border-purple-400/60"
                  />
                </div>
                <div>
                  <label className="text-purple-200 block mb-2">Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={e => handleProfileChange('email', e.target.value)}
                    placeholder="example@mail.com"
                    className="w-full px-4 py-2 bg-purple-900/40 border border-purple-500/30 rounded-lg text-purple-100 placeholder-purple-400/50 focus:outline-none focus:border-purple-400/60"
                  />
                </div>
                <button
                  onClick={handleSaveProfile}
                  className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                >
                  {profileSaved ? '✓ Сохранено!' : 'Сохранить профиль'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="max-w-3xl mx-auto">
            <h1 className="text-purple-100 mb-8 text-center drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">Отзывы</h1>

            {/* Add review */}
            <div className="bg-gradient-to-br from-purple-900/50 to-violet-900/50 border border-purple-500/30 rounded-xl p-6 mb-8 backdrop-blur-sm">
              <h3 className="text-purple-100 mb-4">Оставить отзыв</h3>
              <div className="mb-3">
                <label className="text-purple-200 text-sm block mb-2">Оценка</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className={`text-2xl transition-all duration-200 ${star <= reviewRating ? 'text-yellow-400' : 'text-purple-700'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                value={reviewText}
                onChange={e => setReviewText(e.target.value)}
                placeholder="Напишите ваш отзыв..."
                rows={3}
                className="w-full px-4 py-2 bg-purple-900/40 border border-purple-500/30 rounded-lg text-purple-100 placeholder-purple-400/50 focus:outline-none focus:border-purple-400/60 resize-none mb-3"
              />
              <button
                onClick={handleAddReview}
                disabled={!reviewText.trim()}
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Отправить
              </button>
            </div>

            {/* Reviews list */}
            <div className="space-y-4">
              {reviews.map(review => (
                <div key={review.id} className="bg-gradient-to-br from-purple-900/40 to-violet-900/40 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-purple-200 font-semibold">{review.author}</span>
                    <span className="text-purple-400/60 text-sm">{review.date}</span>
                  </div>
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <span key={star} className={star <= review.rating ? 'text-yellow-400' : 'text-purple-700'}>★</span>
                    ))}
                  </div>
                  <p className="text-purple-300/80">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gradient-to-r from-purple-950/80 via-violet-950/80 to-purple-950/80 border-t border-purple-500/30 mt-auto backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-purple-300 mb-4 drop-shadow-[0_0_10px_rgba(168,85,247,0.3)]">Контакты владельца</h3>
              <div className="text-purple-400/90 space-y-2">
                <p>Email: admin@csutility.ru</p>
                <p>Telegram: @csutility_owner</p>
                <p>Discord: CSUtility#0001</p>
              </div>
            </div>
            <div>
              <h3 className="text-purple-300 mb-4 drop-shadow-[0_0_10px_rgba(168,85,247,0.3)]">Документы</h3>
              <div className="space-y-2">
                <button className="block text-purple-400/90 hover:text-purple-300 transition-colors">
                  Политика конфиденциальности
                </button>
                <button className="block text-purple-400/90 hover:text-purple-300 transition-colors">
                  Пользовательское соглашение
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-purple-500/20 text-center text-purple-400/70 text-sm">
            <p>© 2026 CS Utility. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
