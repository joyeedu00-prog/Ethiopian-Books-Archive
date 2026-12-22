// =========================================================================
// BOOKS DATABASE: Add, edit, or delete books here without touching the UI!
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
