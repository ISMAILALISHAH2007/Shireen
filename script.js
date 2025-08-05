// Complete script.js for Friendship Website

// Password Protection
const passwordOverlay = document.getElementById("passwordOverlay");
const mainContent = document.getElementById("mainContent");
const passwordBtn = document.getElementById("passwordBtn");
const SECRET_CODE = "paglet";

passwordBtn.addEventListener("click", () => {
    const input = document.getElementById("passwordInput").value.toLowerCase().trim();
    if (input === SECRET_CODE) {
        passwordOverlay.style.display = "none";
        mainContent.style.display = "block";
        document.body.classList.add("unlocked");
        startAnimations();
    } else {
        alert("Incorrect! Try again. Hint: It's your nickname!");
        document.getElementById("passwordInput").value = "";
    }
});

// Start all animations after unlock
function startAnimations() {
    typeWriter();
    typePoem();
    setupBirthdayCountdown();
    createBalloons();
    createParticles();
    setupScrollAnimations();
    setupCarousel();
    setupSurpriseCard();
    setupMusicPlayer();
    setupCursorEffects();
    createFloatingEmojis();
}

// Typewriter Effect for Header
const typewriterText = "A paglet Friend (Shireen).Founder of Al-Ilmi"; 
let i = 0;
function typeWriter() {
    if (i < typewriterText.length) {
        document.getElementById("typewriter").innerHTML += typewriterText.charAt(i);
        i++;
        setTimeout(typeWriter, 150);
    }
}

// Typewriter for Poetry
const poemLines = [
    "Bas ek hafta hua tha dosti mein,Lekin lagta tha jaise purani yaadon ka album khul gaya",
    "Roz ka routine tha Main chidhati thi, tu gussa karta tha 😤,",
    "Phir tu ulta bolta, aur main aur chidh jaati thi 😅!",
    "",
    "Tere jokes kabhi funny nahi the (truth hurts, I know) 🙊Lekin phir bhi main hansi ",
    "",
    "💬🌀Waqt chhota tha, lekin bond strong tha dosti kisi stopwatch se nahi hoti ⏳💖!"
];
let lineIndex = 0;
let charIndex = 0;
function typePoem() {
    if (lineIndex < poemLines.length) {
        if (charIndex < poemLines[lineIndex].length) {
            document.getElementById("typewriter-poem").innerHTML += poemLines[lineIndex].charAt(charIndex);
            charIndex++;
            setTimeout(typePoem, 50);
        } else {
            document.getElementById("typewriter-poem").innerHTML += "<br><br>";
            lineIndex++;
            charIndex = 0;
            setTimeout(typePoem, 500);
        }
    }
}

// Birthday Countdown
function setupBirthdayCountdown() {
    // SET YOUR FRIEND'S BIRTHDAY HERE (month is 0-indexed, so 0=Jan, 11=Dec)
    const nextBirthday = new Date(new Date().getFullYear(), 8, 24); // Example: August 15 (7=August)
    
    // If birthday already passed this year, set for next year
    if (nextBirthday < new Date()) {
        nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
    }

    function updateCountdown() {
        const now = new Date();
        const diff = nextBirthday - now;

        if (diff <= 0) {
            // It's their birthday!
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            document.getElementById('birthdayMessage').innerHTML = '🎂 <strong>Happy Birthday!</strong> 🎉';
            
            // Add extra celebration
            if (!document.body.classList.contains('birthday-celebration')) {
                document.body.classList.add('birthday-celebration');
                startBirthdayCelebration();
            }
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');

        const birthdayMessage = document.getElementById('birthdayMessage');
        if (days === 0) {
            birthdayMessage.innerHTML = '🎉 <strong>Birthday is today!</strong> 🎉';
        } else if (days === 1) {
            birthdayMessage.innerHTML = '🎁 <strong>Birthday is tomorrow!</strong> 🎁';
        } else if (days < 7) {
            birthdayMessage.innerHTML = `⏳ <strong>Only ${days} days to go!</strong>`;
        } else if (days < 30) {
            birthdayMessage.innerHTML = `⌛ <strong>${days} days until the big day!</strong>`;
        } else {
            birthdayMessage.innerHTML = `📅 <strong>${days} days until your birthday!</strong>`;
        }
    }

    // Update immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

function startBirthdayCelebration() {
    // Continuous confetti
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        });
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        });
    }, 250);

    // Balloon explosion effect
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createBalloon(true);
        }, i * 100);
    }
}

