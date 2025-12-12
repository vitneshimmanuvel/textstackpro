import React, { useState } from 'react';
import { Package, Search, AlertTriangle, ArrowRight, Map } from 'lucide-react';

interface WarehouseSlot {
  id: string;
  lot: string;
  type: string;
  qty: number;
  daysInStock: number; // For FIFO analysis
}

const RACKS: WarehouseSlot[] = Array.from({ length: 20 }).map((_, i) => ({
  id: `A-${100 + i}`,
  lot: Math.random() > 0.3 ? `L-${202400 + i}` : 'EMPTY',
  type: Math.random() > 0.3 ? (Math.random() > 0.5 ? 'Cotton 40s' : 'Poly Blend') : '',
  qty: Math.random() > 0.3 ? Math.floor(Math.random() * 500 + 100) : 0,
  daysInStock: Math.floor(Math.random() * 60)
}));

export const Inventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const getSlotColor = (slot: WarehouseSlot) => {
    if (slot.lot === 'EMPTY') return 'bg-slate-100 border-slate-200';
    if (slot.daysInStock > 45) return 'bg-red-100 border-red-300'; // Aging alert
    return 'bg-blue-100 border-blue-300';
  };

  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Raw Material Inventory</h2>
          <p className="text-slate-500">Warehouse A - Live Map & FIFO Tracking</p>
        </div>
        <div className="flex gap-4 text-sm">
           <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-100 border border-blue-300 rounded"></div> Fresh Stock</div>
           <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-100 border border-red-300 rounded"></div> Aging (&gt;45 Days)</div>
           <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-100 border border-slate-200 rounded"></div> Empty Slot</div>
        </div>
      </header>

      {/* Warehouse Visual Map */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="font-bold mb-4 flex items-center gap-2"><Map size={18}/> Warehouse Rack View</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {RACKS.map(slot => (
            <div key={slot.id} className={`p-4 rounded-lg border-2 flex flex-col justify-between h-32 transition-all hover:shadow-md cursor-pointer ${getSlotColor(slot)}`}>
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs font-bold text-slate-500">{slot.id}</span>
                {slot.daysInStock > 45 && <AlertTriangle size={14} className="text-red-500"/>}
              </div>
              {slot.lot !== 'EMPTY' ? (
                <div>
                   <p className="font-bold text-slate-800 text-sm">{slot.type}</p>
                   <p className="text-xs text-slate-600">Lot: {slot.lot}</p>
                   <p className="text-xs font-mono mt-1">{slot.qty} kg</p>
                </div>
              ) : (
                <span className="text-xs text-slate-400 italic self-center">Available</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stock Aging Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
             <h3 className="font-bold text-slate-800">Stock Aging Report (FIFO Priority)</h3>
             <div className="relative">
                <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                <input 
                    type="text" 
                    placeholder="Search Lot..." 
                    className="pl-9 pr-4 py-2 border rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
        </div>
        <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
                <tr>
                    <th className="p-4">Slot</th>
                    <th className="p-4">Lot Number</th>
                    <th className="p-4">Material</th>
                    <th className="p-4">Quantity</th>
                    <th className="p-4">Age (Days)</th>
                    <th className="p-4">Action</th>
                </tr>
            </thead>
            <tbody>
                {RACKS.filter(r => r.lot !== 'EMPTY').sort((a,b) => b.daysInStock - a.daysInStock).map((row, idx) => (
                    <tr key={idx} className="border-b hover:bg-slate-50">
                        <td className="p-4 font-mono">{row.id}</td>
                        <td className="p-4">{row.lot}</td>
                        <td className="p-4">{row.type}</td>
                        <td className="p-4">{row.qty} kg</td>
                        <td className={`p-4 font-bold ${row.daysInStock > 45 ? 'text-red-600' : 'text-slate-700'}`}>
                            {row.daysInStock} Days
                        </td>
                        <td className="p-4">
                            <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-xs font-bold border border-blue-200 px-3 py-1 rounded bg-blue-50">
                                Issue to Prod <ArrowRight size={12} />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};
