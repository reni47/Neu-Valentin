/* ============================================ */
/* PERSONALISIERUNG - HIER ÄNDERN */
/* ============================================ */

// Passwort für den Geheim-Bereich
const PASSWORD = "liebe"; // Ändere das Passwort hier

// Gründe warum du Myra liebst (6-10 Einträge)
const REASONS = [
    "Weil dein Lächeln, Dilemin, mein Herz jedes Mal zum Schmelzen bringt.",
    "Weil du, Myra, mich verstehst, auch wenn ich nichts sage.",
    "Weil du meine Welt bunter und heller machst, Dilemin.",
    "Weil jeder Moment mit dir, Myra, sich richtig anfühlt.",
    "Weil du mich zum Lachen bringst, selbst an grauen Tagen.",
    "Weil du mein sicherer Hafen bist, egal was passiert, Dilemin.",
    "Weil du genau die Person bist, nach der ich gesucht habe.",
    "Weil du mich liebst, genau so wie ich bin, Myra.",
    "Weil ich mir eine Zukunft ohne dich nicht vorstellen möchte.",
    "Weil du einfach perfekt bist – für mich, mein Dilemin."
];

// Beziehungsbeginn (29.12.2022 00:00:00)
const RELATIONSHIP_START = new Date('2022-12-29T00:00:00');

/* ============================================ */
/* CINEMATIC TRAILER SEQUENCE */
/* ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Trailer aktivieren
    startTrailer();
    
    // Skip-Button
    const skipBtn = document.querySelector('.skip-trailer');
    if (skipBtn) {
        skipBtn.addEventListener('click', endTrailer);
    }
});

function startTrailer() {
    const trailer = document.getElementById('trailer');
    const mainContent = document.getElementById('mainContent');
    
    // Particles generieren
    createParticles();
    
    // Herz-Regen starten
    startHeartRain();
    
    // Trailer-Sequenz (Extended & Professional)
    // Stage 1: DILEMIN Glitch Text
    setTimeout(() => showStage('stage-1'), 500);
    
    // Stage 2: Doors Opening
    setTimeout(() => showStage('stage-2'), 4000);
    
    // Stage 3: MacBook Reveal mit "Für Myra"
    setTimeout(() => showStage('stage-3'), 7000);
    
    // Stage 4: Vortex Zoom
    setTimeout(() => showStage('stage-4'), 12000);
    
    // Stage 5: Final Reveal "Frohen Valentinstag Myra"
    setTimeout(() => showStage('stage-5'), 14000);
    
    // Ende & Website laden
    setTimeout(() => endTrailer(), 17000);
}

function showStage(className) {
    document.querySelectorAll('.trailer-stage').forEach(stage => {
        stage.classList.remove('active');
    });
    const stage = document.querySelector(`.${className}`);
    if (stage) stage.classList.add('active');
}

function endTrailer() {
    const trailer = document.getElementById('trailer');
    const valentineQuestion = document.getElementById('valentineQuestion');
    
    trailer.style.opacity = '0';
    setTimeout(() => {
        trailer.style.display = 'none';
        valentineQuestion.classList.remove('hidden');
        initValentineQuestion();
    }, 1000);
}

function createParticles() {
    const container = document.querySelector('.particles-container');
    if (!container) return;
    
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');
        particle.style.animationDelay = Math.random() * 12 + 's';
        particle.style.animationDuration = (Math.random() * 6 + 8) + 's';
        container.appendChild(particle);
    }
}

function startHeartRain() {
    const container = document.querySelector('.heart-rain-container');
    if (!container) return;
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart-drop';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(heart);
        
        // Remove nach Animation
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 300);
}

/* ============================================ */
/* VALENTINE QUESTION */
/* ============================================ */

let yesClickCount = 0;

function initValentineQuestion() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    
    if (yesBtn && noBtn) {
        // YES Button - wird größer bei jedem Hover/Click
        yesBtn.addEventListener('mouseenter', () => {
            growYesButton();
        });
        
        yesBtn.addEventListener('click', () => {
            yesClicked();
        });
        
        // NO Button - bewegt sich weg beim Hover
        noBtn.addEventListener('mouseenter', (e) => {
            moveNoButton(e);
        });
        
        noBtn.addEventListener('click', (e) => {
            e.preventDefault();
            moveNoButton(e);
        });
    }
}

