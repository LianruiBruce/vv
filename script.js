/* ============================================
   MATH FORMULAS DATA
   ============================================ */
const BG_FORMULAS = [
    "e^{iπ} + 1 = 0",
    "∫₀^∞ e^{-x²} dx = √π/2",
    "∇·E = ρ/ε₀",
    "P(A|B) = P(B|A)·P(A)/P(B)",
    "ζ(s) = ∑ n^{-s}",
    "∂f/∂t + H(x,∇f) = 0",
    "det(A-λI) = 0",
    "∀ε>0 ∃δ>0",
    "lim (1+1/n)^n = e",
    "∮ B·dl = μ₀I",
    "F = ma",
    "ΔS ≥ 0",
    "E[X] = ∫xf(x)dx",
    "Var(X) = E[X²]-(E[X])²",
    "∇²φ = -ρ/ε",
    "H = -∑ pᵢlog(pᵢ)",
    "R_μν - ½g_μν R = 8πG T_μν",
    "ℒ{f(t)} = ∫₀^∞ e^{-st}f(t)dt",
    "d/dx[∫ₐˣ f(t)dt] = f(x)",
    "||u+v|| ≤ ||u||+||v||",
    "(a+b)ⁿ = ∑C(n,k)aᵏbⁿ⁻ᵏ",
    "A⊗B ≠ B⊗A",
    "dim(V) = rank(T)+null(T)",
    "σ(Wx+b)"
];

const THEOREMS = [
    {
        name: "Euler's Identity",
        formula: "e^{i\\pi} + 1 = 0",
        desc: "The most beautiful equation in mathematics — uniting five fundamental constants: e, i, π, 1, and 0."
    },
    {
        name: "Bayes' Theorem",
        formula: "P(A|B) = \\frac{P(B|A)\\,P(A)}{P(B)}",
        desc: "The cornerstone of probabilistic reasoning — how we update beliefs in light of new evidence."
    },
    {
        name: "Central Limit Theorem",
        formula: "\\bar{X}_n \\xrightarrow{d} \\mathcal{N}(\\mu,\\, \\sigma^2/n)",
        desc: "No matter the original distribution, the sample mean converges to a Gaussian. Nature's favorite trick."
    },
    {
        name: "Cauchy-Schwarz Inequality",
        formula: "|\\langle u, v \\rangle|^2 \\leq \\langle u, u \\rangle \\cdot \\langle v, v \\rangle",
        desc: "A fundamental inequality in linear algebra — the inner product can never exceed the product of norms."
    },
    {
        name: "Fundamental Theorem of Calculus",
        formula: "\\int_a^b f(x)\\,dx = F(b) - F(a)",
        desc: "The bridge between differentiation and integration — two seemingly opposite operations, perfectly linked."
    },
    {
        name: "Noether's Theorem",
        formula: "\\text{Symmetry} \\Longleftrightarrow \\text{Conservation Law}",
        desc: "Every continuous symmetry of a physical system corresponds to a conservation law. Elegance incarnate."
    },
    {
        name: "Hoeffding's Inequality",
        formula: "P(|\\bar{X}-\\mathbb{E}[\\bar{X}]| \\geq t) \\leq 2\\exp\\!\\left(-\\frac{2n^2t^2}{\\sum(b_i-a_i)^2}\\right)",
        desc: "A concentration inequality bounding the deviation of sums of bounded random variables. A statistician's trusty tool."
    },
    {
        name: "Stokes' Theorem",
        formula: "\\oint_{\\partial \\Omega} \\omega = \\int_{\\Omega} d\\omega",
        desc: "The grand unification of Green's, Gauss's, and the classical Stokes' theorem — differential forms at their finest."
    },
    {
        name: "PAC Learning Bound",
        formula: "m \\geq \\frac{1}{\\epsilon}\\left(\\ln|\\mathcal{H}| + \\ln\\frac{1}{\\delta}\\right)",
        desc: "The sample complexity for probably approximately correct learning — how much data you need to learn well."
    },
    {
        name: "Residue Theorem",
        formula: "\\oint_\\gamma f(z)\\,dz = 2\\pi i \\sum \\text{Res}(f, a_k)",
        desc: "Complex analysis magic — a contour integral equals 2πi times the sum of residues enclosed. Calculus's hidden superpower."
    },
    {
        name: "Gauss–Bonnet Theorem",
        formula: "\\int_M K\\,dA + \\int_{\\partial M} k_g\\,ds = 2\\pi\\chi(M)",
        desc: "Total curvature of a surface is determined by its topology alone. Geometry meets topology in the most satisfying way."
    },
    {
        name: "Rademacher Complexity Bound",
        formula: "\\sup_{f \\in \\mathcal{F}}|R(f) - \\hat{R}(f)| \\leq 2\\,\\mathfrak{R}_n(\\mathcal{F}) + \\sqrt{\\frac{\\ln(2/\\delta)}{2n}}",
        desc: "Bounding generalization error via Rademacher complexity — the key link between training and test performance."
    }
];

