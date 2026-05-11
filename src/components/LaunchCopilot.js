import { generateLaunchTimeline } from '../utils/logic';
import { generateCopies } from '../agents/storyteller';
import { Calendar, Bot, Share2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function LaunchCopilot({ brief }) {
  const [timeline, setTimeline] = useState([]);
  const [copies, setCopies] = useState([]);

  useEffect(() => {
    if (brief.date) {
      setTimeline(generateLaunchTimeline(brief.date));
    } else {
      setTimeline([]);
    }

    if (brief.artist && brief.single) {
      setCopies(generateCopies(brief));
    } else {
      setCopies([]);
    }
  }, [brief]);

  return (
    <div className="bg-muted/30 border border-border p-6 rounded-xl h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 flex items-center justify-between text-neon">
        <div className="flex items-center gap-2">
          <span className="bg-neon text-background w-8 h-8 flex items-center justify-center rounded-md text-sm">3</span>
          Copiloto de Lanzamiento
        </div>
      </h2>

      {!brief.date || !brief.artist || !brief.single ? (
        <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-lg p-6 text-center">
          <Calendar className="w-12 h-12 mb-3 opacity-20" />
          <p>Completa el Brief (Artista, Single y Fecha) para generar el cronograma y los copys de IA.</p>
        </div>
      ) : (
        <div className="relative pl-6 space-y-8 py-4 before:absolute before:inset-0 before:ml-8 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          {timeline.map((event, index) => {
            // Asignamos un copy a los primeros 3 eventos de forma rotativa para demostración
            const copy = copies[index % copies.length];
            const isLaunch = event.relativeDay === '0';
            
            return (
              <div key={index} className={`relative flex items-start gap-6 ${event.isPast ? 'opacity-60' : ''}`}>
                <div className={`absolute -left-[30px] w-6 h-6 rounded-full border-4 border-background flex items-center justify-center shadow-sm ${event.isPast ? 'bg-muted-foreground z-10' : (isLaunch ? 'bg-neon z-10 scale-125' : 'bg-violet z-10')}`}>
                </div>
                
                <div className="flex-1 bg-background border border-border p-4 rounded-lg shadow-sm hover:border-neon/30 transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-xs font-bold px-2 py-1 rounded bg-muted ${event.isPast ? 'text-muted-foreground' : (isLaunch ? 'text-neon' : 'text-violet')}`}>
                      {event.date} {event.isPast && '(Atrasado)'}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">{event.label}</span>
                  </div>
                  
                  <p className={`text-sm mb-4 ${event.isPast ? 'text-muted-foreground line-through decoration-muted-foreground/50' : 'text-foreground'}`}>{event.description}</p>
                  
                  {copy && (
                    <div className="bg-muted/50 p-3 rounded-md border border-border/50 relative group">
                      <div className="flex items-center gap-2 mb-2 text-xs text-muted-foreground font-medium uppercase tracking-wider">
                         <Bot className="w-3 h-3 text-neon" /> 
                         Copy: {copy.style}
                      </div>
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">{copy.text}</p>
                      
                      <button className="absolute top-2 right-2 p-1.5 bg-background border border-border rounded opacity-0 group-hover:opacity-100 transition-opacity hover:text-neon">
                        <Share2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
