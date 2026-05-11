import { useState, useEffect } from 'react';
import { LayoutDashboard, Users, MessageSquare, ShieldCheck, Zap, Sparkles, CheckCircle2, MoreHorizontal, UserPlus, Filter, Download } from 'lucide-react';
import { calculateTimeline, calculateProgress } from '../utils/launchEngine';
import { QUICK_WINS, ERHART_SCRIPTS } from '../utils/launchData';

export default function GrowthDashboard({ brief, files }) {
  const [activeTab, setActiveTab] = useState('flywheel');
  const [timeline, setTimeline] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (brief.date) {
      setTimeline(calculateTimeline(brief.date));
      setProgress(calculateProgress(brief.date));
    }
  }, [brief.date]);

  return (
    <div className="bg-muted/30 border border-border rounded-2xl overflow-hidden flex flex-col h-full shadow-2xl">
      {/* Navigation Flywheel */}
      <div className="flex border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-10">
        {[
          { id: 'flywheel', icon: <Zap />, label: 'Flywheel' },
          { id: 'crm', icon: <Users />, label: 'CRM / Fans' },
          { id: 'widget', icon: <MessageSquare />, label: 'FAQ Widget' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-4 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'text-neon bg-neon/5 border-b-2 border-neon' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
        {activeTab === 'flywheel' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Flywheel Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background border border-border p-4 rounded-xl">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">Progreso Lanzamiento</p>
                <div className="flex items-center gap-3 mt-2">
                   <span className="text-2xl font-black text-neon">{progress}%</span>
                   <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                     <div className="h-full bg-neon shadow-[0_0_10px_rgba(57,255,20,0.5)]" style={{ width: `${progress}%` }}></div>
                   </div>
                </div>
              </div>
              <div className="bg-background border border-border p-4 rounded-xl">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">Quick Wins Hoy</p>
                <div className="flex items-center gap-2 mt-2">
                   <span className="text-2xl font-black text-violet">3</span>
                   <span className="text-[10px] text-muted-foreground leading-none">Acciones de<br/>crecimiento</span>
                </div>
              </div>
            </div>

            {/* Quick Wins Section */}
            <div className="space-y-4">
               <h3 className="text-xs font-black text-neon uppercase tracking-widest flex items-center gap-2">
                 <Sparkles className="w-4 h-4" /> Quick Wins (Market Activo)
               </h3>
               <div className="grid grid-cols-1 gap-3">
                 {QUICK_WINS.map(win => (
                   <button key={win.id} className="group bg-background border border-border p-4 rounded-xl flex items-center justify-between hover:border-neon transition-all hover:translate-x-1">
                     <div className="text-left">
                       <p className="text-sm font-bold group-hover:text-neon">{win.title}</p>
                       <p className="text-[10px] text-muted-foreground">{win.description}</p>
                     </div>
                     <Zap className="w-4 h-4 text-muted-foreground group-hover:text-neon" />
                   </button>
                 ))}
               </div>
            </div>

            {/* Timeline Highlights */}
            <div className="space-y-4">
               <h3 className="text-xs font-black text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                 <ShieldCheck className="w-4 h-4" /> 90-Day OS: Próximos Pasos
               </h3>
               <div className="space-y-3">
                 {timeline.slice(0, 4).map((event, i) => (
                    <div key={i} className={`flex items-start gap-4 p-4 rounded-xl border border-border ${event.isToday ? 'bg-neon/5 border-neon ring-1 ring-neon/20' : 'bg-background'}`}>
                      <div className="flex flex-col items-center min-w-[50px]">
                        <span className="text-[10px] font-black text-muted-foreground uppercase">{event.date.split('/')[0]}</span>
                        <span className="text-lg font-black leading-none">{event.day === 0 ? 'T-0' : `T${event.day}`}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold">{event.label}</p>
                        <p className="text-[10px] text-muted-foreground leading-tight">{event.description}</p>
                      </div>
                    </div>
                 ))}
               </div>
            </div>
          </div>
        )}

        {activeTab === 'crm' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
             <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-neon uppercase tracking-widest">Unified Fan Inbox</h3>
                <div className="flex gap-2">
                  <button className="p-1.5 bg-muted rounded-md"><Filter className="w-3 h-3" /></button>
                  <button className="p-1.5 bg-muted rounded-md"><UserPlus className="w-3 h-3" /></button>
                </div>
             </div>
             
             <div className="space-y-2">
                {[
                  { name: 'Alex Rivera', tag: 'PROMOTOR', status: 'Interesado en Merch', time: '2h ago' },
                  { name: 'Sara Smith', tag: 'SEGUIDOR', status: 'Visto Story T-14', time: '5h ago' },
                  { name: 'Radio K-Pop', tag: 'LEAD', status: 'Pitch enviado', time: '1d ago' }
                ].map((fan, i) => (
                  <div key={i} className="bg-background border border-border p-4 rounded-xl flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet to-neon flex items-center justify-center font-black text-xs">
                        {fan.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{fan.name}</p>
                        <p className="text-[10px] text-muted-foreground">{fan.status}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${fan.tag === 'PROMOTOR' ? 'bg-neon/20 text-neon' : 'bg-muted text-muted-foreground'}`}>{fan.tag}</span>
                       <p className="text-[8px] mt-1 text-muted-foreground uppercase">{fan.time}</p>
                    </div>
                  </div>
                ))}
             </div>
             
             <div className="bg-violet/10 border border-violet/20 p-4 rounded-xl">
               <p className="text-[10px] text-violet font-bold flex items-center gap-2">
                 <Sparkles className="w-3 h-3" /> ESTRATEGIA DE RETENCIÓN
               </p>
               <p className="text-[11px] text-violet/80 mt-1 italic">
                 Adam Erhart sugiere: "No vendas al seguidor, educa al promotor". Envía un Ninja Pitch a los 5 fans más activos hoy.
               </p>
             </div>
          </div>
        )}

        {activeTab === 'widget' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500 h-full flex flex-col">
             <div className="text-center space-y-2">
                <h3 className="text-sm font-black text-foreground uppercase tracking-widest">Instant Response Widget</h3>
                <p className="text-xs text-muted-foreground">Tu FAQ interactivo para Linktree, Bio o Web.</p>
             </div>
             
             <div className="flex-1 bg-background border border-border rounded-2xl p-6 relative flex flex-col items-center justify-center shadow-inner">
                <div className="absolute top-4 left-4 bg-neon/10 text-neon text-[8px] font-black px-2 py-0.5 rounded">MODO PREVIEW</div>
                
                <div className="w-full max-w-[240px] space-y-3">
                   <div className="bg-violet text-white p-3 rounded-2xl rounded-bl-none text-[10px] font-bold">
                     ¡Hola! ¿En qué puedo ayudarte hoy? ✨
                   </div>
                   <div className="space-y-2">
                      {['Próximos Shows 🎸', 'Escuchar Single 🎧', 'Booking / Prensa 📩'].map(opt => (
                        <button key={opt} className="w-full bg-muted border border-border p-3 rounded-xl text-[10px] font-bold hover:bg-neon hover:text-black hover:border-neon transition-all">
                          {opt}
                        </button>
                      ))}
                   </div>
                </div>
             </div>
             
             <button className="w-full bg-neon text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-neon/20 active:scale-95 transition-transform">
               <Download className="w-4 h-4" /> INSTALAR EN LINKTREE
             </button>
          </div>
        )}
      </div>
    </div>
  );
}