// Balloon Animation
function createBalloons() {
    // Create initial balloons
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createBalloon();
        }, i * 500);
    }

    // Keep adding balloons periodically
    setInterval(() => {
        if (Math.random() > 0.7) {
            createBalloon();
        }
    }, 3000);
}

function createBalloon(explosive = false) {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    
    // Random color
    const colors = ['#ff6b6b', '#9c64ff', '#ffcc5c', '#6bff6b', '#5cc8ff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.background = randomColor;
    
    // Random size
    const size = Math.random() * 30 + 20;
    balloon.style.width = `${size}px`;
    balloon.style.height = `${size * 1.2}px`;
    
    // Random position
    balloon.style.left = `${Math.random() * 100}vw`;
    
    // Random animation duration
    const duration = Math.random() * 20 + 10;
    balloon.style.animationDuration = `${duration}s`;
    
    // Add to DOM
    document.querySelector('.balloons').appendChild(balloon);
    
    // Remove balloon when animation completes
    setTimeout(() => {
        balloon.remove();
    }, duration * 1000);

    // Make balloon clickable
    balloon.addEventListener('click', () => {
        popBalloon(balloon);
    });

    // Special behavior for explosive birthday balloons
    if (explosive) {
        balloon.style.animationDuration = '3s';
        balloon.style.animationName = 'floatUpFast';
        setTimeout(() => {
            popBalloon(balloon);
        }, 3000);
    }
}

function popBalloon(balloon) {
    // Create pop effect
    const pop = document.createElement('div');
    pop.className = 'pop-effect';
    pop.style.left = balloon.style.left;
    pop.style.top = balloon.offsetTop + 'px';
    document.body.appendChild(pop);
    
    // Remove elements
    balloon.remove();
    setTimeout(() => {
        pop.remove();
    }, 1000);
    
    // Small confetti burst
    confetti({
        particleCount: 30,
        spread: 70,
        origin: { 
            x: balloon.offsetLeft / window.innerWidth,
            y: balloon.offsetTop / window.innerHeight
        }
    });
}

// Particle Background
function createParticles() {
    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        
        // Random size
        const size = Math.random() * 5 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random animation
        const duration = Math.random() * 3 + 2;
        particle.style.animationDuration = `${duration}s`;
        
        document.querySelector('.particles').appendChild(particle);
        
        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }, 100);
}

// Scroll Animations
function setupScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    function checkScroll() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    }
    
    // Check on load and scroll
    window.addEventListener('load', checkScroll);
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check
}

// Carousel Gallery
function setupCarousel() {
    const carousel = document.querySelector('.carousel-inner');
    const items = document.querySelectorAll('.carousel-item');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const reactionZone = document.querySelector('.reaction-zone');
    let currentIndex = 0;
    
    function showItem(index) {
        items.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
        currentIndex = index;
        
        // Show the reaction emoji for current image
        if (items[index].dataset.reaction) {
            reactionZone.innerHTML = items[index].dataset.reaction;
            reactionZone.style.animation = 'none';
            void reactionZone.offsetWidth; // Trigger reflow
            reactionZone.style.animation = 'bounceIn 0.5s';
        }
    }
    
    function nextItem() {
        let newIndex = currentIndex + 1;
        if (newIndex >= items.length) newIndex = 0;
        showItem(newIndex);
    }
    
    function prevItem() {
        let newIndex = currentIndex - 1;
        if (newIndex < 0) newIndex = items.length - 1;
        showItem(newIndex);
    }
    
    // Button events
    nextBtn.addEventListener('click', nextItem);
    prevBtn.addEventListener('click', prevItem);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') nextItem();
        if (e.key === 'ArrowLeft') prevItem();
    });
    
    // Swipe for touch devices
    let touchStartX = 0;
    let touchEndX = 0;
    
    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, {passive: true});
    
    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, {passive: true});
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) nextItem();
        if (touchEndX > touchStartX + 50) prevItem();
    }
    
    // Initialize
    showItem(0);
    
    // Auto-advance (optional)
    setInterval(nextItem, 5000);
}

