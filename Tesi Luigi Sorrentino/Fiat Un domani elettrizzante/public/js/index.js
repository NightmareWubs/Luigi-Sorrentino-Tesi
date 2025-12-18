// Seleziona il pulsante di download usando la classe
const downloadButton = document.querySelector('.custom-outline-btn');

// Aggiunge un listener che esegue del codice quando viene cliccato il pulsante
downloadButton.addEventListener('click', () => {
    // Aggiunge la classe wave-effect
    downloadButton.classList.add('wave-effect');

    // Rimuovi la classe dopo che l'animazione è finita
    setTimeout(() => {
        downloadButton.classList.remove('wave-effect');
    }, 500); // Corrisponde alla durata della transizione dell'effetto "onda"
});