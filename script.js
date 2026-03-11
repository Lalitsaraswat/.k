// Script.js - Interactive functionality for Get Well Soon Komal

// Audio context for sound
let audioContext = null;
let isSoundOn = false;
let bgMusicInterval = null;

// Messages for different buttons (ALL IN ENGLISH)
const messages = {
    1: "💐 Sending you my best wishes, Komal! Get well soon! 💐\n\nMay you recover quickly and be back to your beautiful self!",
    2: "🌟 You're so strong, Komal! This too shall pass! 🌟\n\nYou have the power to overcome this. Stay positive!",
    3: "🎉 Stay happy and positive, Komal! 🎉\n\nAlways keep smiling, my wonderful friend!"
};

const emojis = {
    1: ['💐', '🌸', '🌺', '🌻', '🌷', '🌹', '🌼', '✨', '💖', '🌾'],
    2: ['🌟', '💪', '✨', '🦋', '🌈', '☀️', '🌻', '💫', '⭐', '🌞'],
    3: ['🎉', '😊', '😄', '🎊', '🥳', '🌸', '🌺', '💃', '🎵', '🌟']
};

// Full message for typing effect (IN ENGLISH)
const fullMessage = `"Get well soon, Komal! 🙏
You are my very best friend and I want you to recover quickly 💪
You are very strong, this is just a small phase 🌈
When you miss me, read this message and smile 😊
I miss you very much 🌸"
<span class="signature">— From Your Friend ✨</span>`;

// Reveal the secret message card
function revealMessage() {
    const card = document.querySelector('.card');
    card.classList.add('flipped');
    playSound();
    
    // Start typing effect after card flips
    setTimeout(() => {
        typeMessage(fullMessage);
    }, 400);
}

// Type message effect
function typeMessage(message) {
    const messageElement = document.getElementById('typedMessage');
    messageElement.innerHTML = '';
    messageElement.classList.add('typing-cursor');
    
    // Strip HTML tags for typing
    const plainText = message.replace(/<[^>]*>/g, '');
    let i = 0;
    const speed = 30;
    
    function type() {
        if (i < plainText.length) {
            // Handle line breaks
            if (plainText.substring(i, i + 1) === '\n') {
                messageElement.innerHTML += '<br>';
            } else {
                messageElement.innerHTML += plainText.charAt(i);
            }
            i++;
            setTimeout(type, speed);
        } else {
            // Add HTML after typing is done
            messageElement.innerHTML = message;
            messageElement.classList.remove('typing-cursor');
        }
    }
    
    type();
}

// Go back to front of card
function goBack() {
    const card = document.querySelector('.card');
    card.classList.remove('flipped');
}

// Trigger celebration based on button click
function triggerCelebration(type) {
    // Show message
    showMessage(messages[type]);
    
    // Create confetti
    createConfetti(type);
    
    // Create floating emojis
    createFloatingEmojis(type);
    
    // Create hearts
    createHearts();
    
    // Play celebration sound
    playSound();
}

// Show message in display area
function showMessage(message) {
    const display = document.getElementById('messageDisplay');
    const text = document.getElementById('messageText');
    
    text.textContent = message;
    display.classList.add('show');
    
    // Hide after 6 seconds
    setTimeout(() => {
        display.classList.remove('show');
    }, 6000);
}

// Create confetti effect with more variety
function createConfetti(type) {
    const container = document.getElementById('confettiContainer');
    const colors = ['#ff6b9d', '#c44569', '#a8e6cf', '#88d8b0', '#dcd6f7', '#a6b1e1', '#f093fb', '#f5576c', '#ffd54f', '#4facfe'];
    
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Random shapes
        const shapes = ['circle', 'square', 'star', 'heart'];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        
        if (shape === 'star') {
            confetti.classList.add('star');
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        } else if (shape === 'heart') {
            confetti.classList.add('heart');
            confetti.style.backgroundColor = '#ff6b9d';
        } else {
            confetti.style.borderRadius = shape === 'circle' ? '50%' : '0';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        }
        
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 0.8 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
        
        // Random size
        const size = Math.random() * 8 + 8;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        container.appendChild(confetti);
        
        // Remove after animation
        setTimeout(() => {
            confetti.remove();
        }, 6000);
    }
}

