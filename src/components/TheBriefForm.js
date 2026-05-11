import { Upload, Music, Image as ImageIcon, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function TheBriefForm({ brief, setBrief, setFiles }) {
  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      setFiles(prev => ({
        ...prev,
        [type]: { file, url: URL.createObjectURL(file) }
      }));
    }
  };

  return (
    <div className="bg-background border border-white/5 rounded-2xl p-8 space-y-8 animate-in fade-in slide-in-from-left-4 duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black tracking-tighter">Paso 1: El Túnel de Entrada</h2>
        <span className="text-[10px] bg-white/5 px-3 py-1 rounded-full font-bold text-muted-foreground uppercase tracking-widest">Configuración Inicial</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Subida de Material */}
        <div className="space-y-6">
          <div className="group relative aspect-square bg-white/5 border-2 border-dashed border-white/10 rounded-2xl overflow-hidden hover:border-neon/50 transition-all flex flex-col items-center justify-center cursor-pointer">
            <input 
              type="file" 
              accept="image/*" 
              className="absolute inset-0 opacity-0 cursor-pointer z-10"
              onChange={(e) => handleFileChange(e, 'cover')}
            />
            <div className="text-center p-6 space-y-3">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                <ImageIcon className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-xs font-black uppercase tracking-widest">Subir Portada del Single</p>
              <p className="text-[10px] text-muted-foreground">Formato JPG o PNG recomendado</p>
            </div>
          </div>

          <div className="group relative bg-white/5 border border-white/10 p-5 rounded-2xl hover:border-neon/50 transition-all flex items-center gap-4 cursor-pointer">
             <input 
              type="file" 
              accept="audio/*" 
              className="absolute inset-0 opacity-0 cursor-pointer z-10"
              onChange={(e) => handleFileChange(e, 'audio')}
            />
             <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-neon/10 transition-colors">
                <Music className="w-6 h-6 text-muted-foreground group-hover:text-neon" />
             </div>
             <div>
                <p className="text-sm font-bold">Subir Audio (.mp3 / .wav)</p>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">El motor analizará tu sonido</p>
             </div>
          </div>
        </div>

        {/* Detalles del Lanzamiento */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Nombre del Artista</label>
            <input 
              type="text" 
              placeholder="Ej: Mongolords"
              value={brief.artist}
              onChange={(e) => setBrief({ ...brief, artist: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-neon transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Título del Single</label>
            <input 
              type="text" 
              placeholder="Ej: Creeping Hours"
              value={brief.single}
              onChange={(e) => setBrief({ ...brief, single: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-neon transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Fecha de Lanzamiento</label>
            <input 
              type="date" 
              value={brief.date}
              onChange={(e) => setBrief({ ...brief, date: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-neon transition-colors invert dark:invert-0"
            />
          </div>

          <div className="pt-4">
            <div className="bg-violet/5 border border-violet/20 p-4 rounded-xl flex items-start gap-3">
               <CheckCircle2 className="w-4 h-4 text-violet mt-0.5" />
               <p className="text-[11px] text-violet/80 leading-relaxed italic">
                 "Ingresa tu música y deja que el túnel genere tu campaña profesional en segundos."
               </p>
            </div>
          </div>
        </div>
      </div>
      
      <button className="w-full bg-neon text-black py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-neon/20">
        Activar Túnel de Lanzamiento <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
