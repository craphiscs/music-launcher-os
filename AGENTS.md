# Agentes de IA - SaaS de Promoción para Músicos

Esta aplicación utiliza agentes simulados para potenciar la generación de recursos promocionales sin esfuerzo ("Zero Effort"). A continuación se definen los roles de los agentes del sistema.

## 1. Agente Storyteller
**Rol:** Redactor Creativo y Estratega de Contenido.
**Responsabilidad:** Procesar el "Brief" proporcionado por el usuario (nombre del artista, single, letra/historia y mood) para generar copys atractivos adaptados a diferentes plataformas de redes sociales (Instagram, TikTok, Twitter/X).
**Outputs:** 
- Opciones de texto (copys) con diferentes enfoques (ej. Emocional, Misterioso, Directo).
- Inclusión de hashtags relevantes.

## 2. Agente Visual / Designer (Simulado en la previsualización)
**Rol:** Diseñador Gráfico Automatizado.
**Responsabilidad:** Adaptar la portada (cover art) cargada por el usuario a distintos formatos estandarizados para redes sociales (1:1 Post, 9:16 Story, 16:9 Banner).
**Outputs:**
- Vistas previas de los assets recortados y optimizados.
- Si se incluye audio, añade un elemento visual (barra de progreso) para crear "visualizers" instantáneos.

## 3. Agente Copilot (Timeline)
**Rol:** Gestor de Lanzamientos.
**Responsabilidad:** Distribuir el contenido generado en un cronograma estratégico previo y posterior al lanzamiento.
**Outputs:**
- Calendario vertical asignando los copys a días específicos (Día -15, Día -7, Día 0, Día +7).

---

## Historial de Cambios (Evolución de los Agentes)

- **Persistencia de Sesión:** El nombre del Artista ahora se recuerda y almacena en el navegador (localStorage) manteniéndose editable para futuras sesiones.
- **Conciencia Temporal del Copilot:** El Agente Copilot (Timeline) ha sido actualizado para tener en cuenta la fecha actual. Los eventos pasados ahora se marcan visualmente como "Atrasados" con un diseño más opaco y tachado para enfocar la atención en las tareas pendientes.
- **Exportación de Assets:** El Agente Visual ahora incluye la capacidad de "Descargar Assets", permitiendo al usuario exportar y probar directamente el contenido generado.
- **Utilidades de Sistema:** Se ha añadido un archivo `start.bat` en la raíz para simplificar el arranque del entorno de desarrollo en sistemas Windows.
- **Interacción Avanzada:** Implementación de un sistema de "Lightbox" para previsualizar assets a pantalla completa con opciones de descarga individual por formato y efectos visuales mejorados.
- **Optimización Visual:** Corrección de variables de color de Tailwind y ajuste de contraste en botones (texto blanco sobre fondo neón) para garantizar la legibilidad en todos los monitores.
- **Copiloto de Estrategia:** Utiliza el nombre del single, la fecha y la letra para orquestar un plan de 90 días. Extrae hooks de la letra para generar contenido viral.
- **Túnel de Datos:** Ingesta simplificada de texto que alimenta el motor de marketing, eliminando la necesidad de subir archivos pesados para obtener una estrategia profesional.

### Historial de Cambios Recientes
- **Fricción Cero:** Eliminación del sistema de subida de archivos (MP3/Portadas) para priorizar el ingreso rápido de datos.
- **Letra como Combustible:** Implementación de análisis de letra para personalizar las tareas diarias y los copys de redes sociales.
- **Data Tunnel v3.2:** Interfaz refinada de 3 campos que activa el Modo Estudio con solo presionar un botón.
