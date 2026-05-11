export const LAUNCH_MILESTONES = [
  // T-30: PREPARACIÓN (Cannon Method)
  { day: -30, label: 'SFVs & Captions', category: 'content', description: 'Preparar 15-30 Short Form Videos y redactar captions. Guardar en borradores.' },
  { day: -29, label: 'Checklist Técnico', category: 'legal', description: 'Registro en ASCAP/BMI, SoundExchange y Songtrust. ¡Sin esto no hay cobro!' },
  { day: -28, label: 'Spotify Pitch', category: 'critical', description: 'Enviar el Pitch editorial en Spotify for Artists. Ventana crítica abierta.' },
  
  // T-21: EXPECTATIVA (Erhart Strategy)
  { day: -21, label: 'Mystery Posts', category: 'marketing', description: 'Posts de misterio y expectativa para activar el algoritmo.' },
  
  // T-14: CONVERSIÓN (Pre-save)
  { day: -14, label: 'Pre-save Launch', category: 'marketing', description: 'Lanzamiento del link de Pre-save y tweets de Tribly.' },
  
  // T-1: CONFIGURACIÓN FINAL
  { day: -1, label: 'Brand Update', category: 'technical', description: 'Actualización de fotos de perfil y banners en todas las plataformas.' },

  // DÍA T-0: LANZAMIENTO (The Closer)
  { day: 0, label: 'Midnight Blast', category: 'critical', description: 'Email marketing y secuencia de anuncios de lanzamiento a medianoche.' },
  
  // POST-LANZAMIENTO (Retention & Growth)
  { day: 2, label: 'Artist Pick & Story', category: 'technical', description: 'Actualizar Artist Pick y publicar "Emotional Storytelling" del track.' },
  { day: 7, label: 'Quick Win: Hot Market', category: 'growth', description: 'Campaña de agradecimiento personalizada para activar fans promotores.' },
  { day: 15, label: 'Lyric Video Day', category: 'content', description: 'Estreno de Lyric Video y refuerzo de retención.' },
  { day: 29, label: 'Music Video (The Big One)', category: 'content', description: 'Estreno de Video Musical oficial. Máximo impacto visual.' },
  { day: 60, label: 'Retrospective', category: 'growth', description: 'Análisis de CRM: ¿Cuántos seguidores pasaron a ser promotores?' }
];

export const QUICK_WINS = [
  { id: 'qw1', title: 'Generar Ninja Pitch', description: 'Cerrar fechas de booking con el script de ayuda gratuita.' },
  { id: 'qw2', title: 'Descargar Pack de Hoy', description: 'Obtén los assets del día según tu timeline.' },
  { id: 'qw3', title: 'Checklist Técnico', description: 'Verifica tus registros legales en 1 clic.' }
];

export const ERHART_SCRIPTS = {
  free_help: "Estoy ayudando a [Nicho] a lograr [Resultado] sin [Dolor]. ¿Te gustaría que te ayude con eso?",
  ninja_pitch: "He visto que programas [Género]. Estoy ayudando a salas a llenar sus fechas de [Mes] con [Estilo]. ¿Hablamos?"
};

export const CREATIVE_MATRIX = {
  es: {
    hooks: [
      "POV: Encontraste la canción que define tu semana.",
      "No puedo dejar de escuchar esta parte...",
      "Escribe en el centro: 'Esa canción que no sabías que necesitabas'.",
      "He guardado esto por meses y ya casi sale.",
      "Dime si esta frase te representa tanto como a mí.",
      "POV: Vas conduciendo a las 3 AM y suena esto.",
      "Si te gusta el [Mood], tienes que escuchar esto.",
      "Storytime de cómo escribí esto en mi habitación..."
    ],
    visuals: [
      "Graba caminando hacia la cámara en la calle con luz de atardecer.",
      "Un clip de 7 segundos enseñando solo tus ojos y el texto arriba.",
      "Usa el filtro 'Blanco y Negro' y graba en el espejo del baño.",
      "Muestra clips rápidos de tu proceso creativo o de tu día.",
      "Graba el cielo o el suelo mientras caminas con este audio de fondo.",
      "Haz un lip-sync exagerado solo de esta frase.",
      "Graba un video 'Get Ready With Me' pero sin hablar, solo con la música.",
      "Pon el móvil en el suelo y camina por encima de él."
    ],
    ctas: [
      "Guarda este audio para cuando salga el track.",
      "Link en mi biografía para el pre-save.",
      "Dime qué sientes del 1 al 10. 👇",
      "Etiqueta a esa persona en la que pensaste.",
      "Sálvala en tu playlist de Spotify ahora.",
      "Comparte esto en tus historias si te gustó.",
      "Escribe 'YO' si quieres escuchar el previo completo.",
      "Corre al link de mi perfil, ¡ya está fuera!"
    ]
  },
  en: {
    hooks: [
      "POV: You found the song of your summer.",
      "I can't stop listening to this specific part...",
      "Text in the middle: 'The song you didn't know you needed'.",
      "I've been gatekeeping this for months.",
      "Tell me if this line hits as hard for you as it does for me.",
      "POV: Driving at 3 AM and this comes on.",
      "If you're into [Mood] music, this is for you.",
      "Storytime on how I wrote this in my bedroom..."
    ],
    visuals: [
      "Walk towards the camera during golden hour.",
      "7-second clip showing just your eyes with text above.",
      "Use a B&W filter in front of a mirror.",
      "Show quick clips of your day or creative process.",
      "Film the sky while walking with this audio.",
      "Exaggerated lip-sync of just this line.",
      "A silent 'Get Ready With Me' with just the music.",
      "Phone on the floor, walk over it."
    ],
    ctas: [
      "Save this audio for when the track drops.",
      "Link in bio for pre-save.",
      "Rate this 1-10 in the comments. 👇",
      "Tag that one person this reminds you of.",
      "Add this to your Spotify playlist now.",
      "Share to your stories if you vibe with this.",
      "Comment 'ME' for the full preview.",
      "Check the link in my profile, it's out now!"
    ]
  }
};

export const DYNAMIC_TIPS = [
  "Tip: Graba este video con luz natural frente a una ventana.",
  "Tip: Usa un mensaje de voz para contactar fans, es 10x más efectivo.",
  "Tip: Pon el texto en el centro de la pantalla, evita los bordes.",
  "Tip: Sube esto a tus Mejores Amigos de Instagram primero para ver la reacción.",
  "Tip: Usa una transición rápida cuando entre el beat de la canción.",
  "Tip: Responde a los primeros 5 comentarios con una pregunta para generar engagement.",
  "Tip: Graba en vertical (9:16), nunca en horizontal para Reels/TikTok.",
  "Tip: Si te equivocas al hablar, déjalo. Lo natural conecta más.",
  "Tip: Usa los subtítulos automáticos de la app, facilitan el consumo sin audio.",
  "Tip: Etiqueta la ubicación si es un video en exteriores."
];
