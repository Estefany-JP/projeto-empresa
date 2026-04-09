class QuantumEffects {
    constructor() {
        this.particles = [];
        this.neuralNodes = [];
        this.dataStreams = [];
        this.floatingElements = [];
        this.init();
    }

    init() {
        this.createFloatingElements();
        this.createDataStreams();
        this.initNeuralNetwork();
        this.initQuantumParticles();
        this.startAnimations();
    }

    createFloatingElements() {
        const container = document.getElementById('floatingElements');
        if (!container) return;

        for (let i = 0; i < 8; i++) {
            const cube = document.createElement('div');
            cube.className = 'floating-cube';
            cube.style.left = Math.random() * 100 + '%';
            cube.style.top = Math.random() * 100 + '%';
            cube.style.animationDelay = Math.random() * 20 + 's';
            cube.style.animationDuration = (15 + Math.random() * 10) + 's';
            container.appendChild(cube);
        }
    }

    createDataStreams() {
        const container = document.getElementById('dataStreams');
        if (!container) return;

        for (let i = 0; i < 15; i++) {
            const stream = document.createElement('div');
            stream.className = 'data-stream';
            stream.style.left = Math.random() * 100 + '%';
            stream.style.animationDelay = Math.random() * 3 + 's';
            stream.style.animationDuration = (2 + Math.random() * 2) + 's';
            container.appendChild(stream);
        }
    }

    initNeuralNetwork() {
        const canvas = document.getElementById('neuralCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        for (let i = 0; i < 50; i++) {
            this.neuralNodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 3 + 1,
                connections: []
            });
        }

        this.neuralNodes.forEach((node, i) => {
            const numConnections = Math.floor(Math.random() * 3) + 1;
            for (let j = 0; j < numConnections; j++) {
                const targetIndex = Math.floor(Math.random() * this.neuralNodes.length);
                if (targetIndex !== i) {
                    node.connections.push(targetIndex);
                }
            }
        });

        this.animateNeuralNetwork(ctx, canvas);
    }

    animateNeuralNetwork(ctx, canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        this.neuralNodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;

            if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
            if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
        });

        ctx.strokeStyle = 'rgba(0, 255, 136, 0.1)';
        ctx.lineWidth = 1;

        this.neuralNodes.forEach((node, i) => {
            node.connections.forEach(targetIndex => {
                const target = this.neuralNodes[targetIndex];
                if (target) {
                    ctx.beginPath();
                    ctx.moveTo(node.x, node.y);
                    ctx.lineTo(target.x, target.y);
                    ctx.stroke();
                }
            });
        });

        ctx.fillStyle = 'rgba(0, 212, 255, 0.5)';
        this.neuralNodes.forEach(node => {
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(() => this.animateNeuralNetwork(ctx, canvas));
    }

    initQuantumParticles() {
        const canvas = document.getElementById('particlesCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        for (let i = 0; i < 100; i++) {
            this.particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 3 + 1,
                color: this.getRandomQuantumColor(),
                life: 1,
                maxLife: Math.random() * 100 + 100
            });
        }

        this.animateQuantumParticles(ctx, canvas);
    }

    animateQuantumParticles(ctx, canvas) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life--;

            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;

            const opacity = particle.life / particle.maxLife;
            ctx.shadowBlur = 20;
            ctx.shadowColor = particle.color;
            ctx.fillStyle = particle.color;
            ctx.globalAlpha = opacity;

            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();

            ctx.shadowBlur = 0;
            ctx.globalAlpha = 1;

            return particle.life > 0;
        });

        if (this.particles.length < 100 && Math.random() < 0.1) {
            this.particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 3 + 1,
                color: this.getRandomQuantumColor(),
                life: 100,
                maxLife: Math.random() * 100 + 100
            });
        }

        requestAnimationFrame(() => this.animateQuantumParticles(ctx, canvas));
    }

    getRandomQuantumColor() {
        const colors = ['#00ff88', '#00d4ff', '#ff00ff', '#ffd700', '#ff6b6b'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    startAnimations() {
        this.initAOS();
        this.initScrollEffects();
        this.initMouseEffects();
        this.initKeyboardEffects();
    }

    initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100
            });
        }
    }

    initScrollEffects() {
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const delta = scrollY - lastScrollY;

            const quantumGrid = document.querySelector('.quantum-grid');
            if (quantumGrid) {
                quantumGrid.style.transform = `translateY(${scrollY * 0.5}px)`;
            }

            const heroTitle = document.querySelector('.hero-title');
            if (heroTitle && scrollY < 500) {
                const scale = 1 - (scrollY * 0.0005);
                heroTitle.style.transform = `scale(${scale})`;
            }

            lastScrollY = scrollY;
        });
    }

    initMouseEffects() {
        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            const cards = document.querySelectorAll('.tech-card, .info-section');
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const cardX = rect.left + rect.width / 2;
                const cardY = rect.top + rect.height / 2;

                const distance = Math.sqrt(
                    Math.pow(mouseX - cardX, 2) + Math.pow(mouseY - cardY, 2)
                );

                if (distance < 200) {
                    const intensity = 1 - (distance / 200);
                    card.style.boxShadow = `0 0 ${30 * intensity}px rgba(0, 255, 136, ${0.4 * intensity})`;
                }
            });
        });
    }

    initKeyboardEffects() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                this.createQuantumPulse();
            }
        });
    }

    createQuantumPulse() {
        const pulse = document.createElement('div');
        pulse.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            width: 100px;
            height: 100px;
            border: 3px solid #00ff88;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 9999;
            animation: quantumPulse 1s ease-out forwards;
        `;

        const style = document.createElement('style');
        style.textContent = `
            @keyframes quantumPulse {
                0% {
                    width: 100px;
                    height: 100px;
                    opacity: 1;
                }
                100% {
                    width: 500px;
                    height: 500px;
                    opacity: 0;
                }
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(pulse);

        setTimeout(() => {
            pulse.remove();
            style.remove();
        }, 1000);
    }

    initAmbientSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();

            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(432, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

        } catch (error) {
            console.log('Web Audio API não suportada');
        }
    }

    initQuantumLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (!loadingScreen) return;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #00ff88;
                border-radius: 50%;
                top: 50%;
                left: 50%;
                pointer-events: none;
                animation: loadingParticle ${2 + Math.random() * 2}s infinite ease-in-out;
                animation-delay: ${Math.random() * 2}s;
            `;
            loadingScreen.appendChild(particle);
        }

        const style = document.createElement('style');
        style.textContent = `
            @keyframes loadingParticle {
                0% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 0;
                }
                50% {
                    transform: translate(
                        calc(-50% + ${Math.random() * 200 - 100}px),
                        calc(-50% + ${Math.random() * 200 - 100}px)
                    ) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(
                        calc(-50% + ${Math.random() * 400 - 200}px),
                        calc(-50% + ${Math.random() * 400 - 200}px)
                    ) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    initActivityDetector() {
        let activityTimeout;
        
        function resetActivity() {
            clearTimeout(activityTimeout);
            document.body.classList.remove('user-inactive');
            
            activityTimeout = setTimeout(() => {
                document.body.classList.add('user-inactive');
            }, 30000);
        }
        
        ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
            document.addEventListener(event, resetActivity, true);
        });
        
        resetActivity();
    }
}

