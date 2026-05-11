import { useState } from 'react';
import { Megaphone, Calendar, TrendingUp, Sparkles, Send, Copy, Check } from 'lucide-react';

export default function PromoAgency({ brief }) {
  const [activeTab, setActiveTab] = useState('ads');
  const [copied, setCopied] = useState(null);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const [isHunting, setIsHunting] = useState(false);

  const adOptions = [
    { id: 'ad1', title: 'Hook Directo (Ventas)', text: `¡Por fin está fuera! 🚀\nEscucha "${brief.single}" de ${brief.artist || 'Artista'}. Un track ${brief.mood || 'único'} que no podrás dejar de repetir.\n\nLink en bio 🔗` },
    { id: 'ad2', title: 'Curiosidad (Storytelling)', text: `¿Sabías que ${brief.artist || 'este artista'} escribió "${brief.single}" inspirado en ${brief.story ? brief.story.substring(0, 30) + '...' : 'una historia increíble'}?\n\nDale play ahora en Spotify. 🎧` }
  ];

  const trendIdeas = [
    { title: 'The "Aesthetic Choice" (Ella Langley Style)', idea: `Usa "${brief.single}" para mostrar 3 outfits o momentos que definan tu 'vibe' de este mes. Texto: "Esta canción me hace sentir como si fuera [Tu Estilo]".`, viralPotential: 'High' },
    { title: 'Wrong Name Loophole', idea: `Haz un sketch ignorando críticas con el audio de "${brief.single}" de fondo. Texto: "Cuando me dicen que deje de promocionar mi música pero mi nombre es [Tu Nombre]".`, viralPotential: 'Very High' },
    { title: 'Cinematic Montage', idea: `Graba clips cortos de 1 segundo de tu día a día (estudio, café, ensayos) y sincronízalos con el drop de "${brief.single}".`, viralPotential: 'Medium' },
    { title: 'Hallelujah List', idea: `Haz una lista de 5 cosas por las que estás agradecido esta semana, usando "${brief.single}" como banda sonora de fondo.`, viralPotential: 'High' }
  ];

  return (
    <div className="bg-muted/30 border border-border rounded-xl overflow-hidden flex flex-col h-full">
      {/* Tabs */}
      <div className="flex border-b border-border bg-background/50">
        <button 
          onClick={() => setActiveTab('ads')}
          className={`flex-1 flex items-center justify-center gap-2 py-4 text-[10px] font-bold uppercase tracking-widest transition-colors ${activeTab === 'ads' ? 'text-neon border-b-2 border-neon bg-neon/5' : 'text-muted-foreground hover:text-foreground'}`}
        >
          <Megaphone className="w-3.5 h-3.5" /> Ads
        </button>
        <button 
          onClick={() => setActiveTab('posts')}
          className={`flex-1 flex items-center justify-center gap-2 py-4 text-[10px] font-bold uppercase tracking-widest transition-colors ${activeTab === 'posts' ? 'text-neon border-b-2 border-neon bg-neon/5' : 'text-muted-foreground hover:text-foreground'}`}
        >
          <Calendar className="w-3.5 h-3.5" /> Calendario
        </button>
        <button 
          onClick={() => setActiveTab('trends')}
          className={`flex-1 flex items-center justify-center gap-2 py-4 text-[10px] font-bold uppercase tracking-widest transition-colors ${activeTab === 'trends' ? 'text-neon border-b-2 border-neon bg-neon/5' : 'text-muted-foreground hover:text-foreground'}`}
        >
          <TrendingUp className="w-3.5 h-3.5" /> Trends
        </button>
      </div>

      <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
        {activeTab === 'ads' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
            <h3 className="text-xs font-bold text-muted-foreground uppercase mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-neon" /> Ads Generados por Agencia
            </h3>
            {adOptions.map(ad => (
              <div key={ad.id} className="bg-background border border-border p-4 rounded-lg relative group">
                <p className="text-[10px] font-black text-neon mb-2 uppercase">{ad.title}</p>
                <p className="text-sm text-foreground/80 whitespace-pre-wrap">{ad.text}</p>
                <button 
                  onClick={() => handleCopy(ad.id, ad.text)}
                  className="absolute top-4 right-4 p-2 bg-muted rounded-md hover:bg-neon hover:text-black transition-all"
                >
                  {copied === ad.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'posts' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-muted-foreground uppercase">Plan de Publicaciones</h3>
              <span className="text-[10px] bg-violet/20 text-violet px-2 py-1 rounded font-bold">7 DÍAS CRÍTICOS</span>
            </div>
            <div className="space-y-3">
              {[
                { day: 'Día -2', label: 'Teaser Enigmático', platform: 'Reels / TikTok' },
                { day: 'Día -1', label: 'Cuenta Atrás Final', platform: 'Stories' },
                { day: 'Día 0', label: 'LANZAMIENTO', platform: 'Multi-plataforma' },
                { day: 'Día +2', label: 'Storytelling / Detrás de', platform: 'Post / Carrusel' }
              ].map((p, i) => (
                <div key={i} className="flex items-center gap-4 bg-white/5 p-3 rounded-lg border border-white/5 hover:border-white/10 transition-all">
                  <span className="w-16 text-xs font-black text-neon">{p.day}</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold">{p.label}</p>
                    <p className="text-[10px] text-muted-foreground">{p.platform}</p>
                  </div>
                  <Send className="w-4 h-4 text-muted-foreground opacity-20" />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
            {!isHunting ? (
              <div className="bg-violet/10 border border-violet/20 p-6 rounded-xl flex flex-col items-center text-center gap-4 mb-4">
                <div className="bg-violet/20 p-3 rounded-full">
                  <TrendingUp className="w-8 h-8 text-violet" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Agente Trend Hunter</h4>
                  <p className="text-xs text-muted-foreground mt-1">Investiga tendencias virales en tiempo real basadas en tu género y mood.</p>
                </div>
                <button 
                  onClick={() => setIsHunting(true)}
                  className="bg-violet text-white px-6 py-2 rounded-lg text-xs font-bold hover:scale-105 transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-3 h-3" /> ESCANEAR TENDENCIAS MAYO 2026
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-neon/10 border border-neon/20 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-neon font-bold">Trend Hunter Activo</p>
                    <p className="text-[10px] text-neon/70">Mood detectado: {brief.mood || 'General'}</p>
                  </div>
                  <button onClick={() => setIsHunting(false)} className="text-[10px] text-neon/50 hover:text-neon underline">Reiniciar</button>
                </div>
                {trendIdeas.map((t, i) => (
                  <div key={i} className="bg-background border border-border p-5 rounded-xl hover:border-violet/50 transition-colors relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity">
                       <Sparkles className="w-4 h-4 text-violet" />
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-sm font-bold text-violet">{t.title}</h4>
                      <span className={`text-[8px] font-black px-1.5 py-0.5 rounded tracking-widest ${t.viralPotential === 'Very High' ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-muted-foreground'}`}>
                        POTENCIAL: {t.viralPotential}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed italic">"{t.idea}"</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
</div>
        )}
      </div>

      <div className="p-6 border-t border-border bg-background/50">
        <button className="w-full bg-neon text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-neon/20">
          Solicitar Revisión Humana
        </button>
      </div>
    </div>
  );
}
