let currentAudio = null;

function stopAll() {
    // Detener MP3
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
    // Detener Voz
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
}

function playSound(file) {
    stopAll();
    console.log("Intentando reproducir: " + file);

    currentAudio = new Audio(file);
    
    // El navegador necesita una interacción (clic) para permitir audio
    currentAudio.play().catch(error => {
        console.error("Error de audio:", error);
        alert("Haz clic en la pantalla e intenta de nuevo. Verifica que el archivo existe en assets/");
    });
}

function showCredits() {
    stopAll();
    
    const texto = "Juan Andres Tellez Vanegas";
    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = 'es-ES';
    
    window.speechSynthesis.speak(utterance);
}