import React, { useState } from 'react';
import { MapPin, Search, Truck, Navigation, Clock } from 'lucide-react';
import { findNearbyLogistics } from '../../services/geminiService';

const LIVE_FLEET = [
    { id: 'V-101', driver: 'Rajesh Kumar', destination: 'Mumbai Central', status: 'Moving', lat: 19.0760, lng: 72.8777, eta: '2h 15m' },
    { id: 'V-104', driver: 'Amit Singh', destination: 'Ahmedabad Warehouse', status: 'Stopped', lat: 23.0225, lng: 72.5714, eta: 'Delayed' },
    { id: 'V-108', driver: 'John Doe', destination: 'Port of Surat', status: 'Moving', lat: 21.1702, lng: 72.8311, eta: '45m' },
];

export const Distribution: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
        // Mock San Francisco coordinates for demo search, in real app use fleet lat/lng
        const { sources } = await findNearbyLogistics(`Find freight transporters and textile distributors near San Francisco: ${query}`, 37.7749, -122.4194);
        setResults(sources || []);
    } catch (e) {
        console.error(e);
        alert("Maps Grounding failed");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
       <header className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-slate-800">Distribution & Logistics</h2>
            <p className="text-slate-500">Live Fleet Tracking & Route Optimization</p>
        </div>
        <div className="flex gap-2">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> 2 Vehicles Moving</span>
            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold flex items-center gap-1"><span className="w-2 h-2 bg-red-500 rounded-full"></span> 1 Delayed</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Fleet Dashboard */}
        <div className="lg:col-span-2 space-y-6">
             {/* Map Placeholder */}
            <div className="bg-slate-200 rounded-xl h-[400px] flex items-center justify-center relative overflow-hidden border border-slate-300 shadow-inner group">
                <div className="absolute inset-0 opacity-40 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center"></div>
                
                {/* Simulated Pins */}
                <div className="absolute top-1/2 left-1/3 animate-bounce">
                    <MapPin className="text-blue-600 drop-shadow-lg" size={32} fill="currentColor"/>
                </div>
                <div className="absolute top-1/3 right-1/4">
                    <MapPin className="text-red-600 drop-shadow-lg" size={32} fill="currentColor"/>
                </div>

                <div className="z-10 text-center bg-white/80 backdrop-blur px-6 py-4 rounded-xl shadow-lg">
                    <Navigation size={32} className="mx-auto text-blue-600 mb-2" />
                    <p className="text-slate-800 font-bold">Live GPS Tracking Active</p>
                    <p className="text-xs text-slate-500">Visualizing fleet positions in real-time</p>
                </div>
            </div>

            {/* Fleet Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100 font-bold">Active Fleet Status</div>
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="p-4">Vehicle ID</th>
                            <th className="p-4">Driver</th>
                            <th className="p-4">Destination</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">ETA</th>
                        </tr>
                    </thead>
                    <tbody>
                        {LIVE_FLEET.map(v => (
                            <tr key={v.id} className="border-b border-slate-100">
                                <td className="p-4 font-bold">{v.id}</td>
                                <td className="p-4">{v.driver}</td>
                                <td className="p-4">{v.destination}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${v.status === 'Moving' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                        {v.status}
                                    </span>
                                </td>
                                <td className="p-4 flex items-center gap-1 font-mono">
                                    <Clock size={14} className="text-slate-400"/> {v.eta}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        {/* Logistics Search Panel */}
        <div className="space-y-4">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="font-bold mb-4 flex items-center gap-2"><Search size={18}/> Logistics Partner Search</h3>
                <p className="text-xs text-slate-500 mb-4">Powered by Gemini + Google Maps Grounding</p>
                
                <div className="space-y-3">
                    <input 
                        type="text" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="E.g., Warehouses in Surat..."
                        className="w-full p-3 border border-slate-300 rounded-lg text-sm"
                    />
                    <button 
                        onClick={handleSearch}
                        disabled={loading}
                        className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium disabled:opacity-50"
                    >
                        {loading ? 'Searching...' : 'Find Partners'}
                    </button>
                </div>
            </div>

            <div className="space-y-3 h-[400px] overflow-y-auto">
                {results.length > 0 ? (
                    results.map((item, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer text-sm">
                            <h4 className="font-bold text-slate-800">{item.maps?.title}</h4>
                            <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.maps?.address}</p>
                            <div className="mt-2 text-xs font-bold text-blue-600">View on Map &rarr;</div>
                        </div>
                    ))
                ) : (
                    <div className="text-center text-slate-400 mt-10">
                        <Truck className="mx-auto mb-2 opacity-50"/>
                        <p className="text-xs">No results yet</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};
