/* ============================================
   MATH FORMULAS DATA
   ============================================ */
const BG_FORMULAS = [
    "e^{iπ} + 1 = 0", "∫₀^∞ e^{-x²} dx = √π/2", "∇·E = ρ/ε₀",
    "P(A|B) = P(B|A)·P(A)/P(B)", "ζ(s) = ∑ n^{-s}", "∂f/∂t + H(x,∇f) = 0",
    "det(A-λI) = 0", "∀ε>0 ∃δ>0", "lim (1+1/n)^n = e", "∮ B·dl = μ₀I",
    "F = ma", "ΔS ≥ 0", "E[X] = ∫xf(x)dx", "Var(X) = E[X²]-(E[X])²",
    "∇²φ = -ρ/ε", "H = -∑ pᵢlog(pᵢ)", "R_μν - ½g_μν R = 8πG T_μν",
    "ℒ{f(t)} = ∫₀^∞ e^{-st}f(t)dt", "d/dx[∫ₐˣ f(t)dt] = f(x)",
    "||u+v|| ≤ ||u||+||v||", "(a+b)ⁿ = ∑C(n,k)aᵏbⁿ⁻ᵏ", "A⊗B ≠ B⊗A",
    "dim(V) = rank(T)+null(T)", "σ(Wx+b)"
];

const EXPLOSION_SYMBOLS = [
    "∫", "∑", "∂", "∇", "∞", "π", "θ", "λ", "Σ", "Ω",
    "√", "∆", "ε", "δ", "φ", "ψ", "α", "β", "γ", "μ",
    "±", "≈", "≠", "≤", "≥", "⊂", "∈", "∀", "∃", "⊗"
];

const THEOREMS = [
    { name: "Euler's Identity", formula: "e^{i\\pi} + 1 = 0", desc: "The most beautiful equation in mathematics — uniting five fundamental constants: e, i, π, 1, and 0." },
    { name: "Bayes' Theorem", formula: "P(A|B) = \\frac{P(B|A)\\,P(A)}{P(B)}", desc: "The cornerstone of probabilistic reasoning — how we update beliefs in light of new evidence." },
    { name: "Central Limit Theorem", formula: "\\bar{X}_n \\xrightarrow{d} \\mathcal{N}(\\mu,\\, \\sigma^2/n)", desc: "No matter the original distribution, the sample mean converges to a Gaussian. Nature's favorite trick." },
    { name: "Cauchy-Schwarz Inequality", formula: "|\\langle u, v \\rangle|^2 \\leq \\langle u, u \\rangle \\cdot \\langle v, v \\rangle", desc: "A fundamental inequality in linear algebra — the inner product can never exceed the product of norms." },
    { name: "Fundamental Theorem of Calculus", formula: "\\int_a^b f(x)\\,dx = F(b) - F(a)", desc: "The bridge between differentiation and integration — two seemingly opposite operations, perfectly linked." },
    { name: "Noether's Theorem", formula: "\\text{Symmetry} \\Longleftrightarrow \\text{Conservation Law}", desc: "Every continuous symmetry of a physical system corresponds to a conservation law. Elegance incarnate." },
    { name: "Hoeffding's Inequality", formula: "P(|\\bar{X}-\\mathbb{E}[\\bar{X}]| \\geq t) \\leq 2\\exp\\!\\left(-\\frac{2n^2t^2}{\\sum(b_i-a_i)^2}\\right)", desc: "A concentration inequality bounding the deviation of sums of bounded random variables." },
    { name: "Stokes' Theorem", formula: "\\oint_{\\partial \\Omega} \\omega = \\int_{\\Omega} d\\omega", desc: "The grand unification of Green's, Gauss's, and the classical Stokes' theorem." },
    { name: "PAC Learning Bound", formula: "m \\geq \\frac{1}{\\epsilon}\\left(\\ln|\\mathcal{H}| + \\ln\\frac{1}{\\delta}\\right)", desc: "The sample complexity for probably approximately correct learning." },
    { name: "Residue Theorem", formula: "\\oint_\\gamma f(z)\\,dz = 2\\pi i \\sum \\text{Res}(f, a_k)", desc: "Complex analysis magic — a contour integral equals 2πi times the sum of residues enclosed." },
    { name: "Gauss–Bonnet Theorem", formula: "\\int_M K\\,dA + \\int_{\\partial M} k_g\\,ds = 2\\pi\\chi(M)", desc: "Total curvature of a surface is determined by its topology alone." },
    { name: "Rademacher Complexity Bound", formula: "\\sup_{f \\in \\mathcal{F}}|R(f) - \\hat{R}(f)| \\leq 2\\,\\mathfrak{R}_n(\\mathcal{F}) + \\sqrt{\\frac{\\ln(2/\\delta)}{2n}}", desc: "Bounding generalization error via Rademacher complexity." }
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
   FUN STATS TRACKER
   ============================================ */
const stats = { clicks: 0, theorems: 0, wells: 0, secrets: 0 };
function updateStats() {
    const e = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    e('stat-clicks', stats.clicks);
    e('stat-theorems', stats.theorems);
    e('stat-wells', stats.wells);
    e('stat-secrets', stats.secrets);
}

/* ============================================
   UTILITIES
   ============================================ */
function debounce(fn, ms) {
    let timer;
    return function (...args) { clearTimeout(timer); timer = setTimeout(() => fn.apply(this, args), ms); };
}

/* ============================================
   BACKGROUND PARTICLE SYSTEM
   ============================================ */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d', { alpha: true });
let mouseX = -1000, mouseY = -1000;
let particles = [];

const CONNECTION_DIST = 160, CONNECTION_DIST_SQ = 25600;
const INTERACT_RADIUS = 250, INTERACT_RADIUS_SQ = 62500;
const GRID_CELL = CONNECTION_DIST;

let scrollOffset = 0;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();

class Particle {
    constructor() { this.reset(); }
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
        this.depth = 0.3 + Math.random() * 0.7;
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
        const dx = mouseX - this.x, dy = mouseY - this.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < INTERACT_RADIUS_SQ) {
            const dist = Math.sqrt(distSq);
            const force = 1 - dist / INTERACT_RADIUS;
            this.opacity = this.baseOpacity + force * 0.35;
            const invDist = force * 0.15 / dist;
            this.vx -= dx * invDist; this.vy -= dy * invDist;
        } else {
            this.opacity += (this.baseOpacity - this.opacity) * 0.02;
        }
        this.vx *= 0.995; this.vy *= 0.995;
    }
    draw() {
        const parallaxY = scrollOffset * this.depth * 0.15;
        ctx.save();
        ctx.translate(this.x, this.y + parallaxY);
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
    for (let i = 0; i < count; i++) particles.push(new Particle());
}

