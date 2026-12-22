// =========================================================================
// APP LOGIC: Search, Filters, Language Toggle & 10-Page Reader
// =========================================================================
const GENRES = ['All', 'Romantic Fiction', 'Political', 'War & History', 'Philosophy', 'Mystery & Sci-Fi'];

let activeGenre = 'All';
let searchQuery = '';
let selectedBook = null;
let activeTab = 'overview';
let activePage = 1;
let currentLang = 'am';

const GENRE_LABELS = {
  'All': { am: 'ሁሉም', en: 'All' },
  'Romantic Fiction': { am: 'የፍቅር ልብወለድ', en: 'Romantic Fiction' },
  'Political': { am: 'ፖለቲካዊ', en: 'Political' },
  'War & History': { am: 'ጦርነትና ታሪክ', en: 'War & History' },
  'Philosophy': { am: 'ፍልስፍና', en: 'Philosophy' },
  'Mystery & Sci-Fi': { am: 'ምስጢርና ሳይ-ፋይ', en: 'Mystery & Sci-Fi' }
};

function toggleLanguage() {
  currentLang = currentLang === 'am' ? 'en' : 'am';
  const btn = document.getElementById('langToggleBtn');
  const searchInput = document.getElementById('searchInput');
  const progressBadge = document.getElementById('progressBadge');
  const heroPill = document.getElementById('heroPill');
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');

  if (currentLang === 'am') {
    btn.innerHTML = `<span class="text-forest font-bold">አማ</span><span class="text-stone-300">|</span><span class="text-stone-500">EN</span>`;
    searchInput.placeholder = 'መጽሐፍ፣ ደራሲ ወይም ዘውግ ይፈልጉ...';
    progressBadge.textContent = `${BOOKS.length} / 100 መጻሕፍት`;
    heroPill.innerHTML = `<span>✦</span><span>መረጃ • የደራሲው ታሪክ • የ10 ገጽ ዝርዝር ዳሰሳ • ልዩ ገጽታዎች</span>`;
    heroTitle.innerHTML = `100 ታዋቂ የኢትዮጵያ መጻሕፍትን — <span class="text-forest">ከሽፋናቸው ባሻገር ያስሱ።</span>`;
    heroSubtitle.innerHTML = `ለኢትዮጵያ ሥነ-ጽሑፍ የተዘጋጀ ዲጂታል የመጻሕፍት ማኅደር። የመጀመሪያ ህትመት ቀናትን (<em class="font-medium text-ink">yemejemriya htmet</em>)፣ የሽፋን ዲዛይነሮችን፣ ባሕላዊ ተጽዕኖዎችን እና ሙሉውን መጽሐፍ ማንበብ ሳያስፈልግ የ10 ገጽ ዋና ዋና ሐሳቦችን ያግኙ።`;
  } else {
    btn.innerHTML = `<span class="text-stone-500">አማ</span><span class="text-stone-300">|</span><span class="text-forest font-bold">EN</span>`;
    searchInput.placeholder = 'Search title, author, or theme...';
    progressBadge.textContent = `${BOOKS.length} / 100 Classics`;
    heroPill.innerHTML = `<span>✦</span><span>Metadata • Author History • 10-Page Deep Dives • Unique Elements</span>`;
    heroTitle.innerHTML = `Explore 100 Iconic Ethiopian Books — <span class="text-forest">Beyond the Cover.</span>`;
    heroSubtitle.innerHTML = `An editorial archive inspired by Goodreads, Blinkist, and Wikipedia—dedicated to Ethiopian literature. Discover first print dates (<em class="font-medium text-ink">yemejemriya htmet</em>), cover designers, cultural impact, and interactive 10-page breakdowns without needing the full book.`;
  }

  renderFilters();
  renderCatalog();
  if (selectedBook) {
    renderDetailHeader();
    renderDetailTabs();
    renderTabContent();
  }
}