function growYesButton() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    
    yesClickCount++;
    
    // YES wird größer
    const newScale = 1 + (yesClickCount * 0.3);
    const newFontSize = 28 + (yesClickCount * 8);
    const newPadding = 20 + (yesClickCount * 10);
    
    yesBtn.style.transform = `scale(${newScale})`;
    yesBtn.style.fontSize = `${newFontSize}px`;
    yesBtn.style.padding = `${newPadding}px ${newPadding * 2}px`;
    
    // NO wird kleiner und verblasst
    const noScale = Math.max(0.3, 1 - (yesClickCount * 0.15));
    const noOpacity = Math.max(0, 1 - (yesClickCount * 0.2));
    
    noBtn.style.transform = `scale(${noScale})`;
    noBtn.style.opacity = noOpacity;
    
    // Nach 5 Hovers: NO verschwindet komplett, YES dominiert
    if (yesClickCount >= 5) {
        noBtn.style.display = 'none';
        yesBtn.classList.add('growing');
    }
}

function moveNoButton(e) {
    const noBtn = document.getElementById('noBtn');
    
    // NO Button bewegt sich zu zufälliger Position
    const maxX = window.innerWidth - 200;
    const maxY = window.innerHeight - 100;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    // Kleine Herzen beim Ausweichen
    popHearts(e.clientX, e.clientY, 5);
}

function yesClicked() {
    const valentineQuestion = document.getElementById('valentineQuestion');
    const celebration = document.getElementById('celebration');
    
    // Massive Herz-Explosion
    popHearts(window.innerWidth / 2, window.innerHeight / 2, 100);
    
    // Celebration anzeigen
    setTimeout(() => {
        celebration.classList.remove('hidden');
        
        // Feuerwerk starten
        startFireworks();
        
        // Konfetti starten
        startConfetti();
        
        // Nach 5 Sekunden: Website öffnen
        setTimeout(() => {
            openMainWebsite();
        }, 5000);
    }, 500);
}

/* ============================================ */
/* FIREWORKS */
/* ============================================ */

function startFireworks() {
    const container = document.querySelector('.fireworks-container');
    if (!container) return;
    
    // 20 Feuerwerke über 4 Sekunden
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createFirework(container);
        }, i * 200);
    }
}

function createFirework(container) {
    const colors = ['#ff1744', '#ff4569', '#ff7a9a', '#fff', '#ffd700', '#ff69b4'];
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.7);
    
    // 30 Partikel pro Feuerwerk
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        const angle = (Math.PI * 2 * i) / 30;
        const velocity = 100 + Math.random() * 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        particle.style.boxShadow = `0 0 10px ${particle.style.backgroundColor}`;
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1500);
    }
}

/* ============================================ */
/* CONFETTI */
/* ============================================ */

function startConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiPieces = [];
    const confettiCount = 150;
    const colors = ['#ff1744', '#ff4569', '#ff7a9a', '#fff', '#ffd700', '#ff69b4', '#00ffff'];
    
    // Konfetti erstellen
    for (let i = 0; i < confettiCount; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            w: Math.random() * 10 + 5,
            h: Math.random() * 15 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5,
            velocityY: Math.random() * 3 + 2,
            velocityX: Math.random() * 4 - 2
        });
    }
    
    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confettiPieces.forEach(piece => {
            ctx.save();
            ctx.translate(piece.x, piece.y);
            ctx.rotate(piece.rotation * Math.PI / 180);
            ctx.fillStyle = piece.color;
            ctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
            ctx.restore();
            
            piece.y += piece.velocityY;
            piece.x += piece.velocityX;
            piece.rotation += piece.rotationSpeed;
            
            // Wenn außerhalb: oben neu starten
            if (piece.y > canvas.height) {
                piece.y = -20;
                piece.x = Math.random() * canvas.width;
            }
        });
        
        requestAnimationFrame(animateConfetti);
    }
    
    animateConfetti();
}

/* ============================================ */
/* OPEN MAIN WEBSITE */
/* ============================================ */

function openMainWebsite() {
    const valentineQuestion = document.getElementById('valentineQuestion');
    const mainContent = document.getElementById('mainContent');
    
    valentineQuestion.style.opacity = '0';
    
    setTimeout(() => {
        valentineQuestion.style.display = 'none';
        mainContent.classList.remove('hidden');
        initMainContent();
        
        // Finale Welcome Herz-Explosion
        setTimeout(() => {
            popHearts(window.innerWidth / 2, window.innerHeight / 2, 60);
        }, 500);
    }, 1000);
}

/* ============================================ */
/* MAIN CONTENT INITIALIZATION */
/* ============================================ */

function initMainContent() {
    // Timer starten
    updateTimer();
    setInterval(updateTimer, 1000);
    
    // Scroll-Reveal
    initScrollReveal();
    
    // Event Listeners
    initEventListeners();
    
    // Carousel
    initCarousel();
    
    // Reasons
    initReasons();
    
    // Body Click für Herzen
    initBodyHearts();
}

/* ============================================ */
/* THEME SWITCHER */
/* ============================================ */

