import React, { useState } from 'react';
import { generateThinkingAnalysis } from '../../services/geminiService';
import { BrainCircuit, TrendingUp, Users, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const salesData = [
  { name: 'Mon', sales: 4000, profit: 2400 },
  { name: 'Tue', sales: 3000, profit: 1398 },
  { name: 'Wed', sales: 2000, profit: 9800 },
  { name: 'Thu', sales: 2780, profit: 3908 },
  { name: 'Fri', sales: 1890, profit: 4800 },
  { name: 'Sat', sales: 2390, profit: 3800 },
  { name: 'Sun', sales: 3490, profit: 4300 },
];

export const CEODashboard: React.FC = () => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateReport = async () => {
    setLoading(true);
    try {
        const prompt = `
        Act as a Textile Industry CEO Consultant.
        Analyze this weekly data summary:
        - Sales spiked on Wednesday ($9800 profit) but dropped Friday ($1890).
        - Production efficiency is at 88% (Target 95%).
        - Raw material costs increased by 5% this week.
        
        Provide a strategic execution plan to optimize next week's operations. Use deep reasoning.
        `;
        const result = await generateThinkingAnalysis(prompt);
        setInsight(result);
    } catch (e) {
        console.error(e);
        setInsight("Analysis failed.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
       <header>
        <h2 className="text-2xl font-bold text-slate-800">Executive Overview</h2>
        <p className="text-slate-500">Welcome back, Director.</p>
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
            <p className="text-slate-500 text-sm uppercase font-bold">Total Revenue</p>
            <h3 className="text-3xl font-bold mt-1">$42,500</h3>
            <span className="text-green-500 text-sm font-semibold flex items-center">
                <TrendingUp size={14} className="mr-1"/> +12.5%
            </span>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-purple-500">
            <p className="text-slate-500 text-sm uppercase font-bold">Production Vol</p>
            <h3 className="text-3xl font-bold mt-1">12,400 m</h3>
            <span className="text-slate-500 text-sm">Target: 15,000m</span>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500">
            <p className="text-slate-500 text-sm uppercase font-bold">Active Workers</p>
            <h3 className="text-3xl font-bold mt-1">142</h3>
            <span className="text-sm text-slate-500 flex items-center gap-1">
                <Users size={14}/> 9 Absent
            </span>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500">
            <p className="text-slate-500 text-sm uppercase font-bold">Critical Alerts</p>
            <h3 className="text-3xl font-bold mt-1">3</h3>
            <span className="text-red-500 text-sm font-semibold flex items-center">
                <AlertTriangle size={14} className="mr-1"/> Immediate Action
            </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-lg mb-4">Financial Performance (Live)</h3>
            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={salesData}>
                        <defs>
                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <CartesianGrid strokeDasharray="3 3" />
                        <Tooltip />
                        <Area type="monotone" dataKey="sales" stroke="#8884d8" fillOpacity={1} fill="url(#colorSales)" />
                        <Area type="monotone" dataKey="profit" stroke="#82ca9d" fillOpacity={1} fill="#82ca9d" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* AI Strategic Advisor */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-xl shadow-lg flex flex-col">
            <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-500 p-2 rounded-lg">
                    <BrainCircuit size={24} className="text-white" />
                </div>
                <div>
                    <h3 className="font-bold text-lg">AI Strategic Advisor</h3>
                    <p className="text-xs text-blue-200">Powered by Gemini 2.5 Pro (Thinking)</p>
                </div>
            </div>
            
            <div className="flex-1 bg-white/10 rounded-lg p-4 text-sm leading-relaxed overflow-y-auto mb-4 border border-white/10">
                {insight ? (
                    <div className="markdown" dangerouslySetInnerHTML={{ __html: insight.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') }} />
                ) : (
                    <p className="opacity-60 italic">
                        Generate a deep-dive analysis of current factory parameters, financial trends, and global market positioning...
                    </p>
                )}
            </div>

            <button 
                onClick={generateReport}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50"
            >
                {loading ? 'Thinking (Budget: 16k tokens)...' : 'Generate Executive Report'}
            </button>
        </div>
      </div>
    </div>
  );
};
