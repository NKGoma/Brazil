// ============================================
// BRAZILIAN TRAVEL ITINERARY - JAVASCRIPT
// ============================================

// Global variables
let musicPlaying = false;
let soundEnabled = true;

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initMusicToggle();
    initSoundEffects();
    initScrollAnimations();
    initCardInteractions();
    createParticles();
    initShareFunctions();

    console.log('🇧🇷 Brazil Travel Website Loaded!');
});

// ============================================
// STICKY NAVIGATION
// ============================================

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const heroHeight = document.querySelector('.hero').offsetHeight;

    window.addEventListener('scroll', function() {
        if (window.scrollY > heroHeight - 100) {
            navbar.classList.add('visible');
        } else {
            navbar.classList.remove('visible');
        }
    });

    // Smooth scroll for nav links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// BACKGROUND MUSIC - BRAZILIAN SAMBA STYLE
// ============================================

function initMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');

    let audioContext = null;
    let masterGain = null;
    let sambaInterval = null;
    let bossaNovaInterval = null;

    musicToggle.addEventListener('click', function() {
        if (!musicPlaying) {
            // Start background music
            startBrazilianMusic();
            musicToggle.classList.add('playing');
            musicPlaying = true;
            showNotification('🎵 Samba On! 🇧🇷');
        } else {
            // Stop background music
            stopBrazilianMusic();
            musicToggle.classList.remove('playing');
            musicPlaying = false;
            showNotification('🔇 Music Off');
        }
    });

    function startBrazilianMusic() {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            masterGain = audioContext.createGain();
            masterGain.gain.setValueAtTime(0.08, audioContext.currentTime);
            masterGain.connect(audioContext.destination);

            // Bossa nova chord progression
            const bossaNovaChords = [
                [261.63, 329.63, 392.00], // C major
                [293.66, 369.99, 440.00], // D minor
                [246.94, 311.13, 369.99], // G major
                [261.63, 329.63, 392.00]  // C major
            ];

            let chordIndex = 0;

            // Play chords in bossa nova rhythm
            bossaNovaInterval = setInterval(() => {
                if (musicPlaying) {
                    playChord(bossaNovaChords[chordIndex], audioContext, masterGain, 0.6);
                    chordIndex = (chordIndex + 1) % bossaNovaChords.length;
                }
            }, 2000);

            // Add samba rhythm percussion
            startSambaRhythm(audioContext, masterGain);

        } catch (e) {
            console.log('Audio context error:', e);
        }
    }

    function playChord(frequencies, context, destination, duration) {
        frequencies.forEach((freq, index) => {
            const osc = context.createOscillator();
            const gain = context.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, context.currentTime);

            gain.gain.setValueAtTime(0, context.currentTime);
            gain.gain.linearRampToValueAtTime(0.03, context.currentTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);

            osc.connect(gain);
            gain.connect(destination);

            osc.start(context.currentTime);
            osc.stop(context.currentTime + duration);
        });
    }

    function startSambaRhythm(context, destination) {
        // Samba rhythm pattern
        const sambaPattern = [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75];
        let beatIndex = 0;

        sambaInterval = setInterval(() => {
            if (musicPlaying) {
                // High percussion (agogô sound)
                playSambaHit(context, destination, 800 + Math.random() * 200, 0.08);

                // Bass drum on beats 1 and 3
                if (beatIndex % 4 === 0) {
                    playSambaHit(context, destination, 80, 0.15);
                }

                beatIndex++;
            }
        }, 250); // 240 BPM samba feel
    }

    function playSambaHit(context, destination, frequency, duration) {
        const osc = context.createOscillator();
        const gain = context.createGain();
        const filter = context.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(frequency, context.currentTime);

        filter.type = 'highpass';
        filter.frequency.setValueAtTime(frequency * 0.8, context.currentTime);

        gain.gain.setValueAtTime(0.12, context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(destination);

        osc.start(context.currentTime);
        osc.stop(context.currentTime + duration);
    }

    function stopBrazilianMusic() {
        if (sambaInterval) {
            clearInterval(sambaInterval);
            sambaInterval = null;
        }
        if (bossaNovaInterval) {
            clearInterval(bossaNovaInterval);
            bossaNovaInterval = null;
        }
        if (audioContext) {
            audioContext.close();
            audioContext = null;
        }
        if (masterGain) {
            masterGain = null;
        }
    }
}

