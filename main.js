// main.js

const POKEDEX_LIST = [
  {
    id: 'lumiose',
    name: 'Lumiose',
    subtitle: 'Legends Z-A',
    url: '/lumiose/',
    class: 'lumiose',
    image: '/rotomdex/icons/lumiose.png',
  },
  {
    id: 'paldea',
    name: 'Paldea',
    subtitle: 'Scarlet & Violet',
    url: '/paldea/',
    class: 'paldea',
    image: '/rotomdex/icons/paldea.png',
  },
  {
    id: 'arceus',
    name: 'Hisui',
    subtitle: 'Legends Arceus',
    url: '/arceus/',
    class: 'arceus',
    image: '/rotomdex/icons/arceus.png',
  },
  {
    id: 'galar',
    name: 'Galar',
    subtitle: 'Sword & Shield',
    url: '/galar/',
    class: 'galar',
    image: '/rotomdex/icons/galar.png',
  },
  {
    id: 'kanto',
    name: 'Kanto',
    subtitle: 'FireRed & LeafGreen',
    url: '/kanto/',
    class: 'kanto',
    image: '/rotomdex/icons/kanto_2.png',
  },
];

function renderCards() {
  const grid = document.getElementById('dex-grid');
  if (!grid) return;

  const fragment = document.createDocumentFragment();

  POKEDEX_LIST.forEach((dex) => {
    const a = document.createElement('a');
    a.href = dex.url;
    a.className = `dex-card ${dex.class}`;

    // Accessibility
    a.setAttribute('aria-label', `${dex.name} Pokédex - ${dex.subtitle}`);

    const content = document.createElement('div');
    content.className = 'card-content';

    const title = document.createElement('h2');
    title.className = 'dex-title';
    title.textContent = dex.name;

    const subtitle = document.createElement('p');
    subtitle.className = 'dex-subtitle';
    subtitle.textContent = dex.subtitle;

    content.appendChild(title);
    content.appendChild(subtitle);
    a.appendChild(content);

    if (dex.image) {
      const img = document.createElement('img');
      img.src = dex.image;
      img.className = 'card-bg-image';
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      a.appendChild(img);
    }

    fragment.appendChild(a);
  });

  grid.appendChild(fragment);
}

// 支援 PWA 安裝提示 (Optional)
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  // 未來如果需要可以在畫面上加一個「安裝 App」按鈕
  console.log('PWA installation prompt available');
});

document.addEventListener('DOMContentLoaded', renderCards);
