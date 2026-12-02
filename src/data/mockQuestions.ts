import type { Flashcard, MainsPrompt, MockQuestion } from '../types';

export const STATIC_MOCK_QUESTIONS: MockQuestion[] = [
  // --- MODERN HISTORY (Spectrum) ---
  {
    id: 'mh-1',
    subject: 'Modern History',
    bookId: 'spectrum-modern-history',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'statement',
    stem: 'Consider the following statements regarding the Government of India Act, 1935:',
    statements: [
      '1. It abolished dyarchy in the provinces and introduced provincial autonomy.',
      '2. It provided for the establishment of a Federal Court and a Reserve Bank of India.',
      '3. The All-India Federation proposed under the Act came into operation in 1937.',
    ],
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
    correctIndex: 0,
    explanation:
      'Statements 1 and 2 are correct. Statement 3 is incorrect because the proposed All-India Federation never came into existence as the Princely States did not join.',
    sourceTag: 'Spectrum • Ch. Constitutional Acts',
  },
  {
    id: 'mh-2',
    subject: 'Modern History',
    bookId: 'spectrum-modern-history',
    paper: 'Prelims',
    difficulty: 'Easy',
    type: 'single',
    stem: 'Which Indian ruler was the first to enter into Lord Wellesley’s Subsidiary Alliance system in 1798?',
    options: ['Tipu Sultan of Mysore', 'Nizam of Hyderabad', 'Peshwa Baji Rao II', 'Nawab of Awadh'],
    correctIndex: 1,
    explanation:
      'Nizam Ali Khan (Asaf Jah II) of Hyderabad signed the first Subsidiary Alliance treaty with the British East India Company in September 1798.',
    sourceTag: 'Spectrum • British Expansion',
  },
  {
    id: 'mh-3',
    subject: 'Modern History',
    bookId: 'spectrum-modern-history',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'single',
    stem: 'In the context of the 1932 Poona Pact, which statement is accurate?',
    options: [
      'Separate electorates for Depressed Classes were expanded across all provinces.',
      'Reserved seats for Depressed Classes in provincial legislatures were increased from 71 to 147 within a joint electorate.',
      'Dr. B.R. Ambedkar accepted the Communal Award unchanged.',
      'Gandhi withdrew the Civil Disobedience Movement immediately upon signing.',
    ],
    correctIndex: 1,
    explanation:
      'The Poona Pact (Sep 1932) abandoned separate electorates in favour of joint electorates while raising reserved seats for Depressed Classes from 71 to 147 (and 18% in Central Legislature).',
    sourceTag: 'Spectrum • Gandhian Era',
  },

  // --- ANCIENT, MEDIEVAL & ART/CULTURE (TN Class 11 + NCERT Fine Arts) ---
  {
    id: 'anc-1',
    subject: 'Ancient, Medieval & Culture',
    bookId: 'tn-history-ncert-art',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'statement',
    stem: 'With reference to Indian temple architecture (NCERT Fine Arts), consider the following:',
    statements: [
      '1. Nagara temples typically stand on a high stone platform without elaborate boundary walls or gateways.',
      '2. Dravida temples feature a stepped pyramidal tower called Vimana and prominent entrance Gopurams.',
      '3. Vesara style represents a hybrid of Nagara and Dravida traditions seen in Chalukyan and Hoysala monuments.',
    ],
    options: ['1 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
    correctIndex: 3,
    explanation:
      'All three statements accurately distinguish Nagara (North), Dravida (South), and Vesara (Deccan/Karnataka) temple idioms.',
    sourceTag: 'Class 11 Fine Arts NCERT',
  },
  {
    id: 'anc-2',
    subject: 'Ancient, Medieval & Culture',
    bookId: 'tn-history-ncert-art',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'single',
    stem: 'The famous Uttaramerur inscriptions belonging to the reign of Chola King Parantaka I primarily document:',
    options: [
      'Maritime expeditions to Srivijaya',
      'Qualifications and Kudavolai pot-ticket elections for village Sabhas',
      'Guild regulations of Manigramam merchants',
      'Land grants to Buddhist viharas at Nagapattinam',
    ],
    correctIndex: 1,
    explanation:
      'The 10th-century Uttaramerur inscriptions detail the democratic Kudavolai system, eligibility criteria, committees (Variyams), and anti-corruption disqualifications in Chola village self-governance.',
    sourceTag: 'TN Class 11 History • Imperial Cholas',
  },
  {
    id: 'anc-3',
    subject: 'Ancient, Medieval & Culture',
    bookId: 'tn-history-ncert-art',
    paper: 'Prelims',
    difficulty: 'Easy',
    type: 'single',
    stem: 'Which Harappan site in Gujarat is uniquely renowned for its three-tier town planning (Citadel, Middle Town, Lower Town) and rock-cut water conservation reservoirs?',
    options: ['Lothal', 'Dholavira', 'Kalibangan', 'Banawali'],
    correctIndex: 1,
    explanation:
      'Dholavira (Rann of Kutch, UNESCO World Heritage Site) has a distinctive 3-part urban layout, stone architecture, and monumental water reservoirs.',
    sourceTag: 'TN Class 11 History • IVC',
  },

  // --- GEOGRAPHY (NCERT 11 & 12 + Atlas) ---
  {
    id: 'geo-1',
    subject: 'Geography',
    bookId: 'ncert-geography-4books',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'statement',
    stem: 'Consider the following Peninsular rivers of India:',
    statements: [
      '1. Narmada and Tapi flow westward through rift valleys and form estuaries.',
      '2. Godavari’s major tributaries include Pranahita, Indravati, and Manjira.',
      '3. All East-flowing Peninsular rivers originate exclusively in the Eastern Ghats.',
    ],
    options: ['1 and 2 only', '2 and 3 only', '1 only', '1, 2 and 3'],
    correctIndex: 0,
    explanation:
      'Statements 1 and 2 are correct. Statement 3 is false because major East-flowing rivers (Godavari, Krishna, Cauvery) originate in the Western Ghats.',
    sourceTag: 'NCERT Class 11 India Physical',
  },
  {
    id: 'geo-2',
    subject: 'Geography',
    bookId: 'ncert-geography-4books',
    paper: 'Prelims',
    difficulty: 'Tough',
    type: 'single',
    stem: 'Which of the following conditions is NOT favourable for the formation and intensification of tropical cyclones?',
    options: [
      'Large sea surface with temperature higher than 27°C',
      'Presence of sufficient Coriolis force',
      'Strong vertical wind shear between upper and lower troposphere',
      'Pre-existing weak low-pressure area',
    ],
    correctIndex: 2,
    explanation:
      'Tropical cyclones require LOW (weak) vertical wind shear so that the warm core vertical column is not torn apart.',
    sourceTag: 'NCERT Class 11 Physical Geography',
  },
  {
    id: 'geo-3',
    subject: 'Geography',
    bookId: 'ncert-geography-4books',
    paper: 'Prelims',
    difficulty: 'Easy',
    type: 'single',
    stem: 'In India, the Black Cotton Soil (Regur) covering large parts of the Deccan Plateau develops primarily from:',
    options: [
      'Weathering of ancient crystalline granites',
      'Deccan Trap basaltic lava rocks',
      'Alluvial river deposition',
      'Intense leaching under tropical evergreen rain',
    ],
    correctIndex: 1,
    explanation:
      'Black Regur soil originates from Cretaceous Deccan Trap volcanic basalt and exhibits high moisture retention and self-ploughing cracks.',
    sourceTag: 'NCERT Class 11 • Soils',
  },

  // --- POLITY (Laxmikanth) ---
  {
    id: 'pol-1',
    subject: 'Polity & Governance',
    bookId: 'laxmikanth-polity',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'statement',
    stem: 'With reference to a Money Bill under Article 110 of the Constitution, consider the following statements:',
    statements: [
      '1. It can be introduced only in the Lok Sabha with the prior recommendation of the President.',
      '2. Rajya Sabha can amend a Money Bill by a two-thirds majority within 14 days.',
      '3. There is no provision for a joint sitting of both Houses under Article 108 for a Money Bill.',
    ],
    options: ['1 and 2 only', '1 and 3 only', '2 and 3 only', '1, 2 and 3'],
    correctIndex: 1,
    explanation:
      'Statement 2 is wrong: Rajya Sabha can neither reject nor amend a Money Bill; it can only return it with non-binding recommendations within 14 days.',
    sourceTag: 'Laxmikanth • Parliament',
  },
  {
    id: 'pol-2',
    subject: 'Polity & Governance',
    bookId: 'laxmikanth-polity',
    paper: 'Prelims',
    difficulty: 'Easy',
    type: 'single',
    stem: 'Which Fundamental Rights can NEVER be suspended even during a National Emergency proclaimed on grounds of war or external aggression?',
    options: ['Articles 14 and 19', 'Articles 20 and 21', 'Articles 21 and 25', 'Articles 19 and 32'],
    correctIndex: 1,
    explanation:
      'Under Article 359 as amended by the 44th Constitutional Amendment Act (1978), the enforcement of Articles 20 and 21 cannot be suspended during an Emergency.',
    sourceTag: 'Laxmikanth • Emergency Provisions',
  },
  {
    id: 'pol-3',
    subject: 'Polity & Governance',
    bookId: 'laxmikanth-polity',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'single',
    stem: 'Article 371D, which makes special provisions with respect to the State of Andhra Pradesh and Telangana in public employment and education, was inserted by which Constitutional Amendment?',
    options: ['24th Amendment Act, 1971', '32nd Amendment Act, 1973', '42nd Amendment Act, 1976', '52nd Amendment Act, 1985'],
    correctIndex: 1,
    explanation:
      'Following the Six-Point Formula (1973), Parliament enacted the 32nd Constitutional Amendment Act, 1973 inserting Articles 371D and 371E.',
    sourceTag: 'Laxmikanth • Special Provisions & Paper VI',
  },

  // --- INDIAN SOCIETY (Sociology NCERTs) ---
  {
    id: 'soc-1',
    subject: 'Indian Society',
    bookId: 'ncert-sociology-society',
    paper: 'Paper III (Society & Polity)',
    difficulty: 'Moderate',
    type: 'single',
    stem: 'Sociologist M.N. Srinivas coined the concept of "Sanskritization" to describe:',
    options: [
      'A purely religious conversion movement during the medieval period',
      'A process whereby a lower caste or tribe emulates the rituals and practices of a higher/dominant caste to seek upward positional mobility',
      'The state-sponsored promotion of classical Sanskrit in modern schools',
      'Urban migration breaking down traditional joint family ties',
    ],
    correctIndex: 1,
    explanation:
      'M.N. Srinivas defined Sanskritization as positional (cultural) change within the caste hierarchy without structural transformation of the caste system itself.',
    sourceTag: 'NCERT Class 12 Sociology',
  },

  // --- INDIAN ECONOMY (Vivek Singh + Budget) ---
  {
    id: 'eco-1',
    subject: 'Indian Economy',
    bookId: 'vivek-singh-economy',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'statement',
    stem: 'Consider the following statements regarding RBI’s Monetary Policy tools:',
    statements: [
      '1. The Standing Deposit Facility (SDF) allows RBI to absorb excess liquidity from banks without providing government securities as collateral.',
      '2. An increase in the Repo Rate normally tightens market liquidity and helps moderate demand-pull inflation.',
      '3. Primary Deficit equals Fiscal Deficit plus Interest Payments.',
    ],
    options: ['1 and 2 only', '2 and 3 only', '1 only', '1, 2 and 3'],
    correctIndex: 0,
    explanation:
      'Statements 1 and 2 are correct. Statement 3 is wrong: Primary Deficit = Fiscal Deficit MINUS Interest Payments.',
    sourceTag: 'Vivek Singh • Money & Fiscal Policy',
  },
  {
    id: 'eco-2',
    subject: 'Indian Economy',
    bookId: 'vivek-singh-economy',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'single',
    stem: 'If the Real Effective Exchange Rate (REER) of the Indian Rupee appreciates sharply over a period, what is its standard macroeconomic implication?',
    options: [
      'Indian exports become more price-competitive globally.',
      'Indian exports become costlier and less competitive while imports become relatively cheaper.',
      'Domestic inflation automatically surges.',
      'Current Account Surplus is guaranteed.',
    ],
    correctIndex: 1,
    explanation:
      'An appreciating REER reflects higher domestic price/currency strength relative to trading partners, making exports less competitive and imports cheaper.',
    sourceTag: 'Vivek Singh • External Sector',
  },

  // --- ENVIRONMENT (Shankar IAS) ---
  {
    id: 'env-1',
    subject: 'Environment & Ecology',
    bookId: 'shankar-environment',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'statement',
    stem: 'With reference to the National Green Tribunal (NGT) Act, 2010, consider the following statements:',
    statements: [
      '1. NGT is mandated to endeavour to dispose of applications within 6 months of filing.',
      '2. NGT exercises jurisdiction over the Wildlife (Protection) Act, 1972 and the Indian Forest Act, 1927.',
      '3. NGT is guided by the principles of natural justice rather than being strictly bound by the Code of Civil Procedure, 1908.',
    ],
    options: ['1 and 3 only', '1 and 2 only', '2 and 3 only', '1, 2 and 3'],
    correctIndex: 0,
    explanation:
      'Statement 2 is a classic UPSC/TSPSC trap: Wildlife Protection Act 1972 and Indian Forest Act 1927 are OUTSIDE NGT’s Schedule I jurisdiction (it covers Water Act, Air Act, EPA 1986, FCA 1980, Biological Diversity Act 2002, etc.).',
    sourceTag: 'Shankar IAS • Environmental Acts',
  },
  {
    id: 'env-2',
    subject: 'Environment & Ecology',
    bookId: 'shankar-environment',
    paper: 'Prelims',
    difficulty: 'Easy',
    type: 'single',
    stem: 'The Kigali Amendment (2016) to the Montreal Protocol specifically targets the phase-down of which group of substances?',
    options: [
      'Chlorofluorocarbons (CFCs)',
      'Hydrofluorocarbons (HFCs)',
      'Perfluorocarbons (PFCs)',
      'Sulphur Hexafluoride (SF6)',
    ],
    correctIndex: 1,
    explanation:
      'HFCs do not deplete ozone, so they replaced CFCs/HCFCs, but they possess high Global Warming Potential; Kigali Amendment phases down HFCs.',
    sourceTag: 'Shankar IAS • Climate Conventions',
  },

  // --- SCIENCE & TECH (Ravi P. Agrahari) ---
  {
    id: 'sci-1',
    subject: 'Science & Technology',
    bookId: 'agrahari-scitech',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'statement',
    stem: 'Consider the following statements regarding ISRO missions & launch vehicles:',
    statements: [
      '1. Aditya-L1 is positioned in a halo orbit around the Sun-Earth Lagrange point L1, roughly 1.5 million km from Earth.',
      '2. PSLV uses a four-stage propulsion system alternating between solid and liquid stages.',
      '3. NavIC constellation provides coverage exclusively within India’s political borders with zero extension beyond.',
    ],
    options: ['1 and 2 only', '2 and 3 only', '1 only', '1, 2 and 3'],
    correctIndex: 0,
    explanation:
      'Statements 1 and 2 are true. NavIC covers India plus a primary service area extending ~1,500 km beyond Indian borders.',
    sourceTag: 'Agrahari • Space Tech',
  },
  {
    id: 'sci-2',
    subject: 'Science & Technology',
    bookId: 'agrahari-scitech',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'single',
    stem: 'In India’s Three-Stage Nuclear Power Programme formulated by Homi J. Bhabha, the third stage Advanced Heavy Water Reactor (AHWR) is designed primarily to utilize:',
    options: [
      'Enriched Uranium-235 directly',
      'Thorium-232 bred into fissile Uranium-233',
      'Deuterium-Tritium magnetic fusion',
      'Heavy water moderated natural uranium only',
    ],
    correctIndex: 1,
    explanation:
      'Stage 1 (PHWR) produces Pu-239; Stage 2 (Fast Breeder Reactor) breeds U-233 from Thorium-232; Stage 3 utilizes self-sustaining Th-232 / U-233 cycles.',
    sourceTag: 'Agrahari • Nuclear Energy',
  },

  // --- TELANGANA HISTORY & CULTURE (Telugu Akademi + V. Prakash) ---
  {
    id: 'tsh-1',
    subject: 'Telangana History & Culture',
    bookId: 'ts-history-telugu-akademi',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'statement',
    stem: 'With reference to Kakatiya rule in Telangana, consider the following statements:',
    statements: [
      '1. Ramappa Temple at Palampet (Mulugu district) uses lightweight floating bricks in its shikharam and sandbox foundation technology.',
      '2. Ganapatideva issued the Motupalli Abhaya Shasana to protect and promote foreign maritime trade.',
      '3. Jayapa Senani authored Nritta Ratnavali documenting the warrior dance Perini Sivatandavam.',
    ],
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
    correctIndex: 3,
    explanation:
      'All three statements are classic Telugu Akademi & V. Prakash high-yield facts about the Kakatiya era.',
    sourceTag: 'Telugu Akademi • TS History',
  },
  {
    id: 'tsh-2',
    subject: 'Telangana History & Culture',
    bookId: 'ts-history-telugu-akademi',
    paper: 'Prelims',
    difficulty: 'Easy',
    type: 'single',
    stem: 'Which early archaeological site in Telangana yielded pre-Satavahana coins of rulers like Gobhadra and Samigopa alongside Satavahana Simuka coins?',
    options: ['Phanigiri', 'Kotilingala', 'Nelakondapalli', 'Vemulawada'],
    correctIndex: 1,
    explanation:
      'Kotilingala (on the banks of the Godavari in Jagtial/erstwhile Karimnagar) revealed pre-Satavahana and early Simuka coins.',
    sourceTag: 'Telugu Akademi • Early Telangana',
  },
  {
    id: 'tsh-3',
    subject: 'Telangana History & Culture',
    bookId: 'ts-history-telugu-akademi',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'single',
    stem: 'Which Asaf Jahi Diwan abolished the revenue-farming (Ijara) system, introduced Zila-bandi (district divisions), and established the Hali Sicca currency mint?',
    options: ['Mir Alam', 'Salar Jung I (Turab Ali Khan)', 'Kishen Pershad', 'Madanna'],
    correctIndex: 1,
    explanation:
      'Sir Salar Jung I (Diwan 1853–1883) transformed Hyderabad State administration through Zila-bandi, Hali Sicca currency reform, direct revenue collection, and modern courts.',
    sourceTag: 'Telugu Akademi • Asaf Jahis',
  },

  // --- TELANGANA GEOGRAPHY (Telugu Akademi) ---
  {
    id: 'tsg-1',
    subject: 'Telangana Geography',
    bookId: 'ts-geography-telugu-akademi',
    paper: 'Prelims',
    difficulty: 'Easy',
    type: 'single',
    stem: 'At which sacred confluence (Triveni Sangamam) does the Godavari River enter Telangana and meet the Manjira and Haridra rivers?',
    options: ['Kaleshwaram', 'Kandakurthy', 'Basara', 'Bhadrachalam'],
    correctIndex: 1,
    explanation:
      'Godavari enters Telangana at Kandakurthy (Nizamabad district), where Manjira and Haridra join it; Pranahita meets Godavari further downstream at Kaleshwaram.',
    sourceTag: 'Telugu Akademi • TS Geography',
  },
  {
    id: 'tsg-2',
    subject: 'Telangana Geography',
    bookId: 'ts-geography-telugu-akademi',
    paper: 'Prelims',
    difficulty: 'Moderate',
    type: 'single',
    stem: 'Which Tiger Reserve in Telangana lies along the Nallamala Hill ranges across Nagarkurnool and Nalgonda districts?',
    options: ['Kawal Tiger Reserve', 'Amrabad Tiger Reserve', 'Kinnerasani Sanctuary', 'Eturnagaram Sanctuary'],
    correctIndex: 1,
    explanation:
      'Amrabad Tiger Reserve lies in the Nallamala forest hills of Nagarkurnool & Nalgonda (Kawal is in Mancherial/Adilabad in northern Telangana).',
    sourceTag: 'Telugu Akademi • TS Forests & Rivers',
  },

  // --- TELANGANA ECONOMY (Telugu Akademi + Socio-Economic Outlook) ---
  {
    id: 'tse-1',
    subject: 'Telangana Economy & Policies',
    bookId: 'ts-economy-socio-outlook',
    paper: 'Paper IV (Economy & Dev)',
    difficulty: 'Moderate',
    type: 'statement',
    stem: 'According to the Telangana Socio-Economic Outlook framework, consider the following structural features of Telangana’s economy:',
    statements: [
      '1. The Services sector consistently accounts for the largest share (>60%) of Telangana’s Gross State Value Added (GSVA).',
      '2. TS-iPASS mandates time-bound industrial clearances (within 15 days for mega projects) backed by self-certification.',
      '3. Telangana depends predominantly on Central devolution rather than State Own Tax Revenue for its tax receipts.',
    ],
    options: ['1 and 2 only', '2 and 3 only', '1 only', '1, 2 and 3'],
    correctIndex: 0,
    explanation:
      'Statements 1 and 2 are accurate. Statement 3 is incorrect: Telangana’s Own Tax Revenue (SGST, Excise, Stamps & Registration, Sales Tax) dominates its tax base (~75%+).',
    sourceTag: 'TS Socio-Economic Outlook • Paper IV',
  },
  {
    id: 'tse-2',
    subject: 'Telangana Economy & Policies',
    bookId: 'ts-economy-socio-outlook',
    paper: 'Prelims',
    difficulty: 'Easy',
    type: 'single',
    stem: 'Where is the Kakatiya Mega Textile Park (India’s integrated Fibre-to-Fabric textile hub in Telangana) located?',
    options: ['Sircilla', 'Warangal', 'Gadwal', 'Nalgonda'],
    correctIndex: 1,
    explanation:
      'The Kakatiya Mega Textile Park (KMTP) is established near Warangal (Shayampet/Chintapally) to promote large-scale textile & apparel exports.',
    sourceTag: 'Telugu Akademi • TS Economy',
  },

  // --- TELANGANA MOVEMENT (Paper VI - Telugu Akademi + V. Prakash) ---
  {
    id: 'tsm-1',
    subject: 'Telangana Movement (Paper VI)',
    bookId: 'ts-movement-paper6',
    paper: 'Paper VI (Telangana Movement)',
    difficulty: 'Moderate',
    type: 'statement',
    stem: 'With reference to the Gentlemen’s Agreement signed on February 20, 1956, consider the following statements:',
    statements: [
      '1. It provided for the establishment of a Telangana Regional Committee in the Legislature.',
      '2. It stipulated that if the Chief Minister was from Andhra, the Deputy Chief Minister should be from Telangana (and vice versa).',
      '3. It permanently abolished Mulki Rules for subordinate services in Telangana.',
    ],
    options: ['1 and 2 only', '2 and 3 only', '1 only', '1, 2 and 3'],
    correctIndex: 0,
    explanation:
      'Statement 3 is false: Clause 7 of the Gentlemen’s Agreement explicitly REQUIRED continuation of Mulki rules (12 years residence qualification) for recruitment in Telangana.',
    sourceTag: 'Telugu Akademi & V. Prakash • Paper VI',
  },
  {
    id: 'tsm-2',
    subject: 'Telangana Movement (Paper VI)',
    bookId: 'ts-movement-paper6',
    paper: 'Paper VI (Telangana Movement)',
    difficulty: 'Moderate',
    type: 'single',
    stem: 'Which committee was constituted in 2001 to examine violations of the 1975 Presidential Order and G.O.Ms.No. 610 in Telangana public employment?',
    options: [
      'Bhargava Committee',
      'Wanchu Committee',
      'Girglani Commission (J.M. Girglani)',
      'Kumar Lalit Committee',
    ],
    correctIndex: 2,
    explanation:
      'The J.M. Girglani One-Man Commission (2001–2004) documented systematic violations across 18 categories of Presidential Order 1975 and G.O. 610 in Telangana.',
    sourceTag: 'V. Prakash • Phase II',
  },
  {
    id: 'tsm-3',
    subject: 'Telangana Movement (Paper VI)',
    bookId: 'ts-movement-paper6',
    paper: 'Paper VI (Telangana Movement)',
    difficulty: 'Moderate',
    type: 'single',
    stem: 'In the Andhra Pradesh Reorganisation Act, 2014, which Schedule lists the State Institutions & Training Centres (like Telugu Akademi, TSPSC, Dr. MCR HRD Institute) to be divided/shared between the two successor states?',
    options: ['Schedule VIII', 'Schedule IX', 'Schedule X', 'Schedule XI'],
    correctIndex: 2,
    explanation:
      'Schedule IX deals with Public Sector Undertakings/Corporations (e.g., Singareni, APSRTC); Schedule X deals with State Educational/Training Institutions (like Telugu Akademi, MCR HRD); Schedule XI deals with River Water Boards.',
    sourceTag: 'Telugu Akademi • Paper VI Act 2014',
  },
];

export const MAINS_PROMPTS: MainsPrompt[] = [
  {
    id: 'mains-p1-essay',
    paper: 'Paper I (Essay)',
    marks: 50,
    durationMin: 45,
    sourceBook: 'The Hindu / Indian Express Editorials + Socio-Economic Outlook',
    question:
      'Growth without Equity is fragile; Welfare without Productivity is unsustainable. Discuss India’s and Telangana’s development trajectory in balancing capital creation with social guarantees.',
    modelStructure: {
      intro:
        'Open with Amartya Sen’s capability approach vs Kuznets curve; state thesis that durable human development requires a dual engine of Capex-led jobs + targeted social safety nets.',
      bodyPoints: [
        'Political-Administrative Dimension: Fiscal federalism, FRBM limits, and off-budget borrowings.',
        'Economic Dimension: Union Budget Capex multiplier (~2.4x) vs revenue-heavy subsidies; Services-led GSDP in Telangana (IT/Pharma) vs rural productivity.',
        'Social Dimension: Women SHGs (SERP), education/skilling gaps, and multidimensional poverty reduction.',
        'Global Comparison: East Asian manufacturing + human capital model vs premature welfare populism.',
      ],
      telanganaOrDataLink:
        'Cite Telangana Socio-Economic Outlook: Services >60% GSVA, strong Own Tax Revenue (~75%), Rythu welfare & TS-iPASS industrial growth juxtaposed with regional district disparities.',
      conclusion:
        'Synthesize "Productive Welfare" (health, skilling, irrigation, micro-credit) as an investment that converts beneficiaries into taxpayers.',
    },
  },
  {
    id: 'mains-p2-history',
    paper: 'Paper II (History & Geography)',
    marks: 10,
    durationMin: 12,
    sourceBook: 'Telugu Akademi TS History + V. Prakash',
    question:
      'Analyze the architectural and agrarian innovations of the Kakatiya dynasty and explain their contemporary relevance in Telangana.',
    modelStructure: {
      intro:
        'Situate Kakatiyas (11th–14th CE) as architects of Telangana’s regional identity integrating Warangal, irrigation engineering, and Vesara-Kakatiya temple artistry.',
      bodyPoints: [
        'Agrarian Engineering: Chain-link tanks (Golusu Kattu Cheruvulu — Ramappa, Pakhal, Laknavaram) harnessing undulating Deccan granite slopes.',
        'Architecture: Sandbox foundation, floating bricks, star-shaped Trikuta shrines (Thousand Pillar & UNESCO Ramappa Temple).',
        'Administrative & Trade Links: Nayankara decentralization & Ganapatideva’s Motupalli Abhaya Shasana.',
      ],
      telanganaOrDataLink:
        'Link Kakatiya tank cascades directly to Mission Kakatiya restoration of ~46,000 minor irrigation tanks across Telangana.',
      conclusion:
        'Conclude on preserving UNESCO Ramappa heritage alongside sustainable decentralized water harvesting.',
    },
  },
  {
    id: 'mains-p3-polity',
    paper: 'Paper III (Society & Polity)',
    marks: 10,
    durationMin: 12,
    sourceBook: 'M. Laxmikanth + NCERT Sociology',
    question:
      'Examine the constitutional debate surrounding the Governor’s assent to State Bills under Article 200 and suggest institutional reforms.',
    modelStructure: {
      intro:
        'Cite Article 200 options (assent, withhold, return once, reserve for President under Art 201) and rising Centre-State friction.',
      bodyPoints: [
        'Constitutional Text: "As soon as possible" lacks an explicit numerical time limit, enabling pocket delays.',
        'Judicial Precedents: Shamsher Singh (bound by Council of Ministers aid/advice), Nabam Rebia, and recent SC directives affirming Governors cannot sit indefinitely on re-passed Bills.',
        'Reforms: Sarkaria & Punchhi Commission timelines (e.g., 6-month limit for Presidential reservation; depoliticized Governor selection).',
      ],
      telanganaOrDataLink:
        'Reference cooperative federalism imperatives affecting State legislative autonomy on universities and welfare enactments.',
      conclusion:
        'Anchor in Dr. Ambedkar’s vision of the Governor as a constitutional sagacious bridge, not a parallel executive veto.',
    },
  },
  {
    id: 'mains-p4-economy',
    paper: 'Paper IV (Economy & Dev)',
    marks: 10,
    durationMin: 12,
    sourceBook: 'Telangana Socio-Economic Outlook + Vivek Singh',
    question:
      'Telangana exhibits one of India’s highest Per Capita Incomes alongside pronounced intra-state spatial disparities. Suggest a balanced regional industrialization strategy.',
    modelStructure: {
      intro:
        'Highlight Telangana’s Services-centric expansion (IT/Pharma concentrated in Hyderabad–Ranga Reddy–Medchal) vs peripheral agrarian districts.',
      bodyPoints: [
        'Diagnostics: Over-concentration of GVA in Greater Hyderabad vs lower industrial base in Adilabad, Jogulamba Gadwal, Nagarkurnool.',
        'Policy Levers: Sector-specific corridors (Kakatiya Mega Textile Park Warangal, Zaheerabad NIMZ, Food Processing Parks).',
        'Infrastructure & Human Capital: Regional Ring Road (RRR), skill universities, and agri-value chains (oil palm, cotton spinning, dairy).',
      ],
      telanganaOrDataLink:
        'Cite TS-iPASS incentives (T-PRIDE for marginalized entrepreneurs) and district-level Per Capita Income divergence from Socio-Economic Outlook.',
      conclusion:
        'Advocate "Growth Poles beyond ORR" linking rural farm output to tier-2 manufacturing hubs.',
    },
  },
  {
    id: 'mains-p6-movement',
    paper: 'Paper VI (Telangana Movement)',
    marks: 10,
    durationMin: 12,
    sourceBook: 'Telugu Akademi Paper VI + V. Prakash',
    question:
      'Evaluate how the non-implementation of the Gentlemen’s Agreement (1956) and violations of Presidential Order (1975) sustained the demand for separate Telangana statehood.',
    modelStructure: {
      intro:
        'Frame merger of Hyderabad State (Nov 1, 1956) as conditional upon safeguards in the 14-point Gentlemen’s Agreement despite Fazl Ali SRC caution.',
      bodyPoints: [
        '1956–1969 Breaches: Non-appointment of Telangana DyCM initially, dilution of Regional Committee powers, revenue surplus diversion (Bhargava/Lalit reports), Mulki violations -> 1969 Agitation.',
        'Post-1973 Era: Six-Point Formula & Art 371D Presidential Order (Zones V & VI) undermined via open-category loopholes & Hyderabad Free Zone disputes -> G.O. 610 (1985) & Girglani Commission.',
        'Culmination: Prof. Jayashankar’s "Neellu, Nidhulu, Niyamakalu" crystallized multi-decade empirical grievances into the 2001–2014 mass movement.',
      ],
      telanganaOrDataLink:
        'Quote exact dates: Feb 20, 1956 (Gentlemen’s Agreement), Sep 21, 1973 (Six-Point Formula), Dec 30, 1985 (G.O. 610), June 2, 2014 (State Formation).',
      conclusion:
        'Emphasize how institutional breach of constitutional safeguards converted regional economic frustration into an unstoppable democratic mandate.',
    },
  },
];

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    subject: 'Telangana Movement (Paper VI)',
    bookId: 'ts-movement-paper6',
    front: 'When was the Gentlemen’s Agreement signed, and who were key Telangana signatories?',
    back: 'February 20, 1956 at Hyderabad House, New Delhi. Telangana signatories: Burgula Ramakrishna Rao, K.V. Ranga Reddy, Marri Channa Reddy, J.V. Narsing Rao.',
    tag: 'Phase I • 1956',
  },
  {
    id: 'fc-2',
    subject: 'Polity & Governance',
    bookId: 'laxmikanth-polity',
    front: 'Which Amendment inserted Article 371D, and what does Article 371D safeguard?',
    back: '32nd Constitutional Amendment Act, 1973 (implementing Six-Point Formula). Safeguards equitable opportunities in public employment & education in local cadres (Presidential Order 1975).',
    tag: 'Laxmikanth + Paper VI',
  },
  {
    id: 'fc-3',
    subject: 'Telangana History & Culture',
    bookId: 'ts-history-telugu-akademi',
    front: 'Who built the UNESCO-listed Ramappa Temple, in which year, and what is its architectural innovation?',
    back: 'Recharla Rudra (general of Kakatiya Ganapatideva) in 1213 CE at Palampet (Mulugu). Innovations: Sandbox foundation & porous floating bricks in the Vimana.',
    tag: 'Kakatiya Architecture',
  },
  {
    id: 'fc-4',
    subject: 'Data Interpretation',
    bookId: 'rs-aggarwal-di',
    front: 'Pie Chart Conversion: What angle equals 1%, 12.5%, and 16.67%?',
    back: '1% = 3.6° | 12.5% (1/8) = 45° | 16.67% (1/6) = 60° | 25% (1/4) = 90°.',
    tag: 'R.S. Aggarwal Trick',
  },
  {
    id: 'fc-5',
    subject: 'Indian Economy',
    bookId: 'vivek-singh-economy',
    front: 'Formula linking Primary Deficit, Fiscal Deficit, and Revenue Deficit?',
    back: 'Primary Deficit = Fiscal Deficit − Interest Payments. Revenue Deficit = Revenue Expenditure − Revenue Receipts (captures dissaving).',
    tag: 'Fiscal Policy',
  },
  {
    id: 'fc-6',
    subject: 'Environment & Ecology',
    bookId: 'shankar-environment',
    front: 'Which two major Forest/Wildlife Acts are EXCLUDED from NGT (2010) jurisdiction?',
    back: '1. Wildlife (Protection) Act, 1972\n2. Indian Forest Act, 1927 (and State Forest Acts).',
    tag: 'NGT Trap Question',
  },
  {
    id: 'fc-7',
    subject: 'Modern History',
    bookId: 'spectrum-modern-history',
    front: 'Who led the 1857 uprising attack on the British Residency at Koti, Hyderabad?',
    back: 'Turrebaz Khan and Maulvi Alauddin (July 17, 1857) during the reign of Afzal-ud-Daula (Asaf Jah V) with Salar Jung I as Diwan.',
    tag: 'Spectrum + TS Link',
  },
  {
    id: 'fc-8',
    subject: 'Telangana Geography',
    bookId: 'ts-geography-telugu-akademi',
    front: 'List the major right-bank & left-bank tributaries of Godavari in Telangana.',
    back: 'Right-bank: Manjira, Haridra, Maner, Kinnerasani.\nLeft-bank: Pranahita (Wardha+Wainganga+Penganga), Indravati, Sabari.',
    tag: 'Godavari Basin',
  },
];