// ============================================
// SOUND EFFECTS
// ============================================

function initSoundEffects() {
    const dayCards = document.querySelectorAll('.day-card');
    const foodCards = document.querySelectorAll('.food-card');

    // Day card hover sounds
    dayCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const soundType = this.getAttribute('data-sound');
            playSound(soundType);
        });

        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
            playClickSound();
        });
    });

    // Food card interactions
    foodCards.forEach(card => {
        card.addEventListener('click', function() {
            playSound('yum');
            createFloatingEmoji(this);
        });
    });

    // Stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            playPingSound();
        });
    });
}

function playSound(type) {
    if (!soundEnabled) return;

    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    // Different Brazilian-themed sounds for different types
    switch(type) {
        case 'samba':
            playSambaSound(audioContext);
            break;
        case 'beach':
            playBeachSound(audioContext);
            break;
        case 'waterfall':
            playWaterfallSound(audioContext);
            break;
        case 'carnival':
            playCarnivalSound(audioContext);
            break;
        case 'yum':
            playYumSound(audioContext);
            break;
        default:
            playSambaSound(audioContext);
    }
}

function playSambaSound(context) {
    // Quick samba percussion riff
    const times = [0, 0.1, 0.2, 0.3];
    const frequencies = [800, 1000, 900, 1100];

    times.forEach((time, i) => {
        const osc = context.createOscillator();
        const gain = context.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(frequencies[i], context.currentTime + time);

        gain.gain.setValueAtTime(0.15, context.currentTime + time);
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + time + 0.15);

        osc.connect(gain);
        gain.connect(context.destination);

        osc.start(context.currentTime + time);
        osc.stop(context.currentTime + time + 0.15);
    });
}

function playBeachSound(context) {
    // Ocean wave sound
    const osc = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(100, context.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, context.currentTime + 0.5);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, context.currentTime);

    gain.gain.setValueAtTime(0.12, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);

    osc.start(context.currentTime);
    osc.stop(context.currentTime + 0.5);
}

function playWaterfallSound(context) {
    // Rushing water sound
    const bufferSize = context.sampleRate * 0.4;
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.3;
    }

    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();

    source.buffer = buffer;
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2000, context.currentTime);
    filter.Q.setValueAtTime(0.5, context.currentTime);

    gain.gain.setValueAtTime(0.2, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.4);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);

    source.start(context.currentTime);
    source.stop(context.currentTime + 0.4);
}

function playCarnivalSound(context) {
    // Festive carnival whistle + percussion
    const whistle = context.createOscillator();
    const whistleGain = context.createGain();

    whistle.type = 'sine';
    whistle.frequency.setValueAtTime(1500, context.currentTime);
    whistle.frequency.exponentialRampToValueAtTime(2000, context.currentTime + 0.1);
    whistle.frequency.exponentialRampToValueAtTime(1500, context.currentTime + 0.2);

    whistleGain.gain.setValueAtTime(0.2, context.currentTime);
    whistleGain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.3);

    whistle.connect(whistleGain);
    whistleGain.connect(context.destination);

    whistle.start(context.currentTime);
    whistle.stop(context.currentTime + 0.3);

    // Add some percussion hits
    [0.1, 0.2, 0.3].forEach(time => {
        const drum = context.createOscillator();
        const drumGain = context.createGain();

        drum.type = 'triangle';
        drum.frequency.setValueAtTime(200, context.currentTime + time);

        drumGain.gain.setValueAtTime(0.15, context.currentTime + time);
        drumGain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + time + 0.08);

        drum.connect(drumGain);
        drumGain.connect(context.destination);

        drum.start(context.currentTime + time);
        drum.stop(context.currentTime + time + 0.08);
    });
}

