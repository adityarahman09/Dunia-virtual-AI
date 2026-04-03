const fs = require('fs');

const BAHAN_NAMES = ["Beras", "Ketan", "Bihun", "Soun", "Mie Telur", "Makaroni", "Spaghetti", "Fettuccine", "Penne", "Tepung Terigu", "Tepung Tapioka", "Tepung Beras", "Tepung Ketan", "Tepung Maizena", "Tepung Roti", "Tepung Bumbu", "Gula Pasir", "Gula Merah", "Gula Batu", "Gula Halus", "Garam Kasar", "Garam Halus", "Merica Biji", "Merica Bubuk", "Ketumbar", "Kemiri", "Kunyit", "Jahe", "Lengkuas", "Kencur", "Serai", "Daun Salam", "Daun Jeruk", "Daun Pandan", "Kayu Manis", "Cengkeh", "Kapulaga", "Bunga Lawang", "Pala", "Jintan", "Bawang Merah", "Bawang Putih", "Bawang Bombay", "Daun Bawang", "Seledri", "Cabai Merah Besar", "Cabai Merah Keriting", "Cabai Rawit Merah", "Cabai Hijau Besar", "Cabai Rawit Hijau", "Tomat Merah", "Tomat Hijau", "Jeruk Nipis", "Jeruk Limau", "Jeruk Lemon", "Asam Jawa", "Terasi", "Kecap Manis", "Kecap Asin", "Kecap Inggris", "Saus Tiram", "Saus Sambal", "Saus Tomat", "Minyak Goreng", "Minyak Wijen", "Minyak Zaitun", "Mentega", "Margarin", "Santan Kelapa", "Susu Cair", "Susu Kental Manis", "Keju Cheddar", "Keju Mozzarella", "Coklat Batang", "Coklat Bubuk", "Selai Kacang", "Selai Strawberry", "Selai Nanas", "Ragi Instan", "Baking Powder", "Soda Kue", "Vanili Bubuk", "Pewarna Makanan", "Telur Ayam", "Telur Bebek", "Telur Puyuh", "Daging Sapi", "Daging Ayam", "Daging Kambing", "Ikan Nila", "Ikan Lele", "Ikan Gurame", "Ikan Tongkol", "Ikan Teri", "Udang", "Cumi-cumi", "Kerang", "Kepiting", "Tahu Putih", "Tahu Kuning", "Tempe", "Oncom", "Jamur Tiram", "Jamur Kancing", "Jamur Kuping"];

