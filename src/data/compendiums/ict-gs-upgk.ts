import type { MasterCompendium } from './types';

export const ICT_PEDAGOGY_COMPENDIUM: MasterCompendium = {
  id: 'ict-teaching-aptitude-2026',
  subjectId: 'ict',
  badge: 'ICT, Teaching & Research Aptitude + 17 Portals',
  title: 'ICT, Teaching Aptitude, Psychology & Research Compendium',
  hindiTitle: 'सूचना प्रौद्योगिकी (ICT), शिक्षण अभिवृत्ति, मनोविज्ञान एवं शोध संग्रह',
  subtitle:
    'Computer Generations (V-T-I-M-A), Memory Hierarchy, OSI 7 Layers, Cloud (IaaS/PaaS/SaaS), 17 Digital Portals (SWAYAM/DIKSHA/APAAR/PARAKH), 38 Abbreviations, Bloom 2001, RPwD 2016 (21 Disabilities), 10 Theorists & Action Research.',
  sourceNote:
    'UP TGT/PRT ICT & Teaching Aptitude Revision Handbook + NEP 2020 + NCERT/MOE Digital Portals + RPwD Act 2016.',
  mcqFilterSubject: 'Teaching Skills',
  sections: [
    {
      id: 'ict-hardware-mem',
      title: 'Section 1: Computer Fundamentals, 5 Generations, Hardware & Memory Hierarchy',
      hindiTitle: 'कंप्यूटर मूल सिद्धांत, 5 पीढ़ियाँ, इनपुट/आउटपुट व मेमोरी पदानुक्रम',
      tables: [
        {
          title: '5 Generations of Computers & Units',
          headers: ['Generation / Unit', 'Core Technology / Benchmark'],
          rows: [
            ['1st Gen (1940s–mid 50s)', 'Vacuum Tubes; Machine language; ENIAC, UNIVAC I.'],
            ['2nd Gen (mid 50s–mid 60s)', 'Transistors; Assembly/early HLL; IBM 1401.'],
            ['3rd Gen (mid 60s–early 70s)', 'Integrated Circuits (ICs); FORTRAN, COBOL; IBM System/360.'],
            ['4th Gen (1970s onward)', 'Microprocessors / VLSI; C, C++, Personal Computers.'],
            ['5th Gen (Ongoing)', 'ULSI, AI-oriented systems, parallel processing, natural-language interfaces.'],
            ['Units & Bases', 'Bit (0/1) · Nibble (4 bits) · Byte (8 bits) · 1024 step (KB/MB/GB/TB/PB). Bases: Binary (2), Octal (8), Decimal (10), Hexadecimal (16: 0–9, A–F).'],
          ],
        },
        {
          title: 'I/O Recognition Devices, Printers & Memory Speed Hierarchy',
          headers: ['Component', 'Function & Exam Distinction'],
          rows: [
            ['OCR vs OMR vs MICR', 'OCR = printed/handwritten characters to text; OMR = shaded objective bubbles; MICR = magnetic ink characters on bank cheques.'],
            ['Printers', 'Impact (Dot-matrix); Non-impact: Laser (toner, fast/sharp), Inkjet (liquid drops/colour), Thermal (heat receipts), Plotter (CAD/maps).'],
            ['Memory Speed (Fast → Slow)', 'CPU Registers (fastest, volatile) → Cache (L1/L2/L3) → RAM (SRAM faster/costly; DRAM needs refresh) → ROM (PROM/EPROM UV erase/EEPROM electrical erase) → Secondary (SSD/HDD non-volatile).'],
            ['Software & Translators', 'System (OS, drivers), Application (word, LMS); Compiler (translates whole unit), Interpreter (incremental execution), Assembler (assembly → machine code).'],
          ],
        },
      ],
    },
    {
      id: 'ict-networks-security',
      title: 'Section 2: Networks, OSI/TCP-IP, Cloud Models, Malware & 17 Edu-Portals',
      hindiTitle: 'नेटवर्क, OSI मॉडल, क्लाउड (IaaS/PaaS/SaaS), साइबर सुरक्षा और 17 डिजिटल पोर्टल',
      tables: [
        {
          title: 'Networking, Protocols & Cloud Services',
          headers: ['Concept', 'Key Exam Specification'],
          rows: [
            ['PAN / LAN / MAN / WAN', 'Bluetooth (PAN) → Room/Campus (LAN) → City (MAN) → Internet (WAN). Topologies: Star (central hub/switch), Bus (backbone), Ring, Mesh (redundant).'],
            ['Devices', 'Switch (forwards LAN frames via MAC address); Router (routes packets across networks); Hub (dumb broadcast); Repeater (regenerates); Gateway (protocol translation).'],
            ['OSI 7 Layers & Addresses', 'Physical, Data Link, Network, Transport, Session, Presentation, Application. TCP/IP (4 layers). IPv4 = 32-bit; IPv6 = 128-bit.'],
            ['Key Protocols', 'DNS (domain → IP), URL (resource address), HTTP/HTTPS (TLS encrypted), SMTP (send mail), POP3 (download), IMAP (sync on server), VoIP.'],
            ['Cloud Models', 'IaaS (compute/storage infra); PaaS (managed runtime/app dev); SaaS (ready-to-use app like webmail).'],
            ['Malware & Security', 'Virus (needs host file), Worm (self-replicates across network), Trojan Horse (disguised legitimate software), Ransomware (encrypts for ransom), Phishing (credential trick), Firewall, 2FA, IT Act 2000 (amended 2008).'],
          ],
        },
        {
          title: '17 Digital Initiatives in Education (India + UP)',
          headers: ['Portal / Platform', 'Agency & Core Function'],
          rows: [
            ['SWAYAM & SWAYAM PRABHA', 'MoE MOOCs (Access, Equity, Quality; 4 quadrants: Video, Reading, Self-Assessment, Discussion) | SWAYAM PRABHA = DTH TV channels.'],
            ['DIKSHA & e-Pathshala', 'NCERT/MoE school QR-linked digital platform ("One Nation One Digital Platform") | e-Pathshala = NCERT digital textbooks.'],
            ['NROER / NISHTHA / NDLI', 'NROER = CIET open resources | NISHTHA = integrated teacher training | NDLI = IIT KGP National Digital Library.'],
            ['VIDWAN & Shodhganga', 'INFLIBNET: VIDWAN = expert database; Shodhganga = Indian electronic theses & dissertations repository.'],
            ['ABC & APAAR ID', 'ABC = Academic Bank of Credits; APAAR = Automated Permanent Academic Account Registry ("One Nation, One Student ID").'],
            ['PARAKH & Vidya Samiksha Kendra', 'PARAKH = NCERT national assessment standard centre; VSK = real-time education data dashboard; PM e-VIDYA = multi-mode TV/digital.'],
            ['UP Initiatives', 'Prerna Portal UP (monitoring/teacher resources), NIPUN Lakshya App UP (FLN tracking), DIKSHA UP.'],
          ],
        },
      ],
    },
    {
      id: 'pedagogy-teaching-inclusive',
      title: 'Section 3: Teaching Levels, Methods, Classroom Climate & Inclusive Education',
      hindiTitle: 'शिक्षण स्तर, शिक्षण विधियाँ, कक्षा प्रबंधन व समावेशी शिक्षा (RPwD 2016)',
      tables: [
        {
          title: 'Teaching Levels, Maxims & Methods',
          headers: ['Method / Level', 'Propounder / Core Idea'],
          rows: [
            ['3 Teaching Levels', 'Memory (Herbart: recall), Understanding (Morrison: comprehension), Reflective (Hunt: critical problem-solving — highest).'],
            ['Teaching Methods', 'Heuristic/Discovery (Armstrong), Project Method (W.H. Kilpatrick), Brainstorming (Alex Osborn — defer criticism), Programmed Instruction (B.F. Skinner), Micro-teaching (Dwight Allen: Plan-Teach-Feedback-Replan-Reteach-Refeedback; 36-min Indian cycle).'],
            ['Dale’s Cone & Climate', 'Edgar Dale Cone of Experience: continuum from direct purposeful experience → verbal symbols (do NOT treat popular 10%/90% percentages as original rule!). Climates: Authoritarian, Democratic (best), Laissez-faire.'],
            ['Barriers & VARK', 'Barriers: Semantic (jargon), Psychological (anxiety/low trust), Physical (noise/lighting). VARK = Visual, Aural, Read/Write, Kinesthetic.'],
          ],
        },
        {
          title: 'Inclusive Education, RPwD Act 2016 & Learning Disabilities',
          headers: ['Condition / Act', 'Classroom Indicator & Teacher Role'],
          rows: [
            ['Integrated vs Inclusive', 'Integrated = learner adjusts to rigid system; Inclusive = system, curriculum & pedagogy adapt to learner diversity.'],
            ['RPwD Act 2016', 'Expanded specified disabilities list to 21; mandates reasonable accommodation & non-discrimination.'],
            ['Learning Conditions', 'Dyslexia (reading/decoding), Dysgraphia (writing/spelling), Dyscalculia (math/numbers), Dyspraxia (motor coordination), Aphasia (language impairment), ADHD (attention/impulsivity), ASD (social communication & sensory).'],
          ],
        },
      ],
    },
    {
      id: 'pedagogy-assessment-theorists-research',
      title: 'Section 4: Assessment, Bloom’s 2001 Taxonomy, 10 Theorists & Research Aptitude',
      hindiTitle: 'मूल्यांकन, ब्लूम वर्गीकरण, 10 प्रमुख मनोवैज्ञानिक सिद्धांत एवं शोध अभिवृत्ति',
      tables: [
        {
          title: 'Assessment Types, Good Test Qualities & Bloom’s Taxonomy',
          headers: ['Concept', 'Precise Distinction'],
          rows: [
            ['Measurement vs Assessment vs Evaluation', 'Measurement = numeric score (18/25); Assessment = evidence for improvement; Evaluation = value judgement/promotion.'],
            ['5 Assessment Modes', 'Formative (FOR learning during lesson), Summative (OF learning at end), Diagnostic (specific misconception), Placement (entry level before unit), Ipsative (compare with learner’s OWN past score).'],
            ['NRT vs CRT & NEP Tools', 'NRT = peer/norm comparison; CRT = fixed mastery standard; CCE, CBCS, Rubric, Portfolio, HPC (Holistic Progress Card).'],
            ['Test Qualities', 'Validity (measures intended construct — most central!), Reliability (consistency), Objectivity (bias-free scoring), Usability.'],
            ['Bloom 1956 vs 2001', '2001 Revised (Anderson & Krathwohl): Remember → Understand → Apply → Analyze → Evaluate → CREATE (highest!). Domains: Cognitive, Affective, Psychomotor.'],
          ],
        },
        {
          title: '10 Master Psychologists & Research Aptitude Essentials',
          headers: ['Theorist / Research Term', 'Core Principles & Classroom Cue'],
          rows: [
            ['Jean Piaget', '4 Stages (S-P-C-F): Sensorimotor (0–2, object permanence), Preoperational (2–7, egocentrism), Concrete (7–11, conservation), Formal (11+, abstract logic).'],
            ['Lev Vygotsky', 'Socio-cultural theory, language mediation, ZPD (Zone of Proximal Development) & Scaffolding.'],
            ['Kohlberg & Bruner', 'Kohlberg: 3 levels, 6 moral stages | Bruner: Enactive → Iconic → Symbolic & Spiral Curriculum.'],
            ['Skinner, Pavlov & Thorndike', 'Skinner (Operant reinforcement), Pavlov (Classical conditioning), Thorndike (Trial & Error: Law of Readiness, Exercise, Effect).'],
            ['Bandura, Gardner & Maslow', 'Bandura (Observational modelling, Bobo doll, self-efficacy); Gardner (Multiple Intelligences); Maslow (Physiological → Self-Actualisation hierarchy).'],
            ['Research Types & Sampling', 'Action Research (Stephen Corey: Plan-Act-Observe-Reflect in classroom); Experimental (manipulates IV) vs Ex-post facto (no manipulation); H₀ (no effect) vs H₁; Probability sampling (Random, Stratified, Cluster) vs Non-probability (Purposive, Convenience, Snowball).'],
          ],
        },
      ],
    },
  ],
  mnemonics: [
    { topic: 'Computer Generations', mnemonic: 'V-T-I-M-A', recall: 'Vacuum tube → Transistor → IC → Microprocessor → AI.' },
    { topic: 'Memory Speed Hierarchy', mnemonic: 'R-C-R-S', recall: 'Registers → Cache → RAM → Secondary Storage.' },
    { topic: 'Revised Bloom 6 Levels', mnemonic: 'R-U-A-A-E-C ("Yaad–Samajh–Lagao–Jaancho–Tolo–Banao")', recall: 'Remember, Understand, Apply, Analyze, Evaluate, Create.' },
    { topic: 'Piaget 4 Stages', mnemonic: 'S-P-C-F', recall: 'Sensorimotor → Preoperational → Concrete Operational → Formal Operational.' },
    { topic: '4 Key Learning Disabilities', mnemonic: 'Read–Write–Math–Move', recall: 'Dyslexia – Dysgraphia – Dyscalculia – Dyspraxia.' },
    { topic: 'SWAYAM 4 Quadrants', mnemonic: 'V-R-A-D', recall: 'Video lecture, Reading material, Assessment, Discussion forum.' },
  ],
  confusingPairs: [
    { pair: 'OCR vs OMR vs MICR', distinction: 'OCR = characters; OMR = shaded bubbles; MICR = cheque magnetic ink', trap: 'Objective answer sheets always use OMR.' },
    { pair: 'SMTP vs POP3 vs IMAP', distinction: 'SMTP sends email; POP3 downloads; IMAP syncs on server', trap: 'IMAP keeps server-side folder state in sync.' },
    { pair: 'Formative vs Summative vs Diagnostic', distinction: 'Formative = during learning (FOR); Summative = end (OF); Diagnostic = pinpoint gap', trap: 'Checking prerequisite before unit = Placement.' },
    { pair: 'Negative Reinforcement vs Punishment', distinction: 'Negative reinforcement INCREASES behaviour by removing unpleasant stimulus; punishment DECREASES it', trap: 'Never equate negative reinforcement with punishment.' },
    { pair: 'Reliable vs Valid Test', distinction: 'Reliability = consistency across runs; Validity = measures intended construct', trap: 'A test can be reliable yet invalid!' },
  ],
  rapidChecklist: [
    '5 Generations (V-T-I-M-A), Registers > Cache > RAM > SSD, IPv4 (32-bit) vs IPv6 (128-bit), IaaS/PaaS/SaaS.',
    'SWAYAM (MOOCs), SWAYAM PRABHA (DTH), DIKSHA (QR School), Shodhganga (Theses), PARAKH (Assessment), APAAR.',
    'Bloom 2001 highest = Create; Piaget (S-P-C-F); Vygotsky (ZPD/Scaffolding); Kohlberg (3 levels/6 stages).',
    'Action Research (Stephen Corey) & RPwD Act 2016 (21 disabilities).',
  ],
};

