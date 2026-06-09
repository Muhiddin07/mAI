// ── mAi Data Science Portfolio ── //

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) { loader.style.opacity = '0'; setTimeout(() => loader.remove(), 500); }
  }, 1600);
});

/* ── NEURAL NETWORK BACKGROUND ── */
(function initNeuralBg() {
  const canvas = document.getElementById('neural-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, nodes = [], mouse = { x: -9999, y: -9999 };
  const NODE_COUNT = 80, CONNECT_DIST = 150;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  class Node {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r = Math.random() * 2 + 1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
  }

  for (let i = 0; i < NODE_COUNT; i++) nodes.push(new Node());

  function draw() {
    ctx.clearRect(0, 0, W, H);
    nodes.forEach(n => n.update());

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < CONNECT_DIST) {
          const alpha = (1 - d / CONNECT_DIST) * 0.35;
          ctx.strokeStyle = `rgba(0,180,255,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
      // mouse interaction
      const mdx = nodes[i].x - mouse.x, mdy = nodes[i].y - mouse.y;
      const md = Math.sqrt(mdx * mdx + mdy * mdy);
      if (md < 120) {
        ctx.strokeStyle = `rgba(0,255,136,${(1 - md / 120) * 0.5})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(nodes[i].x, nodes[i].y); ctx.stroke();
      }

      const col = md < 120 ? '#00ff88' : '#00b4ff';
      ctx.fillStyle = col;
      ctx.shadowColor = col; ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, nodes[i].r, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── TYPING EFFECT ── */
(function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  const phrases = [
    'Machine Learning & AI', 'Data Visualization', 'NLP & Text Analysis',
    'Deep Learning', 'Statistical Modeling', 'Predictive Analytics'
  ];
  let pi = 0, ci = 0, deleting = false;
  function tick() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ci + 1);
      ci++;
      if (ci === phrase.length) { deleting = true; setTimeout(tick, 2000); return; }
    } else {
      el.textContent = phrase.slice(0, ci - 1);
      ci--;
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(tick, deleting ? 60 : 90);
  }
  tick();
})();

/* ── NAV HAMBURGER ── */
document.addEventListener('DOMContentLoaded', () => {
  const ham = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (ham) ham.addEventListener('click', () => navLinks.classList.toggle('open'));

  /* Active nav on scroll */
  const sections = document.querySelectorAll('section[id]');
  const navAs = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) cur = s.id; });
    navAs.forEach(a => {
      a.classList.remove('active-nav');
      if (a.getAttribute('href') === '#' + cur) a.classList.add('active-nav');
    });
    /* read progress */
    const prog = document.getElementById('read-progress');
    if (prog) {
      const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      prog.style.width = pct + '%';
    }
  });
});

/* ── INTERSECTION OBSERVER (fade-up) ── */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => io.observe(el));

/* ── SKILL BAR ANIMATIONS ── */
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-bar-fill').forEach(fill => fill.classList.add('animate'));
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skills-section').forEach(s => skillObs.observe(s));

/* ── COUNTER ANIMATION ── */
function animateCount(el, target, suffix = '') {
  let start = 0, step = target / 60;
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start) + suffix;
    if (start >= target) clearInterval(timer);
  }, 25);
}
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-count]').forEach(c => {
        animateCount(c, parseInt(c.dataset.count), c.dataset.suffix || '');
      });
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stats-grid, .hero-stats').forEach(el => countObs.observe(el));

/* ── PLAYGROUND RUN BUTTONS ── */
document.querySelectorAll('.run-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = btn.nextElementSibling;
    if (!panel) return;
    panel.classList.remove('show');
    btn.textContent = ''; btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"/><path d="M12 6v6l4 2-1 1.7-5-2.7V6z"/></svg> Running...';
    btn.style.opacity = '0.7';
    setTimeout(() => {
      panel.classList.add('show');
      btn.style.opacity = '1';
      const icon = '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M8 5v14l11-7z"/></svg>';
      btn.innerHTML = icon + ' Run';
    }, 1200);
  });
});

