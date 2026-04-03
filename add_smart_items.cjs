const fs = require('fs');

const file = 'components/GameInterface.tsx';
let content = fs.readFileSync(file, 'utf8');

const newPerabotan = `
  { id: 'pb_smart_1', name: "Tempat Tidur Multifungsi (Lemari Bawah)", type: 'perabotan', price: 5000000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Properti' },
  { id: 'pb_smart_2', name: "Meja Lipat Dinding Eco-Friendly", type: 'perabotan', price: 1500000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Properti' },
  { id: 'pb_smart_3', name: "Sofa Bed Minimalis", type: 'perabotan', price: 3500000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Properti' },
`;

const newElektronik = `
  { id: 'el_smart_1', name: "Smart Door Lock IoT", type: 'elektronik', price: 2500000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Elektronik', battery: 100, maxBattery: 100 },
  { id: 'el_smart_2', name: "Smart AC Inverter (Remote IoT)", type: 'elektronik', price: 6000000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Elektronik', battery: 100, maxBattery: 100 },
  { id: 'el_smart_3', name: "Smart Lamp RGB (Voice Control)", type: 'elektronik', price: 500000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Elektronik', battery: 100, maxBattery: 100 },
  { id: 'el_smart_4', name: "CCTV Smart Home 360", type: 'elektronik', price: 1200000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Elektronik', battery: 100, maxBattery: 100 },
`;

const newMaterial = `
  { id: 'mt_eco_1', name: "Batu Bata Ramah Lingkungan (Eco-Brick)", type: 'material', price: 5000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Properti' },
  { id: 'mt_eco_2', name: "Semen Hijau (Rendah Emisi)", type: 'material', price: 65000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Properti' },
  { id: 'mt_eco_3', name: "Panel Surya Mini (Material Atap)", type: 'material', price: 1500000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Properti' },
  { id: 'mt_eco_4', name: "Bambu Laminasi (Pengganti Kayu)", type: 'material', price: 120000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Properti' },
`;

const newRumah = `
  { id: 'rm_smart_1', name: "Rumah Pintar Tipe 36 (Full IoT)", type: 'rumah', price: 450000000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Properti' },
  { id: 'rm_eco_1', name: "Rumah Eco-Friendly Tipe 45 (Solar Panel)", type: 'rumah', price: 600000000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Properti' },
  { id: 'rm_smart_2', name: "Apartemen Studio Smart Living", type: 'rumah', price: 350000000, hungerReduction: 0, cuisine: 'umum', assetCategory: 'Properti' },
`;

content = content.replace(/const PERABOTAN_ITEMS: ShopItem\[\] = \[/, `const PERABOTAN_ITEMS: ShopItem[] = [${newPerabotan}`);
content = content.replace(/const ELEKTRONIK_ITEMS: ShopItem\[\] = \[/, `const ELEKTRONIK_ITEMS: ShopItem[] = [${newElektronik}`);
content = content.replace(/const MATERIAL_ITEMS: ShopItem\[\] = \[/, `const MATERIAL_ITEMS: ShopItem[] = [${newMaterial}`);
content = content.replace(/const RUMAH_ITEMS: ShopItem\[\] = \[/, `const RUMAH_ITEMS: ShopItem[] = [${newRumah}`);

fs.writeFileSync(file, content, 'utf8');
console.log('Added smart home and eco-friendly items.');
