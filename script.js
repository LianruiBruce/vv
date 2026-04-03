const canvas = document.getElementById('math-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// 复杂的数学公式和统计学/机器学习公式
const formulas = [
    "E = mc²",
    "∫ e^x dx = e^x + C",
    "∇ × B = μ₀(J + ε₀ ∂E/∂t)",
    "P(A|B) = P(B|A)P(A) / P(B)",
    "ℜ_n(F) = E_σ[sup_{f∈F} 1/n ∑ σ_i f(x_i)]", // Rademacher Complexity
    "L = -E_{x~p}[log p_θ(x)]",
    "d_VC(H)",
    "lim_{n→∞} (1 + 1/n)^n = e",
    "e^{iπ} + 1 = 0",
    "min_θ max_φ V(G_θ, D_φ)",
    "N(μ, Σ)",
    "f(x) = 1/(σ√(2π)) e^{-0.5((x-μ)/σ)²}",
    "KL(P||Q) = ∑ P(x) log(P(x)/Q(x))",
    "∀ε>0, ∃δ>0"
];

const particles = [];

class MathParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.text = formulas[Math.floor(Math.random() * formulas.length)];
        this.fontSize = Math.random() * 14 + 12;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.opacity = Math.random() * 0.6 + 0.2;
        this.color = `rgba(0, 255, 204, ${this.opacity})`;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // 边界反弹
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.font = `${this.fontSize}px 'Fira Code', monospace`;
        ctx.fillStyle = this.color;
        ctx.fillText(this.text, this.x, this.y);
    }
}

function init() {
    // 根据屏幕宽度决定粒子数量
    const particleCount = window.innerWidth < 768 ? 20 : 45;
    for (let i = 0; i < particleCount; i++) {
        particles.push(new MathParticle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制粒子并用线条连接相近的公式（形成神经网络/图模型的视觉效果）
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        for (let j = i; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 180) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 255, 204, ${0.15 - distance/1200})`;
                ctx.lineWidth = 1;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles.length = 0;
    init();
});

init();
animate();