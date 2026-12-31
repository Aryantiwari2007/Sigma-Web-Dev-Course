(() => {
    const canvas = document.querySelector(".fireworks");
    const context = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrame = 0;

    function resizeCanvas() {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    function burst(x, y, amount = 68) {
        const colors = ["#f4d795", "#e8bd72", "#e9a88e", "#c8a8d6", "#ffffff"];
        for (let index = 0; index < amount; index += 1) {
            const angle = (Math.PI * 2 * index) / amount + Math.random() * 0.12;
            const speed = 1.1 + Math.random() * 3.4;
            particles.push({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 48 + Math.random() * 34,
                age: 0,
                size: 1 + Math.random() * 1.8,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
        if (!animationFrame) animate();
    }

    function animate() {
        context.clearRect(0, 0, width, height);
        particles = particles.filter((particle) => particle.age < particle.life);
        particles.forEach((particle) => {
            particle.age += 1;
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.025;
            particle.vx *= 0.986;
            const opacity = 1 - particle.age / particle.life;
            context.globalAlpha = opacity;
            context.fillStyle = particle.color;
            context.beginPath();
            context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            context.fill();
        });
        context.globalAlpha = 1;
        if (particles.length) animationFrame = requestAnimationFrame(animate);
        else {
            cancelAnimationFrame(animationFrame);
            animationFrame = 0;
            context.clearRect(0, 0, width, height);
        }
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    if (!reducedMotion) {
        window.setTimeout(() => burst(width * 0.78, height * 0.28, 54), 550);
        window.setTimeout(() => burst(width * 0.87, height * 0.42, 42), 1050);
    }

    document.querySelector("#celebrate").addEventListener("click", (event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        burst(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2, reducedMotion ? 22 : 92);
    });
})();
