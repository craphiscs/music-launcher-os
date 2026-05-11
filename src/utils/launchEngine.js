import { addDays, format, isBefore, parseISO, startOfDay, differenceInDays } from 'date-fns';
import { LAUNCH_MILESTONES, CREATIVE_MATRIX, DYNAMIC_TIPS } from './launchData';

export function calculateTimeline(launchDateStr) {
  if (!launchDateStr) return [];
  
  const launchDate = startOfDay(parseISO(launchDateStr));
  const today = startOfDay(new Date());

  return LAUNCH_MILESTONES.map(milestone => {
    const eventDate = addDays(launchDate, milestone.day);
    return {
      ...milestone,
      date: format(eventDate, 'dd/MM/yyyy'),
      isPast: isBefore(eventDate, today),
      isToday: format(eventDate, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
    };
  }).sort((a, b) => milestoneDayToNumber(a.day) - milestoneDayToNumber(b.day));
}

export function calculateProgress(launchDateStr) {
  if (!launchDateStr) return 0;
  
  const launchDate = startOfDay(parseISO(launchDateStr));
  const startDate = addDays(launchDate, -30);
  const endDate = addDays(launchDate, 60);
  const today = startOfDay(new Date());

  if (isBefore(today, startDate)) return 0;
  if (isBefore(endDate, today)) return 100;

  const totalDays = 90;
  const elapsedDays = differenceInDays(today, startDate);
  
  return Math.min(100, Math.max(0, Math.round((elapsedDays / totalDays) * 100)));
}

function milestoneDayToNumber(day) {
  return day;
}

export function getDailyTasks(launchDateStr, singleName, lyrics = '', refreshIndex = 0, lang = 'es') {
  if (!launchDateStr) return getDefaultTasks(singleName);
  
  const target = startOfDay(parseISO(launchDateStr));
  const today = startOfDay(new Date());
  const diffDays = differenceInDays(target, today);

  const matrix = CREATIVE_MATRIX[lang] || CREATIVE_MATRIX['es'];
  
  // Extraer frases de la letra
  const lyricsLines = lyrics.split('\n').filter(line => line.trim().length > 10);
  const hookLine = lyricsLines.length > 0 
    ? lyricsLines[(refreshIndex + Math.abs(diffDays)) % lyricsLines.length].trim() 
    : null;

  // Motor Combinatorio
  const hook = matrix.hooks[(refreshIndex + Math.abs(diffDays)) % matrix.hooks.length];
  const visual = matrix.visuals[(refreshIndex * 2 + Math.abs(diffDays)) % matrix.visuals.length];
  const cta = matrix.ctas[(refreshIndex * 3 + Math.abs(diffDays)) % matrix.ctas.length];
  
  // Construir el Copy Viral
  let finalCaption = `${hook}\n\n${hookLine ? `"${hookLine}"` : ''}\n\n${cta}`;
  
  // Tips dinámicos
  const tip1 = DYNAMIC_TIPS[(refreshIndex) % DYNAMIC_TIPS.length];
  const tip2 = DYNAMIC_TIPS[(refreshIndex + 1) % DYNAMIC_TIPS.length];
  const tip3 = DYNAMIC_TIPS[(refreshIndex + 2) % DYNAMIC_TIPS.length];
  
  return [
    {
      id: 'caption',
      type: 'COPY PARA TIKTOK/REELS',
      title: finalCaption,
      icon: 'sparkles',
      color: 'text-neon',
      bgColor: 'bg-neon/10',
      tip: `Sugerencia Visual: ${visual}`
    },
    {
      id: 'asset',
      type: 'PACK DE ASSETS',
      title: diffDays > 0 ? `Pre-save Story y Teaser de ${singleName || 'tu track'}.` : `Out Now Story y YouTube Thumbnail.`,
      icon: 'download',
      color: 'text-violet',
      bgColor: 'bg-violet/10',
      tip: tip2
    },
    {
      id: 'action',
      type: 'ACCIÓN DE CRECIMIENTO',
      title: diffDays > 0 ? "Envía el link de pre-save a 5 fans activos." : "Actualiza tu 'Artist Pick' en Spotify con el nuevo track.",
      icon: 'share',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      tip: tip3
    }
  ];
}

function getDefaultTasks(singleName) {
  return [
    { id: 'caption', type: 'COPY PARA TIKTOK/REELS', title: `¡Próximamente: ${singleName || 'tu nueva música'}!`, icon: 'sparkles', color: 'text-neon', bgColor: 'bg-neon/10', tip: DYNAMIC_TIPS[0] },
    { id: 'asset', type: 'PACK DE ASSETS', title: 'Generando assets visuales...', icon: 'download', color: 'text-violet', bgColor: 'bg-violet/10', tip: DYNAMIC_TIPS[1] },
    { id: 'action', type: 'ACCIÓN DE CRECIMIENTO', title: 'Prepara tu estrategia de fans.', icon: 'share', color: 'text-blue-400', bgColor: 'bg-blue-500/10', tip: DYNAMIC_TIPS[2] }
  ];
}
