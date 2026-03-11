// Main.js - Additional features and enhancements for Get Well Soon Komal

// Special messages for Komal
const specialMessages = [
    "Komal, tum jaldi se theek ho jao! 🙏",
    "Tum bahut strong ho, yeh sab theek ho jayega! 💪",
    "Har subah nayi umeed leke aati hai, Komal! 🌅",
    "Tum meri best friend ho, jaldi theek ho jao! 🌸",
    "Duniya mein sabse pyari friend - Komal! ✨",
    "Tumhari smile duniya roshan karti hai! 😊",
    "Jaldi se theek ho jao, meri jaan! 💝"
];

// Quotes for motivation (IN ENGLISH)
const quotes = [
    "🌈 \"Every day is a new beginning, always have hope!\"",
    "⭐ \"You are strong, you can do it!\"",
    "💪 \"Stand tall in the battlefield, victory is yours!\"",
    "🌻 \"Victory comes after passing through small obstacles!\"",
    "🦋 \"Bring change, make yourself strong!\"",
    "💝 \"Friendship prayers are always with you!\"",
    "🌸 \"Best wishes for your quick recovery!\""
];

// Wishes for different times of day (IN ENGLISH)
const timeBasedWishes = {
    morning: "🌅 Good Morning, Komal! May your day be filled with happiness!",
    afternoon: "☀️ Good Afternoon, Komal! Take some rest after lunch!",
    evening: "🌆 Good Evening, Komal! Your beauty is like this beautiful evening!",
    night: "🌙 Good Night, Komal! Have sweet dreams and get well soon!"
};

// Get time of day
function getTimeOfDay() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'night';
}

// Display time-based wish
function displayTimeWish() {
    const time = getTimeOfDay();
    console.log("%c🌸 " + timeBasedWishes[time], "color: #ff6b9d; font-size: 14px;");
}

// Special button for extra wishes (IN ENGLISH)
function sendExtraWishes() {
    const wishMessages = [
        "💐 You are my very best friend!",
        "🌸 I miss you so much!",
        "✨ Get well soon, please!",
        "🌺 You are the sunshine of my life!",
        "👭 We are besties forever!",
        "💝 Friendship has no limits!",
        "🌟 You are a superstar!"
    ];
    
    const randomMessage = wishMessages[Math.floor(Math.random() * wishMessages.length)];
    showAnimatedMessage(randomMessage);
}

// Show animated message
function showAnimatedMessage(text) {
    const display = document.getElementById('messageDisplay');
    const textElement = document.getElementById('messageText');
    
    textElement.innerHTML = text;
    display.classList.add('show');
    
    // Add animation
    display.style.animation = 'pulse 0.5s ease-in-out';
    
    setTimeout(() => {
        display.classList.remove('show');
        display.style.animation = '';
    }, 7000);
}

