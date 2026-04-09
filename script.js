// script.js
// Typewriter effect for hero title
function typewriterEffect() {
    const title = document.getElementById('typewriter');
    const text = "The Untamed Beauty";
    title.innerHTML = '';
    
    let i = 0;
    const interval = setInterval(() => {
        if (i < text.length) {
            title.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(interval);
            // Add a subtle glowing period at the end
            const period = document.createElement('span');
            period.textContent = ' ✨';
            period.style.color = '#d4a017';
            title.appendChild(period);
        }
    }, 80);
}

// Smooth scroll for navigation
function smoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Begin the journey button
function beginJourney() {
    const landscapes = document.getElementById('landscapes');
    landscapes.scrollIntoView({ behavior: 'smooth' });
    
    // Little celebration animation
    console.log('%c🌲 You have entered the frontier... 🌲', 'color:#d4a017; font-size:18px; font-family:Playfair Display');
}

// Fake "watch trailer" that shows a beautiful message
function watchTrailer() {
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
        background: #1c140f; color: #d4a017; padding: 3rem 4rem; border-radius: 20px;
        max-width: 500px; text-align: center; border: 4px solid #d4a017; z-index: 9999;
        box-shadow: 0 0 60px rgba(212,160,23,0.6);
    `;
    message.innerHTML = `
        <h2 style="font-family:Playfair Display; font-size:2.2rem;">The Horizon Awaits</h2>
        <p style="font-size:1.3rem; margin:1.5rem 0;">Close your eyes... can you hear the horses? The wind? The distant howl of a wolf?</p>
        <p style="margin-top:2rem; font-style:italic;">That’s the beauty of Red Dead Redemption 2.</p>
        <button onclick="this.parentElement.remove()" style="margin-top:2rem; background:#d4a017; color:#1c140f; border:none; padding:15px 40px; border-radius:50px; font-weight:700;">Return to the Wild</button>
    `;
    document.body.appendChild(message);
}

// Saddle Up button (same as nav button)
function saddleUp() {
    beginJourney();
}

// Rotating journal quotes
let currentQuote = 1;
function nextQuote() {
    const quotes = document.querySelectorAll('.journal-entry');
    
    // Hide current
    quotes[currentQuote - 1].classList.add('hidden');
    
    // Next quote
    currentQuote = currentQuote % 3 + 1;
    
    // Show next
    setTimeout(() => {
        quotes[currentQuote - 1].classList.remove('hidden');
    }, 400);
}

// Initialize everything when page loads
window.onload = function() {
    typewriterEffect();
    smoothScroll();
    
    console.log('%c✅ Red Dead Redemption 2 Beauty Tribute loaded successfully in Visual Studio Code!', 'color:#d4a017; font-size:16px');
    console.log('💡 Tip: Open with Live Server extension for the full immersive experience.');
};