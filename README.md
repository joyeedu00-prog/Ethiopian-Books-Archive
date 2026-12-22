<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HabeshaReads | የኢትዮጵያ መጻሕፍት ማኅደር</title>
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts: Crisp Sans-Serif Ethiopic ('Noto Sans Ethiopic' & 'Abyssinica SIL') for Classic Amharic Nokia Font Style -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Abyssinica+SIL&family=Inter:wght@400;500;600;700&family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,500&display=swap" rel="stylesheet" />

  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            parchment: '#FAF8F5',
            ink: '#1C1917',
            forest: '#1B4332',
            amberGold: '#B45309',
            crimson: '#991B1B',
          },
          fontFamily: {
            serif: ['"Noto Sans Ethiopic"', '"Abyssinica SIL"', '"Nyala"', '"Ebrima"', '"Power Geez Unicode"', '"Visual Geez Unicode"', '"Playfair Display"', 'sans-serif'],
            sans: ['"Noto Sans Ethiopic"', '"Abyssinica SIL"', '"Nyala"', '"Ebrima"', '"Power Geez Unicode"', '"Visual Geez Unicode"', 'Inter', 'system-ui', 'sans-serif'],
            ethiopic: ['"Noto Sans Ethiopic"', '"Abyssinica SIL"', '"Nyala"', '"Ebrima"', '"Power Geez Unicode"', '"Visual Geez Unicode"', 'sans-serif'],
            nokia: ['"Noto Sans Ethiopic"', '"Abyssinica SIL"', '"Nyala"', '"Ebrima"', '"Power Geez Unicode"', '"Visual Geez Unicode"', 'sans-serif'],
          }
        }
      }
    };
  </script>

  <style>
    body {
      background-color: #FAF8F5;
      color: #1C1917;
      font-family: 'Noto Sans Ethiopic', 'Abyssinica SIL', 'Nyala', 'Ebrima', 'Power Geez Unicode', 'Visual Geez Unicode', 'Inter', system-ui, sans-serif;
      letter-spacing: -0.01em;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    /* Classic Amharic Nokia crisp geometric typography styling */
    .font-ethiopic, .font-nokia, h1, h2, h3, p, span, button, input {
      font-family: 'Noto Sans Ethiopic', 'Abyssinica SIL', 'Nyala', 'Ebrima', 'Power Geez Unicode', 'Visual Geez Unicode', 'Inter', sans-serif;
      letter-spacing: -0.012em;
    }

    /* Traditional Ethiopian geometric border strip */
    .tibeb-border {
      height: 6px;
      background: repeating-linear-gradient(
        90deg,
        #1B4332 0px,
        #1B4332 16px,
        #B45309 16px,
        #B45309 28px,
        #991B1B 28px,
        #991B1B 40px,
        #FAF8F5 40px,
        #FAF8F5 44px
      );
    }

    /* Crisp book cover depth & spine effect */
    .book-cover-shadow {
      box-shadow:
        -6px 8px 20px -4px rgba(28, 25, 23, 0.22),
        inset 6px 0 12px -4px rgba(255, 255, 255, 0.22),
        inset -2px 0 6px rgba(0, 0, 0, 0.18);
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
    }

    .book-card:hover .book-cover-shadow {
      transform: translateY(-4px) rotate(-0.8deg);
      box-shadow:
        -10px 16px 28px -6px rgba(28, 25, 23, 0.28),
        inset 6px 0 12px -4px rgba(255, 255, 255, 0.28);
    }

    /* Custom scrollbar for clean reading experience */
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #F3EFEA;
    }
    ::-webkit-scrollbar-thumb {
      background: #D6D0C4;
      border-radius: 999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #B45309;
    }

    /* Fade transition for page reader & tabs */
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fadeInUp 0.28s ease-out forwards;
    }
  </style>
