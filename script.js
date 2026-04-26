// ── NEET PLATFORM — script.js ────────────────────────────────────────────

function initHamburger() {
  const ham = document.querySelector('.hamburger');
  const links = document.querySelector('.nav-links');
  if (!ham) return;
  ham.addEventListener('click', () => links.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!ham.contains(e.target) && !links.contains(e.target)) links.classList.remove('open');
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const el = document.getElementById(a.getAttribute('href').slice(1));
      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
}

function initObserver() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('fade-up'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.card, .subject-card, .pricing-card').forEach(el => obs.observe(el));
}

const SHEET_URL = window.APP_CONFIG?.SHEET_URL || '';

function isUnlocked() { return localStorage.getItem('neet_access') === 'granted'; }

async function verifyUTR(utr) {
  try {
    const res = await fetch(SHEET_URL);
    const data = await res.json();
    return data.some(row => {
      const val = row['UTR'] || row['utr'] || Object.values(row)[0] || '';
      return String(val).trim().toLowerCase() === String(utr).trim().toLowerCase();
    });
  } catch (e) { console.error('Sheet error:', e); return false; }
}

function checkDashboardAccess() {
  const overlay = document.getElementById('lock-overlay');
  if (!overlay) return;
  overlay.style.display = isUnlocked() ? 'none' : 'flex';
}

async function handleUnlockSubmit() {
  const utrInput = document.getElementById('unlock-utr');
  const btn = document.getElementById('unlock-btn');
  const msg = document.getElementById('unlock-msg');
  if (!utrInput || !btn || !msg) return;
  const utr = utrInput.value.trim();
  if (!utr) { showMsg(msg, 'Please enter your UTR number.', 'error'); return; }
  btn.disabled = true; btn.textContent = 'Verifying…';
  const valid = await verifyUTR(utr);
  btn.disabled = false; btn.textContent = 'Unlock Access';
  if (valid) {
    localStorage.setItem('neet_access', 'granted');
    showMsg(msg, '✓ Access granted! Loading…', 'success');
    setTimeout(() => { document.getElementById('lock-overlay').style.display = 'none'; }, 1200);
  } else {
    showMsg(msg, '✗ UTR not verified. Please check or wait for admin approval.', 'error');
  }
}

const EJS_SERVICE = window.APP_CONFIG?.EJS_SERVICE || '', EJS_TEMPLATE = window.APP_CONFIG?.EJS_TEMPLATE || '', EJS_KEY = window.APP_CONFIG?.EJS_KEY || '';

async function submitPaymentForm() {
  const name = document.getElementById('pf-name').value.trim();
  const email = document.getElementById('pf-email').value.trim();
  const utr = document.getElementById('pf-utr').value.trim();
  const btn = document.getElementById('pf-btn');
  const alertEl = document.getElementById('pf-alert');
  if (!name || !email || !utr) { showAlert(alertEl, 'Please fill all fields.', 'error'); return; }
  if (!email.includes('@')) { showAlert(alertEl, 'Please enter a valid email address.', 'error'); return; }
  btn.disabled = true; btn.textContent = 'Submitting…';
  try {
    await emailjs.send(EJS_SERVICE, EJS_TEMPLATE, { from_name: name, from_email: email, utr_number: utr, to_email: 'tulasi1754@gmail.com', message: `NEET Payment\nName: ${name}\nEmail: ${email}\nUTR: ${utr}` }, EJS_KEY);
    showAlert(alertEl, '✓ Payment submitted. Please wait for verification.', 'success');
    ['pf-name','pf-email','pf-utr'].forEach(id => document.getElementById(id).value = '');
    btn.textContent = 'Submitted ✓';
  } catch (err) {
    console.error(err);
    showAlert(alertEl, 'Failed. Email tulasi1754@gmail.com with your UTR.', 'error');
    btn.disabled = false; btn.textContent = 'Submit Payment Details';
  }
}

async function verifyAndUnlock() {
  const utr = document.getElementById('verify-utr-input').value.trim();
  const msg = document.getElementById('verify-msg');
  if (!utr) { showMsg(msg, 'Please enter your UTR.', 'error'); return; }
  showMsg(msg, 'Verifying…', 'success');
  const valid = await verifyUTR(utr);
  if (valid) {
    localStorage.setItem('neet_access', 'granted');
    showMsg(msg, '✓ Verified! Redirecting…', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1200);
  } else { showMsg(msg, '✗ UTR not found. May be pending verification.', 'error'); }
}

