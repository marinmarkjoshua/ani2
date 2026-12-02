// Switch between views smoothly and re-trigger text animations
function showView(viewId) {
    const views = document.querySelectorAll('.view');
    views.forEach(view => view.classList.remove('active'));

    const target = document.getElementById(viewId);
    if (target) {
        // Reset CSS animations inside the target view so text animates every visit
        const animatedEls = target.querySelectorAll('[class*="anim-"]');
        animatedEls.forEach(el => {
            el.style.animation = 'none';
            void el.offsetHeight; // trigger reflow
            el.style.animation = '';
        });

        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Envelope 3D flap opening animation before entering Gifts menu
function openEnvelopeAndGo(targetView) {
    const env = document.getElementById('main-envelope');
    if (env) {
        env.classList.add('opening');
        setTimeout(() => {
            showView(targetView);
            env.classList.remove('opening');
        }, 520);
    } else {
        showView(targetView);
    }
}

// Interactive 3D Mouse Tilt on Cards & Envelope
function init3DTilt() {
    const tiltItems = document.querySelectorAll('.tilt-3d, .tilt-3d-subtle');

    tiltItems.forEach(item => {
        const isSubtle = item.classList.contains('tilt-3d-subtle');
        const maxAngle = isSubtle ? 5 : 13;

        item.addEventListener('mousemove', e => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -maxAngle;
            const rotateY = ((x - centerX) / centerX) * maxAngle;

            item.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.03)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = '';
        });
    });
}

// Heart Burst Animation whenever she clicks or taps anywhere on the screen
function initClickHeartBurst() {
    const emojis = ['💗', '🌷', '🤍', '💕', '✨'];

    document.addEventListener('click', e => {
        for (let i = 0; i < 6; i++) {
            const heart = document.createElement('span');
            heart.className = 'click-heart';
            heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

            const angle = (Math.PI * 2 * i) / 6 + (Math.random() * 0.4 - 0.2);
            const distance = 42 + Math.random() * 38;
            const tx = Math.cos(angle) * distance + 'px';
            const ty = Math.sin(angle) * distance - 20 + 'px';
            const rot = (Math.random() * 60 - 30) + 'deg';

            heart.style.left = e.clientX + 'px';
            heart.style.top = e.clientY + 'px';
            heart.style.setProperty('--tx', tx);
            heart.style.setProperty('--ty', ty);
            heart.style.setProperty('--rot', rot);

            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 950);
        }
    });
}

// Ambient Falling Pink Petals in the Background
function initFloatingPetals() {
    const container = document.getElementById('ambient-particles');
    if (!container) return;

    for (let i = 0; i < 18; i++) {
        const petal = document.createElement('div');
        petal.className = 'floating-petal';

        const size = 10 + Math.random() * 12;
        petal.style.width = size + 'px';
        petal.style.height = size * 0.75 + 'px';
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.animationDuration = 8 + Math.random() * 9 + 's';
        petal.style.animationDelay = Math.random() * 8 + 's';

        container.appendChild(petal);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    init3DTilt();
    initClickHeartBurst();
    initFloatingPetals();
});