</head>
<body class="min-h-screen flex flex-col antialiased selection:bg-amber-200/70 selection:text-ink">

  <!-- Traditional Tibeb accent stripe -->
  <div class="tibeb-border w-full"></div>

  <!-- Top Navigation Bar -->
  <header class="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200/80">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3">
      <!-- Brand Logo -->
      <button onclick="closeBookDetail()" class="flex items-center gap-3 text-left group focus:outline-none">
        <div class="w-10 h-10 rounded-xl bg-forest text-amber-100 flex items-center justify-center shadow-sm group-hover:bg-crimson transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
        </div>
        <div>
          <span class="font-serif text-lg font-bold text-ink leading-none block">HabeshaReads</span>
          <span class="font-ethiopic text-[11px] text-amberGold font-semibold tracking-wide">የኢትዮጵያ መጻሕፍት ማኅደር</span>
        </div>
      </button>

      <!-- Search Bar, Language Toggle & Progress Pill -->
      <div class="flex items-center gap-2.5 w-full md:w-auto">
        <div class="relative flex-1 md:w-64 lg:w-72">
          <svg class="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            id="searchInput"
            type="text"
            placeholder="መጽሐፍ፣ ደራሲ ወይም ዘውግ ይፈልጉ..."
            class="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-stone-200 text-sm text-ink placeholder-stone-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest transition"
          />
        </div>

        <!-- Amharic / English UI Language Toggle -->
        <button
          id="langToggleBtn"
          onclick="toggleLanguage()"
          class="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-ink border border-stone-200 hover:border-forest hover:text-forest text-xs font-semibold shadow-sm transition"
          title="ቋንቋ ቀይር / Switch Language"
        >
          <span class="text-forest font-bold">አማ</span>
          <span class="text-stone-300">|</span>
          <span class="text-stone-500">EN</span>
        </button>

        <div class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest/10 text-forest border border-forest/20 text-xs font-semibold">
          <span class="w-2 h-2 rounded-full bg-amberGold"></span>
          <span id="progressBadge">5 / 100 መጻሕፍት</span>
        </div>
      </div>
    </div>
  </header>

  <!-- MAIN CATALOG VIEW -->
  <main id="catalogView" class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
    <!-- Hero Header -->
    <section class="mb-10 sm:mb-12 text-center max-w-3xl mx-auto">
      <div id="heroPill" class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amberGold text-xs font-semibold tracking-wide mb-4">
        <span>✦</span>
        <span>መረጃ • የደራሲው ታሪክ • የ10 ገጽ ዝርዝር ዳሰሳ • ልዩ ገጽታዎች</span>
      </div>
      <h1 id="heroTitle" class="text-3xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.2] mb-4">
        100 ታዋቂ የኢትዮጵያ መጻሕፍትን — <span class="text-forest">ከሽፋናቸው ባሻገር ያስሱ።</span>
      </h1>
      <p id="heroSubtitle" class="text-stone-600 text-sm sm:text-base leading-relaxed">
        ለኢትዮጵያ ሥነ-ጽሑፍ የተዘጋጀ ዲጂታል የመጻሕፍት ማኅደር። የመጀመሪያ ህትመት ቀናትን (<em class="font-medium text-ink">yemejemriya htmet</em>)፣ የሽፋን ዲዛይነሮችን፣ ባሕላዊ ተጽዕኖዎችን እና ሙሉውን መጽሐፍ ማንበብ ሳያስፈልግ የ10 ገጽ ዋና ዋና ሐሳቦችን ያግኙ።
      </p>
    </section>

    <!-- Genre / Book Character Filter Pills -->
    <section class="mb-8 flex flex-wrap items-center justify-center gap-2" id="filterBar">
      <!-- Populated by JS -->
    </section>

    <!-- Results Count -->
    <div class="flex items-center justify-between mb-6 border-b border-stone-200/80 pb-3">
      <h2 id="catalogHeading" class="font-serif text-xl font-bold text-ink">ተመራጭ የኢትዮጵያ መጻሕፍት</h2>
      <span id="resultsCount" class="text-xs font-medium text-stone-500">5 መጻሕፍት ታይተዋል</span>
    </div>

    <!-- Book Catalog Grid -->
    <section id="booksGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      <!-- Book cards rendered dynamically -->
    </section>

    <!-- Empty State -->
    <div id="emptyState" class="hidden text-center py-16">
      <p class="font-serif text-xl text-stone-600 mb-2">No books match your search.</p>
      <p class="text-sm text-stone-400 mb-4">Try searching for "Oromay", "Haddis", "Philosophy", or "ፍቅር".</p>
      <button onclick="resetFilters()" class="px-5 py-2 rounded-full bg-forest text-white text-sm font-medium hover:bg-forest/90 transition">
        Show All Books
      </button>
    </div>
  </main>

  <!-- FULL BOOK DETAIL VIEW (Slide-in / Page Replacement) -->
  <section id="detailView" class="hidden flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 animate-fade-in">
    <!-- Top Back Button -->
    <button
      onclick="closeBookDetail()"
      class="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white border border-stone-200 text-sm font-medium text-ink shadow-sm hover:bg-stone-50 hover:border-stone-300 transition"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
      </svg>
      <span>Back to Catalog</span>
    </button>

    <!-- Book Header Card -->
    <div id="detailHeader" class="bg-white rounded-3xl border border-stone-200/90 shadow-sm p-6 sm:p-8 lg:p-10 mb-8">
      <!-- Populated by JS -->
    </div>

    <!-- Navigation Tabs -->
    <div class="flex flex-wrap gap-2 border-b border-stone-200 pb-3 mb-8" id="detailTabs">
      <button data-tab="overview" class="tab-btn px-4 py-2.5 rounded-xl text-sm font-semibold transition">
        አጠቃላይ መረጃና የደራሲው ታሪክ
      </button>
      <button data-tab="breakdown" class="tab-btn px-4 py-2.5 rounded-xl text-sm font-semibold transition">
        የ10 ገጽ ዳሰሳ (ዋና ሐሳቦች)
      </button>
      <button data-tab="quotes" class="tab-btn px-4 py-2.5 rounded-xl text-sm font-semibold transition">
        ተወዳጅ ክፍሎችና ጥቅሶች
      </button>
      <button data-tab="unique" class="tab-btn px-4 py-2.5 rounded-xl text-sm font-semibold transition">
        አዳዲስና ልዩ ገጽታዎች
      </button>
    </div>

    <!-- Active Tab Content Area -->
    <div id="tabContent" class="min-h-[360px]">
      <!-- Populated dynamically -->
    </div>
  </section>

  <!-- Footer -->
  <footer class="mt-auto border-t border-stone-200 bg-[#F4F0E8]/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
      <p>
        <strong class="text-ink font-serif">HabeshaReads | የኢትዮጵያ መጻሕፍት ማኅደር</strong> — Educational & archival prototype celebrating Ethiopian literature.
      </p>
      <p>No full copyrighted texts are hosted. All deep-dives are original analytical summaries.</p>
    </div>
  </footer>

  <script>
    // =========================================================================
    // DATA: 5 Iconic Ethiopian Classics with Rich Metadata & 10-Page Breakdowns
    // =========================================================================
    const BOOKS = [
      {
        id: 'fikir-eske-mekabir',
        titleEn: 'Fikir Eske Mekabir',
        titleAm: 'ፍቅር እስከ መቃብር',
        author: 'Haddis Alemayehu',
        authorAm: 'ሐዲስ ዓለማየሁ',
        genres: ['Romantic Fiction', 'War & History'],
        firstPrinted: '1958 E.C. (1966 G.C.)',
        pages: '~550 pages',
        printedBy: 'Berhanena Selam Printing Press',
        coverDesignedBy: 'Traditional Archive / Classic Edition',
        authorDates: '1910 – 2003 (Passed away at age 93)',
        tagline: 'Love Unto the Grave — Ethiopia’s crowning epic of tragic love and feudal society.',
        coverStyle: {
          bg: 'linear-gradient(145deg, #4A1215 0%, #7F1D1D 55%, #2B0A0D 100%)',
          accent: '#F59E0B',
          textColor: '#FEF3C7',
          motif: 'cross'
        },
        authorHistory: `Haddis Alemayehu (1910–2003) was one of Ethiopia’s most celebrated novelists, diplomats, and public intellectuals. Born in Gojjam, he received a traditional Ethiopian Orthodox church education before pursuing modern studies. He fought against the Italian occupation, served as a diplomat and minister, and poured his lifelong observations of Ethiopian feudalism, class hierarchy, and spiritual devotion into his writing.

Published in 1958 E.C. (1966 G.C.), Fikir Eske Mekabir immediately became a cultural phenomenon. Read aloud over Ethiopian radio by the legendary narrator Wegayehu Nigatu, the story unified generations across the country and sparked nationwide conversations about inherited nobility, social justice, and the timeless power of love.`,
        culturalImpact: 'Widely considered the single most influential novel in modern Amharic literature, shaping how Ethiopians discuss class, romance, and traditional storytelling.',
        breakdown: [
          { title: 'The World of Dinkua & Feudal Gojjam', summary: 'Introduces the rigidly stratified world of early 20th-century Gojjam. Haddis Alemayehu paints vivid portraits of Fitawrari Meshesha’s proud estate, where family lineage dictates every marriage, greeting, and land dispute.' },
          { title: 'Fitawrari Meshesha’s Obsession with Honor', summary: 'Explores the psychology of a nobleman who refuses to bend even as the world shifts around him. His pride becomes both his armor and the tragic flaw that alienates his own daughter and loyal servants.' },
          { title: 'Bezabih’s Humble Upbringing & Awakening', summary: 'Follows Bezabih, a sensitive and gifted young man born into modest circumstances. His education and travels open his eyes to the contradictions between religious teachings of equality and harsh feudal reality.' },
          { title: 'Seblewongel: Grace Inside a Gilded Cage', summary: 'Seblewongel embodies quiet intelligence and deep compassion. Though raised as a noblewoman, she grows suffocated by the arranged marriages and status games imposed by her father.' },
          { title: 'The Unlikely Encounter & Blossoming Love', summary: 'When Bezabih and Seblewongel cross paths, their love forms naturally through shared curiosity, respect, and emotional honesty—defying the centuries-old wall between commoner and aristocrat.' },
          { title: 'Gudu Kassa: The Wise Fool of the Novel', summary: 'A pivotal turning point featuring Gudu Kassa, an eccentric philosopher whose biting humor exposes the hypocrisy of landlords and clergy alike. Through him, the author delivers sharp social critique.' },
          { title: 'Peasant Unrest & Political Shifts', summary: 'Beyond romance, the novel tracks rising discontent among tenant farmers. Historical pressures, taxation, and rumors of rebellion threaten the old order, turning a personal romance into a national allegory.' },
          { title: 'Separation, Betrayal & Longing', summary: 'Circumstances and pride tear Bezabih and Seblewongel apart. Their painful separation tests their loyalty, illustrating how societal expectations crush tender human dreams.' },
          { title: 'War, Exile & Unyielding Devotion', summary: 'As conflict erupts, Bezabih endures hardship and exile while holding onto the memory of Seblewongel. Love transforms from youthful infatuation into a sacred vow that outlasts distance and sorrow.' },
          { title: 'Unto the Grave: The Timeless Legacy', summary: 'The poignant finale unites their devotion beyond mortality. Haddis Alemayehu leaves readers asking: what is the true measure of nobility—bloodline and land, or courage and love?' }
        ],
        quotes: [
          { quote: '“ፍቅር እስከ መቃብር ነው እንጂ፣ እስከ መንግሥተ ሰማያት ድረስም አይለይም።”', translation: '“Love is not only unto the grave; it does not part even unto the Kingdom of Heaven.”', context: 'The central spiritual promise echoing throughout Bezabih and Seblewongel’s journey.' },
          { quote: '“የሰው ልጅ ክብር በደሙ ሳይሆን በሥራውና በልቡ ንጽሕና ይለካል።”', translation: '“A person’s true honor is measured not by their bloodline, but by their deeds and the purity of their heart.”', context: 'A sharp critique delivered against rigid feudal pride.' },
          { quote: '“እኔ እብድ አይደለሁም፤ እናንተ ጤነኞች ሆናችሁ ነው ያበዳችሁት!”', translation: '“I am not the mad one; it is you who claim to be sane that have lost your minds!”', context: 'Classic Gudu Kassa wisdom exposing societal hypocrisy.' }
        ],
        uniqueElements: [
          { category: 'Iconic Character', name: 'Gudu Kassa (ጉዱ ካሳ)', desc: 'One of the most original archetypes in Ethiopian literature—a truth-teller disguised as an eccentric "madman" who critiques power freely.' },
          { category: 'Literary Idiom', name: '“Fikir Eske Mekabir”', desc: 'Became an everyday Ethiopian expression for unconditional, lifelong love.' },
          { category: 'Historical Setting', name: 'Dinkua & Mancus Estates', desc: 'Richly mapped fictionalized rural communities that preserve early 20th-century Gojjam customs, proverbs, and court etiquette.' },
          { category: 'Narrative Style', name: 'Polyphonic Social Realism', desc: 'Uniquely blends church qene-style metaphor with brisk dialogue representing every tier of Ethiopian society.' }
        ]
      },
      {
        id: 'oromay',
        titleEn: 'Oromay',
        titleAm: 'ኦሮማይ',
        author: 'Bealu Girma',
        authorAm: 'በዓሉ ግርማ',
        genres: ['Political', 'War & History'],
        firstPrinted: '1975 E.C. (1983 G.C.)',
        pages: '~364 pages',
        printedBy: 'Kuraz Publishing Agency',
        coverDesignedBy: 'Classic Kuraz Edition',
        authorDates: '1939 – 1984 (Age 45)',
        tagline: '“No more! It is finished.” — A daring political novel written from the eye of the storm.',
        coverStyle: {
          bg: 'linear-gradient(150deg, #1B4332 0%, #0F291E 60%, #1C1917 100%)',
          accent: '#D97706',
          textColor: '#FDE68A',
          motif: 'horizon'
        },
        authorHistory: `Bealu Girma (1939–1984) was a towering Ethiopian journalist, editor, and novelist known for fearless prose and piercing honesty. Educated in Ethiopia and abroad, he rose to become one of the country’s most respected journalists—serving as Editor-in-Chief of Addis Zemen and later holding a high editorial post within the Ministry of Information.

Oromay (an Italian word meaning "no more" or "it is finished," widely used in Asmara) was published in 1975 E.C. (1983 G.C.) during the Derg era. It offered a strikingly candid, insider portrait of the Red Star military campaign in Eritrea. Shortly after its publication, the book was banned and Bealu Girma disappeared—cementing both his martyrdom for literary freedom and the book’s legendary status.`,
        culturalImpact: 'Revered across Ethiopia as the bravest work of political fiction ever published in Amharic, admired for its journalistic precision and moral courage.',
        breakdown: [
          { title: 'The Meaning of “Oromay”', summary: 'Sets the atmosphere in 1980s Addis Ababa and Asmara. The Italian expression "Oromay" lingers over everything—a quiet warning that an era of illusions is nearing its end.' },
          { title: 'Tsegaye Hailemaryam: The Insider Journalist', summary: 'Follows Tsegaye, a principled press officer caught between official propaganda slogans and the raw truth he witnesses on the ground.' },
          { title: 'Arrival in Wartime Asmara', summary: 'Rich, atmospheric descriptions of Asmara’s palm-lined boulevards, Italian cafes, and quiet tension—capturing a beautiful city strained by prolonged conflict.' },
          { title: 'Propaganda vs. Reality on the Frontline', summary: 'Exposes the bureaucratic gap between cheerful radio broadcasts in the capital and the exhaustion, confusion, and loss felt by soldiers in the trenches.' },
          { title: 'Fiametta: Love Amidst Suspicion', summary: 'Tsegaye’s intense romance with Fiametta provides emotional warmth while highlighting how paranoia poisons even the most intimate relationships during wartime.' },
          { title: 'Corruption & Careerism Behind the Lines', summary: 'Reveals how certain officials manipulate patriotic rhetoric to advance personal ambition, silence dissent, and enrich themselves.' },
          { title: 'Voices of Ordinary People', summary: 'Gives space to waiters, mothers, journalists, and young conscripts—showing that ordinary citizens pay the heaviest price for political miscalculations.' },
          { title: 'The Moral Dilemma of the Writer', summary: 'Tsegaye wrestles with a timeless question: should a writer stay silent to survive, or speak the truth knowing the cost may be everything?' },
          { title: 'Disillusionment & Collapse of Certainty', summary: 'As the campaign stalls and betrayals multiply, the characters realize that military might alone cannot heal deep political and human wounds.' },
          { title: 'An Unfinished Farewell', summary: 'Ends with haunting restraint and defiance. In real life, Bealu Girma’s disappearance shortly after printing turned Oromay into an immortal monument to free expression.' }
        ],
        quotes: [
          { quote: '“ኦሮማይ… አበቃ፣ ተፈጸመ ማለት ነው።”', translation: '“Oromay… it means it is over, it is finished.”', context: 'The signature refrain capturing political and emotional finality.' },
          { quote: '“እውነትን ለመናገር ድፍረት ብቻ ሳይሆን ዋጋ ለመክፈል መዘጋጀት ይጠይቃል።”', translation: '“Speaking the truth requires not only courage, but the willingness to pay its price.”', context: 'Reflects the novel’s fearless journalistic ethos.' },
          { quote: '“በጦርነት ውስጥ የመጀመሪያው ሰለባ እውነት ነው።”', translation: '“In war, the very first casualty is the truth.”', context: 'A stark observation echoed throughout the Asmara chapters.' }
        ],
        uniqueElements: [
          { category: 'Title Concept', name: 'Oromay (Italian Loanword)', desc: 'Brought a regional Asmara expression into national Ethiopian political vocabulary forever.' },
          { category: 'Narrative Innovation', name: 'Docu-Fiction Journalism', desc: 'Merged real-time war reporting and authentic bureaucratic dialogue directly into a literary novel.' },
          { category: 'Iconic Place Portrait', name: '1980s Asmara', desc: 'Preserved an unforgettable snapshot of Asmara’s architecture, cafe culture, and cosmopolitan spirit.' },
          { category: 'Historical Courage', name: 'Self-Critique Inside a Regime', desc: 'Virtually unprecedented for critiquing an active military campaign from within the state apparatus itself.' }
        ]
      },
      {
        id: 'ke-admas-bashager',
        titleEn: 'Ke Admas Bashager',
        titleAm: 'ከአድማስ ባሻገር',
        author: 'Bealu Girma',
        authorAm: 'በዓሉ ግርማ',
        genres: ['Romantic Fiction', 'Philosophy'],
        firstPrinted: '1962 E.C. (1970 G.C.)',
        pages: '~240 pages',
        printedBy: 'Berhanena Selam / Classic Press',
        coverDesignedBy: 'Archive Edition',
        authorDates: '1939 – 1984 (Age 45)',
        tagline: 'Beyond the Horizon — A soulful meditation on youth, restlessness, and artistic meaning.',
        coverStyle: {
          bg: 'linear-gradient(145deg, #92400E 0%, #B45309 55%, #451A03 100%)',
          accent: '#FEF3C7',
          textColor: '#FFFBEB',
          motif: 'sun'
        },
        authorHistory: `Before writing the politically explosive Oromay, Bealu Girma introduced Ethiopian readers to a deeply introspective, modern literary voice with Ke Admas Bashager (Beyond the Horizon) in 1962 E.C. (1970 G.C.).

Written during a transformative period when Addis Ababa was rapidly modernizing, the novel captures the inner restlessness of a young generation torn between traditional expectations and the boundless possibilities of art, philosophy, and personal freedom.`,
        culturalImpact: 'Adored by university students, artists, and dreamers for generations as the quintessential Ethiopian coming-of-age and philosophical novel.',
        breakdown: [
          { title: 'Abera Worku & The Restless Spirit', summary: 'Meets Abera, a young Ethiopian man who possesses a stable career yet feels spiritually suffocated by routine and societal conformity.' },
          { title: 'Modern Addis Ababa as a Mirror', summary: 'Paints a lively portrait of 1960s/70s Addis Ababa—its bars, offices, intellectual debates, and growing divide between tradition and modernity.' },
          { title: 'The Search Beyond the Horizon', summary: 'Explores the metaphor of the "horizon" as the invisible boundary between the life we settle for and the life our soul truly desires.' },
          { title: 'Lulit: Muse & Mirror of Freedom', summary: 'Introduces Lulit, whose emotional depth and independence challenge Abera’s safe, conventional worldview.' },
          { title: 'Art vs. Material Comfort', summary: 'Examines why chasing money and titles often leaves the inner self hollow, while creative expression awakens genuine vitality.' },
          { title: 'Loneliness in a Crowded City', summary: 'A sharp psychological study of alienation—showing how one can feel completely alone even when surrounded by friends and colleagues.' },
          { title: 'Haile & The Voice of Practicality', summary: 'Contrasts Abera’s idealism with friends who embrace pragmatic, comfortable compromises in a fast-changing society.' },
          { title: 'Inner Conflict & Self-Doubt', summary: 'Abera wrestles with fear of failure, wondering whether stepping beyond the horizon is bravery or foolishness.' },
          { title: 'Moments of Quiet Epiphany', summary: 'Through music, solitude, and honest conversations, Abera discovers that freedom begins internally before it manifests externally.' },
          { title: 'Living with Purpose', summary: 'Leaves readers with an uplifting yet sobering message: true fulfillment belongs to those who dare to ask deeper questions about why they are alive.' }
        ],
        quotes: [
          { quote: '“ሰው ከአድማስ ባሻገር ያለውን ማየት ሲጀምር ነው በእውነት መኖር የሚጀምረው።”', translation: '“It is only when a person begins to look beyond the horizon that they truly begin to live.”', context: 'The philosophical heartbeat of Abera’s awakening.' },
          { quote: '“ሕይወት ዝም ብሎ መተንፈስ ሳይሆን፣ ትርጉም ፍለጋ ነው።”', translation: '“Life is not merely breathing; it is a search for meaning.”', context: 'Reflected during Abera’s late-night reflections in Addis Ababa.' }
        ],
        uniqueElements: [
          { category: 'Philosophical Theme', name: 'Urban Existentialism in Amharic', desc: 'One of the earliest Ethiopian novels to explore modern psychological alienation and self-actualization.' },
          { category: 'Metaphor', name: 'The Horizon (አድማስ)', desc: 'Elevated a simple geographic word into a beloved symbol for ambition, art, and spiritual freedom.' },
          { category: 'Voice', name: 'Crisp, Lyrical Modern Prose', desc: 'Broke away from heavy, ornate sentences in favor of intimate, conversational elegance.' }
        ]
      },
      {
        id: 'dertogada',
        titleEn: 'Dertogada',
        titleAm: 'ዴርቶጋዳ',
        author: 'Yismake Worku',
        authorAm: 'ይስማዕከ ወርቁ',
        genres: ['Mystery & Sci-Fi', 'Political'],
        firstPrinted: '2001 E.C. (2009 G.C.)',
        pages: '~374 pages',
        printedBy: 'Far East / Independent Press',
        coverDesignedBy: 'Contemporary Edition',
        authorDates: 'Born ~1980s (Active contemporary author)',
        tagline: 'A fast-paced Ethiopian techno-thriller uniting ancient wisdom with futuristic science.',
        coverStyle: {
          bg: 'linear-gradient(145deg, #0F172A 0%, #1E293B 55%, #064E3B 100%)',
          accent: '#38BDF8',
          textColor: '#E0F2FE',
          motif: 'hex'
        },
        authorHistory: `Yismake Worku sparked a massive reading revival among Ethiopian youth in the late 2000s. Writing with cinematic pacing, suspenseful cliffhangers, and bold imaginative leaps, he proved that Amharic literature could deliver world-class thrillers and science fiction.

Published in 2001 E.C. (2009 G.C.), Dertogada became a runaway bestseller, inspiring lines outside bookstores across Addis Ababa, Bahir Dar, and the diaspora, and eventually launching a hugely popular multi-book series.`,
        culturalImpact: 'Reignited a nationwide reading culture among young Ethiopians in the 21st century, proving Amharic sci-fi and mystery thrillers could dominate bestseller lists.',
        breakdown: [
          { title: 'The Mysterious Abduction & Setup', summary: 'Opens with gripping tension as an Ethiopian scientist and a web of secrets collide between Europe, the Middle East, and the Ethiopian highlands.' },
          { title: 'Introducing the Secret Underground', summary: 'Hints at a hidden scientific sanctuary inside Ethiopia where brilliant minds work in absolute secrecy for national renaissance.' },
          { title: 'Abba Jifar & Ancient Knowledge', summary: 'Weaves traditional Ethiopian monastic wisdom and historical manuscripts into cutting-edge modern physics and engineering.' },
          { title: 'Sipara & The Race Against Time', summary: 'Follows determined protagonists navigating espionage, double agents, and high-stakes chases across borders.' },
          { title: 'Science Meets Ge’ez Heritage', summary: 'Reimagines Ethiopian history not as passive nostalgia, but as a launchpad for future technological breakthroughs.' },
          { title: 'Inside the Secret Facility', summary: 'Reveals breathtaking laboratories hidden beneath Lake Tana’s monasteries and mountain cliffs—blending faith, secrecy, and innovation.' },
          { title: 'Global Espionage & Rival Powers', summary: 'Exposes international intelligence networks determined to stop developing nations from achieving scientific independence.' },
          { title: 'Betrayal & Unlikely Allies', summary: 'As masks fall, characters must decide whom they can trust when loyalty and survival hang in the balance.' },
          { title: 'The Philosophical Heart of Renaissance', summary: 'Argues that true development requires uniting ethical character, unity, and scientific curiosity.' },
          { title: 'A Cliffhanger That Launched a Movement', summary: 'Concludes with an electrifying reveal that left millions of Ethiopian readers eager for the sequel, Ramatohara.' }
        ],
        quotes: [
          { quote: '“ታሪክን ማወቅ ለመኩራራት ሳይሆን፣ ነገን ለመገንባት ነው።”', translation: '“Knowing history is not for boasting; it is for building tomorrow.”', context: 'A guiding principle behind the novel’s futuristic vision.' },
          { quote: '“ሳይንስ ያለ ሥነ-ምግባር አደገኛ ነው፤ እምነትም ያለ ዕውቀት ይደክማል።”', translation: '“Science without ethics is dangerous; faith without knowledge grows weak.”', context: 'Captures the balance explored by the story’s hidden scholars.' }
        ],
        uniqueElements: [
          { category: 'Original Term', name: 'Dertogada (ዴርቶጋዳ)', desc: 'A completely coined fictional concept representing a secret Ethiopian technological-spiritual brotherhood.' },
          { category: 'Genre Pioneer', name: 'Amharic Techno-Thriller', desc: 'Popularized espionage, submarines, secret labs, and cliffhanger pacing in mainstream Ethiopian publishing.' },
          { category: 'Imagined Setting', name: 'Hidden Sanctuaries of Lake Tana', desc: 'Turned real-world historic island monasteries into a breathtaking sci-fi backdrop.' }
        ]
      },
      {
        id: 'emegua',
        titleEn: 'Emegua',
        titleAm: 'እመጓ',
        author: 'Dr. Alemayehu Wasse Eshete',
        authorAm: 'ዶ/ር ዓለማየሁ ዋሴ እሸቴ',
        genres: ['Philosophy', 'Mystery & Sci-Fi', 'War & History'],
        firstPrinted: '2004 E.C. (2012 G.C.)',
        pages: '~400 pages',
        printedBy: 'Independent / Local Press',
        coverDesignedBy: 'Contemporary Edition',
        authorDates: 'Active contemporary author',
        tagline: 'A poetic journey uniting Ethiopian spirituality, hidden history, and universal philosophy.',
        coverStyle: {
          bg: 'linear-gradient(145deg, #312E81 0%, #1E3A8A 50%, #1B4332 100%)',
          accent: '#FBBF24',
          textColor: '#FEF3C7',
          motif: 'star'
        },
        authorHistory: `Dr. Alemayehu Wasse Eshete—a scholar, lecturer, and visionary novelist—brought a deeply contemplative and spiritually rich voice to modern Ethiopian fiction with Emegua (2004 E.C. / 2012 G.C.).

Blending travelogue, philosophical dialogue, historical mystery, and spiritual reflection, Emegua became the first book in a beloved trilogy that captivated readers seeking meaning, wonder, and renewed appreciation for Ethiopia’s ancient heritage.`,
        culturalImpact: 'Spurred widespread renewed interest in Ethiopian philosophical heritage, astronomy, sacred geography, and mindful self-discovery among contemporary readers.',
        breakdown: [
          { title: 'The Call to a Mysterious Journey', summary: 'Introduces a seeker drawn away from routine urban life toward a sacred, enigmatic destination named Emegua.' },
          { title: 'Conversations on Time & Existence', summary: 'Rich philosophical dialogues challenge modern assumptions about speed, progress, and what makes a life truly wise.' },
          { title: 'Sacred Geography of Ethiopia', summary: 'Explores ancient highlands, valleys, and monastic traditions as living libraries of forgotten insight.' },
          { title: 'The Nature of Memory & Wisdom', summary: 'Asks how civilizations lose their deepest truths—and how humility allows a new generation to rediscover them.' },
          { title: 'Science, Stars & Spiritual Order', summary: 'Harmonizes wonder at the cosmos with traditional Ethiopian poetic reflection on creation and purpose.' },
          { title: 'Encounters with Silent Masters', summary: 'Presents memorable teachers whose brief parables linger far longer than long academic lectures.' },
          { title: 'Overcoming the Ego', summary: 'Highlights the inner journey required to shed arrogance, prejudice, and distraction before truth can be understood.' },
          { title: 'Unity in Diversity', summary: 'Reflects on Ethiopia’s tapestry of cultures as a source of resilience rather than division.' },
          { title: 'Mystery of the Hidden Legacy', summary: 'Deepens the central enigma surrounding Emegua, weaving suspense seamlessly with lyrical reflection.' },
          { title: 'An Invitation to Awaken', summary: 'Closes with a serene yet powerful call for readers to live thoughtfully, kindly, and courageously in the present moment.' }
        ],
        quotes: [
          { quote: '“ጥበብ የሚጀምረው ሁሉንም አውቃለሁ ከሚለው ትዕቢት ስንወጣ ነው።”', translation: '“Wisdom begins the moment we step out of the arrogance of claiming to know everything.”', context: 'A recurring philosophical lesson inside Emegua.' },
          { quote: '“እያንዳንዱ ሰው በውስጡ ያልተነበበ ታላቅ መጽሐፍ ይዞ ይዞራል።”', translation: '“Every human being carries an unread great book within themselves.”', context: 'A favorite quote shared widely across Ethiopian social media.' }
        ],
        uniqueElements: [
          { category: 'Fictional / Mythic Concept', name: 'Emegua (እመጓ)', desc: 'A poetic emblem of sacred knowledge, inner stillness, and hidden Ethiopian wisdom.' },
          { category: 'Hybrid Genre', name: 'Philosophical Mystery Travelogue', desc: 'Gracefully blends meditative essays, vivid highland landscapes, and page-turning intrigue.' },
          { category: 'Cultural Bridge', name: 'Traditional Qene & Modern Thought', desc: 'Makes complex philosophical concepts feel warm, accessible, and deeply rooted in Ethiopian soil.' }
        ]
      }
    ];

    const GENRES = ['All', 'Romantic Fiction', 'Political', 'War & History', 'Philosophy', 'Mystery & Sci-Fi'];

    // Application State
    let activeGenre = 'All';
    let searchQuery = '';
    let selectedBook = null;
    let activeTab = 'overview';
    let activePage = 1; // 1 to 10
    let currentLang = 'am'; // Default to Amharic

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
        progressBadge.textContent = '5 / 100 መጻሕፍት';
        heroPill.innerHTML = `<span>✦</span><span>መረጃ • የደራሲው ታሪክ • የ10 ገጽ ዝርዝር ዳሰሳ • ልዩ ገጽታዎች</span>`;
        heroTitle.innerHTML = `100 ታዋቂ የኢትዮጵያ መጻሕፍትን — <span class="text-forest">ከሽፋናቸው ባሻገር ያስሱ።</span>`;
        heroSubtitle.innerHTML = `ለኢትዮጵያ ሥነ-ጽሑፍ የተዘጋጀ ዲጂታል የመጻሕፍት ማኅደር። የመጀመሪያ ህትመት ቀናትን (<em class="font-medium text-ink">yemejemriya htmet</em>)፣ የሽፋን ዲዛይነሮችን፣ ባሕላዊ ተጽዕኖዎችን እና ሙሉውን መጽሐፍ ማንበብ ሳያስፈልግ የ10 ገጽ ዋና ዋና ሐሳቦችን ያግኙ።`;
      } else {
        btn.innerHTML = `<span class="text-stone-500">አማ</span><span class="text-stone-300">|</span><span class="text-forest font-bold">EN</span>`;
        searchInput.placeholder = 'Search title, author, or theme...';
        progressBadge.textContent = '5 / 100 Classics';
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

    // =========================================================================
    // HELPER: Custom SVG / Typographic Book Cover Generator
    // =========================================================================
    function generateBookCoverHTML(book, size = 'md') {
      const isLarge = size === 'lg';
      const motifSVG = {
        cross: `<svg class="opacity-20 w-24 h-24 absolute -bottom-3 -right-3" viewBox="0 0 100 100" fill="none" stroke="${book.coverStyle.accent}" stroke-width="2.5">
                  <path d="M50 10V90M15 50H85M35 25L65 75M65 25L35 75"/>
                  <circle cx="50" cy="50" r="28"/>
                </svg>`,
        horizon: `<svg class="opacity-25 w-full h-24 absolute bottom-0 left-0" viewBox="0 0 200 80" fill="none" stroke="${book.coverStyle.accent}" stroke-width="2">
                    <path d="M0 55 Q 50 30, 100 55 T 200 55" />
                    <path d="M0 68 Q 50 45, 100 68 T 200 68" />
                    <circle cx="100" cy="36" r="14" stroke-dasharray="3 3"/>
                  </svg>`,
        sun: `<svg class="opacity-20 w-28 h-28 absolute -top-6 -right-6" viewBox="0 0 100 100" fill="none" stroke="${book.coverStyle.accent}" stroke-width="2">
                <circle cx="50" cy="50" r="22" />
                <path d="M50 8V22M50 78V92M8 50H22M78 50H92M20 20L30 30M70 70L80 80M80 20L70 30M30 70L20 80"/>
              </svg>`,
        hex: `<svg class="opacity-20 w-28 h-28 absolute bottom-2 right-2" viewBox="0 0 100 100" fill="none" stroke="${book.coverStyle.accent}" stroke-width="2">
                <polygon points="50,5 90,27 90,73 50,95 10,73 10,27"/>
                <polygon points="50,22 76,36 76,64 50,78 24,64 24,36"/>
              </svg>`,
        star: `<svg class="opacity-20 w-28 h-28 absolute top-2 right-0" viewBox="0 0 100 100" fill="none" stroke="${book.coverStyle.accent}" stroke-width="2">
                 <polygon points="50,8 61,38 92,38 67,56 76,88 50,70 24,88 33,56 8,38 39,38"/>
               </svg>`
      }[book.coverStyle.motif] || '';

      return `
        <div
          class="book-cover-shadow relative overflow-hidden rounded-xl flex flex-col justify-between select-none ${isLarge ? 'w-full max-w-[260px] h-[360px] p-6' : 'w-full h-[270px] p-5'}"
          style="background: ${book.coverStyle.bg}; color: ${book.coverStyle.textColor};"
        >
          <!-- Subtle left book spine crease -->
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

    // =========================================================================
    // RENDER: Filter Pills & Catalog Grid
    // =========================================================================
    function renderFilters() {
      const container = document.getElementById('filterBar');
      container.innerHTML = GENRES.map(genre => {
        const isActive = genre === activeGenre;
        const label = GENRE_LABELS[genre] ? GENRE_LABELS[genre][currentLang] : genre;
        return `
          <button
            onclick="setGenre('${genre}')"
            class="px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
              isActive
                ? 'bg-forest text-white border-forest shadow-sm'
                : 'bg-white text-stone-600 border-stone-200 hover:border-forest/40 hover:text-forest'
            }"
          >
            ${label}
          </button>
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
          <div class="mb-5 flex justify-center">
            ${generateBookCoverHTML(book, 'md')}
          </div>

          <div class="flex flex-wrap gap-1.5 mb-2.5">
            ${book.genres.map(g => `
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-stone-100 text-forest border border-stone-200/70">
                ${GENRE_LABELS[g]?.[currentLang] || g}
              </span>
            `).join('')}
          </div>

          <h3 class="font-bold text-xl text-ink group-hover:text-forest transition-colors leading-snug">
            ${currentLang === 'am' ? book.titleAm : book.titleEn}
          </h3>
          <p class="text-sm text-amberGold font-semibold mb-1">
            ${currentLang === 'am' ? book.titleEn : book.titleAm}
          </p>
          <p class="text-sm text-stone-600 font-medium mb-3">
            ${currentLang === 'am' ? `ደራሲ፡ ${book.authorAm}` : `by ${book.author}`}
          </p>

          <p class="text-xs text-stone-500 line-clamp-2 leading-relaxed mb-4">
            ${book.tagline}
          </p>

          <div class="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500 font-medium">
            <span>📅 ${book.firstPrinted}</span>
            <span>📄 ${book.pages}</span>
          </div>
        </article>
      `).join('');
    }

    // =========================================================================
    // DETAIL VIEW: Open, Close, Tabs & 10-Page Interactive Breakdown
    // =========================================================================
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
          <div class="shrink-0 flex justify-center w-full md:w-auto">
            ${generateBookCoverHTML(b, 'lg')}
          </div>

          <div class="flex-1 w-full">
            <div class="flex flex-wrap gap-2 mb-3">
              ${b.genres.map(g => `
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-forest/10 text-forest border border-forest/20">${g}</span>
              `).join('')}
            </div>

            <h1 class="font-serif text-3xl sm:text-4xl font-bold text-ink leading-tight">
              ${b.titleEn}
            </h1>
            <p class="font-ethiopic text-xl text-amberGold font-semibold mt-1 mb-2">${b.titleAm}</p>
            <p class="text-base text-stone-600 font-medium mb-4">
              Written by <span class="text-ink font-semibold">${b.author}</span> <span class="font-ethiopic text-sm text-stone-500">(${b.authorAm})</span>
            </p>
            <p class="text-sm text-stone-600 italic leading-relaxed mb-6 border-l-2 border-amberGold pl-3.5">
              ${b.tagline}
            </p>

            <!-- Structured Quick Facts Metadata Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div class="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80">
                <div class="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-1">${currentLang === 'am' ? 'የደራሲው ዕድሜና ዘመን' : 'Author Age & Dates'}</div>
                <div class="text-sm font-semibold text-ink">${b.authorDates}</div>
              </div>
              <div class="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80">
                <div class="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-1">${currentLang === 'am' ? 'የመጀመሪያ ህትመት (Yemejemriya Htmet)' : 'First Printed (Yemejemriya Htmet)'}</div>
                <div class="text-sm font-semibold text-ink">${b.firstPrinted}</div>
              </div>
              <div class="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80">
                <div class="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-1">${currentLang === 'am' ? 'የገጽ ብዛት' : 'Page Count'}</div>
                <div class="text-sm font-semibold text-ink">${b.pages}</div>
              </div>
              <div class="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80">
                <div class="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-1">${currentLang === 'am' ? 'አሳታሚ / ማተሚያ ቤት' : 'Printed By'}</div>
                <div class="text-sm font-semibold text-ink">${b.printedBy}</div>
              </div>
              <div class="bg-[#FAF8F5] rounded-xl p-3.5 border border-stone-200/80 sm:col-span-2">
                <div class="text-[10px] uppercase tracking-wider text-stone-500 font-semibold mb-1">${currentLang === 'am' ? 'የሽፋን ዲዛይን' : 'Cover Designed By'}</div>
                <div class="text-sm font-semibold text-ink">${b.coverDesignedBy}</div>
              </div>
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
      const buttons = document.querySelectorAll('#detailTabs .tab-btn');
      buttons.forEach(btn => {
        const tab = btn.dataset.tab;
        const isActive = tab === activeTab;
        btn.textContent = tabLabels[tab] || btn.textContent;
        btn.className = `tab-btn px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
          isActive
            ? 'bg-forest text-white shadow-sm'
            : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50 hover:text-ink'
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
              <button
                onclick="activeTab='breakdown'; renderDetailTabs(); renderTabContent();"
                class="mt-6 w-full py-3 rounded-xl bg-amberGold hover:bg-amber-600 text-white text-sm font-semibold transition shadow-sm"
              >
                Start 10-Page Deep Dive →
              </button>
            </div>
          </div>
        `;
      } else if (activeTab === 'breakdown') {
        const current = b.breakdown[activePage - 1];
        const total = b.breakdown.length;
        const pct = Math.round((activePage / total) * 100);

        container.innerHTML = `
          <div class="animate-fade-in bg-white rounded-3xl border border-stone-200/90 shadow-sm p-6 sm:p-10">
            <!-- Reader Top Meta & Progress -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <span class="text-xs font-bold uppercase tracking-widest text-amberGold">Interactive Deep-Dive Reader</span>
                <h2 class="font-serif text-2xl font-bold text-ink mt-1">Page ${activePage} of ${total}</h2>
              </div>
              <span class="text-xs font-semibold px-3 py-1 rounded-full bg-stone-100 text-stone-600 self-start sm:self-auto">
                ${pct}% Completed
              </span>
            </div>

            <!-- Progress Bar -->
            <div class="w-full h-2 rounded-full bg-stone-100 overflow-hidden mb-8">
              <div class="h-full bg-forest transition-all duration-300" style="width: ${pct}%"></div>
            </div>

            <!-- Page Content Card -->
            <div class="min-h-[200px] bg-[#FAF8F5] rounded-2xl border border-stone-200/80 p-6 sm:p-8 mb-8">
              <div class="text-xs font-semibold text-forest mb-2">Section ${activePage}</div>
              <h3 class="font-serif text-2xl sm:text-3xl font-bold text-ink mb-4">${current.title}</h3>
              <p class="text-stone-700 text-base sm:text-lg leading-relaxed">${current.summary}</p>
            </div>

            <!-- Navigation Controls -->
            <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onclick="setPage(${activePage - 1})"
                ${activePage === 1 ? 'disabled' : ''}
                class="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold text-ink hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                ← Previous Page
              </button>

              <!-- Jump to page pills -->
              <div class="flex flex-wrap justify-center gap-1.5">
                ${b.breakdown.map((_, idx) => {
                  const num = idx + 1;
                  const isCurr = num === activePage;
                  return `
                    <button
                      onclick="setPage(${num})"
                      class="w-8 h-8 rounded-lg text-xs font-bold transition ${
                        isCurr
                          ? 'bg-forest text-white shadow-sm'
                          : 'bg-stone-100 text-stone-600 hover:bg-amber-100 hover:text-amberGold'
                      }"
                    >
                      ${num}
                    </button>
                  `;
                }).join('')}
              </div>

              <button
                onclick="setPage(${activePage + 1})"
                ${activePage === total ? 'disabled' : ''}
                class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest/90 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-sm"
              >
                Next Page →
              </button>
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
                <span class="self-start px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amberGold text-[11px] font-semibold mb-3">
                  ✦ ${item.category}
                </span>
                <h3 class="font-serif text-xl font-bold text-ink mb-2">${item.name}</h3>
                <p class="text-sm text-stone-600 leading-relaxed">${item.desc}</p>
              </div>
            `).join('')}
          </div>
        `;
      }
    }

    // =========================================================================
    // INIT
    // =========================================================================
    document.getElementById('searchInput').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (selectedBook) closeBookDetail();
      renderCatalog();
    });

    renderFilters();
    renderCatalog();
  </script>
</body>
</html>
