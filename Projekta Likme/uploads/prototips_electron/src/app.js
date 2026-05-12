/* ============================================================
   PROJEKTA LIKME — Klikšķināmais prototips (loģika)
   ============================================================ */

// ----- Spēles dati: 6 prasības 1. klientam -----
const REQUIREMENTS = [
  {
    id: 'PRASĪBA 1',
    title: 'Drošība · Divfaktoru autentifikācija',
    desc: 'Sistēmai jānodrošina lietotāja autentifikācija ar divfaktoru verifikāciju (2FA), izmantojot SMS vai autentifikatora lietotni.',
    risk: 'Augsts risks',
    riskLevel: 'high',
    cost: '$8,000 – $12,000',
    suggestedBudget: 11000,
    correctMoSCoW: 'M',
    feedback: {
      M: { delta: +6, quote: '"Lielisks darbs ar drošību. Turpiniet šo virzienu!"' },
      S: { delta: -4, quote: '"Drošība ir kritiska — to nedrīkst atlikt!"' },
      C: { delta: -10, quote: '"Jūs ignorējāt prioritāti! Drošības prasības ir kritiskas mūsu uzņēmumam."' },
      W: { delta: -16, quote: '"Bez 2FA mēs nevaram laist banku publiski. Tas ir nepieņemami."' }
    }
  },
  {
    id: 'PRASĪBA 2',
    title: 'Mobilā lietotne (iOS + Android)',
    desc: 'Bankai jānodrošina pamata mobilā lietotne ar iespēju veikt pārskaitījumus, pārbaudīt bilanci un saņemt paziņojumus.',
    risk: 'Augsts risks',
    riskLevel: 'high',
    cost: '$14,000 – $18,000',
    suggestedBudget: 16000,
    correctMoSCoW: 'M',
    feedback: {
      M: { delta: +5, quote: '"Mobilā lietotne ir mūsu galvenais saskarsmes punkts. Lielisks lēmums."' },
      S: { delta: -3, quote: '"Mobilā lietotne nav opcija, bet pamata sastāvdaļa."' },
      C: { delta: -8, quote: '"Bez mobilās lietotnes mēs zaudēsim klientus konkurentiem."' },
      W: { delta: -14, quote: '"Šis lēmums apdraud visu projektu."' }
    }
  },
  {
    id: 'PRASĪBA 3',
    title: 'Daudzvalodu atbalsts (LV/EN/RU)',
    desc: 'Lietotne piedāvā saskarni trīs valodās. Klients vēlas, bet tas nav obligāts pirmajā laidienā.',
    risk: 'Vidējs risks',
    riskLevel: 'medium',
    cost: '$3,500 – $5,000',
    suggestedBudget: 4000,
    correctMoSCoW: 'S',
    feedback: {
      M: { delta: -2, quote: '"Tas ir vēlams, bet netērējiet visu budžetu uz to."' },
      S: { delta: +4, quote: '"Pareiza prioritizācija — atstājam to otrajai iterācijai."' },
      C: { delta: +1, quote: '"Pieņemams lēmums. Mēs varam pagaidīt."' },
      W: { delta: -3, quote: '"Krievu valodas lietotāju mēs nevaram atstāt malā uz visiem laikiem."' }
    }
  },
  {
    id: 'PRASĪBA 4',
    title: 'Kriptovalūtu atbalsts',
    desc: 'Iespēja klientiem pārskaitīt un glabāt kriptovalūtas (BTC, ETH). Klients minēja vienreiz, bet nav skaidrs vai vajadzīgs.',
    risk: 'Augsts risks',
    riskLevel: 'high',
    cost: '$12,000 – $20,000',
    suggestedBudget: 0,
    correctMoSCoW: 'W',
    feedback: {
      M: { delta: -8, quote: '"Tas nebija mūsu galvenais mērķis! Jūs nopostījāt budžetu."' },
      S: { delta: -4, quote: '"Pārāk ambiciozi pirmajā fāzē."' },
      C: { delta: -1, quote: '"Pieņemams, bet nav prioritāte."' },
      W: { delta: +5, quote: '"Pareizi! Tas nav mūsu pirmais solis. Saglabājām budžetu."' }
    }
  },
  {
    id: 'PRASĪBA 5',
    title: 'Klientu atbalsta čats',
    desc: 'Reālā laika čats lietotnē, lai atbildētu uz klientu jautājumiem. Vidēja prioritāte, palīdz lietotāju noturēšanā.',
    risk: 'Zems risks',
    riskLevel: 'low',
    cost: '$4,000 – $6,000',
    suggestedBudget: 5000,
    correctMoSCoW: 'C',
    feedback: {
      M: { delta: -1, quote: '"Pārāk daudz uzmanības — varētu strādāt ar e-pastu sākumā."' },
      S: { delta: +2, quote: '"Labi padomāts. Tas var uzlabot klientu pieredzi."' },
      C: { delta: +3, quote: '"Lielisks balanss starp svarīgo un vēlamo."' },
      W: { delta: -2, quote: '"Pavisam bez čata ir grūti — vismaz e-pasta atbalsts."' }
    }
  },
  {
    id: 'PRASĪBA 6',
    title: 'Sociālo tīklu integrācija',
    desc: 'Iespēja autorizēties caur Facebook/Google. Klients to pieminēja kā "varbūt".',
    risk: 'Zems risks',
    riskLevel: 'low',
    cost: '$2,000 – $3,500',
    suggestedBudget: 0,
    correctMoSCoW: 'W',
    feedback: {
      M: { delta: -6, quote: '"Bankas drošības standarti to neatļauj kā galveno autentifikāciju!"' },
      S: { delta: -3, quote: '"Bankas autentifikācijai jābūt drošai — sociālie tīkli ir riskanti."' },
      C: { delta: 0, quote: '"Pieņemams, bet ne pirmajā laidienā."' },
      W: { delta: +4, quote: '"Pareizs lēmums — sociālie tīkli neatbilst banku drošības prasībām."' }
    }
  }
];

