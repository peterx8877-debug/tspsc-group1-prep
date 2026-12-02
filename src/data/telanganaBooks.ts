import type { BookModule } from '../types';

export const TELANGANA_BOOKS: BookModule[] = [
  {
    id: 'ts-history-telugu-akademi',
    title: 'History & Culture of Telangana (English Ed.)',
    authors: 'Telugu Akademi + Telangana History by V. Prakash',
    category: 'telangana',
    subject: 'Telangana History & Culture',
    papers: ['Prelims', 'Paper II (History & Geography)'],
    priority: 'Non-Negotiable',
    description:
      'Dual combo of Telugu Akademi authoritative textbook + V. Prakash Mains-style bullet notes covering Satavahanas to Asaf Jahis, Folk Culture, Architecture & Literature.',
    chapters: [
      {
        id: 'tsh-ch1',
        title: '1. Pre-Historic Telangana, Satavahanas, Ikshvakus & Vishnukundinas',
        topics: [
          'Megalithic sites, Kotilingala (Karimnagar), Kondapur, Dhulikatta, Phanigiri',
          'Satavahanas (Gautamiputra Satakarni, Hala Gatha Saptasati, Nasik/Nanaghat inscriptions)',
          'Ikshvakus (Vijayapuri/Nagarjunakonda), Vishnukundinas (Keesaragutta, Indrapalanagara)',
        ],
        highYieldNotes: [
          'Kotilingala (Jagtial/Karimnagar) yielded pre-Satavahana coins (Gobhadra, Samigopa) and Simuka coins — critical archaeological evidence of Telangana’s early state formation.',
          'Satavahana society: Matronymic names (Gautamiputra, Vasisthiputra) with patriarchal succession; Prakrit official language; brisk Roman trade (Kondapur terracotta coin moulds).',
          'Vishnukundinas: Madhavavarman II performed Ashvamedha & Hiranyagarbha; Undavalli & Mogalrajapuram caves.',
        ],
        prelimsFacts: [
          'Phanigiri (Suryapet district) is a major Mahayana Buddhist site yielding limestone toranas and lead coins.',
          'Hala authored Gatha Saptasati (700 verses in Maharashtri Prakrit); Gunadhya composed Brihatkatha in Paisachi Prakrit.',
        ],
        mainsAngle:
          'V. Prakash Mains Bullet Template: Highlight Satavahana agrarian economy, guild (Shreni) banking, and Buddhist patronage across Telangana.',
        estimatedMinutes: 50,
      },
      {
        id: 'tsh-ch2',
        title: '2. Chalukyas (Vemulawada & Mudigonda) & Kakatiya Golden Age',
        topics: [
          'Vemulawada Chalukyas (Arikesari II, Pampa Adikavi), Mudigonda Chalukyas',
          'Kakatiyas: Rudradeva (Thousand Pillar), Ganapatideva (Motupalli Abhaya Shasana), Rudrama Devi (Marco Polo), Prataparudra',
          'Nayankara System, Chain-Link Irrigation Tanks (Ramappa, Pakhal, Laknavaram), Perini Sivatandavam',
        ],
        highYieldNotes: [
          'Kakatiya Tank Irrigation: Engineering marvel of chain-of-tanks (Golusu Kattu Cheruvulu) utilizing undulating granite topography — inspiration for Mission Kakatiya.',
          'Ramappa Temple (Palampet, Mulugu district, UNESCO World Heritage Site 2021): Built 1213 CE by Recharla Rudra under Ganapatideva; famous for floating bricks, sandbox foundation & sculptural brackets.',
          'Ganapatideva shifted capital from Hanumakonda to Orugallu (Warangal) and issued Motupalli Charter encouraging maritime foreign trade.',
        ],
        prelimsFacts: [
          'Nayankara system assigned land (Nayankaram) to military chiefs (Nayakas) in return for maintaining troops; later evolved in Vijayanagara.',
          'Jayapa Senani authored Nritta Ratnavali documenting Perini Sivatandavam dance form.',
        ],
        mainsAngle:
          'Evaluate the Kakatiya dynasty’s contribution to decentralized agrarian irrigation, temple architecture, and Telugu literary revival.',
        estimatedMinutes: 60,
      },
      {
        id: 'tsh-ch3',
        title: '3. Qutb Shahis of Golconda & Asaf Jahis (Nizams)',
        topics: [
          'Qutb Shahis (Quli Qutb Shah, Ibrahim Qutb Shah "Malkibharama", Mohd Quli - Charminar/Bhagyanagar)',
          'Asaf Jahis: Nizam-ul-Mulk (1724), Salar Jung I Reforms (Zila-bandi, Hali Sicca, Judiciary, Railways)',
          'Mir Osman Ali Khan: Osmania University (1918), High Court, Nizam Sagar, Singareni, Industrialization',
        ],
        highYieldNotes: [
          'Ibrahim Quli Qutb Shah patronized Telugu poets (Addanki Gangadhara, Kandukuri Rudrakavi) and earned the title "Malkibharama"; built Hussain Sagar (by Hussain Shah Wali).',
          'Salar Jung I (Diwan 1853–1883) modernized Hyderabad: abolished farming out of revenue, introduced Zila-bandi (districts/taluks), Mint/Hali Sicca currency, Postal & Police departments, and Chaderghat schools.',
          'Mir Osman Ali Khan established Osmania University (1918 — first university with an Indian language Urdu as medium) and Translation Bureau.',
        ],
        prelimsFacts: [
          'Charminar built in 1591 by Muhammad Quli Qutb Shah (who also authored Kulliyat-e-Quli Qutb Shah in Dakhani Urdu).',
          'Golconda diamonds (Koh-i-Noor, Hope, Regent) came mainly from Kollur mines along Krishna River.',
        ],
        mainsAngle:
          'Compare Qutb Shahi Indo-Persian cultural synthesis with Salar Jung I administrative modernization in Hyderabad State.',
        estimatedMinutes: 60,
      },
      {
        id: 'tsh-ch4',
        title: '4. Cultural Awakening, Armed Struggle & Telangana Folk Heritage',
        topics: [
          'Andhra Jana Sangham (1921), Andhra Mahasabha (1930, Suravaram Pratapa Reddy - Golconda Patrika)',
          'Library Movement (Srikrishna Devaraya Andhra Bhasha Nilayam, 1901), Adi-Hindu Movement (Bhagya Reddy Varma)',
          'Tribal Revolt (Komaram Bheem - "Jal, Jangal, Jameen"), Telangana Armed Struggle (1946–51, Doddi Komaraiah, Chakali Ilamma)',
          'Festivals (Bathukamma, Bonalu, Sammakka-Saralamma Medaram Jatara), Arts (Cheriyal, Nirmal, Pochampally Ikat, Bidri)',
        ],
        highYieldNotes: [
          'Telangana Peasant Armed Struggle (1946–51): Opposed Vetti (forced bonded labor), Deshmukhs/Jagirdars (Visnoor Ramachandra Reddy), and Razakars; redistributed ~10 lakh acres; directly influenced Vinoba Bhave’s Bhoodan Movement (Pochampally, 1951)!',
          'Komaram Bheem (Gond leader, Jodeghat, Asifabad) coined "Jal, Jangal, Jameen" resisting Nizam forest & revenue oppression (1940).',
          'Medaram Sammakka-Saralamma Jatara (Mulugu) is Asia’s largest tribal congregation (held biennially on Magha Shuddha Purnima).',
        ],
        prelimsFacts: [
          'GI-tagged Telangana crafts: Pochampally Ikat, Nirmal Toys/Paintings, Cheriyal Scroll Paintings, Pembarthi Metal Craft, Karimnagar Silver Filigree, Gadwal & Narayanpet Sarees.',
          'Operation Polo (Sep 13–17, 1948, led by Maj. Gen. J.N. Chaudhuri) integrated Hyderabad State into the Indian Union.',
        ],
        mainsAngle:
          'Trace the ideological progression from early Telugu Library Movement (1901) to Telangana Armed Struggle (1946–51) and Bhoodan.',
        estimatedMinutes: 55,
      },
    ],
  },
  {
    id: 'ts-geography-telugu-akademi',
    title: 'Geography of Telangana (English Ed.)',
    authors: 'Telugu Akademi',
    category: 'telangana',
    subject: 'Telangana Geography',
    papers: ['Prelims', 'Paper II (History & Geography)'],
    priority: 'Core',
    description:
      'Spatial & resource geography of Telangana’s 33 districts: physiography, Godavari-Krishna river systems, irrigation projects, soils, forests, minerals, and demography.',
    chapters: [
      {
        id: 'tsg-ch1',
        title: '1. Physiography, 33 Districts & Agro-Climatic Zones',
        topics: [
          'Borders (Maharashtra, Chhattisgarh, Karnataka, Andhra Pradesh), Lat/Long extent (15°46′N to 19°47′N)',
          'Deccan Plateau, Ghats & Hills (Sahyadri/Nirmal, Balaghat, Rakhi, Ananthagiri, Nallamala, Devarakonda)',
          'Agro-Climatic Zones: Northern, Central & Southern Telangana Zones; Monsoon & Urban Heat Island',
        ],
        highYieldNotes: [
          'Telangana is a landlocked plateau state (area ~1,12,077 sq km, 11th largest in India) sloping from West/North-West toward South-East.',
          '33 Districts reorganized (2016 + Mulugu & Narayanpet in 2019): Largest by area is Bhadradri Kothagudem; smallest is Hyderabad; highest population is Hyderabad.',
          'Doli Gutta (965 m, Jayashankar Bhupalpally / Mulugu border) is the highest peak in Telangana.',
        ],
        prelimsFacts: [
          'Borders with 4 states: Maharashtra (longest border), Karnataka, Chhattisgarh, Andhra Pradesh.',
          'Red soils (Chalka & Dubba) cover ~48% of Telangana, followed by Black Regur (~25%).',
        ],
        mainsAngle:
          'Explain how Telangana’s semi-arid Deccan plateau slope & hard granite geology historically necessitated tank cascades and lift irrigation.',
        estimatedMinutes: 45,
      },
      {
        id: 'tsg-ch2',
        title: '2. River Basins, Irrigation Projects, Forests & Minerals',
        topics: [
          'Godavari Basin (~79% drainage): Kaleshwaram, Sri Ram Sagar (SRSP), Kaddam, Devadula, Sita Rama',
          'Krishna Basin: Nagarjuna Sagar, Srisailam, Jurala, Palamuru-Rangareddy, Nettempadu, Kalwakurthy',
          'Forests (~24% cover): Amrabad & Kawal Tiger Reserves, Kinnerasani, Eturnagaram, Pocharam',
          'Minerals: Singareni Coal (Godavari Valley), Limestone (Nalgonda/Adilabad/Vikarabad), Granite, Uranium (Lambapur-Peddagattu)',
        ],
        highYieldNotes: [
          'Godavari enters Telangana at Kandakurthy (Nizamabad) where Manjira & Haridra join (Triveni Sangamam); Pranahita joins at Kaleshwaram; Indravati & Sabari join lower down.',
          'Kaleshwaram Lift Irrigation Project (KLIP): Multi-stage lift at Medigadda/Annaram/Sundilla barrages across Godavari-Pranahita.',
          'Singareni Collieries Company Ltd (SCCL) operates along the Pranhita-Godavari Valley coal belt across Adilabad, Mancherial, Peddapalli, Bhupalpally, Kothagudem & Khammam.',
        ],
        prelimsFacts: [
          'Nallamala Hills host Amrabad Tiger Reserve (Nagarkurnool/Nalgonda); Kawal Tiger Reserve is in Mancherial/Adilabad.',
          'Manjira River (tributary of Godavari) hosts Singur & Nizam Sagar projects.',
        ],
        mainsAngle:
          'Analyze Krishna and Godavari water-sharing tribunals (Bachawat & Brijesh Kumar) and Telangana’s irrigation utilization strategies.',
        estimatedMinutes: 55,
      },
    ],
  },
  {
    id: 'ts-economy-socio-outlook',
    title: 'Telangana Economy + Socio-Economic Outlook (Planning Dept)',
    authors: 'Telugu Akademi + Govt. of Telangana Planning Dept.',
    category: 'telangana',
    subject: 'Telangana Economy & Policies',
    papers: ['Prelims', 'Paper IV (Economy & Dev)'],
    priority: 'Non-Negotiable',
    description:
      'Non-negotiable Paper IV combo: Telugu Akademi conceptual economy paired with latest Telangana Socio-Economic Outlook data, GSDP trends, TS-iPASS, Welfare & State Finances.',
    officialLinks: [
      {
        label: 'Government of Telangana Portal (Socio-Economic Outlook)',
        url: 'https://www.telangana.gov.in/',
        note: 'Access Planning Department -> Socio-Economic Outlook English PDF & Budget publications',
      },
    ],
    chapters: [
      {
        id: 'tse-ch1',
        title: '1. Socio-Economic Outlook: GSDP, Per Capita Income & Sectoral Shares',
        topics: [
          'GSDP at Constant (2011-12) vs Current Prices; Telangana Share in National GDP (~4.9–5.1%)',
          'Services (~63%+), Industry (~18–19%), Agriculture & Allied (~17–18%) structural shift',
          'Per Capita Income (consistently among top major states) & Urban-Rural / District disparities',
        ],
        highYieldNotes: [
          'Telangana’s GSDP is heavily Services-driven (IT/ITeS exports, Real Estate, Trade, Financial Services concentrated around Hyderabad Ranga Reddy Medchal-Malkajgiri).',
          'In Mains Paper IV, ALWAYS quote 3 core Socio-Economic Outlook figures: (1) Current-price GSDP & growth rate, (2) Per Capita Income vs India average, and (3) Sectoral GVA contribution (Services > Industry > Agri).',
          'Agricultural diversification trend: Paddy dominance post-irrigation vs State push for Oil Palm, Horticulture, Dairy & Fisheries.',
        ],
        prelimsFacts: [
          'Telangana leads India in IT export growth hubs (T-Hub 2.0, WE-Hub) and Bulk Drug / Vaccine manufacturing (Genome Valley — ~33% global vaccine output).',
        ],
        mainsAngle:
          'Address spatial economic concentration around Hyderabad Metropolitan Region versus lagging peripheral districts using Socio-Economic Outlook indicators.',
        estimatedMinutes: 60,
      },
      {
        id: 'tse-ch2',
        title: '2. Agriculture, Industrial Policy (TS-iPASS), Welfare & State Finances',
        topics: [
          'Rythu Bharosa / Rythu Bandhu, Crop Loan Waiver, Rythu Bima, Mission Kakatiya, Free Power',
          'TS-iPASS (Self-Certification, 15-day clearance), T-IDEA, T-PRIDE, Pharma/Textiles (Kakatiya Mega Textile Park)',
          'Six Guarantees & Welfare Architecture (Mahalakshmi, Gruha Jyothi, Indiramma Indlu, Yuva Vikasam, Cheyutha)',
          'State Own Tax Revenue (SGST, Excise, Stamps & Registration), Fiscal Deficit, FRBM & Debt-to-GSDP ratio',
        ],
        highYieldNotes: [
          'TS-iPASS (Telangana State Industrial Project Approval and Self-Certification System, 2014): Legal right to clearances within 15 days for mega projects; deemed approval if delayed.',
          'Telangana’s Revenue Receipts rely heavily on Own Tax Revenue (~75%+ of tax receipts: SGST, State Excise, VAT on fuel, Stamps & Registration), making it fiscally distinct from transfer-dependent states.',
          'Off-budget borrowings (special purpose vehicles for irrigation/power) vs FRBM fiscal deficit limits is a recurring analytical Mains Paper IV theme.',
        ],
        prelimsFacts: [
          'Kakatiya Mega Textile Park is located at Warangal (Fibre-to-Fabric integrated park).',
          'T-PRIDE specifically incentivizes SC/ST and women industrial entrepreneurs.',
        ],
        mainsAngle:
          'Critically evaluate the balance between welfare/guarantee commitments, agricultural subsidies, and capital expenditure sustainability in Telangana.',
        estimatedMinutes: 65,
      },
    ],
  },
  {
    id: 'ts-movement-paper6',
    title: 'Telangana Movement & State Formation (Paper VI)',
    authors: 'Telugu Akademi + V. Prakash (English Structured Notes)',
    category: 'telangana',
    subject: 'Telangana Movement (Paper VI)',
    papers: ['Prelims', 'Paper VI (Telangana Movement)'],
    priority: 'Non-Negotiable',
    description:
      'Dedicated 150-mark Paper VI preparation from 1948–2014 across three phases: Idea of Telangana, Mobilisation Phase, and Formation of Telangana State.',
    chapters: [
      {
        id: 'tsm-ch1',
        title: '1. Phase I (1948–1970): Merger, Mulki Rules, Gentlemen’s Agreement & 1969 Agitation',
        topics: [
          'Mulki Rules (1919 Firman of Mir Osman Ali Khan), 1952 Non-Mulki Go Back / City College Firing',
          'States Reorganisation Commission (Fazl Ali, 1953–55) recommendations on Hyderabad State',
          'Gentlemen’s Agreement (Feb 20, 1956) — 14 Points, Regional Committee, Surplus Revenue violations',
          '1969 Jai Telangana Movement (Ravindranath fast, TPS - Marri Channa Reddy, Eight-Point & Five-Point Formulas)',
        ],
        highYieldNotes: [
          'Fazl Ali SRC (1955, Para 382–386) actually recommended keeping Telangana as a separate state ("Hyderabad State") till 1961 before considering merger with Andhra if 2/3rd of Telangana legislators agreed!',
          'Gentlemen’s Agreement (Feb 20, 1956) signed at Hyderabad House, New Delhi by 4 Andhra + 4 Telangana leaders (incl. Burgula Ramakrishna Rao, K.V. Ranga Reddy, Marri Channa Reddy); key clauses on CM/DyCM rotation, Mulki rules, Telangana Regional Committee, and surplus revenue expenditure were breached.',
          '1969 Agitation: 369+ youth died; Telangana Praja Samithi (TPS) won 10 of 14 Lok Sabha seats in 1971.',
        ],
        prelimsFacts: [
          'Six-Point Formula (Sep 21, 1973) led to 32nd Constitutional Amendment inserting Article 371D & 371E and Presidential Order (1975).',
          'Kumar Lalit Committee (1969) & Bhargava Committee quantified Telangana revenue surpluses diverted to Andhra.',
        ],
        mainsAngle:
          'V. Prakash Structured Answer: List the 14 clauses of Gentlemen’s Agreement (1956) and analyze how their non-implementation triggered the 1969 mass agitation.',
        estimatedMinutes: 65,
      },
      {
        id: 'tsm-ch2',
        title: '2. Phase II (1971–1990): Presidential Order, G.O. 610 & Cultural Revival',
        topics: [
          'Six-Point Formula (1973), 32nd Amendment (Art 371D), Six Zones & Local Cadre Reservation',
          'Jai Andhra Movement (1972) & Supreme Court validation of Mulki Rules (1972)',
          'G.O.Ms.No. 610 (Dec 30, 1985) & Girglani Commission Report (2001–2004)',
          'Literary/Cultural Assertion (Kaloji, Dasarathi, Gaddar, Jana Natya Mandali, Naxalite & Civil Liberties context)',
        ],
        highYieldNotes: [
          'G.O. 610 (1985) ordered repatriation of non-locals recruited in violation of Presidential Order (1975) in Zones V & VI (Telangana) back to native zones by Mar 31, 1986 — largely unimplemented.',
          'Girglani Commission (appointed 2001, final report 2004) documented 18 categories of Presidential Order violations affecting ~58,000+ posts in Telangana.',
        ],
        prelimsFacts: [
          'Presidential Order 1975 divided Andhra Pradesh into 6 Zones: Telangana fell under Zone V (Adilabad, Karimnagar, Warangal, Khammam) & Zone VI (Hyderabad, RR, Nizamabad, Medak, Mahabubnagar, Nalgonda).',
        ],
        mainsAngle:
          'Explain the significance of G.O. 610 and Girglani Commission findings in establishing empirical evidence of employment injustice.',
        estimatedMinutes: 50,
      },
      {
        id: 'tsm-ch3',
        title: '3. Phase III (1991–2014): Intellectual Forums, TRS, Mass Protests & AP Reorganisation Act',
        topics: [
          '1990s Forums: Telangana Information Trust (Prabhakar), Bhuvanagiri & Warangal Declarations (1997), Prof. Jayashankar',
          'TRS Formation (April 27, 2001 by K. Chandrashekar Rao), UPA Common Minimum Programme (2004), Pranab Mukherjee Sub-Committee',
          '2009–2013 Mass Agitation: KCR Fast-unto-death (Nov 29, 2009), Dec 9 Statement, Telangana JAC (Prof. Kodandaram)',
          'Unique Protest Forms: Sakala Janula Samme (42 days), Million March, Sagara Haram, Vanta-Varpu, Palle Palle Pattala Paiki',
          'Srikrishna Committee (2010 — 6 Options), AP Reorganisation Act 2014 (Sections, Schedules & Appointed Day June 2, 2014)',
        ],
        highYieldNotes: [
          'Prof. Kothapalli Jayashankar articulated the "Three Core Grievances" framework: Neellu (Water), Nidhulu (Funds), Niyamakalu (Jobs/Appointments).',
          'Srikrishna Committee (Feb–Dec 2010) evaluated 6 options; Option 6 (Bifurcation of AP into Telangana & Seemandhra with Hyderabad as capital of Telangana) ultimately prevailed politically.',
          'AP Reorganisation Act 2014: Passed Lok Sabha Feb 18, Rajya Sabha Feb 20, Presidential Assent Mar 1, Appointed Day June 2, 2014; 108 Sections & 13 Schedules (Schedule IX & X public institutions/corporations; Sec 8 Hyderabad Law & Order; Sec 95 Education; Polavaram 7 mandals transferred).',
        ],
        prelimsFacts: [
          'Sakala Janula Samme (Sep 13 – Oct 24, 2011): 42-day general strike uniting employees, teachers, RTC, Singareni, students & lawyers.',
          'Telangana Rashtra Samithi (TRS) was founded at Jaladrushyam, Hyderabad on April 27, 2001.',
        ],
        mainsAngle:
          'Evaluate the unique democratic protest repertoire (Sakala Janula Samme, Dhoom Dham, Vanta-Varpu) and analyze key unresolved clauses of AP Reorganisation Act 2014.',
        estimatedMinutes: 70,
      },
    ],
  },
  {
    id: 'ca-monthly-compilations',
    title: 'Daily Current Affairs, Essay & Monthly Compilations',
    authors: 'The Hindu, Indian Express, Telangana Today + Vision IAS & Shine India',
    category: 'current_affairs',
    subject: 'Current Affairs & Essay',
    papers: ['Prelims', 'Paper I (Essay)', 'Paper III (Society & Polity)', 'Paper IV (Economy & Dev)', 'Paper V (S&T & DI)'],
    priority: 'Non-Negotiable',
    description:
      'Auto-updated every morning at 6:00 AM IST via public RSS feeds + monthly archive rollups structured around Vision IAS (National) & Shine India (Telangana) themes.',
    officialLinks: [
      {
        label: 'Press Information Bureau (PIB)',
        url: 'https://www.pib.gov.in/',
        note: 'Official Government of India press releases & policy announcements',
      },
      {
        label: 'TGPSC Official Portal',
        url: 'https://www.tgpsc.gov.in/',
        note: 'Official TGPSC / TSPSC exam notifications, syllabus PDFs & announcements',
      },
    ],
    chapters: [
      {
        id: 'ca-ch1',
        title: '1. Daily Newspaper Protocol: The Hindu / Indian Express + Telangana Today',
        topics: [
          'National Editorials & Explained (Constitutional judgements, RBI/Budget, Space/AI)',
          'Hyderabad / Telangana Today (State Schemes, Irrigation, Municipal, IT/Pharma investments)',
          'Daily 5-Question Prelims Recall + 1 Essay Framework extraction',
        ],
        highYieldNotes: [
          'Paper I (General Essay — 150 Marks): 3 sections × 50 marks (Current Socio-Political, Socio-Economic/Telangana, Science/Environment/Culture). Always weave 1 National + 1 Telangana concrete case study into every essay!',
          'Read newspapers through the Syllabus Lens: Skip political rhetoric/crime; extract Constitutional Articles, Committee names, Indices/Ranks, Supreme Court rulings, and Telangana GOs/schemes.',
        ],
        prelimsFacts: [
          'This app auto-updates Today’s Current Affairs tab every day at 6:00 AM IST with categorised briefs & daily MCQs.',
        ],
        mainsAngle:
          'Practice writing 1 structured Essay outline every 3 days using the Essay Builder in the Mocks tab.',
        estimatedMinutes: 30,
      },
      {
        id: 'ca-ch2',
        title: '2. Monthly Compilation Protocol: Vision IAS (National) + Shine India (Telangana)',
        topics: [
          'Monthly National Polity, Economy, IR, Environment & S&T Consolidation',
          'Monthly Telangana Schemes, Awards, Infrastructure, Appointments & Sports',
          '3-Pass Monthly Revision before Prelims & Mains',
        ],
        highYieldNotes: [
          'Use the Monthly Digest inside Today -> Monthly Rollup to track cumulative themes generated from your daily updates alongside Vision IAS (National) and Shine India (Telangana) checklists.',
          'Maintain a 1-page Telangana Data Sheet in Vault updated every month with latest GSDP, rainfall/reservoir levels, IT/pharma export milestones, and welfare beneficiary numbers.',
        ],
        prelimsFacts: [
          'Last 12 months of Telangana + National Current Affairs typically contribute 35–45% of Prelims GS questions.',
        ],
        mainsAngle:
          'Link current affairs facts into Mains answers as "Value-Addition Boxes" (Data / Case Study / SC Verdict / Committee).',
        estimatedMinutes: 30,
      },
    ],
  },
];