export const GS_CA_COMPENDIUM: MasterCompendium = {
  id: 'gs-current-affairs-strategy-2026',
  subjectId: 'current-affairs',
  badge: 'GS 30-Mark Current Affairs & Strategy (12 Dec 2026)',
  title: 'Part I GS & Current Affairs Revision + −1/3 Negative Marking Strategy',
  hindiTitle: 'सामान्य अध्ययन एवं समसामयिकी (4 स्तंभ, सूचकांक 2026 व रणनीति)',
  subtitle:
    'UPESSC Advt. 07/2026 30-GS Framework (4 Pillars), 2026 Global Indices (HDI 127, GII 38, GHI 100, RSF 157, CCPI 23), Education Portals & Break-Even 25% +3/−1 OMR Math.',
  sourceNote:
    'UP TGT 2026 Part I GS & Current Affairs Revision Guide (Cut-off 12 Dec 2026) + PIB + UNDP + WIPO.',
  mcqFilterSubject: 'Current Affairs',
  sections: [
    {
      id: 'gs-ca-pillars',
      title: 'Section 1: Four Current-Affairs Pillars & Commission Archetypes',
      hindiTitle: '30-अंक सामान्य अध्ययन: 4 समसामयिकी स्तंभ व आयोग का पैटर्न',
      tables: [
        {
          title: 'Expected Share Inside 30-Question GS Paper (UPESSC Advt. 07/2026)',
          headers: ['Pillar', 'Share (~7 Qs CA)', 'Typical Framing & Anchor Topics'],
          rows: [
            ['P1: Events & Initiatives', '~2 Qs (~7%)', 'Budget 2026–27 (3 Kartavyas, ₹53.5L cr, 4.3% FD), BRICS 18th New Delhi, SCO 26th Bishkek, Mahakumbh legacy, UP 6-Node Defence Corridor.'],
            ['P2: Schemes, Awards & Summits', '~2 Qs (~7%)', 'Biopharma SHAKTI (₹10,000 cr), India Semiconductor Mission 2.0, ODOP vs One District One Cuisine, Padma 2026 (131; Dr N. Rajam PV, Praveen Kumar PS), Int. Booker (Taiwan Travelogue).'],
            ['P3: Sports & Personalities', '~1 Q (~3%)', 'ICC Men’s T20 WC 2026 (India 3rd title, beat NZ), CWG Glasgow 2026, Asian Games Aichi-Nagoya 2026, Grand Slam surface order (Hard–Clay–Grass–Hard).'],
            ['P4: Education Sector & NEP', '~2 Qs (~7%)', 'NEP 2020 (5+3+3+4), NCF-FS/SE, PM SHRI, Project Alankar (UP), NIPUN Bharat, APAAR ID, DIKSHA, SWAYAM vs SWAYAM PRABHA, NIRF 2026 delayed over negative marking for retracted research papers.'],
          ],
        },
        {
          title: 'Global Indices 2026 Master Table',
          headers: ['Index & Publisher', 'India 2026 Rank / Score', 'Memory Anchor'],
          rows: [
            ['UNDP Human Development Report (HDI 2026)', 'Rank 127 / 193 · Score 0.700 (Entered High Human Dev!)', '"HDI = 127, seven-zero-zero"'],
            ['WIPO Global Innovation Index (GII 2026)', 'Rank 38', '"Innovation = WIPO; India 38"'],
            ['Global Hunger Index (GHI 2026)', 'Rank 100 / 122 · Score 24.1 (Serious category)', '"Hunger 100 – serious; 24.1"'],
            ['RSF World Press Freedom Index 2026', 'Rank 157 / 180', '"Press = RSF; 157"'],
            ['Climate Change Performance Index (CCPI 2026)', 'Rank 23 (Top 1–3 ranks kept vacant)', '"Climate = 23; podium empty"'],
          ],
        },
      ],
    },
    {
      id: 'gs-ca-strategy',
      title: 'Section 2: 20-Minute GS Attempt Plan & +3 / −1 Break-Even Mathematics',
      hindiTitle: '20-मिनट परीक्षा रणनीति और +3 / −1 निगेटिव मार्किंग का गणित',
      tables: [
        {
          title: 'Break-Even Probability for +3 / −1 Marking Scheme',
          headers: ['Situation', 'Correct Chance (p)', 'Expected Value (4p − 1)', 'Decision Rule'],
          rows: [
            ['Pure blind guess (4 options)', '25%', '0.00 marks (Break-even)', 'Skip (blank = 0); saves negative penalty & OMR risk.'],
            ['1 option eliminated (3 left)', '33.3%', '+0.33 marks', 'Attempt ONLY if elimination is genuine.'],
            ['2 options eliminated (2 left)', '50%', '+1.00 marks', 'Strongly attempt-worthy in Round 2.'],
            ['Completely sure', '100%', '+3.00 marks', 'Round 1 first pass (Mins 2–9).'],
          ],
        },
      ],
      bullets: [
        '20-Minute Sequence: 0–2m paper scan → 2–9m Round 1 sure-shots → 9–15m Round 2 50/50 eliminations → 15–18m flagged items → 18–20m OMR audit (never mark 2 bubbles = −1 penalty!).',
        'UPESSC Advt. 07/2026 Tie-Break Order: 1) Higher Graduation %, 2) Training qualification %, 3) Older candidate age.',
      ],
    },
  ],
  mnemonics: [
    { topic: '5 Indices 2026 Strip', mnemonic: 'HDI 127 · GII 38 · GHI 100 · RSF 157 · CCPI 23', recall: 'Publisher pairs: UNDP, WIPO, Welthungerhilfe/Concern, RSF, Germanwatch.' },
    { topic: 'Grand Slam Surfaces', mnemonic: 'Hard – Clay – Grass – Hard', recall: 'Australian (Hard) → French (Clay) → Wimbledon (Grass) → US (Hard).' },
  ],
  confusingPairs: [
    { pair: 'Multiple-marked OMR vs Blank', distinction: 'Multiple bubbles = −1 penalty; Blank = 0 marks', trap: 'Always audit OMR row alignment in last 2 minutes.' },
    { pair: 'PM SHRI vs Project Alankar', distinction: 'PM SHRI = Central exemplar schools; Project Alankar = UP govt secondary school infrastructure renovation', trap: 'State vs Central flagship distinction.' },
    { pair: 'International Booker vs Booker Prize', distinction: 'Int. Booker = translated fiction (shared by author + translator, e.g. Taiwan Travelogue 2026)', trap: 'Booker Prize is for English-original fiction.' },
    { pair: 'Break-even Accuracy (+3/−1)', distinction: '25% (NOT 33.3%)', trap: 'E = 3p − 1(1−p) = 4p − 1 = 0 ⇒ p = 0.25.' },
  ],
  rapidChecklist: [
    'India HDR 2026 (127 / 0.700), GII (38), GHI (100), RSF (157), CCPI (23).',
    'BRICS 18th (New Delhi, 12–13 Sep 2026) & SCO 26th (Bishkek, 31 Aug–1 Sep 2026).',
    'UP Defence Corridor 6 nodes (Aligarh, Agra, Kanpur, Lucknow, Jhansi, Chitrakoot) & NIRF 2026 delayed status.',
  ],
};

