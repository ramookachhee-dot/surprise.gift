let userName = "";

// Create floating hearts
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const heartEmojis = ['💕', '💖', '💗', '💝', '💓', '💞'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        container.appendChild(heart);

        setTimeout(() => heart.remove(), 8000);
    }, 800);
}

// Create sparkles
function createSparkles() {
    const container = document.getElementById('sparkles');
    
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        container.appendChild(sparkle);
    }
}

// Initialize effects
createFloatingHearts();
createSparkles();
// Initialize Daily Theme
setDailyTheme();

// Submit name
function submitName() {
    const nameInput = document.getElementById('nameInput');
    const errorMsg = document.getElementById('error-msg');
    const inputVal = nameInput.value.trim();

    if (inputVal === "") {
        nameInput.classList.add('shake');
        errorMsg.style.display = 'block';
        setTimeout(() => {
            nameInput.classList.remove('shake');
            errorMsg.style.display = 'none';
        }, 2000);
    } else {
        userName = inputVal;
        document.getElementById('displayNameEnvelope').innerText = userName.toUpperCase();
        document.getElementById('displayNameQuestion').innerText = userName.toUpperCase();
        switchScreen('name-screen', 'envelope-screen');
    }
}

// Allow Enter key
document.getElementById('nameInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        submitName();
    }
});

// Open letter
function openLetter() {
    switchScreen('envelope-screen', 'question-screen');
    setupNoButton();
}

// Setup the magical NO button behavior
let noBtnActive = false;
let touchMoveHandler = null;

function setupNoButton() {
    const noBtn = document.getElementById('noBtn');
    const questionScreen = document.getElementById('question-screen');
    
    noBtnActive = true;

    // Track mouse movement globally (desktop)
    document.addEventListener('mousemove', handleMouseMove);
    
    // Enhanced mobile touch handling
    noBtn.addEventListener('mouseenter', moveNoButton);
    
    // Better touch handling for mobile
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveNoButton();
    }, { passive: false });

    // Track finger movement on mobile
    touchMoveHandler = function(e) {
        if (!noBtnActive) return;
        
        const touch = e.touches[0];
        if (touch) {
            handleTouchMove(touch.clientX, touch.clientY);
        }
    };
    
    document.addEventListener('touchmove', touchMoveHandler, { passive: false });

    // Also check on touch end
    noBtn.addEventListener('touchend', (e) => {
        e.preventDefault();
        // Move button away when touch ends too
        setTimeout(() => moveNoButton(), 100);
    }, { passive: false });
}

function handleMouseMove(e) {
    if (!noBtnActive) return;

    const noBtn = document.getElementById('noBtn');
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate button center
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // Calculate distance from mouse to button
    const distance = Math.sqrt(
        Math.pow(e.clientX - btnCenterX, 2) + 
        Math.pow(e.clientY - btnCenterY, 2)
    );

    // If mouse is within 120px, move the button away smoothly
    if (distance < 120) {
        moveNoButton();
    }
}

function handleTouchMove(touchX, touchY) {
    if (!noBtnActive) return;

    const noBtn = document.getElementById('noBtn');
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate button center
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // Calculate distance from touch to button
    const distance = Math.sqrt(
        Math.pow(touchX - btnCenterX, 2) + 
        Math.pow(touchY - btnCenterY, 2)
    );

    // If finger is within 100px on mobile (smaller radius for touch), move the button
    if (distance < 100) {
        moveNoButton();
    }
}

function moveNoButton() {
    const noBtn = document.getElementById('noBtn');
    const card = noBtn.closest('.glass-card');
    
    if (!card) return;

    const cardRect = card.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate safe boundaries (keep button inside card)
    const maxX = cardRect.width - btnRect.width - 40;
    const maxY = 200; // Limit vertical movement

    // Generate random position
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY - 100;

    // Apply smooth movement
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    // Add a little rotation for fun
    const randomRotate = (Math.random() - 0.5) * 10;
    noBtn.style.transform = `rotate(${randomRotate}deg)`;
}

// Celebrate success
function celebrate() {
    noBtnActive = false;
    // Remove touch event listener when celebration starts
    if (touchMoveHandler) {
        document.removeEventListener('touchmove', touchMoveHandler);
    }
    switchScreen('question-screen', 'success-screen');
    startConfetti();
}

// Switch screens
function switchScreen(hideId, showId) {
    const hideEl = document.getElementById(hideId);
    const showEl = document.getElementById(showId);

    hideEl.classList.remove('active');
    
    setTimeout(() => {
        hideEl.classList.add('hidden');
        showEl.classList.remove('hidden');
        
        setTimeout(() => {
            showEl.classList.add('active');
        }, 50);
    }, 600);
}

// Confetti celebration
function startConfetti() {
    const duration = 5000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 7,
            angle: 60,
            spread: 70,
            origin: { x: 0, y: 0.8 },
            colors: ['#FF6B9D', '#FFC1E3', '#FFD700', '#FF8B94', '#E8B4F0']
        });
        
        confetti({
            particleCount: 7,
            angle: 120,
            spread: 70,
            origin: { x: 1, y: 0.8 },
            colors: ['#FF6B9D', '#FFC1E3', '#FFD700', '#FF8B94', '#E8B4F0']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    // Add continuous hearts
    setInterval(() => {
        confetti({
            particleCount: 3,
            angle: 90,
            spread: 50,
            origin: { x: 0.5, y: 0.5 },
            shapes: ['circle'],
            colors: ['#FF6B9D', '#FFC1E3', '#FFD700']
        });
    }, 300);
}

// Set Daily Theme based on Date
function setDailyTheme() {
    const date = new Date();
    const month = date.getMonth(); // 0 = Jan, 1 = Feb
    const day = date.getDate();
    const themeElement = document.getElementById('dailyTheme');
    
    // Only valid for February
    if (month !== 1) {
        themeElement.style.display = "none";
        return;
    }

    let themeText = "";

    switch(day) {
        case 7:
            themeText = "🌹 Happy Rose Day! 🌹";
            break;
        case 8:
            themeText = "💍 Happy Propose Day! 💍";
            break;
        case 9:
            themeText = "🍫 Happy Chocolate Day! 🍫";
            break;
        case 10:
            themeText = "🧸 Happy Teddy Day! 🧸";
            break;
        case 11:
            themeText = "🤝 Happy Promise Day! 🤝";
            break;
        case 12:
            themeText = "🤗 Happy Hug Day! 🤗";
            break;
        case 13:
            themeText = "💋 Happy Kiss Day! 💋";
            break;
        case 14:
            themeText = "💝 Happy Valentine's Day! 💝";
            break;
        default:
            themeText = ""; // No badge for other days
    }

    if (themeText) {
        themeElement.textContent = themeText;
        themeElement.style.display = "inline-block";
    } else {
        themeElement.style.display = "none";
    }
}