const MATH_FACTS = [
    "A pizza with radius z and height a has volume Pi·z·z·a",
    "111,111,111 × 111,111,111 = 12,345,678,987,654,321",
    "There are 10! seconds in exactly 6 weeks",
    "A Rubik's Cube can always be solved in ≤ 20 moves",
    "The sum of all natural numbers = -1/12 (Ramanujan summation)",
    "e^π > π^e, but only barely: 23.14... vs 22.46...",
    "Every even number > 2 is the sum of two primes (still unproven!)",
    "0.999... = 1. Really. Exactly. No debate.",
    "The probability two random integers are coprime = 6/π²",
    "√2 was the first known irrational number (thanks, Hippasus)",
    "There are more real numbers between 0 and 1 than all integers",
    "Google was named after 'googol' (10^100)",
    "The Monster Group has 8×10^53 elements. It's a real thing.",
    "Four colors suffice to color any planar map",
    "τ = 2π advocates say τ is more natural than π. The war continues.",
    "The birthday paradox: 23 people → >50% chance of a shared birthday"
];

const TYPED_STRINGS = [
    "PhD Student in Computer Science @ UNC",
    "AI Safety × Learning Theory Researcher",
    "Bridging Statistics and Deep Learning",
    "Find your calling :)"
];

/* ============================================
   BACKGROUND PARTICLE SYSTEM
   ============================================ */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let mouseX = -1000, mouseY = -1000;
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.text = BG_FORMULAS[Math.floor(Math.random() * BG_FORMULAS.length)];
        this.fontSize = Math.random() * 10 + 11;
        this.baseOpacity = Math.random() * 0.12 + 0.04;
        this.opacity = this.baseOpacity;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.rotation = (Math.random() - 0.5) * 0.3;
        this.rotationSpeed = (Math.random() - 0.5) * 0.002;
        this.hue = Math.random() > 0.5 ? 255 : 45;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotationSpeed;

        if (this.x < -200) this.x = canvas.width + 200;
        if (this.x > canvas.width + 200) this.x = -200;
        if (this.y < -50) this.y = canvas.height + 50;
        if (this.y > canvas.height + 50) this.y = -50;

        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const interactRadius = 250;

        if (dist < interactRadius) {
            const force = (1 - dist / interactRadius);
            this.opacity = this.baseOpacity + force * 0.35;
            this.vx -= (dx / dist) * force * 0.15;
            this.vy -= (dy / dist) * force * 0.15;
        } else {
            this.opacity += (this.baseOpacity - this.opacity) * 0.02;
        }

        this.vx *= 0.995;
        this.vy *= 0.995;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.font = `${this.fontSize}px 'JetBrains Mono', monospace`;

        const r = this.hue === 255 ? 123 : 240;
        const g = this.hue === 255 ? 104 : 176;
        const b = this.hue === 255 ? 238 : 96;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
        ctx.fillText(this.text, 0, 0);
        ctx.restore();
    }
}