export const CA_TIMELINE_COMPENDIUM: MasterCompendium = {
  id: 'current-affairs-jun2025-dec2026',
  subjectId: 'current-affairs',
  badge: 'Complete Timeline · Jun 2025 – 13 Dec 2026 + 111 One-Liners',
  title: 'Current Affairs Mega Compendium (Jun 2025 – 13 Dec 2026)',
  hindiTitle: 'समसामयिकी महा-संग्रह (जून 2025 से 13 दिसंबर 2026 तक संपूर्ण घटनाक्रम)',
  subtitle:
    'Month-wise Big Events, State Elections 2025–26 (Bihar/WB/TN/Kerala/Assam), RBI Repo Tracker (6.00% on 4 Dec 2026), Trade Deals, West Asia Conflict, Space & Defence, Nobel 2025 & 2026, Padma 2026 (131), CWG & Asiad 2026, Dec 2026 Snapshot & 111 One-Liners.',
  sourceNote:
    'Current Affairs Jun 2025–Dec 2026 Hinglish Edition (PIB, RBI Monetary Policy 4 Dec 2026, ECI, ISRO, Nobel, ICC).',
  mcqFilterSubject: 'Current Affairs',
  sections: [
    {
      id: 'ca-timeline-elections',
      title: 'Section 1: Chronological Timeline (Jun 2025–Dec 2026) & State Elections',
      hindiTitle: 'माह-वार प्रमुख घटनाक्रम और 2025–26 राज्य विधानसभा चुनाव परिणाम',
      tables: [
        {
          title: 'Month-Wise Big Events (Jun 2025 – 13 Dec 2026)',
          headers: ['Month', 'Headline Events & Numbers'],
          rows: [
            ['Jun–Sep 2025', '12 Jun: Air India AI171 Ahmedabad crash (260 dead); IATA AGM India after 42 yrs. 25 Jun: Gp Capt Shubhanshu Shukla Axiom-4 ISS (~18d). Jul: NISAR GSLV-F16; 21 Jul VP Dhankhar resigns; 24 Jul India-UK CETA. 9 Sep: C.P. Radhakrishnan 15th VP (margin 152). GST 2.0 (56th Council: 5%, 18%, 40% sin).'],
            ['Nov–Dec 2025', '2 Nov: India 1st Women’s ODI WC title (beat SA at DY Patil). 10 Nov: Delhi Red Fort blast. 14 Nov: Bihar NDA 202/243 (Nitish 10th oath). 21 Nov: 4 Labour Codes replace 29 laws. 24 Nov: Dharmendra passes; Justice Surya Kant 53rd CJI (after 1st Buddhist CJI B.R. Gavai). Dec: IndiGo 5000+ flights cancelled; 18 Dec India-Oman CEPA; 22 Dec India-NZ FTA; 15 Dec CIC Raj Kumar Goyal.'],
            ['Jan–Feb 2026', '25 Jan: Padma 2026 (131). 27 Jan: India-EU FTA ("Mother of all deals", 96.8% lines). 1 Feb (Sun): Budget 2026-27 (₹53.5L cr, FD 4.3%, Capex ₹12.2L cr). 20 Feb: US SC voids reciprocal tariffs → 10% global. 28 Feb: US-Israel strike Iran, Khamenei killed, Strait of Hormuz closed.'],
            ['Mar–May 2026', 'Mar: Brent $119+; 8 Mar India 3rd Men’s T20 WC (beat NZ by 96 runs); Baramati bypoll Sunetra Pawar (+2,18,034). 15 Apr: Samrat Choudhary 1st BJP CM of Bihar. 4 May results: Suvendu Adhikari 1st BJP CM of WB (9 May, BJP 207); C. Joseph Vijay CM of TN (10 May, TVK 107+coalition 120); V.D. Satheesan Kerala CM (18 May, UDF 102); Himanta Assam CM (NDA 102); N. Rangasamy Puducherry. 9 May: CDS Lt Gen N.S. Raja Subramani & Navy Chief Adm Krishna Swaminathan.'],
            ['Jun–Oct 2026', '14 Jun: US-Iran deal / Islamabad MoU (Pakistan mediation); 8 Jul Trump restarts strikes. 5 Jul: Aus Women’s T20 WC. 19 Jul: FIFA WC Final Spain beat Argentina 1-0 AET. 23 Jul–2 Aug: CWG Glasgow India 4th (39: 13G/17S/9B). 19 Sep–4 Oct: Asian Games Aichi-Nagoya India 4th (85: 21G/27S/37B; China 341). Oct: RBI +25 bps (5.50%); Nobel 2026.'],
            ['Nov–Dec 2026', 'Nov: Q2 FY27 GDP 7.9%; COP31 Antalya. 3 Dec: SFB Universal Bank ₹50,000 cr asset test. 4 Dec: RBI +50 bps to 6.00% (5–1 vote, Dr Nagesh Kumar 25 bps; SDF 5.75%, MSF 6.25%; FY27 GDP 7.5%, CPI 5.3%). 5–6 Dec: 2nd India Biennale; ASI Pratyagam gallery. 7 Dec: BHASHINI-LIC MoU. 8 Dec: AMCA ₹15k cr Bharat Forge L1; AfD Saxony-Anhalt premier Ulrich Siegmund. 9 Dec: Cyclone Kaani; UN Water Conf; China gold 3rd. 10 Dec: 11th World Ayurveda Cong Bhubaneswar. 14–15 Dec: G20 Miami.'],
          ],
        },
        {
          title: '2025–26 State Elections Quick Table',
          headers: ['State (Total Seats)', 'Winning Coalition / Tally', 'Chief Minister & Historic Record'],
          rows: [
            ['Bihar (243 · Nov 2025)', 'NDA 202 (BJP 89, JDU 85, LJP-RV 19, HAM 5, RLM 4); MGB 35', 'Nitish Kumar (10th oath Nov 2025) → RS Mar 2026 → Samrat Choudhary (1st BJP CM, 15 Apr 2026).'],
            ['West Bengal (294 · May 2026)', 'BJP 207, TMC 80', 'Suvendu Adhikari (1st BJP CM, 9 May 2026); Mamata lost Bhabanipur by 15,105 votes.'],
            ['Tamil Nadu (234 · May 2026)', 'TVK 107 + Cong/VCK/IUML/Left = 120 (Maj: 118)', 'C. Joseph Vijay (10 May 2026); TN’s 1st coalition govt & actor-debut CM.'],
            ['Kerala (140 · May 2026)', 'UDF 102 (Congress 63, IUML 22); BJP 3 (11.42%)', 'V.D. Satheesan (18 May 2026); ended 10-yr LDF rule ("Keralam" official usage).'],
            ['Assam (126) & Puducherry', 'Assam: NDA 102 (BJP 82); Puducherry: AINRC-NDA', 'Himanta Biswa Sarma (Assam, 12 May); N. Rangasamy (Puducherry).'],
          ],
        },
      ],
    },
    {
      id: 'ca-rbi-awards-sports',
      title: 'Section 2: Who’s Who, RBI Tracker, Nobel 2025 & 2026, Padma 2026 & Sports',
      hindiTitle: 'प्रमुख नियुक्तियाँ (Who is Who), नोबेल 2025–26, पद्म पुरस्कार 2026 व खेल',
      tables: [
        {
          title: 'Key Constitutional & Institutional Who’s Who (Dec 2026)',
          headers: ['Office', 'Incumbent & Key Context'],
          rows: [
            ['15th Vice President / 53rd CJI', 'C.P. Radhakrishnan (Sep 2025) / Justice Surya Kant (24 Nov 2025; B.R. Gavai 1st Buddhist CJI).'],
            ['26th CEC / EC / CIC / CAG / UPSC', 'CEC Gyanesh Kumar · EC Vivek Joshi · CIC Raj Kumar Goyal (15 Dec 2025) · CAG Sanjay Murmu · UPSC Ajay Kumar.'],
            ['Defence & Science', 'CDS Lt Gen (Retd) N.S. Raja Subramani (9 May 2026) · Navy Chief Adm Krishna Swaminathan · ISRO Chairman V. Narayanan (11th).'],
            ['Finance & Governors', 'RBI Gov Sanjay Malhotra (Dep Shirish Chandra Murmu) · SEBI Tuhin Kanta Pandey · GIFT City Uday Kotak · Govs: Anandiben Patel (UP), Shiv Pratap Shukla (TS), Syed Ata Hasnain (BR), R.N. Ravi (WB) · BJP Pres Nitin Nabin.'],
            ['UP Leadership (Dec 2026 Verified)', 'UPESSC Chairperson: Prashant Kumar (Retd IPS) · UP Chief Secretary: Shashi Prakash Goyal (S.P. Goyal) · UP DGP: Rajeev Krishna · UP FM: Suresh Kumar Khanna.'],
          ],
        },
        {
          title: 'Nobel Prizes 2025 & 2026 + Padma Awards 2026 (Total 131)',
          headers: ['Award Category', '2025 Winner(s)', '2026 Winner(s) & Breakthrough'],
          rows: [
            ['Peace', 'Maria Corina Machado (Venezuela)', 'Navi (Navanethem) Pillay (South Africa; human rights/int. law)'],
            ['Medicine', 'Brunkow, Ramsdell, Sakaguchi (immune tolerance)', 'Karl Deisseroth, Peter Hegemann, Georg Nagel (Optogenetics)'],
            ['Physics', 'Clarke, Devoret, Martinis (macroscopic tunnelling)', 'Francis Halzen (IceCube Neutrino Observatory)'],
            ['Chemistry', 'Kitagawa, Robson, Yaghi (MOFs)', 'Henri B. Kagan, Kenso Soai (autocatalysis & asymmetric synthesis)'],
            ['Literature', 'Laszlo Krasznahorkai', 'Anne Carson (Canada)'],
            ['Economics', 'Mokyr, Aghion, Howitt', 'Robert E. Hall, Michael Woodford'],
            ['Padma Awards 2026 (131)', '5 PV, 13 PB, 113 PS (16 posthumous, 19 women)', 'PV: Dharmendra, V.S. Achuthanandan, Dr N. Rajam. PB: Shibu Soren, Piyush Pandey, Bhagat Singh Koshyari, Uday Kotak. PS: Harmanpreet Kaur.'],
          ],
        },
      ],
      bullets: [
        'Space & Defence Dec 2026: Axiom-4 (Shubhanshu Shukla 18d ISS), NISAR (GSLV-F16), Gaganyaan G1 (Vyommitra HLVM3 ₹20,193 cr), BAS by 2035, Moon by 2040, SHANTI Act 2025 (100 GW nuclear by 2047), AMCA ₹15,000 cr (Bharat Forge L1), Khavda 10.14 GWh battery.',
        'Sports 2025–26: Women ODI WC 2025 (India 1st title), Men’s T20 WC 2026 (India 3rd title, beat NZ by 96 runs Ahmedabad), Women’s T20 WC 2026 (Aus beat Eng), FIFA WC 2026 (Spain beat Arg 1-0 AET), CWG Glasgow (India 4th, 39: 13G/17S/9B), Asian Games Aichi-Nagoya (India 4th, 85: 21G/27S/37B, China 341).',
      ],
    },
  ],
  mnemonics: [
    { topic: 'First-Ever Political Records 2026', mnemonic: 'Bihar: Samrat · WB: Suvendu · TN: Vijay (1st coalition)', recall: 'All three took oath Apr–May 2026.' },
    { topic: 'RBI Rate Cycle 2025–26', mnemonic: '5.50 (Jun25) → 5.25 (Dec25) → 5.50 (Oct26) → 6.00 (4 Dec 26)', recall: 'SDF 5.75% · MSF/Bank Rate 6.25%.' },
  ],
  confusingPairs: [
    { pair: 'CWG 2026 vs Asian Games 2026 Medals', distinction: 'CWG Glasgow: India 4th with 39 medals (13G); Asiad Nagoya: India 4th with 85 medals (21G)', trap: 'Same 4th rank in both, different totals!' },
    { pair: 'Women T20 WC vs Women ODI WC', distinction: 'India won Women ODI WC 2025 (beat SA); Australia won Women T20 WC 2026 (beat Eng)', trap: 'Check format + year carefully.' },
    { pair: 'Nobel Peace 2025 vs 2026', distinction: '2025: Maria Corina Machado | 2026: Navi Pillay', trap: 'Year swap trap in match-the-following.' },
  ],
  rapidChecklist: [
    '53rd CJI Surya Kant, 15th VP C.P. Radhakrishnan, 26th CEC Gyanesh Kumar, CDS N.S. Raja Subramani.',
    'RBI 4 Dec 2026 Repo 6.00% (+50 bps, 5-1 vote); Union Budget ₹53.5L cr, FD 4.3%, Capex ₹12.2L cr.',
    'India-EU FTA (27 Jan 2026, 96.8% lines), India-Oman CEPA (18 Dec 2025), India-NZ FTA (22 Dec 2025).',
    'Sports: India Men T20 WC (beat NZ 96 runs), Spain FIFA WC, India CWG 39 / Asiad 85 (both 4th).',
  ],
};

