import React, { useState, useRef } from 'react';
import { Play, Upload, Image as ImageIcon, FileUp, Save, Shirt } from 'lucide-react';

interface SetupScreenProps {
  onStart: (config: any) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onStart }) => {
  const [name, setName] = useState('Sakura');
  const [age, setAge] = useState('19');
  const [personality, setPersonality] = useState('Ceria, agak tsundere, suka makan');
  const [physicalDescription, setPhysicalDescription] = useState('Rambut pink panjang, mata biru, tinggi 160cm');
  const [customBackground, setCustomBackground] = useState<string | null>(null);
  
  // Clothing State
  const [clothesTop, setClothesTop] = useState('Kimono pendek warna merah muda');
  const [clothesBottom, setClothesBottom] = useState('Rok lipat hitam');
  const [clothesOuter, setClothesOuter] = useState('Haori putih dengan motif bunga sakura');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const loadFileInputRef = useRef<HTMLInputElement>(null);

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomBackground(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLoadGame = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const content = event.target?.result as string;
            const savedState = JSON.parse(content);
            
            if (!savedState.savedStats || !savedState.savedMessages) {
                alert("File save tidak valid atau rusak.");
                return;
            }
            onStart(savedState);
        } catch (err) {
            console.error(err);
            alert("Gagal memuat file save.");
        }
    };
    reader.readAsText(file);
  };

  const handleStart = () => {
    const initialBackground = "https://picsum.photos/1920/1080?blur=2"; 
    // Menggabungkan deskripsi fisik dengan pakaian untuk prompt awal
    const fullAppearance = `${physicalDescription}. Mengenakan: ${clothesTop}, ${clothesBottom}, dilapisi ${clothesOuter}.`;
    
    onStart({
      name: name.trim() || 'Sakura',
      age,
      personality,
      physicalDescription: fullAppearance, // Pass combined string for backward compatibility
      clothing: {
        top: clothesTop,
        bottom: clothesBottom,
        outer: clothesOuter
      },
      initialBackground: initialBackground,
      customBackground: customBackground
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4 relative overflow-hidden font-sans">
      <div className="absolute inset-0 z-0">
         <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-pink-600/20 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-2xl bg-black/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row gap-6">
        
        {/* Left Column: Basic Info */}
        <div className="flex-1 space-y-4">
            <div className="text-center md:text-left mb-4">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-blue-400 bg-clip-text text-transparent">
                Anime RPG
              </h1>
              <p className="text-gray-400 text-xs">Desain karakter & mulai cerita!</p>
            </div>

            <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Nama</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" />
            </div>

            <div className="grid grid-cols-4 gap-2">
                <div className="col-span-1">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Usia</label>
                    <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="input-field" />
                </div>
                <div className="col-span-3">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Sifat</label>
                    <input type="text" value={personality} onChange={(e) => setPersonality(e.target.value)} className="input-field" />
                </div>
            </div>

            <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Fisik (Rambut, Mata, Tinggi)</label>
                <textarea value={physicalDescription} onChange={(e) => setPhysicalDescription(e.target.value)} rows={2} className="input-field resize-none" />
            </div>
        </div>

        {/* Right Column: Clothing & BG */}
        <div className="flex-1 space-y-4 border-l border-white/10 pl-0 md:pl-6 pt-4 md:pt-0 border-t md:border-t-0">
            <div className="space-y-2">
                <label className="block text-[10px] font-bold text-blue-400 uppercase mb-1 flex items-center gap-1"><Shirt size={12}/> Pakaian (Outfit)</label>
                <div>
                    <input placeholder="Baju / Atasan" type="text" value={clothesTop} onChange={(e) => setClothesTop(e.target.value)} className="input-field mb-2" />
                    <input placeholder="Celana / Rok" type="text" value={clothesBottom} onChange={(e) => setClothesBottom(e.target.value)} className="input-field mb-2" />
                    <input placeholder="Haori / Outer / Jaket" type="text" value={clothesOuter} onChange={(e) => setClothesOuter(e.target.value)} className="input-field" />
                </div>
            </div>

            <div>
                 <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Background</label>
                 <div onClick={() => fileInputRef.current?.click()} className="w-full h-16 border border-dashed border-white/20 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors relative overflow-hidden">
                    {customBackground ? (
                        <img src={customBackground} alt="Preview" className="w-full h-full object-cover opacity-60" />
                    ) : (
                        <div className="flex items-center gap-2 text-gray-400 text-xs"><ImageIcon size={14}/> Upload Gambar</div>
                    )}
                 </div>
                 <input type="file" ref={fileInputRef} onChange={handleBackgroundUpload} accept="image/*" className="hidden" />
            </div>

            <div className="pt-2 flex gap-2">
                <input type="file" ref={loadFileInputRef} onChange={handleLoadGame} accept=".json" className="hidden" />
                <button onClick={() => loadFileInputRef.current?.click()} className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1">
                  <FileUp size={14} /> Load
                </button>
                <button onClick={handleStart} className="flex-[2] bg-pink-600 hover:bg-pink-500 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1 shadow-lg shadow-pink-500/20">
                  <Play size={14} /> Mulai
                </button>
            </div>
        </div>
      </div>
      
      <style>{`
        .input-field {
            width: 100%;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 0.75rem;
            padding: 0.5rem 0.75rem;
            font-size: 0.875rem;
            color: white;
            outline: none;
            transition: all 0.2s;
        }
        .input-field:focus {
            border-color: #ec4899;
            background: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </div>
  );
};

export default SetupScreen;