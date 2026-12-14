import { MasterCompendium } from './types';

export const POLITY_COMPENDIUM: MasterCompendium = {
  id: 'indian-polity-constitution',
  subjectId: 'polity',
  badge: 'UP TGT GS + PRT GK',
  title: 'Indian Polity, Constitution & Education Provisions',
  hindiTitle: 'भारतीय संविधान, राजव्यवस्था एवं शिक्षा संबंधी संवैधानिक प्रावधान',
  subtitle: 'Constitutional History (1773–1947), Preamble, FR/DPSP/FD, Union & State Executives, Judiciary, Panchayati Raj, Statutory Bodies, Art. 21A–350B, RTE Act 2009 & UPESSC Act',
  sourceNote: 'India Code, Legislative Dept (Ministry of Law), ECI Seat Data, UPESSC Act 2023/2026 & NCERT Polity.',
  mcqFilterSubject: 'Indian Polity & Constitution',
  sections: [
    {
      id: 'pol-const-dev',
      title: 'Section 1: Constitutional Development (1773–1947), Constituent Assembly & Borrowed Features',
      tables: [
        {
          title: 'Key Constitutional Acts (1773–1947)',
          headers: ['Milestone', 'Core Point', 'Exam Recall'],
          rows: [
            ['Regulating Act, 1773', 'Governor of Bengal became Governor-General of Bengal; Supreme Court at Calcutta (1774)', 'First parliamentary control over Company'],
            ['Pitt’s India Act, 1784', 'Board of Control; dual control', 'Political vs commercial control'],
            ['Charter Act, 1833 & 1853', '1833: GG of India + Law member added; 1853: Open competition for civil services', 'Centralisation & separation'],
            ['Government of India Act, 1858', 'Company rule ended; Crown rule began; Secretary of State + Viceroy (Canning)', 'After Revolt of 1857'],
            ['Indian Councils Acts 1861, 1892, 1909', '1861: Indians nominated; 1892: Budget discussion; 1909 (Morley-Minto): Separate electorates', 'Communal electorate (1909)'],
            ['Government of India Act, 1919', 'Dyarchy in provinces; bicameral central legislature; direct elections expanded', 'Transferred vs reserved subjects'],
            ['Government of India Act, 1935', 'Provincial autonomy; proposed federation; 3 legislative lists; Federal Court', 'Major constitutional blueprint'],
            ['Indian Independence Act, 1947', 'India & Pakistan dominions; British paramountcy ended; Constituent Assemblies sovereign', 'Partition & Independence']
          ]
        },
        {
          title: 'Constituent Assembly & Borrowed Features',
          headers: ['Element / Country', 'Key Facts / Borrowed Features'],
          rows: [
            ['Constituent Assembly', 'Cabinet Mission Plan 1946 (389 orig -> 299 post-Partition). 1st meeting 9 Dec 1946 (Temp Pres Dr Sachchidananda Sinha); Perm Pres Dr Rajendra Prasad (11 Dec 1946); Objective Resolution Nehru (13 Dec 1946, adopted 22 Jan 1947); Drafting Comm 29 Aug 1947 (Dr B.R. Ambedkar, 7 members). Adopted 26 Nov 1949; Enforced 26 Jan 1950 (2 yrs, 11 mos, 18 days; 11 sessions; 165 sittings).'],
            ['UK / USA / Ireland', 'UK: Parliamentary system, Rule of law, single citizenship, writs. USA: Fundamental Rights, judicial review, impeachment, Vice-President. Ireland: DPSP, President election method, nominated RS members.'],
            ['Canada / Australia / Germany / USSR', 'Canada: Strong Centre, residuary powers, Governor appt. Australia: Concurrent List, joint sitting. Weimar Germany: FR suspension in Emergency. USSR: Fundamental Duties + social/economic/political justice.'],
            ['France / South Africa / Japan / 1935', 'France: Republic, liberty, equality, fraternity. South Africa: Amendment procedure + RS elections. Japan: Procedure established by law. 1935 Act: Federal scheme, Governor office, judiciary, PSCs, emergency.']
          ]
        }
      ]
    },
    {
      id: 'pol-parts-fr-dpsp',
      title: 'Section 2: 25 Parts, 12 Schedules, Preamble, FRs (Arts 12–35), Writs, DPSPs & Duties',
      bullets: [
        'Constitution Structure: 25 Parts (incl. IVA, IXA, IXB, XIVA; Part VII omitted by 7th Amd 1956) and 12 Schedules.',
        'Preamble: Sovereign, Socialist, Secular, Democratic, Republic + Justice, Liberty, Equality, Fraternity. 42nd Amd (1976) added Socialist, Secular, Integrity. Berubari (1960) said not part; Kesavananda Bharati (1973) held Preamble IS part & amendable without destroying Basic Structure.',
        'Citizen-Only Fundamental Rights: Arts 15, 16, 19, 29, 30. Arts 14, 20, 21, 21A, 22, 23, 24, 25 apply to all persons.',
        'Fundamental Duties (Part IVA, Art 51A): 10 duties added by 42nd Amd 1976 (Swaran Singh Comm); 11th duty Art 51A(k) (education 6–14 yrs) added by 86th Amd 2002.'
      ],
      tables: [
        {
          title: 'Fundamental Rights & 5 Writs (Art. 32 SC / Art. 226 HC)',
          headers: ['Category / Writ', 'Articles / Target', 'Core Content & Exam Cue'],
          rows: [
            ['Right to Equality / Freedom', 'Arts 14–18 | Arts 19–22', '14 Equality before law; 15 No discrimination; 16 Public employment; 17 Untouchability; 18 Titles | 19 Six freedoms; 20 Conviction safeguards; 21 Life & liberty; 21A Education 6–14; 22 Detention'],
            ['Exploitation, Religion, Culture, Remedies', 'Arts 23–24 | 25–28 | 29–30 | 32', '23 Trafficking/begar; 24 Child labour (<14) | 25–28 Freedom of conscience | 29–30 Minorities rights | 32 Heart & soul (Dr Ambedkar)'],
            ['5 Writs (SC Art. 32, HC Art. 226)', 'Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo-Warranto', 'HC Art. 226 is WIDER than SC Art. 32 (FR + other legal purposes). Habeas Corpus ("Produce body"), Mandamus ("Command public duty"), Prohibition (stop ongoing trial), Certiorari (quash order), Quo-Warranto (check authority to hold office).']
          ]
        },
        {
          title: 'Directive Principles (Part IV, Arts 36–51 — Non-justiciable)',
          headers: ['Classification', 'Key Articles & Amendments'],
          rows: [
            ['Socialist / Gandhian / Liberal', 'Socialist: 38, 39, 39A (free legal aid), 41, 42, 43, 43A | Gandhian: 40 (Panchayats), 43 (cottage), 43B (co-ops), 46 (SC/ST), 47 (nutrition), 48 | Liberal: 44 (UCC), 45 (ECCE <6 yrs), 48A (environment), 49, 50 (sep judiciary-exec), 51 (int. peace)'],
            ['Key Amendments', '42nd (1976): 39A, 43A, 48A | 44th (1978): 38(2) | 86th (2002): Art 45 <6 yrs + 21A + 51A(k) | 97th (2011): 43B co-ops']
          ]
        }
      ]
    },
    {
      id: 'pol-exec-parl',
      title: 'Section 3: Union & State Executives, UP Legislature Seats, Bills & Committees',
      bullets: [
        '91st Amendment Act 2003: Total CoM (incl. PM/CM) capped at 15% of Lok Sabha / Assembly strength (min 12 in States). Strengthened 10th Schedule Anti-Defection (removed 1/3 split; only 2/3 merger survives; Kihoto Hollohan 1992).',
        'UP Seat Facts (ECI): Lok Sabha = 80, Rajya Sabha = 31, Vidhan Sabha = 403 elected, Vidhan Parishad = 100.',
        'Parliamentary Committees: PAC = 22 (15 LS + 7 RS, conventionally Opposition chair, audits past exp/CAG); Estimates = 30 (all LS); CoPU = 22 (15 LS + 7 RS).'
      ],
      tables: [
        {
          title: 'President vs Governor & Bill Procedures',
          headers: ['Point', 'Union / President', 'State / Governor'],
          rows: [
            ['Election / Removal', 'Elected MPs + elected MLAs of States & Delhi/Puducherry (35+ yrs); Impeachment Art 61', 'Appointed by President (pleasure doctrine); No impeachment procedure'],
            ['Pardon (Art 72 vs 161)', 'Includes court-martial & death sentence', 'Cannot pardon court-martial or pardon death sentence (can suspend/remit/commute)'],
            ['Ordinance (Art 123 vs 213)', 'Valid 6 weeks from Parliament reassembly', 'Valid 6 weeks from State Legislature reassembly'],
            ['Bills (Arts 110, 108, 117, 368)', 'Ordinary Bill: Joint sitting (Art 108) allowed. Money Bill (Art 110): LS only, Speaker certifies, RS has 14 days, NO joint sitting. Constitutional Amendment (Art 368): No joint sitting, President MUST assent.', 'Finance Bill Art 117(1) vs 117(3). Vice-President (Arts 63–71): elected by ALL MPs (elected + nominated) of LS & RS.']
          ]
        }
      ]
    },
    {
      id: 'pol-judiciary-panchayat',
      title: 'Section 4: Judiciary, Landmark Cases, Panchayati Raj (73rd/74th/PESA) & Bodies',
      tables: [
        {
          title: 'Supreme Court vs High Court, Landmark Cases & Panchayati Raj',
          headers: ['Topic / Act', 'Core Constitutional & Statutory Points'],
          rows: [
            ['SC (124–147) vs HC (214–231)', 'SC Judge retires 65 yrs (5 yr HC judge or 10 yr advocate or jurist); HC Judge retires 62 yrs (Allahabad HC is UP HC, 1866). Original (Art 131), Advisory (Art 143), Court of Record (129 vs 215).'],
            ['Landmark Cases', 'Golaknath (1967): Parl cannot amend FRs | Kesavananda (1973): Basic Structure Doctrine | Maneka Gandhi (1978): Fair procedure Art 21 | Minerva Mills (1980): FR–DPSP harmony | S.R. Bommai (1994): Federalism/Secularism, Art 356 judicial review.'],
            ['Panchayati Raj Committees (B-A-G-L)', 'Balwant Rai Mehta (1957, 3-tier) -> Ashok Mehta (1977/78, 2-tier) -> G.V.K. Rao (1985, Zila Parishad pivotal) -> L.M. Singhvi (1986, constitutional status).'],
            ['73rd (1992) vs 74th (1992) & PESA', '73rd: 24 Apr 1993, Part IX Arts 243–243O, 11th Sched 29 subjects, SEC 243K, SFC 243I, 1/3 women res. 74th: 1 Jun 1993, Part IXA Arts 243P–243ZG, 12th Sched 18 subjects. PESA 1996: Fifth Schedule areas only.'],
            ['Constitutional vs Statutory Bodies', 'ECI Art 324 (6yr/65); UPSC/State PSC 315–323 (6yr/65 UPSC, 62 SPSC; Governor appts SPSC, President removes under Art 317!); Finance Comm 280; CAG 148; NCSC 338, NCST 338A, NCBC 338B; 350B Linguistic Minorities Officer. Statutory: NITI (exec 2015), NHRC (1993), CVC (2003), CIC (2005), Lokpal (2013).']
          ]
        }
      ]
    },
    {
      id: 'pol-education-provisions',
      title: 'Section 5: Education Constitutional Articles, 86th Amendment, RTE Act 2009 & UPESSC',
      tables: [
        {
          title: 'Complete Education Constitutional & Statutory Matrix (High-Yield Teacher Exams)',
          headers: ['Provision / Act / Commission', 'Details & Exam Distinction'],
          rows: [
            ['Arts. 21A, 28, 29, 30', 'Art 21A (86th Amd 2002): Free & compulsory education 6–14 yrs (FR). Art 28: Religious instruction limits. Art 29: Cultural/script rights. Art 30: Minorities educational institutions.'],
            ['Arts. 41, 45, 46, 51A(k)', 'Art 41: Right to education within capacity. Art 45 (DPSP): State ECCE below 6 yrs. Art 46: SC/ST educational promotion. Art 51A(k) (FD): Parent/guardian duty 6–14 yrs.'],
            ['Arts. 337, 350A, 350B & 7th Sched', '350A: Mother-tongue instruction at primary stage for linguistic minorities. 350B: Special Officer. 42nd Amd 1976 moved Education from State List to Concurrent List Entry 25 (Union Entries 63–66 carve out).'],
            ['RTE Act, 2009 (w.e.f. 1 April 2010)', 'Classes I–VIII. Sec 12(1)(c): >=25% entry-level seats in unaided non-minority private schools for weaker sections. Sec 13: No capitation/screening. Sec 16 (2019 amd): Class 5/8 exams + re-exam. Sec 17: No corporal punishment. Sec 19: PTR/norms. Sec 21: SMC (3/4 parents). Sec 23: NCTE min teacher qual. Sec 24: No private tuition.'],
            ['Commissions, Policies & UPESSC', 'Radhakrishnan (1948–49) | Mudaliar Secondary (1952–53) | Kothari (1964–66, 10+2+3, 6% GDP) | NPE 1968, 1986/1992 (Op Blackboard), NEP 2020 (5+3+3+4, FLN) | UGC 1956 | NCTE 1993/1995 | UPESSC Act 2023 (UP Act 15 of 2023, Prayagraj HQ).']
          ]
        }
      ]
    }
  ],
  mnemonics: [
    { topic: '12 Schedules ("TEARS OF OLD PM")', mnemonic: 'T-E-A-R-S O-F O-L-D P-M', recall: '1 Territories, 2 Emoluments, 3 Oaths, 4 RS Seats, 5 Scheduled Areas, 6 Tribal Areas (NE), 7 Lists, 8 22 Languages, 9 Land Reforms, 10 Defection, 11 Panchayats (29), 12 Municipalities (18)' },
    { topic: '5 Writs ("Ha Ma Pro Ce Quo")', mnemonic: 'Habeas, Mandamus, Prohibition, Certiorari, Quo-Warranto', recall: 'Body present -> Duty command -> Stop trial -> Quash order -> Authority check' },
    { topic: 'Panchayati Raj ("B-A-G-L")', mnemonic: 'Balwant (1957) -> Ashok (1977) -> GVK Rao (1985) -> LM Singhvi (1986)', recall: '3-tier -> 2-tier -> Zila Parishad/dev -> Constitutional status' },
    { topic: 'Education Articles', mnemonic: '21A, 28, 29, 30, 41, 45, 46, 51A(k), 350A, 350B', recall: '21A = 6–14 FR | 45 = <6 ECCE | 51A(k) = Parent duty 6–14 | 350A = Mother tongue | 350B = Officer' }
  ],
  confusingPairs: [
    { pair: 'Art. 32 vs Art. 226', distinction: 'SC Art. 32 enforces FR only; HC Art. 226 covers FR + any other legal purpose', trap: 'Thinking Art. 32 is wider than Art. 226' },
    { pair: 'President vs Governor Pardon', distinction: 'President (Art 72) can pardon court-martial & death sentence; Governor (Art 161) cannot', trap: 'Assuming Governor can pardon death sentence' },
    { pair: 'UPSC vs State PSC Removal', distinction: 'Governor appoints SPSC members, but ONLY President removes them (Art. 317)', trap: 'Marking Governor as removing authority for UPPSC' },
    { pair: '73rd vs 74th Schedule Subjects', distinction: '11th Schedule (Panchayats) = 29 subjects; 12th Schedule (Municipalities) = 18 subjects', trap: 'Reversing 29 and 18' },
    { pair: 'Money Bill vs Financial Bill', distinction: 'Art. 110 strict definition (no joint sitting, RS 14 days); Art. 117 includes broader financial bills', trap: 'Equating every Financial Bill to Money Bill' }
  ],
  rapidChecklist: [
    '26 Nov 1949 = adopted; 26 Jan 1950 = enforced; 42nd Amd 1976 = Preamble words + FDs + Education Concurrent List.',
    '86th Amd 2002 = Art 21A + revised Art 45 (<6) + Art 51A(k); RTE Act 2009 effective 1 April 2010.',
    'UP Seats: Lok Sabha 80, Rajya Sabha 31, Vidhan Sabha 403, Vidhan Parishad 100.'
  ]
};