// Create starfield effect
function createStarfield() {
    const container = document.querySelector('.aurora-container');
    
    if (!container) return;
    
    for (let i = 0; i < 60; i++) {
        const star = document.createElement('div');
        star.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: white;
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: twinkle ${Math.random() * 3 + 2}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
            box-shadow: 0 0 ${Math.random() * 4 + 2}px rgba(255, 255, 255, 0.8);
        `;
        container.appendChild(star);
    }
}

// Add twinkling animation
const twinkleStyle = document.createElement('style');
twinkleStyle.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.5); }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }
    
    .bounce {
        animation: bounce 0.5s ease-in-out;
    }
    
    @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
`;
document.head.appendChild(twinkleStyle);

// Interactive card hover effect with 3D tilt
function addCardInteractions() {
    const card = document.querySelector('.card');
    
    if (!card) return;
    
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
}

// Add ripple effect to buttons
function addRippleEffect() {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        button {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(rippleStyle);
}

// Create gradient bubbles
function createBubbles() {
    const container = document.querySelector('.aurora-container');
    
    if (!container) return;
    
    for (let i = 0; i < 15; i++) {
        const bubble = document.createElement('div');
        bubble.style.cssText = `
            position: absolute;
            width: ${Math.random() * 80 + 40}px;
            height: ${Math.random() * 80 + 40}px;
            background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            bottom: -100px;
            animation: rise ${Math.random() * 8 + 8}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        container.appendChild(bubble);
    }
}

// Add rise animation
const riseStyle = document.createElement('style');
riseStyle.textContent = `
    @keyframes rise {
        0% {
            transform: translateY(0) scale(1);
            opacity: 0;
        }
        10% {
            opacity: 0.4;
        }
        90% {
            opacity: 0.4;
        }
        100% {
            transform: translateY(-100vh) scale(0.3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(riseStyle);

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === '1') {
        triggerCelebration(1);
    } else if (e.key === '2') {
        triggerCelebration(2);
    } else if (e.key === '3') {
        triggerCelebration(3);
    } else if (e.key === 'r' || e.key === 'R') {
        revealMessage();
    } else if (e.key === 'b' || e.key === 'B') {
        goBack();
    } else if (e.key === 'm' || e.key === 'M') {
        toggleSound();
    }
});

// Touch support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - go back
            goBack();
        } else {
            // Swipe right - reveal
            revealMessage();
        }
    }
}

// Add celebration on double click
document.addEventListener('dblclick', () => {
    triggerCelebration(Math.floor(Math.random() * 3) + 1);
});

// Long press for mobile
let pressTimer;
document.addEventListener('touchstart', () => {
    pressTimer = setTimeout(() => {
        triggerCelebration(Math.floor(Math.random() * 3) + 1);
    }, 800);
});

document.addEventListener('touchend', () => {
    clearTimeout(pressTimer);
});

// Add random special message popup
function showRandomSpecialMessage() {
    const randomIndex = Math.floor(Math.random() * specialMessages.length);
    showAnimatedMessage(specialMessages[randomIndex]);
}

// Show random quote
function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    showAnimatedMessage(quotes[randomIndex]);
}

// Add random background color shift
function addBackgroundAnimation() {
    const body = document.body;
    let hue = 230;
    
    setInterval(() => {
        hue = (hue + 0.5) % 360;
        // Subtle background shift
        body.style.background = `linear-gradient(135deg, hsl(${hue}, 30%, 15%) 0%, hsl(${hue + 20}, 40%, 12%) 50%, hsl(${hue + 40}, 35%, 10%) 100%)`;
    }, 100);
}

// Add floating emoji on click anywhere
document.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') {
        const emoji = document.createElement('div');
        emoji.className = 'floating-emoji';
        emoji.textContent = ['✨', '💖', '🌸', '💝', '⭐'][Math.floor(Math.random() * 5)];
        emoji.style.left = e.clientX + 'px';
        emoji.style.top = e.clientY + 'px';
        emoji.style.position = 'fixed';
        emoji.style.animationDuration = '2s';
        
        document.body.appendChild(emoji);
        
        setTimeout(() => emoji.remove(), 2000);
    }
});

// Initialize all features
document.addEventListener('DOMContentLoaded', function() {
    displayTimeWish();
    createStarfield();
    createBubbles();
    addCardInteractions();
    addRippleEffect();
    addBackgroundAnimation();
    
    // Console messages
    console.log("%c🌸 Get Well Soon Komal! 🌸", "color: #ff6b9d; font-size: 20px; font-weight: bold;");
    console.log("%cClick buttons or press 1, 2, 3 for celebrations!", "color: #a8e6cf; font-size: 14px;");
    console.log("%cPress R to reveal message, B to go back, M to toggle sound!", "color: #dcd6f7; font-size: 14px;");
    console.log("%cDouble-click anywhere for a surprise! 🎉", "color: #ffd54f; font-size: 14px;");
});

// Expose functions globally for HTML onclick handlers
window.revealMessage = revealMessage;
window.goBack = goBack;
window.triggerCelebration = triggerCelebration;
window.toggleSound = toggleSound;

