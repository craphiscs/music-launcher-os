/**
 * Transcriptor de Audio Local - Versión Robusta para Next.js
 * Evita imports estáticos que causan errores de inicialización en el navegador.
 */

let transcriberInstance = null;

export async function transcribeAudio(audioBuffer) {
    try {
        // Carga dinámica de la librería para evitar errores de evaluación de módulo al inicio
        const { pipeline, env } = await import('@xenova/transformers');

        // Configuración interna
        env.allowLocalModels = false;
        env.allowRemoteModels = true;
        env.useBrowserCache = true;

        if (!transcriberInstance) {
            console.log("Iniciando pipeline de IA...");
            transcriberInstance = await pipeline('automatic-speech-recognition', 'Xenova/whisper-tiny.en', {
                // Forzamos el uso de Web Workers o WebGPU si estuviera disponible en el futuro
            });
        }
        
        // Whisper necesita audio a 16kHz
        const audioData = await preprocessAudio(audioBuffer);
        
        console.log("Procesando audio con IA...");
        const output = await transcriberInstance(audioData, {
            chunk_length_s: 30,
            stride_length_s: 5,
            task: 'transcribe',
            return_timestamps: false,
        });
        
        return output.text;
    } catch (error) {
        console.error("Error crítico en el motor de IA:", error);
        throw error; // El frontend manejará el fallback
    }
}

async function preprocessAudio(audioBuffer) {
    const offlineCtx = new OfflineAudioContext(1, audioBuffer.duration * 16000, 16000);
    const source = offlineCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(offlineCtx.destination);
    source.start();
    const renderedBuffer = await offlineCtx.startRendering();
    return renderedBuffer.getChannelData(0);
}
