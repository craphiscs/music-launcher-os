import { useState, useEffect } from 'react';
import { Image as ImageIcon, CheckCircle2, X, Download, ZoomIn, Bot, Copy, Check, Sparkles } from 'lucide-react';
import { renderAsset } from '../utils/assetRenderer';
import { ERHART_SCRIPTS } from '../utils/launchData';

export default function AssetGenerator({ files, brief }) {
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [renderedAssets, setRenderedAssets] = useState({});
  const [copied, setCopied] = useState(null);
  const hasCover = !!files.cover?.url;

  useEffect(() => {
    if (hasCover && brief.artist && brief.single) {
      const types = ['post', 'story', 'thumbnail'];
      types.forEach(async (type) => {
        const dataUrl = await renderAsset(type, files.cover.url, brief.artist, brief.single);
        setRenderedAssets(prev => ({ ...prev, [type]: dataUrl }));
      });
    }
  }, [hasCover, brief.artist, brief.single, files.cover]);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const scripts = [
    { id: 'sc1', title: 'Ninja Pitch (Booking)', text: ERHART_SCRIPTS.ninja_pitch },
    { id: 'sc2', title: 'Ayuda Gratuita (Captación)', text: ERHART_SCRIPTS.free_help.replace('[Nicho]', brief.mood || 'tu nicho').replace('[Resultado]', 'crecimiento real').replace('[Dolor]', 'perder dinero') }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Módulo Ghostwriter: The Closer */}
      <div className="bg-muted/30 border border-border p-6 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Bot className="w-32 h-32" />
        </div>
        <h2 className="text-xl font-black mb-6 flex items-center gap-2 text-violet">
           <Bot className="w-6 h-6" /> Agente Ghostwriter: The Closer
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scripts.map(s => (
            <div key={s.id} className="bg-background border border-border p-5 rounded-xl relative group hover:border-violet/50 transition-all">
              <p className="text-[10px] font-black text-violet mb-3 uppercase tracking-widest">{s.title}</p>
              <p className="text-xs text-foreground/80 leading-relaxed italic">"{s.text}"</p>
              <button 
                onClick={() => handleCopy(s.id, s.text)}
                className="absolute top-4 right-4 p-2 bg-muted rounded-md hover:bg-violet hover:text-white transition-all"
              >
                {copied === s.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Motor de Assets Canvas */}
      <div className="bg-muted/30 border border-border p-6 rounded-2xl">
        <h2 className="text-xl font-black mb-6 flex items-center justify-between text-neon">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6" /> Pack de Lanzamiento Dinámico
          </div>
        </h2>

        {!hasCover ? (
          <div className="h-[260px] flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-xl bg-background/50">
            <ImageIcon className="w-10 h-10 mb-3 opacity-20" />
            <p className="text-xs font-bold uppercase tracking-widest">Sube la portada para activar el motor</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {['post', 'story', 'thumbnail'].map((type) => (
                <div key={type} className="flex flex-col items-center gap-2">
                  <div 
                    onClick={() => setSelectedAsset({ type: type.toUpperCase(), url: renderedAssets[type], ratio: type === 'story' ? 'aspect-[9/16]' : (type === 'thumbnail' ? 'aspect-[16/9]' : 'aspect-square') })}
                    className={`w-full ${type === 'story' ? 'aspect-[9/16]' : (type === 'thumbnail' ? 'aspect-[16/9]' : 'aspect-square')} bg-black rounded-xl overflow-hidden relative border border-border flex items-center justify-center cursor-zoom-in group shadow-xl`}
                  >
                    {renderedAssets[type] ? (
                      <img src={renderedAssets[type]} alt={type} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    ) : (
                      <div className="animate-pulse bg-white/5 w-full h-full"></div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                      <ZoomIn className="text-white opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all" />
                    </div>
                  </div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">{type}</p>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 justify-between bg-neon/10 p-5 rounded-2xl border border-neon/20">
               <div className="flex items-center gap-3 text-xs text-neon font-bold">
                 <CheckCircle2 className="w-5 h-5" />
                 <span>MOTOR CANVAS ACTIVO: Assets de alta resolución listos.</span>
               </div>
               <button className="bg-neon text-black px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-neon/30 flex items-center gap-2">
                 <Download className="w-3.5 h-3.5" /> Descargar Pack Completo
               </button>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-500">
          <div className="absolute inset-0 bg-black/98 backdrop-blur-md" onClick={() => setSelectedAsset(null)}></div>
          <div className="relative z-10 max-w-4xl w-full flex flex-col items-center">
            <div className="w-full flex justify-between items-center mb-6 text-white px-2">
              <h3 className="text-xl font-black tracking-tighter">PREVIEW: {selectedAsset.type}</h3>
              <div className="flex gap-4">
                <a 
                  href={selectedAsset.url} 
                  download={`${selectedAsset.type.toLowerCase()}_os.jpg`}
                  className="bg-neon text-black px-8 py-3 rounded-xl font-black text-xs flex items-center gap-2 hover:scale-105 transition-all"
                >
                  <Download className="w-4 h-4" /> DESCARGAR
                </a>
                <button onClick={() => setSelectedAsset(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-6 h-6" /></button>
              </div>
            </div>
            <div className={`w-full max-h-[75vh] flex items-center justify-center bg-black border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,1)] ${selectedAsset.ratio}`}>
               <img src={selectedAsset.url} alt="Full Asset" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