export const HISTORY_COMPENDIUM: MasterCompendium = {
  id: 'indian-history-movement',
  subjectId: 'history',
  badge: 'UP TGT GS + PRT GK',
  title: 'Indian History & Indian National Movement',
  hindiTitle: 'भारतीय इतिहास एवं राष्ट्रीय आंदोलन (UP ऐतिहासिक संदर्भ सहित)',
  subtitle: 'UPESSC/UPPSC PYQ Trend Lens, Ancient (IVC–Gupta), Medieval (Sultanate–Mughal–Bhakti/Sufi), Modern (1757–1947, 1857 Revolt, Reforms, Gandhian & Revolutionary Movements)',
  sourceNote: 'NCERT Themes in Indian History (I–III), UPPSC/UPESSC PYQ Analysis, National Archives & UNESCO.',
  mcqFilterSubject: 'History',
  sections: [
    {
      id: 'his-up-links',
      title: 'Section 1: UP-Centric Historical Linkages & Ancient India (IVC, Vedic, Jain, Buddhist, Maurya, Gupta)',
      tables: [
        {
          title: 'Uttar Pradesh Historical Map & Indus Valley Civilization (c. 2600–1900 BCE)',
          headers: ['Site / UP City', 'River / Discoverer / Dynasty', 'High-Yield Finding & Exam Cue'],
          rows: [
            ['Sarnath | Kaushambi | Kannauj | Jaunpur', 'UP Historical Belt', 'Sarnath: Buddha 1st sermon (Dharmachakra Pravartana) & Ashokan pillar | Kaushambi: Vatsa capital | Kannauj: Harsha & Tripartite struggle | Jaunpur: Sharqi Dynasty (Atala/Jama Masjid, Shiraz-i-Hind)'],
            ['Agra/Fatehpur | Meerut | Kanpur | Lucknow | Jhansi', 'Mughal & 1857 UP Centres', 'Agra (Sikandar Lodi 1504); Fatehpur Sikri (Akbar). 1857: Meerut (10 May), Kanpur (Nana Sahib/Tantia Tope), Lucknow (Begum Hazrat Mahal), Jhansi (Rani Lakshmibai), Bareilly (Khan Bahadur Khan), Allahabad (Liaquat Ali)'],
            ['Harappa | Mohenjo-daro | Lothal | Kalibangan | Dholavira | Alamgirpur', 'IVC Major Sites (1:2:4 brick ratio)', 'Harappa (Ravi, Sahni 1921, Granary) | Mohenjo-daro (Indus, Banerji 1922, Great Bath, Dancing Girl) | Lothal (Bhogava, Rao, Dockyard) | Kalibangan (Ghaggar, Ploughed field, fire altars) | Dholavira (Kutch, Joshi, Reservoirs, signboard) | Alamgirpur (Hindon, Meerut UP — easternmost IVC site)']
          ]
        },
        {
          title: 'Vedic Culture, Rigvedic Rivers, Jainism & Buddhism',
          headers: ['Tradition / Topic', 'Core Facts & UP TGT Traps'],
          rows: [
            ['Vedas & Rigvedic Rivers', 'Rigveda (10 Mandalas, 1028 hymns); Samaveda (music); Yajurveda (rituals); Atharvaveda (spells); Upanishads (Vedanta). Early Vedic (1500–1000 BCE): Pastoral, Sabha/Samiti/Vidatha. Later Vedic (1000–600 BCE): Iron, territorial janapadas. Rivers: Sindhu=Indus, Vitasta=Jhelum, Asikni=Chenab, Parushni=Ravi, Vipasha=Beas, Shutudri=Sutlej, Gomti=Gomal (NW, not UP Gomti!).'],
            ['Jainism (24 Tirthankaras)', '1st Rishabhanatha, 23rd Parshvanatha (4 vows), 24th Mahavira (Kundagrama, Nirvana Pavapuri; added Brahmacharya). Triratna: Samyak Darshana/Jnana/Charitra. Doctrines: Anekantavada, Syadvada. Councils: 1st Pataliputra (Sthulabhadra), 2nd Vallabhi (Devardhigani).'],
            ['Buddhism & 4 Councils', 'Birth Lumbini, Enlightenment Bodh Gaya, 1st Sermon Sarnath (Deer Park), Mahaparinirvana Kushinagar. 4 Noble Truths, Eightfold Path, Tripitaka (Vinaya, Sutta, Abhidhamma). Councils (Ra-Vai-Pat-Kash): 1st Rajagriha (483 BCE, Ajatashatru/Mahakassapa); 2nd Vaishali (Kalashoka/Sabbakami); 3rd Pataliputra (Ashoka/Moggaliputta Tissa); 4th Kashmir (Kanishka/Vasumitra-Ashvaghosha).']
          ]
        },
        {
          title: 'Mauryan Empire, Gupta Empire, Art & Architecture',
          headers: ['Dynasty / Art', 'Rulers, Inscriptions, Scholars & Temple Styles'],
          rows: [
            ['Mauryas (c. 322–185 BCE)', 'Chandragupta (Kautilya Arthashastra, Megasthenes Indica), Bindusara (Amitrochates), Ashoka (Kalinga War in Major Rock Edict XIII; Dhamma; Sarnath Schism Edict; Ahraura Mirzapur & Allahabad-Kosam pillars; Bhaga = 1/6th, Sita = crown land, Samaharta/Sannidhata).'],
            ['Guptas & Scholars', 'Chandragupta I (Maharajadhiraja), Samudragupta (Prayag Prashasti by Harisena on Allahabad pillar), Chandragupta II (Vikramaditya, Fa-Hien visit), Kumaragupta I (Nalanda), Skandagupta (Hunas/Sudarshana). Scholars: Kalidasa, Aryabhata, Varahamihira, Sushruta (surgery), Charaka (medicine).'],
            ['Architecture & Sculpture', 'Temples: Nagara (North, curvilinear shikhara/amalaka, Khajuraho), Dravida (South, pyramidal vimana/gopuram, Brihadisvara), Vesara (Deccan). Stupa (relic), Chaitya (prayer hall), Vihara (monastery). Sculptures: Gandhara (grey schist, Hellenistic), Mathura (red sandstone, indigenous), Amaravati (white limestone). Ellora Cave 16 Kailasa = Rashtrakuta Krishna I.']
          ]
        }
      ]
    },
    {
      id: 'his-medieval',
      title: 'Section 2: Medieval India — Delhi Sultanate (1206–1526), Mughals (1526–1857), Marathas & Bhakti-Sufi',
      tables: [
        {
          title: 'Delhi Sultanate, Battles & Mughal Administration',
          headers: ['Empire / Theme', 'Key Rulers, Battles, Policies & Terms'],
          rows: [
            ['Delhi Sultanate Dynasties ("Ma-Khi-Tu-Sa-Lo")', 'Mamluk (1206–90: Aibak Qutb Minar, Iltutmish tanka/jital/iqta, Razia, Balban blood & iron) -> Khilji (Alauddin: Diwan-i-Riyasat, Shahna-i-Mandi market control, Dagh/Chehra, Mongol defence) -> Tughlaq (MBT: capital transfer, token currency copper/brass, Doab tax, Qarachil; Firoz: canals, Diwan-i-Khairat/Bandagan) -> Sayyid -> Lodi (Sikandar founded Agra 1504; Ibrahim lost Panipat 1526).'],
            ['Landmark Battles (1192–1761)', '1192: 2nd Tarain (Ghori beat Prithviraj) | 1526: 1st Panipat (Babur beat Ibrahim Lodi) | 1527 Khanwa (Rana Sanga) | 1528 Chanderi | 1529 Ghaghra | 1539 Chausa & 1540 Kannauj (Sher Shah beat Humayun) | 1556 2nd Panipat (Akbar/Bairam) | 1757 Plassey | 1764 Buxar.'],
            ['Mughals, Sher Shah & Marathas', 'Babur (Baburnama Turkic); Sher Shah (Grand Trunk Road, Silver Rupiya, Patta/Qabuliat); Akbar (Sulh-i-Kul, Ibadat Khana, Din-i-Ilahi 1582, Mansabdari zat/sawar, Todar Mal Zabt/Dahsala, Ain-i-Akbari by Abul Fazl); Jahangir (Tuzuk-i-Jahangiri, painting, Thomas Roe); Shah Jahan (Taj, Red Fort, Peacock Throne); Aurangzeb (Deccan, jizya 1679, Bibi ka Maqbara). Shivaji (Raigad 1674, Ashtapradhan, Chauth 1/4 & Sardeshmukhi 10%).'],
            ['Bhakti & Sufi Movements', 'Advaita (Shankaracharya), Vishishtadvaita (Ramanuja); Nirguna (Kabir, Nanak, Ravidas); Saguna (Surdas Sursagar, Tulsidas Ramcharitmanas Awadhi, Mirabai, Chaitanya). Sufi: Chishti (Ajmer Moinuddin, Nizamuddin Auliya Delhi, Salim Chishti Fatehpur Sikri), Suhrawardi, Qadiri, Naqshbandi.']
          ]
        }
      ]
    },
    {
      id: 'his-modern',
      title: 'Section 3: Modern India & Freedom Struggle (1757–1947)',
      tables: [
        {
          title: 'British Expansion, Revenue Systems, 1857 Revolt & 19th-Century Reforms',
          headers: ['Area', 'High-Yield Facts, Years & Leaders'],
          rows: [
            ['European Arrival & Land Revenue', 'Portuguese (1498 Vasco da Gama, Goa 1510), Dutch (1602), English (1600), Danes (1616), French (1664; Wandiwash 1760). Plassey 1757, Buxar 1764 (Treaty of Allahabad 1765), Subsidiary Alliance (Wellesley 1798), Doctrine of Lapse (Dalhousie). Land Revenue: Permanent Settlement 1793 (Cornwallis, Zamindar); Ryotwari (Munro/Read, cultivator); Mahalwari 1822 (Holt Mackenzie/R.M. Bird, NW Provinces/UP!).'],
            ['1857 Revolt & 1858 Act', 'Immediate trigger: Enfield cartridges; Annexation of Awadh 1856. Meerut (10 May 1857), Delhi (Bahadur Shah Zafar/Bakht Khan), Kanpur (Nana Sahib/Tantia Tope), Lucknow (Begum Hazrat Mahal), Jhansi (Rani Lakshmibai vs Hugh Rose), Jagdishpur (Kunwar Singh), Allahabad (Liaquat Ali). GoI Act 1858 ended Company rule -> Crown/Secretary of State/Viceroy Canning.'],
            ['Socio-Religious Reforms & Acts', 'Atmiya Sabha (1815) & Brahmo Samaj (1828, Raja Rammohan Roy); Prarthana Samaj (1867); Arya Samaj (1875, Dayanand, Satyarth Prakash); Satyadhodhak Samaj (1873, Jyotiba Phule); Ramakrishna Mission (1897, Vivekananda); Aligarh (1875/77, Sir Syed); Deoband (1866). Acts: Sati Abolition 1829 (Bentinck), Widow Remarriage 1856 (Vidyasagar), Age of Consent 1891, Sarda Act 1929.']
          ]
        },
        {
          title: 'INC Sessions, Gandhian Era & Revolutionary/Constitutional Timeline (1885–1947)',
          headers: ['Phase', 'Chronological Landmarks (Must-Know Years)'],
          rows: [
            ['Key INC Sessions', '1885 Bombay (W.C. Bonnerjee, 72 delegates) | 1905 Banaras (Gokhale) | 1906 Calcutta (Naoroji, Swaraj) | 1907 Surat (Split) | 1911 Calcutta (Jana Gana Mana) | 1916 Lucknow (A.C. Mazumdar, Congress-League Pact) | 1924 Belgaum (Gandhi) | 1925 Kanpur (Sarojini Naidu — 1st Indian Woman Pres) | 1929 Lahore (J. Nehru, Poorna Swaraj, 26 Jan) | 1931 Karachi (Patel, FR).'],
            ['Gandhian Era (1917–1942)', 'Champaran (1917) -> Ahmedabad Mill / Kheda (1918) -> Rowlatt / Jallianwala Bagh (13 Apr 1919) -> Khilafat & Non-Cooperation (1920–22, withdrawn after Chauri Chaura 4 Feb 1922) -> Swaraj Party (1923) -> Simon Comm (1927/28) & Nehru Report (1928) -> Dandi March (12 Mar–6 Apr 1930, Civil Disobedience) -> Gandhi-Irwin Pact (5 Mar 1931) & 2nd RTC -> Poona Pact (1932) -> GoI Act (1935) -> Quit India (8 Aug 1942, Ballia parallel govt Chittu Pandey).'],
            ['Revolutionaries & 1940–47', 'Chapekar (1897), Abhinav Bharat (1904 Savarkar), Ghadar (1913), HRA (1924) & Kakori (9 Aug 1925: Bismil, Ashfaqulla, Lahiri, Roshan Singh), HSRA (1928: Azad, Bhagat Singh), Assembly Bombing (8 Apr 1929), Chittagong Raid (1930 Surya Sen), INA (Subhas Bose, Azad Hind Govt 1943). Sequence: August Offer (1940) -> Cripps Mission (1942) -> Wavell Plan (1945) -> Cabinet Mission (1946) -> RIN Mutiny (1946) -> Mountbatten Plan (3 Jun 1947) -> Independence Act (18 Jul 1947).']
          ]
        }
      ]
    }
  ],
  mnemonics: [
    { topic: 'Buddhist Councils ("Ra-Vai-Pat-Kash")', mnemonic: 'Rajagriha -> Vaishali -> Pataliputra -> Kashmir', recall: 'Presidents: Maha-Sabba-Mogga-Vasu (Mahakassapa, Sabbakami, Moggaliputta Tissa, Vasumitra)' },
    { topic: 'Sultanate Dynasties ("Ma-Khi-Tu-Sa-Lo")', mnemonic: 'Mamluk -> Khilji -> Tughlaq -> Sayyid -> Lodi', recall: '1206 -> 1290 -> 1320 -> 1414 -> 1451–1526' },
    { topic: 'Mughal Emperors ("Ba-Hu-Ak-Ja-Sha-Au")', mnemonic: 'Babur -> Humayun -> Akbar -> Jahangir -> Shah Jahan -> Aurangzeb', recall: '1526 -> 1530 -> 1556 -> 1605 -> 1628 -> 1658–1707' },
    { topic: '1940–47 Missions ("A-C-W-C-M-I")', mnemonic: 'August Offer 1940 -> Cripps 1942 -> Wavell 1945 -> Cabinet Mission 1946 -> Mountbatten 1947 -> Independence Act 1947', recall: 'Use exact dates in chronological MCQs!' }
  ],
  confusingPairs: [
    { pair: 'Cripps Mission (1942) vs Cabinet Mission (1946)', distinction: 'Cripps = wartime dominion offer; Cabinet Mission = constitution-making framework & 3-tier grouping', trap: 'Attaching provincial grouping to Cripps' },
    { pair: 'Kakori (1925) vs Chittagong Raid (1930)', distinction: 'Kakori (9 Aug 1925) = HRA train action in UP; Chittagong (18 Apr 1930) = Surya Sen armoury raid', trap: 'Confusing Surya Sen with Kakori' },
    { pair: 'HRA (1924) vs HSRA (1928)', distinction: 'HRA founded 1924 (Kanpur); reorganized as HSRA in 1928 (Feroz Shah Kotla, Delhi)', trap: 'Swapping years or full names' },
    { pair: 'Al-Hilal vs Kesari | Young India vs Harijan', distinction: 'Al-Hilal = Abul Kalam Azad; Kesari = Tilak; Young India & Harijan (1933) = Gandhi', trap: 'Mixing Kesari with Azad' },
    { pair: 'Bengal Partition (1905) vs Annulment (1911)', distinction: 'Partitioned by Curzon (1905); annulled in Delhi Durbar (1911, capital shifted to Delhi)', trap: 'Marking 1909 or 1912 as annulment' }
  ],
  rapidChecklist: [
    'Harappa-Ravi; Mohenjo-daro-Indus; Lothal-dockyard; Kalibangan-ploughed field; Alamgirpur-UP.',
    '1857 Meerut (10 May); INC 1885/1905/1916 Lucknow/1925 Kanpur (Sarojini Naidu); Chauri Chaura 1922; Kakori 1925; Ballia 1942.',
    'UP Memory Map: Sarnath-Kaushambi-Kannauj-Jaunpur-Agra/Fatehpur-Meerut-Kanpur-Lucknow-Jhansi-Bareilly-Chauri Chaura-Kakori-Ballia.'
  ]
};