function generateBookCoverHTML(book, size = 'md') {
  const isLarge = size === 'lg';
  const motifSVG = {
    cross: `<svg class="opacity-20 w-24 h-24 absolute -bottom-3 -right-3" viewBox="0 0 100 100" fill="none" stroke="${book.coverStyle.accent}" stroke-width="2.5"><path d="M50 10V90M15 50H85M35 25L65 75M65 25L35 75"/><circle cx="50" cy="50" r="28"/></svg>`,
    horizon: `<svg class="opacity-25 w-full h-24 absolute bottom-0 left-0" viewBox="0 0 200 80" fill="none" stroke="${book.coverStyle.accent}" stroke-width="2"><path d="M0 55 Q 50 30, 100 55 T 200 55" /><path d="M0 68 Q 50 45, 100 68 T 200 68" /><circle cx="100" cy="36" r="14" stroke-dasharray="3 3"/></svg>`,
    sun: `<svg class="opacity-20 w-28 h-28 absolute -top-6 -right-6" viewBox="0 0 100 100" fill="none" stroke="${book.coverStyle.accent}" stroke-width="2"><circle cx="50" cy="50" r="22" /><path d="M50 8V22M50 78V92M8 50H22M78 50H92M20 20L30 30M70 70L80 80M80 20L70 30M30 70L20 80"/></svg>`,
    hex: `<svg class="opacity-20 w-28 h-28 absolute bottom-2 right-2" viewBox="0 0 100 100" fill="none" stroke="${book.coverStyle.accent}" stroke-width="2"><polygon points="50,5 90,27 90,73 50,95 10,73 10,27"/><polygon points="50,22 76,36 76,64 50,78 24,64 24,36"/></svg>`,
    star: `<svg class="opacity-20 w-28 h-28 absolute top-2 right-0" viewBox="0 0 100 100" fill="none" stroke="${book.coverStyle.accent}" stroke-width="2"><polygon points="50,8 61,38 92,38 67,56 76,88 50,70 24,88 33,56 8,38 39,38"/></svg>`
  }[book.coverStyle.motif] || '';

  return `
    <div
      class="book-cover-shadow relative overflow-hidden rounded-xl flex flex-col justify-between select-none ${isLarge ? 'w-full max-w-[260px] h-[360px] p-6' : 'w-full h-[270px] p-5'}"
      style="background: ${book.coverStyle.bg}; color: ${book.coverStyle.textColor};"
    >
      <div class="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/10 to-transparent"></div>
      ${motifSVG}
      <div class="relative z-10 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase opacity-80 font-semibold">
        <span>HabeshaReads</span>
        <span>${book.firstPrinted.split(' ')[0]} E.C.</span>
      </div>
      <div class="relative z-10 my-auto text-center px-1">
        <div class="w-10 h-[2px] mx-auto mb-3 opacity-80" style="background:${book.coverStyle.accent}"></div>
        <h3 class="font-ethiopic font-bold leading-snug mb-1.5 ${isLarge ? 'text-2xl' : 'text-xl'}">${book.titleAm}</h3>
        <p class="font-serif italic tracking-wide opacity-90 ${isLarge ? 'text-lg' : 'text-sm'}">${book.titleEn}</p>
        <div class="w-10 h-[2px] mx-auto mt-3 opacity-80" style="background:${book.coverStyle.accent}"></div>
      </div>
      <div class="relative z-10 text-center">
        <p class="text-[11px] font-semibold tracking-wider uppercase opacity-90">${book.author}</p>
        <p class="text-[10px] font-ethiopic opacity-70 mt-0.5">${book.authorAm}</p>
      </div>
    </div>
  `;
}

function renderFilters() {
  const container = document.getElementById('filterBar');
  container.innerHTML = GENRES.map(genre => {
    const isActive = genre === activeGenre;
    const label = GENRE_LABELS[genre] ? GENRE_LABELS[genre][currentLang] : genre;
    return `
      <button
        onclick="setGenre('${genre}')"
        class="px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
          isActive ? 'bg-forest text-white border-forest shadow-sm' : 'bg-white text-stone-600 border-stone-200 hover:border-forest/40 hover:text-forest'
        }"
      >${label}</button>
    `;
  }).join('');
}

