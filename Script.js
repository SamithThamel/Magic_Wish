// ==================== GLOBAL VARIABLES ====================
let username = '';
let audioPlaying = false;

// ==================== DOM ELEMENTS ====================
const entryPortal = document.getElementById('entry-portal');
const mainPage = document.getElementById('main-page');
const usernameInput = document.getElementById('username-input');
const continueBtn = document.getElementById('continue-btn');
const greetingText = document.getElementById('greeting-text');
const bgAudio = document.getElementById('bg-audio');
const audioControl = document.getElementById('audio-control');
const snowCanvas = document.getElementById('snow-canvas');

// ==================== USERNAME ENTRY ====================
// Focus input on load
window.addEventListener('load', () => {
    usernameInput.focus();
});

// Enter key support
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleContinue();
    }
});

// Continue button click
continueBtn.addEventListener('click', handleContinue);

function handleContinue() {
    username = usernameInput.value.trim();
    
    if (username === '') {
        // Shake animation for empty input
        usernameInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            usernameInput.style.animation = '';
        }, 500);
        return;
    }

    // Store username
    sessionStorage.setItem('username', username);

    // Transition to main page
    entryPortal.classList.add('fade-out');
    
    setTimeout(() => {
        entryPortal.classList.add('hidden');
        mainPage.classList.remove('hidden');
        
        // Start experiences
        startBackgroundAudio();
        startTypewriterEffect();
        initSnowAnimation();
    }, 800);
}

// Shake animation keyframes (added dynamically)
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// ==================== BACKGROUND AUDIO ====================
function startBackgroundAudio() {
    bgAudio.play().catch(err => {
        console.log('Audio autoplay prevented:', err);
    });
    audioPlaying = true;
}

// Audio control toggle
audioControl.addEventListener('click', () => {
    if (audioPlaying) {
        bgAudio.pause();
        audioControl.classList.add('muted');
        audioPlaying = false;
    } else {
        bgAudio.play();
        audioControl.classList.remove('muted');
        audioPlaying = true;
    }
});

// ==================== TYPEWRITER EFFECT ====================
function startTypewriterEffect() {
    const message = `Happy Birthday, ${username}! 🎉🎂✨`;
    let index = 0;

    greetingText.textContent = '';

    function typeCharacter() {
        if (index < message.length) {
            greetingText.textContent += message.charAt(index);
            index++;
            setTimeout(typeCharacter, 100); // Typing speed
        } else {
            // Remove cursor after typing completes
            setTimeout(() => {
                greetingText.style.setProperty('--cursor-display', 'none');
            }, 1000);
        }
    }

    typeCharacter();
}

// ==================== SNOW ANIMATION ====================
function initSnowAnimation() {
    const ctx = snowCanvas.getContext('2d');
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;

    const snowflakes = [];
    const numberOfSnowflakes = 150;

    // Snowflake class
    class Snowflake {
        constructor() {
            this.reset();
            this.y = Math.random() * snowCanvas.height;
        }

        reset() {
            this.x = Math.random() * snowCanvas.width;
            this.y = -10;
            this.radius = Math.random() * 3 + 1;
            this.speed = Math.random() * 1 + 0.5;
            this.drift = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.6 + 0.4;
        }

        update() {
            this.y += this.speed;
            this.x += this.drift;

            // Reset snowflake when it goes off screen
            if (this.y > snowCanvas.height) {
                this.reset();
            }

            if (this.x > snowCanvas.width || this.x < 0) {
                this.x = Math.random() * snowCanvas.width;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.fill();
            ctx.closePath();
        }
    }

    // Create snowflakes
    for (let i = 0; i < numberOfSnowflakes; i++) {
        snowflakes.push(new Snowflake());
    }

    // Animation loop
    function animateSnow() {
        ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

        snowflakes.forEach(snowflake => {
            snowflake.update();
            snowflake.draw();
        });

        requestAnimationFrame(animateSnow);
    }

    animateSnow();

    // Handle window resize
    window.addEventListener('resize', () => {
        snowCanvas.width = window.innerWidth;
        snowCanvas.height = window.innerHeight;
    });
}

// ==================== ADDITIONAL ENHANCEMENTS ====================
// Prevent right-click on video (optional)
const bgVideo = document.getElementById('bg-video');
bgVideo.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Add subtle mouse parallax effect to greeting (optional enhancement)
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        
        if (greetingText) {
            greetingText.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
    });
}