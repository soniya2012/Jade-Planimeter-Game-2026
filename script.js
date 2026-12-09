
// Game Sound Effects

const gameAudioContext = new (window.AudioContext || window.webkitAudioContext)();

function playGameSound(frequency = 600, duration = 0.15) {
    if (gameAudioContext.state === "suspended") {
        gameAudioContext.resume();
    }

    const oscillator = gameAudioContext.createOscillator();
    const gain = gameAudioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.15, gameAudioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        gameAudioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(gameAudioContext.destination);

    oscillator.start();
    oscillator.stop(gameAudioContext.currentTime + duration);
}

function playSuccessSound() {
    playGameSound(800, 0.2);
}

function playClickSound() {
    playGameSound(450, 0.1);
}

function playErrorSound() {
    playGameSound(180, 0.2);
}