function playYumSound(context) {
    // Happy eating sound - ascending cheerful notes
    const notes = [523.25, 659.25, 783.99]; // C, E, G
    notes.forEach((freq, i) => {
        const osc = context.createOscillator();
        const gain = context.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, context.currentTime + i * 0.08);

        gain.gain.setValueAtTime(0.12, context.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + i * 0.08 + 0.2);

        osc.connect(gain);
        gain.connect(context.destination);

        osc.start(context.currentTime + i * 0.08);
        osc.stop(context.currentTime + i * 0.08 + 0.2);
    });
}

function playClickSound() {
    if (!soundEnabled) return;

    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

function playPingSound() {
    if (!soundEnabled) return;

    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 1000;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.15);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    // Add reveal class to elements
    const elementsToReveal = document.querySelectorAll('.day-card, .food-card, .tip-card, .stat-card');
    elementsToReveal.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// ============================================
// CARD INTERACTIONS
// ============================================

function initCardInteractions() {
    // Day cards expand on click
    const dayCards = document.querySelectorAll('.day-card');
    dayCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('expanded');
        });
    });

    // Add hover effect to all interactive cards
    const allCards = document.querySelectorAll('.day-card, .food-card, .tip-card, .stat-card');
    allCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
}

// ============================================
// FLOATING EMOJI ANIMATION
// ============================================

function createFloatingEmoji(element) {
    const emojis = ['🌴', '🥥', '🍹', '☀️', '🏖️', '🎉', '✨', '💚'];
    const emoji = document.createElement('div');
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.position = 'fixed';
    emoji.style.fontSize = '2rem';
    emoji.style.pointerEvents = 'none';
    emoji.style.zIndex = '9999';

    const rect = element.getBoundingClientRect();
    emoji.style.left = rect.left + rect.width / 2 + 'px';
    emoji.style.top = rect.top + 'px';

    document.body.appendChild(emoji);

    // Animate
    let pos = 0;
    let opacity = 1;
    const animation = setInterval(() => {
        pos += 2;
        opacity -= 0.02;
        emoji.style.transform = `translateY(-${pos}px) rotate(${pos}deg)`;
        emoji.style.opacity = opacity;

        if (opacity <= 0) {
            clearInterval(animation);
            document.body.removeChild(emoji);
        }
    }, 20);
}

// ============================================
// PARTICLES BACKGROUND
// ============================================

