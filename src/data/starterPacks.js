/**
 * High-quality built-in starter packs for mnmeo.
 * Includes phonetics, definitions, contextual example sentences, synonyms, mnemonics, and emojis.
 */

export const INITIAL_PACKS = [
  {
    id: 'pack-gre-01',
    title: 'GRE Power Words',
    category: 'GRE Master',
    icon: 'Brain',
    color: 'bg-amber-400 text-black border-black',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-400',
    description: 'High-frequency vocabulary essential for top GRE scores & advanced prose.',
    cards: [
      {
        id: 'gre-1',
        word: 'Ubiquitous',
        phonetic: '/juːˈbɪk.wə.təs/',
        definition: 'Present, appearing, or found everywhere at once.',
        example: 'Smartphones have become ubiquitous in modern human society.',
        synonyms: ['Omnipresent', 'Pervasive', 'Universal'],
        antonyms: ['Rare', 'Scarce'],
        mnemonic: 'Think "UBI-QUIT-ous" -> U B (you be) everywhere, quitting is not an option!',
        emoji: '🌍',
        category: 'GRE Master'
      },
      {
        id: 'gre-2',
        word: 'Ephemeral',
        phonetic: '/ɪˈfem.ər.əl/',
        definition: 'Lasting for a very short time; fleeting or transient.',
        example: 'Fame on social media can be surprisingly ephemeral.',
        synonyms: ['Transient', 'Fleeting', 'Momentary'],
        antonyms: ['Permanent', 'Enduring'],
        mnemonic: 'Think "E-FM-eral" -> FM radio station hits are short-lived trends.',
        emoji: '🌸',
        category: 'GRE Master'
      },
      {
        id: 'gre-3',
        word: 'Alacrity',
        phonetic: '/əˈlæk.rə.ti/',
        definition: 'Brisk and cheerful readiness to do something.',
        example: 'She accepted the challenging project with impressive alacrity.',
        synonyms: ['Eagerness', 'Enthusiasm', 'Promptness'],
        antonyms: ['Reluctance', 'Apathy'],
        mnemonic: 'Sounds like "At-LA-City" -> People move with eager speed in LA city!',
        emoji: '⚡',
        category: 'GRE Master'
      },
      {
        id: 'gre-4',
        word: 'Esoteric',
        phonetic: '/ˌes.əˈter.ɪk/',
        definition: 'Intended for or understood by only a small number of people with specialized knowledge.',
        example: 'Quantum physics paper contains concepts that seem esoteric to laymen.',
        synonyms: ['Abstruse', 'Arcane', 'Recondite'],
        antonyms: ['Common', 'Familiar'],
        mnemonic: 'Think "EXO-TERIC" -> Only insiders on the inner orbit understand it.',
        emoji: '🔮',
        category: 'GRE Master'
      },
      {
        id: 'gre-5',
        word: 'Magnanimous',
        phonetic: '/mæɡˈnæn.ɪ.məs/',
        definition: 'Generous or forgiving, especially toward a rival or less powerful person.',
        example: 'The champion was magnanimous in defeat, congratulating his opponent.',
        synonyms: ['Generous', 'Charitable', 'Benevolent'],
        antonyms: ['Petty', 'Vindictive'],
        mnemonic: 'Magnificent + Animal -> Big-hearted giant creature!',
        emoji: '🦁',
        category: 'GRE Master'
      },
      {
        id: 'gre-6',
        word: 'Fastidious',
        phonetic: '/fæˈstɪd.i.əs/',
        definition: 'Very attentive to and concerned about accuracy and detail; meticulous.',
        example: 'The architect was fastidious about every inch of the structural layout.',
        synonyms: ['Meticulous', 'Scrupulous', 'Painstaking'],
        antonyms: ['Careless', 'Sloppy'],
        mnemonic: 'Think "FAST-HIDEOUS" -> If it is hideous, they fix it fast because they are picky!',
        emoji: '🔍',
        category: 'GRE Master'
      },
      {
        id: 'gre-7',
        word: 'Proclivity',
        phonetic: '/prəˈklɪv.ə.ti/',
        definition: 'A tendency to choose or do something regularly; an inclination.',
        example: 'He has a strong proclivity for solving complex mathematical puzzles.',
        synonyms: ['Inclination', 'Predisposition', 'Penchant'],
        antonyms: ['Aversion', 'Disinclination'],
        mnemonic: 'Inclination + Gravity -> Leaning towards a slope!',
        emoji: '📈',
        category: 'GRE Master'
      },
      {
        id: 'gre-8',
        word: 'Equanimity',
        phonetic: '/ˌek.wəˈnɪm.ə.ti/',
        definition: 'Mental calmness, composure, and evenness of temper, especially in a difficult situation.',
        example: 'She faced the emergency with admirable equanimity and clarity.',
        synonyms: ['Composure', 'Serenity', 'Poise'],
        antonyms: ['Agitation', 'Panic'],
        mnemonic: 'Equal + Anima (Mind) -> Balanced and calm state of mind.',
        emoji: '🧘',
        category: 'GRE Master'
      }
    ]
  },
  {
    id: 'pack-tech-02',
    title: 'Tech & Dev Jargon',
    category: 'Tech & Developer',
    icon: 'Code',
    color: 'bg-sky-400 text-black border-black',
    badgeColor: 'bg-sky-100 text-sky-900 border-sky-400',
    description: 'Essential terminology for software engineers, architects, and product leads.',
    cards: [
      {
        id: 'tech-1',
        word: 'Idempotent',
        phonetic: '/ˌaɪ.dæmˈpoʊ.tənt/',
        definition: 'An operation that produces the same result no matter how many times it is executed.',
        example: 'HTTP PUT requests should be idempotent according to the REST specification.',
        synonyms: ['Repeatable', 'Invariant', 'Consistent'],
        antonyms: ['Side-effecting', 'State-changing'],
        mnemonic: 'IDEM (Same) + POTENT (Power) -> Same outcome power every single time.',
        emoji: '🔄',
        category: 'Tech & Developer'
      },
      {
        id: 'tech-2',
        word: 'Polymorphism',
        phonetic: '/ˌpɑː.liˈmɔːr.fɪ.zəm/',
        definition: 'The ability of different object types to respond to the same method call in their own way.',
        example: 'Polymorphism allows shapes to provide their own area calculation method.',
        synonyms: ['Multiformity', 'Adaptability', 'Morphing'],
        antonyms: ['Monomorphism'],
        mnemonic: 'Poly (Many) + Morph (Forms) -> One interface with many underlying forms.',
        emoji: '🦎',
        category: 'Tech & Developer'
      },
      {
        id: 'tech-3',
        word: 'Memoization',
        phonetic: '/ˌmem.oʊ.əˈzeɪ.ʃən/',
        definition: 'An optimization technique that caches function results based on input arguments.',
        example: 'Using React.memo prevents unnecessary component re-renders.',
        synonyms: ['Caching', 'Result-storing', 'Short-circuiting'],
        antonyms: ['Recomputation'],
        mnemonic: 'Write a MEMO to yourself so you don\'t recompute the math next time!',
        emoji: '⚡',
        category: 'Tech & Developer'
      },
      {
        id: 'tech-4',
        word: 'Telemetry',
        phonetic: '/təˈlem.ə.tri/',
        definition: 'The automated collection and transmission of measurements from remote sources for monitoring.',
        example: 'Application performance telemetry detected a spike in memory consumption.',
        synonyms: ['Diagnostics', 'Monitoring', 'Analytics'],
        antonyms: ['Blindness'],
        mnemonic: 'Tele (Far away) + Meter (Measure) -> Measuring app health from afar.',
        emoji: '📡',
        category: 'Tech & Developer'
      },
      {
        id: 'tech-5',
        word: 'Heuristic',
        phonetic: '/hjʊəˈrɪs.tɪk/',
        definition: 'A practical problem-solving method that is not guaranteed to be optimal but sufficient for immediate goals.',
        example: 'A star pathfinding algorithm uses a heuristic function to estimate distance.',
        synonyms: ['Rule-of-thumb', 'Shortcut', 'Approximation'],
        antonyms: ['Algorithmic proof'],
        mnemonic: 'Eureka! A smart educated shortcut to solve the puzzle.',
        emoji: '💡',
        category: 'Tech & Developer'
      },
      {
        id: 'tech-6',
        word: 'Obfuscation',
        phonetic: '/ˌɑːb.fjəˈskeɪ.ʃən/',
        definition: 'The action of making code or text obscure, unclear, or difficult to understand.',
        example: 'Minification tools perform code obfuscation to protect IP and reduce file size.',
        synonyms: ['Garbling', 'Scrambling', 'Masking'],
        antonyms: ['Clarification', 'Decryption'],
        mnemonic: 'Ob-Fuscate -> Obscure the function state so hackers get confused.',
        emoji: '🕶️',
        category: 'Tech & Developer'
      }
    ]
  },
  {
    id: 'pack-spanish-03',
    title: 'Casual Spanish Slang',
    category: 'Spanish Slang',
    icon: 'Flame',
    color: 'bg-rose-400 text-black border-black',
    badgeColor: 'bg-rose-100 text-rose-900 border-rose-400',
    description: 'Vibrant, authentic Spanish slang and everyday expressions for native fluency.',
    cards: [
      {
        id: 'sp-1',
        word: 'Chévere',
        phonetic: '/ˈtʃe.be.ɾe/',
        definition: 'Cool, awesome, great, or fantastic.',
        example: '¡La fiesta de anoche estuvo súper chévere!',
        synonyms: ['Genial', 'Guay', 'Bacano'],
        antonyms: ['Aburrido', 'Malo'],
        mnemonic: 'Sounds like "Chevy" car -> Cruising in a Chevy is super cool!',
        emoji: '😎',
        category: 'Spanish Slang'
      },
      {
        id: 'sp-2',
        word: 'Sobremesa',
        phonetic: '/so.βɾeˈme.sa/',
        definition: 'The relaxed time spent lingering around the table engaged in conversation after a meal.',
        example: 'Disfrutamos de una larga sobremesa hablando de viajes.',
        synonyms: ['Gathering', 'Post-meal talk'],
        antonyms: ['Rushing off'],
        mnemonic: 'Sobre (Over) + Mesa (Table) -> Staying over the dinner table talking.',
        emoji: '☕',
        category: 'Spanish Slang'
      },
      {
        id: 'sp-3',
        word: 'Buena Onda',
        phonetic: '/ˈbwe.na ˈon.da/',
        definition: 'Good vibes, positive energy, or a friendly person.',
        example: 'El nuevo profesor es muy buena onda con todos los estudiantes.',
        synonyms: ['Simpático', 'Agradable'],
        antonyms: ['Mala onda'],
        mnemonic: 'Buena (Good) + Onda (Wave) -> Riding a good energy wave!',
        emoji: '🌊',
        category: 'Spanish Slang'
      },
      {
        id: 'sp-4',
        word: 'Chambear',
        phonetic: '/tʃam.beˈaɾ/',
        definition: 'To work hard or hustle at one\'s job.',
        example: 'Tengo que ir a chambear temprano mañana.',
        synonyms: ['Trabajar', 'Hustle'],
        antonyms: ['Vaguear'],
        mnemonic: 'Chambear -> Work chamber -> Stepping into the work chamber to hustle!',
        emoji: '💼',
        category: 'Spanish Slang'
      },
      {
        id: 'sp-5',
        word: 'Ojalá',
        phonetic: '/o.xaˈla/',
        definition: 'I hope / Would to God / God willing.',
        example: '¡Ojalá tengamos buen tiempo durante el fin de semana!',
        synonyms: ['Hopefully', 'God willing'],
        antonyms: ['Never'],
        mnemonic: 'Oh + Allah -> Historical origin expressing deep hope.',
        emoji: '🤞',
        category: 'Spanish Slang'
      }
    ]
  },
  {
    id: 'pack-cyber-04',
    title: 'Cyberpunk & Future Sci-Fi',
    category: 'Cyberpunk Sci-Fi',
    icon: 'Zap',
    color: 'bg-fuchsia-400 text-black border-black',
    badgeColor: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-400',
    description: 'High-tech dystopian and sci-fi vocabulary from speculative futures.',
    cards: [
      {
        id: 'cy-1',
        word: 'Singularity',
        phonetic: '/ˌsɪŋ.ɡjəˈlær.ə.ti/',
        definition: 'A hypothetical point in time when AI growth becomes uncontrollable and irreversible.',
        example: 'Futurists speculate that the technological singularity may occur within this century.',
        synonyms: ['AI Takeover', 'Inflection Point', 'Nexus'],
        antonyms: ['Stagnation'],
        mnemonic: 'Single point where human & machine intelligence merge into one.',
        emoji: '🤖',
        category: 'Cyberpunk Sci-Fi'
      },
      {
        id: 'cy-2',
        word: 'Neural Augmentation',
        phonetic: '/ˈnʊr.əl ˌɑːɡ.menˈteɪ.ʃən/',
        definition: 'Surgically or cybernetically enhancing human brain cognitive/physical capabilities.',
        example: 'The cybernetic operative activated neural augmentation for lightning-fast reflexes.',
        synonyms: ['Bio-hack', 'Cybernetic Upgrade'],
        antonyms: ['Degeneration'],
        mnemonic: 'Neural (Brain) + Augment (Increase) -> Brain boost upgrade!',
        emoji: '🧠',
        category: 'Cyberpunk Sci-Fi'
      },
      {
        id: 'cy-3',
        word: 'Dystopia',
        phonetic: '/dɪsˈtoʊ.pi.ə/',
        definition: 'An imagined state or society in which there is great suffering or injustice.',
        example: 'Neon neon lights lit up the rainy streets of the futuristic megacity dystopia.',
        synonyms: ['Anti-utopia', 'Totalitarian State'],
        antonyms: ['Utopia', 'Paradise'],
        mnemonic: 'Dys (Bad) + Topia (Place) -> Bad dark futuristic place.',
        emoji: '🏙️',
        category: 'Cyberpunk Sci-Fi'
      }
    ]
  },
  {
    id: 'pack-biz-05',
    title: 'Business & Executive Elite',
    category: 'Business & Finance',
    icon: 'TrendingUp',
    color: 'bg-emerald-400 text-black border-black',
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-400',
    description: 'Strategic boardroom vocabulary, finance idioms, and executive jargon.',
    cards: [
      {
        id: 'bz-1',
        word: 'Arbitrage',
        phonetic: '/ˈɑːr.bə.trɑːʒ/',
        definition: 'Simultaneous purchase and sale of an asset in different markets to profit from price differences.',
        example: 'Algorithmic traders execute currency arbitrage in fractions of a millisecond.',
        synonyms: ['Market-exploitation', 'Price-hedging'],
        antonyms: ['Buy-and-hold'],
        mnemonic: 'Arbitrary + Trade -> Trading across two markets for guaranteed profit!',
        emoji: '⚖️',
        category: 'Business & Finance'
      },
      {
        id: 'bz-2',
        word: 'Synergy',
        phonetic: '/ˈsɪn.ɚ.dʒi/',
        definition: 'The interaction or cooperation of two elements to produce a combined effect greater than the sum.',
        example: 'The merger created operational synergy across logistics and marketing divisions.',
        synonyms: ['Symbiosis', 'Cooperation', 'Union'],
        antonyms: ['Antagonism', 'Friction'],
        mnemonic: 'Syn (Together) + Energy -> Combined energy creates exponential results.',
        emoji: '🤝',
        category: 'Business & Finance'
      },
      {
        id: 'bz-3',
        word: 'Fiduciary',
        phonetic: '/fɪˈduː.ʃi.er.i/',
        definition: 'Involving trust, especially regarding the relationship between a trustee and beneficiary.',
        example: 'Investment managers hold a fiduciary duty to act solely in their clients\' best interests.',
        synonyms: ['Trustee', 'Custodian', 'Guardian'],
        antonyms: ['Beneficiary'],
        mnemonic: 'Fidelity + Trust -> Sacred obligation to handle money faithfully.',
        emoji: '🏛️',
        category: 'Business & Finance'
      }
    ]
  }
];