const themes = ['theme-night', 'theme-default', 'theme-rose'];
let currentThemeIndex = 0; // Start mit Night Theme

function initEventListeners() {
    // Theme Button
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
        themeBtn.addEventListener('click', (e) => {
            switchTheme();
            popHearts(e.clientX, e.clientY, 20);
        });
    }
    
    // Main Heart Button
    const mainHeartBtn = document.getElementById('mainHeartBtn');
    if (mainHeartBtn) {
        mainHeartBtn.addEventListener('click', (e) => {
            const rect = e.target.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            popHearts(x, y, 30);
        });
    }
    
    // Scroll to Gallery Button
    const scrollGalleryBtn = document.getElementById('scrollGalleryBtn');
    if (scrollGalleryBtn) {
        scrollGalleryBtn.addEventListener('click', () => {
            document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Letter/Envelope
    const seal = document.getElementById('seal');
    const envelope = document.getElementById('envelope');
    const letterContent = document.getElementById('letterContent');
    
    if (seal && envelope && letterContent) {
        seal.addEventListener('click', () => {
            envelope.classList.toggle('opened');
            letterContent.classList.toggle('show');
            letterContent.classList.toggle('hidden');
            
            if (letterContent.classList.contains('show')) {
                // Herz-Explosion beim Öffnen
                const rect = seal.getBoundingClientRect();
                popHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 25);
                
                setTimeout(() => {
                    letterContent.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 300);
            }
        });
    }
    
    // Music Player
    const playMusicBtn = document.getElementById('playMusicBtn');
    const musicPreview = document.getElementById('musicPreview');
    const musicPlayer = document.getElementById('musicPlayer');
    
    if (playMusicBtn && musicPreview && musicPlayer) {
        playMusicBtn.addEventListener('click', () => {
            musicPreview.classList.add('hidden');
            musicPlayer.classList.remove('hidden');
        });
    }
    
    // Secret Unlock
    const unlockBtn = document.getElementById('unlockBtn');
    const secretInput = document.getElementById('secretInput');
    const secretLock = document.getElementById('secretLock');
    const secretReveal = document.getElementById('secretReveal');
    
    if (unlockBtn && secretInput) {
        unlockBtn.addEventListener('click', () => {
            checkPassword(secretInput, secretLock, secretReveal);
        });
        
        secretInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkPassword(secretInput, secretLock, secretReveal);
            }
        });
    }
}

function switchTheme() {
    const body = document.body;
    
    // Remove current theme
    body.classList.remove(themes[currentThemeIndex]);
    
    // Next theme
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    body.classList.add(themes[currentThemeIndex]);
}

/* ============================================ */
/* TIMER / BEZIEHUNGSDAUER */
/* ============================================ */

function updateTimer() {
    const now = new Date();
    const diff = now - RELATIONSHIP_START;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    const daysEl = document.getElementById('daysSince');
    const hoursEl = document.getElementById('hoursSince');
    const minutesEl = document.getElementById('minutesSince');
    
    if (daysEl) daysEl.textContent = days.toLocaleString();
    if (hoursEl) hoursEl.textContent = hours.toLocaleString();
    if (minutesEl) minutesEl.textContent = minutes.toLocaleString();
}

/* ============================================ */
/* CAROUSEL / GALLERY */
/* ============================================ */

let currentSlide = 0;
const totalSlides = 4;

function initCarousel() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.getElementById('indicators');
    
    // Create indicators
    if (indicators) {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = 'indicator';
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            indicators.appendChild(dot);
        }
    }
    
    // Buttons
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Touch/Swipe
    initSwipe();
}

function updateCarousel() {
    const track = document.getElementById('carouselTrack');
    const indicators = document.querySelectorAll('.indicator');
    
    if (track) {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    indicators.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

// Swipe Gestures für Mobile
function initSwipe() {
    const wrapper = document.querySelector('.carousel-wrapper');
    if (!wrapper) return;
    
    let touchStartX = 0;
    let touchEndX = 0;
    
    wrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    wrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        }
        if (touchEndX > touchStartX + 50) {
            prevSlide();
        }
    }
}

/* ============================================ */
/* RANDOM REASONS */
/* ============================================ */

let usedReasons = [];

function initReasons() {
    const reasonBtn = document.getElementById('newReasonBtn');
    
    if (reasonBtn) {
        reasonBtn.addEventListener('click', (e) => {
            showRandomReason();
            
            // Herzen am Button
            const rect = e.target.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            popHearts(x, y, 15);
        });
    }
}