function drawConnections() {
    const cols = Math.ceil(canvas.width / GRID_CELL) + 1;
    const rows = Math.ceil(canvas.height / GRID_CELL) + 1;
    const grid = new Array(cols * rows);
    for (let i = 0; i < particles.length; i++) {
        const p = particles[i], key = ((p.y / GRID_CELL) | 0) * cols + ((p.x / GRID_CELL) | 0);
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
                    for (let a = 0; a < cell.length; a++) {
                        const pi = particles[cell[a]];
                        for (let b = (ny === cy && nx === cx) ? a + 1 : 0; b < neighbor.length; b++) {
                            const pj = particles[neighbor[b]];
                            const dx = pi.x - pj.x, dy = pi.y - pj.y;
                            if (dx * dx + dy * dy < CONNECTION_DIST_SQ) {
                                ctx.moveTo(pi.x, pi.y); ctx.lineTo(pj.x, pj.y);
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
    if (!document.hidden) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) { particles[i].update(); particles[i].draw(); }
        drawConnections();
    }
    requestAnimationFrame(animateBg);
}

window.addEventListener('resize', debounce(() => { resizeCanvas(); initParticles(); }, 250), { passive: true });
window.addEventListener('scroll', () => { scrollOffset = window.scrollY; }, { passive: true });

initParticles();
animateBg();

/* ============================================
   CLICK PARTICLE EXPLOSION SYSTEM
   ============================================ */
const fxCanvas = document.getElementById('fx-canvas');
const fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;
let clickParticles = [];
let fxAnimating = false;

function resizeFxCanvas() {
    if (!fxCanvas) return;
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
}
resizeFxCanvas();
window.addEventListener('resize', debounce(resizeFxCanvas, 250), { passive: true });

class ClickParticle {
    constructor(x, y) {
        this.x = x; this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 6;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.life = 1;
        this.decay = 0.015 + Math.random() * 0.02;
        this.symbol = EXPLOSION_SYMBOLS[(Math.random() * EXPLOSION_SYMBOLS.length) | 0];
        this.size = 12 + Math.random() * 18;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.2;
        const colors = ['123,104,238', '240,176,96', '78,225,192', '244,114,182'];
        this.color = colors[(Math.random() * colors.length) | 0];
    }
    update() {
        this.x += this.vx; this.y += this.vy;
        this.vy += 0.08;
        this.vx *= 0.98; this.vy *= 0.98;
        this.life -= this.decay;
        this.rotation += this.rotSpeed;
    }
    draw(c) {
        c.save();
        c.translate(this.x, this.y);
        c.rotate(this.rotation);
        c.globalAlpha = this.life;
        c.font = this.size + 'px JetBrains Mono,monospace';
        c.fillStyle = `rgb(${this.color})`;
        c.shadowColor = `rgba(${this.color},0.6)`;
        c.shadowBlur = 8;
        c.fillText(this.symbol, 0, 0);
        c.restore();
    }
}

function spawnClickExplosion(x, y) {
    const count = 15 + (Math.random() * 10) | 0;
    for (let i = 0; i < count; i++) clickParticles.push(new ClickParticle(x, y));
    if (!fxAnimating) { fxAnimating = true; animateFx(); }
}

function animateFx() {
    if (!fxCtx) return;
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    for (let i = clickParticles.length - 1; i >= 0; i--) {
        clickParticles[i].update();
        clickParticles[i].draw(fxCtx);
        if (clickParticles[i].life <= 0) clickParticles.splice(i, 1);
    }
    if (clickParticles.length > 0) {
        requestAnimationFrame(animateFx);
    } else {
        fxAnimating = false;
    }
}

document.addEventListener('click', e => {
    if (e.target.closest('button, a, input, .playground-box canvas')) return;
    stats.clicks++;
    updateStats();
    spawnClickExplosion(e.clientX, e.clientY);
}, { passive: true });

/* ============================================
   MOUSE HANDLING (RAF-throttled)
   ============================================ */
const cursorGlow = document.getElementById('cursor-glow');
let mouseRafPending = false;
let rawMouseX = -1000, rawMouseY = -1000;

function updateMouseVisuals() {
    mouseRafPending = false;
    mouseX = rawMouseX; mouseY = rawMouseY;
    if (cursorGlow) cursorGlow.style.transform = `translate(${rawMouseX - 300}px,${rawMouseY - 300}px)`;
}

document.addEventListener('mousemove', e => {
    rawMouseX = e.clientX; rawMouseY = e.clientY;
    if (!mouseRafPending) { mouseRafPending = true; requestAnimationFrame(updateMouseVisuals); }
}, { passive: true });

/* ============================================
   LOADING SCREEN
   ============================================ */
(function initLoader() {
    const el = document.getElementById('loader-formula');
    const texts = ["Compiling theorems...", "Sampling from posterior...", "Optimizing loss function...", "Converging..."];
    let idx = 0;
    if (el) {
        el.textContent = texts[0];
        const iv = setInterval(() => { idx++; if (idx < texts.length) el.textContent = texts[idx]; }, 500);
        window.addEventListener('load', () => {
            setTimeout(() => {
                clearInterval(iv);
                document.getElementById('loader').classList.add('hidden');
                triggerHeroAnimations();
                setTimeout(() => {
                    const bar = document.getElementById('fun-stats');
                    if (bar) bar.classList.add('visible');
                }, 1000);
            }, 2200);
        });
    }
})();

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
    let si = 0, ci = 0, del = false, pause = false;
    function tick() {
        const cur = TYPED_STRINGS[si];
        if (pause) { pause = false; setTimeout(tick, del ? 400 : 1800); return; }
        if (!del) {
            el.textContent = cur.substring(0, ci + 1); ci++;
            if (ci === cur.length) { del = true; pause = true; }
        } else {
            el.textContent = cur.substring(0, ci - 1); ci--;
            if (ci === 0) { del = false; si = (si + 1) % TYPED_STRINGS.length; pause = true; }
        }
        setTimeout(tick, del ? 30 : 60);
    }
    tick();
}

/* ============================================
   NAVIGATION SCROLL EFFECT
   ============================================ */
const navbar = document.getElementById('navbar');
let lastScrollState = false;
window.addEventListener('scroll', () => {
    const s = window.scrollY > 80;
    if (s !== lastScrollState) { lastScrollState = s; navbar.classList.toggle('scrolled', s); }
}, { passive: true });

/* ============================================
   SCROLL REVEAL
   ============================================ */
const revealObserver = new IntersectionObserver(entries => {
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
    if (typeof katex === 'undefined') { setTimeout(renderAllKatex, 300); return; }
    document.querySelectorAll('.rc-formula[data-formula]').forEach(el => {
        try { katex.render(el.dataset.formula, el, { displayMode: true, throwOnError: false }); }
        catch (_) { el.textContent = el.dataset.formula; }
    });
    const heroEq = document.getElementById('hero-equation');
    if (heroEq) try { katex.render("\\nabla_{\\theta}\\mathcal{L}(\\theta) = \\mathbb{E}\\left[\\nabla_{\\theta}\\log \\pi_{\\theta}(a|s)\\cdot R\\right]", heroEq, { displayMode: true, throwOnError: false }); } catch (_) {}
    const footerEq = document.getElementById('footer-equation');
    if (footerEq) try { katex.render("\\text{Life} = \\int_{\\text{birth}}^{\\text{now}} \\text{(curiosity + coffee)}\\, dt", footerEq, { displayMode: true, throwOnError: false }); } catch (_) {}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(renderAllKatex, 200));
else setTimeout(renderAllKatex, 200);

/* ============================================
   INTERACTIVE GAUSSIAN DISTRIBUTION
   ============================================ */
(function initGaussian() {
    const gCanvas = document.getElementById('gaussian-canvas');
    if (!gCanvas) return;
    const gCtx = gCanvas.getContext('2d');
    const muSlider = document.getElementById('mu-slider'), sigmaSlider = document.getElementById('sigma-slider');
    const muVal = document.getElementById('mu-val'), sigmaVal = document.getElementById('sigma-val');
    const formulaEl = document.getElementById('gaussian-formula');
    let cachedW = 0, cachedH = 0, rafPending = false, katexTimer = null;

    function resize() {
        const r = gCanvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
        gCanvas.width = r.width * dpr; gCanvas.height = r.height * dpr;
        gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        cachedW = r.width; cachedH = r.height;
    }
    resize();
    const INV_SQRT_2PI = 1 / Math.sqrt(2 * Math.PI);
    function gauss(x, mu, s) { const z = (x - mu) / s; return (INV_SQRT_2PI / s) * Math.exp(-0.5 * z * z); }

    function draw() {
        const mu = parseFloat(muSlider.value), sigma = parseFloat(sigmaSlider.value);
        muVal.textContent = mu.toFixed(1); sigmaVal.textContent = sigma.toFixed(1);
        const w = cachedW, h = cachedH;
        gCtx.clearRect(0, 0, w, h);
        gCtx.strokeStyle = 'rgba(123,104,238,0.08)'; gCtx.lineWidth = 0.5; gCtx.beginPath();
        for (let i = 0; i < w; i += 40) { gCtx.moveTo(i, 0); gCtx.lineTo(i, h); }
        for (let i = 0; i < h; i += 30) { gCtx.moveTo(0, i); gCtx.lineTo(w, i); }
        gCtx.stroke();
        const pad = 30, xMin = -6, xRange = 12, yMax = 1.2, dW = w - 60, dH = h - 60, y0 = h - pad;
        gCtx.strokeStyle = 'rgba(255,255,255,0.15)'; gCtx.lineWidth = 1; gCtx.beginPath();
        gCtx.moveTo(pad, y0); gCtx.lineTo(pad + dW, y0); gCtx.stroke();
        const grad = gCtx.createLinearGradient(0, h - pad - dH, 0, y0);
        grad.addColorStop(0, 'rgba(123,104,238,0.35)'); grad.addColorStop(1, 'rgba(123,104,238,0.02)');
        gCtx.beginPath(); gCtx.moveTo(pad, y0);
        for (let px = 0; px <= dW; px += 2) { const x = xMin + (px / dW) * xRange; gCtx.lineTo(pad + px, h - pad - (gauss(x, mu, sigma) / yMax) * dH); }
        gCtx.lineTo(pad + dW, y0); gCtx.closePath(); gCtx.fillStyle = grad; gCtx.fill();
        gCtx.beginPath();
        for (let px = 0; px <= dW; px += 2) { const x = xMin + (px / dW) * xRange; const cy = h - pad - (gauss(x, mu, sigma) / yMax) * dH; px === 0 ? gCtx.moveTo(pad, cy) : gCtx.lineTo(pad + px, cy); }
        gCtx.strokeStyle = '#7b68ee'; gCtx.lineWidth = 2.5; gCtx.stroke();
        const mx = pad + ((mu + 6) / 12) * dW, mp = h - pad - (gauss(mu, mu, sigma) / yMax) * dH;
        gCtx.beginPath(); gCtx.setLineDash([4, 4]); gCtx.moveTo(mx, y0); gCtx.lineTo(mx, mp);
        gCtx.strokeStyle = '#f0b060'; gCtx.lineWidth = 1.5; gCtx.stroke(); gCtx.setLineDash([]);
        gCtx.font = '11px JetBrains Mono,monospace'; gCtx.fillStyle = '#f0b060'; gCtx.fillText('μ=' + mu.toFixed(1), mx + 6, mp - 6);
        if (katexTimer === null) katexTimer = setTimeout(() => { katexTimer = null; updateFormula(mu, sigma); }, 150);
    }
    function updateFormula(mu, sigma) {
        if (!formulaEl || typeof katex === 'undefined') return;
        try { katex.render(`f(x) = \\frac{1}{${sigma.toFixed(1)}\\sqrt{2\\pi}}\\,e^{-\\frac{(x-${mu >= 0 ? mu.toFixed(1) : '(' + mu.toFixed(1) + ')'})^2}{2 \\cdot ${sigma.toFixed(1)}^2}}`, formulaEl, { displayMode: false, throwOnError: false }); } catch (_) {}
    }
    function schedule() { if (!rafPending) { rafPending = true; requestAnimationFrame(() => { rafPending = false; draw(); }); } }
    muSlider.addEventListener('input', schedule, { passive: true });
    sigmaSlider.addEventListener('input', schedule, { passive: true });
    window.addEventListener('resize', debounce(() => { resize(); draw(); }, 250), { passive: true });
    setTimeout(draw, 300);
})();

/* ============================================
   THEOREM OF THE MOMENT
   ============================================ */
(function initTheorem() {
    const btn = document.getElementById('theorem-btn');
    const nameEl = document.getElementById('theorem-name'), formulaEl = document.getElementById('theorem-formula');
    const descEl = document.getElementById('theorem-desc'), display = document.getElementById('theorem-display');
    if (!btn || !nameEl) return;
    let lastIdx = -1;
    function show() {
        let idx; do { idx = (Math.random() * THEOREMS.length) | 0; } while (idx === lastIdx && THEOREMS.length > 1);
        lastIdx = idx;
        const t = THEOREMS[idx];
        nameEl.textContent = t.name; descEl.textContent = t.desc;
        stats.theorems++; updateStats();
        if (typeof katex !== 'undefined') try { katex.render(t.formula, formulaEl, { displayMode: true, throwOnError: false }); } catch (_) { formulaEl.textContent = t.formula; }
        else formulaEl.textContent = t.formula;
        if (display) { display.style.animation = 'none'; display.offsetHeight; display.style.animation = 'theorem-pop 0.5s ease'; }
    }
    btn.addEventListener('click', show);
    setTimeout(show, 500);
})();

const tpStyle = document.createElement('style');
tpStyle.textContent = '@keyframes theorem-pop{0%{opacity:.3;transform:scale(.97)}to{opacity:1;transform:scale(1)}}';
document.head.appendChild(tpStyle);

/* ============================================
   MATH FACTS TICKER
   ============================================ */
(function() {
    const c = document.getElementById('ticker-content');
    if (!c) return;
    const d = [...MATH_FACTS, ...MATH_FACTS];
    c.innerHTML = d.map(f => '<span><span class="fact-dot"></span>' + f + '</span>').join('');
})();

/* ============================================
   3D TILT EFFECT ON CARDS
   ============================================ */
document.querySelectorAll('.tilt-card').forEach(card => {
    let raf = 0;
    card.addEventListener('mousemove', e => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
            raf = 0;
            const r = card.getBoundingClientRect();
            const rx = ((e.clientY - r.top - r.height * 0.5) / (r.height * 0.5)) * -4;
            const ry = ((e.clientX - r.left - r.width * 0.5) / (r.width * 0.5)) * 4;
            card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
        });
    }, { passive: true });
    card.addEventListener('mouseleave', () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } card.style.transform = ''; }, { passive: true });
});