/* ── ML LAB ALGORITHMS ── */
document.querySelectorAll('.algo-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.algo-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    const algoName = item.querySelector('.algo-name').textContent;
    const title = document.getElementById('ml-demo-title');
    const desc = document.getElementById('ml-demo-desc');
    if (title) title.textContent = algoName;
    const descriptions = {
      'Linear Regression': 'Models linear relationship between input variables and a continuous output. Minimizes sum of squared residuals.',
      'Logistic Regression': 'Binary classification using sigmoid function. Outputs probabilities for class membership.',
      'Decision Trees': 'Tree-like model of decisions. Splits data based on feature thresholds to maximize information gain.',
      'Random Forest': 'Ensemble of decision trees using bagging. Reduces overfitting through averaging.',
      'K-Nearest Neighbors': 'Classifies based on majority vote of K nearest training examples.',
      'Support Vector Machines': 'Finds optimal hyperplane maximizing margin between classes.',
      'K-Means Clustering': 'Partitions data into K clusters by iteratively assigning points to nearest centroid.',
      'PCA': 'Dimensionality reduction via orthogonal transformation to principal components.',
      'Gradient Boosting': 'Sequentially builds weak learners to correct prior errors.'
    };
    if (desc) desc.textContent = descriptions[algoName] || 'Interactive machine learning demonstration.';
    updateMLChart(algoName);
  });
});

/* ── NLP DEMOS ── */
document.querySelectorAll('.nlp-run').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.nlp-card');
    const type = card.dataset.nlp;
    const input = card.querySelector('.nlp-textarea').value;
    const result = card.querySelector('.nlp-result');
    if (!input.trim()) { result.textContent = '⚠ Please enter some text.'; result.classList.add('show'); return; }
    result.classList.remove('show');
    setTimeout(() => {
      result.innerHTML = processNLP(type, input);
      result.classList.add('show');
    }, 400);
  });
});

function processNLP(type, text) {
  switch (type) {
    case 'tokenize': {
      const tokens = text.trim().split(/\s+/);
      return `<div class="output-label">Tokens (${tokens.length})</div>` + tokens.map(t => `<span class="token">${t}</span>`).join('');
    }
    case 'sentiment': {
      const pos = ['good','great','excellent','love','amazing','happy','best','wonderful','fantastic','positive'].filter(w => text.toLowerCase().includes(w)).length;
      const neg = ['bad','terrible','hate','awful','worst','horrible','negative','poor','ugly','sad'].filter(w => text.toLowerCase().includes(w)).length;
      if (pos > neg) return `<span class="sent-pos">😊 Positive Sentiment</span><br><small style="color:var(--text-muted)">Confidence: ${Math.min(55 + pos * 12, 95)}%</small>`;
      if (neg > pos) return `<span class="sent-neg">😞 Negative Sentiment</span><br><small style="color:var(--text-muted)">Confidence: ${Math.min(55 + neg * 12, 95)}%</small>`;
      return `<span class="sent-neu">😐 Neutral Sentiment</span><br><small style="color:var(--text-muted)">Confidence: 62%</small>`;
    }
    case 'ner': {
      const names = ['John','Jane','Alice','Bob','Obama','Elon','Tesla','Google','Microsoft','Apple','New York','Paris','London','Amazon','Meta'];
      let out = text;
      names.forEach(n => {
        if (out.includes(n)) {
          const cls = ['Alice','Bob','John','Jane','Obama','Elon'].includes(n) ? 'PERSON' : ['Tesla','Google','Microsoft','Apple','Amazon','Meta'].includes(n) ? 'ORG' : 'LOC';
          out = out.replace(new RegExp(n, 'g'), `<span class="token entity-${cls}" title="${cls}">${n}</span>`);
        }
      });
      return `<div class="output-label">Named Entities</div>${out}`;
    }
    case 'tfidf': {
      const words = text.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(w => w.length > 3);
      const freq = {};
      words.forEach(w => freq[w] = (freq[w] || 0) + 1);
      const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);
      return `<div class="output-label">Top TF-IDF Terms</div>` + sorted.map(([w, f]) => `<span class="token">${w} <small>(${(f / words.length * 100).toFixed(1)}%)</small></span>`).join('');
    }
    case 'clean': {
      const cleaned = text.replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').toLowerCase().trim();
      return `<div class="output-label">Cleaned Text</div><span style="color:var(--accent-green)">${cleaned}</span>`;
    }
    default: return `<span style="color:var(--accent-cyan)">Processed: ${text.length} characters</span>`;
  }
}

