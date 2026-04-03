
import React, { useState, useEffect, useRef } from 'react';
import { Send, Save, X, SkipForward, ShoppingBag, Utensils, Backpack, Globe, Loader2, Briefcase, Search, Heart, Baby, Users, Coins, Package, MapPin, Home, Moon, Droplet, BookOpen, Smartphone, Wifi, Battery, Play, Gamepad2, ArrowLeft, Download, Circle, Youtube, Image as ImageIcon, Power, Building } from 'lucide-react';
import { getChatResponse, generateSceneImage } from '../services/geminiService';
import Typewriter from './Typewriter';
import ChessGame from './ChessGame';

const MemoizedIframe = React.memo(({ src, className, allow, allowFullScreen }: { src: string, className?: string, allow?: string, allowFullScreen?: boolean }) => (
    <iframe 
        src={src} 
        className={className} 
        allow={allow} 
        allowFullScreen={allowFullScreen}
    ></iframe>
));

interface GameInterfaceProps {
  config: any;
  onBack: () => void;
}

// Tipe Data
interface ShopItem {
  id: string;
  name: string;
  type: 'makanan' | 'minuman' | 'cemilan' | 'roti' | 'bahan' | 'resep' | 'baju' | 'mobil' | 'motor' | 'rumah' | 'perhiasan' | 'perabotan' | 'bangunan' | 'properti' | 'elektronik' | 'material' | 'gorengan' | 'dessert' | 'kue' | 'aset';
  assetCategory?: 'Konsumsi' | 'Transportasi' | 'Elektronik' | 'Properti' | 'Lainnya';
  isConsumable?: boolean;
  fuel?: number;
  maxFuel?: number;
  dataQuota?: number;
  maxDataQuota?: number;
  pulsa?: number;
  battery?: number;
  maxBattery?: number;
  usedCapacity?: number;
  cuisine?: 'indonesia' | 'jepang' | 'umum';
  price: number;
  hungerReduction: number;
  unit?: string;
  recipe?: { name: string, amount: number, unit: string }[];
  capacity?: number;
  currentCapacity?: number;
  capacityUnit?: string;
  passengerCapacity?: number;
  rooms?: number;
  refillAmount?: number;
}

interface InventoryItem extends ShopItem {
  quantity: number;
  isCrafted?: boolean;
}

interface Job {
  id: number;
  title: string;
  salary: number;
}

interface FamilyMember {
    id: string;
    name: string;
    relation: string;
}

interface NearbyNpc {
    id: string;
    name: string;
    gender: 'Pria' | 'Wanita';
    age: number;
    desc: string;
    cup?: string; // For female
    penis?: string; // For male
    balance: number;
    bag: InventoryItem[];
    location: string;
    hunger?: number;
    thirst?: number;
    sleepiness?: number;
    children?: number;
    breastSize?: number;
    pregnancy?: number;
    impregnatedBy?: string | null;
    intimatePartners?: string[];
    familyTree?: FamilyMember[];
}

// --- DATABASE JOBS (100 JOBS) ---
const JOB_LIST: Job[] = Array.from({ length: 100 }, (_, i) => {
    const baseJobs = [
        { t: "Pengangguran", s: 0 },
        { t: "Tukang Parkir", s: 50000 },
        { t: "Kasir Minimarket", s: 85000 },
        { t: "Waitress Cafe", s: 90000 },
        { t: "Ojek Online", s: 100000 },
        { t: "Kurir Paket", s: 110000 },
        { t: "Office Boy", s: 80000 },
        { t: "Satpam", s: 120000 },
        { t: "Barista", s: 125000 },
        { t: "Admin Toko Online", s: 100000 },
        { t: "Content Creator Pemula", s: 50000 },
        { t: "Freelance Desainer", s: 150000 },
        { t: "Penulis Artikel", s: 75000 },
        { t: "Guru Les Privat", s: 100000 },
        { t: "Asisten Dosen", s: 60000 },
        { t: "Resepsionis", s: 110000 },
        { t: "Sales Promotion", s: 130000 },
        { t: "Tukang Masak Warteg", s: 95000 },
        { t: "Cuci Piring Restoran", s: 70000 },
        { t: "Cleaning Service", s: 80000 },
        { t: "Operator Warnet", s: 65000 },
        { t: "Staff Laundry", s: 75000 },
        { t: "Penjaga Toko Buku", s: 90000 },
        { t: "Fotografer Event", s: 300000 },
        { t: "Programmer Junior", s: 250000 },
        { t: "Customer Service", s: 115000 },
        { t: "Data Entry", s: 90000 },
        { t: "Translator Komik", s: 120000 },
        { t: "Streamer Game", s: 80000 },
        { t: "Youtuber", s: 200000 },
        { t: "Model Katalog", s: 500000 },
        { t: "Akuntan Publik", s: 350000 },
        { t: "Dokter Umum", s: 700000 },
        { t: "Perawat", s: 200000 },
        { t: "Apoteker", s: 250000 },
        { t: "Chef Hotel", s: 400000 },
        { t: "Manager Marketing", s: 500000 },
        { t: "CEO Startup", s: 1000000 },
        { t: "Investigator Swasta", s: 450000 },
        { t: "Polisi", s: 250000 },
        { t: "Tentara", s: 280000 },
        { t: "Pilot", s: 1500000 },
        { t: "Pramugari", s: 400000 },
        { t: "Masinis", s: 300000 },
        { t: "Arsitek", s: 550000 },
        { t: "Kontraktor Sipil", s: 600000 },
        { t: "Pengacara", s: 800000 },
        { t: "Notaris", s: 750000 },
        { t: "Psikolog", s: 400000 },
        { t: "Seniman Lukis", s: 150000 },
        { t: "Musisi Cafe", s: 200000 },
        { t: "DJ Club", s: 350000 },
        { t: "Tukang Kebun", s: 85000 },
        { t: "Peternak Lele", s: 150000 },
        { t: "Petani Padi", s: 120000 },
        { t: "Nelayan", s: 130000 },
        { t: "Tukang Kayu", s: 110000 },
        { t: "Montir Bengkel", s: 140000 },
        { t: "Sopir Truk", s: 160000 },
        { t: "Kondektur Bus", s: 90000 },
        { t: "Pedagang Kaki Lima", s: 100000 },
        { t: "Agen Asuransi", s: 200000 },
        { t: "Broker Properti", s: 500000 },
        { t: "Pialang Saham", s: 600000 },
        { t: "Peneliti Sains", s: 300000 },
        { t: "Dosen", s: 350000 },
        { t: "Kepala Sekolah", s: 400000 },
        { t: "Pustakawan", s: 100000 },
        { t: "Editor Video", s: 220000 },
        { t: "Desainer Interior", s: 320000 },
        { t: "Fashion Stylist", s: 280000 },
        { t: "Makeup Artist", s: 250000 },
        { t: "Tato Artist", s: 300000 },
        { t: "Instruktur Gym", s: 180000 },
        { t: "Atlet Esport", s: 400000 },
        { t: "Pemain Bola", s: 800000 },
        { t: "Wasit", s: 150000 },
        { t: "Komentator", s: 200000 },
        { t: "Event Organizer", s: 250000 },
        { t: "Wedding Planner", s: 300000 },
        { t: "Florist", s: 120000 },
        { t: "Baker (Roti)", s: 140000 },
        { t: "Chocolatier", s: 160000 },
        { t: "Sommelier", s: 200000 },
        { t: "Barber", s: 110000 },
        { t: "Tukang Pijat", s: 100000 },
        { t: "Supir Taksi", s: 130000 },
        { t: "Guide Wisata", s: 150000 },
        { t: "Penyelam", s: 250000 },
        { t: "Astronot", s: 5000000 },
        { t: "Detektif", s: 350000 },
        { t: "Spy / Mata-mata", s: 800000 },
        { t: "Hacker Putih", s: 600000 },
        { t: "Game Developer", s: 450000 },
        { t: "AI Engineer", s: 700000 },
        { t: "Robotics Engineer", s: 650000 },
        { t: "Penulis Novel", s: 200000 },
        { t: "Komikus", s: 180000 },
        { t: "VTuber", s: 300000 }
    ];
    
    const job = baseJobs[i % baseJobs.length];
    const level = Math.floor(i / baseJobs.length) + 1;
    return {
        id: i + 1,
        title: level > 1 ? `${job.t} (Senior)` : job.t,
        salary: Math.floor(job.s * (1 + (level - 1) * 0.5))
    };
});

// --- GENERATOR ITEM HELPER ---
const createItem = (id: string, name: string, type: ShopItem['type'], cuisine: ShopItem['cuisine'], price: number, hunger: number): ShopItem => ({
  id, name, type, cuisine, price, hungerReduction: hunger
});

const generateVariants = (baseId: string, baseName: string, variants: string[], type: ShopItem['type'], cuisine: ShopItem['cuisine'], basePrice: number, baseHunger: number) => {
    return variants.map((v, i) => createItem(`${baseId}_${i}`, `${baseName} ${v}`, type, cuisine, basePrice + (i*500), baseHunger));
};

import { BAHAN_NAMES, BAHAN_ITEMS, MASAKAN_ITEMS, MINUMAN_ITEMS, GORENGAN_ITEMS, CEMILAN_ITEMS, ROTI_ITEMS, DESSERT_ITEMS, KUE_ITEMS, BAJU_ITEMS, MOBIL_ITEMS, MOTOR_ITEMS, RUMAH_ITEMS, PERHIASAN_ITEMS, PERABOTAN_ITEMS, MATERIAL_ITEMS, ELEKTRONIK_ITEMS, BANGUNAN_ITEMS, PROPERTI_ITEMS, RESEP_ITEMS } from '../generated_items';

const ALL_CONSUMABLES = [...MASAKAN_ITEMS, ...MINUMAN_ITEMS, ...GORENGAN_ITEMS, ...CEMILAN_ITEMS, ...ROTI_ITEMS, ...DESSERT_ITEMS, ...KUE_ITEMS];
const ALL_FOOD_ITEMS = [...ALL_CONSUMABLES, ...BAHAN_ITEMS];

const ALL_SHOP_ITEMS = [...ALL_FOOD_ITEMS, ...BAJU_ITEMS, ...MOBIL_ITEMS, ...MOTOR_ITEMS, ...RUMAH_ITEMS, ...PERHIASAN_ITEMS, ...PERABOTAN_ITEMS, ...MATERIAL_ITEMS, ...ELEKTRONIK_ITEMS, ...BANGUNAN_ITEMS, ...PROPERTI_ITEMS, ...RESEP_ITEMS];

const formatRupiah = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};


const PLAYSTORE_GAMES = Array.from({length: 100}, (_, i) => ({
    id: `game_${i+1}`,
    name: `Game Seru ${i+1}`,
    size: Math.floor(Math.random() * 100) + 20,
    genre: ['Action', 'Puzzle', 'RPG', 'Simulation', 'Arcade'][Math.floor(Math.random() * 5)]
}));