/* ============================================
   KONAMI CODE EASTER EGG → MATH MATRIX RAIN
   ============================================ */
(function initKonami() {
    const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    let progress = 0;
    const overlay = document.getElementById('konami-overlay');
    const matrixCanvas = document.getElementById('matrix-canvas');
    if (!overlay || !matrixCanvas) return;
    const mCtx = matrixCanvas.getContext('2d');

    const MATRIX_CHARS = "∫∑∂∇∞πθλΣΩ√∆εδφψαβγμ±≈≠≤≥⊂∈∀∃⊗01234567890ABCDEFxyz";
    let columns = [], drops = [], matrixAnimId = 0;

    function initMatrix() {
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
        const fontSize = 16;
        columns = Math.floor(matrixCanvas.width / fontSize);
        drops = new Array(columns);
        for (let i = 0; i < columns; i++) drops[i] = Math.random() * -50;
    }

    function drawMatrix() {
        mCtx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
        mCtx.font = '16px JetBrains Mono, monospace';

        for (let i = 0; i < columns; i++) {
            const char = MATRIX_CHARS[(Math.random() * MATRIX_CHARS.length) | 0];
            const x = i * 16;
            const y = drops[i] * 16;

            const brightness = Math.random();
            if (brightness > 0.95) {
                mCtx.fillStyle = '#fff';
                mCtx.shadowColor = '#0f0';
                mCtx.shadowBlur = 15;
            } else {
                mCtx.fillStyle = `rgba(0,${150 + (Math.random() * 105) | 0},0,${0.5 + Math.random() * 0.5})`;
                mCtx.shadowBlur = 0;
            }

            mCtx.fillText(char, x, y);
            mCtx.shadowBlur = 0;

            if (y > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i] += 0.6 + Math.random() * 0.4;
        }
        matrixAnimId = requestAnimationFrame(drawMatrix);
    }

    function activateKonami() {
        stats.secrets = 1;
        updateStats();
        initMatrix();
        overlay.classList.remove('konami-hidden');
        drawMatrix();

        setTimeout(() => {
            overlay.classList.add('konami-hidden');
            cancelAnimationFrame(matrixAnimId);
            mCtx.clearRect(0, 0, matrixCanvas.width, matrixCanvas.height);
        }, 6000);
    }

    document.addEventListener('keydown', e => {
        if (e.key === KONAMI[progress]) {
            progress++;
            if (progress === KONAMI.length) {
                progress = 0;
                activateKonami();
            }
        } else {
            progress = (e.key === KONAMI[0]) ? 1 : 0;
        }
    });

    const hint = document.getElementById('secret-hint');
    if (hint) hint.addEventListener('click', activateKonami);
})();

