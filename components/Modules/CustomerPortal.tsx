import React, { useState } from 'react';
import { generateDesignImage, generatePromoVideo } from '../../services/geminiService';
import { Sparkles, Video, ShoppingBag, Truck } from 'lucide-react';

export const CustomerPortal: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [videoLoading, setVideoLoading] = useState(false);

  const handleDesign = async () => {
    if(!prompt) return;
    setLoading(true);
    try {
        // Using paid feature for high quality design
        const img = await generateDesignImage(`Textile pattern design: ${prompt}, high quality fabric texture, 4k`, "1K");
        setGeneratedImage(img);
    } catch (e) {
        console.error(e);
        alert("Failed to generate design. Ensure API key is set.");
    } finally {
        setLoading(false);
    }
  };

  const handleVideoGen = async () => {
     setVideoLoading(true);
     try {
        const videoUrl = await generatePromoVideo("Cinematic slow motion shot of silk fabric waving in the wind, golden hour lighting, 4k");
        setGeneratedVideo(videoUrl);
     } catch (e) {
         console.error(e);
         // Fallback for demo if key fails or takes too long
         alert("Video generation requires a valid Paid API Key.");
     } finally {
         setVideoLoading(false);
     }
  }

  return (
    <div className="p-6 space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold text-slate-900">TexTrackPro Customer Experience</h1>
        <p className="text-slate-500">Trace your product or design your own.</p>
      </header>

      {/* Traceability Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Truck className="text-blue-600"/> Product Journey Traceability</h3>
        <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200"></div>
            <div className="space-y-8 relative pl-10">
                <div className="relative">
                    <div className="absolute -left-[2.85rem] bg-green-500 w-6 h-6 rounded-full border-4 border-white shadow-sm"></div>
                    <h4 className="font-bold text-slate-800">Cotton Sourced</h4>
                    <p className="text-sm text-slate-500">Farm: Gujarat Organic Co-op | Date: Oct 12</p>
                </div>
                <div className="relative">
                    <div className="absolute -left-[2.85rem] bg-green-500 w-6 h-6 rounded-full border-4 border-white shadow-sm"></div>
                    <h4 className="font-bold text-slate-800">Spinning & Dyeing</h4>
                    <p className="text-sm text-slate-500">Unit: TexTrack Facility A | Batch: Y-902</p>
                </div>
                <div className="relative">
                    <div className="absolute -left-[2.85rem] bg-blue-500 w-6 h-6 rounded-full border-4 border-white shadow-sm animate-pulse"></div>
                    <h4 className="font-bold text-slate-800">Quality Check Passed</h4>
                    <p className="text-sm text-slate-500">AI Verified | 99.8% Defect Free</p>
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Design Studio */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="text-purple-600"/> Custom Fabric Design Studio
            </h3>
            <p className="text-sm text-slate-500 mb-4">Describe a pattern and our AI will generate a preview sample.</p>
            
            <div className="flex gap-2 mb-4">
                <input 
                    type="text" 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="E.g., Blue floral pattern on white linen..."
                    className="flex-1 border p-2 rounded-lg"
                />
                <button 
                    onClick={handleDesign}
                    disabled={loading}
                    className="bg-purple-600 text-white px-4 rounded-lg hover:bg-purple-700 disabled:opacity-50"
                >
                    {loading ? 'Generating...' : 'Design'}
                </button>
            </div>

            <div className="bg-slate-100 h-64 rounded-lg flex items-center justify-center overflow-hidden">
                {generatedImage ? (
                    <img src={generatedImage} alt="Design" className="w-full h-full object-cover" />
                ) : (
                    <span className="text-slate-400">Preview Area</span>
                )}
            </div>
          </div>

          {/* Video Experience */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Video className="text-pink-600"/> Immersive Product Video
            </h3>
            <p className="text-sm text-slate-500 mb-4">See the fabric flow in real-time (Powered by Veo).</p>
            
            <button 
                onClick={handleVideoGen}
                disabled={videoLoading}
                className="w-full mb-4 bg-pink-100 text-pink-700 py-2 rounded-lg hover:bg-pink-200 transition-colors"
            >
                {videoLoading ? 'Rendering Video (This takes time)...' : 'Generate Promo Video'}
            </button>

            <div className="bg-black h-64 rounded-lg flex items-center justify-center overflow-hidden">
                {generatedVideo ? (
                    <video src={generatedVideo} controls autoPlay loop className="w-full h-full object-contain" />
                ) : (
                    <span className="text-slate-500">Video Player</span>
                )}
            </div>
          </div>
      </div>
    </div>
  );
};
