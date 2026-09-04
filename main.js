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

    a.addEventListener('click', (e) => {
      e.preventDefault();
      openDex(dex);
    });

    fragment.appendChild(a);
  });

  grid.appendChild(fragment);
}

// 全螢幕圖鑑檢視器邏輯 (免除外部瀏覽器導航列、保持 PWA 全螢幕)
const viewer = document.getElementById('dex-viewer');
const viewerContainer = document.getElementById('viewer-frame-container');
const viewerLoader = document.getElementById('viewer-loader');
const backBtn = document.getElementById('viewer-back-btn');

function openDex(dex, pushHistory = true) {
  if (!viewer || !viewerContainer) return;

  if (viewerLoader) viewerLoader.classList.remove('hidden');

  // 動態建立 iframe (在加入 DOM 前設定好 src，瀏覽器不會在 session history 留下多餘記錄，
  // 徹底解決手機返回鍵需按兩次、以及第一次返回會變空白頁的瀏覽器歷史污染問題)
  viewerContainer.innerHTML = '';
  const iframe = document.createElement('iframe');
  iframe.id = 'viewer-frame';
  iframe.className = 'viewer-frame';
  iframe.title = `${dex.name} Pokédex`;
  iframe.allow = 'fullscreen';
  iframe.src = dex.url;

  iframe.addEventListener('load', () => {
    if (viewerLoader) viewerLoader.classList.add('hidden');
  });

  viewerContainer.appendChild(iframe);

  viewer.classList.remove('hidden');
  viewer.setAttribute('aria-hidden', 'false');

  if (pushHistory) {
    history.pushState({ dexId: dex.id }, '', `#${dex.id}`);
  }
}

function closeDex(triggerHistoryBack = false) {
  if (!viewer || !viewerContainer) return;

  viewer.classList.add('hidden');
  viewer.setAttribute('aria-hidden', 'true');

  // 等待滑出淡出動畫完成後清空 iframe，徹底釋放記憶體且不留空白頁歷史
  setTimeout(() => {
    viewerContainer.innerHTML = '';
  }, 250);

  if (triggerHistoryBack && history.state?.dexId) {
    history.back();
  }
}

if (backBtn) {
  backBtn.addEventListener('click', () => {
    if (history.state?.dexId) {
      history.back();
    } else {
      closeDex(false);
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname);
      }
    }
  });
}

// 監聽手機返回手勢 / 返回鍵 (按一次即可精準返回選單)
window.addEventListener('popstate', (e) => {
  if (e.state?.dexId) {
    const dex = POKEDEX_LIST.find((d) => d.id === e.state.dexId);
    if (dex) {
      openDex(dex, false);
    }
  } else {
    closeDex(false);
  }
});

// 若初始網址帶有 hash (例如 #kanto)，自動載入
function checkInitialHash() {
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const dex = POKEDEX_LIST.find((d) => d.id === hash);
    if (dex) {
      openDex(dex, false);
    }
  }
}

// 支援 PWA 安裝提示 (Optional)
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  console.log('PWA installation prompt available');
});

document.addEventListener('DOMContentLoaded', () => {
  renderCards();
  checkInitialHash();
});