function setGenre(genre) {
  activeGenre = genre;
  renderFilters();
  renderCatalog();
}

function resetFilters() {
  activeGenre = 'All';
  searchQuery = '';
  document.getElementById('searchInput').value = '';
  renderFilters();
  renderCatalog();
}

function renderCatalog() {
  const grid = document.getElementById('booksGrid');
  const empty = document.getElementById('emptyState');
  const countEl = document.getElementById('resultsCount');
  const headingEl = document.getElementById('catalogHeading');

  const filtered = BOOKS.filter(book => {
    const matchesGenre = activeGenre === 'All' || book.genres.includes(activeGenre);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch = !q ||
      book.titleEn.toLowerCase().includes(q) ||
      book.titleAm.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.authorAm.toLowerCase().includes(q) ||
      book.genres.some(g => g.toLowerCase().includes(q));
    return matchesGenre && matchesSearch;
  });

  headingEl.textContent = activeGenre === 'All'
    ? (currentLang === 'am' ? 'ተመራጭ የኢትዮጵያ መጻሕፍት' : 'Featured Ethiopian Classics')
    : `${GENRE_LABELS[activeGenre]?.[currentLang] || activeGenre}`;
  countEl.textContent = currentLang === 'am'
    ? `${filtered.length} መጻሕፍት ታይተዋል`
    : `Showing ${filtered.length} book${filtered.length === 1 ? '' : 's'}`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = filtered.map(book => `
    <article
      onclick="openBookDetail('${book.id}')"
      class="book-card cursor-pointer bg-white rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-lg transition-all p-5 flex flex-col group"
    >
      <div class="mb-5 flex justify-center">${generateBookCoverHTML(book, 'md')}</div>
      <div class="flex flex-wrap gap-1.5 mb-2.5">
        ${book.genres.map(g => `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-stone-100 text-forest border border-stone-200/70">${GENRE_LABELS[g]?.[currentLang] || g}</span>`).join('')}
      </div>
      <h3 class="font-bold text-xl text-ink group-hover:text-forest transition-colors leading-snug">${currentLang === 'am' ? book.titleAm : book.titleEn}</h3>
      <p class="text-sm text-amberGold font-semibold mb-1">${currentLang === 'am' ? book.titleEn : book.titleAm}</p>
      <p class="text-sm text-stone-600 font-medium mb-3">${currentLang === 'am' ? `ደራሲ፡ ${book.authorAm}` : `by ${book.author}`}</p>
      <p class="text-xs text-stone-500 line-clamp-2 leading-relaxed mb-4">${book.tagline}</p>
      <div class="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500 font-medium">
        <span>📅 ${book.firstPrinted}</span>
        <span>📄 ${book.pages}</span>
      </div>
    </article>
  `).join('');
}

function openBookDetail(bookId) {
  selectedBook = BOOKS.find(b => b.id === bookId);
  if (!selectedBook) return;
  activeTab = 'overview';
  activePage = 1;
  document.getElementById('catalogView').classList.add('hidden');
  document.getElementById('detailView').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderDetailHeader();
  renderDetailTabs();
  renderTabContent();
}

function closeBookDetail() {
  selectedBook = null;
  document.getElementById('detailView').classList.add('hidden');
  document.getElementById('catalogView').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDetailHeader() {
  const b = selectedBook;
  document.getElementById('detailHeader').innerHTML = `
    <div class="flex flex-col md:flex-row gap-8 items-center md:items-start">
      <div class="shrink-0 flex justify-center w-full md:w-auto">${generateBookCoverHTML(b, 'lg')}</div>
      <div class="flex-1 w-full">
        <div class="flex flex-wrap gap-2 mb-3">
          ${b.genres.map(g => `<span class="px-3 py-1 rounded-full text-xs font-semibold bg-forest/10 text-forest border border-forest/20">${g}</span>`).join('')}
        </div>
        <h1 class="font-serif text-3xl sm:text-4xl font-bold text-ink leading-tight">${b.titleEn}</h1>
        <p class="font-ethiopic text-xl text-amberGold font-semibold mt-1 mb-2">${b.titleAm}</p>
        <p class="text-base text-stone-600 font-medium mb-4">Written by <span class="text-ink font-semibold">${b.author}</span> <span class="font-ethiopic text-sm text-stone-500">(${b.authorAm})</span></p>
        <p class="text-sm text-stone-600 italic leading-relaxed mb-6 border-l-2 border-amberGold pl-3.5">${b.tagline}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div class="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80"><div class="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-1">${currentLang === 'am' ? 'የደራሲው ዕድሜና ዘመን' : 'Author Age & Dates'}</div><div class="text-sm font-semibold text-ink">${b.authorDates}</div></div>
          <div class="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80"><div class="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-1">${currentLang === 'am' ? 'የመጀመሪያ ህትመት (Yemejemriya Htmet)' : 'First Printed (Yemejemriya Htmet)'}</div><div class="text-sm font-semibold text-ink">${b.firstPrinted}</div></div>
          <div class="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80"><div class="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-1">${currentLang === 'am' ? 'የገጽ ብዛት' : 'Page Count'}</div><div class="text-sm font-semibold text-ink">${b.pages}</div></div>
          <div class="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80"><div class="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-1">${currentLang === 'am' ? 'አሳታሚ / ማተሚያ ቤት' : 'Printed By'}</div><div class="text-sm font-semibold text-ink">${b.printedBy}</div></div>
          <div class="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80 sm:col-span-2"><div class="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-1">${currentLang === 'am' ? 'የሽፋን ዲዛይን' : 'Cover Designed By'}</div><div class="text-sm font-semibold text-ink">${b.coverDesignedBy}</div></div>
        </div>
      </div>
    </div>
  `;
}

function renderDetailTabs() {
  const tabLabels = {
    overview: currentLang === 'am' ? 'አጠቃላይ መረጃና የደራሲው ታሪክ' : 'Overview & Author History',
    breakdown: currentLang === 'am' ? 'የ10 ገጽ ዳሰሳ (ዋና ሐሳቦች)' : '10-Page Breakdown (Main Ideas)',
    quotes: currentLang === 'am' ? 'ተወዳጅ ክፍሎችና ጥቅሶች' : 'Top Loved Parts & Quotes',
    unique: currentLang === 'am' ? 'አዳዲስና ልዩ ገጽታዎች' : 'New & Unique Elements'
  };
  document.querySelectorAll('#detailTabs .tab-btn').forEach(btn => {
    const tab = btn.dataset.tab;
    const isActive = tab === activeTab;
    btn.textContent = tabLabels[tab] || btn.textContent;
    btn.className = `tab-btn px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
      isActive ? 'bg-forest text-white shadow-sm' : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50 hover:text-ink'
    }`;
    btn.onclick = () => {
      activeTab = tab;
      renderDetailTabs();
      renderTabContent();
    };
  });
}

function setPage(pageNum) {
  if (!selectedBook) return;
  activePage = Math.max(1, Math.min(selectedBook.breakdown.length, pageNum));
  renderTabContent();
}

function renderTabContent() {
  const container = document.getElementById('tabContent');
  const b = selectedBook;

  if (activeTab === 'overview') {
    container.innerHTML = `
      <div class="animate-fade-in grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-8 shadow-sm">
          <h2 class="font-serif text-2xl font-bold text-ink mb-4">About ${b.author} & Historical Context</h2>
          <p class="text-stone-700 leading-relaxed whitespace-pre-line text-sm sm:text-base">${b.authorHistory}</p>
        </div>
        <div class="bg-forest text-amber-50 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div>
            <div class="text-xs uppercase tracking-widest text-amber-300 font-semibold mb-3">Cultural Impact in Ethiopia</div>
            <p class="font-serif text-lg leading-relaxed">${b.culturalImpact}</p>
          </div>
          <button onclick="activeTab='breakdown'; renderDetailTabs(); renderTabContent();" class="mt-6 w-full py-3 rounded-xl bg-amberGold hover:bg-amber-600 text-white text-sm font-semibold transition shadow-sm">Start 10-Page Deep Dive →</button>
        </div>
      </div>
    `;
  } else if (activeTab === 'breakdown') {
    const current = b.breakdown[activePage - 1];
    const total = b.breakdown.length;
    const pct = Math.round((activePage / total) * 100);
    container.innerHTML = `
      <div class="animate-fade-in bg-white rounded-3xl border border-stone-200/90 shadow-sm p-6 sm:p-10">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div><span class="text-xs font-bold uppercase tracking-widest text-amberGold">Interactive Deep-Dive Reader</span><h2 class="font-serif text-2xl font-bold text-ink mt-1">Page ${activePage} of ${total}</h2></div>
          <span class="text-xs font-semibold px-3 py-1 rounded-full bg-stone-100 text-stone-600 self-start sm:self-auto">${pct}% Completed</span>
        </div>
        <div class="w-full h-2 rounded-full bg-stone-100 overflow-hidden mb-8"><div class="h-full bg-forest transition-all duration-300" style="width: ${pct}%"></div></div>
        <div class="min-h-[200px] bg-[#FAF8F5] rounded-2xl border border-stone-200/80 p-6 sm:p-8 mb-8">
          <div class="text-xs font-semibold text-forest mb-2">Section ${activePage}</div>
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-ink mb-4">${current.title}</h3>
          <p class="text-stone-700 text-base sm:text-lg leading-relaxed">${current.summary}</p>
        </div>
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
          <button onclick="setPage(${activePage - 1})" ${activePage === 1 ? 'disabled' : ''} class="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold text-ink hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed transition">← Previous Page</button>
          <div class="flex flex-wrap justify-center gap-1.5">
            ${b.breakdown.map((_, idx) => {
              const num = idx + 1;
              return `<button onclick="setPage(${num})" class="w-8 h-8 rounded-lg text-xs font-bold transition ${num === activePage ? 'bg-forest text-white shadow-sm' : 'bg-stone-100 text-stone-600 hover:bg-amber-100 hover:text-amberGold'}">${num}</button>`;
            }).join('')}
          </div>
          <button onclick="setPage(${activePage + 1})" ${activePage === total ? 'disabled' : ''} class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest/90 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-sm">Next Page →</button>
        </div>
      </div>
    `;
  } else if (activeTab === 'quotes') {
    container.innerHTML = `
      <div class="animate-fade-in grid grid-cols-1 md:grid-cols-2 gap-6">
        ${b.quotes.map((q, idx) => `
          <div class="bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-8 shadow-sm relative overflow-hidden">
            <div class="absolute top-2 right-5 font-serif text-7xl text-amber-200/60 select-none leading-none">”</div>
            <div class="text-xs font-bold uppercase tracking-wider text-crimson mb-3">Reader Favorite #${idx + 1}</div>
            <p class="font-ethiopic text-lg sm:text-xl font-semibold text-ink leading-relaxed mb-3">${q.quote}</p>
            <p class="font-serif italic text-stone-700 text-base mb-4">${q.translation}</p>
            <p class="text-xs text-stone-500 border-t border-stone-100 pt-3">${q.context}</p>
          </div>
        `).join('')}
      </div>
    `;
  } else if (activeTab === 'unique') {
    container.innerHTML = `
      <div class="animate-fade-in grid grid-cols-1 sm:grid-cols-2 gap-5">
        ${b.uniqueElements.map(item => `
          <div class="bg-white rounded-2xl border border-stone-200/90 p-6 shadow-sm flex flex-col">
            <span class="self-start px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amberGold text-[11px] font-semibold mb-3">✦ ${item.category}</span>
            <h3 class="font-serif text-xl font-bold text-ink mb-2">${item.name}</h3>
            <p class="text-sm text-stone-600 leading-relaxed">${item.desc}</p>
          </div>
        `).join('')}
      </div>
    `;
  }
}

document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  if (selectedBook) closeBookDetail();
  renderCatalog();
});

renderFilters();
renderCatalog();
