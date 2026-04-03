const fs = require('fs');

const file = 'components/GameInterface.tsx';
let content = fs.readFileSync(file, 'utf8');

const startMarker = '// --- DATABASE ITEM LENGKAP (EXTENDED 100+ per category) ---';
const endMarker = 'const ALL_CONSUMABLES = [...MASAKAN_ITEMS, ...MINUMAN_ITEMS, ...GORENGAN_ITEMS, ...CEMILAN_ITEMS, ...ROTI_ITEMS, ...DESSERT_ITEMS, ...KUE_ITEMS];';

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex !== -1 && endIndex !== -1) {
    const newContent = content.substring(0, startIndex) + 
        `import { BAHAN_NAMES, BAHAN_ITEMS, MASAKAN_ITEMS, MINUMAN_ITEMS, GORENGAN_ITEMS, CEMILAN_ITEMS, ROTI_ITEMS, DESSERT_ITEMS, KUE_ITEMS, BAJU_ITEMS, MOBIL_ITEMS, MOTOR_ITEMS, RUMAH_ITEMS, PERHIASAN_ITEMS, PERABOTAN_ITEMS, MATERIAL_ITEMS, ELEKTRONIK_ITEMS, BANGUNAN_ITEMS, PROPERTI_ITEMS, RESEP_ITEMS } from '../generated_items';\n\n` +
        content.substring(endIndex);
    fs.writeFileSync(file, newContent);
    console.log('Successfully replaced items with imports.');
} else {
    console.log('Could not find markers.');
}
