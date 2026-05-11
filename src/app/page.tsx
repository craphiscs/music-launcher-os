"use client";

import { useState, useEffect, useRef } from 'react';
import { Sparkles, CheckCircle, Copy, Download, Share2, Calendar, Music, AlignLeft, ChevronRight, Wand2, Loader2, UploadCloud, Activity, X } from 'lucide-react';
import { getDailyTasks } from '../utils/launchEngine';

export default function Home() {
  const [step, setStep] = useState('upload'); // 'upload' | 'analyzing' | 'config' | 'studio'
  const [brief, setBrief] = useState({ artist: '', single: '', date: '', lyrics: '' });
  const [trackLink, setTrackLink] = useState('');
  const [campaigns, setCampaigns] = useState({});
  const [copied, setCopied] = useState(null);
  const [dailyTasks, setDailyTasks] = useState([]);
  const [refreshIndex, setRefreshIndex] = useState(0);
  const [analysisStatus, setAnalysisStatus] = useState('Iniciando...');
  const [energyLevel, setEnergyLevel] = useState(0);
  const [detectedLang, setDetectedLang] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [creativeInsight, setCreativeInsight] = useState('');
  const [genreInfo, setGenreInfo] = useState({ genre: '', hashtags: [] });

  useEffect(() => {
    const saved = localStorage.getItem('launch_tunnel_campaigns');
    if (saved) setCampaigns(JSON.parse(saved));
  }, []);

  const saveCampaign = (tasks, insight, genre) => {
    const newCampaigns = { ...campaigns, [brief.single]: { brief, tasks, insight, genre, date: new Date().toISOString() } };
    setCampaigns(newCampaigns);
    localStorage.setItem('launch_tunnel_campaigns', JSON.stringify(newCampaigns));
  };

  const resumeCampaign = (name) => {
    const campaign = campaigns[name];
    setBrief(campaign.brief);
    setDailyTasks(campaign.tasks);
    setCreativeInsight(campaign.insight || '');
    setGenreInfo(campaign.genre || { genre: '', hashtags: [] });
    setStep('studio');
  };

  const cleanTitle = (filename) => {
    return filename
      .replace(/\.[^/.]+$/, "")
      .replace(/^\d+[\s_-]*/, "")
      .replace(/[\s_-]+[xX]+$/, "")
      .trim();
  };

  const detectLanguage = (text) => {
    if (!text || text.length < 10) return null;
    const esStopwords = ['que', 'el', 'la', 'de', 'en', 'y', 'un', 'con', 'no', 'por'];
    const enStopwords = ['the', 'and', 'a', 'to', 'in', 'is', 'it', 'you', 'that', 'with'];
    const words = text.toLowerCase().split(/\s+/);
    let esCount = 0;
    let enCount = 0;
    words.forEach(word => {
      if (esStopwords.includes(word)) esCount++;
      if (enStopwords.includes(word)) enCount++;
    });
    return esCount >= enCount ? 'es' : 'en';
  };

  const generateAITasks = async (isInitial = false) => {
    if (!brief.date) return;
    setIsGenerating(true);
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          single: brief.single,
          lyrics: brief.lyrics,
          lang: detectedLang || 'es',
          phase: brief.date,
          energy: energyLevel // Pasamos el nivel de energía detectado localmente
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || "AI API Error");
      }
      
      const data = await response.json();
      
      if (data.insight) setCreativeInsight(data.insight);
      if (data.genre) setGenreInfo({ genre: data.genre, hashtags: data.genre_hashtags || [] });

      const formattedTasks = data.tasks.map((t, i) => ({
        ...t,
        id: i === 0 ? 'caption' : i === 1 ? 'asset' : 'action',
        icon: i === 0 ? 'sparkles' : i === 1 ? 'download' : 'share',
        color: i === 0 ? 'text-neon' : i === 1 ? 'text-violet' : 'text-blue-400',
        bgColor: i === 0 ? 'bg-neon/10' : i === 1 ? 'bg-violet/10' : 'bg-blue-500/10'
      }));
      
      setDailyTasks(formattedTasks);
      saveCampaign(formattedTasks, data.insight, { genre: data.genre, hashtags: data.genre_hashtags });
      if (isInitial) setStep('insight');
    } catch (error) {
      console.error("ERROR GEMINI:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefreshAction = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          single: brief.single,
          lyrics: brief.lyrics,
          lang: detectedLang || 'es',
          phase: brief.date,
          refresh_type: 'action' // Para que Gemini sepa que queremos otra acción
        })
      });
      
      const data = await response.json();
      const updatedAction = {
        ...data.tasks[2],
        id: 'action',
        icon: 'share',
        color: 'text-blue-400',
        bgColor: 'bg-blue-500/10'
      };
      
      const newTasks = [...dailyTasks];
      newTasks[2] = updatedAction;
      setDailyTasks(newTasks);
      saveCampaign(newTasks, creativeInsight, genreInfo);
    } catch (e) {
      console.error("Error refreshing action:", e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefreshAsset = async () => {
    setIsGenerating(true);
    const newPage = (dailyTasks[1]?.asset_page || 1) + 1;
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          single: brief.single,
          lyrics: brief.lyrics,
          lang: detectedLang || 'es',
          phase: brief.date,
          asset_page: newPage
        })
      });
      
      const data = await response.json();
      const updatedAsset = {
        ...data.tasks[1],
        id: 'asset',
        icon: 'download',
        color: 'text-violet',
        bgColor: 'bg-violet/10',
        asset_page: newPage
      };
      
      const newTasks = [...dailyTasks];
      newTasks[1] = updatedAsset;
      setDailyTasks(newTasks);
    } catch (e) {
      console.error("Error refreshing asset:", e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGrowthAction = (task) => {
    console.log("Copiando Acción de Crecimiento:", task);
    
    if (task.comment) {
      navigator.clipboard.writeText(task.comment);
      setCopied('growth');
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const handleAudioUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setBrief(prev => ({ ...prev, single: cleanTitle(file.name) }));
      setStep('analyzing');
      try {
        setAnalysisStatus('Escaneando espectro...');
        const arrayBuffer = await file.arrayBuffer();
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
        const channelData = audioBuffer.getChannelData(0);
        let sum = 0;
        for (let i = 0; i < channelData.length; i++) sum += channelData[i] * channelData[i];
        const energy = Math.min(100, Math.round(Math.sqrt(sum / channelData.length) * 500));
        setEnergyLevel(energy);
        setAnalysisStatus(`Energía detectada: ${energy > 70 ? 'ALTA' : 'MEDIA'}.`);
        setTimeout(() => setStep('config'), 1000);
      } catch (error) {
        setStep('config');
      }
    }
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleRefresh = () => {
    setRefreshIndex(prev => prev + 1);
    generateAITasks();
  };

  const IconMap = { sparkles: Sparkles, download: Download, share: Share2 };

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans selection:bg-neon/30 flex items-center justify-center p-6">
      
      {step === 'upload' && (
        <div className="max-w-2xl w-full space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-black tracking-tighter italic uppercase">LAUNCH TUNNEL <span className="text-neon">v1.0</span></h1>
            <p className="text-muted-foreground text-[10px] tracking-[0.3em] uppercase font-black opacity-50">The Creative Engine for Independent Artists</p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {/* Carga por Archivo */}
            <div className="group relative">
              <input 
                type="file" 
                onChange={handleAudioUpload} 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                accept="audio/*"
              />
              <div className="bg-white/5 border-2 border-dashed border-white/10 p-12 rounded-[2.5rem] flex flex-col items-center gap-6 group-hover:border-neon/50 group-hover:bg-neon/5 transition-all duration-500">
                <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                  <UploadCloud className="w-8 h-8 text-white" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-lg font-black tracking-tight">Sube tu nuevo Track</p>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-[0.2em] font-bold">MP3, WAV o AIFF</p>
                </div>
              </div>
            </div>

            {/* Carga por Enlace */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] space-y-4">
               <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">O pega el enlace de tu track</p>
               <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="https://open.spotify.com/track/..." 
                    value={trackLink}
                    onChange={(e) => setTrackLink(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 text-sm focus:outline-none focus:border-neon transition-all"
                  />
                  <button 
                    onClick={() => {
                      if (trackLink) {
                        setBrief({ ...brief, single: 'Track desde Enlace' });
                        setStep('config');
                      }
                    }}
                    className="bg-white text-black px-6 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-neon transition-colors"
                  >
                    Ir
                  </button>
               </div>
            </div>
          </div>

          {/* Campañas Activas (Al fondo) */}
          {Object.keys(campaigns).length > 0 && (
            <div className="pt-10 border-t border-white/5 space-y-4">
               <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground text-center">Tus Campañas Recientes</p>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {Object.keys(campaigns).map(name => (
                    <button 
                      key={name}
                      onClick={() => resumeCampaign(name)}
                      className="bg-white/5 hover:bg-white/10 border border-white/5 p-4 rounded-2xl text-left transition-all group flex items-center justify-between"
                    >
                      <div className="truncate pr-4">
                        <p className="font-bold text-sm truncate group-hover:text-neon">{name}</p>
                        <p className="text-[8px] text-muted-foreground uppercase mt-1">{new Date(campaigns[name].date).toLocaleDateString()}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-neon" />
                    </button>
                  ))}
               </div>
            </div>
          )}
        </div>
      )}

      {step === 'analyzing' && (
        <div className="max-w-xl w-full text-center space-y-8 animate-in fade-in duration-500">
          <div className="relative w-32 h-32 mx-auto">
             <Loader2 className="w-full h-full text-neon animate-spin" />
             <div className="absolute inset-0 flex items-center justify-center">
                <Activity className="w-10 h-10 text-neon animate-pulse" />
             </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black tracking-tighter uppercase italic">Escaneo Nativo Activo</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neon animate-pulse">{analysisStatus}</p>
          </div>
        </div>
      )}

      {step === 'config' && (
        <div className="max-w-xl w-full space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="flex items-center justify-between border-b border-white/5 pb-6">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-neon/10 rounded-xl flex items-center justify-center text-neon border border-neon/20">
                    <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-xl font-black tracking-tight uppercase italic">Track Analizado</h2>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Configura los últimos detalles</p>
                </div>
             </div>
             <div className="bg-white/5 px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                <div className="w-2 h-2 bg-neon rounded-full animate-pulse" />
                <span className="text-[9px] font-black tracking-widest uppercase">Energía: {energyLevel}%</span>
             </div>
          </div>
          <div className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Título del Single</label>
                    <input type="text" value={brief.single} onChange={(e) => setBrief({ ...brief, single: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-neon transition-all" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Fecha de Lanzamiento</label>
                    <input type="date" value={brief.date} onChange={(e) => setBrief({ ...brief, date: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-neon transition-all [color-scheme:dark]" />
                </div>
             </div>
             <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1 flex items-center justify-between">
                   Letra de la canción (Copia y Pega)
                   {detectedLang && <span className="text-[9px] bg-white/10 text-white px-2 py-0.5 rounded-full border border-white/10">IDIOMA: {detectedLang === 'es' ? 'ESP' : 'ENG'}</span>}
                </label>
                <textarea 
                  placeholder="Pega aquí tu letra..." 
                  value={brief.lyrics} 
                  onChange={(e) => {
                    const val = e.target.value;
                    setBrief({ ...brief, lyrics: val });
                    setDetectedLang(detectLanguage(val));
                  }} 
                  rows={6} 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-neon transition-all resize-none font-mono text-white/70" 
                />
             </div>
          </div>
          <button 
            onClick={() => generateAITasks(true)}
            disabled={!brief.date || !brief.lyrics || isGenerating}
            className={`w-full py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] transition-all shadow-2xl flex items-center justify-center gap-2 ${brief.date && brief.lyrics ? 'bg-white text-black hover:bg-neon' : 'bg-white/5 text-white/20 border border-white/5 cursor-not-allowed'}`}
          >
            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Activar Modo Estudio <ChevronRight className="w-4 h-4" /></>}
          </button>
        </div>
      )}

      {step === 'insight' && (
        <div className="max-w-2xl w-full space-y-10 animate-in fade-in zoom-in duration-1000 text-center">
           <div className="w-24 h-24 bg-neon rounded-[2rem] flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(57,255,20,0.3)]">
              <Sparkles className="w-12 h-12 text-black" />
           </div>
           <div className="space-y-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-neon">Análisis Creativo de Gemini</h2>
              <p className="text-2xl font-black tracking-tight leading-snug italic">"{creativeInsight}"</p>
              <p className="text-muted-foreground text-xs max-w-md mx-auto">Gemini ha procesado tu letra y la energía de tu track para diseñar esta estrategia única.</p>
           </div>
           <button 
             onClick={() => setStep('studio')}
             className="bg-white text-black px-12 py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-neon transition-all shadow-2xl"
           >
             Entrar al Túnel de Marketing
           </button>
        </div>
      )}

      {step === 'studio' && (
        <div className="max-w-2xl w-full space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet to-neon flex items-center justify-center shadow-2xl">
                <Music className="text-black w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black tracking-tight">{brief.single}</h2>
                <p className="text-[10px] font-black text-neon uppercase tracking-widest animate-pulse">Gemini AI Active Strategy</p>
              </div>
            </div>
            <button onClick={() => setStep('upload')} className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-white transition-colors">Tracks</button>
          </header>

          {creativeInsight && (
            <div className="bg-neon text-black p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-12 h-12" />
               </div>
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 flex-1">
                     <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Análisis de Potencial Creativo</p>
                     <p className="text-lg font-black tracking-tight leading-snug">"{creativeInsight}"</p>
                  </div>
                  {genreInfo.genre && (
                    <div className="flex flex-col gap-3 md:items-end">
                       <div className="bg-black/10 px-4 py-2 rounded-full border border-black/10">
                          <p className="text-[10px] font-black uppercase tracking-widest text-black/60">Género: <span className="text-black">{genreInfo.genre}</span></p>
                       </div>
                       <div className="flex flex-wrap gap-2 justify-end">
                          {genreInfo.hashtags?.map(tag => (
                            <span key={tag} className="text-[8px] font-black bg-black/5 px-2 py-1 rounded-md opacity-60 hover:opacity-100 transition-opacity cursor-default">#{tag.replace('#', '')}</span>
                          ))}
                       </div>
                    </div>
                  )}
               </div>
            </div>
          )}

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-black tracking-tighter">Modo Estudio: 15 min de Hoy</h3>
              <button 
                onClick={handleRefresh} 
                disabled={isGenerating}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neon hover:bg-neon/10 px-4 py-2 rounded-full transition-all border border-neon/20"
              >
                {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <><Wand2 className="w-3 h-3" /> Consultar IA</>}
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
               {dailyTasks.map((task) => {
                 const Icon = IconMap[task.icon];
                 return (
                   <div key={task.id} className="bg-white/5 border border-white/10 p-8 rounded-[2rem] flex flex-col md:flex-row items-center gap-8 group hover:bg-white/[0.08] transition-all relative overflow-hidden">
                      <div className={`w-16 h-16 ${task.bgColor} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:rotate-6 transition-transform`}>
                        <Icon className={`w-8 h-8 ${task.color}`} />
                      </div>
                      <div className="flex-1 space-y-2 text-center md:text-left">
                         <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${task.color}`}>{task.type}</p>
                         <p className="text-lg font-bold leading-tight whitespace-pre-line">{task.title}</p>
                         
                         {task.id === 'asset' && (
                            <div className="relative w-full h-48 mt-4 rounded-xl overflow-hidden border border-white/10 group-hover:border-neon/30 transition-all shadow-2xl">
                               {isGenerating ? (
                                  <div className="w-full h-full bg-white/5 animate-pulse flex flex-col items-center justify-center gap-2">
                                     <Loader2 className="w-6 h-6 animate-spin text-neon/30" />
                                     <span className="text-[8px] font-black uppercase tracking-widest opacity-30">Generando Visual...</span>
                                  </div>
                               ) : task.asset_url ? (
                                  <div className="relative w-full h-full cursor-zoom-in" onClick={() => setSelectedImage(task.asset_url)}>
                                     <img src={task.asset_url} alt="Preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-between p-4">
                                        <span className="text-[8px] font-black uppercase tracking-widest opacity-50">Sugerencia Visual IA</span>
                                        <button 
                                          onClick={(e) => { e.stopPropagation(); handleRefreshAsset(); }} 
                                          className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                                          title="Cambiar imagen"
                                        >
                                          <Wand2 className="w-3 h-3 text-white" />
                                        </button>
                                     </div>
                                  </div>
                               ) : (
                                  <div className="w-full h-full bg-white/5 flex items-center justify-center">
                                     <span className="text-[8px] font-black uppercase tracking-widest opacity-30">Sin Visual Disponible</span>
                                  </div>
                               )}
                            </div>
                         )}

                         {task.id === 'action' && (
                            <div className="flex items-center gap-4 mt-4">
                               <button 
                                 onClick={handleRefreshAction} 
                                 disabled={isGenerating}
                                 className="flex items-center gap-2 text-[8px] font-black uppercase tracking-widest text-blue-400 hover:bg-blue-400/10 px-3 py-1.5 rounded-full transition-all border border-blue-400/20"
                               >
                                 {isGenerating ? <Loader2 className="w-2 h-2 animate-spin" /> : <><Wand2 className="w-2 h-2" /> Cambiar Estrategia</>}
                               </button>
                               {task.hashtags && (
                                  <div className="flex flex-wrap gap-2">
                                     {task.hashtags.map(tag => (
                                       <span key={tag} className="text-[9px] text-blue-400/60 font-black">#{tag.replace('#', '')}</span>
                                     ))}
                                  </div>
                               )}
                               {task.comment && (
                                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 mt-2">
                                     <p className="text-[11px] text-white/70 italic leading-relaxed">"{task.comment}"</p>
                                  </div>
                               )}
                            </div>
                         )}
                         <p className="text-[10px] text-muted-foreground italic">{task.tip}</p>
                      </div>
                      {task.id === 'caption' ? (
                        <button onClick={() => handleCopy(task.id, task.title)} className="bg-white text-black p-4 rounded-full hover:scale-110 active:scale-95 transition-all shadow-xl relative z-10">
                          {copied === task.id ? <CheckCircle className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                        </button>
                      ) : task.download_url ? (
                        <div className="flex flex-col gap-2">
                          <a 
                            href={task.download_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`${task.color.replace('text-', 'bg-')} text-white p-4 rounded-full hover:scale-110 active:scale-95 transition-all shadow-xl relative z-10 flex items-center justify-center`}
                          >
                            <Download className="w-6 h-6" />
                          </a>
                        </div>
                      ) : task.id === 'action' ? (
                        <div className="relative">
                          <button 
                            onClick={() => handleGrowthAction(task)} 
                            className="bg-blue-400 text-white p-4 rounded-full hover:scale-110 active:scale-95 transition-all shadow-xl relative z-10"
                          >
                            {copied === 'growth' ? <CheckCircle className="w-6 h-6" /> : <Share2 className="w-6 h-6" />}
                          </button>
                          {copied === 'growth' && (
                            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-black text-[8px] font-black uppercase py-2 px-3 rounded-lg shadow-2xl whitespace-nowrap animate-in fade-in slide-in-from-bottom-2">
                              ¡Comentario Copiado!
                            </div>
                          )}
                        </div>
                      ) : (
                        <button className={`${task.color.replace('text-', 'bg-')} text-white p-4 rounded-full hover:scale-110 active:scale-95 transition-all shadow-xl relative z-10`}>
                          <Icon className="w-6 h-6" />
                        </button>
                      )}
                   </div>
                 );
               })}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setSelectedImage(null)}>
          <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
            <X className="w-8 h-8" />
          </button>
          <div className="relative max-w-5xl w-full max-h-[80vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="Full Preview" className="w-full h-full object-contain" />
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neon">Vista Previa Asset</p>
               <p className="text-sm text-white/60">Utiliza este visual como fondo para tus Reels o TikToks.</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
