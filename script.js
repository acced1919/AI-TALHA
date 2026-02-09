
// Configuration
const config = {
    autoAdvanceDelay: 5000,
    particlesEnabled: true,
};

// State
let currentStep = 0;
let isPlaying = false;
let audioContext = null;

// Steps Data - Fully Automatic "Reel" Style
const steps = [
    {
        type: 'auto',
        showBear: true,
        text: "<span class='text-romantic text-5xl'>Jado di</span> tere naam haseen ae 🌹",
        subtext: "Your name is the most beautiful sound...",
        voiceText: "Jado di tere naam haseen ae"
    },
    {
        type: 'auto',
        showBear: true,
        text: "Tu haseen tera naam haseen ae ✨",
        subtext: "You are breathtakingly beautiful.",
        voiceText: "Tu haseen tera naam haseen ae"
    },
    {
        type: 'auto',
        showBear: true,
        text: "For My <span class='text-pink-400'>Haseen Girl</span> ❤️",
        subtext: "This is just for you...",
        voiceText: "For My Haseen Girl"
    },
    {
        type: 'auto', // AUTOMATIC
        showBear: true,
        text: "Are you ready?",
        subtext: "Take a deep breath...",
        voiceText: "Are you really ready to know?"
    },
    {
        type: 'auto', // AUTOMATIC
        showBear: true,
        text: "I have a little secret… 🤫",
        subtext: "And trust me, only YOU deserve this ✨",
        voiceText: "I have a little secret for you."
    },
    {
        type: 'auto',
        showBear: true,
        text: "Tere ishq da jaam haseen ae 🍷",
        subtext: "Your love is intoxicating...",
        voiceText: "Tere ishq da jaam haseen ae"
    },
    {
        type: 'final',
        showBear: true,
        text: "Eh be-matlabi zindagi…",
        subtext: "But with you, it's everything. ❤️ I Love You!",
        voiceText: "Eh be-matlabi zindagi"
    }
];

// Elements
const mainText = document.getElementById('main-text');
const subText = document.getElementById('sub-text');
const buttonContainer = document.getElementById('button-container');
const bgMusic = document.getElementById('bg-music');
const startOverlay = document.getElementById('start-overlay');
const characterContainer = document.getElementById('character-container');

// Sound Setup
const synth = window.speechSynthesis;
let voices = [];

function loadVoices() {
    voices = synth.getVoices();
}

if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
}

function speak(text) {
    if (synth.speaking) {
        console.error('speechSynthesis.speaking');
        // Do not return, we might want to cancel and speak new?
        synth.cancel();
    }
    if (text !== '') {
        const utterThis = new SpeechSynthesisUtterance(text);
        // Clean HTML tags from text
        const cleanText = text.replace(/<[^>]*>?/gm, '');
        utterThis.text = cleanText;

        const preferredVoice = voices.find(voice =>
            (voice.name.includes('Google') && (voice.lang === 'hi-IN' || voice.lang === 'en-IN')) ||
            (voice.name.includes('Female'))
        );

        if (preferredVoice) {
            utterThis.voice = preferredVoice;
        }

        utterThis.pitch = 1.0;
        utterThis.rate = 0.9;
        utterThis.volume = 1;

        synth.speak(utterThis);
    }
}

// Initialization
startOverlay.addEventListener('click', () => {
    // Unlock Audio Context and Play Immediately
    bgMusic.muted = false;
    bgMusic.volume = 0.8;
    bgMusic.currentTime = 0;
    bgMusic.play().then(() => {
        console.log("Music started!");
    }).catch(error => {
        console.log("Audio autoplay failed:", error);
    });

    // Hide Overlay
    gsap.to(startOverlay, { opacity: 0, scale: 1.1, duration: 1, ease: "power2.inOut", onComplete: () => startOverlay.style.display = 'none' });

    // Start Flow
    isPlaying = true;
    showStep(0);
    startPetalRain();
});

// Main Flow Control
function showStep(index) {
    if (index >= steps.length) return;

    const step = steps[index];
    currentStep = index;

    // Speak
    speak(step.voiceText || step.text);

    // Fade Out Old Content
    const tl = gsap.timeline();

    tl.to([mainText, subText, buttonContainer], {
        y: -30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.in",
        onComplete: () => {
            // Update DOM
            mainText.innerHTML = step.text;
            subText.innerHTML = step.subtext || '';

            // Handle Character Animation (Pop In)
            if (index === 0) {
                characterContainer.classList.remove('hidden');
                gsap.fromTo(characterContainer,
                    { opacity: 0, scale: 0.5, y: 50 },
                    { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: "elastic.out(1, 0.6)" }
                );
            } else {
                // Subtle bounce for new step
                gsap.fromTo(characterContainer, { scale: 1 }, { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1 });
            }

            if (currentStep === 6) { // Final Step
                confettiHeartExplosion();
            }

            // Handle Buttons
            buttonContainer.innerHTML = '';
            buttonContainer.classList.remove('hidden');

            // NO BUTTONS FOR AUTO STEPS
            if (step.type === 'interactive') {
                buttonContainer.style.display = 'flex';
                // ... (Logic removed for auto steps)
            } else {
                buttonContainer.style.display = 'none';
            }
        }
    });

    // Fade In New Content
    tl.to([mainText, subText], {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });

    if (step.type === 'interactive') {
        tl.to(buttonContainer, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: 0.2
        });
    }

    // Auto Advance
    if (step.type === 'auto') {
        setTimeout(() => {
            if (currentStep === index) nextStep();
        }, config.autoAdvanceDelay);
    }
}

function nextStep() {
    currentStep++;
    confettiHeartExplosion();
    if (currentStep < steps.length) {
        showStep(currentStep);
    }
}

// Confetti Explosion
function confettiHeartExplosion() {
    const defaults = {
        spread: 360,
        ticks: 100,
        gravity: 0,
        decay: 0.94,
        startVelocity: 30,
        shapes: ['heart'],
        colors: ['#ff0a54', '#ff477e', '#ff7096', '#ff85a1']
    };

    confetti({ ...defaults, particleCount: 50, scalar: 2 });
    confetti({ ...defaults, particleCount: 25, scalar: 3 });
}

// Falling Rose Petals Function
function startPetalRain() {
    const container = document.getElementById('petals');
    const colors = ['#ff0a54', '#ff477e', '#ff7096', '#ff85a1', '#fb6f92'];

    setInterval(() => {
        const petal = document.createElement('div');
        petal.classList.add('petal');

        // Random properties
        const size = Math.random() * 12 + 8;
        const startLeft = Math.random() * 100;
        const duration = Math.random() * 5 + 6; // Slower fall
        const color = colors[Math.floor(Math.random() * colors.length)];

        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${startLeft}vw`;
        petal.style.background = `radial-gradient(circle at 30% 30%, ${color}, #ff0a54)`; // Gradient petal
        petal.style.animationDuration = `${duration}s`;

        container.appendChild(petal);

        // Remove after animation
        setTimeout(() => {
            petal.remove();
        }, duration * 1000);
    }, 400);
}