function showRandomReason() {
    const reasonText = document.getElementById('reasonText');
    if (!reasonText) return;
    
    // Alle Gründe benutzt? Reset
    if (usedReasons.length === REASONS.length) {
        usedReasons = [];
    }
    
    // Verfügbare Gründe
    const availableReasons = REASONS.filter((_, index) => !usedReasons.includes(index));
    
    // Random wählen
    const randomIndex = Math.floor(Math.random() * availableReasons.length);
    const selectedReason = availableReasons[randomIndex];
    const originalIndex = REASONS.indexOf(selectedReason);
    
    usedReasons.push(originalIndex);
    
    // Animieren
    reasonText.classList.add('animate');
    reasonText.textContent = selectedReason;
    
    setTimeout(() => {
        reasonText.classList.remove('animate');
    }, 600);
}

/* ============================================ */
/* SECRET PASSWORD */
/* ============================================ */

function checkPassword(input, lockDiv, revealDiv) {
    const value = input.value.trim().toLowerCase();
    
    if (value === PASSWORD.toLowerCase()) {
        // Correct!
        lockDiv.classList.add('hidden');
        revealDiv.classList.remove('hidden');
        
        setTimeout(() => {
            revealDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
        
        // Massive Herz-Explosion
        popHearts(window.innerWidth / 2, window.innerHeight / 2, 40);
    } else {
        // Wrong!
        input.classList.add('shake');
        input.value = '';
        
        setTimeout(() => {
            input.classList.remove('shake');
        }, 600);
        
        // Kleine Herzen
        const rect = input.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        popHearts(x, y, 10);
    }
}

/* ============================================ */
/* HEARTS ANIMATIONS */
/* ============================================ */

function spawnHeart(x, y) {
    const heartsLayer = document.getElementById('heartsLayer');
    if (!heartsLayer) return;
    
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = '❤️';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = (Math.random() * 25 + 20) + 'px';
    
    heartsLayer.appendChild(heart);
    
    // Remove nach Animation
    setTimeout(() => {
        heart.remove();
    }, 1600);
}

function popHearts(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const offsetX = (Math.random() - 0.5) * 120;
            const offsetY = (Math.random() - 0.5) * 120;
            spawnHeart(x + offsetX, y + offsetY);
        }, i * 40);
    }
}

/* ============================================ */
/* BODY CLICK HEARTS */
/* ============================================ */

function initBodyHearts() {
    document.body.addEventListener('click', (e) => {
        // Nur bei Klicks auf leere Bereiche (nicht Buttons, Inputs, etc.)
        const tagName = e.target.tagName.toLowerCase();
        const isInteractive = ['button', 'input', 'a', 'img'].includes(tagName);
        const hasParentButton = e.target.closest('button, input, a');
        
        if (!isInteractive && !hasParentButton) {
            popHearts(e.clientX, e.clientY, 12);
        }
    });
}

/* ============================================ */
/* SCROLL REVEAL */
/* ============================================ */

function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Herzen bei Reveal (optional)
                const rect = entry.target.getBoundingClientRect();
                popHearts(rect.left + rect.width / 2, rect.top + 100, 8);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    revealElements.forEach(el => observer.observe(el));
}

/* ============================================ */
/* ANFÄNGER-HINWEISE */
/* ============================================ */

/*
📝 PERSONALISIERUNG FÜR MYRA "DILEMIN":

1. PASSWORT (Zeile 7):
   const PASSWORD = "liebe"; 
   -> Ändere zu deinem geheimen Wort

2. GRÜNDE (Zeile 10-22):
   -> Angepasst für Myra/Dilemin
   -> Schreibe eigene Gründe

3. BILDUNTERSCHRIFTEN:
   -> In index.html bei <figcaption>
   
4. LIEBESBRIEF-TEXT:
   -> In index.html im <div class="letter-paper">
   
5. GEHEIME NACHRICHT:
   -> In index.html im <div class="secret-reveal">
   
6. MUSIK (Spotify/YouTube):
   -> In index.html beim <iframe>

🎬 TRAILER-EFFEKTE:
   - DILEMIN Glitch-Text
   - Türen mit Patterns
   - Realistischer MacBook Pro
   - Herz-Regen durchgehend
   - Vortex-Zoom
   - "Für Myra" Final Reveal
   
🌙 STANDARD: Dark Theme (Schwarz/Rot)
   -> Wechsel mit 🎨 Button

❤️ HERZ-EFFEKTE ÜBERALL:
   - Klick auf leere Flächen
   - Alle Buttons
   - Section Reveals
   - Passwort unlock

📁 BILDER HOCHLADEN:
   - Ordner "img" erstellen
   - hero.jpg, 1.jpg, 2.jpg, 3.jpg, 4.jpg
   
🚀 GITHUB PAGES:
   1. Repository erstellen
   2. Dateien hochladen
   3. Settings > Pages > main branch
   4. Fertig!
   
💝 VIEL SPAẞ, DILEMIN!
*/
