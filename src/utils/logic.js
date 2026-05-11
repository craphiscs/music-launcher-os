import { addDays, subDays, format, isBefore, startOfDay } from 'date-fns';

/**
 * Genera el cronograma de lanzamiento basado en la fecha proporcionada.
 * @param {Date|string} releaseDate - La fecha de lanzamiento elegida por el usuario.
 * @returns {Array} Un array de objetos con las fechas clave y el día relativo.
 */
export const generateLaunchTimeline = (releaseDate) => {
  if (!releaseDate) return [];
  
  // The releaseDate input from type="date" is usually parsed as midnight UTC
  // To avoid timezone shift issues, let's parse it locally
  const parts = releaseDate.split('-');
  const baseDate = parts.length === 3 
    ? new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]))
    : new Date(releaseDate);
    
  const today = startOfDay(new Date());

  const events = [
    {
      relativeDay: '-15',
      label: 'Día -15: Teaser',
      dateObj: subDays(baseDate, 15),
      description: 'Genera expectativa. Muestra un breve vistazo visual o de audio sin revelar demasiado.'
    },
    {
      relativeDay: '-7',
      label: 'Día -7: Historia',
      dateObj: subDays(baseDate, 7),
      description: 'Comparte la inspiración o el concepto detrás de la canción.'
    },
    {
      relativeDay: '0',
      label: 'Día 0: LANZAMIENTO',
      dateObj: baseDate,
      description: '¡El single ya está disponible! Llamado a la acción principal para escuchar.'
    },
    {
      relativeDay: '+7',
      label: 'Día +7: Agradecimiento / Detrás de escena',
      dateObj: addDays(baseDate, 7),
      description: 'Agradece el apoyo, comparte cómo se hizo el track o anécdotas adicionales.'
    }
  ];

  return events.map(event => ({
    ...event,
    date: format(event.dateObj, 'MMM dd, yyyy'),
    isPast: isBefore(event.dateObj, today)
  }));
};