function createParticles() {
    const hero = document.querySelector('.hero');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float-particle ${Math.random() * 20 + 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
        `;
        hero.appendChild(particle);
    }
}

// ============================================
// NOTIFICATIONS
// ============================================

function showNotification(message) {
    // Remove existing notifications
    const existingNotif = document.querySelector('.notification');
    if (existingNotif) {
        existingNotif.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #4a7c23, #6ba32e);
        color: white;
        padding: 1rem 2rem;
        border-radius: 30px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// SHARE FUNCTIONS
// ============================================

function initShareFunctions() {
    // These functions will be available globally
    window.shareWebsite = shareWebsite;
    window.copyLink = copyLink;
}

function shareWebsite() {
    if (navigator.share) {
        navigator.share({
            title: 'My Brazil Adventure 2026',
            text: 'Check out my 35-day Brazil travel itinerary!',
            url: window.location.href
        })
        .then(() => showNotification('✅ Shared successfully!'))
        .catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback: copy to clipboard
        copyLink();
    }
}

function copyLink() {
    const url = window.location.href;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(url)
            .then(() => {
                showNotification('🔗 Link copied to clipboard!');
            })
            .catch(err => {
                console.error('Failed to copy:', err);
                fallbackCopyTextToClipboard(url);
            });
    } else {
        fallbackCopyTextToClipboard(url);
    }
}

function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
        showNotification('🔗 Link copied!');
    } catch (err) {
        console.error('Fallback: Failed to copy', err);
        showNotification('❌ Failed to copy link');
    }

    document.body.removeChild(textArea);
}

// ============================================
// COUNTDOWN TIMER (Optional)
// ============================================

function updateCountdown() {
    const tripStart = new Date('2026-01-21T00:00:00');
    const now = new Date();
    const diff = tripStart - now;

    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        console.log(`⏰ ${days} days and ${hours} hours until Brazil!`);
    } else {
        console.log('🎉 The adventure has begun!');
    }
}

// Run countdown on load
updateCountdown();

// ============================================
// EASTER EGGS & FUN FEATURES
// ============================================

// Konami code for fun surprise
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activatePartyMode();
    }
});

function activatePartyMode() {
    showNotification('🎉 PARTY MODE ACTIVATED! 🇧🇷');

    document.body.style.animation = 'rainbow 3s linear infinite';

    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(styleSheet);

    // Create confetti
    for (let i = 0; i < 50; i++) {
        setTimeout(() => createConfetti(), i * 100);
    }

    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

function createConfetti() {
    const confetti = document.createElement('div');
    const colors = ['#2d5016', '#4a7c23', '#6ba32e', '#8bc34a', '#ffd700'];
    confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        left: ${Math.random() * 100}%;
        top: -10px;
        border-radius: 50%;
        z-index: 99999;
        pointer-events: none;
    `;
    document.body.appendChild(confetti);

    let pos = -10;
    const fallSpeed = Math.random() * 3 + 2;
    const sway = Math.random() * 100 - 50;

    const fall = setInterval(() => {
        pos += fallSpeed;
        confetti.style.top = pos + 'px';
        confetti.style.transform = `translateX(${Math.sin(pos / 30) * sway}px) rotate(${pos * 3}deg)`;

        if (pos > window.innerHeight) {
            clearInterval(fall);
            confetti.remove();
        }
    }, 20);
}

// ============================================
// RANDOM BRAZIL FACTS
// ============================================

const brazilFacts = [
    "🌳 The Amazon Rainforest produces 20% of the world's oxygen!",
    "⚽ Brazil is the only country to have played in every World Cup!",
    "🏖️ Brazil has over 7,000 kilometers of coastline!",
    "🦜 The Pantanal is the world's largest tropical wetland!",
    "☕ Brazil is the world's largest coffee producer!",
    "🌊 Iguazu Falls is taller than Niagara Falls!",
    "🎭 Carnival in Rio is the world's biggest party!",
    "🐆 The Pantanal has the highest concentration of jaguars!",
    "🌴 Brazil has more than 60,000 species of plants!",
    "🇧🇷 Brazil is the 5th largest country in the world!"
];

// Show random fact on page load
setTimeout(() => {
    const randomFact = brazilFacts[Math.floor(Math.random() * brazilFacts.length)];
    showNotification(randomFact);
}, 3000);

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

// Lazy load images when they're in viewport
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
lazyLoadImages();

// ============================================
// CONSOLE ART
// ============================================

console.log('%c🇧🇷 BRAZIL ADVENTURE 2026 🇧🇷', 'font-size: 24px; font-weight: bold; color: #2d5016;');
console.log('%cJanuary 21 - February 24, 2026', 'font-size: 16px; color: #4a7c23;');
console.log('%c35 Days of Nature, Food & Culture!', 'font-size: 14px; color: #6ba32e;');
console.log('%cTry the Konami code for a surprise! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA', 'font-size: 12px; font-style: italic; color: #8bc34a;');

console.log('  ');
console.log('   🌴        ');
console.log('  🌴🌴🌴      ');
console.log(' 🌴🌴🌴🌴     ');
console.log('    ||        ');
console.log('    ||        ');
console.log('================');
console.log('🏖️ 🇧🇷 ☀️ 🥥 ');
