const mages = [
  { type: 'Anti-magic', name: 'Asta', detail: 'Turns magic aside with anti-magic swords. Asta himself has no mana.', style: 'asta', clip: 'LZI2S2akWcc', clipTitle: 'Black Clover Official SimulDub Clip: Teamwork' },
  { type: 'Wind Magic', name: 'Yuno', detail: 'A calm, gifted wind mage and a rival who pushes Asta forward.', style: 'yuno', clip: 'LZI2S2akWcc', clipTitle: 'Black Clover Official SimulDub Clip: Teamwork' },
  { type: 'Fire Magic', name: 'Fuegoleon Vermillion', detail: 'A disciplined captain whose fire magic carries immense power.', style: 'fire', clip: 'QYrLFIOGOUI', clipTitle: 'There Is Not Any Shame in Being Weak: English Dub' },
  { type: 'Water Magic', name: 'Noelle Silva', detail: 'A royal Black Bull who learns to shape her water magic with control.', style: 'water', clip: 'V9VWplWMHlE', clipTitle: 'Black Clover Official SimulDub Clip: Noelle' },
  { type: 'Spatial Magic', name: 'Finral Roulacase', detail: 'Creates portals to move people and objects across space.', style: 'spatial', clip: '3tF0i4jrgpw', clipTitle: 'Black Clover Official SimulDub Clip: The Fight Is On' },
  { type: 'Dark Magic', name: 'Yami Sukehiro', detail: 'The Black Bulls captain uses dark magic and close-range swordplay.', style: 'dark', clip: '2QpLXN9BLms', clipTitle: 'Black Clover Official SimulDub Clip: Leadership' },
  { type: 'Light Magic', name: 'Patolli', detail: 'A swift light mage whose spells move at extraordinary speed.', style: 'light' },
  { type: 'Steel Magic', name: 'Jack the Ripper', detail: 'Shapes steel into slashing blades that adapt to what they cut.', style: 'steel' },
  { type: 'Dream Magic', name: 'Dorothy Unsworth', detail: 'Her Glamour World spell creates a dreamlike space.', style: 'dream' }
];

const grid = document.querySelector('#mage-grid');
grid.innerHTML = mages.map((mage, index) => `
  <article class="mage-card" data-mage-index="${index}" role="button" tabindex="0" aria-label="Show block character for ${mage.name}">
    <span class="element">${mage.type}</span>
    <h3>${mage.name}</h3>
    <p>${mage.detail}</p>
  </article>
`).join('');

function selectMage(card) {
  if (card.classList.contains('is-selected')) {
    card.classList.remove('is-selected');
    card.querySelector('.card-sprite')?.remove();
    card.querySelector('.card-voice')?.remove();
    card.setAttribute('aria-pressed', 'false');
    return;
  }

  grid.querySelectorAll('.mage-card').forEach((mageCard) => {
    mageCard.classList.remove('is-selected');
    mageCard.querySelector('.card-sprite')?.remove();
    mageCard.querySelector('.card-voice')?.remove();
    mageCard.setAttribute('aria-pressed', 'false');
  });

  const mage = mages[Number(card.dataset.mageIndex)];
  card.classList.add('is-selected');
  card.setAttribute('aria-pressed', 'true');
  card.insertAdjacentHTML('beforeend', `
    <div class="card-sprite ${mage.style}" role="img" aria-label="Blocky ${mage.name} appeared">
      ${mage.name === 'Asta' ? '<span class="mini-sword"></span>' : ''}
      <span class="mini-hair"></span><span class="mini-face"><i></i><b></b></span>
      <span class="mini-headband"></span><span class="mini-cloak"></span><span class="mini-body"></span>
      <span class="mini-arm left"></span><span class="mini-arm right"></span>
      <span class="mini-leg left"></span><span class="mini-leg right"></span>
    </div>
    <div class="card-voice">
      ${mage.clip
        ? `<p class="voice-label">OFFICIAL ENGLISH DUB CLIP · CRUNCHYROLL DUBS</p>
           <a class="voice-link" href="https://www.youtube.com/watch?v=${mage.clip}" target="_blank" rel="noreferrer">PLAY: ${mage.clipTitle} ↗</a>`
        : `<p class="voice-label">NO VERIFIED OFFICIAL ENGLISH-DUB CLIP FOUND FOR THIS MAGE</p>
           <p class="voice-note">Browse community-uploaded sounds on the Black Clover soundboard. These are third-party uploads, not verified official dub recordings.</p>
           <a class="voice-link" href="https://www.myinstants.com/en/search/?name=${encodeURIComponent(mage.name + ' Black Clover')}" target="_blank" rel="noreferrer">Search ${mage.name} sounds ↗</a>`}
    </div>
  `);
}

grid.addEventListener('click', (event) => {
  if (event.target.closest('a, button')) return;
  const card = event.target.closest('.mage-card');
  if (card) selectMage(card);
});

grid.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const card = event.target.closest('.mage-card');
  if (card) {
    event.preventDefault();
    selectMage(card);
  }
});

const quotes = [
  { text: '“My magic is never giving up!”', credit: 'Asta · Anti-magic' },
  { text: '“I am going to become the Wizard King!”', credit: 'Asta · Anti-magic' },
  { text: '“Surpass your limits. Right here. Right now.”', credit: 'Yami · Dark Magic' },
  { text: '“I will become the Wizard King.”', credit: 'Yuno · Wind Magic' }
];
let quoteIndex = 0;
const quoteText = document.querySelector('#quote-text');
const quoteCredit = document.querySelector('#quote-credit');
const audioStatus = document.querySelector('#audio-status');
const speakButton = document.querySelector('#speak-button');
let googleVoiceRequestPending = false;

function playQuoteWithGoogleVoice() {
  if (!('speechSynthesis' in window)) {
    audioStatus.textContent = 'Speech playback is unavailable in this browser.';
    return;
  }

  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) {
    googleVoiceRequestPending = true;
    audioStatus.textContent = 'Loading available voices…';
    return;
  }

  const googleVoice = voices.find((voice) => /google/i.test(voice.name) && /^en[-_]/i.test(voice.lang));
  if (!googleVoice) {
    audioStatus.textContent = 'No Google English voice is available in this browser. Try Chrome with an English Google voice installed.';
    return;
  }

  window.speechSynthesis.cancel();
  const spokenLine = new SpeechSynthesisUtterance(quoteText.textContent.replace(/[“”]/g, ''));
  spokenLine.voice = googleVoice;
  spokenLine.lang = googleVoice.lang;
  spokenLine.onstart = () => {
    audioStatus.textContent = `Playing with ${googleVoice.name} (Google text-to-speech).`;
  };
  spokenLine.onerror = () => {
    audioStatus.textContent = 'The Google voice could not play this quote.';
  };
  window.speechSynthesis.speak(spokenLine);
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    if (googleVoiceRequestPending) {
      googleVoiceRequestPending = false;
      playQuoteWithGoogleVoice();
    }
  });
}

speakButton.addEventListener('click', playQuoteWithGoogleVoice);

document.querySelector('#next-button').addEventListener('click', () => {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  quoteIndex = (quoteIndex + 1) % quotes.length;
  quoteText.textContent = quotes[quoteIndex].text;
  quoteCredit.textContent = quotes[quoteIndex].credit;
  audioStatus.textContent = 'Quote changed. Press Play quote to hear it.';
});