/* ── BLOG FILTER ── */
document.querySelectorAll('.blog-cat').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.blog-cat').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.blog-card').forEach(card => {
      card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
    });
  });
});

const blogSearch = document.getElementById('blog-search');
if (blogSearch) {
  blogSearch.addEventListener('input', () => {
    const q = blogSearch.value.toLowerCase();
    document.querySelectorAll('.blog-card').forEach(card => {
      const txt = card.textContent.toLowerCase();
      card.style.display = txt.includes(q) ? '' : 'none';
    });
  });
}

/* ── CONTACT FORM ── */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'var(--accent-green)'; btn.style.color = '#000';
    setTimeout(() => { btn.style.background = ''; btn.style.color = ''; btn.textContent = 'Send Message'; form.reset(); }, 3000);
  });
}

/* ── CHART.JS VISUALIZATIONS ── */
window.addEventListener('load', () => {
  if (typeof Chart === 'undefined') return;
  Chart.defaults.color = 'rgba(200,230,255,0.5)';
  Chart.defaults.borderColor = 'rgba(100,200,255,0.1)';

  const gradHelper = (ctx, colors) => {
    const g = ctx.createLinearGradient(0, 0, 0, 220);
    g.addColorStop(0, colors[0]); g.addColorStop(1, colors[1]);
    return g;
  };

  /* Line Chart */
  const lc = document.getElementById('lineChart');
  if (lc) {
    const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const data1 = [65,72,68,85,90,95,89,92,98,102,108,115];
    const data2 = [45,50,55,60,58,70,72,78,80,85,90,95];
    new Chart(lc, {
      type: 'line',
      data: {
        labels,
        datasets: [
          { label: 'Model A', data: data1, borderColor: '#00d4ff', backgroundColor: 'rgba(0,212,255,0.1)', tension: 0.4, fill: true, pointRadius: 3 },
          { label: 'Model B', data: data2, borderColor: '#00ff88', backgroundColor: 'rgba(0,255,136,0.07)', tension: 0.4, fill: true, pointRadius: 3 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true } }, scales: { x: { grid: { color: 'rgba(255,255,255,0.05)' } }, y: { grid: { color: 'rgba(255,255,255,0.05)' } } }, animation: { duration: 1500 } }
    });
  }

  /* Bar Chart */
  const bc = document.getElementById('barChart');
  if (bc) {
    const ctx2 = bc.getContext('2d');
    new Chart(bc, {
      type: 'bar',
      data: {
        labels: ['Python','JS','R','SQL','Scala','Julia','Go'],
        datasets: [{
          label: 'Usage %', data: [82, 65, 55, 78, 35, 20, 30],
          backgroundColor: ['#00d4ff','#0066ff','#7c3aed','#00ff88','#ff6b35','#ffbd2e','#ff6b6b'].map(c => c + 'cc'),
          borderRadius: 6
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(255,255,255,0.05)' } } }, animation: { duration: 1500 } }
    });
  }

  /* Scatter */
  const sc = document.getElementById('scatterChart');
  if (sc) {
    const gen = (n, cx, cy, spread) => Array.from({ length: n }, () => ({ x: cx + (Math.random() - .5) * spread, y: cy + (Math.random() - .5) * spread }));
    new Chart(sc, {
      type: 'scatter',
      data: {
        datasets: [
          { label: 'Cluster 1', data: gen(30, 2, 2, 3), backgroundColor: 'rgba(0,212,255,0.65)', pointRadius: 5 },
          { label: 'Cluster 2', data: gen(30, 7, 7, 3), backgroundColor: 'rgba(0,255,136,0.65)', pointRadius: 5 },
          { label: 'Cluster 3', data: gen(25, 2, 8, 2.5), backgroundColor: 'rgba(124,58,237,0.65)', pointRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true } }, scales: { x: { grid: { color: 'rgba(255,255,255,0.05)' } }, y: { grid: { color: 'rgba(255,255,255,0.05)' } } } }
    });
  }

  /* Radar */
  const rc = document.getElementById('radarChart');
  if (rc) {
    new Chart(rc, {
      type: 'radar',
      data: {
        labels: ['Python', 'ML', 'Statistics', 'Viz', 'NLP', 'SQL', 'Deep Learning'],
        datasets: [
          { label: 'Skills', data: [95, 88, 82, 90, 78, 85, 75], borderColor: '#00d4ff', backgroundColor: 'rgba(0,212,255,0.15)', pointBackgroundColor: '#00d4ff' }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { r: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { display: false } } } }
    });
  }

  /* Doughnut */
  const dc = document.getElementById('doughnutChart');
  if (dc) {
    new Chart(dc, {
      type: 'doughnut',
      data: {
        labels: ['Classification', 'Regression', 'Clustering', 'NLP', 'CV'],
        datasets: [{ data: [30, 25, 20, 15, 10], backgroundColor: ['#00d4ff','#0066ff','#7c3aed','#00ff88','#ff6b35'], borderWidth: 0 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } }, cutout: '65%', animation: { animateRotate: true, duration: 1500 } }
    });
  }

  /* Time Series */
  const ts = document.getElementById('tsChart');
  if (ts) {
    const labels = Array.from({ length: 30 }, (_, i) => `Day ${i+1}`);
    const data = labels.map((_, i) => 100 + Math.sin(i * 0.4) * 20 + Math.random() * 10 + i * 0.5);
    new Chart(ts, {
      type: 'line',
      data: {
        labels,
        datasets: [
          { label: 'Actual', data, borderColor: '#00d4ff', tension: 0.4, borderWidth: 2, pointRadius: 0 },
          { label: 'Forecast', data: labels.map((_, i) => i > 24 ? 100 + Math.sin(i * 0.4) * 20 + i * 0.5 : null), borderColor: '#ff6b35', borderDash: [5, 5], tension: 0.4, borderWidth: 2, pointRadius: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true } }, scales: { x: { ticks: { maxTicksLimit: 6 }, grid: { color: 'rgba(255,255,255,0.05)' } }, y: { grid: { color: 'rgba(255,255,255,0.05)' } } } }
    });
  }

  /* init ML chart */
  updateMLChart('Linear Regression');
});

/* ── ML CHART ── */
let mlChartInstance = null;
function updateMLChart(algo) {
  const canvas = document.getElementById('mlChart');
  if (!canvas || typeof Chart === 'undefined') return;
  if (mlChartInstance) { mlChartInstance.destroy(); mlChartInstance = null; }

  const ctx = canvas.getContext('2d');
  const x = Array.from({ length: 50 }, (_, i) => i / 5);

  if (algo === 'Linear Regression' || algo === 'Logistic Regression') {
    const actual = x.map(v => 2 * v + 1 + (Math.random() - .5) * 3);
    const pred = x.map(v => 2 * v + 1);
    mlChartInstance = new Chart(ctx, {
      type: 'scatter',
      data: {
        datasets: [
          { label: 'Data', data: x.map((v, i) => ({ x: v, y: actual[i] })), backgroundColor: 'rgba(0,212,255,0.5)', pointRadius: 4 },
          { type: 'line', label: 'Fit', data: x.map((v, i) => ({ x: v, y: pred[i] })), borderColor: '#00ff88', borderWidth: 2, pointRadius: 0, tension: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true } }, scales: { x: { grid: { color: 'rgba(255,255,255,0.05)' } }, y: { grid: { color: 'rgba(255,255,255,0.05)' } } } }
    });
  } else if (algo === 'K-Means Clustering') {
    const gen = (n, cx, cy, s) => Array.from({ length: n }, () => ({ x: cx + (Math.random() - .5) * s, y: cy + (Math.random() - .5) * s }));
    mlChartInstance = new Chart(ctx, {
      type: 'scatter',
      data: {
        datasets: [
          { label: 'C1', data: gen(20, 2, 3, 3), backgroundColor: 'rgba(0,212,255,0.7)', pointRadius: 5 },
          { label: 'C2', data: gen(20, 8, 7, 3), backgroundColor: 'rgba(0,255,136,0.7)', pointRadius: 5 },
          { label: 'C3', data: gen(15, 5, 1, 2.5), backgroundColor: 'rgba(124,58,237,0.7)', pointRadius: 5 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { grid: { color: 'rgba(255,255,255,0.05)' } }, y: { grid: { color: 'rgba(255,255,255,0.05)' } } } }
    });
  } else {
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    mlChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{ label: 'Performance', data: labels.map(() => 60 + Math.random() * 35), backgroundColor: 'rgba(0,212,255,0.5)', borderColor: '#00d4ff', borderWidth: 1, borderRadius: 4 }]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(255,255,255,0.05)' } } } }
    });
  }
}

/* ── SLIDERS ── */
document.querySelectorAll('.ml-slider').forEach(slider => {
  const valEl = document.getElementById(slider.id + '-val');
  slider.addEventListener('input', () => {
    if (valEl) valEl.textContent = slider.value;
    const active = document.querySelector('.algo-item.active .algo-name');
    if (active) updateMLChart(active.textContent);
  });
});

/* ── AI BRAIN CANVAS ── */
(function initBrain() {
  const canvas = document.getElementById('brain-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const layers = [
    { name: 'Input', nodes: 4, color: '#00d4ff' },
    { name: 'Hidden 1', nodes: 6, color: '#0066ff' },
    { name: 'Hidden 2', nodes: 6, color: '#7c3aed' },
    { name: 'Hidden 3', nodes: 5, color: '#a78bfa' },
    { name: 'Output', nodes: 3, color: '#00ff88' }
  ];

  const nodePositions = [];
  layers.forEach((layer, li) => {
    const lx = 60 + (li / (layers.length - 1)) * (W - 120);
    const positions = [];
    for (let ni = 0; ni < layer.nodes; ni++) {
      const ly = (H / 2) - ((layer.nodes - 1) / 2) * 55 + ni * 55;
      positions.push({ x: lx, y: ly, layer: li, node: ni, color: layer.color });
    }
    nodePositions.push(positions);
  });

  let t = 0;
  const pulses = [];
  function spawnPulse() {
    const li = Math.floor(Math.random() * (layers.length - 1));
    const ni = Math.floor(Math.random() * layers[li].nodes);
    const nj = Math.floor(Math.random() * layers[li + 1].nodes);
    if (nodePositions[li] && nodePositions[li + 1]) {
      pulses.push({ x: nodePositions[li][ni].x, y: nodePositions[li][ni].y, tx: nodePositions[li+1][nj].x, ty: nodePositions[li+1][nj].y, p: 0, color: layers[li].color });
    }
  }
  setInterval(spawnPulse, 180);

  function draw() {
    ctx.clearRect(0, 0, W, H);
    t++;

    // connections
    nodePositions.forEach((layer, li) => {
      if (li === nodePositions.length - 1) return;
      layer.forEach(n => {
        nodePositions[li + 1].forEach(m => {
          ctx.strokeStyle = `rgba(80,140,220,0.12)`;
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
        });
      });
    });

    // pulses
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.p += 0.02;
      const px = p.x + (p.tx - p.x) * p.p;
      const py = p.y + (p.ty - p.y) * p.p;
      const alpha = Math.sin(p.p * Math.PI);
      ctx.fillStyle = p.color.replace(')', `,${alpha})`).replace('rgb', 'rgba');
      ctx.shadowColor = p.color; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      if (p.p >= 1) pulses.splice(i, 1);
    }

    // nodes
    nodePositions.forEach(layer => {
      layer.forEach(n => {
        const glow = Math.sin(t * 0.04 + n.node) * 0.3 + 0.7;
        ctx.shadowColor = n.color; ctx.shadowBlur = 12 * glow;
        ctx.beginPath(); ctx.arc(n.x, n.y, 14, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(n.x, n.y, 2, n.x, n.y, 14);
        grad.addColorStop(0, n.color + 'ee');
        grad.addColorStop(1, n.color + '44');
        ctx.fillStyle = grad; ctx.fill();
        ctx.strokeStyle = n.color + 'cc'; ctx.lineWidth = 1.5;
        ctx.stroke(); ctx.shadowBlur = 0;
      });
    });

    // layer labels
    layers.forEach((layer, li) => {
      const x = nodePositions[li][0].x;
      ctx.fillStyle = layer.color + 'aa';
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(layer.name, x, H - 16);
    });

    requestAnimationFrame(draw);
  }
  draw();
})();
