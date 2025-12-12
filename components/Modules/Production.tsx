import React, { useState, useEffect } from 'react';
import { Activity, Thermometer, Volume2, AlertOctagon, RefreshCcw } from 'lucide-react';
import { Loom } from '../../types';
import { generateAnnouncement } from '../../services/geminiService';

const MOCK_LOOMS: Loom[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `L-${101 + i}`,
  name: `Loom ${101 + i}`,
  rpm: Math.floor(Math.random() * (600 - 550) + 550),
  efficiency: Math.floor(Math.random() * (98 - 85) + 85),
  status: Math.random() > 0.8 ? 'STOPPED' : 'RUNNING',
  currentFabric: 'Cotton Voile 60x60',
  temperature: Math.floor(Math.random() * (45 - 30) + 30),
  lastStopReason: Math.random() > 0.8 ? 'Warp Break' : undefined
}));

export const Production: React.FC = () => {
  const [looms, setLooms] = useState<Loom[]>(MOCK_LOOMS);
  const [announcement, setAnnouncement] = useState<string>('');
  const [audioSrc, setAudioSrc] = useState<string | null>(null);

  // Simulate IoT Data Stream
  useEffect(() => {
    const interval = setInterval(() => {
      setLooms(prev => prev.map(l => ({
        ...l,
        rpm: l.status === 'RUNNING' ? Math.floor(Math.random() * (600 - 550) + 550) : 0,
        temperature: l.status === 'RUNNING' ? Math.min(l.temperature + 0.1, 50) : Math.max(l.temperature - 0.1, 30)
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleAnnounce = async (loom: Loom) => {
    const text = `Attention floor supervisor. ${loom.name} has stopped due to ${loom.lastStopReason || 'unknown error'}. Temperature is ${loom.temperature.toFixed(1)} degrees.`;
    setAnnouncement('Generating audio...');
    try {
      const src = await generateAnnouncement(text);
      if (src) {
        setAudioSrc(src);
        const audio = new Audio(src);
        audio.play();
        setAnnouncement('Announcement playing...');
      }
    } catch (e) {
        console.error(e);
        setAnnouncement('TTS Failed');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-slate-800">Production Floor - Live Monitoring</h2>
           <p className="text-slate-500 text-sm">Real-time IoT Sensor Data Feed</p>
        </div>
        <div className="flex items-center gap-4">
            {audioSrc && <span className="text-xs text-green-600 animate-pulse">Audio Active</span>}
            <div className="bg-white px-4 py-2 rounded-lg border flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">System Online</span>
            </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {looms.map(loom => (
          <div key={loom.id} className={`relative p-4 rounded-xl border-2 transition-all ${
            loom.status === 'RUNNING' 
              ? 'bg-white border-slate-200' 
              : 'bg-red-50 border-red-200 shadow-md'
          }`}>
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg">{loom.name}</h3>
              <span className={`px-2 py-1 rounded text-xs font-bold ${
                loom.status === 'RUNNING' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {loom.status}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 flex items-center gap-1"><RefreshCcw size={14}/> RPM</span>
                <span className="font-mono font-semibold">{loom.rpm}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 flex items-center gap-1"><Activity size={14}/> Efficiency</span>
                <span className="font-mono font-semibold text-blue-600">{loom.efficiency}%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 flex items-center gap-1"><Thermometer size={14}/> Temp</span>
                <span className={`font-mono font-semibold ${loom.temperature > 45 ? 'text-red-500' : 'text-slate-700'}`}>
                    {loom.temperature.toFixed(1)}°C
                </span>
              </div>
            </div>

            {loom.status === 'STOPPED' && (
               <div className="mt-4 pt-3 border-t border-red-100">
                  <p className="text-xs text-red-600 mb-2 font-semibold flex items-center gap-1">
                    <AlertOctagon size={12} /> {loom.lastStopReason}
                  </p>
                  <button 
                    onClick={() => handleAnnounce(loom)}
                    className="w-full py-1.5 bg-red-100 hover:bg-red-200 text-red-700 rounded text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <Volume2 size={14} /> Announce Alert (TTS)
                  </button>
               </div>
            )}
            
            {/* IoT Visual Indicator */}
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-slate-300">
                 <div className={`w-full h-full rounded-full ${loom.status === 'RUNNING' ? 'bg-green-400 animate-ping' : 'bg-red-400'}`}></div>
            </div>
          </div>
        ))}
      </div>
      
      {announcement && (
        <div className="fixed bottom-6 right-6 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm shadow-lg z-50">
            {announcement}
        </div>
      )}
    </div>
  );
};
