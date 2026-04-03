import React, { useState } from 'react';
import { Lightbulb, Thermometer, Lock, Power, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const energyData = [
  { time: '00:00', kwh: 0.5 },
  { time: '04:00', kwh: 0.3 },
  { time: '08:00', kwh: 1.2 },
  { time: '12:00', kwh: 1.8 },
  { time: '16:00', kwh: 1.5 },
  { time: '20:00', kwh: 2.5 },
  { time: '24:00', kwh: 0.8 },
];

export default function SmartHome() {
  const [devices, setDevices] = useState([
    { id: 1, name: 'Lampu Ruang Tamu', type: 'light', status: true, icon: Lightbulb, color: 'text-amber-500', bg: 'bg-amber-100' },
    { id: 2, name: 'AC Kamar Utama', type: 'ac', status: false, icon: Thermometer, color: 'text-blue-500', bg: 'bg-blue-100', temp: 22 },
    { id: 3, name: 'Smart Lock Pintu Depan', type: 'lock', status: true, icon: Lock, color: 'text-emerald-500', bg: 'bg-emerald-100' },
    { id: 4, name: 'Lampu Teras', type: 'light', status: false, icon: Lightbulb, color: 'text-amber-500', bg: 'bg-amber-100' },
  ]);

  const toggleDevice = (id: number) => {
    setDevices(devices.map(d => d.id === id ? { ...d, status: !d.status } : d));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Dashboard Smart Home</h2>
          <p className="text-slate-500">Kontrol perangkat elektronik dan pantau penggunaan energi.</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100">
          <Zap className="w-5 h-5 text-emerald-600" />
          <span className="font-medium text-emerald-800">Status: Optimal</span>
        </div>
      </div>

      {/* Devices Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {devices.map((device) => (
          <div key={device.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${device.status ? device.bg : 'bg-slate-100'}`}>
                <device.icon className={`w-6 h-6 ${device.status ? device.color : 'text-slate-400'}`} />
              </div>
              <button 
                onClick={() => toggleDevice(device.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${device.status ? 'bg-emerald-500' : 'bg-slate-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${device.status ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <h3 className="font-semibold text-slate-800">{device.name}</h3>
            <p className="text-sm text-slate-500 mt-1">
              {device.status ? 'Menyala' : 'Mati'} 
              {device.type === 'ac' && device.status && ` • ${device.temp}°C`}
              {device.type === 'lock' && ` • ${device.status ? 'Terkunci' : 'Terbuka'}`}
            </p>
          </div>
        ))}
      </div>

      {/* Energy Chart */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-slate-800">Penggunaan Energi Hari Ini</h3>
          <p className="text-sm text-slate-500">Total konsumsi listrik dalam kWh</p>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={energyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '3 3' }}
              />
              <Line type="monotone" dataKey="kwh" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