class HolographicEffects {
    constructor() {
        this.initHolographicScanner();
        this.initGlitchEffects();
    }

    initHolographicScanner() {
        const scanner = document.createElement('div');
        scanner.style.cssText = `
            position: fixed;
            top: 0;
            left: -100%;
            width: 100px;
            height: 100%;
            background: linear-gradient(
                90deg,
                transparent,
                rgba(0, 255, 136, 0.1),
                transparent
            );
            pointer-events: none;
            z-index: 1000;
            animation: holographicScan 8s infinite ease-in-out;
        `;
        
        document.body.appendChild(scanner);
    }

    initGlitchEffects() {
        setInterval(() => {
            if (Math.random() < 0.05) {
                this.createGlitch();
            }
        }, 3000);
    }

    createGlitch() {
        const glitch = document.createElement('div');
        glitch.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(255, 0, 255, 0.03) 2px,
                rgba(255, 0, 255, 0.03) 4px
            );
            pointer-events: none;
            z-index: 9998;
            animation: glitch 0.3s ease-in-out;
        `;
        
        document.body.appendChild(glitch);
        
        setTimeout(() => glitch.remove(), 300);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const quantumEffects = new QuantumEffects();
    const holographicEffects = new HolographicEffects();
    
    const globalStyles = document.createElement('style');
    globalStyles.textContent = `
        @keyframes holographicScan {
            0% { left: -100%; }
            50% { left: 100%; }
            100% { left: -100%; }
        }
        
        @keyframes glitch {
            0%, 100% { opacity: 0; transform: translateX(0); }
            20% { opacity: 0.5; transform: translateX(-2px); }
            40% { opacity: 0.3; transform: translateX(2px); }
            60% { opacity: 0.7; transform: translateX(-1px); }
            80% { opacity: 0.4; transform: translateX(1px); }
        }
        
        .user-inactive .quantum-grid {
            animation-duration: 30s;
        }
        
        .user-inactive .floating-cube {
            animation-duration: 30s;
        }
    `;
    document.head.appendChild(globalStyles);
    
    console.log('Sistema Quântico de Efeitos Visuais Inicializado');
});

window.QuantumEffects = QuantumEffects;
window.HolographicEffects = HolographicEffects;