function showAlert(el, msg, type) { if (!el) return; el.textContent = msg; el.className = `alert alert-${type}`; el.style.display = 'block'; }
function showMsg(el, msg, type) { if (!el) return; el.textContent = msg; el.style.color = type === 'success' ? 'var(--success)' : 'var(--danger)'; el.style.fontSize = '0.85rem'; el.style.marginTop = '10px'; el.style.fontWeight = '600'; }

function copyUPI() {
  navigator.clipboard.writeText('tulasi1754@ybl').then(() => {
    const el = document.getElementById('upi-copy');
    if (el) { const o = el.textContent; el.textContent = '✓ Copied!'; setTimeout(() => el.textContent = o, 2000); }
  });
}

const SUBJECTS = {
  physics: { label:'Physics', emoji:'⚡', classes: {
    'Class 11': ['Physical World','Units and Measurements','Motion in a Straight Line','Motion in a Plane','Laws of Motion','Work, Energy and Power','System of Particles and Rotational Motion','Gravitation','Mechanical Properties of Solids','Mechanical Properties of Fluids','Thermal Properties of Matter','Thermodynamics','Kinetic Theory','Oscillations','Waves'],
    'Class 12': ['Electric Charges and Fields','Electrostatic Potential and Capacitance','Current Electricity','Moving Charges and Magnetism','Magnetism and Matter','Electromagnetic Induction','Alternating Current','Electromagnetic Waves','Ray Optics and Optical Instruments','Wave Optics','Dual Nature of Radiation and Matter','Atoms','Nuclei','Semiconductor Electronics','Communication Systems'],
  }},
  chemistry: { label:'Chemistry', emoji:'🧪', classes: {
    'Class 11': ['Some Basic Concepts of Chemistry','Structure of Atom','Classification of Elements and Periodicity','Chemical Bonding and Molecular Structure','Thermodynamics (Chemistry)','Equilibrium','Redox Reactions','Hydrogen','s-Block Elements','p-Block Elements (Class 11)','Organic Chemistry: Basic Principles and Techniques','Hydrocarbons','Environmental Chemistry'],
    'Class 12': ['Solid State','Solutions','Electrochemistry','Chemical Kinetics','Surface Chemistry','General Principles and Processes of Isolation of Elements','p-Block Elements (Class 12)','d- and f-Block Elements','Coordination Compounds','Haloalkanes and Haloarenes','Alcohols, Phenols and Ethers','Aldehydes, Ketones and Carboxylic Acids','Amines','Biomolecules','Polymers','Chemistry in Everyday Life'],
  }},
  biology: { label:'Biology', emoji:'🧬', classes: {
    'Class 11': ['The Living World','Biological Classification','Plant Kingdom','Animal Kingdom','Morphology of Flowering Plants','Anatomy of Flowering Plants','Structural Organisation in Animals','Cell: The Unit of Life','Biomolecules','Cell Cycle and Cell Division','Transport in Plants','Mineral Nutrition','Photosynthesis in Higher Plants','Respiration in Plants','Plant Growth and Development','Digestion and Absorption','Breathing and Exchange of Gases','Body Fluids and Circulation','Excretory Products and their Elimination','Locomotion and Movement','Neural Control and Coordination','Chemical Coordination and Integration'],
    'Class 12': ['Reproduction in Organisms','Sexual Reproduction in Flowering Plants','Human Reproduction','Reproductive Health','Principles of Inheritance and Variation','Molecular Basis of Inheritance','Evolution','Human Health and Disease','Strategies for Enhancement in Food Production','Microbes in Human Welfare','Biotechnology: Principles and Processes','Biotechnology and its Applications','Organisms and Populations','Ecosystem','Biodiversity and Conservation','Environmental Issues'],
  }},
};

let activeSubject = 'physics', activeChapter = null;

function renderSubjectTabs() {
  const el = document.getElementById('subject-tabs'); if (!el) return;
  el.innerHTML = Object.entries(SUBJECTS).map(([k,s]) => `<button class="sub-tab ${k===activeSubject?'active':''}" onclick="switchSubject('${k}')">${s.emoji} ${s.label}</button>`).join('');
}

function switchSubject(key) { activeSubject=key; activeChapter=null; renderSubjectTabs(); renderChapterNav(); renderWelcomeContent(); }

