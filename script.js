
// Background Particles Generator
function createParticles() {
    const container = document.getElementById('bg-elements');
    const count = 30;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 20 + 10;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;
        p.style.top = `${Math.random() * 100}%`;
        p.style.animationDuration = `${Math.random() * 10 + 10}s`;
        p.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(p);
    }
}
createParticles();

// Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('day-mode');
    document.body.classList.toggle('night-mode');
    themeBtn.textContent = document.body.classList.contains('night-mode') ? '🌙' : '✨';
});

// Sound (Simulated) and Celebration
function celebrate(type) {
    const jsConfetti = document.createElement('div');
    jsConfetti.innerText = '✨ Magic! ✨';
    jsConfetti.style.position = 'fixed';
    jsConfetti.style.top = '50%';
    jsConfetti.style.left = '50%';
    jsConfetti.style.transform = 'translate(-50%, -50%)';
    jsConfetti.style.fontSize = '3rem';
    jsConfetti.style.fontWeight = 'bold';
    jsConfetti.style.color = '#ff9ff3';
    jsConfetti.style.zIndex = '2000';
    document.body.appendChild(jsConfetti);

    // Unlock Badges
    if(type === 'coding') document.getElementById('badge-code').classList.remove('locked');
    if(type === 'music') document.getElementById('badge-music').classList.remove('locked');
    if(['swimming', 'badminton', 'dancing'].includes(type)) {
        document.getElementById('badge-hobby').classList.remove('locked');
    }

    setTimeout(() => jsConfetti.remove(), 1000);
}

function playKey(note) {
    // We can use the Audio API here, but for a simple portfolio, 
    // visual feedback and celebration is key.
    console.log(`Playing note: ${note}`);
    celebrate('music');
}

// Navigation Auto-close
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        // Future mobile menu logic
    });
});