export const UPGK_COMPENDIUM: MasterCompendium = {
  id: 'up-special-gk-2026',
  subjectId: 'general-knowledge',
  badge: 'Uttar Pradesh Special GK + UP Budget 2026–27',
  title: 'Uttar Pradesh Special GK Master Compendium',
  hindiTitle: 'उत्तर प्रदेश विशेष सामान्य ज्ञान (इतिहास, नदियाँ, ODOP, बजट 2026–27 व योजनाएं)',
  subtitle:
    'Belan Valley to 1857/INC UP Sessions, 8 UP Mahajanapadas, Buddhist-Jain Circuit, Gharanas/Dances/13 Melas, 7 Nepal Districts, Sonbhadra 4 States, UP Rivers/Soils/14 Ramsar/4 Tiger Reserves, Admin & UP Budget 2026–27.',
  sourceNote:
    'UP TGT 2026 Uttar Pradesh GK Revision Guide + Official UP Budget 2026–27 Highlights + Oct 2026 PIB Ramsar update.',
  mcqFilterSubject: 'General Knowledge',
  sections: [
    {
      id: 'upgk-hist-culture',
      title: 'Section 1: Prehistory, 8 Mahajanapadas, Medieval, 1857, INC Sessions & Culture',
      hindiTitle: 'यूपी का इतिहास, महाजनपद, 1857 की क्रांति, कांग्रेस अधिवेशन, नृत्य, घराने व मेले',
      tables: [
        {
          title: 'Ancient, Medieval & Freedom Movement in Uttar Pradesh',
          headers: ['Era / Event', 'Key Sites, Leaders & Exam Facts'],
          rows: [
            ['Prehistoric Sites', 'Belan Valley (Prayagraj–Mirzapur), Chopani Mando (Mesolithic-Neolithic transition), Koldihwa-Mahagara (early rice), Alamgirpur (Meerut: easternmost Harappan), Sringaverapura.'],
            ['8 Mahajanapadas in UP', 'Kashi (Varanasi), Kosala (Shravasti/Ayodhya), Malla (Kushinara-Pava), Vatsa (Kaushambi), Chedi (Shuktimati), Panchala (Ahichchhatra-Kampilya), Surasena (Mathura), Kuru (Meerut-Delhi).'],
            ['Buddhist & Jain Circuit', 'Sarnath (1st sermon), Kushinagar (Mahaparinirvana), Shravasti (Jetavana/varsha-vaas), Kapilavastu (Siddharthnagar), Sankassa (Farrukhabad). Jain: Ayodhya (Rishabhanatha), Varanasi (Parshvanatha 23rd), Kaushambi (Padmaprabha 6th).'],
            ['Medieval Heritage', 'Jaunpur Sharqi dynasty ("Shiraz-i-Hind", Atala Masjid); Agra founded by Sikandar Lodi (1504); Fatehpur Sikri (Akbar, Buland Darwaza, Salim Chishti Tomb).'],
            ['1857 & Revolutionaries', 'Meerut (10 May 1857), Kanpur (Nana Sahib/Tantia Tope), Lucknow (Begum Hazrat Mahal), Jhansi (Rani Lakshmibai), Bareilly (Khan Bahadur Khan), Allahabad (Liaquat Ali); Chauri Chaura (1922, Gorakhpur); Kakori (1925); Ballia Parallel Govt (1942, Chittu Pandey).'],
            ['9 INC Sessions in UP', '1888 Allahabad (George Yule), 1892 Allahabad, 1899 Lucknow, 1905 Banaras (Gokhale), 1910 Allahabad, 1916 Lucknow Pact (A.C. Mazumdar), 1925 Kanpur (Sarojini Naidu — 1st Indian woman), 1936 Lucknow (Nehru), 1946 Meerut.'],
          ],
        },
        {
          title: 'Architecture, Gharanas, Folk Dances & 13 Fairs (Melas)',
          headers: ['Art / Fair Category', 'District & Heritage Anchors'],
          rows: [
            ['Temples & Palaces', 'Gupta brick temple: Bhitargaon (Kanpur Dehat); Dashavatara temple: Deogarh (Lalitpur); Awadhi: Bara Imambara & Rumi Darwaza (Lucknow, Asaf-ud-Daula).'],
            ['Music & Kathak Gharanas', 'Lucknow (abhinaya, Birju Maharaj), Banaras (Lachhu Maharaj), Agra, Rampur-Sahaswan, Kirana (Shamli).'],
            ['Regional Folk Forms', 'Braj (Raslila, Charkula Mathura, Rasiya); Awadh (Ramlila, Nautanki); Bundelkhand (Alha, Rai, Diwari); Purvanchal (Biraha, Kajri Mirzapur); Sonbhadra (Karma). (Chholiya = Kumaon/Uttarakhand!).'],
            ['Major Fairs & Festivals', 'Kumbh/Magh (Prayagraj), Bateshwar cattle fair (Agra), Dadri cattle fair (Ballia — NOT Dadri GBN!), Nauchandi (Meerut), Dewa Sharif (Barabanki), Syed Salar (Bahraich), Kampil (Farrukhabad), Govind Sahab (Ambedkar Nagar), Shakambhari Devi (Saharanpur), Lathmar Holi (Barsana).'],
          ],
        },
      ],
    },
    {
      id: 'upgk-geo-budget-schemes',
      title: 'Section 2: Borders, Admin, UP Budget 2026–27, ODOP, Research Institutes & Schemes',
      hindiTitle: 'सीमाएं, प्रशासन, यूपी बजट 2026–27, ODOP, शोध संस्थान एवं प्रमुख योजनाएं',
      tables: [
        {
          title: 'UP Geography, Administration & Budget 2026–27',
          headers: ['Parameter', 'Verified Fact'],
          rows: [
            ['Area & Boundaries', '2,40,928 km² (~7.3% India, 4th largest). Borders: 8 states + NCT Delhi + Nepal. 7 Nepal districts (W→E): Pi-La-Ba-Sha-Ba-Si-Ma. Sonbhadra touches 4 states (MP, CG, JH, BR); Lalitpur surrounded by MP.'],
            ['Districts & Extremes', '18 Divisions, 75 Districts. Largest area: Lakhimpur Kheri; Smallest: Hapur. Extremes: Saharanpur (N), Sonbhadra (S), Ballia (E), Shamli (W).'],
            ['Legislature & Symbols', 'Vidhan Sabha 403, Parishad 100, Lok Sabha 80, Rajya Sabha 31, Nagar Nigam 17 (Shahjahanpur 17th/youngest; full 17: Agra, Aligarh, Ayodhya, Bareilly, Firozabad, Ghaziabad, Gorakhpur, Jhansi, Kanpur, Lucknow, Mathura-Vrindavan, Meerut, Moradabad, Prayagraj, Saharanpur, Shahjahanpur, Varanasi). Animal: Barasingha, Bird: Sarus Crane, Tree: Ashoka, Flower: Palash, Sport: Hockey. High Court Prayagraj (est. 1866, Lucknow Bench).'],
            ['UP Budget 2026–27 (FM Suresh Khanna)', 'Total size ₹9,12,696.35 crore (+12.9% YoY, India’s largest state budget); Capex ₹2,48,225.80 cr; Capital Outlay ₹1,77,744 cr (~19.5%); GSDP ₹39.8L cr; FD 3.0% GSDP; Debt-to-GSDP 23.1%. Education (largest share ~12.8%): Basic Ed ₹77,622 cr, Secondary ₹22,167 cr, Higher Ed ₹6,591 cr (₹14.50 cr Mental Health Policy), Tech Ed +72% & UP Rozgar Mission. Corridor: ₹34,000 cr Gorakhpur–Saharanpur NE Corridor.'],
            ['2026 Infra, GI & Conservation', 'PM Modi inaugurated 594-km Ganga Expressway on 29 Apr 2026 in Hardoi (Meerut–Prayagraj across 12 districts, 3.5 km Shahjahanpur IAF airstrip). Dec 2026: UP submitted 75 GI applications in a single day in Chennai. UP = 14 Ramsar Sites (largest: Upper Ganga Brijghat–Narora ~26,590 ha) + Suhelwa WLS (Balrampur–Shravasti–Gonda, 1988, ~452 sq km Terai tiger corridor).'],
            ['ICAR / National Institutes', 'IIVR (Varanasi), IIPR (Kanpur), IVRI (Izatnagar Bareilly), CIRG (Makhdoom Mathura), IISR & CISH (Lucknow). (NDRI is at Karnal, Haryana!).'],
            ['11 Major State Schemes', 'Kanya Sumangala (2019), Samuhik Vivah (2017), Abhyudaya (2021 free coaching), MYUVA (2024 youth enterprise), Vivekananda Yuva tablet (2021), Nand Baba Milk Mission (2022–23), Vishwakarma Shram Samman (2018), Project Alankar, NIPUN Bharat UP, PM Surya Ghar UP.'],
          ],
        },
      ],
    },
  ],
  mnemonics: [
    { topic: '7 Nepal Border Districts (W→E)', mnemonic: 'Pi-La-Ba-Sha-Ba-Si-Ma', recall: 'Pilibhit, Kheri, Bahraich, Shravasti, Balrampur, Siddharthnagar, Maharajganj.' },
    { topic: 'Sonbhadra 4 Neighbour States', mnemonic: 'MP–CG–JH–BI', recall: 'Madhya Pradesh, Chhattisgarh, Jharkhand, Bihar.' },
    { topic: '9 Key UP Melas', mnemonic: 'Pra-Ag-Bal-Meer-Bar-Bah-Far-Am-Sah', recall: 'Prayagraj, Agra, Ballia, Meerut, Barabanki, Bahraich, Farrukhabad, Ambedkar Nagar, Saharanpur.' },
  ],
  confusingPairs: [
    { pair: 'Dadri Mela vs Dadri Town', distinction: 'Dadri cattle fair = Ballia | Dadri town = Gautam Buddha Nagar', trap: 'Eastern vs Western UP trap.' },
    { pair: 'NDRI vs CIRG', distinction: 'NDRI = Karnal (Haryana) | CIRG (Goat) = Makhdoom, Mathura', trap: 'Dairy institute is NOT in Mathura!' },
    { pair: 'Largest Area vs Highest Population', distinction: 'Area: Lakhimpur Kheri | Population: Prayagraj', trap: 'Do not confuse area rank with Census population rank.' },
    { pair: 'Kajri vs Alha vs Chholiya', distinction: 'Kajri = Mirzapur/Purvanchal; Alha = Bundelkhand; Chholiya = Kumaon (Uttarakhand)', trap: 'Chholiya is primarily Uttarakhand martial dance.' },
  ],
  rapidChecklist: [
    'Nepal border (Pi-La-Ba-Sha-Ba-Si-Ma) & Sonbhadra 4 states (MP, CG, JH, BR).',
    '18 Divisions, 75 Districts, 403 VS, 100 VP, 80 LS, 31 RS, 17 Municipal Corps.',
    'UP Budget 2026–27: ₹9.13L cr size, ₹2.48L cr Capex, ₹1.78L cr Capital Outlay, 3% GSDP FD.',
    '1925 Kanpur INC (Sarojini Naidu), Chauri Chaura 1922, Kakori 1925, Ballia 1942.',
  ],
};