function renderChapterNav() {
  const el = document.getElementById('chapter-nav'); if (!el) return;
  const sub = SUBJECTS[activeSubject]; let html = '';
  Object.entries(sub.classes).forEach(([cls, chapters]) => {
    html += `<div style="padding:8px 20px 4px;font-size:0.72rem;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:0.8px;background:var(--bg);">${cls}</div>`;
    chapters.forEach(ch => { html += `<div class="chapter-nav-item ${ch===activeChapter?'active':''}" onclick="loadChapter('${ch.replace(/'/g,"\\'")}')"><span>${ch}</span></div>`; });
  });
  el.innerHTML = html;
}

function renderWelcomeContent() {
  const el = document.getElementById('chapter-content'); if (!el) return;
  const sub = SUBJECTS[activeSubject];
  const total = Object.values(sub.classes).flat().length;
  el.innerHTML = `<div style="text-align:center;padding:60px 20px;"><div style="font-size:3rem;margin-bottom:16px;">${sub.emoji}</div><h2 style="font-size:1.4rem;font-weight:800;margin-bottom:8px;">${sub.label}</h2><p style="color:var(--text-muted);margin-bottom:24px;">${total} chapters · Complete NEET syllabus</p><p style="color:var(--text-muted);font-size:0.9rem;">← Select a chapter to start studying</p></div>`;
}

function loadChapter(chapter) {
  activeChapter = chapter; renderChapterNav();
  const data = getChapterContent(chapter);
  const el = document.getElementById('chapter-content'); if (!el) return;
  const cls = Object.entries(SUBJECTS[activeSubject].classes).find(([,chs])=>chs.includes(chapter))?.[0]||'';
  el.innerHTML = `
    <h2>${chapter}</h2>
    <span class="sub-label">${SUBJECTS[activeSubject].label} · ${cls}</span>
    <div class="content-section"><h3>🎯 Key Concepts</h3>${data.concepts.map(c=>`<div class="concept-card">${c}</div>`).join('')}</div>
    <div class="content-section"><h3>📐 Important Formulas</h3>${data.formulas.map(f=>`<div class="formula-box"><span class="formula-name">${f.name}</span><span class="formula-eq">${f.eq}</span>${f.note?`<br><span class="formula-note">// ${f.note}</span>`:''}</div>`).join('')}</div>
    <div class="content-section"><h3>📝 Revision Notes</h3>${data.notes.map(n=>`<div class="note-item">${n}</div>`).join('')}</div>
    <div class="content-section"><h3>📋 PYQs (${data.pyqs.length})</h3>${data.pyqs.map((p,i)=>`<div class="pyq-card"><span class="pyq-year">NEET ${p.year}</span><div class="pyq-q">${i+1}. ${p.q}</div><div class="pyq-options">${p.opts.map((o,j)=>`<div class="pyq-opt" data-idx="${j}" data-correct="${p.ans}" onclick="checkOpt(this)">(${String.fromCharCode(65+j)}) ${o}</div>`).join('')}</div><button class="show-ans-btn" onclick="toggleAns(this)">Show Answer</button><div class="pyq-ans">✓ (${String.fromCharCode(65+p.ans)}) ${p.opts[p.ans]}${p.exp?' — '+p.exp:''}</div></div>`).join('')}</div>
    <div class="content-section"><h3>⚡ Tips & Tricks</h3>${data.tips.map(t=>`<div class="tip-item">${t}</div>`).join('')}</div>`;
  el.scrollTop = 0;
}

function checkOpt(el) {
  const correct=parseInt(el.dataset.correct), idx=parseInt(el.dataset.idx);
  const card=el.closest('.pyq-card');
  card.querySelectorAll('.pyq-opt').forEach(o=>o.style.pointerEvents='none');
  el.classList.add(idx===correct?'correct':'wrong');
  if(idx!==correct) card.querySelectorAll('.pyq-opt')[correct].classList.add('correct');
  const ans=card.querySelector('.pyq-ans'); if(ans) ans.classList.add('show');
}

function toggleAns(btn) {
  const ans=btn.closest('.pyq-card').querySelector('.pyq-ans'); if(!ans) return;
  ans.classList.toggle('show'); btn.textContent=ans.classList.contains('show')?'Hide Answer':'Show Answer';
}

function logout() {
  if(confirm('Log out?')) { localStorage.removeItem('neet_access'); window.location.href='index.html'; }
}

document.addEventListener('DOMContentLoaded', () => {
  initHamburger(); initSmoothScroll(); initObserver(); checkDashboardAccess();
  if (document.getElementById('subject-tabs')) { renderSubjectTabs(); renderChapterNav(); renderWelcomeContent(); }
});
