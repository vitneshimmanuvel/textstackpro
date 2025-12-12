import React from 'react';

export const SystemInfo: React.FC = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12">
      
      <section>
        <h2 className="text-3xl font-bold text-slate-800 mb-6">Part 1: Pain Points Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-3">1. Procurement & Sourcing</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    <li>Coordination gaps leading to shipment delays.</li>
                    <li>Lot-wise shade variation causing rejections.</li>
                    <li>Lack of real-time visibility into supplier stock.</li>
                </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-3">2. Production Inefficiency</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    <li>Low loom efficiency visibility (Black box machines).</li>
                    <li>High wastage due to unlogged breakages.</li>
                    <li>Manual shift tracking leads to data errors.</li>
                </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-3">3. Quality & Job Work</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    <li>Manual slips for outsourcing = Material Loss.</li>
                    <li>Defects not digitally logged linked to machine ID.</li>
                    <li>No rejection analysis for root cause fix.</li>
                </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-3">4. Retail & Customer</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    <li>Disconnect between Factory Stock & POS.</li>
                    <li>Customers cannot verify authenticity.</li>
                    <li>Manual billing slows down sales.</li>
                </ul>
            </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-slate-800 mb-6">Part 4: Process Flow Diagram</h2>
        <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 overflow-x-auto">
            <div className="min-w-[800px] flex flex-col gap-4 text-center">
                {/* Flowchart Representation using Flexbox */}
                <div className="flex justify-between items-center gap-4">
                    <div className="p-4 bg-blue-100 rounded-lg border border-blue-300 w-40 font-bold text-sm">Procurement<br/>(Raw Material)</div>
                    <div className="text-slate-400">→</div>
                    <div className="p-4 bg-blue-100 rounded-lg border border-blue-300 w-40 font-bold text-sm">Warehouse<br/>(Inward & QC)</div>
                    <div className="text-slate-400">→</div>
                    <div className="p-4 bg-yellow-100 rounded-lg border border-yellow-300 w-40 font-bold text-sm">Production<br/>(Spin/Warp/Loom)</div>
                    <div className="text-slate-400">→</div>
                    <div className="p-4 bg-purple-100 rounded-lg border border-purple-300 w-40 font-bold text-sm">Job Work<br/>(Dyeing/Print)</div>
                </div>

                <div className="h-8 border-r-2 border-slate-300 self-end mr-[5.5rem] border-dashed"></div>

                <div className="flex justify-between items-center gap-4 flex-row-reverse">
                    <div className="p-4 bg-green-100 rounded-lg border border-green-300 w-40 font-bold text-sm">Retail / Customer<br/>(App & POS)</div>
                    <div className="text-slate-400">←</div>
                    <div className="p-4 bg-orange-100 rounded-lg border border-orange-300 w-40 font-bold text-sm">Distribution<br/>(Logistics)</div>
                    <div className="text-slate-400">←</div>
                    <div className="p-4 bg-slate-100 rounded-lg border border-slate-300 w-40 font-bold text-sm">Packing<br/>(QR Baling)</div>
                    <div className="text-slate-400">←</div>
                    <div className="p-4 bg-red-100 rounded-lg border border-red-300 w-40 font-bold text-sm">Quality Control<br/>(Final Check)</div>
                </div>
            </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-slate-800 mb-6">AI & IoT Architecture</h2>
        <div className="bg-slate-900 text-white p-8 rounded-xl">
            <h3 className="text-xl font-bold text-blue-400 mb-4">Core Technology Stack</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> <strong>Gemini 3 Pro:</strong> Complex Reasoning for CEO Strategy.</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> <strong>Gemini 2.5 Flash:</strong> High-speed Market Search & Vision Analysis.</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> <strong>Veo 3.1:</strong> Generative Video for Marketing.</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> <strong>IoT Sensors:</strong> RPM, Temp, Humidity data ingestion.</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> <strong>React 18:</strong> Responsive Frontend.</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-400 rounded-full"></span> <strong>Gemini TTS:</strong> Factory Floor Audio Alerts.</li>
            </ul>
        </div>
      </section>

    </div>
  );
};
