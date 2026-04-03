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
    { name: "Euler's Identity", formula: "e^{i\\pi} + 1 = 0", desc: "The most beautiful equation in mathematics — uniting five fundamental constants: e, i, π, 1, and 0." },
    { name: "Bayes' Theorem", formula: "P(A|B) = \\frac{P(B|A)\\,P(A)}{P(B)}", desc: "The cornerstone of probabilistic reasoning — how we update beliefs in light of new evidence." },
    { name: "Central Limit Theorem", formula: "\\bar{X}_n \\xrightarrow{d} \\mathcal{N}(\\mu,\\, \\sigma^2/n)", desc: "No matter the original distribution, the sample mean converges to a Gaussian. Nature's favorite trick." },
    { name: "Cauchy-Schwarz Inequality", formula: "|\\langle u, v \\rangle|^2 \\leq \\langle u, u \\rangle \\cdot \\langle v, v \\rangle", desc: "A fundamental inequality in linear algebra — the inner product can never exceed the product of norms." },
    { name: "Fundamental Theorem of Calculus", formula: "\\int_a^b f(x)\\,dx = F(b) - F(a)", desc: "The bridge between differentiation and integration — two seemingly opposite operations, perfectly linked." },
    { name: "Noether's Theorem", formula: "\\text{Symmetry} \\Longleftrightarrow \\text{Conservation Law}", desc: "Every continuous symmetry of a physical system corresponds to a conservation law. Elegance incarnate." },
    { name: "Hoeffding's Inequality", formula: "P(|\\bar{X}-\\mathbb{E}[\\bar{X}]| \\geq t) \\leq 2\\exp\\!\\left(-\\frac{2n^2t^2}{\\sum(b_i-a_i)^2}\\right)", desc: "A concentration inequality bounding the deviation of sums of bounded random variables. A statistician's trusty tool." },
    { name: "Stokes' Theorem", formula: "\\oint_{\\partial \\Omega} \\omega = \\int_{\\Omega} d\\omega", desc: "The grand unification of Green's, Gauss's, and the classical Stokes' theorem — differential forms at their finest." },
    { name: "PAC Learning Bound", formula: "m \\geq \\frac{1}{\\epsilon}\\left(\\ln|\\mathcal{H}| + \\ln\\frac{1}{\\delta}\\right)", desc: "The sample complexity for probably approximately correct learning — how much data you need to learn well." },
    { name: "Residue Theorem", formula: "\\oint_\\gamma f(z)\\,dz = 2\\pi i \\sum \\text{Res}(f, a_k)", desc: "Complex analysis magic — a contour integral equals 2πi times the sum of residues enclosed. Calculus's hidden superpower." },
    { name: "Gauss–Bonnet Theorem", formula: "\\int_M K\\,dA + \\int_{\\partial M} k_g\\,ds = 2\\pi\\chi(M)", desc: "Total curvature of a surface is determined by its topology alone. Geometry meets topology in the most satisfying way." },
    { name: "Rademacher Complexity Bound", formula: "\\sup_{f \\in \\mathcal{F}}|R(f) - \\hat{R}(f)| \\leq 2\\,\\mathfrak{R}_n(\\mathcal{F}) + \\sqrt{\\frac{\\ln(2/\\delta)}{2n}}", desc: "Bounding generalization error via Rademacher complexity — the key link between training and test performance." }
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
   UTILITIES
   ============================================ */
function debounce(fn, ms) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), ms);
    };
}

/* ============================================
   BACKGROUND PARTICLE SYSTEM (optimized)
   ============================================ */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d', { alpha: true });
let mouseX = -1000, mouseY = -1000;
let particles = [];
let animationId = 0;

const CONNECTION_DIST = 160;
const CONNECTION_DIST_SQ = CONNECTION_DIST * CONNECTION_DIST;
const INTERACT_RADIUS = 250;
const INTERACT_RADIUS_SQ = INTERACT_RADIUS * INTERACT_RADIUS;
const GRID_CELL = CONNECTION_DIST;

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
        this.text = BG_FORMULAS[(Math.random() * BG_FORMULAS.length) | 0];
        this.fontSize = (Math.random() * 10 + 11) | 0;
        this.baseOpacity = Math.random() * 0.12 + 0.04;
        this.opacity = this.baseOpacity;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.rotation = (Math.random() - 0.5) * 0.3;
        this.rotationSpeed = (Math.random() - 0.5) * 0.002;
        const isPurple = Math.random() > 0.5;
        this.r = isPurple ? 123 : 240;
        this.g = isPurple ? 104 : 176;
        this.b = isPurple ? 238 : 96;
        this.fontStr = this.fontSize + "px JetBrains Mono,monospace";
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotationSpeed;

        if (this.x < -200) this.x = canvas.width + 200;
        else if (this.x > canvas.width + 200) this.x = -200;
        if (this.y < -50) this.y = canvas.height + 50;
        else if (this.y > canvas.height + 50) this.y = -50;

        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < INTERACT_RADIUS_SQ) {
            const dist = Math.sqrt(distSq);
            const force = 1 - dist / INTERACT_RADIUS;
            this.opacity = this.baseOpacity + force * 0.35;
            const invDist = force * 0.15 / dist;
            this.vx -= dx * invDist;
            this.vy -= dy * invDist;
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
        ctx.font = this.fontStr;
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = `rgb(${this.r},${this.g},${this.b})`;
        ctx.fillText(this.text, 0, 0);
        ctx.restore();
    }
}