// ----- Spēles stāvoklis -----
const state = {
  currentRound: 1,
  totalRounds: REQUIREMENTS.length,
  budget: 45000,
  spent: 0,
  satisfaction: 72,
  xp: 8840,
  selectedMoSCoW: null,
  budgetAllocated: 11000,
  history: []
};

// ----- Navigācija -----
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = document.getElementById(id);
  if (screen) screen.classList.add('active');
  // Topbar redzams visur, izņemot sākuma ekrānu
  const topbar = document.getElementById('topbar');
  const fab = document.getElementById('help-fab');
  if (id === 'screen-start') {
    topbar.classList.add('hidden');
    fab.classList.add('hidden');
  } else {
    topbar.classList.remove('hidden');
    fab.classList.remove('hidden');
  }
  // Aktīvā nav poga
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll(`[data-nav="${id}"]`).forEach(b => {
    if (b.classList.contains('nav-btn')) b.classList.add('active');
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Universāla navigācija pēc data-nav atribūta
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-nav]');
  if (target) {
    const screenId = target.dataset.nav;
    if (screenId === 'screen-requirement') loadRequirement(state.currentRound - 1);
    showScreen(screenId);
  }
});

// ----- Prasību ielādēšana -----
function loadRequirement(idx) {
  const req = REQUIREMENTS[idx];
  if (!req) return;
  document.getElementById('round-num').textContent = idx + 1;
  document.getElementById('req-id').textContent = req.id;
  document.getElementById('req-title').textContent = req.title;
  document.getElementById('req-desc').textContent = req.desc;
  document.getElementById('req-risk').textContent = req.risk;
  document.getElementById('req-cost').textContent = req.cost;
  // Restart slider
  const slider = document.getElementById('budget-slider');
  slider.value = req.suggestedBudget || 5000;
  state.budgetAllocated = parseInt(slider.value);
  state.selectedMoSCoW = null;
  document.querySelectorAll('.moscow').forEach(m => m.classList.remove('selected'));
  updateBudgetDisplay();
  updateHUD();
}

// ----- MoSCoW izvēle -----
document.querySelectorAll('.moscow').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.moscow').forEach(m => m.classList.remove('selected'));
    btn.classList.add('selected');
    state.selectedMoSCoW = btn.dataset.moscow;
  });
});

// ----- Budžeta slīdnis -----
const budgetSlider = document.getElementById('budget-slider');
budgetSlider.addEventListener('input', (e) => {
  state.budgetAllocated = parseInt(e.target.value);
  updateBudgetDisplay();
});

function updateBudgetDisplay() {
  const allocated = state.budgetAllocated;
  const remaining = state.budget - state.spent - allocated;
  document.getElementById('budget-allocated').textContent = '$' + allocated.toLocaleString('lv');
  const pct = Math.min(100, ((state.spent + allocated) / state.budget) * 100);
  const fill = document.getElementById('budget-bar-fill');
  fill.style.width = pct + '%';
  fill.classList.remove('warning', 'danger');
  const warn = document.getElementById('budget-warning');
  if (remaining < 0) {
    fill.classList.add('danger');
    warn.textContent = '⚠ Pārtēriņš par $' + Math.abs(remaining).toLocaleString('lv');
  } else if (pct > 80) {
    fill.classList.add('warning');
    warn.textContent = '⚠ Tuvojies budžeta limitam';
  } else {
    warn.textContent = '';
  }
}

