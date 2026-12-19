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
  <article class="mage-card" data-mage-index="${index}" role="button" tabindex="0" aria-pressed="false" aria-label="Show block character for ${mage.name}">
    <span class="element">${mage.type}</span>
    <h3>${mage.name}</h3>
    <p>${mage.detail}</p>
  </article>
`).join('');

function clearMage(card) {
  card.classList.remove('is-selected');
  card.querySelector('.card-sprite')?.remove();
  card.querySelector('.card-voice')?.remove();
  card.setAttribute('aria-pressed', 'false');
}

function selectMage(card) {
  if (card.classList.contains('is-selected')) {
    clearMage(card);
    return;
  }

  grid.querySelectorAll('.mage-card').forEach(clearMage);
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
        ? `<p class="voice-label">OFFICIAL ENGLISH DUB CLIP · CRUNCHYROLL DUBS</p><a class="voice-link" href="https://www.youtube.com/watch?v=${mage.clip}" target="_blank" rel="noreferrer">PLAY: ${mage.clipTitle} ↗</a>`
        : `<p class="voice-label">NO VERIFIED OFFICIAL ENGLISH-DUB CLIP FOUND FOR THIS MAGE</p><p class="voice-note">Browse community-uploaded sounds. These are third-party uploads, not verified official dub recordings.</p><a class="voice-link" href="https://www.myinstants.com/en/search/?name=${encodeURIComponent(mage.name + ' Black Clover')}" target="_blank" rel="noreferrer">Search ${mage.name} sounds ↗</a>`}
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
  if (event.target.closest('a, button')) return;
  const card = event.target.closest('.mage-card');
  if (card) {
    event.preventDefault();
    selectMage(card);
  }
});

const grimoireMeta = {
  3: {
    image: 'images/grimoire-3-leaf.jpg',
    alt: 'Gold and bronze three-leaf clover grimoire cover',
    badge: 'COMMON · 3 LEAVES',
    rarity: 'THE TOWER HAS CHOSEN',
    meaning: 'Faith, Hope & Love'
  },
  4: {
    image: 'images/grimoire-4-leaf.jpg',
    alt: 'Green and gold four-leaf clover grimoire cover',
    badge: 'RARE · 4 LEAVES',
    rarity: 'A RARE SELECTION',
    meaning: 'Faith, Hope, Love & Good Luck'
  },
  5: {
    image: 'images/grimoire-5-leaf.jpg',
    alt: 'Dark weathered five-leaf clover grimoire cover',
    badge: 'LEGENDARY · 5 LEAVES',
    rarity: 'AN OMEN AWAKENS',
    meaning: 'Within the fifth leaf resides a devil'
  }
};

const grimoirePools = {
  3: [
    { attribute: 'Fire Magic', previous: 'Fuegoleon Vermillion' },
    { attribute: 'Water Magic', previous: 'Noelle Silva' },
    { attribute: 'Dark Magic', previous: 'Yami Sukehiro' },
    { attribute: 'Spatial Magic', previous: 'Finral Roulacase' },
    { attribute: 'Steel Magic', previous: 'Jack the Ripper' },
    { attribute: 'Dream Magic', previous: 'Dorothy Unsworth' }
  ],
  4: [
    { attribute: 'Wind Magic', previous: 'Yuno' },
    { attribute: 'Light Magic', previous: 'Patolli' },
    { attribute: 'Light Magic', previous: 'Lumiere Silvamillion Clover' }
  ],
  5: [
    { attribute: 'Anti-magic', previous: 'Licht' }
  ]
};

function chooseLeafCount() {
  const roll = Math.random();
  if (roll < 0.78) return 3;
  if (roll < 0.96) return 4;
  return 5;
}

const grimoireForm = document.querySelector('#grimoire-form');
const nameInput = document.querySelector('#holder-name');
const revealBtn = document.querySelector('#reveal-btn');
const resultBox = document.querySelector('#grimoire-result');
const grimoireImage = document.querySelector('#grimoire-image');

grimoireForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const holderName = nameInput.value.trim();
  if (!holderName) {
    nameInput.focus();
    return;
  }

  const leafCount = chooseLeafCount();
  const meta = grimoireMeta[leafCount];
  const choices = grimoirePools[leafCount];
  const previousBearer = choices[Math.floor(Math.random() * choices.length)];

  grimoireImage.src = meta.image;
  grimoireImage.alt = meta.alt;

  document.querySelector('#leaf-count').textContent = meta.badge;
  document.querySelector('#result-rarity').textContent = meta.rarity;
  document.querySelector('#result-name').textContent = holderName;
  document.querySelector('#result-leaves').textContent = `${leafCount}-leaf grimoire`;
  document.querySelector('#result-attribute').textContent = previousBearer.attribute;
  document.querySelector('#result-previous').textContent = previousBearer.previous;
  document.querySelector('#result-meaning').textContent = meta.meaning;

  resultBox.dataset.leaves = String(leafCount);
  resultBox.hidden = false;
  resultBox.classList.remove('reveal');
  void resultBox.offsetWidth;
  resultBox.classList.add('reveal');

  revealBtn.innerHTML = 'DRAW AGAIN <span aria-hidden="true">↻</span>';
});