function initParticles() {
    particles = [];
    const count = Math.min(((canvas.width * canvas.height) / 30000) | 0, 50);
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function drawConnections() {
    const cols = Math.ceil(canvas.width / GRID_CELL) + 1;
    const rows = Math.ceil(canvas.height / GRID_CELL) + 1;
    const grid = new Array(cols * rows);

    for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const cx = ((p.x / GRID_CELL) | 0);
        const cy = ((p.y / GRID_CELL) | 0);
        const key = cy * cols + cx;
        if (!grid[key]) grid[key] = [];
        grid[key].push(i);
    }

    ctx.beginPath();
    ctx.strokeStyle = 'rgba(123,104,238,0.05)';
    ctx.lineWidth = 0.5;

    for (let cy = 0; cy < rows; cy++) {
        for (let cx = 0; cx < cols; cx++) {
            const cell = grid[cy * cols + cx];
            if (!cell) continue;

            for (let di = -1; di <= 1; di++) {
                for (let dj = -1; dj <= 1; dj++) {
                    const nx = cx + dj, ny = cy + di;
                    if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
                    if (ny < cy || (ny === cy && nx < cx)) continue;

                    const neighbor = grid[ny * cols + nx];
                    if (!neighbor) continue;

                    const startJ = (ny === cy && nx === cx) ? 0 : 0;
                    for (let a = 0; a < cell.length; a++) {
                        const pi = particles[cell[a]];
                        for (let b = (ny === cy && nx === cx) ? a + 1 : startJ; b < neighbor.length; b++) {
                            const pj = particles[neighbor[b]];
                            const dx = pi.x - pj.x;
                            const dy = pi.y - pj.y;
                            const distSq = dx * dx + dy * dy;
                            if (distSq < CONNECTION_DIST_SQ) {
                                ctx.moveTo(pi.x, pi.y);
                                ctx.lineTo(pj.x, pj.y);
                            }
                        }
                    }
                }
            }
        }
    }

    ctx.stroke();
}

function animateBg() {
    if (document.hidden) {
        animationId = requestAnimationFrame(animateBg);
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
    }

    drawConnections();
    animationId = requestAnimationFrame(animateBg);
}

const handleResize = debounce(() => {
    resizeCanvas();
    initParticles();
}, 250);

window.addEventListener('resize', handleResize, { passive: true });

/* ============================================
   MOUSE HANDLING (RAF-throttled)
   ============================================ */
const cursorGlow = document.getElementById('cursor-glow');
let mouseRafPending = false;
let rawMouseX = -1000, rawMouseY = -1000;

function updateMouseVisuals() {
    mouseRafPending = false;
    mouseX = rawMouseX;
    mouseY = rawMouseY;
    if (cursorGlow) {
        cursorGlow.style.transform = `translate(${rawMouseX - 300}px, ${rawMouseY - 300}px)`;
    }
}

document.addEventListener('mousemove', e => {
    rawMouseX = e.clientX;
    rawMouseY = e.clientY;
    if (!mouseRafPending) {
        mouseRafPending = true;
        requestAnimationFrame(updateMouseVisuals);
    }
}, { passive: true });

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
    document.querySelectorAll('.anim-fade-up').forEach(el => el.classList.add('show'));
    startTypingEffect();
}

/* ============================================
   TYPING EFFECT
   ============================================ */
function startTypingEffect() {
    const el = document.getElementById('typed-text');
    if (!el) return;

    let stringIdx = 0, charIdx = 0;
    let deleting = false, pause = false;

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
            if (charIdx === current.length) { deleting = true; pause = true; }
        } else {
            el.textContent = current.substring(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                deleting = false;
                stringIdx = (stringIdx + 1) % TYPED_STRINGS.length;
                pause = true;
            }
        }
        setTimeout(tick, deleting ? 30 : 60);
    }
    tick();
}

/* ============================================
   NAVIGATION SCROLL EFFECT (passive)
   ============================================ */