const realisticRecipes = {
    'Nasi Goreng': [
        { name: 'Beras', amount: 1, unit: 'pcs' },
        { name: 'Bawang Merah', amount: 3, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 2, unit: 'pcs' },
        { name: 'Kecap Manis', amount: 1, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' },
        { name: 'Garam Halus', amount: 1, unit: 'pcs' }
    ],
    'Mie Goreng': [
        { name: 'Mie Telur', amount: 1, unit: 'pcs' },
        { name: 'Bawang Merah', amount: 3, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 2, unit: 'pcs' },
        { name: 'Kecap Manis', amount: 1, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' }
    ],
    'Sate': [
        { name: 'Daging Ayam', amount: 2, unit: 'pcs' },
        { name: 'Kecap Manis', amount: 1, unit: 'pcs' },
        { name: 'Bawang Merah', amount: 3, unit: 'pcs' },
        { name: 'Selai Kacang', amount: 1, unit: 'pcs' }
    ],
    'Soto': [
        { name: 'Daging Ayam', amount: 1, unit: 'pcs' },
        { name: 'Bihun', amount: 1, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 3, unit: 'pcs' },
        { name: 'Kunyit', amount: 1, unit: 'pcs' },
        { name: 'Serai', amount: 1, unit: 'pcs' },
        { name: 'Daun Jeruk', amount: 2, unit: 'pcs' }
    ],
    'Bakso': [
        { name: 'Daging Sapi', amount: 2, unit: 'pcs' },
        { name: 'Tepung Tapioka', amount: 1, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 2, unit: 'pcs' },
        { name: 'Garam Halus', amount: 1, unit: 'pcs' },
        { name: 'Merica Bubuk', amount: 1, unit: 'pcs' }
    ],
    'Rendang': [
        { name: 'Daging Sapi', amount: 3, unit: 'pcs' },
        { name: 'Santan Kelapa', amount: 2, unit: 'pcs' },
        { name: 'Bawang Merah', amount: 5, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 3, unit: 'pcs' },
        { name: 'Cabai Merah Besar', amount: 5, unit: 'pcs' },
        { name: 'Lengkuas', amount: 1, unit: 'pcs' },
        { name: 'Serai', amount: 2, unit: 'pcs' }
    ],
    'Ayam Bakar': [
        { name: 'Daging Ayam', amount: 2, unit: 'pcs' },
        { name: 'Kecap Manis', amount: 2, unit: 'pcs' },
        { name: 'Bawang Merah', amount: 4, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 2, unit: 'pcs' },
        { name: 'Ketumbar', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' }
    ],
    'Gado-gado': [
        { name: 'Tahu Putih', amount: 1, unit: 'pcs' },
        { name: 'Tempe', amount: 1, unit: 'pcs' },
        { name: 'Selai Kacang', amount: 2, unit: 'pcs' },
        { name: 'Gula Merah', amount: 1, unit: 'pcs' },
        { name: 'Cabai Rawit Merah', amount: 2, unit: 'pcs' },
        { name: 'Jeruk Limau', amount: 1, unit: 'pcs' }
    ],
    'Es Teh': [
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Daun Pandan', amount: 1, unit: 'pcs' }
    ],
    'Kopi': [
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Susu Kental Manis', amount: 1, unit: 'pcs' }
    ],
    'Jus': [
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Tomat Merah', amount: 2, unit: 'pcs' }
    ],
    'Boba': [
        { name: 'Tepung Tapioka', amount: 1, unit: 'pcs' },
        { name: 'Gula Merah', amount: 1, unit: 'pcs' },
        { name: 'Susu Cair', amount: 1, unit: 'pcs' }
    ],
    'Smoothie': [
        { name: 'Susu Cair', amount: 1, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' }
    ],
    'Milkshake': [
        { name: 'Susu Cair', amount: 2, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Coklat Bubuk', amount: 1, unit: 'pcs' }
    ],
    'Es Campur': [
        { name: 'Susu Kental Manis', amount: 1, unit: 'pcs' },
        { name: 'Gula Merah', amount: 1, unit: 'pcs' },
        { name: 'Santan Kelapa', amount: 1, unit: 'pcs' }
    ],
    'Tahu Isi': [
        { name: 'Tahu Putih', amount: 2, unit: 'pcs' },
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' }
    ],
    'Tempe Mendoan': [
        { name: 'Tempe', amount: 2, unit: 'pcs' },
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Daun Bawang', amount: 1, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' }
    ],
    'Bakwan': [
        { name: 'Tepung Terigu', amount: 2, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 1, unit: 'pcs' },
        { name: 'Daun Bawang', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' }
    ],
    'Pisang Goreng': [
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' }
    ],
    'Cireng': [
        { name: 'Tepung Tapioka', amount: 2, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 1, unit: 'pcs' },
        { name: 'Garam Halus', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' }
    ],
    'Risoles': [
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Tepung Roti', amount: 1, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' }
    ],
    'Keripik': [
        { name: 'Tepung Tapioka', amount: 1, unit: 'pcs' },
        { name: 'Garam Halus', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' }
    ],
    'Kacang': [
        { name: 'Garam Halus', amount: 1, unit: 'pcs' },
        { name: 'Bawang Putih', amount: 1, unit: 'pcs' }
    ],
    'Popcorn': [
        { name: 'Mentega', amount: 1, unit: 'pcs' },
        { name: 'Garam Halus', amount: 1, unit: 'pcs' }
    ],
    'Makaroni': [
        { name: 'Makaroni', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' },
        { name: 'Cabai Merah Keriting', amount: 1, unit: 'pcs' }
    ],
    'Basreng': [
        { name: 'Daging Sapi', amount: 1, unit: 'pcs' },
        { name: 'Tepung Tapioka', amount: 1, unit: 'pcs' },
        { name: 'Minyak Goreng', amount: 1, unit: 'pcs' }
    ],
    'Kuaci': [
        { name: 'Garam Halus', amount: 1, unit: 'pcs' }
    ],
    'Roti Tawar': [
        { name: 'Tepung Terigu', amount: 2, unit: 'pcs' },
        { name: 'Ragi Instan', amount: 1, unit: 'pcs' },
        { name: 'Mentega', amount: 1, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' }
    ],
    'Roti Manis': [
        { name: 'Tepung Terigu', amount: 2, unit: 'pcs' },
        { name: 'Ragi Instan', amount: 1, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 2, unit: 'pcs' },
        { name: 'Mentega', amount: 1, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 1, unit: 'pcs' }
    ],
    'Croissant': [
        { name: 'Tepung Terigu', amount: 2, unit: 'pcs' },
        { name: 'Mentega', amount: 3, unit: 'pcs' },
        { name: 'Ragi Instan', amount: 1, unit: 'pcs' },
        { name: 'Garam Halus', amount: 1, unit: 'pcs' }
    ],
    'Muffin': [
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 1, unit: 'pcs' },
        { name: 'Susu Cair', amount: 1, unit: 'pcs' },
        { name: 'Baking Powder', amount: 1, unit: 'pcs' }
    ],
    'Bagel': [
        { name: 'Tepung Terigu', amount: 2, unit: 'pcs' },
        { name: 'Ragi Instan', amount: 1, unit: 'pcs' },
        { name: 'Garam Halus', amount: 1, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' }
    ],
    'Roti Bakar': [
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Mentega', amount: 1, unit: 'pcs' },
        { name: 'Susu Kental Manis', amount: 1, unit: 'pcs' }
    ],
    'Pudding': [
        { name: 'Susu Cair', amount: 2, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Vanili Bubuk', amount: 1, unit: 'pcs' }
    ],
    'Ice Cream': [
        { name: 'Susu Cair', amount: 2, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Susu Kental Manis', amount: 1, unit: 'pcs' }
    ],
    'Gelato': [
        { name: 'Susu Cair', amount: 2, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 1, unit: 'pcs' }
    ],
    'Macaron': [
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Gula Halus', amount: 2, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 1, unit: 'pcs' },
        { name: 'Pewarna Makanan', amount: 1, unit: 'pcs' }
    ],
    'Waffle': [
        { name: 'Tepung Terigu', amount: 2, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 1, unit: 'pcs' },
        { name: 'Susu Cair', amount: 1, unit: 'pcs' },
        { name: 'Mentega', amount: 1, unit: 'pcs' },
        { name: 'Baking Powder', amount: 1, unit: 'pcs' }
    ],
    'Pancake': [
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 1, unit: 'pcs' },
        { name: 'Susu Cair', amount: 1, unit: 'pcs' },
        { name: 'Mentega', amount: 1, unit: 'pcs' },
        { name: 'Baking Powder', amount: 1, unit: 'pcs' }
    ],
    'Bolu': [
        { name: 'Tepung Terigu', amount: 2, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 2, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 4, unit: 'pcs' },
        { name: 'Mentega', amount: 1, unit: 'pcs' }
    ],
    'Brownies': [
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Coklat Batang', amount: 2, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 2, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 2, unit: 'pcs' },
        { name: 'Mentega', amount: 1, unit: 'pcs' }
    ],
    'Cheese Cake': [
        { name: 'Keju Cheddar', amount: 2, unit: 'pcs' },
        { name: 'Susu Cair', amount: 1, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 2, unit: 'pcs' },
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' }
    ],
    'Lapis Legit': [
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 5, unit: 'pcs' },
        { name: 'Mentega', amount: 3, unit: 'pcs' },
        { name: 'Gula Halus', amount: 2, unit: 'pcs' },
        { name: 'Kayu Manis', amount: 1, unit: 'pcs' }
    ],
    'Cupcake': [
        { name: 'Tepung Terigu', amount: 1, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 1, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 1, unit: 'pcs' },
        { name: 'Mentega', amount: 1, unit: 'pcs' },
        { name: 'Susu Cair', amount: 1, unit: 'pcs' }
    ],
    'Tart': [
        { name: 'Tepung Terigu', amount: 2, unit: 'pcs' },
        { name: 'Gula Pasir', amount: 2, unit: 'pcs' },
        { name: 'Telur Ayam', amount: 3, unit: 'pcs' },
        { name: 'Mentega', amount: 2, unit: 'pcs' },
        { name: 'Selai Strawberry', amount: 1, unit: 'pcs' }
    ]
};

function getRecipeForType(type) {
    return realisticRecipes[type] || [];
}

function generateItems() {
    const categories = {};

    // Helper to generate N items
    const generateN = (prefix, count, startPrice, priceIncrement) => {
        const items = [];
        for (let i = 1; i <= count; i++) {
            items.push({ name: `${prefix} ${i}`, price: startPrice + (i * priceIncrement) });
        }
        return items;
    };

    // We need realistic names. Let's create arrays of prefixes/suffixes.
    
    // MOBIL (100 items) - Honda, Suzuki, Mitsubishi, Toyota, etc.
    const mobilBrands = ['Honda', 'Suzuki', 'Mitsubishi', 'Toyota', 'Daihatsu', 'Nissan', 'Mazda', 'Wuling', 'Hyundai', 'Kia'];
    const mobilTypes = ['SUV', 'MPV', 'Sedan', 'Hatchback', 'Crossover', 'Double Cabin', 'Sport'];
    categories.MOBIL = [];
    for(let i=1; i<=100; i++) {
        const brand = mobilBrands[i % mobilBrands.length];
        const type = mobilTypes[i % mobilTypes.length];
        const price = 150000000 + (Math.floor(Math.random() * 500) * 1000000); // 150jt to 650jt
        categories.MOBIL.push({ name: `Mobil ${brand} ${type} V${i}`, price });
    }

    // MOTOR (100 items) - Honda, Yamaha, Suzuki, Kawasaki
    const motorBrands = ['Honda', 'Yamaha', 'Suzuki', 'Kawasaki', 'Vespa', 'KTM', 'Ducati', 'Triumph'];
    const motorTypes = ['Matic', 'Bebek', 'Sport', 'Trail', 'Cruiser', 'Naked', 'Touring'];
    categories.MOTOR = [];
    for(let i=1; i<=100; i++) {
        const brand = motorBrands[i % motorBrands.length];
        const type = motorTypes[i % motorTypes.length];
        const price = 15000000 + (Math.floor(Math.random() * 100) * 500000); // 15jt to 65jt
        categories.MOTOR.push({ name: `Motor ${brand} ${type} X${i}`, price });
    }

    // RUMAH (200 items)
    const rumahTypes = ['Rumah Minimalis', 'Rumah Mewah', 'Rumah Cluster', 'Rumah Townhouse', 'Rumah Subsidi', 'Villa', 'Mansion'];
    const rumahLocs = ['Jakarta', 'Bandung', 'Surabaya', 'Bali', 'Yogyakarta', 'Semarang', 'Medan', 'Makassar'];
    categories.RUMAH = [];
    for(let i=1; i<=200; i++) {
        const type = rumahTypes[i % rumahTypes.length];
        const loc = rumahLocs[i % rumahLocs.length];
        const price = 300000000 + (Math.floor(Math.random() * 5000) * 1000000); // 300jt to 5.3M
        categories.RUMAH.push({ name: `${type} di ${loc} Blok ${i}`, price });
    }

    // PROPERTI (200 items)
    const propTypes = ['Apartemen', 'Ruko', 'Tanah Kosong', 'Gedung Perkantoran', 'Gudang', 'Pabrik', 'Kios'];
    categories.PROPERTI = [];
    for(let i=1; i<=200; i++) {
        const type = propTypes[i % propTypes.length];
        const loc = rumahLocs[i % rumahLocs.length];
        const price = 500000000 + (Math.floor(Math.random() * 10000) * 1000000); // 500jt to 10.5B
        categories.PROPERTI.push({ name: `${type} Premium ${loc} #${i}`, price });
    }

    // BANGUNAN (200 items)
    const bangTypes = ['Pos Satpam', 'Garasi', 'Taman', 'Kolam Renang', 'Gazebo', 'Gudang Kecil', 'Pagar Beton'];
    categories.BANGUNAN = [];
    for(let i=1; i<=200; i++) {
        const type = bangTypes[i % bangTypes.length];
        const price = 5000000 + (Math.floor(Math.random() * 100) * 500000); // 5jt to 55jt
        categories.BANGUNAN.push({ name: `Pembangunan ${type} Tipe ${i}`, price });
    }

    // ELEKTRONIK (200 items)
    const elekTypes = ['Smart TV', 'Kulkas', 'Mesin Cuci', 'AC', 'Laptop', 'Smartphone', 'Kamera', 'Microwave'];
    const elekBrands = ['Samsung', 'LG', 'Sony', 'Panasonic', 'Sharp', 'Apple', 'Asus', 'Dell'];
    categories.ELEKTRONIK = [];
    for(let i=1; i<=200; i++) {
        const type = elekTypes[i % elekTypes.length];
        const brand = elekBrands[i % elekBrands.length];
        const price = 2000000 + (Math.floor(Math.random() * 30) * 500000); // 2jt to 17jt
        categories.ELEKTRONIK.push({ name: `${type} ${brand} Seri ${i}`, price });
    }

    // PERABOTAN (200 items)
    const perabTypes = ['Sofa', 'Meja Makan', 'Lemari Pakaian', 'Tempat Tidur', 'Rak Buku', 'Kursi Kerja', 'Meja TV'];
    categories.PERABOTAN = [];
    for(let i=1; i<=200; i++) {
        const type = perabTypes[i % perabTypes.length];
        const price = 1000000 + (Math.floor(Math.random() * 20) * 200000); // 1jt to 5jt
        categories.PERABOTAN.push({ name: `${type} Minimalis Model ${i}`, price });
    }

    // MATERIAL (200 items)
    const matTypes = ['Semen', 'Batu Bata', 'Kayu', 'Besi Beton', 'Cat Tembok', 'Keramik', 'Genteng', 'Pipa PVC'];
    categories.MATERIAL = [];
    for(let i=1; i<=200; i++) {
        const type = matTypes[i % matTypes.length];
        const price = 50000 + (Math.floor(Math.random() * 100) * 5000); // 50k to 550k
        categories.MATERIAL.push({ name: `${type} Kualitas ${i%3 === 0 ? 'Premium' : 'Standar'} V${i}`, price });
    }

    // PERHIASAN (200 items)
    const perhTypes = ['Cincin', 'Kalung', 'Gelang', 'Anting', 'Jam Tangan', 'Bros'];
    const perhMats = ['Emas', 'Perak', 'Berlian', 'Platinum', 'Mutiara'];
    categories.PERHIASAN = [];
    for(let i=1; i<=200; i++) {
        const type = perhTypes[i % perhTypes.length];
        const mat = perhMats[i % perhMats.length];
        const price = 1000000 + (Math.floor(Math.random() * 100) * 500000); // 1jt to 51jt
        categories.PERHIASAN.push({ name: `${type} ${mat} Karat ${i}`, price });
    }

    // BAJU (200 items)
    const bajuTypes = ['Kemeja', 'Kaos', 'Jaket', 'Celana Jeans', 'Gaun', 'Sweater', 'Jas', 'Sepatu'];
    categories.BAJU = [];
    for(let i=1; i<=200; i++) {
        const type = bajuTypes[i % bajuTypes.length];
        const price = 100000 + (Math.floor(Math.random() * 20) * 50000); // 100k to 1.1M
        categories.BAJU.push({ name: `${type} Branded Edisi ${i}`, price });
    }

    // MAKANAN (200 items)
    const makTypes = ['Nasi Goreng', 'Mie Goreng', 'Sate', 'Soto', 'Bakso', 'Rendang', 'Ayam Bakar', 'Gado-gado'];
    categories.MAKANAN = [];
    for(let i=1; i<=200; i++) {
        const type = makTypes[i % makTypes.length];
        const price = 15000 + (Math.floor(Math.random() * 10) * 5000); // 15k to 65k
        categories.MAKANAN.push({ name: `${type} Spesial ${i}`, price, recipe: getRecipeForType(type) });
    }

    // MINUMAN (200 items)
    const minTypes = ['Es Teh', 'Kopi', 'Jus', 'Boba', 'Smoothie', 'Milkshake', 'Es Campur'];
    categories.MINUMAN = [];
    for(let i=1; i<=200; i++) {
        const type = minTypes[i % minTypes.length];
        const price = 5000 + (Math.floor(Math.random() * 10) * 3000); // 5k to 35k
        categories.MINUMAN.push({ name: `${type} Varian ${i}`, price, recipe: getRecipeForType(type) });
    }

    // GORENGAN (200 items)
    const gorTypes = ['Tahu Isi', 'Tempe Mendoan', 'Bakwan', 'Pisang Goreng', 'Cireng', 'Risoles'];
    categories.GORENGAN = [];
    for(let i=1; i<=200; i++) {
        const type = gorTypes[i % gorTypes.length];
        const price = 2000 + (Math.floor(Math.random() * 5) * 1000); // 2k to 7k
        categories.GORENGAN.push({ name: `${type} Premium ${i}`, price, recipe: getRecipeForType(type) });
    }

    // CEMILAN (200 items)
    const cemTypes = ['Keripik', 'Kacang', 'Popcorn', 'Makaroni', 'Basreng', 'Kuaci'];
    categories.CEMILAN = [];
    for(let i=1; i<=200; i++) {
        const type = cemTypes[i % cemTypes.length];
        const price = 10000 + (Math.floor(Math.random() * 10) * 2000); // 10k to 30k
        categories.CEMILAN.push({ name: `${type} Rasa ${i}`, price, recipe: getRecipeForType(type) });
    }

    // ROTI (200 items)
    const rotiTypes = ['Roti Tawar', 'Roti Manis', 'Croissant', 'Muffin', 'Bagel', 'Roti Bakar'];
    categories.ROTI = [];
    for(let i=1; i<=200; i++) {
        const type = rotiTypes[i % rotiTypes.length];
        const price = 15000 + (Math.floor(Math.random() * 10) * 3000); // 15k to 45k
        categories.ROTI.push({ name: `${type} Artisan ${i}`, price, recipe: getRecipeForType(type) });
    }

    // DESSERT (200 items)
    const desTypes = ['Pudding', 'Ice Cream', 'Gelato', 'Macaron', 'Waffle', 'Pancake'];
    categories.DESSERT = [];
    for(let i=1; i<=200; i++) {
        const type = desTypes[i % desTypes.length];
        const price = 25000 + (Math.floor(Math.random() * 10) * 5000); // 25k to 75k
        categories.DESSERT.push({ name: `${type} Delight ${i}`, price, recipe: getRecipeForType(type) });
    }

    // KUE (200 items)
    const kueTypes = ['Bolu', 'Brownies', 'Cheese Cake', 'Lapis Legit', 'Cupcake', 'Tart'];
    categories.KUE = [];
    for(let i=1; i<=200; i++) {
        const type = kueTypes[i % kueTypes.length];
        const price = 50000 + (Math.floor(Math.random() * 20) * 10000); // 50k to 250k
        categories.KUE.push({ name: `${type} Spesial ${i}`, price, recipe: getRecipeForType(type) });
    }

    // Generate RESEP items based on all consumables
    categories.RESEP = [];
    let resepId = 0;
    const allConsumables = [
        ...categories.MAKANAN, ...categories.MINUMAN, ...categories.GORENGAN,
        ...categories.CEMILAN, ...categories.ROTI, ...categories.DESSERT, ...categories.KUE
    ];
    
    allConsumables.forEach(item => {
        categories.RESEP.push({
            name: `Resep ${item.name}`,
            price: item.price * 2, // Resep is more expensive than the item itself
            recipe: item.recipe
        });
    });

    // Generate TypeScript code
    let tsCode = `// Auto-generated items

export interface ShopItem {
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

export const BAHAN_NAMES = ${JSON.stringify(BAHAN_NAMES)};
export const BAHAN_ITEMS: ShopItem[] = BAHAN_NAMES.map((name, i) => ({ id: \`bh_\${i}\`, name, type: 'bahan', price: 10000 + (i % 10) * 2000, hungerReduction: 0, unit: 'unit', cuisine: 'umum' }));

`;
    
    const generateArrayCode = (catName, items, type, hungerRed, cuisine, extraProps = '') => {
        let code = `export const ${catName}_ITEMS: ShopItem[] = [\n`;
        items.forEach((item, i) => {
            const recipeStr = item.recipe ? `, recipe: ${JSON.stringify(item.recipe)}` : '';
            let finalHungerRed = hungerRed;
            if (typeof hungerRed === 'function') {
                finalHungerRed = hungerRed(item.price);
            }
            code += `  { id: '${catName.toLowerCase().substring(0,2)}_${i}', name: "${item.name}", type: '${type}', price: ${item.price}, hungerReduction: ${finalHungerRed}, cuisine: '${cuisine}'${extraProps}${recipeStr} },\n`;
        });
        code += `];\n\n`;
        return code;
    };

    const calcHunger = (price) => Math.min(100, Math.max(2, Math.floor(price / 500)));

    tsCode += generateArrayCode('MASAKAN', categories.MAKANAN, 'makanan', calcHunger, 'indonesia', `, assetCategory: 'Konsumsi', isConsumable: true`);
    tsCode += generateArrayCode('MINUMAN', categories.MINUMAN, 'minuman', 50, 'umum', `, assetCategory: 'Konsumsi', isConsumable: true`);
    tsCode += generateArrayCode('GORENGAN', categories.GORENGAN, 'gorengan', calcHunger, 'indonesia', `, assetCategory: 'Konsumsi', isConsumable: true`);
    tsCode += generateArrayCode('CEMILAN', categories.CEMILAN, 'cemilan', calcHunger, 'umum', `, assetCategory: 'Konsumsi', isConsumable: true`);
    tsCode += generateArrayCode('ROTI', categories.ROTI, 'roti', calcHunger, 'umum', `, assetCategory: 'Konsumsi', isConsumable: true`);
    tsCode += generateArrayCode('DESSERT', categories.DESSERT, 'dessert', calcHunger, 'umum', `, assetCategory: 'Konsumsi', isConsumable: true`);
    tsCode += generateArrayCode('KUE', categories.KUE, 'kue', calcHunger, 'umum', `, assetCategory: 'Konsumsi', isConsumable: true`);
    tsCode += generateArrayCode('RESEP', categories.RESEP, 'resep', 0, 'umum', `, unit: 'lembar'`);
    tsCode += generateArrayCode('BAJU', categories.BAJU, 'baju', 0, 'umum');
    tsCode += generateArrayCode('MOBIL', categories.MOBIL, 'mobil', 0, 'umum', `, capacity: 5, capacityUnit: 'Liter', fuel: 5, maxFuel: 5, passengerCapacity: 4, unit: 'unit', assetCategory: 'Transportasi'`);
    tsCode += generateArrayCode('MOTOR', categories.MOTOR, 'motor', 0, 'umum', `, capacity: 3, capacityUnit: 'Liter', fuel: 3, maxFuel: 3, passengerCapacity: 2, unit: 'unit', assetCategory: 'Transportasi'`);
    tsCode += generateArrayCode('RUMAH', categories.RUMAH, 'rumah', 0, 'umum', `, rooms: 3, capacity: 4, usedCapacity: 0, capacityUnit: 'Orang', unit: 'unit', assetCategory: 'Properti'`);
    tsCode += generateArrayCode('PERHIASAN', categories.PERHIASAN, 'perhiasan', 0, 'umum');
    tsCode += generateArrayCode('PERABOTAN', categories.PERABOTAN, 'perabotan', 0, 'umum', `, capacity: 10, capacityUnit: 'item', unit: 'unit'`);
    tsCode += generateArrayCode('MATERIAL', categories.MATERIAL, 'material', 0, 'umum');
    tsCode += generateArrayCode('ELEKTRONIK', categories.ELEKTRONIK, 'elektronik', 0, 'umum', `, assetCategory: 'Elektronik', battery: 100, maxBattery: 100, dataQuota: 10000, maxDataQuota: 100000`);
    tsCode += generateArrayCode('BANGUNAN', categories.BANGUNAN, 'bangunan', 0, 'umum');
    tsCode += generateArrayCode('PROPERTI', categories.PROPERTI, 'properti', 0, 'umum', `, assetCategory: 'Properti', capacity: 10, usedCapacity: 0, capacityUnit: 'Orang', unit: 'unit'`);

    fs.writeFileSync('generated_items.ts', tsCode);
    console.log('Items generated successfully.');
}

generateItems();