function initParticles() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 25000), 60);
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 160) {
                const alpha = (1 - dist / 160) * 0.06;
                ctx.beginPath();
                ctx.strokeStyle = `rgba(123, 104, 238, ${alpha})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

function animateBg() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animateBg);
}

window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
});

document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    const glow = document.getElementById('cursor-glow');
    if (glow) {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    }
});

initParticles();
animateBg();

/* ============================================
   LOADING SCREEN
   ============================================ */
(function initLoader() {
    const loaderFormula = document.getElementById('loader-formula');
    const loadingTexts = [
        "Compiling theorems...",
        "Sampling from posterior...",
        "Optimizing loss function...",
        "Converging..."
    ];
    let idx = 0;
    if (loaderFormula) {
        loaderFormula.textContent = loadingTexts[0];
        const interval = setInterval(() => {
            idx++;
            if (idx < loadingTexts.length) {
                loaderFormula.textContent = loadingTexts[idx];
            }
        }, 500);

        window.addEventListener('load', () => {
            setTimeout(() => {
                clearInterval(interval);
                document.getElementById('loader').classList.add('hidden');
                triggerHeroAnimations();
            }, 2200);
        });
    }
})();

/* ============================================
   HERO ENTRANCE ANIMATIONS
   ============================================ */
function triggerHeroAnimations() {
    document.querySelectorAll('.anim-fade-up').forEach(el => {
        el.classList.add('show');
    });
    startTypingEffect();
}

/* ============================================
   TYPING EFFECT
   ============================================ */
function startTypingEffect() {
    const el = document.getElementById('typed-text');
    if (!el) return;

    let stringIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let pause = false;

    function tick() {
        const current = TYPED_STRINGS[stringIdx];

        if (pause) {
            pause = false;
            setTimeout(tick, deleting ? 400 : 1800);
            return;
        }

        if (!deleting) {
            el.textContent = current.substring(0, charIdx + 1);
            charIdx++;
            if (charIdx === current.length) {
                deleting = true;
                pause = true;
            }
        } else {
            el.textContent = current.substring(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                deleting = false;
                stringIdx = (stringIdx + 1) % TYPED_STRINGS.length;
                pause = true;
            }
        }

        const speed = deleting ? 30 : 60;
        setTimeout(tick, speed);
    }

    tick();
}

/* ============================================
   NAVIGATION SCROLL EFFECT
   ============================================ */
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* ============================================
   SCROLL REVEAL (IntersectionObserver)
   ============================================ */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================
   KATEX RENDERING
   ============================================ */
function renderAllKatex() {
    document.querySelectorAll('.rc-formula[data-formula]').forEach(el => {
        try {
            katex.render(el.dataset.formula, el, { displayMode: true, throwOnError: false });
        } catch (_) {
            el.textContent = el.dataset.formula;
        }
    });

    const heroEq = document.getElementById('hero-equation');
    if (heroEq) {
        try {
            katex.render("\\nabla_{\\theta}\\mathcal{L}(\\theta) = \\mathbb{E}\\left[\\nabla_{\\theta}\\log \\pi_{\\theta}(a|s)\\cdot R\\right]", heroEq, { displayMode: true, throwOnError: false });
        } catch (_) {
            heroEq.textContent = "∇θ L(θ)";
        }
    }

    const footerEq = document.getElementById('footer-equation');
    if (footerEq) {
        try {
            katex.render("\\text{Life} = \\int_{\\text{birth}}^{\\text{now}} \\text{(curiosity + coffee)}\\, dt", footerEq, { displayMode: true, throwOnError: false });
        } catch (_) {
            footerEq.textContent = "Life = ∫ (curiosity + coffee) dt";
        }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(renderAllKatex, 200);
    });
} else {
    setTimeout(renderAllKatex, 200);
}

/* ============================================
   INTERACTIVE GAUSSIAN DISTRIBUTION
   ============================================ */
(function initGaussian() {
    const gCanvas = document.getElementById('gaussian-canvas');
    if (!gCanvas) return;

    const gCtx = gCanvas.getContext('2d');
    const muSlider = document.getElementById('mu-slider');
    const sigmaSlider = document.getElementById('sigma-slider');
    const muVal = document.getElementById('mu-val');
    const sigmaVal = document.getElementById('sigma-val');
    const formulaEl = document.getElementById('gaussian-formula');

    function resizeGaussian() {
        const rect = gCanvas.getBoundingClientRect();
        gCanvas.width = rect.width * window.devicePixelRatio;
        gCanvas.height = rect.height * window.devicePixelRatio;
        gCtx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    resizeGaussian();

    function gaussian(x, mu, sigma) {
        return (1 / (sigma * Math.sqrt(2 * Math.PI))) *
               Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
    }

    function drawGaussian() {
        const mu = parseFloat(muSlider.value);
        const sigma = parseFloat(sigmaSlider.value);
        muVal.textContent = mu.toFixed(1);
        sigmaVal.textContent = sigma.toFixed(1);

        const w = gCanvas.getBoundingClientRect().width;
        const h = gCanvas.getBoundingClientRect().height;

        gCtx.clearRect(0, 0, w, h);

        // Grid
        gCtx.strokeStyle = 'rgba(123, 104, 238, 0.08)';
        gCtx.lineWidth = 0.5;
        for (let i = 0; i < w; i += 40) {
            gCtx.beginPath(); gCtx.moveTo(i, 0); gCtx.lineTo(i, h); gCtx.stroke();
        }
        for (let i = 0; i < h; i += 30) {
            gCtx.beginPath(); gCtx.moveTo(0, i); gCtx.lineTo(w, i); gCtx.stroke();
        }

        // Axes
        const pad = 30;
        const xMin = -6, xMax = 6;
        const yMax = 1.2;

        function toCanvasX(x) { return pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad); }
        function toCanvasY(y) { return h - pad - (y / yMax) * (h - 2 * pad); }

        // Axis lines
        gCtx.strokeStyle = 'rgba(255,255,255,0.15)';
        gCtx.lineWidth = 1;
        gCtx.beginPath();
        gCtx.moveTo(toCanvasX(xMin), toCanvasY(0));
        gCtx.lineTo(toCanvasX(xMax), toCanvasY(0));
        gCtx.stroke();

        // Filled area
        const grad = gCtx.createLinearGradient(0, toCanvasY(yMax), 0, toCanvasY(0));
        grad.addColorStop(0, 'rgba(123, 104, 238, 0.35)');
        grad.addColorStop(1, 'rgba(123, 104, 238, 0.02)');

        gCtx.beginPath();
        gCtx.moveTo(toCanvasX(xMin), toCanvasY(0));
        for (let px = 0; px <= w - 2 * pad; px++) {
            const x = xMin + (px / (w - 2 * pad)) * (xMax - xMin);
            const y = gaussian(x, mu, sigma);
            gCtx.lineTo(toCanvasX(x), toCanvasY(y));
        }
        gCtx.lineTo(toCanvasX(xMax), toCanvasY(0));
        gCtx.closePath();
        gCtx.fillStyle = grad;
        gCtx.fill();

        // Curve line
        gCtx.beginPath();
        for (let px = 0; px <= w - 2 * pad; px++) {
            const x = xMin + (px / (w - 2 * pad)) * (xMax - xMin);
            const y = gaussian(x, mu, sigma);
            if (px === 0) gCtx.moveTo(toCanvasX(x), toCanvasY(y));
            else gCtx.lineTo(toCanvasX(x), toCanvasY(y));
        }
        gCtx.strokeStyle = '#7b68ee';
        gCtx.lineWidth = 2.5;
        gCtx.stroke();

        // Mu line
        gCtx.beginPath();
        gCtx.setLineDash([4, 4]);
        gCtx.moveTo(toCanvasX(mu), toCanvasY(0));
        gCtx.lineTo(toCanvasX(mu), toCanvasY(gaussian(mu, mu, sigma)));
        gCtx.strokeStyle = '#f0b060';
        gCtx.lineWidth = 1.5;
        gCtx.stroke();
        gCtx.setLineDash([]);

        // Labels
        gCtx.font = '11px JetBrains Mono, monospace';
        gCtx.fillStyle = '#f0b060';
        gCtx.fillText(`μ=${mu.toFixed(1)}`, toCanvasX(mu) + 6, toCanvasY(gaussian(mu, mu, sigma)) - 6);

        // Update formula
        if (formulaEl && typeof katex !== 'undefined') {
            try {
                katex.render(
                    `f(x) = \\frac{1}{${sigma.toFixed(1)}\\sqrt{2\\pi}}\\,e^{-\\frac{(x-${mu >= 0 ? '' : '('}${mu.toFixed(1)}${mu >= 0 ? '' : ')'})^2}{2 \\cdot ${sigma.toFixed(1)}^2}}`,
                    formulaEl,
                    { displayMode: false, throwOnError: false }
                );
            } catch (_) {}
        }
    }

    muSlider.addEventListener('input', drawGaussian);
    sigmaSlider.addEventListener('input', drawGaussian);
    window.addEventListener('resize', () => { resizeGaussian(); drawGaussian(); });

    setTimeout(drawGaussian, 300);
})();

/* ============================================
   THEOREM OF THE MOMENT
   ============================================ */
(function initTheorem() {
    const btn = document.getElementById('theorem-btn');
    const nameEl = document.getElementById('theorem-name');
    const formulaEl = document.getElementById('theorem-formula');
    const descEl = document.getElementById('theorem-desc');
    if (!btn || !nameEl) return;

    let lastIdx = -1;

    function showTheorem() {
        let idx;
        do { idx = Math.floor(Math.random() * THEOREMS.length); } while (idx === lastIdx && THEOREMS.length > 1);
        lastIdx = idx;

        const t = THEOREMS[idx];
        nameEl.textContent = t.name;
        descEl.textContent = t.desc;

        if (typeof katex !== 'undefined') {
            try {
                katex.render(t.formula, formulaEl, { displayMode: true, throwOnError: false });
            } catch (_) {
                formulaEl.textContent = t.formula;
            }
        } else {
            formulaEl.textContent = t.formula;
        }

        const display = document.getElementById('theorem-display');
        if (display) {
            display.style.animation = 'none';
            display.offsetHeight;
            display.style.animation = 'theorem-pop 0.5s ease';
        }
    }

    btn.addEventListener('click', showTheorem);
    setTimeout(showTheorem, 500);
})();

const theoremPopStyle = document.createElement('style');
theoremPopStyle.textContent = `
@keyframes theorem-pop {
    0% { opacity: 0.3; transform: scale(0.97); }
    100% { opacity: 1; transform: scale(1); }
}`;
document.head.appendChild(theoremPopStyle);

/* ============================================
   MATH FACTS TICKER
   ============================================ */
(function initTicker() {
    const container = document.getElementById('ticker-content');
    if (!container) return;

    let html = '';
    const doubled = [...MATH_FACTS, ...MATH_FACTS];
    doubled.forEach(fact => {
        html += `<span><span class="fact-dot"></span>${fact}</span>`;
    });
    container.innerHTML = html;
})();

/* ============================================
   3D TILT EFFECT ON CARDS
   ============================================ */
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
});