const navbar = document.getElementById('navbar');
let lastScrollState = false;

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 80;
    if (scrolled !== lastScrollState) {
        lastScrollState = scrolled;
        navbar.classList.toggle('scrolled', scrolled);
    }
}, { passive: true });

/* ============================================
   SCROLL REVEAL (IntersectionObserver)
   ============================================ */
const revealObserver = new IntersectionObserver((entries) => {
    for (let i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
            entries[i].target.classList.add('visible');
            revealObserver.unobserve(entries[i].target);
        }
    }
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================
   KATEX RENDERING
   ============================================ */
function renderAllKatex() {
    if (typeof katex === 'undefined') {
        setTimeout(renderAllKatex, 300);
        return;
    }

    document.querySelectorAll('.rc-formula[data-formula]').forEach(el => {
        try { katex.render(el.dataset.formula, el, { displayMode: true, throwOnError: false }); }
        catch (_) { el.textContent = el.dataset.formula; }
    });

    const heroEq = document.getElementById('hero-equation');
    if (heroEq) {
        try { katex.render("\\nabla_{\\theta}\\mathcal{L}(\\theta) = \\mathbb{E}\\left[\\nabla_{\\theta}\\log \\pi_{\\theta}(a|s)\\cdot R\\right]", heroEq, { displayMode: true, throwOnError: false }); }
        catch (_) { heroEq.textContent = "∇θ L(θ)"; }
    }

    const footerEq = document.getElementById('footer-equation');
    if (footerEq) {
        try { katex.render("\\text{Life} = \\int_{\\text{birth}}^{\\text{now}} \\text{(curiosity + coffee)}\\, dt", footerEq, { displayMode: true, throwOnError: false }); }
        catch (_) { footerEq.textContent = "Life = ∫ (curiosity + coffee) dt"; }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderAllKatex, 200));
} else {
    setTimeout(renderAllKatex, 200);
}