/* ============================================
   GRAVITY PLAYGROUND (n-body simulation)
   ============================================ */
(function initGravity() {
    const gCanvas = document.getElementById('gravity-canvas');
    if (!gCanvas) return;
    const gc = gCanvas.getContext('2d');
    const resetBtn = document.getElementById('gravity-reset');
    const wellCountEl = document.getElementById('well-count');
    const particleCountEl = document.getElementById('particle-count');

    let cachedW = 0, cachedH = 0;
    let wells = [], orbiters = [];
    let gravAnimId = 0, running = false;

    const COLORS = [
        [123, 104, 238], [240, 176, 96], [78, 225, 192],
        [244, 114, 182], [99, 102, 241], [251, 191, 36]
    ];

    function resize() {
        const r = gCanvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
        gCanvas.width = r.width * dpr; gCanvas.height = r.height * dpr;
        gc.setTransform(dpr, 0, 0, dpr, 0, 0);
        cachedW = r.width; cachedH = r.height;
    }
    resize();

    function spawnOrbiters(cx, cy, count) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 30 + Math.random() * 80;
            const speed = 1.2 + Math.random() * 1.5;
            const color = COLORS[(Math.random() * COLORS.length) | 0];
            orbiters.push({
                x: cx + Math.cos(angle) * dist,
                y: cy + Math.sin(angle) * dist,
                vx: Math.cos(angle + Math.PI / 2) * speed,
                vy: Math.sin(angle + Math.PI / 2) * speed,
                trail: [],
                color: color,
                life: 1,
                size: 1.5 + Math.random() * 2
            });
        }
    }

    function addWell(x, y) {
        const color = COLORS[wells.length % COLORS.length];
        wells.push({ x, y, mass: 500, color, pulse: 0 });
        spawnOrbiters(x, y, 25);
        stats.wells++;
        updateStats();
        if (wellCountEl) wellCountEl.textContent = wells.length;
        if (particleCountEl) particleCountEl.textContent = orbiters.length;
        if (!running) { running = true; animateGravity(); }
    }

    function animateGravity() {
        if (!running) return;
        gc.fillStyle = 'rgba(0,0,0,0.15)';
        gc.fillRect(0, 0, cachedW, cachedH);

        for (let w = 0; w < wells.length; w++) {
            const well = wells[w];
            well.pulse += 0.03;
            const pulseR = 6 + Math.sin(well.pulse) * 2;
            gc.beginPath();
            gc.arc(well.x, well.y, pulseR + 8, 0, Math.PI * 2);
            gc.fillStyle = `rgba(${well.color[0]},${well.color[1]},${well.color[2]},0.08)`;
            gc.fill();
            gc.beginPath();
            gc.arc(well.x, well.y, pulseR, 0, Math.PI * 2);
            gc.fillStyle = `rgba(${well.color[0]},${well.color[1]},${well.color[2]},0.9)`;
            gc.shadowColor = `rgba(${well.color[0]},${well.color[1]},${well.color[2]},0.5)`;
            gc.shadowBlur = 15;
            gc.fill();
            gc.shadowBlur = 0;
        }

        for (let i = orbiters.length - 1; i >= 0; i--) {
            const o = orbiters[i];
            let ax = 0, ay = 0;
            for (let w = 0; w < wells.length; w++) {
                const dx = wells[w].x - o.x, dy = wells[w].y - o.y;
                const distSq = dx * dx + dy * dy;
                const dist = Math.sqrt(distSq) + 5;
                const force = wells[w].mass / (distSq + 100);
                ax += (dx / dist) * force;
                ay += (dy / dist) * force;
            }
            o.vx += ax; o.vy += ay;
            const speed = Math.sqrt(o.vx * o.vx + o.vy * o.vy);
            if (speed > 8) { o.vx = (o.vx / speed) * 8; o.vy = (o.vy / speed) * 8; }
            o.x += o.vx; o.y += o.vy;

            o.trail.push({ x: o.x, y: o.y });
            if (o.trail.length > 30) o.trail.shift();

            if (o.trail.length > 1) {
                gc.beginPath();
                gc.moveTo(o.trail[0].x, o.trail[0].y);
                for (let t = 1; t < o.trail.length; t++) gc.lineTo(o.trail[t].x, o.trail[t].y);
                gc.strokeStyle = `rgba(${o.color[0]},${o.color[1]},${o.color[2]},0.3)`;
                gc.lineWidth = o.size * 0.6;
                gc.stroke();
            }

            gc.beginPath();
            gc.arc(o.x, o.y, o.size, 0, Math.PI * 2);
            gc.fillStyle = `rgba(${o.color[0]},${o.color[1]},${o.color[2]},0.9)`;
            gc.fill();

            if (o.x < -50 || o.x > cachedW + 50 || o.y < -50 || o.y > cachedH + 50) {
                orbiters.splice(i, 1);
            }
        }

        if (particleCountEl) particleCountEl.textContent = orbiters.length;
        gravAnimId = requestAnimationFrame(animateGravity);
    }

    gCanvas.addEventListener('click', e => {
        const r = gCanvas.getBoundingClientRect();
        addWell(e.clientX - r.left, e.clientY - r.top);
    });

    if (resetBtn) resetBtn.addEventListener('click', () => {
        wells = []; orbiters = [];
        running = false;
        cancelAnimationFrame(gravAnimId);
        gc.clearRect(0, 0, cachedW, cachedH);
        if (wellCountEl) wellCountEl.textContent = '0';
        if (particleCountEl) particleCountEl.textContent = '0';
    });

    window.addEventListener('resize', debounce(resize, 250), { passive: true });
})();
