const msgInput = document.getElementById('message-input');
const checkBtn = document.getElementById('check-btn');
const resultCard = document.getElementById('result-card');
const resultIcon = document.getElementById('result-icon');
const resultVerdict = document.getElementById('result-verdict');
const resultDetail = document.getElementById('result-detail');
const matchTagsEl = document.getElementById('match-tags');
const clearBtn = document.getElementById('clear-btn');
const charCount = document.getElementById('char-count');
const sScanned = document.getElementById('s-scanned');
const sSpam = document.getElementById('s-spam');
const sSafe = document.getElementById('s-safe');

let scanned = 0, spam = 0, safe = 0;

const patterns = [
  { regex: /please help|assist me/i,                                        label: 'help-plea'   },
  { regex: /[0-9]+\s*(?:hundred|thousand|million|billion)?\s+dollars/i,    label: '$$$ mention' },
  { regex: /(?:^|\s)fr[e3][e3] m[o0]n[e3]y(?:$|\s)/i,                     label: 'free money'  },
  { regex: /(?:^|\s)[s5][t7][o0][c{[(]k [a@4]l[e3]r[t7](?:$|\s)/i,        label: 'stock alert' },
  { regex: /(?:\s|^)d[e3][a@4]r fr[i1|][e3]nd(?:\s|$)/i,                  label: 'dear friend' },
];

msgInput.addEventListener('input', () => {
  charCount.textContent = msgInput.value.length + ' chars';
});

function animateNum(el, to) {
  let from = parseInt(el.textContent) || 0;
  const step = to > from ? 1 : -1;
  const t = setInterval(() => {
    from += step;
    el.textContent = from;
    if (from === to) clearInterval(t);
  }, 40);
}

checkBtn.addEventListener('click', () => {
  const msg = msgInput.value.trim();
  if (!msg) {
    msgInput.focus();
    msgInput.style.outline = '2px solid rgba(255,77,109,0.6)';
    setTimeout(() => msgInput.style.outline = '', 800);
    return;
  }

  checkBtn.classList.add('scanning');
  checkBtn.textContent = 'Scanning…';

  setTimeout(() => {
    checkBtn.classList.remove('scanning');
    checkBtn.textContent = '⚡ Scan Message';

    const matched = patterns.filter(p => p.regex.test(msg));
    const isSpam = matched.length > 0;

    scanned++;
    if (isSpam) spam++; else safe++;
    animateNum(sScanned, scanned);
    animateNum(sSpam, spam);
    animateNum(sSafe, safe);

    resultCard.className = 'result-card';
    void resultCard.offsetWidth;

    if (isSpam) {
      resultCard.classList.add('spam');
      resultIcon.textContent = '🚨';
      resultVerdict.textContent = 'Spam Detected';
      resultDetail.textContent = 'This message triggered ' + matched.length + ' spam pattern' + (matched.length > 1 ? 's' : '') + '. High confidence it\'s junk.';
      matchTagsEl.innerHTML = matched.map(m => `<span class="match-tag">${m.label}</span>`).join('');
    } else {
      resultCard.classList.add('safe');
      resultIcon.textContent = '✅';
      resultVerdict.textContent = 'Looks Clean';
      resultDetail.textContent = 'No spam patterns detected. This message appears to be legitimate.';
      matchTagsEl.innerHTML = '';
    }

    resultCard.classList.add('visible');
    resultCard.style.display = 'block';
    clearBtn.style.display = 'block';
  }, 600);
});

clearBtn.addEventListener('click', () => {
  msgInput.value = '';
  charCount.textContent = '0 chars';
  resultCard.classList.remove('visible', 'spam', 'safe');
  setTimeout(() => resultCard.style.display = 'none', 400);
  clearBtn.style.display = 'none';
  msgInput.focus();
});