const GameInterface: React.FC<GameInterfaceProps> = ({ config, onBack }) => {
  // --- STATE INIT ---
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'model'; text: string; timestamp: Date; isHidden?: boolean }>>(
    config.savedMessages || []
  );
  
  // Stats NPC
  const [stats, setStats] = useState(config.savedStats || {
    name: config.name,
    age: config.age,
    hunger: 50, // 0-100
    thirst: 50, // 0-100
    sleepiness: 0, // 0-100
    mood: 'Senang',
    height: config.physicalDescription.includes('tinggi') ? '165 cm' : '160 cm',
    weight: '45 kg',
    bag: [] as InventoryItem[],
    clothing: config.clothing || { top: 'Baju Kasual', bottom: 'Celana Jeans', outer: 'Jaket' }, 
    children: 0, // New Stat: Children count
    breastSize: 80,
    pregnancy: 0,
    impregnatedBy: null as string | null,
    intimatePartners: [] as string[],
    familyTree: [] as FamilyMember[],
  });
  
  // Nearby NPCs State
  const [nearbyNpcs, setNearbyNpcs] = useState<NearbyNpc[]>(config.savedNearbyNpcs || []);

  // Player Stats
  const [playerBalance, setPlayerBalance] = useState(config.savedBalance ?? 1000000); 
  const [playerBankBalance, setPlayerBankBalance] = useState(config.savedPlayerBankBalance ?? 0);
  const [npcBalance, setNpcBalance] = useState(config.savedNpcBalance ?? 5000000); 
  const [playerDebt, setPlayerDebt] = useState(config.savedPlayerDebt ?? 0);
  const [npcDebt, setNpcDebt] = useState(config.savedNpcDebt ?? 0);
  const [playerHunger, setPlayerHunger] = useState(config.savedPlayerHunger ?? 50);
  const [playerThirst, setPlayerThirst] = useState(config.savedPlayerThirst ?? 50);
  const [playerSleepiness, setPlayerSleepiness] = useState(config.savedPlayerSleepiness ?? 0);
  const [playerBag, setPlayerBag] = useState<InventoryItem[]>(config.savedPlayerBag || []);
  const playerBagRef = useRef(playerBag);
  useEffect(() => { playerBagRef.current = playerBag; }, [playerBag]);
  
  // Job System State
  const [playerJob, setPlayerJob] = useState<Job | null>(config.savedPlayerJob || null);
  const [lastPayDate, setLastPayDate] = useState<Date>(config.savedLastPayDate ? new Date(config.savedLastPayDate) : new Date(config.savedTime || new Date()));

  const [currentTime, setCurrentTime] = useState(config.savedTime ? new Date(config.savedTime) : new Date());
  const [lastYear, setLastYear] = useState(config.savedTime ? new Date(config.savedTime).getFullYear() : new Date().getFullYear());
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isBgGenerating, setIsBgGenerating] = useState(false);
  const [background, setBackground] = useState<string>(config.customBackground || config.initialBackground);

  // Location & Chat Target
  const [playerLocation, setPlayerLocation] = useState(config.savedPlayerLocation || 'Ruang Tamu');
  const [npcLocation, setNpcLocation] = useState(config.savedNpcLocation || 'Ruang Tamu');
  const [activeChatTarget, setActiveChatTarget] = useState<'main' | string | null>('main');
  const [showNpcTracker, setShowNpcTracker] = useState(false);

  // UI States
  const [showShop, setShowShop] = useState(false);
  const [showJobs, setShowJobs] = useState(false);
  const [shopCuisine, setShopCuisine] = useState<'indonesia' | 'jepang' | 'umum'>('indonesia');
  const [shopTab, setShopTab] = useState<'makanan' | 'minuman' | 'gorengan' | 'cemilan' | 'roti' | 'dessert' | 'kue' | 'bahan' | 'resep' | 'baju' | 'mobil' | 'motor' | 'rumah' | 'perhiasan' | 'perabotan' | 'bangunan' | 'properti' | 'elektronik' | 'material'>('makanan');
  
  const [cart, setCart] = useState<{item: ShopItem, qty: number}[]>([]);
  const [dynamicShopItems, setDynamicShopItems] = useState<ShopItem[]>(config.savedDynamicShopItems || []);
  const [showBagSelection, setShowBagSelection] = useState(false);
  const [showInventory, setShowInventory] = useState<'player' | 'npc' | null>(null);
  const [showNpcBag, setShowNpcBag] = useState<string | null>(null);
  const [showIngredients, setShowIngredients] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // STATE BARU: SIAPA YANG MEMBAYAR TERAKHIR KALI
  const [lastPayer, setLastPayer] = useState<'player' | 'npc'>('player');

  // New States
  const [weather, setWeather] = useState('Cerah');
  const [location, setLocation] = useState<string>(config.savedLocation || 'Lokasi Awal');
  const [showCookModal, setShowCookModal] = useState(false);
  const [cookIngredients, setCookIngredients] = useState<{item: InventoryItem, qty: number}[]>([]);
  const [sellConfig, setSellConfig] = useState<{item: InventoryItem, qty: number, price: number, target: string} | null>(null);
  const [consumeConfig, setConsumeConfig] = useState<{fromBag: 'player' | 'npc', item: InventoryItem, method: 'self' | 'together' | 'give', qty: number, target?: string} | null>(null);

  const [showAssets, setShowAssets] = useState<string | null>(null);
  const [showFamilyTree, setShowFamilyTree] = useState<string | null>(null); // NPC ID or 'main'
  const [showSleepModal, setShowSleepModal] = useState(false);
  const [showBirthModal, setShowBirthModal] = useState<string | null>(null); // NPC ID or 'main'
  const [showNpcDetails, setShowNpcDetails] = useState<string | null>(null); // NPC ID or 'main'

  // Phone States
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [phoneApp, setPhoneApp] = useState<'home'|'browser'|'playstore'|'games'|'video'|'bank'|'kuota'|'smarthome'|'assets'>('home');
  const [phoneData, setPhoneData] = useState({
      browserQuery: '',
      browserResult: '',
      isSearching: false,
      downloadedGames: config.savedPhoneData?.downloadedGames || [] as string[],
      activeGame: null as any,
      gameQuery: '',
      isPlayingGame: false,
      gameSource: null as string | null,
      gamePlayPrompt: null as { type: 'playstore' | 'custom' | 'saved', game?: any } | null,
      savedGames: config.savedPhoneData?.savedGames || [] as { id: string, title: string, source: string }[],
      videoQuery: '',
      isPlayingVideo: false,
      videoSource: null as string | null,
      videoType: null as 'youtube' | 'local' | 'url' | 'web' | null,
      savedVideos: config.savedPhoneData?.savedVideos || [] as { id: string, title: string, source: string, type: 'youtube' | 'local' | 'url' | 'web' }[],
      bankAmount: '',
      kuota: config.savedPhoneData?.kuota || 0
  });
  const [activeDevices, setActiveDevices] = useState<Record<string, boolean>>({});
  const [sleepTarget, setSleepTarget] = useState<'player' | 'npc' | 'both'>('both');
  const [sleepHours, setSleepHours] = useState(8);
  const [npcSleepUntil, setNpcSleepUntil] = useState<Date | null>(null);
  const [aiModel, setAiModel] = useState<string>(config.savedAiModel || 'gemini-3.1-pro-preview');
  const [activeMinigame, setActiveMinigame] = useState<'chess' | null>(null);

  const latestStateRef = useRef({
    playerHunger, playerThirst, playerSleepiness, playerBalance, playerBag,
    npcHunger: stats.hunger, npcThirst: stats.thirst, npcSleepiness: stats.sleepiness, npcBalance, npcBag: stats.bag,
    npcBreastSize: stats.breastSize, npcPregnancy: stats.pregnancy,
    npcImpregnatedBy: stats.impregnatedBy, npcIntimatePartners: stats.intimatePartners,
    nearbyNpcs
  });

  useEffect(() => {
    latestStateRef.current = {
        playerHunger, playerThirst, playerSleepiness, playerBalance, playerBag,
        npcHunger: stats.hunger, npcThirst: stats.thirst, npcSleepiness: stats.sleepiness, npcBalance, npcBag: stats.bag,
        npcBreastSize: stats.breastSize, npcPregnancy: stats.pregnancy,
        npcImpregnatedBy: stats.impregnatedBy, npcIntimatePartners: stats.intimatePartners,
        nearbyNpcs
    };
  }, [playerHunger, playerThirst, playerSleepiness, playerBalance, playerBag, stats, npcBalance, nearbyNpcs]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isSendingRef = useRef(false);

  // --- HELPERS ---

  useEffect(() => {
    if (activeChatTarget === 'main') {
        if (npcLocation.toLowerCase() !== playerLocation.toLowerCase()) {
            setActiveChatTarget(null);
        }
    } else if (activeChatTarget !== null) {
        const targetNpc = nearbyNpcs.find(n => n.id === activeChatTarget);
        if (!targetNpc || targetNpc.location?.toLowerCase() !== playerLocation.toLowerCase()) {
            setActiveChatTarget(null);
        }
    }
  }, [playerLocation, npcLocation, nearbyNpcs, activeChatTarget]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, showShop]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phoneData.isPlayingVideo) {
        interval = setInterval(() => {
            const hasData = checkAndUseData(5, true); // Consume 5MB per 5 seconds silently
            if (!hasData) {
                setPhoneData(prev => ({ ...prev, isPlayingVideo: false }));
                alert("Aplikasi dihentikan karena kuota habis.");
            }
        }, 5000);
    }
    return () => {
        if (interval) clearInterval(interval);
    };
  }, [phoneData.isPlayingVideo]); // Removed playerBag to prevent interval recreation

  // --- JOB & SALARY LOGIC ---

  const handleJobSelect = (job: Job) => {
    setPlayerJob(job);
    setShowJobs(false);
    logSystemEvent(`(Sistem: Pemain baru saja mendapatkan pekerjaan sebagai ${job.title} dengan gaji ${formatRupiah(job.salary)}/hari.)`);
  };

  const checkSalary = (newTime: Date) => {
    if (!playerJob) return;
    const isNextDay = newTime.getDate() !== lastPayDate.getDate() || newTime.getMonth() !== lastPayDate.getMonth() || newTime.getFullYear() !== lastPayDate.getFullYear();
    
    if (isNextDay) {
        const diffTime = Math.abs(newTime.getTime() - lastPayDate.getTime());
        const diffDays = Math.max(1, Math.floor(diffTime / (1000 * 60 * 60 * 24))); 
        const totalSalary = playerJob.salary * diffDays;
        setPlayerBalance(prev => prev + totalSalary);
        setLastPayDate(newTime);
        logSystemEvent(`(Sistem: Gaji masuk! Pemain menerima ${formatRupiah(totalSalary)} dari pekerjaan ${playerJob.title}.)`);
    }
  };

  // --- GAME LOOP ---

  const getBackgroundForTime = (date: Date) => {
      const hour = date.getHours();
      if (hour >= 5 && hour < 11) return 'Pagi';
      if (hour >= 11 && hour < 15) return 'Siang';
      if (hour >= 15 && hour < 18) return 'Sore';
      return 'Malam';
  };

  const processOtherNpcNeeds = (npcs: NearbyNpc[], hungerInc: number, thirstInc: number, sleepinessInc: number) => {
      let messages: string[] = [];
      const updatedNpcs = npcs.map(npc => {
          let newNpc = { ...npc };
          newNpc.hunger = Math.min(100, (newNpc.hunger || 0) + hungerInc);
          newNpc.thirst = Math.min(100, (newNpc.thirst || 0) + thirstInc);
          newNpc.sleepiness = Math.min(100, (newNpc.sleepiness || 0) + sleepinessInc);

          const isSameRoom = newNpc.location?.toLowerCase() === playerLocation.toLowerCase();

          if (newNpc.hunger >= 50) {
              const foodCost = 20000;
              if (newNpc.balance >= foodCost) {
                  newNpc.balance -= foodCost;
                  newNpc.hunger = Math.max(0, newNpc.hunger - 40);
                  if (isSameRoom) messages.push(`(Sistem: ${newNpc.name} pamit sebentar untuk membeli makanan dan makan.)`);
              }
          }
          if (newNpc.thirst >= 50) {
              const drinkCost = 10000;
              if (newNpc.balance >= drinkCost) {
                  newNpc.balance -= drinkCost;
                  newNpc.thirst = Math.max(0, newNpc.thirst - 40);
                  if (isSameRoom) messages.push(`(Sistem: ${newNpc.name} pamit sebentar untuk membeli minuman dan minum.)`);
              }
          }
          if (newNpc.sleepiness >= 60) {
              newNpc.sleepiness = Math.max(0, newNpc.sleepiness - 50);
              if (isSameRoom) messages.push(`(Sistem: ${newNpc.name} pamit untuk tidur sejenak karena mengantuk.)`);
          }

          return newNpc;
      });

      return { updatedNpcs, messages };
  };

  useEffect(() => {
    if (phoneData.isPlayingGame || phoneData.activeGame) return;
    const timer = setInterval(() => {
      const newTime = new Date(currentTime);
      newTime.setMinutes(newTime.getMinutes() + 1);
      setCurrentTime(newTime);
      
      // Check if NPC is sleeping
      let isNpcSleeping = false;
      if (npcSleepUntil && newTime < npcSleepUntil) {
          isNpcSleeping = true;
      } else if (npcSleepUntil && newTime >= npcSleepUntil) {
          setNpcSleepUntil(null);
          logSystemEvent(`(Sistem: ${stats.name} telah bangun dari tidurnya.)`);
      }

      // Normal stat increase per minute if not sleeping
      if (!isNpcSleeping) {
          setStats(prev => ({ 
              ...prev, 
              hunger: Math.min(100, prev.hunger + 0.08),
              thirst: Math.min(100, (prev.thirst || 0) + 0.12),
              sleepiness: Math.min(100, (prev.sleepiness || 0) + 0.06)
          }));
      } else {
          // Sleeping stat changes
          setStats(prev => ({ 
              ...prev, 
              hunger: Math.min(100, prev.hunger + 0.02),
              thirst: Math.min(100, (prev.thirst || 0) + 0.03),
              sleepiness: Math.max(0, (prev.sleepiness || 0) - 0.25)
          }));
          
          // Wake up early if too hungry or thirsty
          if (stats.hunger >= 80 || (stats.thirst || 0) >= 80) {
              setNpcSleepUntil(null);
              logSystemEvent(`(Sistem: ${stats.name} terbangun dari tidur karena merasa sangat lapar/haus.)`);
          }
      }

      setPlayerHunger(prev => Math.min(100, prev + 0.08));
      setPlayerThirst(prev => Math.min(100, prev + 0.12));
      setPlayerSleepiness(prev => Math.min(100, prev + 0.06));

      // Update nearby NPCs stats
      setNearbyNpcs(prev => {
          const { updatedNpcs, messages } = processOtherNpcNeeds(prev, 0.08, 0.12, 0.06);
          if (messages.length > 0) {
              setTimeout(() => {
                  messages.forEach(msg => logSystemEvent(msg));
              }, 0);
          }
          return updatedNpcs;
      });
      
      checkSalary(newTime);
      
      // Weather change logic
      if (Math.random() < 0.01) {
          const weathers = ['Cerah', 'Berawan', 'Hujan Gerimis', 'Hujan Deras', 'Badai', 'Mendung'];
          setWeather(weathers[Math.floor(Math.random() * weathers.length)]);
      }

      // NPC Auto-pay debt
      if (npcDebt > 0 && npcBalance > 0) {
          // NPC pays 10% of their balance or the full debt, whichever is smaller, occasionally
          if (Math.random() < 0.1) {
              const payment = Math.min(npcDebt, npcBalance, Math.floor(npcBalance * 0.1));
              if (payment > 0) {
                  setNpcBalance(prev => prev - payment);
                  setNpcDebt(prev => prev - payment);
                  logSystemEvent(`(Sistem: ${stats.name} membayar hutangnya sebesar ${formatRupiah(payment)}.)`);
              }
          }
      }
    }, 10000); 

    return () => clearInterval(timer);
  }, [currentTime, playerJob, lastPayDate, npcSleepUntil, stats.hunger, stats.thirst, npcDebt, npcBalance, phoneData.isPlayingGame, phoneData.activeGame]);

  useEffect(() => {
    const currentYear = currentTime.getFullYear();
    if (currentYear > lastYear) {
      const yearsPassed = currentYear - lastYear;
      setLastYear(currentYear);
      
      // Age main NPC
      setStats(prev => ({ ...prev, age: prev.age + yearsPassed }));
      
      // Age nearby NPCs
      setNearbyNpcs(prev => prev.map(npc => ({ ...npc, age: npc.age + yearsPassed })));
      
      logSystemEvent(`(Sistem: Tahun berganti menjadi ${currentYear}. Semua karakter bertambah usia ${yearsPassed} tahun.)`);
    }
  }, [currentTime, lastYear]);

  const skipTime = (amount: number, unit: 'hours' | 'days' | 'months' | 'years', isPlayerSleeping: boolean = false, isNpcSleepingParam: boolean = false) => {
    let totalHours = 0;
    if (unit === 'hours') { totalHours = amount; }
    if (unit === 'days') { totalHours = amount * 24; }
    if (unit === 'months') { totalHours = amount * 24 * 30; }
    if (unit === 'years') { totalHours = amount * 24 * 365; }

    const isNpcSleeping = isNpcSleepingParam || (npcSleepUntil && new Date(currentTime) < npcSleepUntil);

    // Calculate max hours before waking up due to hunger/thirst (80%)
    let maxHours = totalHours;
    let wakeUpReason = '';

    if (isPlayerSleeping) {
        const hoursToHunger80 = (80 - playerHunger) / 1.2;
        const hoursToThirst80 = (80 - playerThirst) / 1.8;
        if (hoursToHunger80 > 0 && hoursToHunger80 < maxHours) {
            maxHours = hoursToHunger80;
            wakeUpReason = 'Pemain terbangun karena sangat lapar.';
        }
        if (hoursToThirst80 > 0 && hoursToThirst80 < maxHours) {
            maxHours = hoursToThirst80;
            wakeUpReason = 'Pemain terbangun karena sangat haus.';
        }
    }

    if (isNpcSleeping) {
        const hoursToHunger80 = (80 - stats.hunger) / 1.2;
        const hoursToThirst80 = (80 - (stats.thirst || 0)) / 1.8;
        if (hoursToHunger80 > 0 && hoursToHunger80 < maxHours) {
            maxHours = hoursToHunger80;
            wakeUpReason = `${stats.name} terbangun karena sangat lapar.`;
        }
        if (hoursToThirst80 > 0 && hoursToThirst80 < maxHours) {
            maxHours = hoursToThirst80;
            wakeUpReason = `${stats.name} terbangun karena sangat haus.`;
        }
    }

    const actualHoursPassed = Math.max(0, maxHours);
    
    const newTime = new Date(currentTime);
    newTime.setHours(newTime.getHours() + actualHoursPassed);
    setCurrentTime(newTime);
    
    // Calculate stat changes based on sleeping state
    const hungerIncrease = actualHoursPassed * 5;
    const thirstIncrease = actualHoursPassed * 7;
    const sleepinessIncrease = actualHoursPassed * 4;
    
    // Sleeping modifiers
    const sleepingHungerIncrease = actualHoursPassed * 1.2; // Slower hunger when sleeping
    const sleepingThirstIncrease = actualHoursPassed * 1.8; // Slower thirst when sleeping
    const sleepingSleepinessDecrease = actualHoursPassed * 15; // Decrease sleepiness when sleeping
    
    setStats(prev => {
        let newHunger = prev.hunger;
        let newThirst = prev.thirst || 0;
        let newSleepiness = prev.sleepiness || 0;
        
        if (isNpcSleeping || (npcSleepUntil && newTime < npcSleepUntil)) {
            newHunger += sleepingHungerIncrease;
            newThirst += sleepingThirstIncrease;
            newSleepiness -= sleepingSleepinessDecrease;
        } else {
            newHunger += hungerIncrease;
            newThirst += thirstIncrease;
            newSleepiness += sleepinessIncrease;
        }
        
        return { 
            ...prev, 
            hunger: Math.min(100, Math.max(0, newHunger)),
            thirst: Math.min(100, Math.max(0, newThirst)),
            sleepiness: Math.min(100, Math.max(0, newSleepiness))
        };
    });
    
    setPlayerHunger(prev => Math.min(100, Math.max(0, prev + (isPlayerSleeping ? sleepingHungerIncrease : hungerIncrease))));
    setPlayerThirst(prev => Math.min(100, Math.max(0, prev + (isPlayerSleeping ? sleepingThirstIncrease : thirstIncrease))));
    setPlayerSleepiness(prev => Math.min(100, Math.max(0, prev + (isPlayerSleeping ? -sleepingSleepinessDecrease : sleepinessIncrease))));
    
    // Update nearby NPCs stats during skip time
    setNearbyNpcs(prev => {
        const { updatedNpcs, messages } = processOtherNpcNeeds(prev, hungerIncrease, thirstIncrease, sleepinessIncrease);
        if (messages.length > 0) {
            setTimeout(() => {
                messages.forEach(msg => logSystemEvent(msg));
            }, 0);
        }
        return updatedNpcs;
    });

    checkSalary(newTime);

    if (wakeUpReason) {
        logSystemEvent(`(Sistem: ${wakeUpReason})`);
        if (isNpcSleeping) setNpcSleepUntil(null);
    } else if (npcSleepUntil && newTime >= npcSleepUntil) {
        setNpcSleepUntil(null);
        logSystemEvent(`(Sistem: ${stats.name} telah bangun dari tidurnya.)`);
    }
  };

  // --- SHOP LOGIC ---

  const addToCart = (item: ShopItem) => {
    setCart(prev => {
        const existing = prev.find(i => i.item.id === item.id);
        if (existing) {
            return prev.map(i => i.item.id === item.id ? { ...i, qty: i.qty + 1 } : i);
        }
        return [...prev, { item, qty: 1 }];
    });
  };

  const calculateTotal = () => cart.reduce((acc, curr) => acc + (curr.item.price * curr.qty), 0);

  const handleBuy = () => {
    const total = calculateTotal();
    if (total === 0) return;
    
    let payer: 'player' | 'npc' = 'player';

    if (playerBalance >= total) {
        setPlayerBalance(prev => prev - total);
        payer = 'player';
    } else if (npcBalance >= total) {
        setNpcBalance(prev => prev - total);
        payer = 'npc';
        logSystemEvent(`(Sistem: Saldo Pemain tidak cukup (${formatRupiah(playerBalance)}). Transaksi sebesar ${formatRupiah(total)} dibayar menggunakan Saldo NPC.)`);
    } else {
        handleGameEvent(`(Sistem: Transaksi gagal. Saldo Pemain dan NPC tidak cukup untuk membayar ${formatRupiah(total)}!)`, undefined, true);
        return;
    }
    
    setLastPayer(payer);
    setShowBagSelection(true);
  };

  const finalizePurchase = (target: 'player' | 'npc') => {
    const newItems: InventoryItem[] = cart.map(c => ({ ...c.item, quantity: c.qty }));
    let newPlayerBag = playerBag || [];
    let newNpcBag = stats.bag || [];

    if (target === 'player') {
        newPlayerBag = mergeInventory(newPlayerBag, newItems);
        setPlayerBag(newPlayerBag);
    } else {
        newNpcBag = mergeInventory(newNpcBag, newItems);
        setStats(prev => ({ ...prev, bag: newNpcBag }));
    }
    setCart([]);
    setShowBagSelection(false);
    setShowShop(false);

    // LOGIKA PESAN SANGAT SPESIFIK: Siapa Bayar? Siapa Terima?
    const itemsList = newItems.map(i => `${i.name} (${i.quantity})`).join(', ');
    let eventMsg = "";

    if (lastPayer === 'player') {
        if (target === 'player') {
            eventMsg = `(Sistem: Pemain membeli ${itemsList} menggunakan uangnya sendiri dan memasukkannya ke Tas Pemain.)`;
        } else {
            eventMsg = `(Sistem: Pemain membelikan ${itemsList} untuk ${stats.name} (hadiah) dan memasukkannya ke Tas ${stats.name}.)`;
        }
    } else {
        // NPC Paid
        if (target === 'npc') {
            eventMsg = `(Sistem: ${stats.name} memutuskan membeli ${itemsList} menggunakan uangnya sendiri dan menyimpannya di Tasnya. Dia sadar ini barang miliknya.)`;
        } else {
            eventMsg = `(Sistem: ${stats.name} mentraktir Pemain dengan membelikan ${itemsList} menggunakan uangnya sendiri dan memberikannya ke Tas Pemain.)`;
        }
    }

    handleGameEvent(eventMsg, { overridePlayerBag: newPlayerBag, overrideNpcBag: newNpcBag }, true);
  };

  const findItemByFuzzyName = (inventory: InventoryItem[], nameToFind: string) => {
    if (!nameToFind) return undefined;
    const lowerName = nameToFind.toLowerCase();
    
    // Synonym mapping
    const synonyms: Record<string, string[]> = {
        'hp': ['smartphone', 'handphone', 'ponsel', 'telepon'],
        'smartphone': ['hp', 'handphone', 'ponsel', 'telepon'],
        'handphone': ['hp', 'smartphone', 'ponsel', 'telepon'],
        'ponsel': ['hp', 'smartphone', 'handphone', 'telepon'],
        'kendaraan': ['motor', 'mobil', 'sepeda motor'],
        'motor': ['kendaraan', 'sepeda motor'],
        'mobil': ['kendaraan']
    };

    // Exact match first
    let found = (inventory || []).find(i => i.name.toLowerCase() === lowerName);
    if (found) return found;
    
    // Synonym match
    if (synonyms[lowerName]) {
        found = (inventory || []).find(i => synonyms[lowerName].some(syn => i.name.toLowerCase().includes(syn)));
        if (found) return found;
    }
    
    // Then substring match
    found = (inventory || []).find(i => {
        const iName = i.name.toLowerCase();
        
        // Check if any synonym of lowerName is in iName
        const hasSynonym = Object.keys(synonyms).some(key => lowerName.includes(key) && synonyms[key].some(syn => iName.includes(syn)));
        if (hasSynonym) return true;

        return iName.includes(lowerName) || lowerName.includes(iName);
    });
    if (found) return found;

    // Then word by word match (e.g. "Air Galon" matches "Galon Air Mineral")
    const searchWords = lowerName.split(' ').filter(w => w.length > 2);
    if (searchWords.length > 0) {
        found = (inventory || []).find(i => {
            const iName = i.name.toLowerCase();
            return searchWords.every(word => iName.includes(word));
        });
    }
    return found;
  };

  const mergeInventory = (current: InventoryItem[], incoming: InventoryItem[]) => {
    const updated = [...(current || [])];
    incoming.forEach(incItem => {
        const existingIndex = updated.findIndex(i => i.name.toLowerCase() === incItem.name.toLowerCase());
        if (existingIndex > -1) {
            updated[existingIndex].quantity = Number((updated[existingIndex].quantity + incItem.quantity).toFixed(4));
            if (incItem.unit) updated[existingIndex].unit = incItem.unit;
        } else {
            if (incItem.capacity !== undefined && incItem.currentCapacity === undefined) {
                updated.push({ ...incItem, currentCapacity: 0 });
            } else {
                updated.push(incItem);
            }
        }
    });
    return updated;
  };

  // --- CONSUMPTION LOGIC ---

  const consumeItem = (fromBag: 'player' | 'npc', itemId: string, method: 'self' | 'together' | 'give', amount: number = 1, targetName?: string) => {
    const sourceBag = fromBag === 'player' ? playerBag : stats.bag;
    const item = sourceBag.find(i => i.id === itemId);
    if (!item || item.quantity < amount) return;

    if (item.type === 'elektronik' && (item.name.toLowerCase().includes('hp') || item.name.toLowerCase().includes('smartphone') || item.name.toLowerCase().includes('handphone'))) {
        setShowPhoneModal(true);
        setShowInventory(null);
        return;
    }

    const reduction = (item.hungerReduction || 0) * amount;
    let eventDescription = "";
    let newPlayerHunger = playerHunger;
    let newPlayerThirst = playerThirst;
    let newPlayerSleepiness = playerSleepiness;
    let newNpcHunger = stats.hunger;
    let newNpcThirst = stats.thirst || 0;
    let newNpcSleepiness = stats.sleepiness || 0;
    
    const isAsset = ['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(item.type);
    const isDrink = !isAsset && (item.type === 'minuman' || /\b(es|jus|susu|teh|air|kopi|galon|gelas|botol|dispenser)\b/i.test(item.name));
    const isFood = !isAsset && ['makanan', 'gorengan', 'cemilan', 'roti', 'dessert', 'kue'].includes(item.type);
    const isCoffee = !isAsset && (/\bkopi\b/i.test(item.name) || /\bkopi\b/i.test(item.type));
    const isClothing = item.type === 'baju' || item.type === 'perhiasan';
    const isConsumable = (isDrink || isFood || isCoffee);
    const isRefill = item.refillAmount !== undefined;
    
    let verb = 'menggunakan';
    let noun = 'barang';
    
    if (isDrink || isCoffee) { verb = 'meminum'; noun = 'minuman'; }
    else if (isFood) { verb = 'memakan'; noun = 'makanan'; }
    else if (isClothing) { verb = 'memakai'; noun = 'pakaian/perhiasan'; }
    else if (isAsset) { verb = 'menggunakan/menempati'; noun = 'aset/properti'; }
    else if (isRefill) { verb = 'menggunakan'; noun = 'item isi ulang'; }
    
    let newPlayerBag = playerBag || [];
    let newNpcBag = stats.bag || [];
    let newNearbyNpcs = [...nearbyNpcs];
    
    const actualTargetName = (targetName || stats.name).trim();
    const isTargetMainNpc = actualTargetName.toLowerCase() === stats.name.toLowerCase().trim();
    const targetNearbyNpcIndex = newNearbyNpcs.findIndex(n => n.name.toLowerCase().trim() === actualTargetName.toLowerCase());

    // Special check for refill items
    if (isRefill && method === 'self') {
        const targetBag = fromBag === 'player' ? playerBag : stats.bag;
        const phoneIndex = targetBag.findIndex(i => i.type === 'elektronik' && (i.name.toLowerCase().includes('hp') || i.name.toLowerCase().includes('smartphone') || i.name.toLowerCase().includes('handphone')));
        
        if (phoneIndex === -1 && (item.unit === 'Pulsa' || item.unit === 'Kuota')) {
            alert(`Kamu tidak memiliki HP untuk diisi ${item.unit}!`);
            return;
        }
    }

    // Hanya kurangi quantity jika barang tersebut bisa dikonsumsi (makanan/minuman), item isi ulang, atau diberikan ke orang lain
    if (isConsumable || isRefill || method === 'give') {
        if (fromBag === 'player') {
            newPlayerBag = reduceItemQuantity(playerBag, itemId, amount);
            setPlayerBag(newPlayerBag);
        } else {
            newNpcBag = reduceItemQuantity(stats.bag, itemId, amount);
            setStats(prev => ({ ...prev, bag: newNpcBag }));
        }
    }
    
    if (fromBag === 'player') {
        if (method === 'self') {
            if (isRefill) {
                const phoneIndex = newPlayerBag.findIndex(i => i.type === 'elektronik' && (i.name.toLowerCase().includes('hp') || i.name.toLowerCase().includes('smartphone') || i.name.toLowerCase().includes('handphone')));
                if (phoneIndex !== -1) {
                    const phone = newPlayerBag[phoneIndex];
                    if (item.unit === 'Kuota') {
                        newPlayerBag[phoneIndex] = { ...phone, dataQuota: (phone.dataQuota || 0) + (item.refillAmount || 0) * amount };
                        eventDescription = `(Sistem: Kamu mengisi ulang ${item.unit} HP-mu sebanyak ${(item.refillAmount || 0) * amount} MB menggunakan ${amount}x ${item.name}.)`;
                    } else if (item.unit === 'Pulsa') {
                        newPlayerBag[phoneIndex] = { ...phone, pulsa: (phone.pulsa || 0) + (item.refillAmount || 0) * amount };
                        eventDescription = `(Sistem: Kamu mengisi ulang ${item.unit} HP-mu sebanyak ${(item.refillAmount || 0) * amount} menggunakan ${amount}x ${item.name}.)`;
                    } else {
                        eventDescription = `(Sistem: Kamu menggunakan ${amount}x ${item.name}.)`;
                    }
                    setPlayerBag(newPlayerBag);
                }
            } else if (isConsumable) {
                if (isDrink || isCoffee) {
                    newPlayerThirst = Math.max(0, playerThirst - reduction);
                    setPlayerThirst(newPlayerThirst);
                    if (isCoffee) {
                        newPlayerSleepiness = Math.max(0, playerSleepiness - reduction);
                        setPlayerSleepiness(newPlayerSleepiness);
                    }
                    eventDescription = `(Sistem: Kamu mengambil ${amount}x ${noun} ${item.name} dari tasmu dan ${verb}nya sendirian. Porsi 1 orang, haus pemain berkurang${isCoffee ? ' dan ngantuk berkurang' : ''}.)`;
                } else if (isFood) {
                    newPlayerHunger = Math.max(0, playerHunger - reduction);
                    setPlayerHunger(newPlayerHunger);
                    eventDescription = `(Sistem: Kamu mengambil ${amount}x ${noun} ${item.name} dari tasmu dan ${verb}nya sendirian. Porsi 1 orang, lapar pemain berkurang.)`;
                }
            } else if (isClothing) {
                eventDescription = `(Sistem: Kamu memakai ${noun} ${item.name} dari tasmu.)`;
            } else if (isAsset) {
                eventDescription = `(Sistem: Kamu menggunakan/menempati ${noun} ${item.name} milikmu.)`;
            } else {
                eventDescription = `(Sistem: Kamu menggunakan/memeriksa ${noun} ${item.name} dari tasmu.)`;
            }
        } else if (method === 'give') {
            if (isConsumable) {
                if (isTargetMainNpc) {
                    if (isDrink || isCoffee) {
                        newNpcThirst = Math.max(0, (stats.thirst || 0) - reduction);
                        setStats(prev => ({ ...prev, thirst: newNpcThirst }));
                        if (isCoffee) {
                            newNpcSleepiness = Math.max(0, (stats.sleepiness || 0) - reduction);
                            setStats(prev => ({ ...prev, sleepiness: newNpcSleepiness }));
                        }
                    } else if (isFood) {
                        newNpcHunger = Math.max(0, stats.hunger - reduction);
                        setStats(prev => ({ ...prev, hunger: newNpcHunger }));
                    }
                }
                eventDescription = `(Sistem: Kamu memberikan ${amount}x ${noun} ${item.name} kepada ${actualTargetName}. ${actualTargetName} menerimanya dan ${verb}nya.)`;
            } else {
                if (isTargetMainNpc) {
                    newNpcBag = mergeInventory(newNpcBag, [{...item, quantity: amount}]);
                    setStats(prev => ({ ...prev, bag: newNpcBag }));
                } else if (targetNearbyNpcIndex !== -1) {
                    newNearbyNpcs[targetNearbyNpcIndex].bag = mergeInventory(newNearbyNpcs[targetNearbyNpcIndex].bag || [], [{...item, quantity: amount}]);
                    setNearbyNpcs(newNearbyNpcs);
                }
                eventDescription = `(Sistem: Kamu memberikan ${amount}x ${noun} ${item.name} kepada ${actualTargetName}. Barang tersebut sekarang berada di tas ${actualTargetName}.)`;
            }
        } else if (method === 'together') {
            if (isConsumable) {
                if (isDrink || isCoffee) {
                    newPlayerThirst = Math.max(0, playerThirst - (reduction / 2));
                    setPlayerThirst(newPlayerThirst);
                    if (isCoffee) {
                        newPlayerSleepiness = Math.max(0, playerSleepiness - (reduction / 2));
                        setPlayerSleepiness(newPlayerSleepiness);
                    }
                    if (isTargetMainNpc) {
                        newNpcThirst = Math.max(0, (stats.thirst || 0) - (reduction / 2));
                        setStats(prev => ({ ...prev, thirst: newNpcThirst }));
                        if (isCoffee) {
                            newNpcSleepiness = Math.max(0, (stats.sleepiness || 0) - (reduction / 2));
                            setStats(prev => ({ ...prev, sleepiness: newNpcSleepiness }));
                        }
                    }
                } else if (isFood) {
                    newPlayerHunger = Math.max(0, playerHunger - (reduction / 2));
                    setPlayerHunger(newPlayerHunger);
                    if (isTargetMainNpc) {
                        newNpcHunger = Math.max(0, stats.hunger - (reduction / 2));
                        setStats(prev => ({ ...prev, hunger: newNpcHunger }));
                    }
                }
                eventDescription = `(Sistem: Kamu mengajak ${actualTargetName} berbagi ${amount}x ${noun} ${item.name}. Kalian berdua ${verb}nya bersama-sama (setengah porsi masing-masing).)`;
            } else {
                eventDescription = `(Sistem: Kamu mengajak ${actualTargetName} menggunakan ${noun} ${item.name} bersama-sama.)`;
            }
        }
    } else {
        if (method === 'self') {
            if (isRefill) {
                const phoneIndex = newNpcBag.findIndex(i => i.type === 'elektronik' && (i.name.toLowerCase().includes('hp') || i.name.toLowerCase().includes('smartphone') || i.name.toLowerCase().includes('handphone')));
                if (phoneIndex !== -1) {
                    const phone = newNpcBag[phoneIndex];
                    if (item.unit === 'Kuota') {
                        newNpcBag[phoneIndex] = { ...phone, dataQuota: (phone.dataQuota || 0) + (item.refillAmount || 0) * amount };
                        eventDescription = `(Sistem: ${stats.name} mengisi ulang ${item.unit} HP-nya sebanyak ${(item.refillAmount || 0) * amount} MB menggunakan ${amount}x ${item.name}.)`;
                    } else if (item.unit === 'Pulsa') {
                        newNpcBag[phoneIndex] = { ...phone, pulsa: (phone.pulsa || 0) + (item.refillAmount || 0) * amount };
                        eventDescription = `(Sistem: ${stats.name} mengisi ulang ${item.unit} HP-nya sebanyak ${(item.refillAmount || 0) * amount} menggunakan ${amount}x ${item.name}.)`;
                    } else {
                        eventDescription = `(Sistem: ${stats.name} menggunakan ${amount}x ${item.name}.)`;
                    }
                    setStats(prev => ({ ...prev, bag: newNpcBag }));
                } else {
                    eventDescription = `(Sistem: ${stats.name} mencoba mengisi ulang ${item.unit} tetapi tidak memiliki HP.)`;
                }
            } else if (isConsumable) {
                if (isDrink || isCoffee) {
                    newNpcThirst = Math.max(0, (stats.thirst || 0) - reduction);
                    setStats(prev => ({ ...prev, thirst: newNpcThirst }));
                    if (isCoffee) {
                        newNpcSleepiness = Math.max(0, (stats.sleepiness || 0) - reduction);
                        setStats(prev => ({ ...prev, sleepiness: newNpcSleepiness }));
                    }
                    eventDescription = `(Sistem: ${stats.name} merasa haus. Dia membuka tasnya sendiri, mengambil ${amount}x ${noun} ${item.name} miliknya, dan ${verb}nya sampai habis. Dia tahu ini minuman dia sendiri, bukan pemberian pemain.)`;
                } else if (isFood) {
                    newNpcHunger = Math.max(0, stats.hunger - reduction);
                    setStats(prev => ({ ...prev, hunger: newNpcHunger }));
                    eventDescription = `(Sistem: ${stats.name} merasa lapar. Dia membuka tasnya sendiri, mengambil ${amount}x ${noun} ${item.name} miliknya, dan ${verb}nya sampai habis. Dia tahu ini makanan dia sendiri, bukan pemberian pemain.)`;
                }
            } else if (isClothing) {
                eventDescription = `(Sistem: ${stats.name} memakai ${noun} ${item.name} miliknya.)`;
                if (item.type === 'baju') {
                    setStats(prev => ({ ...prev, clothing: { ...prev.clothing, top: item.name } }));
                }
            } else if (isAsset) {
                eventDescription = `(Sistem: ${stats.name} menggunakan/menempati ${noun} ${item.name} miliknya.)`;
            } else {
                eventDescription = `(Sistem: ${stats.name} menggunakan/memeriksa ${noun} ${item.name} miliknya.)`;
            }
        } else if (method === 'give') {
            if (isConsumable) {
                if (isDrink || isCoffee) {
                    newPlayerThirst = Math.max(0, playerThirst - reduction);
                    setPlayerThirst(newPlayerThirst);
                    if (isCoffee) {
                        newPlayerSleepiness = Math.max(0, playerSleepiness - reduction);
                        setPlayerSleepiness(newPlayerSleepiness);
                    }
                } else if (isFood) {
                    newPlayerHunger = Math.max(0, playerHunger - reduction);
                    setPlayerHunger(newPlayerHunger);
                }
                eventDescription = `(Sistem: ${stats.name} mengeluarkan ${amount}x ${noun} ${item.name} dari tasnya dan memberikannya kepadamu. Kamu ${verb}nya.)`;
            } else {
                // Transfer barang ke tas Pemain
                newPlayerBag = mergeInventory(newPlayerBag, [{...item, quantity: amount}]);
                setPlayerBag(newPlayerBag);
                eventDescription = `(Sistem: ${stats.name} memberikan ${amount}x ${noun} ${item.name} kepadamu. Barang tersebut sekarang berada di tasmu.)`;
            }
        } else if (method === 'together') {
            if (isConsumable) {
                if (isDrink || isCoffee) {
                    newPlayerThirst = Math.max(0, playerThirst - (reduction / 2));
                    newNpcThirst = Math.max(0, (stats.thirst || 0) - (reduction / 2));
                    setPlayerThirst(newPlayerThirst);
                    setStats(prev => ({ ...prev, thirst: newNpcThirst }));
                    if (isCoffee) {
                        newPlayerSleepiness = Math.max(0, playerSleepiness - (reduction / 2));
                        newNpcSleepiness = Math.max(0, (stats.sleepiness || 0) - (reduction / 2));
                        setPlayerSleepiness(newPlayerSleepiness);
                        setStats(prev => ({ ...prev, sleepiness: newNpcSleepiness }));
                    }
                } else if (isFood) {
                    newPlayerHunger = Math.max(0, playerHunger - (reduction / 2));
                    newNpcHunger = Math.max(0, stats.hunger - (reduction / 2));
                    setPlayerHunger(newPlayerHunger);
                    setStats(prev => ({ ...prev, hunger: newNpcHunger }));
                }
                eventDescription = `(Sistem: ${stats.name} menawarkan untuk berbagi ${amount}x ${noun} ${item.name} denganmu. Kalian berdua ${verb}nya bersama (setengah porsi).)`;
            } else {
                eventDescription = `(Sistem: ${stats.name} mengajakmu menggunakan ${noun} ${item.name} miliknya bersama-sama.)`;
            }
        }
    }

    setShowInventory(null);
    setConsumeConfig(null);
    handleGameEvent(eventDescription, { 
        overrideNpcHunger: newNpcHunger, 
        overridePlayerHunger: newPlayerHunger,
        overrideNpcThirst: newNpcThirst,
        overridePlayerThirst: newPlayerThirst,
        overrideNpcSleepiness: newNpcSleepiness,
        overridePlayerSleepiness: newPlayerSleepiness,
        overridePlayerBag: newPlayerBag,
        overrideNpcBag: newNpcBag
    }, true);
  };

  const reduceItemQuantity = (inventory: InventoryItem[], itemId: string, amount: number = 1) => {
    return (inventory || []).map(i => {
        if (i.id === itemId) {
            const newQty = Number((i.quantity - amount).toFixed(4));
            return { ...i, quantity: newQty };
        }
        return i;
    }).filter(i => i.quantity > 0);
  };

  const handlePayDebt = (target: 'player' | 'npc') => {
    const debtAmount = target === 'player' ? playerDebt : npcDebt;
    const targetName = target === 'player' ? 'Pemain' : stats.name;
    const amountStr = prompt(`Masukkan jumlah yang ingin dibayar untuk hutang ${targetName} (Total: ${formatRupiah(debtAmount)}):`);
    if (!amountStr) return;
    
    const amount = parseInt(amountStr.replace(/[^0-9]/g, ''));
    if (isNaN(amount) || amount <= 0) return;
    
    const actualAmount = Math.min(amount, debtAmount);
    
    if (playerBalance >= actualAmount) {
        const newBalance = playerBalance - actualAmount;
        setPlayerBalance(newBalance);
        if (target === 'player') {
            setPlayerDebt(prev => prev - actualAmount);
        } else {
            setNpcDebt(prev => prev - actualAmount);
        }
        handleGameEvent(`(Sistem: Pemain membayar hutang ${targetName} sebesar ${formatRupiah(actualAmount)}.)`, { overridePlayerBalance: newBalance }, true);
    } else {
        alert('Uang pemain tidak cukup!');
    }
  };

  const handleRecoverFaint = (type: 'cheap' | 'medium' | 'expensive') => {
    let cost = 0;
    let recoveryMultiplier = 0;
    
    if (type === 'cheap') { cost = 50000; recoveryMultiplier = 0.5; }
    else if (type === 'medium') { cost = 100000; recoveryMultiplier = 0.25; }
    else if (type === 'expensive') { cost = 200000; recoveryMultiplier = 0; }

    const playerFainted = playerHunger >= 100 || playerThirst >= 100 || playerSleepiness >= 100;
    const npcFainted = stats.hunger >= 100 || (stats.thirst || 0) >= 100 || (stats.sleepiness || 0) >= 100;

    let newPlayerHunger = playerHunger;
    let newPlayerThirst = playerThirst;
    let newPlayerSleepiness = playerSleepiness;
    let newNpcHunger = stats.hunger;
    let newNpcThirst = stats.thirst || 0;
    let newNpcSleepiness = stats.sleepiness || 0;

    let newPlayerBalance = playerBalance;
    let newNpcBalance = npcBalance;

    if (playerFainted) {
        newPlayerHunger = playerHunger * recoveryMultiplier;
        newPlayerThirst = playerThirst * recoveryMultiplier;
        newPlayerSleepiness = playerSleepiness * recoveryMultiplier;
        setPlayerHunger(newPlayerHunger);
        setPlayerThirst(newPlayerThirst);
        setPlayerSleepiness(newPlayerSleepiness);
        
        if (playerBalance >= cost) {
            newPlayerBalance = playerBalance - cost;
            setPlayerBalance(newPlayerBalance);
        } else {
            setPlayerDebt(prev => prev + cost);
        }
    }

    if (npcFainted) {
        newNpcHunger = stats.hunger * recoveryMultiplier;
        newNpcThirst = (stats.thirst || 0) * recoveryMultiplier;
        newNpcSleepiness = (stats.sleepiness || 0) * recoveryMultiplier;
        setStats(prev => ({
            ...prev,
            hunger: newNpcHunger,
            thirst: newNpcThirst,
            sleepiness: newNpcSleepiness
        }));

        if (npcBalance >= cost) {
            newNpcBalance = npcBalance - cost;
            setNpcBalance(newNpcBalance);
        } else {
            setNpcDebt(prev => prev + cost);
        }
    }

    handleGameEvent(`(Sistem: Pemulihan medis dilakukan. Biaya: ${formatRupiah(cost)} per orang yang pingsan.)`, {
        overrideNpcHunger: newNpcHunger,
        overridePlayerHunger: newPlayerHunger,
        overrideNpcThirst: newNpcThirst,
        overridePlayerThirst: newPlayerThirst,
        overrideNpcSleepiness: newNpcSleepiness,
        overridePlayerSleepiness: newPlayerSleepiness,
        overridePlayerBalance: newPlayerBalance,
        overrideNpcBalance: newNpcBalance
    }, true);
  };

  const checkAndUseData = (mb: number, silent: boolean = false): boolean => {
      const phone = playerBagRef.current.find(i => i.type === 'elektronik' && (i.name.toLowerCase().includes('hp') || i.name.toLowerCase().includes('smartphone') || i.name.toLowerCase().includes('handphone')));
      if (!phone) {
          if (!silent) alert("Kamu tidak memiliki HP!");
          return false;
      }
      if ((phone.dataQuota || 0) < mb) {
          if (!silent) alert(`Kuota internet tidak cukup! Butuh ${mb}MB.`);
          return false;
      }
      setPlayerBag(prev => prev.map(i => i.id === phone.id ? { ...i, dataQuota: (i.dataQuota || 0) - mb } : i));
      return true;
  };

  const handleGoogleSearch = async () => {
      if (!phoneData.browserQuery) return;
      if (!checkAndUseData(5)) return;
      setPhoneData(prev => ({ ...prev, isSearching: true, browserResult: '' }));
      try {
          const prompt = `You are Google Search. The user searched for: "${phoneData.browserQuery}". Provide a concise, realistic search result summary in Indonesian.`;
          const result = await getChatResponse(prompt, [], "Google", "Search Engine", "Website", "User is searching the internet", aiModel); 
          setPhoneData(prev => ({ ...prev, browserResult: result, isSearching: false }));
      } catch (e) {
          setPhoneData(prev => ({ ...prev, browserResult: 'Koneksi terputus.', isSearching: false }));
      }
  };

  const handleDownloadGame = (game: any) => {
      if (phoneData.downloadedGames.includes(game.id)) return;
      if (!checkAndUseData(game.size)) return;
      setPhoneData(prev => ({ ...prev, downloadedGames: [...prev.downloadedGames, game.id] }));
      alert(`${game.name} berhasil diunduh!`);
  };

  const handlePlayGame = (game: any) => {
      setPhoneData(prev => ({ ...prev, gamePlayPrompt: { type: 'playstore', game } }));
  };

  const handleDeletePlaystoreGame = (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      setPhoneData(prev => ({
          ...prev,
          downloadedGames: prev.downloadedGames.filter(gameId => gameId !== id)
      }));
  };

  const handlePlayCustomGame = () => {
      if (!phoneData.gameQuery) return;
      setPhoneData(prev => ({ ...prev, gamePlayPrompt: { type: 'custom' } }));
  };

  const handleSaveCustomGame = () => {
      if (!phoneData.gameSource) return;
      const newGame = {
          id: Date.now().toString(),
          title: phoneData.gameQuery || 'Game Tersimpan',
          source: phoneData.gameSource
      };
      setPhoneData(prev => ({
          ...prev,
          savedGames: [...prev.savedGames, newGame]
      }));
      alert("Game berhasil disimpan ke daftar!");
  };

  const handlePlaySavedCustomGame = (game: { id: string, title: string, source: string }) => {
      setPhoneData(prev => ({ ...prev, gamePlayPrompt: { type: 'saved', game } }));
  };

  const handleConfirmPlayGame = (minutes: number) => {
      const requiredMb = minutes * 60; // 1MB per second = 60MB per minute
      if (!checkAndUseData(requiredMb, true)) {
          alert(`Kuota internet tidak cukup! Butuh ${requiredMb}MB untuk bermain ${minutes} menit.`);
          return;
      }
      
      // Skip time by the amount of minutes played
      skipTime(minutes / 60, 'hours');
      
      const prompt = phoneData.gamePlayPrompt;
      if (!prompt) return;

      if (prompt.type === 'playstore') {
          setPhoneData(prev => ({ ...prev, activeGame: prompt.game, gamePlayPrompt: null }));
      } else if (prompt.type === 'custom') {
          setPhoneData(prev => ({ 
              ...prev, 
              isPlayingGame: true, 
              gameSource: prev.gameQuery,
              gamePlayPrompt: null 
          }));
      } else if (prompt.type === 'saved') {
          setPhoneData(prev => ({
              ...prev,
              isPlayingGame: true,
              gameQuery: prompt.game.title,
              gameSource: prompt.game.source,
              gamePlayPrompt: null
          }));
      }
  };

  const handleDeleteCustomGame = (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      setPhoneData(prev => ({
          ...prev,
          savedGames: prev.savedGames.filter(g => g.id !== id)
      }));
  };

  const handlePlayVideo = (source: 'internet' | 'gallery', title?: string) => {
      if (source === 'internet') {
          if (!phoneData.videoQuery) return;
          if (!checkAndUseData(1, true)) {
              alert("Kuota internet tidak cukup untuk memutar video!");
              return;
          }
          
          let url = phoneData.videoQuery;
          let type: 'youtube' | 'url' | 'web' = 'web';
          
          // Parse YouTube URL
          const ytMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i);
          if (ytMatch && ytMatch[1]) {
              url = `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1`;
              type = 'youtube';
          } else if (url.includes('youtube.com/results?search_query=')) {
              const query = new URL(url).searchParams.get('search_query');
              url = `https://www.youtube.com/embed?listType=search&list=${query}`;
              type = 'youtube';
          } else if (!url.startsWith('http') && !url.includes('.')) {
              // If it's just a search query, try to use YouTube search embed
              url = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(url)}`;
              type = 'youtube';
          } else {
              if (!url.startsWith('http')) {
                  url = 'https://' + url;
              }
              if (url.match(/\.(mp4|webm|ogg)$/i)) {
                  type = 'url';
              } else {
                  type = 'web';
              }
          }
          
          setPhoneData(prev => ({ 
              ...prev, 
              isPlayingVideo: true, 
              videoSource: url,
              videoType: type
          }));
      } else if (source === 'gallery') {
          // Trigger file input
          document.getElementById('local-video-upload')?.click();
      }
  };

  const handleLocalVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          if (!checkAndUseData(1, true)) {
              alert("Kuota internet tidak cukup untuk memutar video!");
              return;
          }
          const url = URL.createObjectURL(file);
          setPhoneData(prev => ({
              ...prev, 
              isPlayingVideo: true, 
              videoQuery: file.name,
              videoSource: url,
              videoType: 'local'
          }));
      }
  };

  const handleSaveVideo = () => {
      if (!phoneData.videoSource || !phoneData.videoType) return;
      const newVideo = {
          id: Date.now().toString(),
          title: phoneData.videoQuery || 'Video Tersimpan',
          source: phoneData.videoSource,
          type: phoneData.videoType
      };
      setPhoneData(prev => ({
          ...prev,
          savedVideos: [...prev.savedVideos, newVideo]
      }));
      alert("Video berhasil disimpan ke galeri!");
  };

  const handlePlaySavedVideo = (video: { id: string, title: string, source: string, type: 'youtube' | 'local' | 'url' | 'web' }) => {
      if (!checkAndUseData(1, true)) {
          alert("Kuota internet tidak cukup untuk memutar video!");
          return;
      }
      setPhoneData(prev => ({
          ...prev,
          isPlayingVideo: true,
          videoQuery: video.title,
          videoSource: video.source,
          videoType: video.type
      }));
  };

  const handleDeleteVideo = (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      setPhoneData(prev => ({
          ...prev,
          savedVideos: prev.savedVideos.filter(v => v.id !== id)
      }));
  };

  const handleCook = () => {
    if (cookIngredients.length === 0) return;

    let bestMatch: ShopItem | null = null;
    let matchType: 'exact' | 'extra' | 'missing' | 'none' = 'none';
    let maxPortions = 1;

    // Check if we are cooking a specific recipe from the "Resep Saya" section
    // We can infer this if the cookIngredients exactly match a recipe's requirements
    const recipes = playerBag.filter(i => i.type === 'resep');
    
    for (const r of recipes) {
        if (!r.recipe) continue;
        const reqs = r.recipe;
        let hasAllCore = true;
        let missingCount = 0;
        let extraCount = 0;
        let currentRecipeMaxPortions = Infinity;
        
        for (const req of reqs) {
            const found = cookIngredients.find(s => s.item.name.toLowerCase() === req.name.toLowerCase());
            if (!found || found.qty < req.amount) {
                hasAllCore = false;
                missingCount++;
                currentRecipeMaxPortions = 0;
            } else {
                currentRecipeMaxPortions = Math.min(currentRecipeMaxPortions, Math.floor(found.qty / req.amount));
            }
        }

        for (const sel of cookIngredients) {
            const isReq = reqs.find(req => req.name.toLowerCase() === sel.item.name.toLowerCase());
            if (!isReq || sel.qty > isReq.amount * currentRecipeMaxPortions) {
                extraCount++;
            }
        }

        if (hasAllCore && extraCount === 0) {
            bestMatch = r;
            matchType = 'exact';
            maxPortions = currentRecipeMaxPortions;
            break; 
        } else if (hasAllCore && extraCount > 0) {
            bestMatch = r;
            matchType = 'extra';
            maxPortions = currentRecipeMaxPortions;
        } else if (!hasAllCore && missingCount < reqs.length) {
            if (matchType === 'none') {
                bestMatch = r;
                matchType = 'missing';
            }
        }
    }

    // If no recipe matches from bag, check ALL_SHOP_ITEMS (for basic combining or hidden recipes)
    if (matchType === 'none') {
        const allRecipes = ALL_SHOP_ITEMS.filter(i => i.recipe);
        for (const r of allRecipes) {
            const reqs = r.recipe!;
            let hasAllCore = true;
            let missingCount = 0;
            let extraCount = 0;
            let currentRecipeMaxPortions = Infinity;
            
            for (const req of reqs) {
                const found = cookIngredients.find(s => s.item.name.toLowerCase() === req.name.toLowerCase());
                if (!found || found.qty < req.amount) {
                    hasAllCore = false;
                    missingCount++;
                    currentRecipeMaxPortions = 0;
                } else {
                    currentRecipeMaxPortions = Math.min(currentRecipeMaxPortions, Math.floor(found.qty / req.amount));
                }
            }

            for (const sel of cookIngredients) {
                const isReq = reqs.find(req => req.name.toLowerCase() === sel.item.name.toLowerCase());
                if (!isReq || sel.qty > isReq.amount * currentRecipeMaxPortions) {
                    extraCount++;
                }
            }

            if (hasAllCore && extraCount === 0) {
                bestMatch = r;
                matchType = 'exact';
                maxPortions = currentRecipeMaxPortions;
                break; 
            } else if (hasAllCore && extraCount > 0) {
                bestMatch = r;
                matchType = 'extra';
                maxPortions = currentRecipeMaxPortions;
            } else if (!hasAllCore && missingCount < reqs.length) {
                if (matchType === 'none') {
                    bestMatch = r;
                    matchType = 'missing';
                }
            }
        }
    }

    let resultItem: InventoryItem;
    let cookedName = bestMatch ? bestMatch.name.replace('Resep ', '') : 'Masakan Aneh';
    
    if (matchType === 'exact') {
        resultItem = { ...bestMatch!, id: Date.now().toString(), name: cookedName, quantity: maxPortions, isCrafted: true, type: 'makanan' };
    } else if (matchType === 'extra') {
        resultItem = { ...bestMatch!, id: Date.now().toString(), name: `${cookedName} (Kelebihan Bahan)`, quantity: maxPortions, isCrafted: true, type: 'makanan' };
    } else if (matchType === 'missing') {
        resultItem = { ...bestMatch!, id: Date.now().toString(), name: `${cookedName} (Kurang Bahan)`, quantity: 1, isCrafted: true, type: 'makanan' };
    } else {
        resultItem = { 
            id: Date.now().toString(), 
            name: 'Masakan Aneh (Gagal)', 
            type: 'makanan', 
            price: 1000, 
            hungerReduction: -10, 
            quantity: 1,
            cuisine: 'umum',
            isCrafted: true
        };
    }

    let newBag = [...(playerBag || [])];
    
    // Deduct ingredients based on portions cooked if it's an exact or extra match
    if (matchType === 'exact' || matchType === 'extra') {
        if (bestMatch && bestMatch.recipe) {
            for (const req of bestMatch.recipe) {
                const found = cookIngredients.find(s => s.item.name.toLowerCase() === req.name.toLowerCase());
                if (found) {
                    newBag = reduceItemQuantity(newBag, found.item.id, req.amount * maxPortions);
                }
            }
            // Deduct any extra ingredients that were thrown in
            for (const sel of cookIngredients) {
                const isReq = bestMatch.recipe.find(req => req.name.toLowerCase() === sel.item.name.toLowerCase());
                if (!isReq) {
                     newBag = reduceItemQuantity(newBag, sel.item.id, sel.qty);
                } else if (sel.qty > isReq.amount * maxPortions) {
                     newBag = reduceItemQuantity(newBag, sel.item.id, sel.qty - (isReq.amount * maxPortions));
                }
            }
        }
    } else {
        // If failed or missing, just deduct what was put in
        for (const sel of cookIngredients) {
            newBag = reduceItemQuantity(newBag, sel.item.id, sel.qty);
        }
    }
    
    newBag = mergeInventory(newBag, [resultItem]);
    setPlayerBag(newBag);
    setCookIngredients([]);
    setShowCookModal(false);
    
    // Fast forward time by 1 hour for cooking
    skipTime(1, 'hours');
    
    handleGameEvent(`(Sistem: Pemain menghabiskan 1 jam untuk memasak dan menghasilkan ${resultItem.quantity} porsi ${resultItem.name}.)`, { overridePlayerBag: newBag }, true);
  };

  // --- EVENT HANDLER & CHAT ---
  
  const safeJsonParse = (str: string) => {
    try {
      // First try standard JSON.parse
      return JSON.parse(str);
    } catch (e) {
      try {
        // Fallback to evaluating it as a JS object literal
        // This handles unquoted keys, single quotes, trailing commas, etc.
        // Remove any markdown code block formatting if present
        let cleaned = str.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
        
        // Try to fix missing closing quotes
        let unescapedQuotes = 0;
        for (let i = 0; i < cleaned.length; i++) {
            if (cleaned[i] === '"' && (i === 0 || cleaned[i-1] !== '\\')) {
                unescapedQuotes++;
            }
        }
        if (unescapedQuotes % 2 !== 0) {
            cleaned += '"';
        }

        // Try to fix missing closing brackets/braces
        const openBraces = (cleaned.match(/\{/g) || []).length;
        const closeBraces = (cleaned.match(/\}/g) || []).length;
        const openBrackets = (cleaned.match(/\[/g) || []).length;
        const closeBrackets = (cleaned.match(/\]/g) || []).length;
        
        if (openBrackets > closeBrackets) {
          cleaned += ']'.repeat(openBrackets - closeBrackets);
        }
        if (openBraces > closeBraces) {
          cleaned += '}'.repeat(openBraces - closeBraces);
        }

        return new Function("return " + cleaned)();
      } catch (e2) {
        console.error("Original string:", str);
        throw e2;
      }
    }
  };

  const extractTags = (text: string, tagName: string) => {
    const results: { fullMatch: string, jsonStr: string }[] = [];
    // Match [TAGNAME: { or [TAGNAME] { or TAGNAME: { or even with markdown blocks in between
    const searchPattern = new RegExp(`(?:\\[\\s*${tagName}[^\\[\\{]*|\\b${tagName}\\s*:\\s*[^\\[\\{]*)(\\{)`, 'gi');
    let match;
    while ((match = searchPattern.exec(text)) !== null) {
        const idx = match.index;
        const braceIdx = match.index + match[0].length - 1; // index of '{'
        
        let openCount = 1;
        let i = braceIdx + 1;
        
        while (i < text.length && openCount > 0) {
            if (text[i] === '{') openCount++;
            else if (text[i] === '}') openCount--;
            
            if (openCount === 0) {
                break;
            }
            i++;
        }
        
        let endIdx = i + 1;
        // If it started with '[', find the closing ']' after the JSON object
        if (text[idx] === '[') {
            let j = endIdx;
            while (j < text.length && text[j] !== ']') {
                // Stop searching if we hit another tag start
                if (text[j] === '[') break;
                j++;
            }
            if (j < text.length && text[j] === ']') {
                endIdx = j + 1;
            }
        }

        // Clean up trailing markdown code block if present
        const trailingStr = text.substring(endIdx, endIdx + 10);
        const matchTrailing = trailingStr.match(/^\s*```/);
        if (matchTrailing) {
            endIdx += matchTrailing[0].length;
        }

        const fullMatch = text.substring(idx, endIdx);
        const jsonStr = text.substring(braceIdx, i + 1);
        
        results.push({ fullMatch, jsonStr });
        
        searchPattern.lastIndex = endIdx;
    }
    return results;
  };

  const processResponse = async (fullText: string, overrides?: { overrideNpcHunger?: number, overridePlayerHunger?: number, overrideNpcThirst?: number, overridePlayerThirst?: number, overrideNpcSleepiness?: number, overridePlayerSleepiness?: number, overridePlayerBag?: InventoryItem[], overrideNpcBag?: InventoryItem[], overridePlayerBalance?: number, overrideNpcBalance?: number }, isSystemEvent?: boolean) => {
    let finalText = fullText;

    if (isSystemEvent) {
        // Strip tags that cause double-deduction if the AI mistakenly outputs them during a system event
        const tagsToStrip = ["CONSUME_ITEM", "BUY_ITEM", "SELL_ITEM", "TRANSFER_ITEM", "TRANSFER_MONEY", "STEAL_MONEY", "COOK_ITEM", "REFILL_ASSET"];
        tagsToStrip.forEach(tag => {
            const matches = extractTags(finalText, tag);
            matches.forEach(match => {
                finalText = finalText.replace(match.fullMatch, '');
            });
        });
    }

    // Create local mutable copies of state for consistent updates within a single message
    const latest = latestStateRef.current;
    let currentPlayerBag = overrides?.overridePlayerBag ? [...overrides.overridePlayerBag] : [...(latest.playerBag || [])];
    let currentNpcBag = overrides?.overrideNpcBag ? [...overrides.overrideNpcBag] : [...(latest.npcBag || [])];
    let currentPlayerBalance = overrides?.overridePlayerBalance ?? latest.playerBalance;
    let currentNpcBalance = overrides?.overrideNpcBalance ?? latest.npcBalance;
    let currentPlayerHunger = overrides?.overridePlayerHunger ?? latest.playerHunger;
    let currentNpcHunger = overrides?.overrideNpcHunger ?? latest.npcHunger;
    let currentPlayerThirst = overrides?.overridePlayerThirst ?? latest.playerThirst;
    let currentNpcThirst = overrides?.overrideNpcThirst ?? latest.npcThirst;
    let currentPlayerSleepiness = overrides?.overridePlayerSleepiness ?? latest.playerSleepiness;
    let currentNpcSleepiness = overrides?.overrideNpcSleepiness ?? latest.npcSleepiness;
    let currentNpcBreastSize = latest.npcBreastSize || 80;
    let currentNpcPregnancy = latest.npcPregnancy || 0;
    let currentNpcImpregnatedBy = latest.npcImpregnatedBy || null;
    let currentNpcIntimatePartners = [...(latest.npcIntimatePartners || [])];
    let currentNearbyNpcs = [...latest.nearbyNpcs];

    const resolveEntity = (nameStr: string) => {
        if (!nameStr) return { type: 'unknown', name: '' };
        const str = nameStr.toLowerCase().trim();
        if (str.includes('pemain') || str.includes('adit') || str.includes('player')) return { type: 'player' };
        if (str.includes(stats.name.toLowerCase().trim()) || str.includes('kamu') || str.includes('aku') || str.includes('npc')) return { type: 'main_npc' };
        
        const idx = currentNearbyNpcs.findIndex(n => {
            const npcName = n.name.toLowerCase().trim();
            return str.includes(npcName) || npcName.includes(str);
        });
        if (idx !== -1) return { type: 'nearby_npc', index: idx, npc: currentNearbyNpcs[idx] };
        
        return { type: 'unknown', name: nameStr };
    };

    // 1. Check Background
    const bgTagRegex = /\[BG_CHANGE:\s*(.*?)\]/i;
    const bgMatch = finalText.match(bgTagRegex);
    if (bgMatch) {
        let prompt = bgMatch[1];
        setLocation(prompt);
        const timeContext = getBackgroundForTime(currentTime);
        prompt = `${prompt}, ${timeContext} time, scenery, anime art style`;
        finalText = finalText.replace(bgMatch[0], '').trim();
        setIsBgGenerating(true);
        generateSceneImage(prompt).then(img => {
            if (img) setBackground(img);
            setIsBgGenerating(false);
        }).catch(() => setIsBgGenerating(false));
    }

    // 2. Transfer Money Logic
    const tfMoneyMatches = extractTags(finalText, "TRANSFER_MONEY");
    for (const match of tfMoneyMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const fromEntity = resolveEntity(data.from);
            const toEntity = resolveEntity(data.to);
            const amount = data.amount || 0;

            let transferSuccess = true;

            if (fromEntity.type === 'player') {
                if (currentPlayerBalance < amount) transferSuccess = false;
                else currentPlayerBalance = Math.max(0, currentPlayerBalance - amount);
            } else if (fromEntity.type === 'main_npc') {
                if (currentNpcBalance < amount) transferSuccess = false;
                else currentNpcBalance = Math.max(0, currentNpcBalance - amount);
            } else if (fromEntity.type === 'nearby_npc') {
                if ((fromEntity.npc.balance || 0) < amount) transferSuccess = false;
                else currentNearbyNpcs[fromEntity.index].balance = Math.max(0, (fromEntity.npc.balance || 0) - amount);
            } else {
                transferSuccess = false;
            }

            if (transferSuccess) {
                if (toEntity.type === 'player') currentPlayerBalance += amount;
                else if (toEntity.type === 'main_npc') currentNpcBalance += amount;
                else if (toEntity.type === 'nearby_npc') currentNearbyNpcs[toEntity.index].balance = (toEntity.npc.balance || 0) + amount;
                
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.from} memberikan uang ${formatRupiah(amount)} kepada ${data.to}) `).trim();
            } else {
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: Gagal memberikan uang! ${data.from} tidak memiliki cukup uang (${formatRupiah(amount)}).) `).trim();
            }
        } catch(e) { console.error("Failed to parse TRANSFER_MONEY"); }
    }

    // 2.5 Transfer Item Logic
    const tfItemMatches = extractTags(finalText, "TRANSFER_ITEM");
    for (const match of tfItemMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const fromEntity = resolveEntity(data.from);
            const toEntity = resolveEntity(data.to);
            const amount = parseFloat(data.amount) || 1;
            const unit = data.unit || '';
            const capacity = data.capacity;
            const capacityUnit = data.capacityUnit;
            const fuel = data.fuel;
            const battery = data.battery;
            const dataQuota = data.dataQuota;
            const passengerCapacity = data.passengerCapacity;
            const rooms = data.rooms;
            const assetCategory = data.assetCategory;
            const isConsumable = data.isConsumable;
            const usedCapacity = data.usedCapacity;
            const currentCapacity = data.currentCapacity;
            
            let transferSuccess = true;
            let existingItem: any = null;

            if (fromEntity.type === 'player') {
                existingItem = findItemByFuzzyName(currentPlayerBag, data.item);
                if (!existingItem || existingItem.quantity < amount) transferSuccess = false;
                else currentPlayerBag = reduceItemQuantity(currentPlayerBag, existingItem.id, amount);
            } else if (fromEntity.type === 'main_npc') {
                existingItem = findItemByFuzzyName(currentNpcBag, data.item);
                if (!existingItem || existingItem.quantity < amount) transferSuccess = false;
                else currentNpcBag = reduceItemQuantity(currentNpcBag, existingItem.id, amount);
            } else if (fromEntity.type === 'nearby_npc') {
                existingItem = findItemByFuzzyName(fromEntity.npc.bag || [], data.item);
                if (!existingItem || existingItem.quantity < amount) transferSuccess = false;
                else currentNearbyNpcs[fromEntity.index].bag = reduceItemQuantity(fromEntity.npc.bag || [], existingItem.id, amount);
            } else {
                transferSuccess = false;
            }

            if (transferSuccess) {
                const newItem = existingItem ? { ...existingItem, id: Date.now().toString()+Math.random(), quantity: amount } : { id: Date.now().toString()+Math.random(), name: data.item, price: 0, type: data.type || 'barang', hungerReduction: 0, quantity: amount, unit: unit, capacity: capacity, capacityUnit: capacityUnit, currentCapacity: currentCapacity !== undefined ? currentCapacity : capacity, fuel: fuel, battery: battery, dataQuota: dataQuota, passengerCapacity: passengerCapacity, rooms: rooms, assetCategory: assetCategory, isConsumable: isConsumable, usedCapacity: usedCapacity };
                
                if (toEntity.type === 'player') currentPlayerBag = mergeInventory(currentPlayerBag, [newItem]);
                else if (toEntity.type === 'main_npc') currentNpcBag = mergeInventory(currentNpcBag, [newItem]);
                else if (toEntity.type === 'nearby_npc') currentNearbyNpcs[toEntity.index].bag = mergeInventory(toEntity.npc.bag || [], [newItem]);
                
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.from} memberikan ${amount} ${unit} ${data.item} kepada ${data.to}) `).trim();
            } else {
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: Gagal memberikan barang! ${data.from} tidak memiliki ${amount} ${unit} ${data.item} di tasnya.) `).trim();
            }
        } catch(e) { console.error("Failed to parse TRANSFER_ITEM"); }
    }

    // 2.6 Update Item Logic
    const updateItemMatches = extractTags(finalText, "UPDATE_ITEM");
    for (const match of updateItemMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const ownerEntity = resolveEntity(data.owner);
            const itemName = data.item;
            const updates = data.updates || {};

            let itemFound = false;
            let actualOwner = data.owner;

            if (ownerEntity.type === 'player') {
                const existing = findItemByFuzzyName(currentPlayerBag, itemName);
                if (existing) {
                    currentPlayerBag = currentPlayerBag.map(i => i.id === existing.id ? { ...i, ...updates } : i);
                    itemFound = true;
                    actualOwner = 'Pemain';
                }
            } else if (ownerEntity.type === 'main_npc') {
                const existing = findItemByFuzzyName(currentNpcBag, itemName);
                if (existing) {
                    currentNpcBag = currentNpcBag.map(i => i.id === existing.id ? { ...i, ...updates } : i);
                    itemFound = true;
                    actualOwner = stats.name;
                }
            } else if (ownerEntity.type === 'nearby_npc') {
                const existing = findItemByFuzzyName(ownerEntity.npc.bag || [], itemName);
                if (existing) {
                    currentNearbyNpcs[ownerEntity.index].bag = (ownerEntity.npc.bag || []).map(i => i.id === existing.id ? { ...i, ...updates } : i);
                    itemFound = true;
                    actualOwner = ownerEntity.npc.name;
                }
            }

            if (itemFound) {
                const updateDescriptions = Object.entries(updates).map(([k, v]) => `${k} menjadi ${v}`).join(', ');
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: Properti barang ${itemName} milik ${actualOwner} diperbarui: ${updateDescriptions}) `).trim();
            } else {
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: Gagal memperbarui barang! ${data.owner} tidak memiliki ${itemName} di tasnya.) `).trim();
            }
        } catch(e) { console.error("Failed to parse UPDATE_ITEM"); }
    }

    // 3. New NPC Logic (Auto Generate Data)
    const newNpcMatches = extractTags(finalText, "NEW_NPC");
    if (newNpcMatches.length > 0) {
        let newNpcs: NearbyNpc[] = [];
        for (const match of newNpcMatches) {
            try {
                const rawJson = match.jsonStr;
                const npcData = safeJsonParse(rawJson);
                const newNpc: NearbyNpc = {
                    id: Date.now().toString() + Math.random().toString(),
                    name: npcData.name || "Unknown",
                    age: npcData.age || 20,
                    gender: npcData.gender || "Wanita",
                    desc: npcData.desc || "-",
                    cup: npcData.cup || (npcData.gender === 'Wanita' ? "A" : undefined),
                    breastSize: npcData.breastSize || (npcData.gender === 'Wanita' ? 80 : undefined),
                    pregnancy: npcData.pregnancy || (npcData.gender === 'Wanita' ? 0 : undefined),
                    penis: npcData.penis || (npcData.gender === 'Pria' ? "12cm" : undefined),
                    location: npcData.location || "Sekitar",
                    balance: npcData.balance || 0,
                    bag: (npcData.bag || []).map((item: any) => ({
                        id: Date.now().toString()+Math.random(),
                        name: item.name,
                        price: item.price || 0,
                        type: item.type || 'barang',
                        hungerReduction: item.hungerReduction || 0,
                        quantity: item.quantity || 1,
                        unit: item.unit || 'pcs',
                        capacity: item.capacity,
                        capacityUnit: item.capacityUnit,
                        fuel: item.fuel,
                        battery: item.battery,
                        dataQuota: item.dataQuota,
                        passengerCapacity: item.passengerCapacity,
                        rooms: item.rooms,
                        assetCategory: item.assetCategory,
                        isConsumable: item.isConsumable,
                        usedCapacity: item.usedCapacity,
                        currentCapacity: item.currentCapacity !== undefined ? item.currentCapacity : item.capacity
                    }))
                };
                newNpcs.push(newNpc);
                finalText = finalText.replace(match.fullMatch, '').trim();
            } catch (e) {
                console.error("Failed to parse NEW_NPC");
            }
        }
        if (newNpcs.length > 0) {
            currentNearbyNpcs = [...currentNearbyNpcs, ...newNpcs];
        }
    }

    // 3.5 Remove NPC Logic
    const removeNpcMatches = extractTags(finalText, "REMOVE_NPC");
    if (removeNpcMatches.length > 0) {
        for (const match of removeNpcMatches) {
            try {
                const data = safeJsonParse(match.jsonStr);
                const npcName = data.name;
                currentNearbyNpcs = currentNearbyNpcs.filter(n => n.name.toLowerCase() !== npcName.toLowerCase());
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${npcName} telah pergi dari lokasi.) `).trim();
            } catch (e) {
                console.error("Failed to parse REMOVE_NPC");
            }
        }
    }

    // 3.5 Refill Asset Logic
    const refillMatches = extractTags(finalText, "REFILL_ASSET");
    for (const match of refillMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const buyerEntity = resolveEntity(data.buyer);
            const itemName = data.item;
            const assetType = data.assetType; // dataQuota, battery, fuel, currentCapacity
            const amount = parseFloat(data.amount) || 0;
            const price = parseFloat(data.price) || 0;

            let buySuccess = true;
            let actualBuyer = data.buyer;

            if (buyerEntity.type === 'player') {
                if (currentPlayerBalance < price) buySuccess = false;
                else currentPlayerBalance -= price;
                actualBuyer = 'Pemain';
            } else if (buyerEntity.type === 'main_npc') {
                if (currentNpcBalance < price) buySuccess = false;
                else currentNpcBalance -= price;
                actualBuyer = stats.name;
            } else if (buyerEntity.type === 'nearby_npc') {
                if ((buyerEntity.npc.balance || 0) < price) buySuccess = false;
                else currentNearbyNpcs[buyerEntity.index].balance = Math.max(0, (buyerEntity.npc.balance || 0) - price);
                actualBuyer = buyerEntity.npc.name;
            } else {
                buySuccess = false;
            }

            if (buySuccess) {
                let itemFound = false;
                
                const getNewValue = (item: any, assetType: string, amount: number) => {
                    const newValue = (item[assetType] as number || 0) + amount;
                    if (assetType === 'dataQuota' && item.maxDataQuota) return Math.min(newValue, item.maxDataQuota);
                    if (assetType === 'battery' && item.maxBattery) return Math.min(newValue, item.maxBattery);
                    if (assetType === 'fuel' && item.capacity) return Math.min(newValue, item.capacity);
                    if (assetType === 'currentCapacity' && item.capacity) return Math.min(newValue, item.capacity);
                    return newValue;
                };

                if (buyerEntity.type === 'player') {
                    const existing = findItemByFuzzyName(currentPlayerBag, itemName);
                    if (existing) {
                        currentPlayerBag = currentPlayerBag.map(i => i.id === existing.id ? { ...i, [assetType]: getNewValue(i, assetType, amount) } : i);
                        itemFound = true;
                    }
                } else if (buyerEntity.type === 'main_npc') {
                    const existing = findItemByFuzzyName(currentNpcBag, itemName);
                    if (existing) {
                        currentNpcBag = currentNpcBag.map(i => i.id === existing.id ? { ...i, [assetType]: getNewValue(i, assetType, amount) } : i);
                        itemFound = true;
                    }
                }
                
                if (itemFound) {
                     finalText += `\n(Sistem: ${actualBuyer} berhasil mengisi ulang ${assetType} sebanyak ${amount} pada ${itemName} seharga Rp ${price.toLocaleString('id-ID')})`;
                } else {
                     // Refund if item not found
                     if (buyerEntity.type === 'player') currentPlayerBalance += price;
                     else if (buyerEntity.type === 'main_npc') currentNpcBalance += price;
                     else if (buyerEntity.type === 'nearby_npc') currentNearbyNpcs[buyerEntity.index].balance = (buyerEntity.npc.balance || 0) + price;
                     finalText += `\n(Sistem: Gagal mengisi ulang ${assetType} pada ${itemName} milik ${actualBuyer} karena barang tidak ditemukan)`;
                }
            } else {
                finalText += `\n(Sistem: ${actualBuyer} gagal mengisi ulang ${assetType} pada ${itemName} karena uang tidak cukup)`;
            }
            finalText = finalText.replace(match.fullMatch, '').trim();
        } catch(e) { console.error("Failed to parse REFILL_ASSET"); }
    }

    // 4. Buy Item Logic (Dynamic & Catalog)
    const buyMatches = extractTags(finalText, "BUY_ITEM");
    
    if (buyMatches.length > 0) {
        for (const match of buyMatches) {
            try {
                const data = safeJsonParse(match.jsonStr);
                const buyerEntity = resolveEntity(data.buyer);
                const price = data.price || 0;
                const itemName = data.item;
                const itemType = data.type || 'barang';
                const hungerReduction = data.hungerReduction || 0;
                const amount = parseFloat(data.amount) || 1;
                const unit = data.unit || '';
                const capacity = data.capacity;
                const capacityUnit = data.capacityUnit;
                const fuel = data.fuel;
                const battery = data.battery;
                const dataQuota = data.dataQuota;
                const passengerCapacity = data.passengerCapacity;
                const rooms = data.rooms;
                const assetCategory = data.assetCategory;
                const isConsumable = data.isConsumable;
                const usedCapacity = data.usedCapacity;
                const currentCapacity = data.currentCapacity;
                
                const newItem = { 
                    id: Date.now().toString()+Math.random(), 
                    name: itemName, 
                    price: price, 
                    type: itemType, 
                    hungerReduction: hungerReduction, 
                    quantity: amount, 
                    unit: unit,
                    capacity: capacity,
                    capacityUnit: capacityUnit,
                    currentCapacity: currentCapacity !== undefined ? currentCapacity : capacity,
                    fuel: fuel,
                    maxFuel: fuel,
                    battery: battery,
                    maxBattery: battery,
                    dataQuota: dataQuota,
                    maxDataQuota: dataQuota,
                    passengerCapacity: passengerCapacity,
                    rooms: rooms,
                    assetCategory: assetCategory,
                    isConsumable: isConsumable,
                    usedCapacity: usedCapacity
                };
                
                let buySuccess = true;

                if (buyerEntity.type === 'player') {
                    if (currentPlayerBalance < price) buySuccess = false;
                    else {
                        currentPlayerBalance = Math.max(0, currentPlayerBalance - price);
                        currentPlayerBag = mergeInventory(currentPlayerBag, [newItem]);
                    }
                } else if (buyerEntity.type === 'main_npc') {
                    if (currentNpcBalance < price) buySuccess = false;
                    else {
                        currentNpcBalance = Math.max(0, currentNpcBalance - price);
                        currentNpcBag = mergeInventory(currentNpcBag, [newItem]);
                    }
                } else if (buyerEntity.type === 'nearby_npc') {
                    if ((buyerEntity.npc.balance || 0) < price) buySuccess = false;
                    else {
                        currentNearbyNpcs[buyerEntity.index].balance = Math.max(0, (buyerEntity.npc.balance || 0) - price);
                        currentNearbyNpcs[buyerEntity.index].bag = mergeInventory(buyerEntity.npc.bag || [], [newItem]);
                    }
                } else {
                    buySuccess = false;
                }

                if (buySuccess) {
                    if (['makanan', 'minuman', 'gorengan', 'cemilan', 'roti', 'dessert', 'kue', 'bahan', 'resep'].includes(itemType.toLowerCase())) {
                        setDynamicShopItems(prev => {
                            if (findItemByFuzzyName(prev as any, itemName)) return prev;
                            return [...prev, { id: 'dyn_'+Date.now()+Math.random(), name: itemName, price: price, type: itemType as any, hungerReduction: hungerReduction, cuisine: 'umum' }];
                        });
                    }
                    finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.buyer} berhasil membeli ${amount} ${unit} ${itemName} seharga ${formatRupiah(price)})`).trim();
                } else {
                    finalText = finalText.replace(match.fullMatch, `\n(Sistem: Gagal membeli! ${data.buyer} tidak memiliki cukup uang (${formatRupiah(price)}).) `).trim();
                }
            } catch (e) {
                console.error("Failed to parse BUY_ITEM");
                finalText = finalText.replace(match.fullMatch, '').trim();
            }
        }
    }

    // 4.1 Steal Money Logic
    const stealMatches = extractTags(finalText, "STEAL_MONEY");
    for (const match of stealMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const fromEntity = resolveEntity(data.from);
            const toEntity = resolveEntity(data.to);
            const amount = data.amount || 0;

            let stealSuccess = true;

            if (fromEntity.type === 'player') {
                if (currentPlayerBalance < amount) stealSuccess = false;
                else currentPlayerBalance = Math.max(0, currentPlayerBalance - amount);
            } else if (fromEntity.type === 'main_npc') {
                if (currentNpcBalance < amount) stealSuccess = false;
                else currentNpcBalance = Math.max(0, currentNpcBalance - amount);
            } else if (fromEntity.type === 'nearby_npc') {
                if ((fromEntity.npc.balance || 0) < amount) stealSuccess = false;
                else currentNearbyNpcs[fromEntity.index].balance = Math.max(0, (fromEntity.npc.balance || 0) - amount);
            } else {
                stealSuccess = false;
            }

            if (stealSuccess) {
                if (toEntity.type === 'player') currentPlayerBalance += amount;
                else if (toEntity.type === 'main_npc') currentNpcBalance += amount;
                else if (toEntity.type === 'nearby_npc') currentNearbyNpcs[toEntity.index].balance = (currentNearbyNpcs[toEntity.index].balance || 0) + amount;
                
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.to} mengambil uang ${formatRupiah(amount)} dari ${data.from} tanpa ijin) `).trim();
            } else {
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: Gagal mengambil uang! ${data.from} tidak memiliki uang sebanyak ${formatRupiah(amount)}.) `).trim();
            }
        } catch(e) { console.error("Failed to parse STEAL_MONEY"); }
    }

    // 4.2 Sell Item Logic
    const sellMatches = extractTags(finalText, "SELL_ITEM");
    for (const match of sellMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const sellerEntity = resolveEntity(data.seller);
            const buyerEntity = resolveEntity(data.buyer);
            const price = data.price || 0;
            const amount = parseFloat(data.amount) || parseFloat(data.quantity) || 1;
            const unit = data.unit || '';
            const itemName = data.item;
            const capacity = data.capacity;
            const capacityUnit = data.capacityUnit;
            const fuel = data.fuel;
            const battery = data.battery;
            const dataQuota = data.dataQuota;
            const passengerCapacity = data.passengerCapacity;
            const rooms = data.rooms;
            const assetCategory = data.assetCategory;
            const isConsumable = data.isConsumable;
            const usedCapacity = data.usedCapacity;
            const currentCapacity = data.currentCapacity;

            let transactionSuccess = false;
            let failReason = '';
            let existingItem: any = null;

            // Check buyer's money first
            let buyerHasMoney = true;
            if (buyerEntity.type === 'player' && currentPlayerBalance < price) {
                buyerHasMoney = false;
                failReason = `${data.buyer} tidak memiliki cukup uang (${formatRupiah(price)}).`;
            } else if (buyerEntity.type === 'main_npc' && currentNpcBalance < price) {
                buyerHasMoney = false;
                failReason = `${data.buyer} tidak memiliki cukup uang (${formatRupiah(price)}).`;
            } else if (buyerEntity.type === 'nearby_npc' && (buyerEntity.npc.balance || 0) < price) {
                buyerHasMoney = false;
                failReason = `${data.buyer} tidak memiliki cukup uang (${formatRupiah(price)}).`;
            }

            if (buyerHasMoney) {
                if (sellerEntity.type === 'player') {
                    existingItem = findItemByFuzzyName(currentPlayerBag, itemName);
                    if (existingItem && existingItem.quantity >= amount) {
                        currentPlayerBag = reduceItemQuantity(currentPlayerBag, existingItem.id, amount);
                        transactionSuccess = true;
                    } else {
                        failReason = `${data.seller} tidak memiliki ${amount} ${unit} ${itemName} di tasnya.`;
                    }
                } else if (sellerEntity.type === 'main_npc') {
                    existingItem = findItemByFuzzyName(currentNpcBag, itemName);
                    if (existingItem && existingItem.quantity >= amount) {
                        currentNpcBag = reduceItemQuantity(currentNpcBag, existingItem.id, amount);
                        transactionSuccess = true;
                    } else {
                        failReason = `${data.seller} tidak memiliki ${amount} ${unit} ${itemName} di tasnya.`;
                    }
                } else if (sellerEntity.type === 'nearby_npc') {
                    existingItem = findItemByFuzzyName(sellerEntity.npc.bag || [], itemName);
                    if (existingItem && existingItem.quantity >= amount) {
                        currentNearbyNpcs[sellerEntity.index].bag = reduceItemQuantity(sellerEntity.npc.bag || [], existingItem.id, amount);
                        transactionSuccess = true;
                    } else {
                        failReason = `${data.seller} tidak memiliki ${amount} ${unit} ${itemName} di tasnya.`;
                    }
                } else {
                    // If seller is a third party NPC, we just assume they have it
                    transactionSuccess = true;
                }
            }

            if (transactionSuccess) {
                // Deduct money from buyer
                if (buyerEntity.type === 'player') currentPlayerBalance = Math.max(0, currentPlayerBalance - price);
                else if (buyerEntity.type === 'main_npc') currentNpcBalance = Math.max(0, currentNpcBalance - price);
                else if (buyerEntity.type === 'nearby_npc') currentNearbyNpcs[buyerEntity.index].balance = Math.max(0, (buyerEntity.npc.balance || 0) - price);

                // Add money to seller
                if (sellerEntity.type === 'player') currentPlayerBalance += price;
                else if (sellerEntity.type === 'main_npc') currentNpcBalance += price;
                else if (sellerEntity.type === 'nearby_npc') currentNearbyNpcs[sellerEntity.index].balance = (sellerEntity.npc.balance || 0) + price;

                // Transfer Item
                const newItem = existingItem ? { ...existingItem, id: Date.now().toString()+Math.random(), quantity: amount } : { id: Date.now().toString()+Math.random(), name: itemName, price: price, type: data.type || 'barang', hungerReduction: 0, quantity: amount, unit: unit, capacity: capacity, capacityUnit: capacityUnit, currentCapacity: currentCapacity !== undefined ? currentCapacity : capacity, fuel: fuel, battery: battery, dataQuota: dataQuota, passengerCapacity: passengerCapacity, rooms: rooms, assetCategory: assetCategory, isConsumable: isConsumable, usedCapacity: usedCapacity };
                
                if (buyerEntity.type === 'player') currentPlayerBag = mergeInventory(currentPlayerBag, [newItem]);
                else if (buyerEntity.type === 'main_npc') currentNpcBag = mergeInventory(currentNpcBag, [newItem]);
                else if (buyerEntity.type === 'nearby_npc') currentNearbyNpcs[buyerEntity.index].bag = mergeInventory(buyerEntity.npc.bag || [], [newItem]);

                finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.seller} menjual ${amount} ${unit} ${itemName} kepada ${data.buyer} seharga ${formatRupiah(price)}) `).trim();
            } else {
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: Transaksi gagal! ${failReason}) `).trim();
            }
        } catch(e) { console.error("Failed to parse SELL_ITEM"); }
    }

    // 4.2.5 Transaksi Deal Logic (Pemain/NPC Jual ke NPC/Pemain/Toko)
    const dealMatches = extractTags(finalText, "TRANSAKSI_DEAL");
    for (const match of dealMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const sellerEntity = resolveEntity(data.seller);
            const buyerEntity = resolveEntity(data.buyer);
            const itemName = data.item;
            const amount = parseFloat(data.amount) || 1;
            const price = data.price;
            const capacity = data.capacity;
            const capacityUnit = data.capacityUnit;
            const fuel = data.fuel;
            const battery = data.battery;
            const dataQuota = data.dataQuota;
            const passengerCapacity = data.passengerCapacity;
            const rooms = data.rooms;
            const assetCategory = data.assetCategory;
            const isConsumable = data.isConsumable;
            const usedCapacity = data.usedCapacity;
            const currentCapacity = data.currentCapacity;

            let buyerHasMoney = true;
            let failReason = '';

            if (buyerEntity.type === 'player' && currentPlayerBalance < price) {
                buyerHasMoney = false;
                failReason = `${data.buyer} tidak memiliki cukup uang (${formatRupiah(price)}).`;
            } else if (buyerEntity.type === 'main_npc' && currentNpcBalance < price) {
                buyerHasMoney = false;
                failReason = `${data.buyer} tidak memiliki cukup uang (${formatRupiah(price)}).`;
            } else if (buyerEntity.type === 'nearby_npc' && (buyerEntity.npc.balance || 0) < price) {
                buyerHasMoney = false;
                failReason = `${data.buyer} tidak memiliki cukup uang (${formatRupiah(price)}).`;
            }

            if (buyerHasMoney) {
                if (sellerEntity.type === 'player') {
                    const itemInBag = findItemByFuzzyName(currentPlayerBag, itemName);
                    if (itemInBag && itemInBag.quantity >= amount) {
                        currentPlayerBag = reduceItemQuantity(currentPlayerBag, itemInBag.id, amount);
                        currentPlayerBalance += price;
                        
                        const newItem = { ...itemInBag, id: Date.now().toString()+Math.random(), quantity: amount };
                        
                        if (buyerEntity.type === 'main_npc') {
                            currentNpcBalance = Math.max(0, currentNpcBalance - price);
                            currentNpcBag = mergeInventory(currentNpcBag, [newItem]);
                        } else if (buyerEntity.type === 'nearby_npc') {
                            currentNearbyNpcs[buyerEntity.index].balance = Math.max(0, (buyerEntity.npc.balance || 0) - price);
                            currentNearbyNpcs[buyerEntity.index].bag = mergeInventory(buyerEntity.npc.bag || [], [newItem]);
                        }
                        
                        finalText = finalText.replace(match.fullMatch, `\n(Sistem: Transaksi berhasil! ${data.seller} menjual ${amount}x ${itemName} kepada ${data.buyer} seharga ${formatRupiah(price)}.) `).trim();
                    } else {
                        finalText = finalText.replace(match.fullMatch, `\n(Sistem: Transaksi gagal! ${data.seller} tidak memiliki ${amount}x ${itemName} di tasnya.) `).trim();
                    }
                } else if (sellerEntity.type === 'main_npc') {
                    const itemInBag = findItemByFuzzyName(currentNpcBag, itemName);
                    if (itemInBag && itemInBag.quantity >= amount) {
                        currentNpcBag = reduceItemQuantity(currentNpcBag, itemInBag.id, amount);
                        currentNpcBalance += price;
                        
                        const newItem = { ...itemInBag, id: Date.now().toString()+Math.random(), quantity: amount };
                        
                        if (buyerEntity.type === 'player') {
                            currentPlayerBalance = Math.max(0, currentPlayerBalance - price);
                            currentPlayerBag = mergeInventory(currentPlayerBag, [newItem]);
                        } else if (buyerEntity.type === 'nearby_npc') {
                            currentNearbyNpcs[buyerEntity.index].balance = Math.max(0, (buyerEntity.npc.balance || 0) - price);
                            currentNearbyNpcs[buyerEntity.index].bag = mergeInventory(buyerEntity.npc.bag || [], [newItem]);
                        }
                        
                        finalText = finalText.replace(match.fullMatch, `\n(Sistem: Transaksi berhasil! ${data.seller} menjual ${amount}x ${itemName} kepada ${data.buyer} seharga ${formatRupiah(price)}.) `).trim();
                    } else {
                        finalText = finalText.replace(match.fullMatch, `\n(Sistem: Transaksi gagal! ${data.seller} tidak memiliki ${amount}x ${itemName} di tasnya.) `).trim();
                    }
                } else if (sellerEntity.type === 'nearby_npc') {
                    const itemInBag = findItemByFuzzyName(sellerEntity.npc.bag || [], itemName);
                    if (itemInBag && itemInBag.quantity >= amount) {
                        currentNearbyNpcs[sellerEntity.index].bag = reduceItemQuantity(sellerEntity.npc.bag || [], itemInBag.id, amount);
                        currentNearbyNpcs[sellerEntity.index].balance += price;
                        
                        const newItem = { ...itemInBag, id: Date.now().toString()+Math.random(), quantity: amount };
                        
                        if (buyerEntity.type === 'player') {
                            currentPlayerBalance = Math.max(0, currentPlayerBalance - price);
                            currentPlayerBag = mergeInventory(currentPlayerBag, [newItem]);
                        } else if (buyerEntity.type === 'main_npc') {
                            currentNpcBalance = Math.max(0, currentNpcBalance - price);
                            currentNpcBag = mergeInventory(currentNpcBag, [newItem]);
                        } else if (buyerEntity.type === 'nearby_npc' && buyerEntity.index !== sellerEntity.index) {
                            currentNearbyNpcs[buyerEntity.index].balance = Math.max(0, (buyerEntity.npc.balance || 0) - price);
                            currentNearbyNpcs[buyerEntity.index].bag = mergeInventory(buyerEntity.npc.bag || [], [newItem]);
                        }
                        
                        finalText = finalText.replace(match.fullMatch, `\n(Sistem: Transaksi berhasil! ${data.seller} menjual ${amount}x ${itemName} kepada ${data.buyer} seharga ${formatRupiah(price)}.) `).trim();
                    } else {
                        finalText = finalText.replace(match.fullMatch, `\n(Sistem: Transaksi gagal! ${data.seller} tidak memiliki ${amount}x ${itemName} di tasnya.) `).trim();
                    }
                } else {
                    // Third party seller
                    if (buyerEntity.type === 'player') {
                        currentPlayerBalance = Math.max(0, currentPlayerBalance - price);
                        const newItem = { id: Date.now().toString()+Math.random(), name: itemName, price: price, type: 'barang', hungerReduction: 0, quantity: amount, unit: 'pcs', capacity: capacity, capacityUnit: capacityUnit, currentCapacity: currentCapacity !== undefined ? currentCapacity : capacity, fuel: fuel, battery: battery, dataQuota: dataQuota, passengerCapacity: passengerCapacity, rooms: rooms, assetCategory: assetCategory, isConsumable: isConsumable, usedCapacity: usedCapacity };
                        currentPlayerBag = mergeInventory(currentPlayerBag, [newItem as any]);
                    } else if (buyerEntity.type === 'main_npc') {
                        currentNpcBalance = Math.max(0, currentNpcBalance - price);
                        const newItem = { id: Date.now().toString()+Math.random(), name: itemName, price: price, type: 'barang', hungerReduction: 0, quantity: amount, unit: 'pcs', capacity: capacity, capacityUnit: capacityUnit, currentCapacity: currentCapacity !== undefined ? currentCapacity : capacity, fuel: fuel, battery: battery, dataQuota: dataQuota, passengerCapacity: passengerCapacity, rooms: rooms, assetCategory: assetCategory, isConsumable: isConsumable, usedCapacity: usedCapacity };
                        currentNpcBag = mergeInventory(currentNpcBag, [newItem as any]);
                    } else if (buyerEntity.type === 'nearby_npc') {
                        currentNearbyNpcs[buyerEntity.index].balance = Math.max(0, (buyerEntity.npc.balance || 0) - price);
                        const newItem = { id: Date.now().toString()+Math.random(), name: itemName, price: price, type: 'barang', hungerReduction: 0, quantity: amount, unit: 'pcs', capacity: capacity, capacityUnit: capacityUnit, currentCapacity: currentCapacity !== undefined ? currentCapacity : capacity, fuel: fuel, battery: battery, dataQuota: dataQuota, passengerCapacity: passengerCapacity, rooms: rooms, assetCategory: assetCategory, isConsumable: isConsumable, usedCapacity: usedCapacity };
                        currentNearbyNpcs[buyerEntity.index].bag = mergeInventory(buyerEntity.npc.bag || [], [newItem as any]);
                    }
                    finalText = finalText.replace(match.fullMatch, `\n(Sistem: Transaksi berhasil! ${data.seller} menjual ${amount}x ${itemName} kepada ${data.buyer} seharga ${formatRupiah(price)}.) `).trim();
                }
            } else {
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: Transaksi gagal! ${failReason}) `).trim();
            }
        } catch(e) { console.error("Failed to parse TRANSAKSI_DEAL"); }
    }

    // 4.3 Consume Item Logic
    const consumeMatches = extractTags(finalText, "CONSUME_ITEM");
    for (const match of consumeMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const consumerEntity = resolveEntity(data.consumer);
            const providerEntity = resolveEntity(data.provider || data.consumer);
            let hungerReduction = data.hungerReduction || 0;
            const itemName = data.item;
            const amount = parseFloat(data.amount) || 1;
            const unit = data.unit || '';

            if (hungerReduction === 0) {
                const lowerUnit = unit.toLowerCase();
                if (lowerUnit.includes('ml') || lowerUnit.includes('mili')) {
                    hungerReduction = amount * 0.2;
                } else if (lowerUnit.includes('liter')) {
                    hungerReduction = amount * 200;
                } else if (lowerUnit.includes('gelas')) {
                    hungerReduction = amount * 50;
                } else if (lowerUnit.includes('galon')) {
                    hungerReduction = amount * 3800;
                } else {
                    hungerReduction = 20; // default fallback
                }
            }

            let consumeSuccess = false;
            let actualProvider = data.provider || data.consumer;
            let isAsset = false;
            let failReason = `Tidak ada ${amount} ${unit} ${itemName} di tas ${actualProvider}.`;

            const processConsume = (bag: InventoryItem[], setBag: (newBag: InventoryItem[]) => void, providerName: string) => {
                const existing = findItemByFuzzyName(bag, itemName);
                if (existing) {
                    if (existing.capacity !== undefined) {
                        isAsset = true;
                        if ((existing.currentCapacity || 0) >= amount) {
                            setBag(bag.map(i => i.id === existing.id ? { ...i, currentCapacity: Number(((i.currentCapacity || 0) - amount).toFixed(2)) } : i));
                            consumeSuccess = true;
                            actualProvider = providerName;
                            return true;
                        } else {
                            failReason = `Isi ${existing.name} tidak cukup atau kosong (sisa ${existing.currentCapacity || 0} ${existing.capacityUnit || ''})!`;
                        }
                    } else {
                        if (existing.quantity >= amount) {
                            setBag(reduceItemQuantity(bag, existing.id, amount));
                            consumeSuccess = true;
                            actualProvider = providerName;
                            return true;
                        } else {
                            failReason = `Jumlah ${existing.name} tidak cukup (butuh ${amount}, sisa ${existing.quantity}).`;
                        }
                    }
                }
                return false;
            };

            if (providerEntity.type === 'player') {
                if (!processConsume(currentPlayerBag, (b) => currentPlayerBag = b, 'Pemain')) {
                    processConsume(currentNpcBag, (b) => currentNpcBag = b, stats.name);
                }
            } else if (providerEntity.type === 'main_npc') {
                if (!processConsume(currentNpcBag, (b) => currentNpcBag = b, stats.name)) {
                    processConsume(currentPlayerBag, (b) => currentPlayerBag = b, 'Pemain');
                }
            } else if (providerEntity.type === 'nearby_npc') {
                processConsume(providerEntity.npc.bag || [], (b) => currentNearbyNpcs[providerEntity.index].bag = b, providerEntity.npc.name);
            } else {
                consumeSuccess = true; // Third party
            }

            if (consumeSuccess) {
                let consumedItemType = 'makanan';
                let consumedItemName = itemName;
                if (providerEntity.type === 'player') {
                    const existing = findItemByFuzzyName(currentPlayerBag, itemName);
                    if (existing) { consumedItemType = existing.type; consumedItemName = existing.name; }
                } else if (providerEntity.type === 'main_npc') {
                    const existing = findItemByFuzzyName(currentNpcBag, itemName);
                    if (existing) { consumedItemType = existing.type; consumedItemName = existing.name; }
                }
                
                const isDrink = consumedItemType === 'minuman' || /\b(es|jus|susu|teh|air|kopi|galon|gelas|botol|dispenser)\b/i.test(consumedItemName);
                const isCoffee = /\bkopi\b/i.test(consumedItemName) || /\bkopi\b/i.test(consumedItemType);
                
                if (isDrink || isCoffee) {
                    if (consumerEntity.type === 'player') {
                        currentPlayerThirst = Math.max(0, currentPlayerThirst - hungerReduction);
                        if (isCoffee) currentPlayerSleepiness = Math.max(0, currentPlayerSleepiness - hungerReduction);
                    } else if (consumerEntity.type === 'main_npc') {
                        currentNpcThirst = Math.max(0, currentNpcThirst - hungerReduction);
                        if (isCoffee) currentNpcSleepiness = Math.max(0, currentNpcSleepiness - hungerReduction);
                    }
                    if (isAsset) {
                        finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.consumer} meminum dari aset ${consumedItemName} milik ${actualProvider} dan haus berkurang ${hungerReduction}${isCoffee ? ' serta ngantuk berkurang' : ''}) `).trim();
                    } else {
                        finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.consumer} meminum ${amount} ${unit} ${consumedItemName} dari tas ${actualProvider} dan haus berkurang ${hungerReduction}${isCoffee ? ' serta ngantuk berkurang' : ''}) `).trim();
                    }
                } else {
                    if (consumerEntity.type === 'player') {
                        currentPlayerHunger = Math.max(0, currentPlayerHunger - hungerReduction);
                    } else if (consumerEntity.type === 'main_npc') {
                        currentNpcHunger = Math.max(0, currentNpcHunger - hungerReduction);
                    }
                    if (isAsset) {
                        finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.consumer} menggunakan aset ${consumedItemName} milik ${actualProvider} dan rasa lapar berkurang ${hungerReduction}.) `).trim();
                    } else {
                        finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.consumer} mengkonsumsi ${amount} ${unit} ${consumedItemName} dari tas ${actualProvider} dan rasa lapar berkurang ${hungerReduction}) `).trim();
                    }
                }
            } else {
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: Gagal mengkonsumsi/menggunakan! ${failReason}) `).trim();
            }
        } catch(e) { console.error("Failed to parse CONSUME_ITEM"); }
    }

    // 4.4 Cook Item Logic
    const cookMatches = extractTags(finalText, "COOK_ITEM");
    for (const match of cookMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const cookEntity = resolveEntity(data.cook);
            const providerEntity = resolveEntity(data.provider || data.cook);
            
            // Support both old format (single ingredient) and new format (array of ingredients)
            const ingredients = data.ingredients || (data.ingredient ? [{ name: data.ingredient, amount: data.ingredientAmount || 1, unit: data.ingredientUnit || '' }] : []);
            
            const resultItemName = data.resultItem;
            const resultAmount = data.resultAmount || 1;
            const resultUnit = data.resultUnit || '';
            const type = data.type || 'makanan';
            const hungerReduction = data.hungerReduction || 25;
            const capacity = data.capacity;
            const capacityUnit = data.capacityUnit;
            const fuel = data.fuel;
            const battery = data.battery;
            const dataQuota = data.dataQuota;
            const passengerCapacity = data.passengerCapacity;
            const rooms = data.rooms;
            const assetCategory = data.assetCategory;
            const isConsumable = data.isConsumable;
            const usedCapacity = data.usedCapacity;
            const currentCapacity = data.currentCapacity;

            const newItem = { id: Date.now().toString()+Math.random(), name: resultItemName, price: 0, type: type, hungerReduction: hungerReduction, quantity: resultAmount, unit: resultUnit, capacity: capacity, capacityUnit: capacityUnit, currentCapacity: currentCapacity !== undefined ? currentCapacity : capacity, fuel: fuel, battery: battery, dataQuota: dataQuota, passengerCapacity: passengerCapacity, rooms: rooms, assetCategory: assetCategory, isConsumable: isConsumable, usedCapacity: usedCapacity };

            let cookSuccess = true;
            let missingIngredient = '';

            // Check ingredients from provider
            if (providerEntity.type === 'player') {
                for (const ing of ingredients) {
                    const existing = findItemByFuzzyName(currentPlayerBag, ing.name);
                    if (!existing || existing.quantity < ing.amount) {
                        cookSuccess = false;
                        missingIngredient = `${ing.amount} ${ing.unit || ''} ${ing.name}`;
                        break;
                    }
                }
            } else if (providerEntity.type === 'main_npc') {
                for (const ing of ingredients) {
                    const existing = findItemByFuzzyName(currentNpcBag, ing.name);
                    if (!existing || existing.quantity < ing.amount) {
                        cookSuccess = false;
                        missingIngredient = `${ing.amount} ${ing.unit || ''} ${ing.name}`;
                        break;
                    }
                }
            } else if (providerEntity.type === 'nearby_npc') {
                for (const ing of ingredients) {
                    const existing = findItemByFuzzyName(providerEntity.npc.bag || [], ing.name);
                    if (!existing || existing.quantity < ing.amount) {
                        cookSuccess = false;
                        missingIngredient = `${ing.amount} ${ing.unit || ''} ${ing.name}`;
                        break;
                    }
                }
            }

            if (cookSuccess) {
                // Deduct ingredients from provider
                if (providerEntity.type === 'player') {
                    for (const ing of ingredients) {
                        const existing = findItemByFuzzyName(currentPlayerBag, ing.name);
                        if (existing) {
                            currentPlayerBag = reduceItemQuantity(currentPlayerBag, existing.id, ing.amount);
                        }
                    }
                } else if (providerEntity.type === 'main_npc') {
                    for (const ing of ingredients) {
                        const existing = findItemByFuzzyName(currentNpcBag, ing.name);
                        if (existing) {
                            currentNpcBag = reduceItemQuantity(currentNpcBag, existing.id, ing.amount);
                        }
                    }
                } else if (providerEntity.type === 'nearby_npc') {
                    for (const ing of ingredients) {
                        const existing = findItemByFuzzyName(providerEntity.npc.bag || [], ing.name);
                        if (existing) {
                            currentNearbyNpcs[providerEntity.index].bag = reduceItemQuantity(providerEntity.npc.bag || [], existing.id, ing.amount);
                        }
                    }
                }

                // Add result item to cook (or provider if cook is third party)
                if (cookEntity.type === 'player') {
                    currentPlayerBag = mergeInventory(currentPlayerBag, [newItem]);
                } else if (cookEntity.type === 'main_npc') {
                    currentNpcBag = mergeInventory(currentNpcBag, [newItem]);
                } else if (cookEntity.type === 'nearby_npc') {
                    currentNearbyNpcs[cookEntity.index].bag = mergeInventory(cookEntity.npc.bag || [], [newItem]);
                } else {
                    // Third party cook
                    if (providerEntity.type === 'player') {
                        currentPlayerBag = mergeInventory(currentPlayerBag, [newItem]);
                    } else if (providerEntity.type === 'main_npc') {
                        currentNpcBag = mergeInventory(currentNpcBag, [newItem]);
                    } else if (providerEntity.type === 'nearby_npc') {
                        currentNearbyNpcs[providerEntity.index].bag = mergeInventory(providerEntity.npc.bag || [], [newItem]);
                    }
                }

                if (['makanan', 'minuman', 'gorengan', 'cemilan', 'roti', 'dessert', 'kue', 'bahan', 'resep'].includes(type.toLowerCase())) {
                    setDynamicShopItems(prev => {
                        let newItems = [...prev];
                        if (!findItemByFuzzyName(newItems as any, resultItemName)) {
                            newItems.push({ id: 'dyn_'+Date.now()+Math.random(), name: resultItemName, price: 25000, type: type as any, hungerReduction: hungerReduction, cuisine: 'umum' });
                        }
                        const recipeName = `Resep ${resultItemName}`;
                        if (!findItemByFuzzyName(newItems as any, recipeName)) {
                            newItems.push({ 
                                id: 'dyn_res_'+Date.now()+Math.random(), 
                                name: recipeName, 
                                price: 50000, 
                                type: 'resep', 
                                hungerReduction: 0,
                                cuisine: 'umum',
                                recipe: ingredients.map((ing: any) => ({ name: ing.name, amount: ing.amount, unit: ing.unit }))
                            });
                        }
                        return newItems;
                    });
                }

                const ingListStr = ingredients.map((ing: any) => `${ing.amount} ${ing.unit} ${ing.name}`).join(', ');
                const providerText = data.provider && data.provider !== data.cook ? ` dari tas ${data.provider}` : '';
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.cook} memasak/membuat ${resultAmount} ${resultUnit} ${resultItemName} menggunakan ${ingListStr}${providerText}) `).trim();
            } else {
                const providerName = data.provider || data.cook;
                finalText = finalText.replace(match.fullMatch, `\n(Sistem: Gagal memasak! ${providerName} kekurangan bahan: ${missingIngredient} di tasnya.) `).trim();
            }
        } catch(e) { console.error("Failed to parse COOK_ITEM"); }
    }

    // 5. Explicit Stats Parsing (Biologis) - Removed Pregnancy and Breast Size

    // 7. Update Location
    const locationMatches = extractTags(finalText, "UPDATE_LOCATION");
    for (const match of locationMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const targetEntity = resolveEntity(data.target);
            const newLocation = data.location;
            
            if (targetEntity.type === 'player') {
                setPlayerLocation(newLocation);
            } else if (targetEntity.type === 'main_npc') {
                setNpcLocation(newLocation);
            } else if (targetEntity.type === 'nearby_npc') {
                currentNearbyNpcs[targetEntity.index].location = newLocation;
            }
            finalText = finalText.replace(match.fullMatch, `\n(Sistem: ${data.target} berpindah ke ${newLocation}) `).trim();
        } catch(e) { console.error("Failed to parse UPDATE_LOCATION"); }
    }

    // 8. Intimacy
    const intimacyMatches = extractTags(finalText, "INTIMACY");
    for (const match of intimacyMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            const action = data.action;
            const targetEntity = resolveEntity(data.target);
            const actorEntity = resolveEntity(data.actor);
            const count = Number(data.count) || 1;
            
            const actorName = data.actor === 'Pemain' ? 'Pemain' : (actorEntity.type === 'nearby_npc' ? actorEntity.npc?.name : data.actor);

            if (targetEntity.type === 'main_npc' && actorName) {
                if (!currentNpcIntimatePartners.includes(actorName)) {
                    currentNpcIntimatePartners.push(actorName);
                }
            } else if (targetEntity.type === 'nearby_npc' && actorName) {
                const npc = currentNearbyNpcs[targetEntity.index];
                if (!npc.intimatePartners) npc.intimatePartners = [];
                if (!npc.intimatePartners.includes(actorName)) {
                    npc.intimatePartners.push(actorName);
                }
            }

            if (action === 'croot_mulut' || action === 'croot_tenggorokan') {
                if (targetEntity.type === 'main_npc') {
                    currentNpcBreastSize = Math.min(100, currentNpcBreastSize + (5 * count));
                } else if (targetEntity.type === 'nearby_npc') {
                    currentNearbyNpcs[targetEntity.index].breastSize = Math.min(100, (currentNearbyNpcs[targetEntity.index].breastSize || 80) + (5 * count));
                }
            } else if (action === 'croot_vagina') {
                if (targetEntity.type === 'main_npc') {
                    currentNpcPregnancy = Math.min(100, currentNpcPregnancy + (0.2 * count));
                    if (actorName) {
                        currentNpcImpregnatedBy = actorName;
                    }
                } else if (targetEntity.type === 'nearby_npc') {
                    currentNearbyNpcs[targetEntity.index].pregnancy = Math.min(100, (currentNearbyNpcs[targetEntity.index].pregnancy || 0) + (0.2 * count));
                    if (actorName) {
                        currentNearbyNpcs[targetEntity.index].impregnatedBy = actorName;
                    }
                }
            } else if (action === 'hisap_payudara') {
                if (targetEntity.type === 'main_npc') {
                    currentNpcBreastSize = Math.max(1, currentNpcBreastSize - (5 * count));
                } else if (targetEntity.type === 'nearby_npc') {
                    currentNearbyNpcs[targetEntity.index].breastSize = Math.max(1, (currentNearbyNpcs[targetEntity.index].breastSize || 80) - (5 * count));
                }

                if (actorEntity.type === 'player') {
                    currentPlayerHunger = Math.max(0, currentPlayerHunger - (10 * count));
                    currentPlayerThirst = Math.max(0, currentPlayerThirst - (10 * count));
                } else if (actorEntity.type === 'main_npc') {
                    currentNpcHunger = Math.max(0, currentNpcHunger - (10 * count));
                    currentNpcThirst = Math.max(0, currentNpcThirst - (10 * count));
                } else if (actorEntity.type === 'nearby_npc') {
                    currentNearbyNpcs[actorEntity.index].hunger = Math.max(0, (currentNearbyNpcs[actorEntity.index].hunger || 0) - (10 * count));
                    currentNearbyNpcs[actorEntity.index].thirst = Math.max(0, (currentNearbyNpcs[actorEntity.index].thirst || 0) - (10 * count));
                }
            }
            finalText = finalText.replace(match.fullMatch, '').trim();
        } catch(e) { console.error("Failed to parse INTIMACY"); }
    }

    // 13. Minigame Logic
    const minigameMatches = extractTags(finalText, "START_MINIGAME");
    for (const match of minigameMatches) {
        try {
            const data = safeJsonParse(match.jsonStr);
            if (data.game === 'chess') {
                setActiveMinigame('chess');
            }
            finalText = finalText.replace(match.fullMatch, '').trim();
        } catch(e) { console.error("Failed to parse START_MINIGAME"); }
    }

    // Apply all local state changes to the actual component state
    setPlayerBag(currentPlayerBag);
    setPlayerBalance(currentPlayerBalance);
    setPlayerHunger(currentPlayerHunger);
    setPlayerThirst(currentPlayerThirst);
    setPlayerSleepiness(currentPlayerSleepiness);
    setNpcBalance(currentNpcBalance);
    setNearbyNpcs(currentNearbyNpcs);
    setStats(prev => ({
        ...prev,
        bag: currentNpcBag,
        hunger: currentNpcHunger,
        thirst: currentNpcThirst,
        sleepiness: currentNpcSleepiness,
        breastSize: currentNpcBreastSize,
        pregnancy: currentNpcPregnancy,
        impregnatedBy: currentNpcImpregnatedBy,
        intimatePartners: currentNpcIntimatePartners
    }));

    if (currentNpcPregnancy >= 100) {
        setShowBirthModal('main');
    } else {
        const pregnantNpc = currentNearbyNpcs.find(n => (n.pregnancy || 0) >= 100);
        if (pregnantNpc) {
            setShowBirthModal(pregnantNpc.id);
        }
    }

    return finalText;
  };

  const logSystemEvent = (eventText: string) => {
    const systemMessage = { role: 'user' as const, text: eventText, timestamp: currentTime };
    setMessages(prev => [...prev, systemMessage]);
  };

  const handleGameEvent = async (eventText: string, overrides?: { overrideNpcHunger?: number, overridePlayerHunger?: number, overrideNpcThirst?: number, overridePlayerThirst?: number, overrideNpcSleepiness?: number, overridePlayerSleepiness?: number, overridePlayerBag?: InventoryItem[], overrideNpcBag?: InventoryItem[], overridePlayerBalance?: number, overrideNpcBalance?: number }, skipAiResponse: boolean = false, isHiddenFromUser: boolean = false) => {
    if (isLoading || isSendingRef.current) return;
    
    if (skipAiResponse) {
        const systemMessage = { role: 'user' as const, text: eventText, timestamp: currentTime, isHidden: isHiddenFromUser };
        setMessages(prev => [...prev, systemMessage]);
        
        if (overrides) {
            if (overrides.overrideNpcHunger !== undefined) setStats(prev => ({ ...prev, hunger: overrides.overrideNpcHunger! }));
            if (overrides.overridePlayerHunger !== undefined) setPlayerHunger(overrides.overridePlayerHunger!);
            if (overrides.overrideNpcThirst !== undefined) setStats(prev => ({ ...prev, thirst: overrides.overrideNpcThirst! }));
            if (overrides.overridePlayerThirst !== undefined) setPlayerThirst(overrides.overridePlayerThirst!);
            if (overrides.overrideNpcSleepiness !== undefined) setStats(prev => ({ ...prev, sleepiness: overrides.overrideNpcSleepiness! }));
            if (overrides.overridePlayerSleepiness !== undefined) setPlayerSleepiness(overrides.overridePlayerSleepiness!);
            if (overrides.overridePlayerBag !== undefined) setPlayerBag(overrides.overridePlayerBag!);
            if (overrides.overrideNpcBag !== undefined) setStats(prev => ({ ...prev, bag: overrides.overrideNpcBag! }));
            if (overrides.overridePlayerBalance !== undefined) setPlayerBalance(overrides.overridePlayerBalance!);
            if (overrides.overrideNpcBalance !== undefined) setNpcBalance(overrides.overrideNpcBalance!);
        }
        setTimeout(scrollToBottom, 100);
        return;
    }

    isSendingRef.current = true;
    setIsLoading(true);

    const systemMessage = { role: 'user' as const, text: eventText, timestamp: currentTime, isHidden: isHiddenFromUser };
    setMessages(prev => [...prev, systemMessage]);

    try {
        const history = messages.slice(-2000).map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
        }));

        const currentNpcHunger = overrides?.overrideNpcHunger ?? stats.hunger;
        const currentPlayerHunger = overrides?.overridePlayerHunger ?? playerHunger;
        const currentNpcThirst = overrides?.overrideNpcThirst ?? (stats.thirst || 0);
        const currentPlayerThirst = overrides?.overridePlayerThirst ?? playerThirst;
        const currentNpcSleepiness = overrides?.overrideNpcSleepiness ?? (stats.sleepiness || 0);
        const currentPlayerSleepiness = overrides?.overridePlayerSleepiness ?? playerSleepiness;
        const currentPlayerBag = overrides?.overridePlayerBag ?? (playerBag || []);
        const currentNpcBag = overrides?.overrideNpcBag ?? (stats.bag || []);
        const currentPlayerBalance = overrides?.overridePlayerBalance ?? playerBalance;
        const currentNpcBalance = overrides?.overrideNpcBalance ?? npcBalance;

        const clothing = stats.clothing ? `
        Atasan: ${stats.clothing.top}
        Bawahan: ${stats.clothing.bottom}
        Outer: ${stats.clothing.outer}` : 'Pakaian standar';

        const npcInventoryItems = currentNpcBag.filter(i => !['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type));
        const npcAssets = currentNpcBag.filter(i => ['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type));
        const npcBagStr = npcInventoryItems.map(i => `${i.name} (${i.quantity} ${i.unit || ''})`).join(', ');
        const npcAssetsStr = npcAssets.map(i => `${i.name} (${i.quantity} ${i.unit || ''})`).join(', ');

        const playerInventoryItems = currentPlayerBag.filter(i => !['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type));
        const playerAssets = currentPlayerBag.filter(i => ['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type));
        const playerBagStr = playerInventoryItems.map(i => `${i.name} (${i.quantity} ${i.unit || ''})`).join(', ');
        const playerAssetsStr = playerAssets.map(i => `${i.name} (${i.quantity} ${i.unit || ''})`).join(', ');

        const nearbyNpcsStr = nearbyNpcs.map(n => `[Nama: ${n.name}, Usia: ${n.age}, Gender: ${n.gender}, Lokasi: ${n.location || 'Tidak diketahui'}, Vital: ${n.gender === 'Wanita' ? `Payudara ${n.breastSize || 80}cm` : `Penis ${n.penis || '15cm'}`}${n.pregnancy ? `, Hamil: ${n.pregnancy.toFixed(1)}% (100% = 9 bulan)` : ''}${n.impregnatedBy ? `, Dihamili oleh: ${n.impregnatedBy}` : ''}${n.intimatePartners && n.intimatePartners.length > 0 ? `, Pasangan intim: ${n.intimatePartners.join(', ')}` : ''}]`).join('\n');

        const currentContext = `
            [SISTEM GAME & STATUS REAL-TIME]
            Waktu: ${currentTime.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} ${currentTime.toLocaleTimeString('id-ID')} (${getBackgroundForTime(currentTime)})
            Cuaca: ${weather}
            Lokasi: ${location}
            
            [STATUS NPC UTAMA (${stats.name})]
            - Uang (Dompet): ${formatRupiah(currentNpcBalance)}
            - Lapar: ${Math.floor(currentNpcHunger)}% (0=Kenyang, 100=Pingsan)
            - Mood: ${stats.mood}
            - Fisik: Haus: ${Math.floor(currentNpcThirst)}%, Ngantuk: ${Math.floor(currentNpcSleepiness)}%, Anak: ${stats.children || 0}
            - Kondisi Tubuh: Ukuran Payudara: ${stats.breastSize || 80} cm, Kehamilan: ${(stats.pregnancy || 0).toFixed(1)}% (100% = 9 bulan)${stats.impregnatedBy ? ` (Dihamili oleh: ${stats.impregnatedBy})` : ''}
            - Pasangan Intim: ${stats.intimatePartners && stats.intimatePartners.length > 0 ? stats.intimatePartners.join(', ') : 'Belum pernah'}
            - Pakaian: ${clothing}
            - Isi Tas: ${npcBagStr || 'Kosong'}
            - Aset: ${npcAssetsStr || 'Tidak ada'}

            [STATUS PEMAIN (KAMU)]
            - Uang: ${formatRupiah(currentPlayerBalance)}
            - Lapar: ${Math.floor(currentPlayerHunger)}%
            - Fisik: Haus: ${Math.floor(currentPlayerThirst)}%, Ngantuk: ${Math.floor(currentPlayerSleepiness)}%
            - Isi Tas: ${playerBagStr || 'Kosong'}
            - Aset: ${playerAssetsStr || 'Tidak ada'}

            [LINGKUNGAN & NPC SEKITAR (Indikator)]
            ${nearbyNpcsStr || 'Tidak ada orang lain saat ini.'}

            [EVENT BARU]
            "${eventText}"
        `;

        const rawResponse = await getChatResponse(
            eventText,
            history, 
            config.name, 
            config.personality,
            config.physicalDescription,
            currentContext,
            aiModel
        );

        const processedResponse = await processResponse(rawResponse, overrides, true);

        setMessages(prev => [...prev, { role: 'model', text: processedResponse, timestamp: new Date() }]);

    } catch (error) {
        console.error("Error handling game event:", error);
    } finally {
        setIsLoading(false);
        isSendingRef.current = false;
        setTimeout(scrollToBottom, 100);
    }
  };

  const handleSendMessage = async () => {
    if (stats.hunger >= 100 || (stats.thirst || 0) >= 100 || (stats.sleepiness || 0) >= 100) {
        handleGameEvent(`(Sistem: ${stats.name} sedang pingsan! Penuhi kebutuhannya segera.)`, undefined, true);
        return;
    }
    if (playerHunger >= 100 || playerThirst >= 100 || playerSleepiness >= 100) {
        handleGameEvent(`(Sistem: Kamu sedang pingsan! Penuhi kebutuhanmu segera.)`, undefined, true);
        return;
    }
    if (!input.trim() || isLoading || isSendingRef.current) return;

    const userText = input;
    
    // Improved Regex to detect giving money
    let processedInput = userText;
    let currentPlayerBalance = playerBalance;
    let currentNpcBalance = npcBalance;
    
    // Pattern 1: Action (memberi 50k)
    const actionPattern = /\((?:[^)]*?)\s*(?:memberi|memberikan|kasih|transfer|kirim|bayar|nih|ini|ambil|simpan)\s*(?:uang|duit|rp|idr|\.)?\s*([\d.,]+)\s*(k|rb|jt|juta|ribu)?\s*(?:\)|$)/i;
    // Pattern 2: Explicit (Rp 50000) or (Rp. 50k)
    const explicitRpPattern = /\(\s*(?:Rp\.?|IDR)\s*([\d.,]+)\s*(k|rb|jt|juta|ribu)?\s*\)/i;
    // Pattern 3: Simple (50k) or (100rb)
    const simplePattern = /\(\s*([\d.,]+)\s*(k|rb|jt|juta|ribu)\s*\)/i;

    let match = userText.match(actionPattern) || userText.match(explicitRpPattern) || userText.match(simplePattern);

    if (match) {
        let amountStr = match[1].replace(/,/g, '.').replace(/\./g, ''); // standardize
        // Handle if user typed 50.000 (Indonesian style) -> remove dot
        // If user typed 50 (just 50) -> keep 50
        
        // Re-parse safely:
        let cleanStr = match[1];
        if (cleanStr.includes('.') && cleanStr.split('.')[1].length === 3) {
             cleanStr = cleanStr.replace(/\./g, '');
        } else if (cleanStr.includes(',')) {
             cleanStr = cleanStr.replace(/,/g, '.');
        }
        
        let amount = parseFloat(cleanStr);
        const multiplier = match[2]?.toLowerCase();
        
        if (multiplier?.startsWith('k') || multiplier?.startsWith('rb') || multiplier?.startsWith('ribu')) amount *= 1000;
        if (multiplier?.startsWith('jt') || multiplier?.startsWith('juta')) amount *= 1000000;

        if (!isNaN(amount) && amount > 0) {
            if (currentPlayerBalance >= amount) {
                currentPlayerBalance -= amount;
                currentNpcBalance += amount;
                setPlayerBalance(currentPlayerBalance);
                setNpcBalance(currentNpcBalance);
                processedInput += `\n[Sistem: Pemain memberikan uang ${formatRupiah(amount)} kepada NPC. Saldo NPC bertambah menjadi ${formatRupiah(currentNpcBalance)}.]`;
            } else {
                 processedInput += `\n[Sistem: Pemain mencoba memberikan uang ${formatRupiah(amount)} tapi saldonya tidak cukup. Transaksi gagal.]`;
            }
        }
    }

    isSendingRef.current = true;
    setIsLoading(true);
    
    const userMessage = { role: 'user' as const, text: userText, timestamp: currentTime };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    try {
      const history = messages.slice(-2000).map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const npcInventoryItems = (stats.bag || []).filter(i => !['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type));
      const npcAssets = (stats.bag || []).filter(i => ['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type));
      const npcBagStr = npcInventoryItems.map(i => `${i.name} (${i.quantity} ${i.unit || ''})`).join(', ');
      const npcAssetsStr = npcAssets.map(i => `${i.name} (${i.quantity} ${i.unit || ''})`).join(', ');

      const playerInventoryItems = (playerBag || []).filter(i => !['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type));
      const playerAssets = (playerBag || []).filter(i => ['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type));
      const playerBagStr = playerInventoryItems.map(i => `${i.name} (${i.quantity} ${i.unit || ''})`).join(', ');
      const playerAssetsStr = playerAssets.map(i => `${i.name} (${i.quantity} ${i.unit || ''})`).join(', ');

      const nearbyNpcsStr = nearbyNpcs.map(n => {
        const nInv = (n.bag || []).filter(i => !['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type));
        const nAssets = (n.bag || []).filter(i => ['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type));
        return `[Nama: ${n.name}, Usia: ${n.age}, Gender: ${n.gender}, Vital: ${n.gender === 'Wanita' ? `Payudara ${n.breastSize || 80}cm ⬆️` : `Penis ${n.penis || '15cm'} ⬆️`}${n.pregnancy ? `, Hamil: ${n.pregnancy.toFixed(1)}% (100% = 9 bulan)` : ''}${n.impregnatedBy ? `, Dihamili oleh: ${n.impregnatedBy}` : ''}${n.intimatePartners && n.intimatePartners.length > 0 ? `, Pasangan intim: ${n.intimatePartners.join(', ')}` : ''}, Lokasi: ${n.location || 'Tidak diketahui'}, Uang: ${formatRupiah(n.balance || 0)}, Tas: ${nInv.map(i => `${i.name} (${i.quantity} ${i.unit || ''})`).join(', ') || 'Kosong'}, Aset: ${nAssets.map(i => `${i.name} (${i.quantity} ${i.unit || ''})`).join(', ') || 'Tidak ada'}]`;
      }).join('\n');

      const clothing = stats.clothing ? `
      Atasan: ${stats.clothing.top}
      Bawahan: ${stats.clothing.bottom}
      Outer: ${stats.clothing.outer}` : 'Pakaian standar';

      const currentContext = `
        [SISTEM GAME & STATUS REAL-TIME]
        Waktu: ${currentTime.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} ${currentTime.toLocaleTimeString('id-ID')} (${getBackgroundForTime(currentTime)})
        Cuaca: ${weather}
        
        [LOKASI]
        - Lokasi Pemain: ${playerLocation}
        - Lokasi ${stats.name}: ${npcLocation}
        
        [STATUS NPC (${stats.name})]
        - Uang (Dompet): ${formatRupiah(currentNpcBalance)}
        - Lapar: ${Math.floor(stats.hunger)}%
        - Mood: ${stats.mood}
        - Fisik: Haus: ${Math.floor(stats.thirst || 0)}%, Ngantuk: ${Math.floor(stats.sleepiness || 0)}%, Anak: ${stats.children || 0}
        - Kondisi Tubuh: Ukuran Payudara: ${stats.breastSize || 80} cm, Kehamilan: ${(stats.pregnancy || 0).toFixed(1)}% (100% = 9 bulan)${stats.impregnatedBy ? ` (Dihamili oleh: ${stats.impregnatedBy})` : ''}
        - Pasangan Intim: ${stats.intimatePartners && stats.intimatePartners.length > 0 ? stats.intimatePartners.join(', ') : 'Belum pernah'}
        - Pakaian: ${clothing}
        - Tas: ${npcBagStr || 'Kosong'}
        - Aset: ${npcAssetsStr || 'Tidak ada'}

        [STATUS PEMAIN (KAMU)]
        - Uang: ${formatRupiah(currentPlayerBalance)}
        - Lapar: ${Math.floor(playerHunger)}%
        - Haus: ${Math.floor(playerThirst)}%
        - Ngantuk: ${Math.floor(playerSleepiness)}%
        - Tas: ${playerBagStr || 'Kosong'}
        - Aset: ${playerAssetsStr || 'Tidak ada'}
        
        [LINGKUNGAN & NPC SEKITAR (Indikator)]
        ${nearbyNpcsStr || 'Tidak ada orang lain saat ini.'}

        [TARGET BICARA PEMAIN SAAT INI]
        Pemain sedang berbicara kepada: ${activeChatTarget === 'main' ? stats.name : (activeChatTarget ? nearbyNpcs.find(n => n.id === activeChatTarget)?.name || 'Seseorang' : 'Tidak ada (Bicara sendiri / Narasi)')}

        [PESAN BARU DARI PEMAIN]
        "${processedInput}"
      `;

      const rawResponse = await getChatResponse(
        processedInput, 
        history, 
        config.name, 
        config.personality,
        config.physicalDescription,
        currentContext,
        aiModel
      );

      const processedResponse = await processResponse(rawResponse);

      setMessages(prev => [...prev, { role: 'model', text: processedResponse, timestamp: new Date() }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "(...", timestamp: new Date() }]);
    } finally {
      setIsLoading(false);
      isSendingRef.current = false;
      setTimeout(scrollToBottom, 100);
    }
  };

  const handleSaveGame = () => {
    const gameState = {
        name: stats.name,
        age: stats.age,
        personality: config.personality,
        physicalDescription: config.physicalDescription,
        initialBackground: config.initialBackground,
        customBackground: config.customBackground,
        
        savedStats: stats,
        savedNearbyNpcs: nearbyNpcs,
        savedMessages: messages,
        savedBalance: playerBalance,
        savedPlayerBankBalance: playerBankBalance,
        savedNpcBalance: npcBalance,
        savedPlayerDebt: playerDebt,
        savedNpcDebt: npcDebt,
        savedPlayerHunger: playerHunger,
        savedPlayerThirst: playerThirst,
        savedPlayerSleepiness: playerSleepiness,
        savedPlayerBag: playerBag,
        savedDynamicShopItems: dynamicShopItems,
        savedPlayerJob: playerJob,
        savedLastPayDate: lastPayDate.toISOString(),
        savedTime: currentTime.toISOString(),
        savedLocation: location,
        savedPlayerLocation: playerLocation,
        savedNpcLocation: npcLocation,
        savedAiModel: aiModel,
        savedPhoneData: {
            downloadedGames: phoneData.downloadedGames,
            savedGames: phoneData.savedGames,
            savedVideos: phoneData.savedVideos,
            kuota: phoneData.kuota
        },
        version: "2.1"
    };

    const jsonString = JSON.stringify(gameState, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `save_${stats.name}_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBankDeposit = () => {
      const amount = parseInt(phoneData.bankAmount.replace(/\./g, ''));
      if (isNaN(amount) || amount <= 0) return alert("Jumlah tidak valid");
      if (playerBalance < amount) return alert("Uang tunai tidak cukup");
      setPlayerBalance(prev => prev - amount);
      setPlayerBankBalance(prev => prev + amount);
      setPhoneData(prev => ({...prev, bankAmount: ''}));
      alert(`Berhasil menyimpan ${formatRupiah(amount)} ke bank.`);
  };

  const handleBankWithdraw = () => {
      const amount = parseInt(phoneData.bankAmount.replace(/\./g, ''));
      if (isNaN(amount) || amount <= 0) return alert("Jumlah tidak valid");
      if (playerBankBalance < amount) return alert("Saldo bank tidak cukup");
      setPlayerBankBalance(prev => prev - amount);
      setPlayerBalance(prev => prev + amount);
      setPhoneData(prev => ({...prev, bankAmount: ''}));
      alert(`Berhasil menarik ${formatRupiah(amount)} dari bank.`);
  };

  const handleBankBorrow = () => {
      const amount = parseInt(phoneData.bankAmount.replace(/\./g, ''));
      if (isNaN(amount) || amount <= 0) return alert("Jumlah tidak valid");
      setPlayerDebt(prev => prev + amount);
      setPlayerBankBalance(prev => prev + amount);
      setPhoneData(prev => ({...prev, bankAmount: ''}));
      alert(`Berhasil meminjam ${formatRupiah(amount)} dari bank.`);
  };

  const handleBankPayDebt = () => {
      const amount = parseInt(phoneData.bankAmount.replace(/\./g, ''));
      if (isNaN(amount) || amount <= 0) return alert("Jumlah tidak valid");
      if (playerBankBalance < amount) return alert("Saldo bank tidak cukup untuk membayar hutang");
      if (playerDebt < amount) return alert("Jumlah bayar melebihi hutang");
      setPlayerBankBalance(prev => prev - amount);
      setPlayerDebt(prev => prev - amount);
      setPhoneData(prev => ({...prev, bankAmount: ''}));
      alert(`Berhasil membayar hutang sebesar ${formatRupiah(amount)}.`);
  };

  const KUOTA_PACKAGES = [
      { name: 'Super Murah', mb: 1000, price: 10000 },
      { name: 'Murah', mb: 5000, price: 40000 },
      { name: 'Sedang', mb: 15000, price: 100000 },
      { name: 'Mahal', mb: 50000, price: 300000 },
      { name: 'Super Mahal', mb: 100000, price: 500000 },
  ];

  const handleBuyKuota = (pkg: {name: string, mb: number, price: number}) => {
      if (playerBankBalance < pkg.price && playerBalance < pkg.price) {
          return alert("Uang tidak cukup (tunai maupun bank)");
      }
      
      if (playerBankBalance >= pkg.price) {
          setPlayerBankBalance(prev => prev - pkg.price);
      } else {
          setPlayerBalance(prev => prev - pkg.price);
      }

      setPlayerBag(prev => {
          const newBag = [...prev];
          const phoneIndex = newBag.findIndex(i => i.type === 'elektronik' && (i.name.toLowerCase().includes('hp') || i.name.toLowerCase().includes('smartphone') || i.name.toLowerCase().includes('handphone')));
          if (phoneIndex !== -1) {
              newBag[phoneIndex] = { ...newBag[phoneIndex], dataQuota: (newBag[phoneIndex].dataQuota || 0) + pkg.mb };
          }
          return newBag;
      });
      
      alert(`Berhasil membeli kuota ${pkg.name} (${pkg.mb} MB) seharga Rp ${formatRupiah(pkg.price)}`);
  };

  const filteredItems = [...ALL_SHOP_ITEMS, ...dynamicShopItems].filter(item => {
      const isCuisineTab = ['makanan'].includes(shopTab);
      const matchCuisine = isCuisineTab ? (shopCuisine === 'umum' ? true : item.cuisine === shopCuisine) : true;
      return matchCuisine && item.type === shopTab && item.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="flex flex-col h-screen w-full bg-gray-900 text-white relative overflow-hidden font-sans">
      
      {/* Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${background})`, opacity: (stats.hunger >= 100 || (stats.thirst || 0) >= 100 || (stats.sleepiness || 0) >= 100 || playerHunger >= 100 || playerThirst >= 100 || playerSleepiness >= 100) ? 0.3 : 0.6, filter: (stats.hunger >= 100 || (stats.thirst || 0) >= 100 || (stats.sleepiness || 0) >= 100 || playerHunger >= 100 || playerThirst >= 100 || playerSleepiness >= 100) ? 'grayscale(100%)' : 'none' }}
      />

      {isBgGenerating && (
        <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur rounded-full p-2 animate-spin">
            <Loader2 size={16} className="text-white" />
        </div>
      )}
      
      {/* Fainted Overlay */}
      {(stats.hunger >= 100 || (stats.thirst || 0) >= 100 || (stats.sleepiness || 0) >= 100 || playerHunger >= 100 || playerThirst >= 100 || playerSleepiness >= 100) && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/80 backdrop-blur-sm">
            <div className="text-center p-6 border-2 border-red-600 rounded-2xl bg-red-900/50 animate-pulse">
                <h2 className="text-3xl font-bold text-red-500 mb-2">PINGSAN!</h2>
                <p className="text-white mb-4">
                    {stats.hunger >= 100 ? `${stats.name} kelaparan hingga pingsan.` : 
                     (stats.thirst || 0) >= 100 ? `${stats.name} dehidrasi hingga pingsan.` :
                     (stats.sleepiness || 0) >= 100 ? `${stats.name} pingsan karena sangat mengantuk.` :
                     playerHunger >= 100 ? 'Kamu kelaparan hingga pingsan.' :
                     playerThirst >= 100 ? 'Kamu dehidrasi hingga pingsan.' :
                     'Kamu pingsan karena sangat mengantuk.'}
                </p>
                <p className="text-sm text-gray-300 mb-4">
                    {stats.hunger >= 100 ? 'Buka tas dan berikan makanan segera!' : 
                     (stats.thirst || 0) >= 100 ? 'Buka tas dan berikan minuman segera!' :
                     (stats.sleepiness || 0) >= 100 ? 'Biarkan dia tidur untuk memulihkan energi!' :
                     playerHunger >= 100 ? 'Buka tas dan makan sesuatu segera!' :
                     playerThirst >= 100 ? 'Buka tas dan minum sesuatu segera!' :
                     'Tidur untuk memulihkan energimu!'}
                </p>
                <div className="flex flex-col gap-2">
                    <button onClick={() => handleRecoverFaint('cheap')} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2 px-4 rounded">
                        Pemulihan Dasar (Sisa 50%) - Rp 50.000
                    </button>
                    <button onClick={() => handleRecoverFaint('medium')} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2 px-4 rounded">
                        Pemulihan Menengah (Sisa 25%) - Rp 100.000
                    </button>
                    <button onClick={() => handleRecoverFaint('expensive')} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2 px-4 rounded">
                        Pemulihan Penuh (0%) - Rp 200.000
                    </button>
                    <p className="text-xs text-gray-400 mt-1">*Jika uang tidak cukup, akan dicatat sebagai hutang.</p>
                </div>
            </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="relative z-10 flex justify-between items-center p-2 bg-black/70 backdrop-blur-sm shadow-md border-b border-white/10">
        <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex flex-col">
                <div className="text-sm sm:text-lg font-bold text-yellow-400 font-mono leading-none">
                    {currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                </div>
                <div className="text-[8px] sm:text-[10px] text-gray-300">
                    {currentTime.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
            </div>
            <div className="flex gap-1">
                {[{val:1, u:'hours', l:'Jam'}, {val:1, u:'days', l:'Hari'}, {val:1, u:'months', l:'Bulan'}, {val:1, u:'years', l:'Tahun'}].map((t: any) => (
                    <button 
                        key={t.u} 
                        onClick={() => skipTime(t.val, t.u)} 
                        disabled={stats.hunger >= 100 || (stats.thirst || 0) >= 100 || (stats.sleepiness || 0) >= 100 || playerHunger >= 100 || playerThirst >= 100 || playerSleepiness >= 100}
                        className="px-1.5 py-0.5 sm:px-3 sm:py-1 bg-blue-900/80 hover:bg-blue-800 rounded text-[8px] sm:text-[10px] flex items-center gap-0.5 sm:gap-1 whitespace-nowrap border border-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        +{t.val} <span className="hidden sm:inline">{t.l}</span><span className="sm:hidden">{t.l.charAt(0)}</span> <SkipForward size={10} className="hidden sm:block" />
                    </button>
                ))}
            </div>
        </div>
        <div className="flex flex-col items-end gap-1">
            <div className="flex flex-wrap justify-end gap-1 sm:gap-2">
                <button onClick={() => setShowIngredients(true)} className="flex items-center gap-1 bg-amber-600 hover:bg-amber-700 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[9px] sm:text-xs font-bold transition-colors">
                    <Package size={12} className="sm:w-3.5 sm:h-3.5" /> <span className="hidden sm:inline">Bahan Makanan</span><span className="sm:hidden">Bahan</span>
                </button>
                <select 
                    value={aiModel} 
                    onChange={(e) => setAiModel(e.target.value)}
                    className="bg-gray-800 text-white text-[8px] sm:text-[10px] px-1 py-0.5 sm:px-2 sm:py-1 rounded border border-gray-600 outline-none w-16 sm:w-full"
                >
                    <option value="gemini-2.5-flash">2.5 Flash</option>
                    <option value="gemini-3-flash-preview">3 Flash</option>
                    <option value="gemini-3.1-flash-lite-preview">3.1 Lite</option>
                    <option value="gemini-3.1-pro-preview">3.1 Pro</option>
                </select>
                <button onClick={handleSaveGame} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[9px] sm:text-xs font-bold transition-colors h-fit">
                    <Save size={12} className="sm:w-3.5 sm:h-3.5" /> <span className="hidden sm:inline">Simpan</span>
                </button>
                <button onClick={onBack} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[9px] sm:text-xs font-bold transition-colors h-fit">
                    <X size={12} className="sm:w-3.5 sm:h-3.5" /> <span className="hidden sm:inline">Keluar</span>
                </button>
            </div>
            <div className="text-[8px] sm:text-[10px] text-gray-300 flex items-center gap-1">
                <MapPin size={8} className="sm:w-2.5 sm:h-2.5" /> {playerLocation}
            </div>
            {(playerDebt > 0 || npcDebt > 0) && (
                <div className="flex items-center gap-1 mt-0.5">
                    {playerDebt > 0 && (
                        <button onClick={() => handlePayDebt('player')} className="text-[8px] sm:text-xs text-red-400 hover:text-red-300 font-bold bg-black/50 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded border border-red-500/30">
                            Hutang: {formatRupiah(playerDebt)}
                        </button>
                    )}
                    {npcDebt > 0 && (
                        <button onClick={() => handlePayDebt('npc')} className="text-[8px] sm:text-xs text-red-400 hover:text-red-300 font-bold bg-black/50 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded border border-red-500/30">
                            Hutang {stats.name}: {formatRupiah(npcDebt)}
                        </button>
                    )}
                </div>
            )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        <div className="flex-1 flex flex-col p-4 overflow-y-auto z-10 scrollbar-hide pb-32" onClick={scrollToBottom}>
            {messages.filter(m => !m.isHidden).slice(-100).map((msg, idx, arr) => {
                const isLastMessage = idx === arr.length - 1;
                return (
                <div key={idx} className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] sm:max-w-[70%] p-3 rounded-2xl shadow-lg relative backdrop-blur-sm ${
                        msg.role === 'user' 
                            ? 'bg-blue-600/90 text-white rounded-br-none border border-blue-400/30' 
                            : 'bg-white/90 text-gray-900 rounded-bl-none border border-pink-200'
                    }`}>
                        <div className="text-[10px] opacity-70 mb-1 flex justify-between gap-4 font-bold">
                            <span>{msg.role === 'user' ? 'Kamu' : stats.name}</span>
                        </div>
                        <div className="text-sm leading-relaxed text-gray-800 whitespace-pre-wrap">
                             {msg.role === 'model' ? (isLastMessage ? <Typewriter text={msg.text} speed={20} /> : msg.text) : msg.text}
                        </div>
                    </div>
                </div>
                );
            })}
            {isLoading && (
                 <div className="flex justify-start mb-4">
                    <div className="bg-white/80 text-gray-600 p-3 rounded-2xl rounded-bl-none text-xs italic animate-pulse">
                        {stats.name} sedang mengetik...
                    </div>
                 </div>
            )}
            <div ref={messagesEndRef} />
        </div>

        {/* Sleep Button */}
        <div className="absolute right-4 bottom-4 z-30">
                <button 
                onClick={() => setShowSleepModal(true)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-full shadow-lg shadow-indigo-500/30 flex items-center justify-center animate-bounce"
                title="Tidur"
            >
                <Moon size={20} />
            </button>
        </div>

        {/* --- MODAL TIDUR --- */}
        {showSleepModal && (
            <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col animate-in fade-in duration-200">
                <div className="p-4 flex justify-between items-center border-b border-white/20">
                    <h2 className="text-xl font-bold text-indigo-400 flex items-center gap-2"><Moon /> Tidur</h2>
                    <button onClick={() => setShowSleepModal(false)} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
                </div>
                <div className="p-4 flex-1 overflow-y-auto space-y-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                        <label className="block text-sm font-bold mb-2 text-indigo-300">Siapa yang tidur?</label>
                        <select 
                            value={sleepTarget} 
                            onChange={(e) => setSleepTarget(e.target.value as any)}
                            className="w-full bg-black/50 border border-white/20 rounded p-2 text-white outline-none"
                        >
                            <option value="both">Keduanya (Pemain & NPC)</option>
                            <option value="player">Hanya Pemain</option>
                            <option value="npc">Hanya NPC</option>
                        </select>
                    </div>
                    
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                        <label className="block text-sm font-bold mb-2 text-indigo-300">Berapa Jam? ({sleepHours} Jam)</label>
                        <input 
                            type="range" 
                            min="1" 
                            max="12" 
                            value={sleepHours} 
                            onChange={(e) => setSleepHours(parseInt(e.target.value))}
                            className="w-full accent-indigo-500"
                        />
                        <div className="flex justify-between text-xs text-gray-400 mt-1">
                            <span>1 Jam</span>
                            <span>12 Jam</span>
                        </div>
                    </div>

                    <button 
                        onClick={() => {
                            // Validation
                            if (sleepTarget === 'player' || sleepTarget === 'both') {
                                if (playerSleepiness <= 0) {
                                    alert("Pemain tidak mengantuk!");
                                    return;
                                }
                                if (playerHunger >= 80 || playerThirst >= 80) {
                                    alert("Pemain terlalu lapar atau haus untuk tidur! Penuhi kebutuhan dulu.");
                                    return;
                                }
                            }
                            if (sleepTarget === 'npc' || sleepTarget === 'both') {
                                if ((stats.sleepiness || 0) <= 0) {
                                    alert(`${stats.name} tidak mengantuk!`);
                                    return;
                                }
                                if (stats.hunger >= 80 || (stats.thirst || 0) >= 80) {
                                    alert(`${stats.name} terlalu lapar atau haus untuk tidur! Beri makan atau minum dulu.`);
                                    return;
                                }
                            }

                            const sleepUntil = new Date(currentTime);
                            sleepUntil.setHours(sleepUntil.getHours() + sleepHours);

                            if (sleepTarget === 'both') {
                                // Fast forward time
                                skipTime(sleepHours, 'hours', true, true);
                                logSystemEvent(`(Sistem: Pemain dan ${stats.name} tidur selama ${sleepHours} jam.)`);
                            } else if (sleepTarget === 'npc') {
                                setNpcSleepUntil(sleepUntil);
                                logSystemEvent(`(Sistem: ${stats.name} pergi tidur selama ${sleepHours} jam.)`);
                            } else if (sleepTarget === 'player') {
                                // Fast forward time, but NPC is awake
                                skipTime(sleepHours, 'hours', true, false);
                                logSystemEvent(`(Sistem: Pemain tidur selama ${sleepHours} jam.)`);
                            }
                            setShowSleepModal(false);
                        }}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-lg transition-colors"
                    >
                        Mulai Tidur
                    </button>
                    
                    <div className="text-xs text-gray-400 text-center mt-4">
                        *Waktu akan berjalan cepat otomatis jika keduanya tidur atau pemain tidur. Jika hanya NPC yang tidur, kamu harus mempercepat waktu secara manual.
                    </div>
                </div>
            </div>
        )}

        {/* --- MODAL CATUR --- */}
        {activeMinigame === 'chess' && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-md md:p-4 overflow-hidden overscroll-none">
                <ChessGame 
                    onClose={() => setActiveMinigame(null)}
                    onNpcMove={(playerMove, npcMove) => {
                        handleGameEvent(`(Sistem: Di permainan catur, Pemain melangkah ${playerMove}, lalu Kamu membalas dengan langkah ${npcMove}. Berikan komentar/reaksi singkat tentang permainan ini!)`, undefined, false, true);
                    }}
                    onGameOver={(result) => {
                        handleGameEvent(`(Sistem: Permainan catur selesai dengan hasil: ${result}. Berikan reaksi!)`, undefined, false, true);
                        setActiveMinigame(null);
                    }}
                    messages={messages}
                    onSendMessage={(msg) => handleGameEvent(msg, undefined, false)}
                    npcName={stats.name}
                    isLoading={isLoading}
                />
            </div>
        )}

        {/* --- MODAL TOKO --- */}
        {showShop && (
            <div className="absolute inset-0 z-40 bg-black/90 backdrop-blur-md flex flex-col animate-in fade-in duration-200">
                <div className="p-4 flex justify-between items-center border-b border-white/20">
                    <h2 className="text-xl font-bold text-yellow-400 flex items-center gap-2"><ShoppingBag /> Toko (Supermarket & Cafe)</h2>
                    <button onClick={() => setShowShop(false)} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
                </div>
                
                {/* Search */}
                <div className="px-4 py-2">
                     <div className="bg-white/10 rounded-lg flex items-center px-3 py-1">
                        <Search size={14} className="text-gray-400 mr-2"/>
                        <input 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Cari item (misal: Popcorn, Ramen)..." 
                            className="bg-transparent border-none outline-none text-xs w-full py-1 text-white"
                        />
                     </div>
                </div>

                {/* Cuisine Selector */}
                {['makanan'].includes(shopTab) && (
                    <div className="flex p-2 gap-2 bg-white/5">
                        <button 
                            onClick={() => setShopCuisine('indonesia')} 
                            className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-bold transition-all ${shopCuisine === 'indonesia' ? 'bg-red-600 text-white' : 'bg-white/10 text-gray-400'}`}
                        >
                            <Globe size={14}/> Indo
                        </button>
                        <button 
                            onClick={() => setShopCuisine('jepang')} 
                            className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-bold transition-all ${shopCuisine === 'jepang' ? 'bg-pink-600 text-white' : 'bg-white/10 text-gray-400'}`}
                        >
                            <Globe size={14}/> JP
                        </button>
                        <button 
                            onClick={() => setShopCuisine('umum')} 
                            className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-bold transition-all ${shopCuisine === 'umum' ? 'bg-blue-600 text-white' : 'bg-white/10 text-gray-400'}`}
                        >
                            <Globe size={14}/> Umum
                        </button>
                    </div>
                )}

                {/* Categories */}
                <div className="flex p-2 gap-2 bg-white/5 pt-0 overflow-x-auto scrollbar-hide">
                    {['makanan', 'minuman', 'gorengan', 'cemilan', 'roti', 'dessert', 'kue', 'bahan', 'resep', 'baju', 'mobil', 'motor', 'rumah', 'perhiasan', 'perabotan', 'bangunan', 'properti', 'elektronik', 'material'].map((type) => (
                        <button 
                            key={type}
                            onClick={() => setShopTab(type as any)}
                            className={`flex-1 py-1.5 px-3 text-[10px] font-bold uppercase rounded-lg transition-colors whitespace-nowrap ${shopTab === type ? 'bg-green-600 text-white' : 'bg-white/10 text-gray-400'}`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                {/* Item List */}
                <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 scrollbar-hide">
                    {filteredItems.map(item => (
                        <div key={item.id} className="bg-white/10 p-3 rounded-xl border border-white/10 flex flex-col justify-between hover:bg-white/15 transition-colors">
                            <div>
                                <h3 className="font-bold text-sm truncate" title={item.name}>{item.name}</h3>
                                {item.type === 'resep' ? (
                                    <>
                                        <p className="text-green-400 text-xs">{formatRupiah(item.price)}</p>
                                        <div className="text-[9px] text-gray-400 mt-1">
                                            Bahan: {item.recipe ? item.recipe.map(r => `${r.amount} ${r.unit} ${r.name}`).join(', ') : 'Resep rahasia'}
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <p className="text-green-400 text-xs">{formatRupiah(item.price)}</p>
                                        <p className="text-gray-400 text-[10px]">-Lapar {item.hungerReduction}%</p>
                                    </>
                                )}
                            </div>
                            <button 
                                onClick={() => addToCart(item)}
                                className="mt-2 w-full bg-blue-600 hover:bg-blue-500 py-1 rounded text-xs font-bold active:scale-95 transition-transform"
                            >
                                + Keranjang
                            </button>
                        </div>
                    ))}
                    {filteredItems.length === 0 && <div className="col-span-2 text-center text-gray-500 text-xs py-10">Item tidak ditemukan</div>}
                </div>

                {/* Cart Bar */}
                <div className="p-4 bg-gray-800 border-t border-white/20">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-sm text-gray-300">Total: {calculateTotal() > 0 ? `${cart.length} jenis item` : 'Kosong'}</span>
                        <span className="text-xl font-bold text-green-400">{formatRupiah(calculateTotal())}</span>
                    </div>
                    <button 
                        onClick={handleBuy}
                        disabled={cart.length === 0}
                        className="w-full bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:bg-gray-600 py-3 rounded-xl font-bold text-lg"
                    >
                        BELI SEKARANG
                    </button>
                </div>
            </div>
        )}

        {/* --- MODAL PILIH TAS SIMPAN --- */}
        {showBagSelection && (
            <div className="absolute inset-0 z-50 bg-black/80 flex items-center justify-center p-6">
                 <div className="bg-gray-800 border border-white/20 p-6 rounded-2xl w-full max-w-sm">
                    <h3 className="text-lg font-bold mb-4 text-center">Simpan Belanjaan Dimana?</h3>
                    <div className="space-y-3">
                        <button onClick={() => finalizePurchase('player')} className="w-full bg-blue-600 p-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-500">
                            <Backpack size={18} /> Tas Saya (Pemain)
                        </button>
                        <button onClick={() => finalizePurchase('npc')} className="w-full bg-pink-600 p-3 rounded-xl flex items-center justify-center gap-2 hover:bg-pink-500">
                            <Backpack size={18} /> Tas {stats.name}
                        </button>
                    </div>
                 </div>
            </div>
        )}

        {/* --- MODAL INGREDIENTS --- */}
        {showIngredients && (
            <div className="absolute inset-0 z-40 bg-black/90 backdrop-blur-md flex flex-col animate-in fade-in duration-200">
                <div className="p-4 flex justify-between items-center border-b border-white/20">
                    <h3 className="font-bold text-lg text-amber-400">Stok Bahan Makanan {stats.name}</h3>
                    <button onClick={() => setShowIngredients(false)} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {stats.bag.filter(i => i.type === 'bahan').length === 0 ? (
                        <div className="text-center text-gray-500 mt-10">Tidak ada stok bahan makanan/minuman.</div>
                    ) : (
                        stats.bag.filter(i => i.type === 'bahan').map(item => (
                            <div key={item.id} className="bg-white/10 p-3 rounded-xl flex justify-between items-center border border-white/5">
                                <div>
                                    <div className="font-bold text-sm">{item.name}</div>
                                    <div className="text-xs text-gray-400">Jumlah: {Number(item.quantity.toFixed(2))} {item.unit || ''}</div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        )}

        {/* --- MODAL INVENTORY NPC LAIN --- */}
        {showNpcBag && (
            <div className="absolute inset-0 z-40 bg-black/90 backdrop-blur-md flex flex-col animate-in fade-in duration-200">
                <div className="p-4 flex justify-between items-center border-b border-white/20">
                    <h2 className="text-xl font-bold text-blue-400 flex items-center gap-2">
                        <Backpack /> Isi Tas {nearbyNpcs.find(n => n.id === showNpcBag)?.name}
                    </h2>
                    <button onClick={() => setShowNpcBag(null)} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
                    {(() => {
                        const bag = nearbyNpcs.find(n => n.id === showNpcBag)?.bag || [];
                        const filteredBag = bag.filter(item => !['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(item.type));
                        
                        if (filteredBag.length === 0) {
                            return <div className="text-center text-gray-500 mt-10">Tas Kosong melompong...</div>;
                        }

                        return filteredBag.map((item, idx) => (
                            <div key={`${item.id}-${idx}`} className="bg-white/10 p-3 rounded-xl flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-sm">{item.name} <span className="text-yellow-400 text-xs">x{Number(item.quantity.toFixed(2))} {item.unit || ''}</span></h4>
                                    <p className="text-[10px] text-gray-400 capitalize">Tipe: {item.type}</p>
                                </div>
                            </div>
                        ));
                    })()}
                </div>
            </div>
        )}

        {/* --- MODAL INVENTORY (MAKAN) --- */}
        {showInventory && (
             <div className="absolute inset-0 z-40 bg-black/90 backdrop-blur-md flex flex-col animate-in fade-in duration-200">
                <div className="p-4 flex justify-between items-center border-b border-white/20">
                    <h2 className="text-xl font-bold text-blue-400 flex items-center gap-2">
                        <Backpack /> Isi Tas {showInventory === 'player' ? 'Kamu' : stats.name}
                    </h2>
                    <button onClick={() => setShowInventory(null)} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
                    {(() => {
                        const bag = showInventory === 'player' ? (playerBag || []) : (stats.bag || []);
                        const filteredBag = bag.filter(item => !['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(item.type));
                        
                        if (filteredBag.length === 0) {
                            return <div className="text-center text-gray-500 mt-10">Tas Kosong melompong...</div>;
                        }

                        return filteredBag.map((item, idx) => (
                            <div key={`${item.id}-${idx}`} className="bg-white/10 p-3 rounded-xl flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-sm">{item.name} <span className="text-yellow-400 text-xs">x{Number(item.quantity.toFixed(2))} {item.unit || ''}</span></h4>
                                    <p className="text-[10px] text-gray-400 capitalize">Tipe: {item.type}</p>
                                </div>
                                <div className="flex gap-1 flex-wrap justify-end mt-2">
                                    <button onClick={() => {
                                        if (['makanan', 'minuman', 'gorengan', 'cemilan', 'roti', 'dessert', 'kue', 'bahan'].includes(item.type)) {
                                            setConsumeConfig({ fromBag: showInventory as 'player'|'npc', item, method: 'self', qty: 1 });
                                        } else {
                                            consumeItem(showInventory as 'player'|'npc', item.id, 'self');
                                        }
                                    }} className="bg-blue-600 px-2 py-1 rounded text-[10px] capitalize hover:bg-blue-500">
                                        {showInventory === 'player' ? 'Kamu' : 'Dia'} {item.type === 'minuman' ? 'Minum' : (['makanan', 'gorengan', 'cemilan', 'roti', 'dessert', 'kue'].includes(item.type) ? 'Makan' : 'Pakai/Gunakan')}
                                    </button>
                                    {['makanan', 'minuman', 'gorengan', 'cemilan', 'roti', 'dessert', 'kue'].includes(item.type) && (
                                        <button onClick={() => setConsumeConfig({ fromBag: showInventory as 'player'|'npc', item, method: 'together', qty: 1 })} className="bg-purple-600 px-2 py-1 rounded text-[10px] hover:bg-purple-500">Bagi 2</button>
                                    )}
                                    <button onClick={() => setConsumeConfig({ fromBag: showInventory as 'player'|'npc', item, method: 'give', qty: 1 })} className="bg-pink-600 px-2 py-1 rounded text-[10px] hover:bg-pink-500">
                                        {showInventory === 'player' ? `Kasih ${stats.name}` : 'Kasih Pemain'}
                                    </button>
                                    {showInventory === 'player' && (
                                        <button 
                                            onClick={() => {
                                                setSellConfig({ item: item, qty: 1, price: item.price || 0, target: 'system' });
                                                setShowInventory(null);
                                            }}
                                            className="bg-yellow-600 px-2 py-1 rounded text-[10px] hover:bg-yellow-500"
                                        >
                                            Jual
                                        </button>
                                    )}
                                </div>
                            </div>
                        ));
                    })()}
                </div>
             </div>
        )}

        {/* --- MODAL NPC TRACKER --- */}
        {showNpcTracker && (
             <div className="absolute inset-0 z-40 bg-black/90 backdrop-blur-md flex flex-col animate-in fade-in duration-200">
                <div className="p-4 flex justify-between items-center border-b border-white/20">
                    <h2 className="text-xl font-bold text-indigo-400 flex items-center gap-2">
                        <MapPin /> Pelacak NPC
                    </h2>
                    <button onClick={() => setShowNpcTracker(false)} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
                    {npcLocation.toLowerCase() !== playerLocation.toLowerCase() && (
                        <div className="bg-white/10 p-3 rounded-xl flex justify-between items-center border border-pink-500/30">
                            <div>
                                <h4 className="font-bold text-sm text-pink-400">{stats.name} (NPC Utama)</h4>
                                <p className="text-xs text-gray-300 mt-1">Lokasi: {npcLocation}</p>
                                <div className="flex gap-2 mt-1">
                                    <span className="text-[10px] text-yellow-400 font-bold">{formatRupiah(npcBalance)}</span>
                                    <span className="text-[10px] text-blue-300 flex items-center gap-1 cursor-pointer hover:text-blue-200" onClick={(e) => { e.stopPropagation(); setShowInventory('npc'); setShowNpcTracker(false); }}>
                                        <Backpack size={10} /> {(stats.bag || []).filter(i => !['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type)).length}
                                    </span>
                                    <span className="text-[10px] text-teal-300 flex items-center gap-1 cursor-pointer hover:text-teal-200" onClick={(e) => { e.stopPropagation(); setShowAssets('npc'); setShowNpcTracker(false); }}>
                                        <Home size={10} /> {(stats.bag || []).filter(i => ['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type)).length}
                                    </span>
                                </div>
                            </div>
                            <button 
                                disabled
                                className="px-3 py-1 rounded text-xs font-bold bg-gray-800 text-gray-500 cursor-not-allowed"
                                title="NPC tidak berada di lokasi yang sama"
                            >
                                Jauh
                            </button>
                        </div>
                    )}

                    {nearbyNpcs.filter(npc => npc.location?.toLowerCase() !== playerLocation.toLowerCase()).length === 0 && npcLocation.toLowerCase() === playerLocation.toLowerCase() ? (
                        <div className="text-center text-gray-500 mt-10">Tidak ada NPC di luar ruangan/lokasi ini.</div>
                    ) : (
                        <>
                            {nearbyNpcs.filter(npc => npc.location?.toLowerCase() !== playerLocation.toLowerCase()).map((npc) => (
                                <div key={npc.id} className="bg-white/5 p-3 rounded-xl flex justify-between items-center opacity-75">
                                    <div>
                                        <h4 className="font-bold text-sm text-gray-400">{npc.name}</h4>
                                        <p className="text-[10px] text-gray-500">{npc.age} thn | {npc.gender}</p>
                                        <p className="text-xs text-orange-300 mt-1">Lokasi: {npc.location || 'Tidak diketahui'}</p>
                                        <div className="flex gap-2 mt-1">
                                            <span className="text-[10px] text-yellow-600 font-bold">{formatRupiah(npc.balance || 0)}</span>
                                            <span className="text-[10px] text-blue-400 flex items-center gap-1 cursor-pointer hover:text-blue-300" onClick={(e) => { e.stopPropagation(); setShowNpcBag(npc.id); setShowNpcTracker(false); }}>
                                                <Backpack size={10} /> {(npc.bag || []).filter(i => !['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type)).length}
                                            </span>
                                            <span className="text-[10px] text-teal-400 flex items-center gap-1 cursor-pointer hover:text-teal-300" onClick={(e) => { e.stopPropagation(); setShowAssets(npc.id); setShowNpcTracker(false); }}>
                                                <Home size={10} /> {(npc.bag || []).filter(i => ['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type)).length}
                                            </span>
                                        </div>
                                    </div>
                                    <button 
                                        disabled
                                        className="px-3 py-1 rounded text-xs font-bold bg-gray-800 text-gray-500 cursor-not-allowed"
                                        title="NPC tidak berada di lokasi yang sama"
                                    >
                                        Jauh
                                    </button>
                                </div>
                            ))}
                        </>
                    )}
                </div>
             </div>
        )}

        {/* Bottom Section */}
        <div className="shrink-0 z-20 flex flex-col bg-black/80 backdrop-blur-md border-t border-white/20">
            
            {/* Input Bar */}
            <div className="p-2 flex gap-2 border-b border-white/10 items-center">
                <button 
                    onClick={() => setShowShop(true)}
                    className="bg-yellow-600 hover:bg-yellow-500 p-2 rounded-full text-white transition-colors flex-shrink-0 shadow-lg shadow-yellow-500/20"
                    title="Beli Makanan"
                >
                    <ShoppingBag size={18} />
                </button>
                <button 
                    onClick={() => setShowCookModal(true)}
                    disabled={stats.hunger >= 100 || (stats.thirst || 0) >= 100 || (stats.sleepiness || 0) >= 100 || playerHunger >= 100 || playerThirst >= 100 || playerSleepiness >= 100}
                    className="bg-orange-600 hover:bg-orange-500 p-2 rounded-full text-white transition-colors flex-shrink-0 shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Memasak"
                >
                    <Utensils size={18} />
                </button>
                <button 
                    onClick={() => setShowNpcTracker(true)}
                    className="bg-indigo-600 hover:bg-indigo-500 p-2 rounded-full text-white transition-colors flex-shrink-0 shadow-lg shadow-indigo-500/20"
                    title="Lacak NPC"
                >
                    <MapPin size={18} />
                </button>
                <button 
                    onClick={() => setShowAssets('player')}
                    className="bg-teal-600 hover:bg-teal-500 p-2 rounded-full text-white transition-colors flex-shrink-0 shadow-lg shadow-teal-500/20"
                    title="Aset Pemain"
                >
                    <Home size={18} />
                </button>
                
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder={(stats.hunger >= 100 || (stats.thirst || 0) >= 100 || (stats.sleepiness || 0) >= 100 || playerHunger >= 100 || playerThirst >= 100 || playerSleepiness >= 100) ? "Pingsan... penuhi kebutuhan dulu!" : "Tulis pesan..."}
                    className="flex-1 min-w-0 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-500 outline-none"
                    disabled={isLoading || stats.hunger >= 100 || (stats.thirst || 0) >= 100 || (stats.sleepiness || 0) >= 100 || playerHunger >= 100 || playerThirst >= 100 || playerSleepiness >= 100}
                />
                <button 
                    onClick={handleSendMessage}
                    disabled={isLoading || !input.trim() || stats.hunger >= 100 || (stats.thirst || 0) >= 100 || (stats.sleepiness || 0) >= 100 || playerHunger >= 100 || playerThirst >= 100 || playerSleepiness >= 100}
                    className="bg-pink-600 hover:bg-pink-500 text-white p-2 rounded-full transition-all disabled:opacity-50 flex-shrink-0"
                >
                    <Send size={18} />
                </button>
            </div>

            {/* Dashboard Stats */}
            <div className="flex gap-2 p-2 overflow-x-auto scrollbar-hide text-xs h-40 items-center relative">
                
                {/* NPC Stats */}
                {(npcLocation.toLowerCase() === playerLocation.toLowerCase()) && (
                <div 
                    onClick={() => setActiveChatTarget('main')}
                    className={`min-w-[140px] h-full bg-white/5 border rounded-lg p-2 flex flex-col justify-between shrink-0 relative group cursor-pointer transition-colors ${activeChatTarget === 'main' ? 'border-pink-500 bg-pink-500/10' : 'border-white/10 hover:border-pink-500/50'}`}
                >
                    <div>
                        <div 
                            className="font-bold text-pink-400 truncate cursor-pointer hover:underline"
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowNpcDetails(showNpcDetails === 'main' ? null : 'main');
                            }}
                        >
                            {stats.name} {npcSleepUntil && currentTime < npcSleepUntil ? '(Tidur)' : ''}
                        </div>
                        {showNpcDetails === 'main' ? (
                            <div className="text-[9px] text-pink-300 mt-1 bg-black/50 p-1 rounded">
                                Payudara: {stats.breastSize || 80} cm<br/>
                                Hamil: {(stats.pregnancy || 0).toFixed(1)}%
                                {stats.impregnatedBy && <><br/>Dihamili oleh: {stats.impregnatedBy}</>}
                                {stats.intimatePartners && stats.intimatePartners.length > 0 && <><br/>Pasangan intim: {stats.intimatePartners.join(', ')}</>}
                            </div>
                        ) : (
                            <div className="text-[9px] text-gray-400">{stats.age} tahun ⬆️</div>
                        )}
                    </div>
                    
                    <div className="w-full space-y-1">
                        <div>
                            <div className="flex justify-between mb-0.5 text-[9px] text-gray-300">
                                <span>Lapar</span>
                                <span>{Math.floor(stats.hunger)}% ⬆️</span>
                            </div>
                            <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                <div className={`h-full transition-all duration-500 ${stats.hunger > 70 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${Math.min(100, stats.hunger)}%` }} />
                            </div>
                        </div>

                        {/* Indikator Haus */}
                        <div>
                            <div className="flex justify-between mb-0.5 text-[9px] text-blue-300 items-center">
                                <span className="flex items-center gap-0.5"><Droplet size={8}/> Haus</span>
                                <span>{Math.floor(stats.thirst || 0)}% ⬆️</span>
                            </div>
                            <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                <div className={`h-full transition-all duration-500 ${(stats.thirst || 0) > 70 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(100, (stats.thirst || 0))}%` }} />
                            </div>
                        </div>

                        {/* Indikator Ngantuk */}
                        <div>
                            <div className="flex justify-between mb-0.5 text-[9px] text-indigo-300 items-center">
                                <span className="flex items-center gap-0.5"><Moon size={8}/> Ngantuk</span>
                                <span>{Math.floor(stats.sleepiness || 0)}% ⬆️</span>
                            </div>
                            <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                <div className={`h-full transition-all duration-500 ${(stats.sleepiness || 0) > 70 ? 'bg-red-500' : 'bg-indigo-500'}`} style={{ width: `${Math.min(100, (stats.sleepiness || 0))}%` }} />
                            </div>
                        </div>
                    </div>

                    <div className="mt-1 flex justify-between items-end">
                        <div>
                            <span className="text-[9px] text-gray-400">Saldo</span>
                            <div className="text-yellow-400 font-bold text-[10px]">{formatRupiah(npcBalance)}</div>
                        </div>
                        {(stats.children || 0) > 0 && (
                            <div className="text-[9px] bg-purple-500/50 px-1 rounded text-purple-200">
                                👶 {stats.children}
                            </div>
                        )}
                    </div>
                    
                    {/* Tas & Aset NPC Trigger */}
                    <div className="absolute top-1 right-1 flex gap-1">
                        <button onClick={(e) => { e.stopPropagation(); setShowFamilyTree('main'); }} className="bg-white/10 p-1 rounded hover:bg-white/20" title="Silsilah Keluarga">
                            <Users size={14} className="text-purple-300"/>
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); setShowAssets('npc'); }} className="bg-white/10 p-1 rounded hover:bg-white/20" title="Aset">
                            <Home size={14} className="text-teal-300"/>
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); setShowInventory('npc'); }} className="bg-white/10 p-1 rounded hover:bg-white/20" title="Tas">
                            <Backpack size={14} className="text-pink-300"/>
                        </button>
                    </div>
                </div>
                )}

                {/* Nearby NPCs Stats */}
                {nearbyNpcs.filter(npc => npc.location?.toLowerCase() === playerLocation.toLowerCase()).map(npc => (
                    <div 
                        key={npc.id}
                        onClick={() => setActiveChatTarget(npc.id)}
                        className={`min-w-[140px] h-full bg-white/5 border rounded-lg p-2 flex flex-col justify-between shrink-0 relative group cursor-pointer transition-colors ${activeChatTarget === npc.id ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 hover:border-blue-500/50'}`}
                    >
                        <div>
                            <div 
                                className="font-bold text-blue-400 truncate cursor-pointer hover:underline"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowNpcDetails(showNpcDetails === npc.id ? null : npc.id);
                                }}
                            >
                                {npc.name}
                            </div>
                            {showNpcDetails === npc.id ? (
                                <div className="text-[9px] text-pink-300 mt-1 bg-black/50 p-1 rounded">
                                    {npc.gender === 'Wanita' ? <>Payudara: {npc.breastSize || 80} cm<br/></> : <>Penis: {npc.penis || '15cm'}<br/></>}
                                    {npc.gender === 'Wanita' && <>Hamil: {(npc.pregnancy || 0).toFixed(1)}%</>}
                                    {npc.gender === 'Wanita' && npc.impregnatedBy && <><br/>Dihamili oleh: {npc.impregnatedBy}</>}
                                    {npc.intimatePartners && npc.intimatePartners.length > 0 && <><br/>Pasangan intim: {npc.intimatePartners.join(', ')}</>}
                                </div>
                            ) : (
                                <div className="text-[9px] text-gray-400">{npc.age} tahun | {npc.gender}</div>
                            )}
                        </div>
                        
                        <div className="w-full space-y-1">
                            <div>
                                <div className="flex justify-between mb-0.5 text-[9px] text-gray-300">
                                    <span>Lapar</span>
                                    <span>{Math.floor(npc.hunger || 0)}% ⬆️</span>
                                </div>
                                <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                    <div className={`h-full transition-all duration-500 ${(npc.hunger || 0) > 70 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${Math.min(100, (npc.hunger || 0))}%` }} />
                                </div>
                            </div>

                            {/* Indikator Haus */}
                            <div>
                                <div className="flex justify-between mb-0.5 text-[9px] text-blue-300 items-center">
                                    <span className="flex items-center gap-0.5"><Droplet size={8}/> Haus</span>
                                    <span>{Math.floor(npc.thirst || 0)}% ⬆️</span>
                                </div>
                                <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                    <div className={`h-full transition-all duration-500 ${(npc.thirst || 0) > 70 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(100, (npc.thirst || 0))}%` }} />
                                </div>
                            </div>

                            {/* Indikator Ngantuk */}
                            <div>
                                <div className="flex justify-between mb-0.5 text-[9px] text-indigo-300 items-center">
                                    <span className="flex items-center gap-0.5"><Moon size={8}/> Ngantuk</span>
                                    <span>{Math.floor(npc.sleepiness || 0)}% ⬆️</span>
                                </div>
                                <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                    <div className={`h-full transition-all duration-500 ${(npc.sleepiness || 0) > 70 ? 'bg-red-500' : 'bg-indigo-500'}`} style={{ width: `${Math.min(100, (npc.sleepiness || 0))}%` }} />
                                </div>
                            </div>
                        </div>

                        <div className="mt-1 flex justify-between items-end">
                            <div>
                                <span className="text-[9px] text-gray-400">Saldo</span>
                                <div className="text-yellow-400 font-bold text-[10px]">{formatRupiah(npc.balance || 0)}</div>
                            </div>
                            {(npc.children || 0) > 0 && (
                                <div className="text-[9px] bg-purple-500/50 px-1 rounded text-purple-200">
                                    👶 {npc.children}
                                </div>
                            )}
                        </div>
                        
                        <div className="absolute top-1 right-1 flex gap-1">
                            <div 
                                className="bg-white/10 p-1 rounded text-purple-300 hover:bg-white/20 cursor-pointer" 
                                title="Silsilah Keluarga"
                                onClick={(e) => { e.stopPropagation(); setShowFamilyTree(npc.id); }}
                            >
                                <Users size={14} />
                            </div>
                            <div 
                                className="bg-white/10 p-1 rounded text-teal-300 hover:bg-white/20 cursor-pointer" 
                                title="Aset"
                                onClick={(e) => { e.stopPropagation(); setShowAssets(npc.id); }}
                            >
                                <Home size={14} />
                            </div>
                            <div 
                                className="bg-white/10 p-1 rounded text-blue-300 hover:bg-white/20 cursor-pointer" 
                                title={`Tas: ${(npc.bag || []).filter(i => !['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(i.type)).length} item`}
                                onClick={(e) => { e.stopPropagation(); setShowNpcBag(npc.id); }}
                            >
                                <Backpack size={14} />
                            </div>
                        </div>
                    </div>
                ))}

                {/* Player Stats */}
                 <div className="min-w-[140px] h-full bg-white/5 border border-white/10 rounded-lg p-2 flex flex-col justify-between shrink-0 relative">
                    <div className="font-bold text-blue-400 truncate">Kamu (Pemain)</div>
                    
                    <div className="w-full space-y-1">
                        <div>
                            <div className="flex justify-between mb-0.5 text-[9px] text-gray-300">
                                <span>Lapar</span>
                                <span>{Math.floor(playerHunger)}%</span>
                            </div>
                            <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                <div className={`h-full transition-all duration-500 ${playerHunger > 70 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${Math.min(100, playerHunger)}%` }} />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-0.5 text-[9px] text-blue-300">
                                <span className="flex items-center gap-0.5"><Droplet size={8}/> Haus</span>
                                <span>{Math.floor(playerThirst)}%</span>
                            </div>
                            <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                <div className={`h-full transition-all duration-500 ${playerThirst > 70 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(100, playerThirst)}%` }} />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-0.5 text-[9px] text-indigo-300">
                                <span className="flex items-center gap-0.5"><Moon size={8}/> Ngantuk</span>
                                <span>{Math.floor(playerSleepiness)}%</span>
                            </div>
                            <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                <div className={`h-full transition-all duration-500 ${playerSleepiness > 70 ? 'bg-red-500' : 'bg-indigo-500'}`} style={{ width: `${Math.min(100, playerSleepiness)}%` }} />
                            </div>
                        </div>
                    </div>

                    <div className="mt-1">
                        <span className="text-[10px] text-gray-400">Saldo Kamu</span>
                        <div className="text-green-400 font-bold text-xs">{formatRupiah(playerBalance)}</div>
                    </div>

                    {/* Tas & Aset Player Trigger */}
                    <div className="absolute top-1 right-1 flex gap-1">
                        <button onClick={() => setShowAssets('player')} className="bg-white/10 p-1 rounded hover:bg-white/20" title="Aset">
                            <Home size={14} className="text-teal-300"/>
                        </button>
                        <button onClick={() => setShowInventory('player')} className="bg-white/10 p-1 rounded hover:bg-white/20" title="Tas">
                            <Backpack size={14} className="text-blue-300"/>
                        </button>
                    </div>
                </div>

                {/* Nearby NPCs (Dynamic) */}
                {/* NPC display removed as requested */}
            </div>

        </div>

        {/* --- MODAL SILSILAH KELUARGA --- */}
        {showFamilyTree && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-gray-800 border border-purple-500/50 rounded-2xl p-6 w-full max-w-md flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-purple-400 flex items-center gap-2"><Users className="w-5 h-5" /> Silsilah Keluarga</h3>
                <button onClick={() => setShowFamilyTree(null)} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
              </div>
              
              <div className="flex-1 overflow-y-auto max-h-[60vh] space-y-3">
                <div className="text-center mb-4">
                    <h4 className="text-lg font-bold text-white">{showFamilyTree === 'main' ? stats.name : nearbyNpcs.find(n => n.id === showFamilyTree)?.name}</h4>
                    <p className="text-xs text-gray-400">Karakter Utama</p>
                </div>

                <div className="space-y-2">
                    <h5 className="text-sm font-semibold text-purple-300 border-b border-purple-500/30 pb-1">Anggota Keluarga</h5>
                    {(() => {
                        const targetNpc = showFamilyTree === 'main' ? stats : nearbyNpcs.find(n => n.id === showFamilyTree);
                        const familyTree = targetNpc?.familyTree || [];
                        
                        if (familyTree.length === 0) {
                            return <p className="text-sm text-gray-500 italic text-center py-4">Belum ada catatan silsilah keluarga.</p>;
                        }

                        return (
                            <>
                                {familyTree.map((member, idx) => (
                                    <div key={idx} className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/5">
                                        <span className="text-sm text-white">{member.name}</span>
                                        <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full">{member.relation}</span>
                                    </div>
                                ))}
                            </>
                        );
                    })()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- MODAL MELAHIRKAN --- */}
        {showBirthModal && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-gray-800 border border-pink-500/50 rounded-2xl p-6 w-full max-w-md flex flex-col items-center text-center relative">
              <button onClick={() => setShowBirthModal(null)} className="absolute top-4 right-4 bg-red-500 p-1 rounded-full"><X size={20}/></button>
              <h3 className="text-2xl font-bold text-pink-400 mb-4 mt-2">Waktunya Melahirkan!</h3>
              <p className="text-gray-300 mb-6">
                {showBirthModal === 'main' ? stats.name : nearbyNpcs.find(n => n.id === showBirthModal)?.name} sudah mencapai kehamilan 100%. Silakan pilih paket persalinan:
              </p>
              
              <div className="w-full space-y-3 mb-6">
                {[
                  { name: 'Bidan Kampung', price: 500000, desc: 'Persalinan sederhana' },
                  { name: 'Puskesmas', price: 1500000, desc: 'Fasilitas standar' },
                  { name: 'Klinik Bersalin', price: 5000000, desc: 'Kamar nyaman, dokter spesialis' },
                  { name: 'Rumah Sakit VIP', price: 25000000, desc: 'Fasilitas mewah, pelayanan terbaik' },
                ].map((pkg, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (playerBalance >= pkg.price) {
                        const newBalance = playerBalance - pkg.price;
                        setPlayerBalance(newBalance);
                        
                        // Generate child
                        const isMale = Math.random() > 0.5;
                        const childGender = isMale ? 'Pria' : 'Wanita';
                        const motherName = showBirthModal === 'main' ? stats.name : nearbyNpcs.find(n => n.id === showBirthModal)?.name;
                        const childName = `Anak ${motherName}`;
                        
                        const motherStats = showBirthModal === 'main' ? stats : nearbyNpcs.find(n => n.id === showBirthModal);
                        
                        const newChild: NearbyNpc = {
                          id: 'child_' + Date.now(),
                          name: childName,
                          gender: childGender,
                          age: 0,
                          desc: `Anak dari ${motherName}`,
                          balance: 0,
                          bag: [],
                          location: playerLocation,
                          breastSize: childGender === 'Wanita' ? (motherStats?.breastSize || 80) : undefined,
                          cup: childGender === 'Wanita' ? (motherStats?.cup || 'A') : undefined,
                          penis: childGender === 'Pria' ? '15cm' : undefined, // Assuming player is father for now
                          pregnancy: 0,
                          familyTree: [
                            {
                              id: showBirthModal === 'main' ? 'main' : showBirthModal,
                              name: motherName || 'Ibu',
                              relation: 'Ibu Kandung'
                            },
                            {
                              id: motherStats?.impregnatedBy === 'Pemain' ? 'player' : `ayah_${Date.now()}`,
                              name: motherStats?.impregnatedBy || 'Pemain',
                              relation: 'Ayah Kandung'
                            }
                          ]
                        };

                        // Reset pregnancy and update family tree
                        if (showBirthModal === 'main') {
                          setStats(prev => ({ 
                              ...prev, 
                              pregnancy: 0, 
                              impregnatedBy: null,
                              children: prev.children + 1,
                              familyTree: [...(prev.familyTree || []), { id: newChild.id, name: newChild.name, relation: 'Anak Kandung' }]
                          }));
                        } else {
                          setNearbyNpcs(prev => prev.map(n => n.id === showBirthModal ? { 
                              ...n, 
                              pregnancy: 0,
                              impregnatedBy: null,
                              familyTree: [...(n.familyTree || []), { id: newChild.id, name: newChild.name, relation: 'Anak Kandung' }]
                          } : n));
                        }

                        setNearbyNpcs(prev => [...prev, newChild]);
                        
                        handleGameEvent(`(Sistem: Persalinan berhasil di ${pkg.name}. Bayi ${childGender} telah lahir dengan selamat!)`, { overridePlayerBalance: newBalance }, true);
                        setShowBirthModal(null);
                      } else {
                        alert('Uang tidak cukup untuk paket ini!');
                      }
                    }}
                    className="w-full flex justify-between items-center bg-white/5 hover:bg-pink-500/20 p-3 rounded-xl border border-white/10 transition-colors"
                  >
                    <div className="text-left">
                      <div className="font-bold text-white">{pkg.name}</div>
                      <div className="text-xs text-gray-400">{pkg.desc}</div>
                    </div>
                    <div className="font-mono text-pink-400">{formatRupiah(pkg.price)}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- MODAL MEMASAK --- */}
        {showCookModal && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-gray-800 border border-white/10 rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2"><Utensils className="w-5 h-5 text-orange-400" /> Memasak</h3>
                <button onClick={() => {setShowCookModal(false); setCookIngredients([]);}} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
              </div>
              
              <div className="flex-1 overflow-y-auto mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Kolom 1: Resep yang Dimiliki */}
                <div className="md:col-span-1 bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col">
                  <h4 className="text-sm font-bold text-orange-400 mb-3 border-b border-orange-500/30 pb-2 flex items-center gap-2">
                    <BookOpen size={16} /> Resep Saya
                  </h4>
                  <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-gray-600">
                    {(() => {
                      const ownedRecipes = playerBag.filter(item => item.type === 'resep');
                      if (ownedRecipes.length === 0) {
                        return <p className="text-xs text-gray-500 italic text-center mt-10">Belum ada resep yang dibeli. Beli di toko!</p>;
                      }
                      return ownedRecipes.map(recipe => {
                        // Check if can cook
                        let canCook = true;
                        let maxPortions = Infinity;
                        
                        if (recipe.recipe) {
                          for (const req of recipe.recipe) {
                            const hasItem = playerBag.find(i => i.name.toLowerCase() === req.name.toLowerCase());
                            if (!hasItem || hasItem.quantity < req.amount) {
                              canCook = false;
                              maxPortions = 0;
                              break;
                            } else {
                                maxPortions = Math.min(maxPortions, Math.floor(hasItem.quantity / req.amount));
                            }
                          }
                        } else {
                            canCook = false; // Cannot cook secret recipes without explicit ingredients yet
                            maxPortions = 0;
                        }

                        // Check for required tools (simplified for now, assuming player has basic tools if they have the recipe, or we can add tool checks later)
                        // For a more complex system, we'd check playerBag for specific tools (wajan, panci, etc.) based on recipe requirements.
                        const hasTools = true; // Placeholder

                        return (
                          <div key={recipe.id} className="bg-black/40 p-3 rounded-lg border border-white/5 hover:border-orange-500/50 transition-colors">
                            <div className="flex justify-between items-start mb-1">
                                <h5 className="font-bold text-sm text-white">{recipe.name.replace('Resep ', '')}</h5>
                                {canCook && hasTools ? (
                                    <span className="bg-green-600 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">Bisa Dimasak (x{maxPortions})</span>
                                ) : (
                                    <span className="bg-red-900/80 text-red-300 text-[9px] px-1.5 py-0.5 rounded font-bold">Bahan Kurang</span>
                                )}
                            </div>
                            <div className="text-[10px] text-gray-400 mb-2">
                              Bahan: {recipe.recipe ? recipe.recipe.map(r => `${r.amount}${r.unit} ${r.name}`).join(', ') : '?'}
                            </div>
                            <button 
                              disabled={!canCook || !hasTools}
                              onClick={() => {
                                // Auto-fill ingredients based on recipe
                                if (recipe.recipe) {
                                    const newCookIngredients: {item: InventoryItem, qty: number}[] = [];
                                    recipe.recipe.forEach(req => {
                                        const bagItem = playerBag.find(i => i.name.toLowerCase() === req.name.toLowerCase());
                                        if (bagItem) {
                                            newCookIngredients.push({ item: bagItem, qty: req.amount });
                                        }
                                    });
                                    setCookIngredients(newCookIngredients);
                                }
                              }}
                              className="w-full py-1.5 bg-orange-600/80 hover:bg-orange-500 text-white text-xs font-bold rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                              Pilih Resep
                            </button>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>

                {/* Kolom 2 & 3: Bahan & Persiapan */}
                <div className="md:col-span-2 flex flex-col gap-4">
                    {/* Bahan di Tas */}
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex-1 flex flex-col">
                      <h4 className="text-sm font-bold text-gray-300 mb-3 border-b border-white/10 pb-2 flex items-center gap-2">
                        <Package size={16} /> Bahan di Tas
                      </h4>
                      <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-gray-600 max-h-[200px]">
                        {(playerBag || []).filter(i => i.type === 'bahan' || i.type === 'makanan' || i.type === 'minuman').map(item => (
                          <div key={item.id} className="flex justify-between items-center bg-black/40 p-2 rounded-lg border border-white/5">
                            <div>
                              <p className="text-sm text-white font-medium">{item.name}</p>
                              <p className="text-[10px] text-gray-500">Tersedia: {Number(item.quantity.toFixed(2))} {item.unit || 'pcs'}</p>
                            </div>
                            <div className="flex gap-1">
                              <button 
                                onClick={() => {
                                  setCookIngredients(prev => {
                                    const existing = prev.find(p => p.item.id === item.id);
                                    if (existing && existing.qty < item.quantity) {
                                      return prev.map(p => p.item.id === item.id ? {...p, qty: p.qty + 1} : p);
                                    } else if (!existing) {
                                      return [...prev, {item, qty: 1}];
                                    }
                                    return prev;
                                  });
                                }}
                                className="px-2 py-1 bg-blue-600/30 text-blue-300 hover:text-white rounded text-[10px] hover:bg-blue-600 transition-colors"
                              >
                                +1
                              </button>
                              <button 
                                onClick={() => {
                                  setCookIngredients(prev => {
                                    const existing = prev.find(p => p.item.id === item.id);
                                    if (existing) {
                                      return prev.map(p => p.item.id === item.id ? {...p, qty: Math.min(p.qty + 5, item.quantity)} : p);
                                    } else {
                                      return [...prev, {item, qty: Math.min(5, item.quantity)}];
                                    }
                                  });
                                }}
                                className="px-2 py-1 bg-blue-600/30 text-blue-300 hover:text-white rounded text-[10px] hover:bg-blue-600 transition-colors"
                              >
                                +5
                              </button>
                              <button 
                                onClick={() => {
                                  setCookIngredients(prev => {
                                    const existing = prev.find(p => p.item.id === item.id);
                                    if (existing) {
                                      return prev.map(p => p.item.id === item.id ? {...p, qty: item.quantity} : p);
                                    } else {
                                      return [...prev, {item, qty: item.quantity}];
                                    }
                                  });
                                }}
                                className="px-2 py-1 bg-blue-600/30 text-blue-300 hover:text-white rounded text-[10px] hover:bg-blue-600 transition-colors"
                              >
                                Semua
                              </button>
                            </div>
                          </div>
                        ))}
                        {playerBag.filter(i => i.type === 'bahan' || i.type === 'makanan' || i.type === 'minuman').length === 0 && (
                          <p className="text-xs text-gray-500 italic text-center mt-4">Tidak ada bahan makanan di tas.</p>
                        )}
                      </div>
                    </div>
                    
                    {/* Bahan yang Disiapkan */}
                    <div className="bg-orange-900/20 p-4 rounded-xl border border-orange-500/30 flex-1 flex flex-col">
                      <h4 className="text-sm font-bold text-orange-300 mb-3 border-b border-orange-500/30 pb-2 flex justify-between items-center">
                        <span className="flex items-center gap-2"><Utensils size={16} /> Siap Dimasak</span>
                        {cookIngredients.length > 0 && (
                            <button onClick={() => setCookIngredients([])} className="text-[10px] text-red-400 hover:text-red-300">Kosongkan</button>
                        )}
                      </h4>
                      <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-orange-900 max-h-[200px]">
                        {cookIngredients.map(ing => (
                          <div key={ing.item.id} className="flex justify-between items-center bg-black/40 p-2 rounded-lg border border-orange-500/20">
                            <div>
                              <p className="text-sm text-white font-medium">{ing.item.name}</p>
                              <p className="text-[10px] text-orange-400">{ing.qty} {ing.item.unit || 'pcs'}</p>
                            </div>
                            <div className="flex items-center gap-2 bg-black/50 rounded-lg p-1">
                              <button onClick={() => {
                                setCookIngredients(prev => {
                                  const existing = prev.find(p => p.item.id === ing.item.id);
                                  if (existing && existing.qty > 1) {
                                    return prev.map(p => p.item.id === ing.item.id ? {...p, qty: p.qty - 1} : p);
                                  } else {
                                    return prev.filter(p => p.item.id !== ing.item.id);
                                  }
                                });
                              }} className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 rounded">-</button>
                              <span className="text-xs font-mono w-4 text-center">{ing.qty}</span>
                              <button onClick={() => {
                                setCookIngredients(prev => {
                                  const existing = prev.find(p => p.item.id === ing.item.id);
                                  if (existing && existing.qty < ing.item.quantity) {
                                    return prev.map(p => p.item.id === ing.item.id ? {...p, qty: p.qty + 1} : p);
                                  }
                                  return prev;
                                });
                              }} className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 rounded">+</button>
                            </div>
                          </div>
                        ))}
                        {cookIngredients.length === 0 && (
                          <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-50">
                              <Utensils size={32} className="mb-2" />
                              <p className="text-xs italic">Pilih resep atau tambahkan bahan manual</p>
                          </div>
                        )}
                      </div>
                      
                      <button 
                        onClick={handleCook}
                        disabled={cookIngredients.length === 0}
                        className="w-full mt-4 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold rounded-xl hover:from-orange-500 hover:to-red-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-orange-900/50 transition-all active:scale-[0.98]"
                      >
                        MASAK SEKARANG
                      </button>
                      <button 
                        onClick={() => {setShowCookModal(false); setCookIngredients([]);}}
                        className="w-full mt-2 bg-gray-700 hover:bg-gray-600 py-2 rounded-xl font-bold text-sm transition-all text-white"
                      >
                        Kembali
                      </button>
                    </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- MODAL JUAL BARANG --- */}
        {sellConfig && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-gray-800 border border-white/10 rounded-2xl p-6 w-full max-w-md flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2"><Coins className="w-5 h-5 text-yellow-400" /> Jual Barang</h3>
                <button onClick={() => setSellConfig(null)} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
              </div>
              
              <div className="mb-4 bg-white/5 p-3 rounded-lg">
                <p className="text-white font-medium">{sellConfig.item.name}</p>
                <p className="text-sm text-gray-400">Tersedia: {Number(sellConfig.item.quantity.toFixed(2))} {sellConfig.item.unit || 'pcs'}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Jumlah Dijual</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setSellConfig(prev => prev ? {...prev, qty: Math.max(1, prev.qty - 1)} : null)} className="w-10 h-10 bg-white/10 rounded-lg text-white hover:bg-white/20">-</button>
                    <span className="text-xl text-white font-mono w-12 text-center">{sellConfig.qty}</span>
                    <button onClick={() => setSellConfig(prev => prev ? {...prev, qty: Math.min(prev.item.quantity, prev.qty + 1)} : null)} className="w-10 h-10 bg-white/10 rounded-lg text-white hover:bg-white/20">+</button>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-400 block mb-1">Target Pembeli</label>
                  <select 
                    value={sellConfig.target}
                    onChange={(e) => setSellConfig(prev => prev ? {...prev, target: e.target.value} : null)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-yellow-500"
                  >
                    <option value="system">Toko Loak (Jual Cepat - Harga Murah)</option>
                    {sellConfig.item.isCrafted && (
                      <>
                        {npcLocation.toLowerCase() === playerLocation.toLowerCase() && <option value={stats.name}>{stats.name}</option>}
                        {nearbyNpcs.filter(npc => npc.location?.toLowerCase() === playerLocation.toLowerCase()).map(npc => (
                          <option key={npc.id} value={npc.name}>{npc.name}</option>
                        ))}
                      </>
                    )}
                  </select>
                  {!sellConfig.item.isCrafted && (
                    <p className="text-[10px] text-red-400 mt-1">*Hanya barang buatan sendiri (masakan) yang bisa ditawarkan ke NPC.</p>
                  )}
                </div>

                {sellConfig.target !== 'system' && (
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Total Harga Penawaran (Rp)</label>
                    <input 
                      type="number" 
                      value={sellConfig.price}
                      onChange={(e) => setSellConfig(prev => prev ? {...prev, price: parseInt(e.target.value) || 0} : null)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-yellow-500 font-mono"
                    />
                  </div>
                )}

                {sellConfig.target === 'system' && (
                  <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <p className="text-sm text-yellow-400">Harga Jual Cepat: {formatRupiah(Math.floor((sellConfig.item.price || 0) * 0.5) * sellConfig.qty)}</p>
                  </div>
                )}
              </div>
              
              <button 
                onClick={() => {
                  if (sellConfig.target === 'system') {
                    const sellPrice = Math.floor((sellConfig.item.price || 0) * 0.5) * sellConfig.qty;
                    const newBalance = playerBalance + sellPrice;
                    const newBag = reduceItemQuantity(playerBag || [], sellConfig.item.id, sellConfig.qty);
                    setPlayerBalance(newBalance);
                    setPlayerBag(newBag);
                    handleGameEvent(`(Sistem: Pemain menjual cepat ${sellConfig.qty}x ${sellConfig.item.name} ke toko loak seharga ${formatRupiah(sellPrice)}.)`, { overridePlayerBalance: newBalance, overridePlayerBag: newBag }, true);
                    setSellConfig(null);
                  } else {
                    handleGameEvent(`(Sistem: Pemain menawarkan ${sellConfig.qty}x ${sellConfig.item.name} seharga total ${formatRupiah(sellConfig.price)} kepada ${sellConfig.target}. Menunggu respon...)`);
                    setSellConfig(null);
                  }
                }}
                className="w-full mt-6 py-3 bg-yellow-600 text-white font-bold rounded-xl hover:bg-yellow-500"
              >
                Jual Sekarang
              </button>
            </div>
          </div>
        )}

        {/* --- MODAL KONSUMSI BARANG --- */}
        {consumeConfig && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-gray-800 border border-white/10 rounded-2xl p-6 w-full max-w-sm flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  {consumeConfig.method === 'give' ? 'Berikan Item' : 'Konsumsi Item'}
                </h3>
                <button onClick={() => setConsumeConfig(null)} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
              </div>
              
              <div className="mb-4 bg-white/5 p-3 rounded-lg text-center">
                <p className="text-white font-medium">{consumeConfig.item.name}</p>
                <p className="text-sm text-gray-400">Tersedia: {Number(consumeConfig.item.quantity.toFixed(2))} {consumeConfig.item.unit || 'pcs'}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 block mb-1 text-center">Jumlah</label>
                  <div className="flex items-center justify-center gap-3">
                    <button onClick={() => setConsumeConfig(prev => prev ? {...prev, qty: Math.max(1, prev.qty - 1)} : null)} className="w-10 h-10 bg-white/10 rounded-lg text-white hover:bg-white/20">-</button>
                    <span className="text-xl text-white font-mono w-12 text-center">{consumeConfig.qty}</span>
                    <button onClick={() => setConsumeConfig(prev => prev ? {...prev, qty: Math.min(Math.floor(prev.item.quantity), prev.qty + 1)} : null)} className="w-10 h-10 bg-white/10 rounded-lg text-white hover:bg-white/20">+</button>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => consumeItem(consumeConfig.fromBag, consumeConfig.item.id, consumeConfig.method, consumeConfig.qty, consumeConfig.target)}
                className="w-full mt-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500"
              >
                Konfirmasi
              </button>
            </div>
          </div>
        )}

        {/* --- MODAL ASET --- */}
        {showAssets && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-gray-800 border border-white/10 rounded-2xl p-6 w-full max-w-4xl max-h-[80vh] flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Home className="w-5 h-5 text-teal-400" /> 
                  Aset {showAssets === 'player' ? 'Kamu' : (nearbyNpcs.find(n => n.id === showAssets)?.name || stats.name)}
                </h3>
                <button onClick={() => setShowAssets(null)} className="bg-red-500 p-1 rounded-full"><X size={20}/></button>
              </div>
              
              <div className="flex-1 overflow-y-auto pr-2 space-y-3 scrollbar-hide">
                {(() => {
                  const targetBag = showAssets === 'player' ? playerBag : (showAssets === 'npc' ? stats.bag : (nearbyNpcs.find(n => n.id === showAssets)?.bag || []));
                  const assets = targetBag.filter(item => ['mobil', 'rumah', 'perabotan', 'bangunan', 'properti', 'elektronik', 'aset'].includes(item.type));
                  
                  if (!assets || assets.length === 0) {
                    return <div className="text-center text-gray-500 py-10">Tidak ada aset.</div>;
                  }

                  return assets.map((item, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <h4 className="font-bold text-teal-300">{item.name}</h4>
                        <p className="text-xs text-gray-400 capitalize">{item.type}</p>
                        <div className="mt-2 flex flex-wrap gap-2 text-[10px]">
                          {item.capacity !== undefined && <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded">Kapasitas: {item.currentCapacity || 0}/{item.capacity} {item.capacityUnit || ''}</span>}
                          {item.passengerCapacity && <span className="bg-green-500/20 text-green-300 px-2 py-1 rounded">Penumpang: {item.passengerCapacity}</span>}
                          {item.rooms && <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded">Ruangan: {item.rooms}</span>}
                          {item.fuel !== undefined && <span className="bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">Bensin: {item.fuel}%</span>}
                          {item.battery !== undefined && <span className="bg-green-500/20 text-green-300 px-2 py-1 rounded">Baterai: {item.battery}%</span>}
                          {item.dataQuota !== undefined && <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded">Kuota: {item.dataQuota} MB</span>}
                          {item.usedCapacity !== undefined && <span className="bg-red-500/20 text-red-300 px-2 py-1 rounded">Terpakai: {item.usedCapacity}</span>}
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2 w-full md:w-auto">
                        <div className="text-right">
                          <div className="text-sm font-bold text-yellow-400">{formatRupiah(item.price)}</div>
                          <div className="text-xs text-gray-400">Jumlah: {item.quantity} {item.unit || 'Unit'}</div>
                        </div>
                        <div className="flex gap-2 w-full md:w-auto">
                          {showAssets === 'player' && (
                            <button 
                              onClick={() => {
                                if (item.type === 'elektronik' && (item.name.toLowerCase().includes('hp') || item.name.toLowerCase().includes('smartphone') || item.name.toLowerCase().includes('handphone'))) {
                                    setShowPhoneModal(true);
                                    setShowAssets(null);
                                    return;
                                }
                                if (item.refillAmount !== undefined) {
                                    handleGameEvent(`(Sistem: Item ini adalah item isi ulang. Ketik pesan untuk mengisi ulang aset yang kamu inginkan, contoh: "Saya mengisi ulang galon dengan air mineral".)`, undefined, true);
                                    setShowAssets(null);
                                    return;
                                }
                                if (item.capacity !== undefined && (item.currentCapacity || 0) <= 0) {
                                    handleGameEvent(`(Sistem: Gagal menggunakan ${item.name}. Kapasitas kosong! Ketik pesan untuk mengisi ulang aset ini terlebih dahulu.)`, undefined, true);
                                    setShowAssets(null);
                                    return;
                                }
                                let newPlayerBag = playerBag || [];
                                if (item.capacity !== undefined) {
                                    newPlayerBag = playerBag.map(i => i.id === item.id ? { ...i, currentCapacity: Math.max(0, (i.currentCapacity || 0) - 1) } : i);
                                    setPlayerBag(newPlayerBag);
                                }
                                handleGameEvent(`(Sistem: Pemain menggunakan aset ${item.name}. Kapasitas berkurang 1.)`, { overridePlayerBag: newPlayerBag }, true);
                                setShowAssets(null);
                              }}
                              className="flex-1 md:flex-none px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white rounded text-xs font-bold transition-colors"
                            >
                              Gunakan
                            </button>
                          )}
                          {(showAssets === 'player' || showAssets === 'npc') && (
                            <button 
                              onClick={() => {
                                setConsumeConfig({ fromBag: showAssets as 'player' | 'npc', item, method: 'give', qty: 1 });
                                setShowAssets(null);
                              }}
                              className="flex-1 md:flex-none px-3 py-1.5 bg-pink-600 hover:bg-pink-500 text-white rounded text-xs font-bold transition-colors"
                            >
                              {showAssets === 'player' ? 'Beri' : 'Kasih Pemain'}
                            </button>
                          )}
                          {showAssets === 'player' && (
                            <button 
                              onClick={() => {
                                setSellConfig({item, qty: 1, price: item.price, target: 'system'});
                                setShowAssets(null);
                              }}
                              className="flex-1 md:flex-none px-3 py-1.5 bg-yellow-600 hover:bg-yellow-500 text-white rounded text-xs font-bold transition-colors"
                            >
                              Jual
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ));
                })()}
              </div>
            </div>
          </div>
        )}

        {/* --- MODAL HP --- */}
        {showPhoneModal && (
            <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-10 animate-in fade-in duration-200">
                <div className="bg-gray-900 w-full max-w-sm h-full max-h-[850px] sm:rounded-[3rem] sm:border-[8px] border-gray-800 relative overflow-hidden flex flex-col shadow-2xl">
                    {/* Status Bar */}
                    <div className="bg-black text-white px-6 py-2 flex justify-between items-center text-[10px] font-bold z-10">
                        <span>{currentTime.toLocaleTimeString('id-ID', {hour: '2-digit', minute: '2-digit'})}</span>
                        <div className="flex items-center gap-2">
                            <span>Rp {playerBag.find(i => i.type === 'elektronik' && (i.name.toLowerCase().includes('hp') || i.name.toLowerCase().includes('smartphone') || i.name.toLowerCase().includes('handphone')))?.pulsa || 0}</span>
                            <Wifi size={12} />
                            <span>{playerBag.find(i => i.type === 'elektronik' && (i.name.toLowerCase().includes('hp') || i.name.toLowerCase().includes('smartphone') || i.name.toLowerCase().includes('handphone')))?.dataQuota || 0} MB</span>
                            <Battery size={12} />
                        </div>
                    </div>

                    {/* App Content */}
                    <div className="flex-1 overflow-y-auto bg-gray-900 relative">
                        {phoneApp === 'home' && (
                            <div className="p-6 grid grid-cols-4 gap-6 content-start">
                                <button onClick={() => setPhoneApp('browser')} className="flex flex-col items-center gap-2">
                                    <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center shadow-lg"><Globe size={28} className="text-white"/></div>
                                    <span className="text-xs text-white">Google</span>
                                </button>
                                <button onClick={() => setPhoneApp('playstore')} className="flex flex-col items-center gap-2">
                                    <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg"><ShoppingBag size={28} className="text-white"/></div>
                                    <span className="text-xs text-white">Playstore</span>
                                </button>
                                <button onClick={() => setPhoneApp('games')} className="flex flex-col items-center gap-2">
                                    <div className="w-14 h-14 bg-purple-500 rounded-2xl flex items-center justify-center shadow-lg"><Gamepad2 size={28} className="text-white"/></div>
                                    <span className="text-xs text-white">Games</span>
                                </button>
                                <button onClick={() => setPhoneApp('video')} className="flex flex-col items-center gap-2">
                                    <div className="w-14 h-14 bg-red-500 rounded-2xl flex items-center justify-center shadow-lg"><Youtube size={28} className="text-white"/></div>
                                    <span className="text-xs text-white">Video</span>
                                </button>
                                <button onClick={() => setPhoneApp('bank')} className="flex flex-col items-center gap-2">
                                    <div className="w-14 h-14 bg-yellow-500 rounded-2xl flex items-center justify-center shadow-lg"><Briefcase size={28} className="text-white"/></div>
                                    <span className="text-xs text-white">Bank</span>
                                </button>
                                <button onClick={() => setPhoneApp('kuota')} className="flex flex-col items-center gap-2">
                                    <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center shadow-lg"><Wifi size={28} className="text-white"/></div>
                                    <span className="text-xs text-white">Beli Kuota</span>
                                </button>
                                <button onClick={() => setPhoneApp('smarthome')} className="flex flex-col items-center gap-2">
                                    <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg"><Home size={28} className="text-white"/></div>
                                    <span className="text-xs text-white">Smart Home</span>
                                </button>
                                <button onClick={() => setPhoneApp('assets')} className="flex flex-col items-center gap-2">
                                    <div className="w-14 h-14 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-lg"><Building size={28} className="text-white"/></div>
                                    <span className="text-xs text-white">Aset</span>
                                </button>
                            </div>
                        )}

                        {phoneApp === 'browser' && (
                            <div className="p-4 flex flex-col h-full bg-white text-black">
                                <div className="flex items-center gap-2 mb-4">
                                    <button onClick={() => setPhoneApp('home')}><ArrowLeft size={20}/></button>
                                    <h2 className="text-xl font-bold">Google</h2>
                                </div>
                                <div className="flex gap-2 mb-4">
                                    <input 
                                        type="text" 
                                        value={phoneData.browserQuery}
                                        onChange={e => setPhoneData(prev => ({...prev, browserQuery: e.target.value}))}
                                        className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm outline-none"
                                        placeholder="Cari apa saja..."
                                    />
                                    <button onClick={handleGoogleSearch} disabled={phoneData.isSearching} className="bg-blue-600 text-white p-2 rounded-full">
                                        {phoneData.isSearching ? <Loader2 size={20} className="animate-spin"/> : <Search size={20}/>}
                                    </button>
                                </div>
                                <div className="flex-1 overflow-y-auto p-2 border-t border-gray-100">
                                    {phoneData.browserResult && (
                                        <div className="text-sm whitespace-pre-wrap">{phoneData.browserResult}</div>
                                    )}
                                </div>
                            </div>
                        )}

                        {phoneApp === 'playstore' && (
                            <div className="p-4 flex flex-col h-full bg-gray-100 text-black">
                                <div className="flex items-center gap-2 mb-4 bg-white p-3 rounded-xl shadow-sm">
                                    <button onClick={() => setPhoneApp('home')}><ArrowLeft size={20}/></button>
                                    <h2 className="text-xl font-bold">Playstore</h2>
                                </div>
                                <div className="flex-1 overflow-y-auto space-y-3">
                                    {PLAYSTORE_GAMES.map(game => (
                                        <div key={game.id} className="bg-white p-3 rounded-xl shadow-sm flex justify-between items-center">
                                            <div>
                                                <h4 className="font-bold text-sm">{game.name}</h4>
                                                <p className="text-xs text-gray-500">{game.genre} • {game.size} MB</p>
                                            </div>
                                            <button 
                                                onClick={() => handleDownloadGame(game)}
                                                disabled={phoneData.downloadedGames.includes(game.id)}
                                                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white px-4 py-1.5 rounded-full text-xs font-bold"
                                            >
                                                {phoneData.downloadedGames.includes(game.id) ? 'Terinstal' : 'Download'}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {phoneApp === 'games' && (
                            <div className="p-4 flex flex-col h-full bg-gray-900 text-white">
                                <div className="flex items-center gap-2 mb-4">
                                    <button onClick={() => {
                                        if (phoneData.activeGame) setPhoneData(prev => ({...prev, activeGame: null}));
                                        else if (phoneData.isPlayingGame) setPhoneData(prev => ({...prev, isPlayingGame: false}));
                                        else setPhoneApp('home');
                                    }}><ArrowLeft size={20}/></button>
                                    <h2 className="text-xl font-bold">{phoneData.activeGame ? phoneData.activeGame.name : phoneData.isPlayingGame ? 'Web Game' : 'My Games'}</h2>
                                </div>
                                
                                {phoneData.activeGame ? (
                                    <div className="flex-1 flex flex-col items-center justify-center">
                                        <Gamepad2 size={64} className="text-purple-500 mb-4 animate-bounce" />
                                        <h3 className="text-2xl font-bold mb-2">Playing {phoneData.activeGame.name}</h3>
                                        <p className="text-gray-400 text-sm mb-8">Score: {Math.floor(Math.random() * 10000)}</p>
                                        <button onClick={() => setPhoneData(prev => ({...prev, activeGame: null}))} className="bg-red-600 px-6 py-2 rounded-full font-bold">Keluar Game</button>
                                    </div>
                                ) : phoneData.isPlayingGame ? (
                                    <div className="flex-1 flex flex-col">
                                        <div className="w-full flex-1 bg-gray-800 flex items-center justify-center relative overflow-hidden rounded-lg">
                                            <MemoizedIframe 
                                                src={phoneData.gameSource || ''} 
                                                className="w-full h-full border-0" 
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                                allowFullScreen
                                            />
                                        </div>
                                        <h3 className="font-bold mt-4 text-lg line-clamp-2">{phoneData.gameQuery || 'Web Game'}</h3>
                                        <p className="text-gray-400 text-sm mb-4">Sedang bermain game...</p>
                                        
                                        {!phoneData.savedGames.some(g => g.source === phoneData.gameSource) && (
                                            <button 
                                                onClick={handleSaveCustomGame}
                                                className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                                            >
                                                <Save size={20} /> Simpan ke Daftar Game
                                            </button>
                                        )}
                                    </div>
                                ) : phoneData.gamePlayPrompt ? (
                                    <div className="flex-1 flex flex-col items-center justify-center bg-gray-800 p-6 rounded-xl text-center">
                                        <Gamepad2 size={48} className="text-blue-400 mb-4" />
                                        <h3 className="text-xl font-bold mb-2">Pilih Waktu Bermain</h3>
                                        <p className="text-sm text-gray-400 mb-6">Kuota akan dipotong di awal (60MB / menit). Saat bermain kuota tidak akan berkurang lagi.</p>
                                        
                                        <div className="flex flex-col gap-3 w-full max-w-xs">
                                            <button onClick={() => handleConfirmPlayGame(5)} className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-bold">5 Menit (300 MB)</button>
                                            <button onClick={() => handleConfirmPlayGame(15)} className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-bold">15 Menit (900 MB)</button>
                                            <button onClick={() => handleConfirmPlayGame(30)} className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-bold">30 Menit (1.8 GB)</button>
                                            <button onClick={() => handleConfirmPlayGame(60)} className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-bold">60 Menit (3.6 GB)</button>
                                            <button onClick={() => setPhoneData(prev => ({...prev, gamePlayPrompt: null}))} className="bg-gray-600 hover:bg-gray-700 py-3 rounded-lg font-bold mt-2">Batal</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex-1 flex flex-col gap-4 overflow-y-auto pb-4 scrollbar-hide">
                                        <div className="bg-gray-800 p-4 rounded-xl shrink-0">
                                            <h3 className="font-bold mb-2 flex items-center gap-2"><Globe size={16}/> Main dari Link</h3>
                                            <div className="flex gap-2">
                                                <input 
                                                    type="text" 
                                                    value={phoneData.gameQuery}
                                                    onChange={e => setPhoneData(prev => ({...prev, gameQuery: e.target.value}))}
                                                    className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm outline-none"
                                                    placeholder="URL Game HTML5..."
                                                />
                                                <button onClick={handlePlayCustomGame} className="bg-green-600 text-white px-4 rounded-lg font-bold">Main</button>
                                            </div>
                                        </div>

                                        <div className="bg-gray-800 p-4 rounded-xl flex-1 flex flex-col">
                                            <h3 className="font-bold mb-4 flex items-center gap-2"><Gamepad2 size={16}/> Daftar Game</h3>
                                            
                                            {phoneData.downloadedGames.length === 0 && phoneData.savedGames.length === 0 ? (
                                                <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
                                                    Belum ada game.
                                                </div>
                                            ) : (
                                                <div className="grid grid-cols-3 gap-4 content-start">
                                                    {/* Playstore Games */}
                                                    {phoneData.downloadedGames.map(gameId => {
                                                        const game = PLAYSTORE_GAMES.find(g => g.id === gameId);
                                                        if (!game) return null;
                                                        return (
                                                            <div key={game.id} className="flex flex-col items-center gap-2 relative group">
                                                                <button onClick={() => handlePlayGame(game)} className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                                                                    <Gamepad2 size={24} className="text-white"/>
                                                                </button>
                                                                <span className="text-xs text-center line-clamp-2">{game.name}</span>
                                                                <button 
                                                                    onClick={(e) => handleDeletePlaystoreGame(game.id, e)}
                                                                    className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                                                >
                                                                    <X size={12}/>
                                                                </button>
                                                            </div>
                                                        )
                                                    })}
                                                    
                                                    {/* Custom Web Games */}
                                                    {phoneData.savedGames.map(game => (
                                                        <div key={game.id} className="flex flex-col items-center gap-2 relative group">
                                                            <button onClick={() => handlePlaySavedCustomGame(game)} className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg">
                                                                <Globe size={24} className="text-white"/>
                                                            </button>
                                                            <span className="text-xs text-center line-clamp-2 w-full">{game.title}</span>
                                                            <button 
                                                                onClick={(e) => handleDeleteCustomGame(game.id, e)}
                                                                className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                                            >
                                                                <X size={12}/>
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {phoneApp === 'video' && (
                            <div className="p-4 flex flex-col h-full bg-black text-white">
                                <div className="flex items-center gap-2 mb-4">
                                    <button onClick={() => {
                                        if (phoneData.isPlayingVideo) setPhoneData(prev => ({...prev, isPlayingVideo: false}));
                                        else setPhoneApp('home');
                                    }}><ArrowLeft size={20}/></button>
                                    <h2 className="text-xl font-bold">Video Player</h2>
                                </div>

                                {phoneData.isPlayingVideo ? (
                                    <div className="flex-1 flex flex-col">
                                        <div className={`w-full ${phoneData.videoType === 'web' ? 'flex-1' : 'aspect-video'} bg-gray-800 flex items-center justify-center relative overflow-hidden rounded-lg`}>
                                            {phoneData.videoType === 'youtube' || phoneData.videoType === 'web' ? (
                                                <MemoizedIframe 
                                                    src={phoneData.videoSource || ''} 
                                                    className={`w-full h-full border-0 ${phoneData.videoType === 'web' ? 'bg-white' : ''}`} 
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                                    allowFullScreen
                                                />
                                            ) : (
                                                <video 
                                                    src={phoneData.videoSource || ''} 
                                                    className="w-full h-full object-contain" 
                                                    controls 
                                                    autoPlay
                                                ></video>
                                            )}
                                        </div>
                                        <h3 className="font-bold mt-4 text-lg line-clamp-2">{phoneData.videoQuery || 'Video'}</h3>
                                        <p className="text-gray-400 text-sm mb-4">Sedang memutar video... (1MB/detik)</p>
                                        
                                        {!phoneData.savedVideos.some(v => v.source === phoneData.videoSource) && (
                                            <button 
                                                onClick={handleSaveVideo}
                                                className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                                            >
                                                <Save size={20} /> Simpan ke Galeri
                                            </button>
                                        )}
                                    </div>
                                ) : (
                                    <div className="flex-1 flex flex-col gap-4 overflow-y-auto pb-4 scrollbar-hide">
                                        <div className="bg-gray-900 p-4 rounded-xl shrink-0">
                                            <h3 className="font-bold mb-2 flex items-center gap-2"><Globe size={16}/> Streaming Internet</h3>
                                            <div className="flex gap-2">
                                                <input 
                                                    type="text" 
                                                    value={phoneData.videoQuery}
                                                    onChange={e => setPhoneData(prev => ({...prev, videoQuery: e.target.value}))}
                                                    className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm outline-none"
                                                    placeholder="URL YouTube / Link Video..."
                                                />
                                                <button onClick={() => handlePlayVideo('internet')} className="bg-red-600 text-white px-4 rounded-lg font-bold">Tonton</button>
                                            </div>
                                        </div>

                                        <div className="bg-gray-900 p-4 rounded-xl shrink-0">
                                            <h3 className="font-bold mb-2 flex items-center gap-2"><ImageIcon size={16}/> Tambah dari Perangkat</h3>
                                            <button onClick={() => handlePlayVideo('gallery')} className="w-full bg-gray-800 py-4 rounded-lg flex flex-col items-center justify-center hover:bg-gray-700 transition-colors gap-2 border border-dashed border-gray-600">
                                                <Play size={24} className="text-gray-400"/>
                                                <span className="text-sm font-bold text-gray-300">Pilih Video</span>
                                            </button>
                                            <input 
                                                type="file" 
                                                accept="video/*" 
                                                className="hidden" 
                                                id="local-video-upload" 
                                                onChange={handleLocalVideoUpload} 
                                            />
                                        </div>

                                        <div className="bg-gray-900 p-4 rounded-xl flex-1 flex flex-col">
                                            <h3 className="font-bold mb-2 flex items-center gap-2"><Save size={16}/> Video Tersimpan</h3>
                                            {phoneData.savedVideos.length === 0 ? (
                                                <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
                                                    Belum ada video tersimpan
                                                </div>
                                            ) : (
                                                <div className="flex flex-col gap-2">
                                                    {phoneData.savedVideos.map(video => (
                                                        <div key={video.id} className="bg-gray-800 p-3 rounded-lg flex items-center justify-between gap-3">
                                                            <div className="flex-1 min-w-0">
                                                                <p className="text-sm font-bold truncate">{video.title}</p>
                                                                <p className="text-xs text-gray-400 flex items-center gap-1">
                                                                    {video.type === 'youtube' ? <Youtube size={10}/> : video.type === 'web' || video.type === 'url' ? <Globe size={10}/> : <ImageIcon size={10}/>}
                                                                    {video.type === 'youtube' ? 'YouTube' : video.type === 'web' || video.type === 'url' ? 'Web' : 'Lokal'}
                                                                </p>
                                                            </div>
                                                            <div className="flex items-center gap-2 shrink-0">
                                                                <button 
                                                                    onClick={() => handlePlaySavedVideo(video)}
                                                                    className="bg-blue-600 hover:bg-blue-700 p-2 rounded-lg text-white transition-colors"
                                                                >
                                                                    <Play size={16}/>
                                                                </button>
                                                                <button 
                                                                    onClick={(e) => handleDeleteVideo(video.id, e)}
                                                                    className="bg-red-600 hover:bg-red-700 p-2 rounded-lg text-white transition-colors"
                                                                >
                                                                    <X size={16}/>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {phoneApp === 'bank' && (
                            <div className="p-4 flex flex-col h-full bg-gray-100 text-black">
                                <div className="flex items-center gap-2 mb-4 bg-white p-3 rounded-xl shadow-sm">
                                    <button onClick={() => setPhoneApp('home')}><ArrowLeft size={20}/></button>
                                    <h2 className="text-xl font-bold">Mobile Banking</h2>
                                </div>
                                <div className="flex-1 overflow-y-auto space-y-4 pb-48">
                                    <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-4 rounded-xl shadow-md text-white">
                                        <p className="text-sm opacity-80 mb-1">Saldo Rekening</p>
                                        <h3 className="text-2xl font-bold">{formatRupiah(playerBankBalance)}</h3>
                                    </div>
                                    <div className="bg-white p-4 rounded-xl shadow-sm">
                                        <p className="text-sm text-gray-500 mb-1">Total Hutang</p>
                                        <h3 className="text-xl font-bold text-red-600">{formatRupiah(playerDebt)}</h3>
                                    </div>
                                    <div className="bg-white p-4 rounded-xl shadow-sm">
                                        <label className="block text-sm font-bold mb-2">Jumlah (Rp)</label>
                                        <input 
                                            type="text" 
                                            value={phoneData.bankAmount}
                                            onChange={e => {
                                                const rawValue = e.target.value.replace(/\D/g, '');
                                                const formattedValue = rawValue.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
                                                setPhoneData(prev => ({...prev, bankAmount: formattedValue}));
                                            }}
                                            onFocus={(e) => {
                                                setTimeout(() => {
                                                    e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                                }, 300);
                                            }}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-3 outline-none mb-4 text-lg"
                                            placeholder="Masukkan nominal..."
                                        />
                                        <div className="grid grid-cols-2 gap-2">
                                            <button onClick={handleBankDeposit} className="bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-bold text-sm transition-colors">Simpan</button>
                                            <button onClick={handleBankWithdraw} className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-bold text-sm transition-colors">Tarik</button>
                                            <button onClick={handleBankBorrow} className="bg-yellow-600 hover:bg-yellow-700 text-white py-2 rounded-lg font-bold text-sm transition-colors">Pinjam</button>
                                            <button onClick={handleBankPayDebt} className="bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-bold text-sm transition-colors">Bayar Hutang</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {phoneApp === 'kuota' && (
                            <div className="p-4 flex flex-col h-full bg-gray-100 text-black">
                                <div className="flex items-center gap-2 mb-4 bg-white p-3 rounded-xl shadow-sm">
                                    <button onClick={() => setPhoneApp('home')}><ArrowLeft size={20}/></button>
                                    <h2 className="text-xl font-bold">Beli Kuota</h2>
                                </div>
                                <div className="flex-1 overflow-y-auto space-y-3">
                                    <div className="bg-teal-600 p-4 rounded-xl shadow-md text-white mb-4">
                                        <p className="text-sm opacity-80 mb-1">Sisa Kuota Saat Ini</p>
                                        <h3 className="text-2xl font-bold">
                                            {playerBag.find(i => i.type === 'elektronik' && (i.name.toLowerCase().includes('hp') || i.name.toLowerCase().includes('smartphone') || i.name.toLowerCase().includes('handphone')))?.dataQuota || 0} MB
                                        </h3>
                                    </div>
                                    <h3 className="font-bold text-gray-700 mb-2">Pilihan Paket</h3>
                                    {KUOTA_PACKAGES.map(pkg => (
                                        <div key={pkg.name} className="bg-white p-3 rounded-xl shadow-sm flex justify-between items-center">
                                            <div>
                                                <h4 className="font-bold text-sm">{pkg.name}</h4>
                                                <p className="text-xs text-gray-500">{pkg.mb >= 1000 ? `${pkg.mb / 1000} GB` : `${pkg.mb} MB`}</p>
                                            </div>
                                            <button 
                                                onClick={() => handleBuyKuota(pkg)}
                                                className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-1.5 rounded-full text-xs font-bold transition-colors"
                                            >
                                                Rp {formatRupiah(pkg.price)}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {phoneApp === 'smarthome' && (
                            <div className="p-4 flex flex-col h-full bg-slate-50 text-slate-800">
                                <div className="flex items-center gap-2 mb-4 bg-white p-3 rounded-xl shadow-sm">
                                    <button onClick={() => setPhoneApp('home')}><ArrowLeft size={20}/></button>
                                    <h2 className="text-xl font-bold">Smart Home</h2>
                                </div>
                                <div className="flex-1 overflow-y-auto space-y-4">
                                    <div className="bg-emerald-600 p-4 rounded-xl shadow-md text-white">
                                        <p className="text-sm opacity-80 mb-1">Status Rumah</p>
                                        <h3 className="text-2xl font-bold">Terhubung</h3>
                                        <p className="text-xs mt-2 opacity-80">Mengontrol perabotan dan elektronik dari jarak jauh.</p>
                                    </div>
                                    <h3 className="font-bold text-gray-700">Perangkat Tersedia</h3>
                                    {playerBag.filter(i => i.type === 'elektronik' || i.type === 'perabotan').length > 0 ? (
                                        <div className="grid grid-cols-2 gap-3">
                                            {playerBag.filter(i => i.type === 'elektronik' || i.type === 'perabotan').map((item, idx) => (
                                                <div key={idx} className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center gap-2">
                                                    <div className={`p-2 rounded-full ${activeDevices[item.id] ? 'bg-emerald-100 text-emerald-600' : (item.type === 'elektronik' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600')}`}>
                                                        <Power size={20} />
                                                    </div>
                                                    <span className="text-xs font-bold line-clamp-2">{item.name}</span>
                                                    <button 
                                                        onClick={() => setActiveDevices(prev => ({...prev, [item.id]: !prev[item.id]}))}
                                                        className={`mt-auto w-full py-1.5 rounded-lg text-xs font-medium transition-colors ${activeDevices[item.id] ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-slate-100 hover:bg-emerald-100 hover:text-emerald-700 text-slate-600'}`}>
                                                        {activeDevices[item.id] ? 'ON' : 'OFF'}
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-gray-500 text-center py-8">Belum ada perangkat elektronik atau perabotan yang terhubung.</p>
                                    )}
                                </div>
                            </div>
                        )}

                        {phoneApp === 'assets' && (
                            <div className="p-4 flex flex-col h-full bg-slate-50 text-slate-800">
                                <div className="flex items-center gap-2 mb-4 bg-white p-3 rounded-xl shadow-sm">
                                    <button onClick={() => setPhoneApp('home')}><ArrowLeft size={20}/></button>
                                    <h2 className="text-xl font-bold">Aset Properti</h2>
                                </div>
                                <div className="flex-1 overflow-y-auto space-y-4">
                                    <div className="bg-indigo-600 p-4 rounded-xl shadow-md text-white">
                                        <p className="text-sm opacity-80 mb-1">Total Nilai Aset</p>
                                        <h3 className="text-2xl font-bold">
                                            {formatRupiah(playerBag.filter(i => ['rumah', 'properti', 'bangunan', 'material'].includes(i.type)).reduce((acc, curr) => acc + (curr.price * curr.quantity), 0))}
                                        </h3>
                                    </div>
                                    <h3 className="font-bold text-gray-700">Daftar Properti & Material</h3>
                                    {playerBag.filter(i => ['rumah', 'properti', 'bangunan', 'material'].includes(i.type)).length > 0 ? (
                                        <div className="space-y-2">
                                            {playerBag.filter(i => ['rumah', 'properti', 'bangunan', 'material'].includes(i.type)).map((item, idx) => (
                                                <div key={idx} className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
                                                    <div>
                                                        <h4 className="font-bold text-sm">{item.name}</h4>
                                                        <p className="text-xs text-gray-500">{item.quantity}x • {item.type}</p>
                                                    </div>
                                                    <span className="text-xs font-bold text-indigo-600">{formatRupiah(item.price * item.quantity)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-gray-500 text-center py-8">Belum ada aset properti atau material yang dimiliki.</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Navigation Bar */}
                    <div className="bg-black p-3 flex justify-around items-center z-10 border-t border-gray-800">
                        <button onClick={() => setPhoneApp('home')} className="p-2"><Circle size={16} className="text-white" /></button>
                        <button onClick={() => setShowPhoneModal(false)} className="p-2"><ArrowLeft size={16} className="text-white" /></button>
                    </div>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default GameInterface;
