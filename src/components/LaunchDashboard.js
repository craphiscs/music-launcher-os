import { useState, useEffect } from 'react';
import { Calendar, Bot, Share2, CheckCircle2, AlertCircle, Clock, ShieldCheck, Zap } from 'lucide-react';
import { calculateTimeline, calculateProgress } from '../utils/launchEngine';
import { generateCopies } from '../agents/storyteller';

export default function LaunchDashboard({ brief }) {
  const [timeline, setTimeline] = useState([]);
  const [progress, setProgress] = useState(0);
  const [copies, setCopies] = useState([]);

  useEffect(() => {
    if (brief.date) {
      setTimeline(calculateTimeline(brief.date));
      setProgress(calculateProgress(brief.date));
    }
    if (brief.artist && brief.single) {
      setCopies(generateCopies(brief));
    }
  }, [brief]);

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'legal': return <ShieldCheck className="w-4 h-4 text-blue-400" />;
      case 'content': return <Zap className="w-4 h-4 text-yellow-400" />;
      case 'critical': return <AlertCircle className="w-4 h-4 text-red-500 animate-pulse" />;
      default: return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="bg-muted/30 border border-border p-6 rounded-xl h-full flex flex-col space-y-6">
      <header className="flex flex-col gap-4">
        <h2 className="text-xl font-bold flex items-center justify-between text-neon">
          <div className="flex items-center gap-2">
            <span className="bg-neon text-background w-8 h-8 flex items-center justify-center rounded-md text-sm">3</span>
            90-Day Launch Control
          </div>
        </h2>
        
        {/* Progress Bar */}
        {brief.date && (
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
              <span>T-30 (Inicio)</span>
              <span className="text-neon font-bold">{progress}% Completado</span>
              <span>T+60 (Wrap Up)</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-violet via-neon to-neon shadow-[0_0_10px_rgba(57,255,20,0.5)] transition-all duration-1000" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
      </header>

      {!brief.date ? (
        <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-lg p-6 text-center">
          <Calendar className="w-12 h-12 mb-3 opacity-20" />
          <p className="text-sm">Define la fecha de lanzamiento para activar el motor de 90 días de Jesse Cannon.</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
          {timeline.map((event, index) => (
            <div key={index} className={`group relative bg-background border border-border p-4 rounded-xl transition-all hover:border-white/20 ${event.isPast ? 'opacity-50 grayscale' : (event.isToday ? 'border-neon ring-1 ring-neon/50 scale-[1.02] bg-white/5' : '')}`}>
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(event.category)}
                  <span className="text-[10px] font-bold uppercase text-muted-foreground">{event.date}</span>
                  {event.isToday && <span className="bg-neon text-black text-[8px] font-black px-1.5 py-0.5 rounded animate-pulse">HOY</span>}
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${event.day < 0 ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                  {event.day === 0 ? 'RELEASE' : `T${event.day > 0 ? '+' : ''}${event.day}`}
                </span>
              </div>
              
              <h4 className="text-sm font-bold mb-1 flex items-center gap-2">
                {event.label}
                {event.isPast && <CheckCircle2 className="w-3 h-3 text-neon" />}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{event.description}</p>
              
              {/* Ghostwriter Mock Integration */}
              {(event.day === 2 || event.day === 7) && brief.artist && (
                <div className="mt-3 pt-3 border-t border-border/50">
                  <div className="flex items-center gap-2 mb-2 text-[10px] text-neon font-bold uppercase tracking-tighter">
                    <Bot className="w-3 h-3" /> Ghostwriter Sugiere:
                  </div>
                  <div className="bg-white/5 p-2 rounded text-[11px] text-white/70 italic border-l-2 border-neon">
                    "{copies[index % copies.length]?.text.substring(0, 80)}..."
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