// Create floating emojis
function createFloatingEmojis(type) {
    const container = document.getElementById('floatingEmojis');
    const emojiList = emojis[type];
    
    for (let i = 0; i < 20; i++) {
        const emoji = document.createElement('div');
        emoji.className = 'floating-emoji';
        emoji.textContent = emojiList[Math.floor(Math.random() * emojiList.length)];
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.animationDelay = Math.random() * 0.6 + 's';
        emoji.style.animationDuration = (Math.random() * 2 + 2.5) + 's';
        
        // Random font size
        const size = Math.random() * 1.5 + 1.5;
        emoji.style.fontSize = size + 'rem';
        
        container.appendChild(emoji);
        
        // Remove after animation
        setTimeout(() => {
            emoji.remove();
        }, 5000);
    }
}

// Create hearts animation
function createHearts() {
    const container = document.getElementById('heartsContainer');
    const hearts = ['💖', '💝', '💗', '💓', '💕', '❤️', '💘', '💌'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}

// Create floating particles with variety
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 40;
    const colors = ['pink', 'gold', 'white', 'green'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle ' + colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 12 + 's';
        particle.style.animationDuration = (Math.random() * 6 + 10) + 's';
        
        // Random sizes
        const size = Math.random() * 6 + 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        container.appendChild(particle);
    }
}

// Create shooting stars
function createShootingStars() {
    const container = document.getElementById('shootingStars');
    
    setInterval(() => {
        if (Math.random() < 0.3) {
            const star = document.createElement('div');
            star.className = 'shooting-star';
            star.style.left = Math.random() * 70 + '%';
            star.style.top = Math.random() * 30 + '%';
            star.style.animationDuration = (Math.random() * 1 + 2) + 's';
            
            container.appendChild(star);
            
            setTimeout(() => {
                star.remove();
            }, 3000);
        }
    }, 3000);
}

// Create falling petals
function createFallingPetals() {
    const container = document.getElementById('fallingPetals');
    const petals = ['🌸', '🌺', '🌻', '🌷', '💐', '🏵️', '🥀'];
    
    setInterval(() => {
        if (Math.random() < 0.4) {
            const petal = document.createElement('div');
            petal.className = 'petal';
            petal.textContent = petals[Math.floor(Math.random() * petals.length)];
            petal.style.left = Math.random() * 100 + '%';
            petal.style.animationDuration = (Math.random() * 4 + 6) + 's';
            petal.style.animationDelay = Math.random() * 2 + 's';
            
            // Random size
            const size = Math.random() * 1 + 1;
            petal.style.fontSize = size + 'rem';
            
            container.appendChild(petal);
            
            setTimeout(() => {
                petal.remove();
            }, 10000);
        }
    }, 800);
}

// Simple sound effect using Web Audio API
function playSound() {
    if (!isSoundOn) return;
    
    try {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        // Create a pleasant melody
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        
        notes.forEach((freq, i) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.1);
            
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime + i * 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.1 + 0.4);
            
            oscillator.start(audioContext.currentTime + i * 0.1);
            oscillator.stop(audioContext.currentTime + i * 0.1 + 0.5);
        });
    } catch (e) {
        // Sound not supported, ignore
    }
}

// Toggle sound on/off
function toggleSound() {
    const btn = document.getElementById('soundToggle');
    isSoundOn = !isSoundOn;
    
    if (isSoundOn) {
        btn.classList.remove('muted');
        btn.innerHTML = '<i class="fas fa-volume-up"></i>';
        try {
            if (!audioContext) {
                audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
        } catch (e) {
            console.log('Audio not supported');
        }
    } else {
        btn.classList.add('muted');
        btn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    }
}

// Mouse move cursor trail effect
document.addEventListener('mousemove', function(e) {
    if (Math.random() < 0.3) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        
        const colors = ['#ff6b9d', '#a8e6cf', '#dcd6f7', '#fff'];
        trail.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        document.body.appendChild(trail);
        
        setTimeout(() => {
            trail.remove();
        }, 500);
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    createShootingStars();
    createFallingPetals();
    
    // Hide loading screen after 2.5 seconds
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.classList.add('hidden');
        
        // Remove loading screen from DOM after animation
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 800);
    }, 2500);
});

// Initialize particles when DOM is ready
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    createParticles();
}

