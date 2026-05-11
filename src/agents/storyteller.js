/**
 * Simula el Agente Storyteller procesando el brief para generar opciones de copy.
 * @param {Object} brief - Datos del formulario (artist, single, story, mood)
 * @returns {Array} Un array con 3 opciones de copy generadas.
 */
export const generateCopies = (brief) => {
  const { artist, single, story, mood } = brief;
  
  // En un entorno real, esto haría una llamada a una API de IA.
  // Aquí usamos plantillas basadas en el "mood".
  
  const hashtags = `#${artist.replace(/\s+/g, '')} #${single.replace(/\s+/g, '')} #NewMusic`;

  return [
    {
      id: 1,
      style: 'Emocional / Introspectivo',
      text: `Esta canción nació de algo muy profundo: ${story || 'una experiencia que necesitaba contar'}. "${single}" es más que música para mí. Espero que puedan conectarse con ella tanto como yo lo hice al crearla. 🖤✨\n\n${hashtags} #IndependentArtist`
    },
    {
      id: 2,
      style: 'Misterioso / Teaser',
      text: `El ambiente está cambiando... 🌪️ Preparando el terreno para algo que suena muy ${mood || 'único'}. Falta poco para que escuchen "${single}". ¿Están listos? 👁️\n\n${hashtags} #ComingSoon`
    },
    {
      id: 3,
      style: 'Directo / Enérgico',
      text: `¡Gente! 🔥 Acabo de soltar un adelanto de mi nuevo tema "${single}". Le pusimos toda la energía y el vibe es increíblemente ${mood || 'fuerte'}. Vayan al link en bio para hacer pre-save YA. 🚀💥\n\n${hashtags} #NewRelease`
    }
  ];
};
