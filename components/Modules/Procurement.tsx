import React, { useState } from 'react';
import { Search, TrendingUp, DollarSign, Truck, AlertTriangle, FileText, Package, Layers } from 'lucide-react';
import { searchMarketData } from '../../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { YarnStock } from '../../types';

const data = [
  { name: 'Supplier A', quality: 95, delivery: 90, cost: 80 },
  { name: 'Supplier B', quality: 85, delivery: 95, cost: 75 },
  { name: 'Supplier C', quality: 88, delivery: 80, cost: 90 },
];

const MOCK_YARN_STOCK: YarnStock[] = [
  { lotNo: 'L-2024-001', type: 'Cotton 40s Combed', quantity: 1250, supplier: 'Global Yarns Ltd', inwardDate: '2023-10-15' },
  { lotNo: 'L-2024-005', type: 'Polyester 80 Denier', quantity: 450, supplier: 'TexSpin Corp', inwardDate: '2023-10-20' },
  { lotNo: 'L-2024-008', type: 'Viscose Rayon', quantity: 2100, supplier: 'Global Yarns Ltd', inwardDate: '2023-10-22' },
  { lotNo: 'L-2024-012', type: 'Linen Blend', quantity: 800, supplier: 'EcoFabrics', inwardDate: '2023-10-25' },
];

export const Procurement: React.FC = () => {
  const [marketAnalysis, setMarketAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'orders' | 'yarn'>('orders');

  const handleMarketCheck = async () => {
    setLoading(true);
    try {
      const result = await searchMarketData("Current global cotton yarn price trends and forecast for next month");
      setMarketAnalysis(result.text);
    } catch (e) {
      console.error(e);
      setMarketAnalysis("Failed to fetch market data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Procurement & Sourcing</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <FileText size={18} /> New Purchase Order
        </button>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg"><DollarSign size={20} /></div>
            <div>
              <p className="text-sm text-slate-500">Yarn Price Index</p>
              <p className="text-xl font-bold">$4.20 / kg</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Truck size={20} /></div>
            <div>
              <p className="text-sm text-slate-500">Pending Inward</p>
              <p className="text-xl font-bold">12 Lots</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 text-red-600 rounded-lg"><AlertTriangle size={20} /></div>
            <div>
              <p className="text-sm text-slate-500">Recent Rejections</p>
              <p className="text-xl font-bold">2.5%</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><TrendingUp size={20} /></div>
            <div>
              <p className="text-sm text-slate-500">Active Contracts</p>
              <p className="text-xl font-bold">8</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Supplier Performance Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold mb-4">Supplier Performance Scorecard</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="quality" fill="#3b82f6" name="Quality Score" />
                <Bar dataKey="delivery" fill="#10b981" name="Delivery Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Market Analysis */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <span className="text-purple-600">✨</span> Market Intelligence
            </h3>
            <button 
              onClick={handleMarketCheck} 
              disabled={loading}
              className="text-sm text-blue-600 hover:underline flex items-center gap-1"
            >
              {loading ? 'Analyzing...' : 'Refresh Data'} <Search size={14} />
            </button>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg h-64 overflow-y-auto text-sm text-slate-700 leading-relaxed">
            {marketAnalysis ? (
              <div dangerouslySetInnerHTML={{ __html: marketAnalysis.replace(/\n/g, '<br/>') }} />
            ) : (
              <p className="text-slate-400 italic text-center mt-10">
                Click refresh to use Gemini Search Grounding to analyze current raw material trends.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Records Section with Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="flex border-b border-slate-100">
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-4 font-semibold text-sm flex items-center gap-2 ${activeTab === 'orders' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <FileText size={16} /> Purchase Orders
          </button>
          <button 
            onClick={() => setActiveTab('yarn')}
            className={`px-6 py-4 font-semibold text-sm flex items-center gap-2 ${activeTab === 'yarn' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Layers size={16} /> Yarn Lot Master
          </button>
        </div>

        {activeTab === 'orders' ? (
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
                <tr>
                    <th className="p-4">PO #</th>
                    <th className="p-4">Supplier</th>
                    <th className="p-4">Item</th>
                    <th className="p-4">Quantity</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 font-mono">PO-2024-001</td>
                    <td className="p-4">Global Yarns Ltd</td>
                    <td className="p-4">Cotton 40s Combed</td>
                    <td className="p-4">5000 kg</td>
                    <td className="p-4"><span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">Pending</span></td>
                    <td className="p-4 text-blue-600 cursor-pointer">Track</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 font-mono">PO-2024-002</td>
                    <td className="p-4">TexSpin Corp</td>
                    <td className="p-4">Polyester 80 Denier</td>
                    <td className="p-4">2000 kg</td>
                    <td className="p-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">Received</span></td>
                    <td className="p-4 text-blue-600 cursor-pointer">QC Report</td>
                </tr>
            </tbody>
         </table>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
                <tr>
                    <th className="p-4">Lot #</th>
                    <th className="p-4">Yarn Type</th>
                    <th className="p-4">Supplier</th>
                    <th className="p-4">Inward Date</th>
                    <th className="p-4">Quantity (kg)</th>
                    <th className="p-4">Status</th>
                </tr>
            </thead>
            <tbody>
              {MOCK_YARN_STOCK.map((stock, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 font-mono font-medium text-slate-700">{stock.lotNo}</td>
                    <td className="p-4">{stock.type}</td>
                    <td className="p-4 text-slate-600">{stock.supplier}</td>
                    <td className="p-4 text-slate-500">{stock.inwardDate}</td>
                    <td className="p-4 font-bold">{stock.quantity.toLocaleString()} kg</td>
                    <td className="p-4">
                      {stock.quantity < 500 ? (
                         <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs flex items-center w-fit gap-1">
                           <AlertTriangle size={12}/> Low Stock
                         </span>
                      ) : (
                         <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center w-fit gap-1">
                           <Package size={12}/> In Stock
                         </span>
                      )}
                    </td>
                </tr>
              ))}
            </tbody>
         </table>
        )}
      </div>
    </div>
  );
};