/* ============================================
   INTERACTIVE GAUSSIAN DISTRIBUTION (optimized)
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

    let cachedW = 0, cachedH = 0;
    let gaussianRafPending = false;
    let katexThrottleTimer = null;

    function resizeGaussian() {
        const rect = gCanvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        gCanvas.width = rect.width * dpr;
        gCanvas.height = rect.height * dpr;
        gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        cachedW = rect.width;
        cachedH = rect.height;
    }
    resizeGaussian();

    const INV_SQRT_2PI = 1 / Math.sqrt(2 * Math.PI);

    function gaussian(x, mu, sigma) {
        const z = (x - mu) / sigma;
        return (INV_SQRT_2PI / sigma) * Math.exp(-0.5 * z * z);
    }

    function drawGaussian() {
        const mu = parseFloat(muSlider.value);
        const sigma = parseFloat(sigmaSlider.value);
        muVal.textContent = mu.toFixed(1);
        sigmaVal.textContent = sigma.toFixed(1);

        const w = cachedW, h = cachedH;
        gCtx.clearRect(0, 0, w, h);

        gCtx.strokeStyle = 'rgba(123,104,238,0.08)';
        gCtx.lineWidth = 0.5;
        gCtx.beginPath();
        for (let i = 0; i < w; i += 40) { gCtx.moveTo(i, 0); gCtx.lineTo(i, h); }
        for (let i = 0; i < h; i += 30) { gCtx.moveTo(0, i); gCtx.lineTo(w, i); }
        gCtx.stroke();

        const pad = 30;
        const xMin = -6, xMax = 6, xRange = xMax - xMin;
        const yMax = 1.2;
        const drawW = w - 2 * pad;
        const drawH = h - 2 * pad;

        gCtx.strokeStyle = 'rgba(255,255,255,0.15)';
        gCtx.lineWidth = 1;
        gCtx.beginPath();
        const y0Canvas = h - pad;
        gCtx.moveTo(pad, y0Canvas);
        gCtx.lineTo(pad + drawW, y0Canvas);
        gCtx.stroke();

        const grad = gCtx.createLinearGradient(0, h - pad - drawH, 0, y0Canvas);
        grad.addColorStop(0, 'rgba(123,104,238,0.35)');
        grad.addColorStop(1, 'rgba(123,104,238,0.02)');

        const step = 2;
        gCtx.beginPath();
        gCtx.moveTo(pad, y0Canvas);
        for (let px = 0; px <= drawW; px += step) {
            const x = xMin + (px / drawW) * xRange;
            const y = gaussian(x, mu, sigma);
            gCtx.lineTo(pad + px, h - pad - (y / yMax) * drawH);
        }
        gCtx.lineTo(pad + drawW, y0Canvas);
        gCtx.closePath();
        gCtx.fillStyle = grad;
        gCtx.fill();

        gCtx.beginPath();
        for (let px = 0; px <= drawW; px += step) {
            const x = xMin + (px / drawW) * xRange;
            const y = gaussian(x, mu, sigma);
            const cy = h - pad - (y / yMax) * drawH;
            if (px === 0) gCtx.moveTo(pad + px, cy);
            else gCtx.lineTo(pad + px, cy);
        }
        gCtx.strokeStyle = '#7b68ee';
        gCtx.lineWidth = 2.5;
        gCtx.stroke();

        const muCanvasX = pad + ((mu - xMin) / xRange) * drawW;
        const muPeak = h - pad - (gaussian(mu, mu, sigma) / yMax) * drawH;
        gCtx.beginPath();
        gCtx.setLineDash([4, 4]);
        gCtx.moveTo(muCanvasX, y0Canvas);
        gCtx.lineTo(muCanvasX, muPeak);
        gCtx.strokeStyle = '#f0b060';
        gCtx.lineWidth = 1.5;
        gCtx.stroke();
        gCtx.setLineDash([]);

        gCtx.font = '11px JetBrains Mono,monospace';
        gCtx.fillStyle = '#f0b060';
        gCtx.fillText('μ=' + mu.toFixed(1), muCanvasX + 6, muPeak - 6);

        if (katexThrottleTimer === null) {
            katexThrottleTimer = setTimeout(() => {
                katexThrottleTimer = null;
                updateGaussianFormula(mu, sigma);
            }, 150);
        }
    }

    function updateGaussianFormula(mu, sigma) {
        if (!formulaEl || typeof katex === 'undefined') return;
        try {
            const muStr = mu >= 0 ? mu.toFixed(1) : '(' + mu.toFixed(1) + ')';
            katex.render(
                `f(x) = \\frac{1}{${sigma.toFixed(1)}\\sqrt{2\\pi}}\\,e^{-\\frac{(x-${muStr})^2}{2 \\cdot ${sigma.toFixed(1)}^2}}`,
                formulaEl,
                { displayMode: false, throwOnError: false }
            );
        } catch (_) {}
    }

    function scheduleGaussianDraw() {
        if (!gaussianRafPending) {
            gaussianRafPending = true;
            requestAnimationFrame(() => {
                gaussianRafPending = false;
                drawGaussian();
            });
        }
    }

    muSlider.addEventListener('input', scheduleGaussianDraw, { passive: true });
    sigmaSlider.addEventListener('input', scheduleGaussianDraw, { passive: true });
    window.addEventListener('resize', debounce(() => { resizeGaussian(); drawGaussian(); }, 250), { passive: true });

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
    const display = document.getElementById('theorem-display');
    if (!btn || !nameEl) return;

    let lastIdx = -1;

    function showTheorem() {
        let idx;
        do { idx = (Math.random() * THEOREMS.length) | 0; } while (idx === lastIdx && THEOREMS.length > 1);
        lastIdx = idx;

        const t = THEOREMS[idx];
        nameEl.textContent = t.name;
        descEl.textContent = t.desc;

        if (typeof katex !== 'undefined') {
            try { katex.render(t.formula, formulaEl, { displayMode: true, throwOnError: false }); }
            catch (_) { formulaEl.textContent = t.formula; }
        } else {
            formulaEl.textContent = t.formula;
        }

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
theoremPopStyle.textContent = '@keyframes theorem-pop{0%{opacity:.3;transform:scale(.97)}to{opacity:1;transform:scale(1)}}';
document.head.appendChild(theoremPopStyle);

/* ============================================
   MATH FACTS TICKER
   ============================================ */
(function initTicker() {
    const container = document.getElementById('ticker-content');
    if (!container) return;

    const fragments = [];
    const doubled = [...MATH_FACTS, ...MATH_FACTS];
    for (let i = 0; i < doubled.length; i++) {
        fragments.push('<span><span class="fact-dot"></span>' + doubled[i] + '</span>');
    }
    container.innerHTML = fragments.join('');
})();

/* ============================================
   3D TILT EFFECT ON CARDS (RAF-throttled)
   ============================================ */
document.querySelectorAll('.tilt-card').forEach(card => {
    let tiltRaf = 0;

    card.addEventListener('mousemove', e => {
        if (tiltRaf) return;
        tiltRaf = requestAnimationFrame(() => {
            tiltRaf = 0;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rx = ((y - rect.height * 0.5) / (rect.height * 0.5)) * -4;
            const ry = ((x - rect.width * 0.5) / (rect.width * 0.5)) * 4;
            card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
        });
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
        if (tiltRaf) { cancelAnimationFrame(tiltRaf); tiltRaf = 0; }
        card.style.transform = '';
    }, { passive: true });
});