// Surprise Card
function setupSurpriseCard() {
    const card = document.querySelector('.surprise-card');
    const confettiBtn = document.getElementById('confettiBtn');
    
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
        
        if (card.classList.contains('flipped')) {
            // Small delay for the flip animation to complete
            setTimeout(() => {
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 }
                });
            }, 500);
        }
    });
    
    confettiBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card flip when clicking button
        confetti({
            particleCount: 150,
            spread: 360,
            origin: { y: 0.5 }
        });
    });
}

// Music Player
function setupMusicPlayer() {
    const musicBtn = document.getElementById('musicBtn');
    const bgMusic = document.getElementById('bgMusic');
    const visualizerBars = document.querySelectorAll('.music-visualizer .bar');
    let isPlaying = false;
    
    // Enable music after user interaction (to bypass browser autoplay restrictions)
    function enableMusic() {
        document.body.removeEventListener('click', enableMusic);
        bgMusic.volume = 0.3;
    }
    
    document.body.addEventListener('click', enableMusic);
    
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            stopVisualizer();
        } else {
            bgMusic.play()
                .then(() => {
                    musicBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
                    startVisualizer();
                })
                .catch(error => {
                    console.log("Audio playback failed:", error);
                    alert("Please interact with the page first to enable music.");
                });
        }
        isPlaying = !isPlaying;
    });
    
    // Visualizer animation
    function startVisualizer() {
        visualizerBars.forEach(bar => {
            bar.style.animationPlayState = 'running';
        });
    }
    
    function stopVisualizer() {
        visualizerBars.forEach(bar => {
            bar.style.animationPlayState = 'paused';
        });
    }
}

// Cursor Effects
function setupCursorEffects() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        
        // Create trailing sparkle
        if (Math.random() > 0.7) {
            const sparkle = document.createElement('div');
            sparkle.className = 'cursor-sparkle';
            sparkle.style.left = `${e.clientX}px`;
            sparkle.style.top = `${e.clientY}px`;
            document.body.appendChild(sparkle);
            
            // Remove after animation
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }
    });
    
    // Click effect
    document.addEventListener('click', () => {
        const clickEffect = document.createElement('div');
        clickEffect.className = 'click-effect';
        clickEffect.style.left = `${event.clientX}px`;
        clickEffect.style.top = `${event.clientY}px`;
        document.body.appendChild(clickEffect);
        
        setTimeout(() => {
            clickEffect.remove();
        }, 1000);
    });
}

// Floating Emojis
function createFloatingEmojis() {
    const emojis = ['✨', '🌸', '💖', '🎀', '🌟', '💫', '🌼'];
    const container = document.querySelector('.sparkles');
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            const emoji = document.createElement('div');
            emoji.className = 'floating-emoji';
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            
            // Random position
            emoji.style.left = `${Math.random() * 100}vw`;
            emoji.style.top = `${Math.random() * 100}vh`;
            
            // Random animation
            const duration = Math.random() * 6 + 4;
            emoji.style.animationDuration = `${duration}s`;
            
            container.appendChild(emoji);
            
            // Remove after animation
            setTimeout(() => {
                emoji.remove();
            }, duration * 1000);
        }
    }, 800);
}

// Current Date
function updateCurrentDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', options);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    updateCurrentDate();
    
    // For testing - comment this out for production
    // passwordOverlay.style.display = 'none';
    // mainContent.style.display = 'block';
    // startAnimations();
});