// ----- HUD atjaunošana -----
function updateHUD() {
  document.getElementById('hud-budget').textContent = '$' + (state.budget - state.spent).toLocaleString('lv');
  document.getElementById('hud-satisfaction').textContent = state.satisfaction + '%';
  document.getElementById('hud-round').textContent = state.currentRound + ' / ' + state.totalRounds;
  document.getElementById('hud-xp').textContent = state.xp.toLocaleString('lv');
}

// ----- Apstiprināšana → rezultāts -----
document.getElementById('btn-confirm').addEventListener('click', () => {
  if (!state.selectedMoSCoW) {
    alert('Lūdzu izvēlies MoSCoW kategoriju (Must / Should / Could / Won\'t).');
    return;
  }
  const req = REQUIREMENTS[state.currentRound - 1];
  const fb = req.feedback[state.selectedMoSCoW];
  const prevSat = state.satisfaction;
  state.satisfaction = Math.max(0, Math.min(100, state.satisfaction + fb.delta));
  state.spent += state.budgetAllocated;
  state.xp += Math.max(0, fb.delta * 50 + 200);
  state.history.push({
    round: state.currentRound,
    requirement: req.title,
    moscow: state.selectedMoSCoW,
    correct: state.selectedMoSCoW === req.correctMoSCoW,
    budget: state.budgetAllocated,
    delta: fb.delta
  });

  // Aizpilda rezultāta ekrānu
  document.getElementById('result-round').textContent = state.currentRound;
  document.getElementById('ring-pct').textContent = state.satisfaction + '%';
  // Sektora aizpildījums (conic-gradient)
  document.getElementById('ring').style.background =
    `conic-gradient(var(--primary) 0% ${state.satisfaction}%, rgba(74,107,130,0.3) ${state.satisfaction}% 100%)`;
  const deltaTxt = (fb.delta >= 0 ? '+' : '') + fb.delta + '% no iepriekšējās kārtas';
  document.getElementById('ring-delta').textContent = deltaTxt;
  document.getElementById('rt-must').textContent =
    state.history.filter(h => h.correct && REQUIREMENTS[h.round-1].correctMoSCoW === 'M').length +
    ' / ' + REQUIREMENTS.filter(r => r.correctMoSCoW === 'M').length;
  document.getElementById('rt-budget').textContent = '$' + (state.budget - state.spent).toLocaleString('lv');
  document.getElementById('rt-quote').textContent = fb.quote;

  // Nākamās kārtas poga vai pabeigt
  const btnNext = document.getElementById('btn-next-req');
  if (state.currentRound >= state.totalRounds) {
    btnNext.textContent = '🏁 Pabeigt projektu';
    btnNext.dataset.nav = 'screen-finish';
  } else {
    btnNext.textContent = '↻ Nākamā prasība';
    btnNext.dataset.nav = 'screen-requirement';
    // Pārejam uz nākamo prasību
  }

  updateHUD();
  showScreen('screen-result');
});

// ----- Nākamā prasība pēc rezultāta -----
document.getElementById('btn-next-req').addEventListener('click', () => {
  if (state.currentRound < state.totalRounds) {
    state.currentRound++;
    loadRequirement(state.currentRound - 1);
  }
});

// ----- Iestatījumi: toggle -----
document.querySelectorAll('[data-toggle]').forEach(t => {
  t.addEventListener('click', () => t.classList.toggle('on'));
});

// ----- Iestatījumi: chips (krāsu tēma utt.) -----
document.querySelectorAll('.chips').forEach(group => {
  group.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      group.querySelectorAll('.chip').forEach(c => c.classList.remove('sel'));
      chip.classList.add('sel');
    });
  });
});

// ----- Iestatījumi: grūtības līmenis -----
document.querySelectorAll('.diff').forEach(d => {
  d.addEventListener('click', () => {
    document.querySelectorAll('.diff').forEach(x => x.classList.remove('sel'));
    d.classList.add('sel');
  });
});

// ----- Saglabāt iestatījumus toast -----
document.getElementById('btn-save-settings').addEventListener('click', () => {
  const toast = document.getElementById('settings-toast');
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2000);
});

// ----- Sākuma stāvoklis -----
showScreen('screen-start');
updateHUD();
loadRequirement(0);

// ----- Tastatūras saīsnes -----
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Atgriežas vienu soli atpakaļ pie pārskata
    const active = document.querySelector('.screen.active')?.id;
    if (active === 'screen-requirement' || active === 'screen-result') {
      showScreen('screen-overview');
    } else if (active && active !== 'screen-start') {
      showScreen('screen-start');
    }
  }
  if (e.key === 'Enter' && document.getElementById('screen-requirement').classList.contains('active')) {
    document.getElementById('btn-confirm').click();
  }
});
