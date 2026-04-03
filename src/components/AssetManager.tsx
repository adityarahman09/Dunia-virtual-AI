import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { Building, Monitor, Armchair, Hammer, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const assetData = [
  { name: 'Bangunan & Material', value: 1200000000, color: '#3b82f6', icon: Hammer },
  { name: 'Perabotan', value: 350000000, color: '#f59e0b', icon: Armchair },
  { name: 'Elektronik & Smart Home', value: 250000000, color: '#10b981', icon: Monitor },
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
};

const totalValue = assetData.reduce((sum, item) => sum + item.value, 0);

export default function AssetManager() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Manajemen Aset Properti</h2>
          <p className="text-slate-500">Lacak siklus dan nilai keseluruhan properti Anda.</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-200">
          + Tambah Aset
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-white/10 rounded-lg">
              <Building className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="font-medium text-slate-300">Total Nilai Properti</h3>
          </div>
          <div className="text-3xl font-bold mb-2">{formatCurrency(totalValue)}</div>
          <div className="flex items-center gap-1 text-sm text-emerald-400">
            <TrendingUp className="w-4 h-4" />
            <span>+5.2% dari tahun lalu</span>
          </div>
        </div>

        <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center gap-8">
          <div className="h-40 w-40 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assetData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {assetData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            {assetData.map((item) => (
              <div key={item.name} className="flex items-start gap-3">
                <div className="p-2 rounded-lg mt-1" style={{ backgroundColor: `${item.color}20` }}>
                  <item.icon className="w-4 h-4" style={{ color: item.color }} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium">{item.name}</div>
                  <div className="font-bold text-slate-800">{formatCurrency(item.value)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Asset List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-800">Daftar Inventaris Detail</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Nama Item</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Tanggal Akuisisi</th>
                <th className="px-6 py-4">Kondisi</th>
                <th className="px-6 py-4 text-right">Nilai Estimasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'Struktur Utama Rumah (Bata Merah & Beton)', cat: 'Bangunan & Material', date: '12 Jan 2020', condition: 'Sangat Baik', value: 850000000 },
                { name: 'Sistem Panel Surya 5kWp', cat: 'Elektronik & Smart Home', date: '05 Mar 2023', condition: 'Sangat Baik', value: 750000000 },
                { name: 'Set Kitchen Cabinet (Kayu Jati Recycled)', cat: 'Perabotan', date: '20 Feb 2021', condition: 'Baik', value: 45000000 },
                { name: 'Smart AC Inverter 1.5 PK', cat: 'Elektronik & Smart Home', date: '10 Nov 2023', condition: 'Baru', value: 8500000 },
                { name: 'Sofa Bed Multifungsi Ruang Keluarga', cat: 'Perabotan', date: '15 Ags 2022', condition: 'Baik', value: 12000000 },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-800">{row.name}</td>
                  <td className="px-6 py-4 text-slate-500">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      {row.cat}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{row.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      row.condition === 'Baru' || row.condition === 'Sangat Baik' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {row.condition}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-slate-800">{formatCurrency(row.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
