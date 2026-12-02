import type { BookModule } from '../types';

export const NATIONAL_BOOKS: BookModule[] = [
  {
    id: 'spectrum-modern-history',
    title: 'A Brief History of Modern India (Spectrum)',
    authors: 'Rajiv Ahir',
    category: 'national',
    subject: 'Modern History',
    papers: ['Prelims', 'Paper II (History & Geography)'],
    priority: 'Core',
    description:
      'Backbone for Modern Indian History from European advent (1498) and 1857 Revolt through Gandhian mass movements, constitutional Acts, and 1947 Independence.',
    chapters: [
      {
        id: 'spec-ch1',
        title: '1. Advent of Europeans & British Consolidation',
        topics: [
          'Portuguese, Dutch, English, French rivalries (Carnatic Wars)',
          'Plassey (1757), Buxar (1764) & Dual Government in Bengal',
          'Subsidiary Alliance (Wellesley) & Doctrine of Lapse (Dalhousie)',
          'Anglo-Mysore, Anglo-Maratha & Anglo-Sikh Wars',
        ],
        highYieldNotes: [
          'Treaty of Allahabad (1765): Clive secured Diwani rights of Bengal, Bihar & Orissa from Shah Alam II; marks real fiscal foundation of Company rule.',
          'Subsidiary Alliance (1798): First accepted by Nizam of Hyderabad (1798), followed by Mysore (1799), Tanjore, Awadh (1801) — key link to Asaf Jahi Telangana history!',
          'Permanent Settlement (1793, Cornwallis), Ryotwari (Munro & Read, 1820), Mahalwari (Holt Mackenzie, 1822) reshaped agrarian surplus extraction.',
        ],
        prelimsFacts: [
          'Battle of Wandiwash (1760): Eyre Coote defeated Count de Lally, ending French political power in India.',
          'Charter Act 1833 created Governor-General of India (Lord William Bentinck) and ended East India Company commercial monopoly.',
        ],
        mainsAngle:
          'Analyze how Subsidiary Alliance with the Nizam (1798) transformed Hyderabad State polity and created the Hyderabad Contingent.',
        estimatedMinutes: 45,
      },
      {
        id: 'spec-ch2',
        title: '2. Revolt of 1857 & Socio-Religious Reforms',
        topics: [
          'Causes, Centres & Leaders of 1857; Queen Victoria Proclamation (1858)',
          'Brahmo Samaj, Arya Samaj, Ramakrishna Mission, Prarthana Samaj',
          'Satyashodhak Samaj (Jyotiba Phule), Self-Respect & Vaikom Satyagraha',
          'Aligarh, Deoband & Sikh Reform Movements',
        ],
        highYieldNotes: [
          'Government of India Act 1858 abolished Company rule, created Secretary of State for India + 15-member Council, and introduced "Crown" governance.',
          'Raja Ram Mohan Roy founded Atmiya Sabha (1815) & Brahmo Samaj (1828); campaigned against Sati (Abolition Act 1829 under Bentinck).',
          'Jyotiba Phule founded Satyashodhak Samaj (1873) and authored Gulamgiri; laid intellectual groundwork for anti-caste democratization.',
        ],
        prelimsFacts: [
          'In Hyderabad, Turrebaz Khan and Maulvi Alauddin led the 1857 attack on the British Residency at Koti.',
          'Dayanand Saraswati founded Arya Samaj (1875, Bombay); slogan "Back to the Vedas".',
        ],
        mainsAngle:
          'Compare 19th-century socio-religious reform movements in India with early social awakening in Hyderabad/Telangana (Bhagya Reddy Varma & Adi-Hindu movement).',
        estimatedMinutes: 50,
      },
      {
        id: 'spec-ch3',
        title: '3. Indian National Congress: Moderates & Extremists (1885–1918)',
        topics: [
          'INC Foundation (1885), Safety Valve debate & Drain of Wealth (Naoroji)',
          'Partition of Bengal (1905) & Swadeshi-Boycott Movement',
          'Surat Split (1907), Muslim League (1906), Home Rule League (1916)',
          'Lucknow Pact (1916) & Montagu-Chelmsford Reforms (1919)',
        ],
        highYieldNotes: [
          'Dadabhai Naoroji ("Poverty and Un-British Rule in India"), R.C. Dutt ("Economic History of India"), and M.G. Ranade formulated Economic Critique.',
          'Swadeshi Movement (1905–08) pioneered passive resistance, national education (Bengal National College), and indigenous enterprise (VO Chidambaram Pillai).',
          'Lucknow Session (1916, A.C. Mazumdar): Reunited Moderates & Extremists and sealed Congress–Muslim League pact.',
        ],
        prelimsFacts: [
          'First woman President of INC: Annie Besant (Calcutta, 1917); First Indian woman President: Sarojini Naidu (Kanpur, 1925).',
          'Home Rule Leagues (1916): Tilak in Maharashtra/Karnataka/Central Provinces; Annie Besant in rest of India.',
        ],
        mainsAngle:
          'Evaluate the economic critique of colonialism by Moderates as the foundational ideological pillar of Indian nationalism.',
        estimatedMinutes: 45,
      },
      {
        id: 'spec-ch4',
        title: '4. Gandhian Mass Movements & Constitutional Milestones (1919–1947)',
        topics: [
          'Champaran (1917), Ahmedabad Mill (1918), Kheda (1918), Rowlatt & Jallianwala Bagh',
          'Non-Cooperation & Khilafat (1920–22), Swarajists & Revolutionary Phase (HSRA)',
          'Simon Commission, Nehru Report (1928), Lahore Purna Swaraj (1929), Civil Disobedience (1930)',
          'GOI Act 1935, Quit India (1942), INA, Cabinet Mission & Independence (1947)',
        ],
        highYieldNotes: [
          'GOI Act 1935: Introduced Provincial Autonomy (abolished diarchy in provinces), proposed All-India Federation, created Federal Court (1937) & RBI (1935).',
          'Civil Disobedience (1930–34): Dandi March (Mar 12–Apr 6, 1930), Gandhi-Irwin Pact (1931), Poona Pact (1932) between Gandhi & Dr. B.R. Ambedkar.',
          'Quit India (Aug 8, 1942, Gowalia Tank): "Do or Die"; parallel governments (Prati Sarkar in Satara, Ballia under Chittu Pandey, Tamluk).',
        ],
        prelimsFacts: [
          '1929 Lahore Session (Jawaharlal Nehru): Purna Swaraj resolution; Jan 26, 1930 celebrated as first Independence Day.',
          'Subhas Chandra Bose presided at Haripura (1938) & Tripuri (1939); founded Forward Bloc (1939).',
        ],
        mainsAngle:
          'Trace the evolution of constitutional reforms from 1909 to 1947 and identify provisions carried into the Indian Constitution.',
        estimatedMinutes: 65,
      },
      {
        id: 'spec-ch5',
        title: '5. Peasant, Tribal, Labour Movements & Governor-Generals Appendix',
        topics: [
          'Indigo Revolt (1859), Pabna, Deccan Riots, Moplah, Bardoli (1928), Tebhaga & Telangana Armed Struggle',
          'Santhal (1855), Munda Ulgulan (Birsa Munda), Rampa (Alluri Sitarama Raju)',
          'Press Acts, Education Commissions (Wood Despatch, Hunter, Sadler) & Governor-Generals timeline',
        ],
        highYieldNotes: [
          'Spectrum Appendix tables (Newspapers/Journals, Congress Sessions, Viceroys, Tribal/Peasant Revolts) account for 25–30% of Modern History Prelims recall.',
          'Kisan Sabha movement: All India Kisan Sabha formed in Lucknow (1936) with Swami Sahajanand Saraswati as President & N.G. Ranga as General Secretary.',
        ],
        prelimsFacts: [
          'Wood’s Despatch (1854) is called the "Magna Carta of English Education in India".',
          'Vernacular Press Act (1878) enacted by Lord Lytton; repealed by Lord Ripon (1882).',
        ],
        mainsAngle:
          'Compare tribal uprisings of the 19th–20th centuries (Birsa Munda, Alluri Sitarama Raju, Komaram Bheem) in resisting forest and land alienation.',
        estimatedMinutes: 40,
      },
    ],
  },
  {
    id: 'tn-history-ncert-art',
    title: 'Ancient & Medieval History + Art & Culture',
    authors: 'Tamil Nadu Class 11 History + NCERT Class 11 Fine Arts',
    category: 'national',
    subject: 'Ancient, Medieval & Culture',
    papers: ['Prelims', 'Paper II (History & Geography)'],
    priority: 'Core',
    description:
      'Chronological political & socio-economic coverage from Tamil Nadu Class 11 History paired with visual art, sculpture, and temple architecture from Class 11 Fine Arts NCERT.',
    officialLinks: [
      {
        label: 'NCERT Official e-Textbooks Portal',
        url: 'https://ncert.nic.in/textbook.php',
        note: 'Select Class XI -> Fine Arts -> An Introduction to Indian Art (Part I)',
      },
      {
        label: 'Tamil Nadu Textbook Corporation',
        url: 'https://textbookcorp.tn.gov.in/',
        note: 'Official TN Class 11 History English medium volumes',
      },
    ],
    chapters: [
      {
        id: 'anc-ch1',
        title: '1. Indus Valley, Vedic Age, Buddhism & Jainism',
        topics: [
          'Harappan town planning, seals, Lothal/Dholavira/Rakhigarhi',
          'Early vs Later Vedic polity, varna, economy & Upanishads',
          'Buddhist Councils, Hinayana/Mahayana, Jain Tirthankaras & Syadvada',
        ],
        highYieldNotes: [
          'Dholavira (UNESCO site, Gujarat): Three-tier town planning (Citadel, Middle, Lower) + sophisticated water reservoirs & 10-sign inscription.',
          'Buddhism Councils: 1st Rajagriha (Ajatashatru, Mahakassapa), 2nd Vaishali (Kalasoka), 3rd Pataliputra (Ashoka, Moggaliputta Tissa), 4th Kashmir (Kanishka, Vasumitra).',
          'Jainism: Five Vows (Mahavratas); Digambara vs Shvetambara split after 1st Council at Pataliputra.',
        ],
        prelimsFacts: [
          'Harappan script is pictographic and boustrophedon (right-to-left then left-to-right); undeciphered.',
          'Bodhisattvas in Mahayana: Avalokiteshvara (Padmapani), Manjushri, Maitreya (future Buddha).',
        ],
        mainsAngle:
          'Explain how heterodox sects (Buddhism & Jainism) challenged Vedic ritualism and catalyzed Deccan/Telangana Buddhist centres like Phanigiri & Nagarjunakonda.',
        estimatedMinutes: 50,
      },
      {
        id: 'anc-ch2',
        title: '2. Mauryas, Post-Mauryan, Sangam & Guptas',
        topics: [
          'Ashokan Edicts, Dhamma & Mauryan central administration (Arthashastra)',
          'Kushanas (Gandhara & Mathura art), Satavahanas in Deccan',
          'Sangam Literature (Ettuthokai, Pattuppattu, Tolkappiyam), Cheras/Cholas/Pandyas',
          'Gupta Golden Age: Navaratnas, Nalanda, Ajanta & temple beginnings',
        ],
        highYieldNotes: [
          'Ashokan Major Rock Edict XIII details Kalinga War & Dhamma Vijaya; Maski & Gurjara edicts explicitly name "Ashoka".',
          'Satavahanas issued lead, potin & copper coins, pioneered royal land grants (Brahmins/Buddhist Sangha) recorded in Nasik & Nanaghat inscriptions.',
          'Gupta Era (319–320 CE, Chandragupta I): Samudragupta Prayag Prashasti (Harishena); Aryabhata, Varahamihira, Kalidasa flourished.',
        ],
        prelimsFacts: [
          'Gandhara School used grey/bluish schist stone with Greco-Roman realism; Mathura used spotted red sandstone; Amaravati used white marble.',
          'Iron Pillar at Mehrauli (Chandragupta II) is renowned for rust-resistant metallurgy.',
        ],
        mainsAngle:
          'Discuss the synthesis of Northern Gupta idioms and indigenous Deccan traditions in early Indian sculpture and temple evolution.',
        estimatedMinutes: 55,
      },
      {
        id: 'anc-ch3',
        title: '3. South Indian Kingdoms & Early Medieval India',
        topics: [
          'Pallavas (Mamallapuram rock-cut rathas), Chalukyas of Badami (Aihole, Pattadakal)',
          'Imperial Cholas (Rajaraja I, Rajendra I, Uttaramerur local self-government)',
          'Tripartite Struggle (Palas, Pratiharas, Rashtrakutas - Kailasanatha Ellora)',
        ],
        highYieldNotes: [
          'Uttaramerur Inscriptions (Parantaka I, Chola): Detailed Kudavolai (pot-ticket) democratic village assembly elections & Sabhas/Urs.',
          'Pattadakal (Chalukyas): UNESCO site blending Nagara & Dravida styles (Virupaksha & Papanatha temples).',
          'Rashtrakuta Krishna I carved monolithic Kailasanatha Temple (Cave 16, Ellora) top-down out of basalt rock.',
        ],
        prelimsFacts: [
          'Brihadisvara Temple (Thanjavur, 1010 CE) built by Rajaraja I; Gangaikondacholapuram by Rajendra I.',
          'Pallava architecture phases: Mahendra (mandapas), Mamalla (rathas), Rajasimha (Shore Temple), Nandivarman.',
        ],
        mainsAngle:
          'Evaluate the Chola village administration model in light of modern Panchayati Raj institutions.',
        estimatedMinutes: 45,
      },
      {
        id: 'anc-ch4',
        title: '4. Delhi Sultanate, Vijayanagara, Mughals & Bhakti-Sufi',
        topics: [
          'Iqta system, Alauddin Khalji market reforms, Muhammad bin Tughlaq experiments',
          'Vijayanagara (Krishnadevaraya, Nayankara & Ayagar systems, Hampi)',
          'Mughal Mansabdari & Zabti (Todar Mal), Akbar Sulh-i-Kul, Aurangzeb Deccan policy',
          'Nirguna & Saguna Bhakti (Kabir, Nanak, Mirabai, Basavanna) & Sufi Silsilas (Chishti, Suhrawardi)',
        ],
        highYieldNotes: [
          'Vijayanagara Krishnadevaraya (Tuluva dynasty) authored Amuktamalyada (Telugu) & Jambavati Kalyanam (Sanskrit); patronized Ashtadiggajas.',
          'Mansabdari System (Akbar): Dual rank Zat (personal status/salary) & Sawar (cavalry quota); Jagirdari revenue assignment.',
          'Indo-Islamic Architecture (NCERT Fine Arts): Arcuate (true arch & dome), pietra dura inlay, arabesque geometric calligraphy, Charbagh gardens.',
        ],
        prelimsFacts: [
          'Qutub Minar started by Qutb-ud-din Aibak, completed by Iltutmish, repaired by Firoz Shah Tughlaq.',
          'Chishti Silsila popularized Sama (devotional music) & Langar; key saints: Muinuddin Chishti, Nizamuddin Auliya, Banda Nawaz Gesudaraz (Gulbarga/Deccan).',
        ],
        mainsAngle:
          'Examine the impact of Bhakti and Sufi movements on vernacular literature and syncretic culture in South India and Deccan.',
        estimatedMinutes: 55,
      },
      {
        id: 'anc-ch5',
        title: '5. Class 11 Fine Arts NCERT: Sculptures, Caves & Temples',
        topics: [
          'Prehistoric Rock Paintings (Bhimbetka), Mauryan Pillars & Didarganj Yakshi',
          'Sanchi Stupa, Bharhut, Ajanta (Mural frescoes: Padmapani), Ellora, Elephanta',
          'Nagara (Odisha, Khajuraho, Solanki), Dravida (Vimana, Gopuram), Vesara (Hoysala/Kakatiya)',
          'Chola Bronze (Lost-wax / Cire Perdue Nataraja) & Indo-Islamic monuments',
        ],
        highYieldNotes: [
          'Nagara vs Dravida: Nagara features curvilinear Shikhara, Amalaka & Kalasha without boundary walls; Dravida has stepped pyramidal Vimana, large Gopuram, compound wall & temple tank.',
          'Ajanta (29 rock-cut caves, Buddhist, Maharashtra) uses tempera mural technique on mud plaster; Ellora (34 caves: 1–12 Buddhist, 13–29 Hindu, 30–34 Jain).',
          'Chola Nataraja Bronze: Lost-wax casting (Madhuchista Vidhana); symbolizes creation (damaru), preservation (abhaya), destruction (agni), illusion (dwarf Apasmara).',
        ],
        prelimsFacts: [
          'Kandariya Mahadeva Temple (Khajuraho) built by Chandela rulers (Panchayatana Nagara style).',
          'Sun Temple Modhera (Solanki style) has stepped Surya Kund water tank.',
        ],
        mainsAngle:
          'Illustrate how Indian temple architecture evolved from Gupta flat-roofed shrines to regional Nagara, Dravida, and Vesara peaks.',
        estimatedMinutes: 50,
      },
    ],
  },
  {
    id: 'ncert-geography-4books',
    title: 'Geography (All 4 Class 11 & 12 NCERTs + Oxford Atlas)',
    authors: 'NCERT + Oxford Student Atlas',
    category: 'national',
    subject: 'Geography',
    papers: ['Prelims', 'Paper II (History & Geography)'],
    priority: 'Core',
    description:
      'Complete coverage of all 4 NCERT Geography books (Physical, India Physical, Human, India People & Economy) paired with Atlas mapping drills.',
    officialLinks: [
      {
        label: 'NCERT Geography Textbooks (Class XI & XII)',
        url: 'https://ncert.nic.in/textbook.php',
        note: 'All 4 official English PDFs free under Class XI & XII -> Geography',
      },
    ],
    chapters: [
      {
        id: 'geo-b1',
        title: 'Book 1 (Class 11): Fundamentals of Physical Geography',
        topics: [
          'Plate Tectonics, Earthquakes, Volcanism & Landforms (Fluvial, Karst, Glacial, Aeolian)',
          'Atmosphere structure, Pressure belts, Jet Streams, Cyclones (Tropical vs Temperate), Köppen climate',
          'Oceanography: Salinity, Thermohaline circulation, Tides, Currents & Coral Bleaching',
        ],
        highYieldNotes: [
          'Tropical Cyclones require SST ≥ 27°C, Coriolis force (absent at 0°–5°), low vertical wind shear, and pre-existing low-pressure disturbance.',
          'Western Boundary Currents (Gulf Stream, Kuroshio) are warm & narrow; Eastern Boundary Currents (Canary, Benguela, Humboldt) are cold and promote coastal upwelling/deserts.',
          'El Niño (warm Eastern Pacific, weakens Indian monsoon) vs La Niña (strengthens monsoon) vs Positive Indian Ocean Dipole (favors Indian rainfall).',
        ],
        prelimsFacts: [
          'Albedo order (highest to lowest): Fresh Snow (~80-90%) > Desert Sand > Grass > Forests > Ocean Water (~6-10%).',
          'Mohorovičić discontinuity separates Crust from Mantle; Gutenberg separates Mantle from Outer Core.',
        ],
        mainsAngle:
          'Explain how Indian Ocean Dipole (IOD) and Madden-Julian Oscillation (MJO) modulate Indian monsoon variability alongside ENSO.',
        estimatedMinutes: 60,
      },
      {
        id: 'geo-b2',
        title: 'Book 2 (Class 11): India — Physical Environment',
        topics: [
          'Himalayas vs Peninsular Plateau physiography, Passes, Islands (Andaman 10° Channel, Lakshadweep)',
          'Drainage Systems: Indus, Ganga, Brahmaputra vs Peninsular (Godavari, Krishna, Cauvery, Narmada, Tapi)',
          'Indian Monsoon mechanism (ITCZ, Somali Jet, Tropical Easterly Jet, Western Disturbances)',
          'Natural Vegetation (5 types), ICAR Soil types (Alluvial, Black Regur, Red/Yellow, Laterite)',
        ],
        highYieldNotes: [
          'Peninsular West-flowing rivers (Narmada, Tapi) flow through Rift Valleys and form estuaries (not deltas); East-flowing (Godavari, Krishna) form fertile deltas.',
          'Black Cotton Soil (Regur) covers Deccan Trap basalt (including parts of Telangana/Maharashtra); self-ploughing due to swelling/shrinking clay.',
          'Laterite soils develop under intense tropical leaching (high temp + heavy rainfall); rich in iron/aluminium, poor in nitrogen/organic matter.',
        ],
        prelimsFacts: [
          '10° Channel separates Little Andaman & Car Nicobar; 9° Channel separates Minicoy & Lakshadweep; 8° Channel separates Minicoy & Maldives.',
          'Godavari ("Dakshin Ganga"): Originates at Trimbakeshwar (Nashik); key tributaries Pranahita, Indravati, Manjira, Sabari.',
        ],
        mainsAngle:
          'Compare Himalayan and Peninsular river regimes and evaluate inter-linking / river basin management challenges.',
        estimatedMinutes: 60,
      },
      {
        id: 'geo-b3',
        title: 'Book 3 (Class 12): Fundamentals of Human Geography',
        topics: [
          'Demographic Transition Model, Population Density & Age-Sex Pyramids',
          'Human Development Index (Mahbub ul Haq & Amartya Sen), 4 Pillars of HD',
          'Primary (Subsistence, Plantation, Co-op), Secondary (Weber Industrial Location), Tertiary/Quaternary',
          'Global Waterways (Suez, Panama, Rhine), Trans-Continental Railways & WTO',
        ],
        highYieldNotes: [
          'HDI measures 3 dimensions: Longevity (Life Expectancy), Knowledge (Mean & Expected Years of Schooling), Decent Standard of Living (GNI per capita PPP).',
          'Demographic Transition Stage 2 (High Birth, Falling Death -> Population Explosion) vs Stage 3 (Falling Birth, Low Death -> India current phase).',
        ],
        prelimsFacts: [
          'Quinary activities ("Gold Collar" professionals): Senior decision-makers, policy advisors, research heads.',
          'Trans-Siberian Railway (St. Petersburg to Vladivostok) is the longest double-tracked electrified trans-continental railway.',
        ],
        mainsAngle:
          'Analyze India’s demographic dividend window and skill-mismatch risks across states.',
        estimatedMinutes: 40,
      },
      {
        id: 'geo-b4',
        title: 'Book 4 (Class 12): India — People and Economy + Atlas Drills',
        topics: [
          'Census 2011 Trends, Urbanization, Smart Cities & Migration patterns',
          'Cropping Seasons (Kharif, Rabi, Zaid), Irrigation, Green Revolution 2.0 & Millets',
          'Mineral Belts (Chota Nagpur, Dharwar, Gondwana Coal, Rare Earths, Lithium)',
          'Oxford Atlas Mapping: Ramsar Sites, Biosphere Reserves, Major Ports, Corridors',
        ],
        highYieldNotes: [
          'Gondwana coalfields (Damodar, Son, Mahanadi, Godavari valleys — including Singareni in Telangana) hold ~98% of India’s bituminous coal reserves.',
          'Cropping Intensity = (Gross Cropped Area / Net Sown Area) × 100; raised via micro-irrigation, short-duration crops, and reservoir stabilization.',
          '12 Major Ports: Kandla (Deendayal), Mumbai, JNPT, Mormugao, New Mangalore, Kochi (West) | Kolkata/Haldia, Paradip, Visakhapatnam, Ennore, Chennai, Tuticorin (East).',
        ],
        prelimsFacts: [
          '18 Biosphere Reserves in India; 12 are part of UNESCO MAB World Network (Nilgiri was first in 1986; Panna added 2020).',
          'Cotton requires 210 frost-free days and light rainfall; thrives in Deccan Black soil.',
        ],
        mainsAngle:
          'Map India’s critical mineral strategy (Lithium, REE) alongside industrial corridors and port-led development (Sagarmala).',
        estimatedMinutes: 55,
      },
    ],
  },
  {
    id: 'laxmikanth-polity',
    title: 'Indian Polity',
    authors: 'M. Laxmikanth',
    category: 'national',
    subject: 'Polity & Governance',
    papers: ['Prelims', 'Paper III (Society & Polity)'],
    priority: 'Non-Negotiable',
    description:
      'Definitive manual for Constitutional Framework, Rights, Federalism, Parliament, Judiciary, Local Bodies, and Constitutional Authorities.',
    chapters: [
      {
        id: 'pol-ch1',
        title: '1. Constitutional Framework, Preamble & Basic Structure',
        topics: [
          'Historical Regulating Acts (1773–1947), Constituent Assembly & Borrowed Features',
          'Preamble (42nd Amendment 1976: Socialist, Secular, Integrity)',
          'Salient Features, 12 Schedules, Citizenship (Arts 5–11, CAA)',
          'Basic Structure Doctrine (Kesavananda Bharati 1973) & Amendment Procedure (Art 368)',
        ],
        highYieldNotes: [
          'Berubari Union (1960) said Preamble is not part of Constitution; Kesavananda Bharati (1973) overruled it: Preamble IS an integral part & reflects Basic Structure.',
          'Article 368 supports two types of special majority: (1) 2/3rd present & voting + >50% total strength; (2) same + ratification by >= 50% states (federal provisions like GST, SC/HC, Election of President).',
          '10th Schedule (Anti-Defection, 52nd Amendment 1985 & 91st Amendment 2003): Presiding Officer decides disqualification (subject to judicial review — Kihoto Hollohan 1992).',
        ],
        prelimsFacts: [
          'Sovereign, Socialist, Secular, Democratic, Republic — exact sequence in Preamble; Justice (Social, Economic, Political).',
          '11th Schedule (Panchayats, 29 matters, Art 243G); 12th Schedule (Municipalities, 18 matters, Art 243W).',
        ],
        mainsAngle:
          'Critically examine the working of the Tenth Schedule (Anti-Defection Law) and reforms proposed to preserve intra-party dissent.',
        estimatedMinutes: 60,
      },
      {
        id: 'pol-ch2',
        title: '2. Fundamental Rights, DPSP & Fundamental Duties',
        topics: [
          'Arts 12–35: Right to Equality, Freedoms (Art 19), Life & Liberty (Art 21, Puttaswamy Privacy)',
          'Writs (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto)',
          'DPSPs (Socialistic, Gandhian, Liberal-Intellectual; Art 39A, 40, 44, 48A, 50)',
          'Fundamental Duties (Art 51A, Swaran Singh Committee, 42nd & 86th Amendments)',
        ],
        highYieldNotes: [
          'Art 19 freedoms apply ONLY to Citizens; Arts 14, 20, 21, 21A, 22, 23, 24, 25, 26, 27, 28 apply to BOTH citizens & foreigners.',
          'Arts 20 & 21 can NEVER be suspended even during a National Emergency (44th Amendment 1978).',
          'Minerva Mills (1980): Constitution is founded on the bedrock of balance between Fundamental Rights (Part III) and DPSPs (Part IV).',
        ],
        prelimsFacts: [
          '86th Constitutional Amendment (2002): Added Art 21A (FR), modified Art 45 (DPSP early childhood care <6 yrs), and added 11th Fundamental Duty Art 51A(k).',
          'Mandamus cannot be issued against a private individual or the President/Governor.',
        ],
        mainsAngle:
          'Analyze how the Supreme Court expanded Article 21 from "procedure established by law" (Gopalan) to "due process" & substantive rights (Maneka Gandhi, Puttaswamy).',
        estimatedMinutes: 65,
      },
      {
        id: 'pol-ch3',
        title: '3. Union & State Executives, Parliament & Judiciary',
        topics: [
          'President (Election, Impeachment Art 61, Pardoning Art 72, Ordinance Art 123)',
          'PM, Council of Ministers (Art 74/75, 91st Amend 15% cap), Governor (Arts 153–161, Art 200)',
          'Parliament: Money Bill (Art 110) vs Financial Bill, Parliamentary Committees (PAC, Estimates, COPU), Motions',
          'Supreme Court & High Courts: Collegium, Original/Appellate/Advisory (Art 143) Jurisdictions, Judicial Activism',
        ],
        highYieldNotes: [
          'Money Bill (Art 110): Introduced ONLY in Lok Sabha with prior Presidential recommendation; Speaker decision is final; Rajya Sabha can hold for max 14 days & cannot amend/reject; NO Joint Sitting (Art 108).',
          'Governor vs President Pardoning (Art 161 vs 72): President can pardon Death Sentences and Court-Martial punishments; Governor cannot pardon Death Sentences (can commute/remit under state law) nor Court Martial.',
          'Public Accounts Committee (PAC): 22 members (15 LS + 7 RS), Chairman conventionally from Opposition since 1967; Ministers cannot be members.',
        ],
        prelimsFacts: [
          'Joint Sitting (Art 108) applies only to Ordinary & Financial Bills (NOT Money Bills or Constitutional Amendment Bills).',
          'Parliamentary Motions: Censure Motion states reasons (need not resign); No-Confidence needs 50 members support in LS only (no reason required; entire CoM must resign if passed).',
        ],
        mainsAngle:
          'Discuss Governor-State Government friction over Article 200 assent to Bills and recommendations of Sarkaria & Punchhi Commissions.',
        estimatedMinutes: 70,
      },
      {
        id: 'pol-ch4',
        title: '4. Federalism, Emergency, Panchayati Raj & Constitutional Bodies',
        topics: [
          'Centre-State Relations (7th Schedule, Inter-State Council Art 263, GST Council Art 279A, Art 371D)',
          'Emergency: National (Art 352), President’s Rule (Art 356, Bommai case), Financial (Art 360)',
          '73rd & 74th Amendments (PESA Act 1996, Gram Sabha, SEC, SFC)',
          'ECI (Art 324), CAG (Art 148), UPSC/TGPSC (Art 315), Finance Commission (Art 280), NCSC/NCST/NCBC',
        ],
        highYieldNotes: [
          'Article 371D (inserted by 32nd Amendment 1973 following Six-Point Formula): Special provisions for equitable opportunities in public employment & education — core bridge to TSPSC Paper VI!',
          'S.R. Bommai Case (1994): Floor test is the primary test of majority; Art 356 proclamation is subject to judicial review; Assembly dissolved only after Parliamentary approval.',
          '73rd Amendment Compulsory vs Voluntary: Compulsory — Gram Sabha, 3-tier Panchayats, direct elections at all levels, 1/3rd women reservation, 5-yr term, SEC, SFC. Voluntary — MP/MLA representation, OBC reservation, financial devolution extent.',
        ],
        prelimsFacts: [
          '16th Finance Commission (Chairman: Dr. Arvind Panagariya) covers award period 2026–2031.',
          'CAG is the "Guardian of the Public Purse" (Ambedkar); holds office for 6 years or 65 years age.',
        ],
        mainsAngle:
          'Assess fiscal federalism post-GST and 15th/16th Finance Commission devolution issues impacting states like Telangana.',
        estimatedMinutes: 65,
      },
    ],
  },
  {
    id: 'ncert-sociology-society',
    title: 'Indian Society (Class 11 & 12 Sociology NCERTs)',
    authors: 'NCERT (Indian Society + Social Change & Development)',
    category: 'national',
    subject: 'Indian Society',
    papers: ['Paper III (Society & Polity)', 'Paper I (Essay)'],
    priority: 'Core',
    description:
      'Essential conceptual vocabulary and sociological lens for Mains Paper III Section I (Indian Society, Exclusion, Caste, Women, Secularism & Social Movements).',
    officialLinks: [
      {
        label: 'NCERT Sociology Class XI & XII',
        url: 'https://ncert.nic.in/textbook.php',
        note: 'Free official PDFs: Indian Society & Social Change and Development in India',
      },
    ],
    chapters: [
      {
        id: 'soc-ch1',
        title: '1. Demographic Structure, Caste, Tribe & Kinship',
        topics: [
          'Malthusian vs Demographic Transition, Sex Ratio & Ageing India',
          'Caste (Varna vs Jati, Sanskritization, Dominant Caste - M.N. Srinivas)',
          'Tribal Communities (Isolation vs Integration debates, PVTG welfare, Telangana Tribes)',
        ],
        highYieldNotes: [
          'M.N. Srinivas concepts frequently quoted in Mains: "Sanskritization" (positional mobility without structural change) & "Dominant Caste" (numerical strength + land ownership + political clout).',
          'Panchsheel for Tribal Integration (Jawaharlal Nehru & Verrier Elwin): Respect tribal rights in land/forest, avoid over-administration, train own leaders.',
        ],
        prelimsFacts: [
          '75 Particularly Vulnerable Tribal Groups (PVTGs) across India; PM-JANMAN mission targets PVTG saturation.',
        ],
        mainsAngle:
          'Discuss how caste transforms in contemporary politics and urban markets without disappearing (caste associations, neo-middle class).',
        estimatedMinutes: 45,
      },
      {
        id: 'soc-ch2',
        title: '2. Social Exclusion, Women Empowerment, Secularism & Globalisation',
        topics: [
          'Forms of Exclusion: Dalits, Adivasis, Minorities, Persons with Disabilities',
          'Patriarchy, Care Economy, Women SHGs (SERP/MEPMA in Telangana) & Nari Shakti Vandan',
          'Communalism, Regionalism vs Sub-Nationalism, Western vs Indian Secularism (Sarva Dharma Sambhava)',
          'Globalization impact on culture (Glocalization), Labour & Social Movements',
        ],
        highYieldNotes: [
          'Indian Secularism (Rajeev Bhargava: "Principled Distance") allows state intervention to reform unjust religious practices (e.g., temple entry, triple talaq) unlike strict US wall of separation.',
          'Feminization of Agriculture: Male rural-to-urban migration leaves women managing 70%+ agricultural labor while lacking land titles ("patta" ownership).',
        ],
        prelimsFacts: [
          '106th Constitutional Amendment (Nari Shakti Vandan Adhiniyam): 33% reservation for women in Lok Sabha & State Assemblies (post-delimitation).',
        ],
        mainsAngle:
          'Evaluate the role of Self-Help Groups (SHGs) in Telangana in converting social capital into economic agency for rural women.',
        estimatedMinutes: 50,
      },
    ],
  },
  {
    id: 'vivek-singh-economy',
    title: 'Indian Economy + Latest Union Budget & Economic Survey',
    authors: 'Vivek Singh + Ministry of Finance',
    category: 'national',
    subject: 'Indian Economy',
    papers: ['Prelims', 'Paper IV (Economy & Dev)'],
    priority: 'Non-Negotiable',
    description:
      'Concept-driven macroeconomics (Monetary Policy, Fiscal Policy, External Sector, Agriculture, Inclusive Growth) integrated with live Union Budget & Economic Survey metrics.',
    officialLinks: [
      {
        label: 'Union Budget & Economic Survey Portal',
        url: 'https://www.indiabudget.gov.in/',
        note: 'Official Budget Speech, Budget at a Glance & Economic Survey PDFs',
      },
    ],
    chapters: [
      {
        id: 'eco-ch1',
        title: '1. National Income, GDP & Inclusive Growth',
        topics: [
          'GDP at Market Price vs GVA at Basic Price, GNP, Nominal vs Real GDP, GDP Deflator',
          'Potential GDP, Incremental Capital Output Ratio (ICOR), Gini Coefficient & Multidimensional Poverty',
        ],
        highYieldNotes: [
          'GVA at Basic Prices = Output - Intermediate Consumption (includes production taxes minus production subsidies); GDP at Market Price = GVA + Product Taxes - Product Subsidies.',
          'Lower ICOR implies higher capital productivity (less additional capital needed per unit of extra GDP growth).',
        ],
        prelimsFacts: [
          'NSO (MoSPI) compiles official GDP & CPI; Base Year 2011-12 (revision exercises periodically reviewed).',
          'NITI Aayog National Multidimensional Poverty Index uses 12 indicators across Health, Education & Standard of Living.',
        ],
        mainsAngle:
          'Examine why India’s services-led growth needs manufacturing job absorption (PLI, MSME formalization) for inclusive development.',
        estimatedMinutes: 45,
      },
      {
        id: 'eco-ch2',
        title: '2. Money, Banking, RBI & Inflation Management',
        topics: [
          'Money Aggregates (M0, M1, M3), Money Multiplier, RBI Tools (Repo, SDF, CRR, SLR, OMO)',
          'Monetary Policy Committee (6 members, CPI target 4% ± 2%), Inflation Types (Core, Headline, Stagflation)',
          'NPAs, Twin Balance Sheet -> Clean Balance Sheet, IBC 2016, CBDC (e-Rupee) & UPI',
        ],
        highYieldNotes: [
          'Standing Deposit Facility (SDF, 2022) acts as the floor of LAF corridor without requiring RBI to give government securities as collateral (unlike Reverse Repo).',
          'Repo Rate hike tightens liquidity, reduces aggregate demand, cools inflation, and strengthens INR via higher interest differential (can moderate short-term GDP growth).',
        ],
        prelimsFacts: [
          'MPC (Section 45ZB of RBI Act 1934): 3 RBI officials + 3 Govt nominees; RBI Governor has casting vote.',
          'CPI-Combined gives ~45.86% weight to Food & Beverages (higher than WPI, which excludes services).',
        ],
        mainsAngle:
          'Analyze monetary transmission lags in India and the trade-off between food-driven headline inflation and growth.',
        estimatedMinutes: 55,
      },
      {
        id: 'eco-ch3',
        title: '3. Fiscal Policy, Budgeting, GST & External Sector',
        topics: [
          'Revenue vs Capital Receipts/Expenditure, Fiscal Deficit, Primary Deficit, Monetization',
          'FRBM Act & NK Singh Glide Path, GST Council structure, 15th/16th Finance Commission',
          'Balance of Payments (Current vs Capital Account), NEER vs REER, FDI vs FPI, WTO Amber Box',
          'Latest Union Budget & Economic Survey Highlights (Capex push, Fiscal Glide Path, Employment)',
        ],
        highYieldNotes: [
          'Primary Deficit = Fiscal Deficit - Interest Payments (shows current year borrowing requirement excluding past debt servicing burden).',
          'Revenue Expenditure builds NO physical asset (salaries, subsidies, interest); Capital Expenditure creates productive assets (highways, rail, power) with higher fiscal multiplier (~2.4x).',
          'Appreciating REER makes Indian exports less price-competitive and imports cheaper.',
        ],
        prelimsFacts: [
          'Special Drawing Rights (SDR) basket currencies: USD, EUR, CNY, JPY, GBP.',
          'FDI is long-term (>10% equity/control, non-debt creating); FPI is short-term portfolio "hot money".',
        ],
        mainsAngle:
          'Evaluate India’s Capex-driven fiscal consolidation strategy in the latest Union Budget and its spillover to state finances.',
        estimatedMinutes: 60,
      },
    ],
  },
  {
    id: 'shankar-environment',
    title: 'Environment (Selective Chapters)',
    authors: 'Shankar IAS Academy',
    category: 'national',
    subject: 'Environment & Ecology',
    papers: ['Prelims', 'Paper V (S&T & DI)'],
    priority: 'High-Yield',
    description:
      'Selective high-ROI chapters covering Ecology, Biodiversity Protected Areas, Indian Environmental Acts, Pollution, and Global Climate Conventions.',
    chapters: [
      {
        id: 'env-ch1',
        title: '1. Ecology, Ecosystems & Biodiversity Conservation',
        topics: [
          'Food Web, Ecological Pyramids, Biomagnification, Eutrophication (BOD/COD)',
          'In-situ (National Parks, Wildlife Sanctuaries, Biosphere Reserves, Community Reserves) vs Ex-situ',
          'Biodiversity Hotspots in India (Himalaya, Indo-Burma, Western Ghats, Sundaland), IUCN Red List',
        ],
        highYieldNotes: [
          'Pyramid of Energy is ALWAYS upright (10% Lindeman energy transfer rule); Pyramid of Biomass in marine ecosystems can be inverted.',
          'National Park (strictest protection, no grazing/private rights) vs Wildlife Sanctuary (some regulated rights allowed) vs Conservation/Community Reserve (buffer corridors).',
        ],
        prelimsFacts: [
          'India has 80+ Ramsar Wetlands of International Importance; Montreux Record flags threatened wetlands (Keoladeo & Loktak in India).',
          'Keystone species (e.g., Tiger, Bees, Mangroves) have disproportionately large ecosystem impact relative to biomass.',
        ],
        mainsAngle:
          'Examine human-wildlife conflict around protected corridors like Kawal and Amrabad Tiger Reserves and sustainable ecotourism solutions.',
        estimatedMinutes: 45,
      },
      {
        id: 'env-ch2',
        title: '2. Environmental Acts, EIA & International Climate Conventions',
        topics: [
          'Wildlife Protection Act 1972 (2022 Amendment Schedules), Environment Protection Act 1986, Forest Conservation Act 1980 (2023 Amend)',
          'Biodiversity Act 2002 (NBA, SBB, BMC), NGT Act 2010, CAMPA, EIA Notification',
          'UNFCCC COPs (Paris, Panchamrit / Net Zero 2070, Loss & Damage Fund), CBD Kunming-Montreal 30×30, CITES, Ramsar, Montreal/Kigali',
        ],
        highYieldNotes: [
          'WPA Amendment 2022 rationalized Schedules from 6 down to 4: Schedule I (highest protection), Schedule II (lesser protection), Schedule III (protected plants), Schedule IV (CITES specimens); deleted Vermin schedule.',
          'India’s Updated NDCs (Panchamrit): 50% cumulative electric power capacity from non-fossil sources by 2030; 45% emission intensity cut of GDP (from 2005 levels) by 2030; Net Zero by 2070.',
        ],
        prelimsFacts: [
          'Kigali Amendment to Montreal Protocol phases down Hydrofluorocarbons (HFCs — zero ODP, high GWP).',
          'National Green Tribunal (2010) decides cases within 6 months under 7 civil laws (NOT Wildlife Protection Act 1972 or Indian Forest Act 1927!).',
        ],
        mainsAngle:
          'Critically evaluate the balance between ease of infrastructure clearance (FCA 2023 / EIA) and ecological safeguards.',
        estimatedMinutes: 55,
      },
    ],
  },
  {
    id: 'agrahari-scitech',
    title: 'Science & Technology + The Hindu S&T Section',
    authors: 'Ravi P. Agrahari (McGraw Hill) + The Hindu',
    category: 'national',
    subject: 'Science & Technology',
    papers: ['Prelims', 'Paper V (S&T & DI)'],
    priority: 'Core',
    description:
      'TSPSC Paper V backbone covering ISRO Space, DRDO Defence, Biotechnology, AI/Quantum/Semiconductors, Nuclear Tech, paired with daily Hindu S&T updates.',
    chapters: [
      {
        id: 'sci-ch1',
        title: '1. Space Technology (ISRO Missions & Orbits) & Defence (DRDO)',
        topics: [
          'Orbits (LEO, MEO, GEO, Sun-Synchronous), PSLV, GSLV Mk-III (LVM3), SSLV, RLV',
          'Chandrayaan-3, Aditya-L1 (L1 Lagrange), Gaganyaan, NISAR, NavIC, Private Space (IN-SPACe)',
          'IGMDP Missiles (Agni, Prithvi, Akash, Nag, Trishul), BrahMos, S-400, Arihant SSBN, Tejas',
        ],
        highYieldNotes: [
          'PSLV (4-stage: Solid-Liquid-Solid-Liquid) is India’s workhorse for Sun-Synchronous Polar Orbits; LVM3 (3-stage with CE-20 cryogenic upper stage) launches heavy GEO payloads & Gaganyaan.',
          'Aditya-L1 orbits Halo orbit around Sun-Earth Lagrange Point L1 (~1.5 million km from Earth) for uninterrupted solar observation.',
        ],
        prelimsFacts: [
          'NavIC (IRNSS) uses 7 satellites (3 GEO + 4 GSO) providing <20m positional accuracy across India + 1,500 km radius.',
          'Agni-V is a 5,000+ km range ICBM with MIRV (Multiple Independently Targetable Re-entry Vehicle) capability tested under Mission Divyastra.',
        ],
        mainsAngle:
          'Discuss how India’s Space Policy 2023 and Hyderabad’s private space-tech ecosystem (Skyroot, Dhruva Space) are reshaping commercial launch markets.',
        estimatedMinutes: 50,
      },
      {
        id: 'sci-ch2',
        title: '2. Biotechnology, Health, AI, Quantum & Energy Tech',
        topics: [
          'CRISPR-Cas9, CAR-T Cell Therapy, mRNA Vaccines, Genome India Project, Stem Cells, GM Crops (DMH-11)',
          'IndiaAI Mission, National Quantum Mission (Qubits), Semicon India, 5G/6G, Web3',
          'India 3-Stage Nuclear Programme (PHWR, FBR, Thorium AHWR), Green Hydrogen Mission',
        ],
        highYieldNotes: [
          'CRISPR-Cas9 acts as programmable molecular scissors using guide RNA + Cas9 endonuclease; used in Sickle Cell Disease gene therapy.',
          'Three-Stage Nuclear Programme (Homi Bhabha): Stage 1 PHWR (Natural U -> Plutonium-239) -> Stage 2 Fast Breeder Reactor (Pu-239 + U-238 + Th-232 -> U-233) -> Stage 3 Thorium-based AHWR.',
          'National Quantum Mission targets intermediate-scale quantum computers (50–1000 physical qubits in 8 years) and 2,000 km quantum key distribution.',
        ],
        prelimsFacts: [
          'NexCAR19 is India’s first indigenously developed CAR-T cell therapy (IIT Bombay + Tata Memorial).',
          'Green Hydrogen is produced via electrolysis powered strictly by renewable electricity (unlike Grey/Blue hydrogen from methane).',
        ],
        mainsAngle:
          'Evaluate India’s BioE3 policy and Genome Valley (Hyderabad) leadership in biopharma, vaccines, and ethical AI governance.',
        estimatedMinutes: 55,
      },
    ],
  },
  {
    id: 'rs-aggarwal-di',
    title: 'Data Interpretation (Quantitative Aptitude)',
    authors: 'R.S. Aggarwal (Pie, Bar, Line & Table Practice)',
    category: 'national',
    subject: 'Data Interpretation',
    papers: ['Prelims', 'Paper V (S&T & DI)'],
    priority: 'Non-Negotiable',
    description:
      'Focused practice exclusively on Pie Charts, Bar Graphs, Line Graphs, and Data Tables with mental math ratio/percentage shortcuts for Paper V & Prelims.',
    chapters: [
      {
        id: 'di-ch1',
        title: '1. Core DI Toolkit: Fractions, % Change & Degree-to-Percent',
        topics: [
          'Reciprocal percentage equivalents (1/2 to 1/20) for 10-second mental calculation',
          'Pie Chart Degree Rule: 1% = 3.6° | 10% = 36° | Central Angle = (Value / Total) × 360°',
          'Percentage Change vs Percentage Point Difference; CAGR & Weighted Average pitfalls',
        ],
        highYieldNotes: [
          'Golden Rule of Pie Charts: Never convert every sector to absolute numbers unless asked! Compare ratios/differences directly in % or degrees first, and multiply by Total only once at the end.',
          'Fraction Cheat Table: 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%, 1/12 = 8.33%, 1/15 = 6.67%.',
          'Successive % Change: a + b + (ab/100). If a quantity increases by 20% and decreases by 20%, net change = -4%.',
        ],
        prelimsFacts: [
          'In TSPSC Mains Paper V, Data Interpretation carries significant marks alongside S&T — show crisp step-by-step tabular working!',
          'Watch out for "by what % is A more than B" [(A-B)/B × 100] vs "A is what % of B" [(A/B) × 100].',
        ],
        mainsAngle:
          'Write clean structured answers in Mains Paper V DI: state formula, substitute tabular values clearly, box final units.',
        estimatedMinutes: 40,
      },
      {
        id: 'di-ch2',
        title: '2. Pie Charts, Bar Graphs, Line Graphs & Multi-Column Tables',
        topics: [
          'Double Pie Charts (Total vs Sub-distribution ratios)',
          'Stacked & Grouped Bar Graphs (Revenue vs Expenditure, Profit % = (Rev-Exp)/Exp × 100)',
          'Line Graphs (Growth rate inflection points, Export-Import deficits)',
          'Missing-Data Tables (Ratio + Total deduction)',
        ],
        highYieldNotes: [
          'Profit % Formula in DI: Unless specified on Revenue, Profit % = [(Income - Expenditure) / Expenditure] × 100.',
          'Approximation Technique: Round 3-4 digit denominators to 2 significant digits and track direction of rounding to eliminate 2-3 MCQ options in <15 seconds.',
          'Practice all 4 visual chart sets inside the Mocks -> DI Lab tab right now!',
        ],
        prelimsFacts: [
          'For Line Graph steepest growth, check % growth [(Y2-Y1)/Y1], NOT just absolute vertical rise (Y2-Y1).',
        ],
        mainsAngle:
          'Double-check units (Crores vs Lakhs, Metric Tonnes vs Quintals) before closing every Mains DI sub-question.',
        estimatedMinutes: 50,
      },
    ],
  },
];
