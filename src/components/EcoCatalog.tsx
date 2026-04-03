import React, { useState } from 'react';
import { Leaf, Maximize, Filter, Search, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

const products = [
  {
    id: 1,
    name: 'Sofa Bed Minimalis',
    category: 'Perabotan',
    tags: ['Multifungsi', 'Efisiensi Ruang'],
    price: 'Rp 4.500.000',
    image: 'https://picsum.photos/seed/sofa/400/300',
    description: 'Sofa yang dapat diubah menjadi tempat tidur, dilengkapi laci penyimpanan tersembunyi di bagian bawah.'
  },
  {
    id: 2,
    name: 'Lantai Bambu Premium',
    category: 'Material',
    tags: ['Eco-Friendly', 'Renewable'],
    price: 'Rp 250.000 / m²',
    image: 'https://picsum.photos/seed/bamboo/400/300',
    description: 'Material lantai ramah lingkungan dari bambu pilihan. Lebih kuat dari kayu solid dan cepat diperbarui.'
  },
  {
    id: 3,
    name: 'Meja Lipat Dinding',
    category: 'Perabotan',
    tags: ['Multifungsi', 'Efisiensi Ruang'],
    price: 'Rp 850.000',
    image: 'https://picsum.photos/seed/desk/400/300',
    description: 'Meja kerja yang dapat dilipat rata ke dinding saat tidak digunakan. Cocok untuk apartemen studio.'
  },
  {
    id: 4,
    name: 'Cat Tembok Zero VOC',
    category: 'Material',
    tags: ['Eco-Friendly', 'Non-Toxic'],
    price: 'Rp 1.200.000 / pail',
    image: 'https://picsum.photos/seed/paint/400/300',
    description: 'Cat interior tanpa kandungan Volatile Organic Compounds. Aman untuk pernapasan dan ramah lingkungan.'
  },
  {
    id: 5,
    name: 'Smart LED Bulb RGB',
    category: 'Elektronik',
    tags: ['Smart Home', 'Energy Saving'],
    price: 'Rp 150.000',
    image: 'https://picsum.photos/seed/bulb/400/300',
    description: 'Lampu pintar hemat energi yang dapat dikontrol via WiFi. Tahan hingga 25.000 jam.'
  },
  {
    id: 6,
    name: 'Panel Surya Portabel',
    category: 'Elektronik',
    tags: ['Eco-Friendly', 'Renewable Energy'],
    price: 'Rp 3.500.000',
    image: 'https://picsum.photos/seed/solar/400/300',
    description: 'Sistem panel surya mini untuk menyuplai daya elektronik dasar di rumah.'
  }
];

export default function EcoCatalog() {
  const [filter, setFilter] = useState('Semua');
  const categories = ['Semua', 'Perabotan', 'Material', 'Elektronik'];

  const filteredProducts = filter === 'Semua' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Katalog Eco & Multifungsi</h2>
          <p className="text-slate-500">Temukan material ramah lingkungan dan perabotan hemat ruang.</p>
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari produk..." 
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              filter === cat 
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg transition-all group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                {product.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold text-emerald-700 rounded-md flex items-center gap-1 shadow-sm">
                    {tag.includes('Eco') || tag.includes('Renewable') ? <Leaf className="w-3 h-3" /> : <Maximize className="w-3 h-3" />}
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-5">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{product.category}</div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{product.name}</h3>
              <p className="text-sm text-slate-500 mb-4 line-clamp-2">{product.description}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-lg font-bold text-emerald-600">{product.price}</span>
                <button className="p-2 bg-slate-100 text-slate-700 rounded-xl hover:bg-emerald-600 hover:text-white transition-colors">
                  <ShoppingCart className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
