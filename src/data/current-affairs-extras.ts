export interface CAOneLiner {
  id: number;
  text: string;
}

export interface CATimelineEntry {
  month: string;
  events: string;
}

export interface RBIRateRow {
  date: string;
  action: string;
  repoRate: string;
  note: string;
}

export interface WhosWhoRow {
  office: string;
  incumbent: string;
  note: string;
}

export interface GlobalIndexRow {
  indexName: string;
  india2026: string;
  memoryCue: string;
}

export const CA_TIMELINE_EVENTS: CATimelineEntry[] = [
  { month: 'Jun 2025', events: '12 Jun: Air India AI171 (Boeing 787-8) Ahmedabad crash (260 deaths). IATA AGM in India after 42 yrs (1–3 Jun). 25 Jun: Gp Capt Shubhanshu Shukla to ISS via Axiom-4 (~18 days).' },
  { month: 'Jul 2025', events: 'NISAR (NASA–ISRO) launched via GSLV-F16. 21 Jul: VP Jagdeep Dhankhar resigned. 24 Jul: India–UK CETA signed.' },
  { month: 'Sep 2025', events: '9 Sep: C.P. Radhakrishnan elected 15th Vice President (margin 152 votes). GST 2.0 reforms (56th Council, 3 Sep; effective 22 Sep: 5%, 18%, 40% sin).' },
  { month: 'Nov 2025', events: '2 Nov: India wins 1st Women’s ODI WC (beat SA at DY Patil). 10 Nov: Delhi Red Fort blast. 14 Nov: Bihar NDA 202/243. 20 Nov: Nitish Kumar 10th oath. 21 Nov: 4 Labour Codes replace 29 laws. 24 Nov: Dharmendra passes; Justice Surya Kant 53rd CJI.' },
  { month: 'Dec 2025', events: 'IndiGo 5,000+ flights cancelled (crew norms). Delhi-NCR AQI ~500. 15 Dec: CIC Raj Kumar Goyal. 18 Dec: India–Oman CEPA signed. 22 Dec: India–NZ FTA (100% zero duty). RBI repo 5.25%.' },
  { month: 'Jan 2026', events: '25 Jan: Padma Awards 2026 (131 total). 27 Jan: India–EU FTA ("Mother of all deals", 96.8% tariff lines) + Security & Defence Partnership.' },
  { month: 'Feb 2026', events: '1 Feb (Sunday): Union Budget 2026–27 (₹53.5L cr, FD 4.3%, Capex ₹12.2L cr). 2/7 Feb: India–US interim framework. 20 Feb: US SC voids reciprocal tariffs → 10% global. 28 Feb: US–Israel attack Iran, Khamenei killed, Hormuz shut.' },
  { month: 'Mar 2026', events: 'Strait of Hormuz shut, Brent $119+. 8 Mar: India wins 3rd Men’s T20 WC (beat NZ by 96 runs at Ahmedabad). 16 Mar: Nitish Kumar elected to Rajya Sabha; Sunetra Pawar Baramati (+2,18,034).' },
  { month: 'Apr 2026', events: '8 Apr: US–Iran 2-week ceasefire (Pakistan mediation). 15 Apr: Samrat Choudhary sworn in as Bihar’s first BJP Chief Minister.' },
  { month: 'May 2026', events: '4 May 5-state results: Suvendu Adhikari (WB 1st BJP CM, 9 May, BJP 207), C. Joseph Vijay (TN 1st coalition CM, 10 May, TVK 107), V.D. Satheesan (Kerala CM, 18 May), Himanta Biswa Sarma (Assam), N. Rangasamy (Puducherry). 9 May: CDS N.S. Raja Subramani & Navy Chief Adm Krishna Swaminathan.' },
  { month: 'Jun 2026', events: '11 Jun: 48-team FIFA WC begins. 14 Jun: US–Iran deal after 108 days & Islamabad MoU (60-day ceasefire). Women’s T20 WC starts.' },
  { month: 'Jul 2026', events: '5 Jul: Australia wins Women’s T20 WC (beat Eng). 8 Jul: Trump says ceasefire "over", US strikes resume. 19 Jul: FIFA WC Final Spain 1–0 Argentina (AET). 23 Jul–2 Aug: CWG Glasgow (India 4th, 39 medals).' },
  { month: 'Sep–Oct 2026', events: '31 Aug–1 Sep: 26th SCO Bishkek. 12–13 Sep: 18th BRICS New Delhi. 19 Sep–4 Oct: Asian Games Aichi-Nagoya (India 4th, 85 medals). 9 Sep: Brent $100+. Oct: RBI +25 bps to 5.50%; Nobel 2026 announced.' },
  { month: 'Nov 2026', events: 'Q2 FY27 GDP 7.9%. Household thali cost +11%. COP31 hosted in Antalya (Türkiye).' },
  { month: 'Dec 2026', events: '3 Dec: SFB Universal Bank ₹50,000 cr test. 4 Dec: RBI +50 bps to 6.00% (5–1 vote). 5 Dec: Aero India 2027 93 envoys; 61st DGsP Tirupati. 7 Dec: BHASHINI–LIC MoU. 8 Dec: AMCA Bharat Forge L1; AfD Saxony-Anhalt. 9 Dec: Cyclone Kaani. 10 Dec: 11th World Ayurveda Cong. 14–15 Dec: G20 Miami.' },
];

export const CA_RBI_TRACKER: RBIRateRow[] = [
  { date: 'Jun 2025', action: 'Cut (-50 bps)', repoRate: '5.50%', note: 'Post-50 bps easing cycle reduction.' },
  { date: 'Dec 2025', action: 'Cut (-25 bps)', repoRate: '5.25%', note: 'Neutral stance maintained.' },
  { date: 'Feb–Aug 2026', action: 'Pause (Status Quo)', repoRate: '5.25%', note: 'RBI held rates steady amid West Asia crisis.' },
  { date: 'Oct 2026', action: 'Hike (+25 bps)', repoRate: '5.50%', note: 'First hike in ~4 years; "calibrated tightening" stance.' },
  { date: '4 Dec 2026', action: 'Hike (+50 bps)', repoRate: '6.00%', note: '64th MPC 5–1 vote (Dr Nagesh Kumar voted +25 bps); SDF 5.75%, MSF/Bank Rate 6.25%; FY27 GDP 7.5%, CPI 5.3%.' },
];

export const CA_WHOS_WHO: WhosWhoRow[] = [
  { office: 'Vice President (15th)', incumbent: 'C.P. Radhakrishnan', note: 'Elected 9 Sep 2025 (152-vote margin; succeeded Jagdeep Dhankhar).' },
  { office: 'Chief Justice of India (53rd)', incumbent: 'Justice Surya Kant', note: 'From 24 Nov 2025 (preceded by 1st Buddhist CJI Justice B.R. Gavai).' },
  { office: 'Chief Election Commissioner (26th)', incumbent: 'Gyanesh Kumar', note: 'First CEC under new EC appointment law (EC: Vivek Joshi).' },
  { office: 'Chief Information Commissioner', incumbent: 'Raj Kumar Goyal', note: 'Sworn in 15 Dec 2025.' },
  { office: 'CAG / UPSC Chairman', incumbent: 'Sanjay Murmu (CAG) / Ajay Kumar (UPSC)', note: 'Key constitutional heads.' },
  { office: 'Chief of Defence Staff (CDS)', incumbent: 'Lt Gen (Retd) N.S. Raja Subramani', note: 'Announced 9 May 2026.' },
  { office: 'Chief of Naval Staff', incumbent: 'Adm Krishna Swaminathan', note: 'Announced 9 May 2026.' },
  { office: 'RBI Governor / Deputy Gov', incumbent: 'Sanjay Malhotra / Shirish Chandra Murmu', note: 'MPC Chairperson.' },
  { office: 'SEBI / GIFT City / ISRO', incumbent: 'Tuhin Kanta Pandey / Uday Kotak / V. Narayanan', note: 'V. Narayanan = 11th ISRO Chairman.' },
  { office: 'New State CMs (2026)', incumbent: 'Samrat Choudhary (BR), Suvendu Adhikari (WB), C. Joseph Vijay (TN), V.D. Satheesan (KL), Himanta Biswa Sarma (AS)', note: 'Puducherry: N. Rangasamy.' },
  { office: 'Governors & Key States', incumbent: 'Anandiben Patel (UP), Shiv Pratap Shukla (TS), Lt Gen Syed Ata Hasnain (BR), R.N. Ravi (WB), Nitin Nabin (BJP Pres)', note: 'SBI MD: Ravi Ranjan; DCGI: Dr Rajeev Singh Raghuvanshi.' },
  { office: 'Uttar Pradesh Administration (Dec 2026)', incumbent: 'UPESSC Chair: Prashant Kumar · Chief Secretary: S.P. Goyal · DGP: Rajeev Krishna · FM: Suresh Kumar Khanna', note: 'Verified state administrative leadership as of Dec 2026.' },
];

export const CA_INDICES_2026: GlobalIndexRow[] = [
  { indexName: 'UNDP Human Development Index (HDR 2026)', india2026: 'Rank 127 / 193 · HDI 0.700 (High Human Dev)', memoryCue: '"HDI = 127, seven-zero-zero"' },
  { indexName: 'WIPO Global Innovation Index (GII 2026)', india2026: 'Rank 38', memoryCue: '"Innovation = WIPO; India 38"' },
  { indexName: 'Global Hunger Index (GHI 2026)', india2026: 'Rank 100 / 122 · Score 24.1 (Serious)', memoryCue: '"Hunger 100 – serious; 24.1"' },
  { indexName: 'RSF World Press Freedom Index 2026', india2026: 'Rank 157 / 180', memoryCue: '"Press = RSF; 157"' },
  { indexName: 'Climate Change Performance Index (CCPI 2026)', india2026: 'Rank 23 (Ranks 1–3 vacant)', memoryCue: '"Climate = 23; podium empty"' },
];

export const CA_DEC_SNAPSHOT: string[] = [
  '3 Dec 2026: RBI Universal Banks Licensing Amendment Guidelines — ₹50,000 crore asset test for SFBs transitioning to Universal Bank.',
  '4 Dec 2026: RBI MPC hikes Repo Rate by 50 bps to 6.00% (5–1 vote); SDF 5.75%, MSF/Bank Rate 6.25%; FY27 GDP 7.5%, CPI 5.3%.',
  '5 Dec 2026: Aero India 2027 envoys of 93 countries invited by Rajnath Singh; 61st DGsP/IGsP Conference in Tirupati.',
  '5–6 Dec 2026: PM inaugurated 2nd India Biennale (New Delhi); ASI opened "Pratyagam" gallery at Purana Qila.',
  '7 Dec 2026: BHASHINI–LIC MoU for multilingual insurance AI; India–Russia talks on fast-neutron reactors; Hormuz tanker attack.',
  '8 Dec 2026: Bharat Forge consortium (BEML, Data Patterns) emerged L1 bidder for ₹15,000 cr AMCA project; AfD Ulrich Siegmund premier in Saxony-Anhalt; NASA Curiosity/Perseverance Mars water findings.',
  '9 Dec 2026: Cyclone "Kaani" formed in East Equatorial Indian Ocean/SW Bay of Bengal; UN Water Conference 2026; China gold reserves 3rd globally (78.94M oz).',
  '10 Dec 2026: 11th World Ayurveda Congress (Bhubaneswar); Human Rights Day.',
  '11 Dec 2026: UN report highlights $878 billion annual global economic loss from land degradation.',
  '14–15 Dec 2026: G20 Summit in Miami (USA). 18 Dec: RBI MPC minutes. 19 Dec: CSIR NET begins.',
  '29 Apr 2026 (UP Infra): PM Modi inaugurated the 594-km Ganga Expressway (Meerut–Prayagraj, 12 districts, 3.5 km IAF airstrip in Shahjahanpur) from Hardoi.',
  'Dec 2026 (UP GI & Budget): UP submitted 75 new GI applications in a single day to GI Registry Chennai (32 culinary + 43 handicrafts); UP Budget 2026–27 allocated ₹77,622 cr to Basic Education, ₹22,167 cr to Secondary, ₹6,591 cr to Higher Education & ₹34,000 cr to Gorakhpur–Saharanpur NE Corridor.',
  'NIRF 2026 Delay: Ministry of Education’s negative marking rule for retracted research publications triggered legal challenges holding up 2026 rankings.',
];

export const CA_ONE_LINERS: CAOneLiner[] = [
  { id: 1, text: 'Air India AI171 crash: 12 Jun 2025, Ahmedabad, Boeing 787-8, 260 deaths.' },
  { id: 2, text: 'Shubhanshu Shukla: Axiom-4, 25 Jun 2025, second Indian in space (~18 days on ISS).' },
  { id: 3, text: 'NISAR: First ISRO–NASA joint Earth-observation mission launched via GSLV-F16 (Jul 2025).' },
  { id: 4, text: 'Jagdeep Dhankhar resigned as Vice President on 21 Jul 2025.' },
  { id: 5, text: 'C.P. Radhakrishnan elected 15th Vice President on 9 Sep 2025 (152-vote margin).' },
  { id: 6, text: 'GST 2.0 (56th GST Council): Core slabs rationalised to 5% and 18% (40% sin/luxury).' },
  { id: 7, text: '4 Labour Codes notified on 21 Nov 2025, replacing 29 Central labour laws.' },
  { id: 8, text: 'Justice Surya Kant took oath as 53rd Chief Justice of India on 24 Nov 2025.' },
  { id: 9, text: 'Justice B.R. Gavai was India’s first Buddhist CJI.' },
  { id: 10, text: 'Gyanesh Kumar appointed 26th Chief Election Commissioner (Vivek Joshi EC).' },
  { id: 11, text: 'Delhi Red Fort car blast occurred on 10 Nov 2025 (12 deaths).' },
  { id: 12, text: 'Bihar Assembly 2025: NDA 202/243 (BJP 89, JD(U) 85, LJP-RV 19, HAM 5, RLM 4), MGB 35.' },
  { id: 13, text: 'Nitish Kumar took oath for a record 10th time as Bihar CM on 20 Nov 2025.' },
  { id: 14, text: 'Samrat Choudhary became Bihar’s first BJP CM on 15 Apr 2026.' },
  { id: 15, text: 'Nitish Kumar was elected unopposed to Rajya Sabha on 16 Mar 2026.' },
  { id: 16, text: 'Veteran actor Dharmendra passed away on 24 Nov 2025; awarded Padma Vibhushan 2026 (posthumous).' },
  { id: 17, text: 'India–Oman CEPA signed on 18 Dec 2025.' },
  { id: 18, text: 'India–New Zealand FTA announced on 22 Dec 2025 (100% zero duty access).' },
  { id: 19, text: 'India–EU FTA ("Mother of all deals") finalised on 27 Jan 2026 (96.8% tariff lines).' },
  { id: 20, text: 'India–US interim trade framework: 2/7 Feb 2026 (25% additional tariff removed).' },
  { id: 21, text: 'US Supreme Court invalidated reciprocal tariffs on 20 Feb 2026 (10% global tariff followed).' },
  { id: 22, text: 'Union Budget 2026–27 presented on 1 Feb 2026 (Sunday): Nirmala Sitharaman’s 9th Budget.' },
  { id: 23, text: 'Union Budget FD target 2026–27: 4.3% of GDP; Capex ₹12.2 lakh crore (4.4% GDP).' },
  { id: 24, text: 'Union Budget 2026–27 total expenditure: ₹53.5 lakh crore.' },
  { id: 25, text: 'Padma Awards 2026 total: 131 (5 Padma Vibhushan, 13 Padma Bhushan, 113 Padma Shri).' },
  { id: 26, text: 'US–Israel–Iran conflict began on 28 Feb 2026.' },
  { id: 27, text: 'Iran Supreme Leader Ayatollah Ali Khamenei killed in 28 Feb 2026 joint strikes.' },
  { id: 28, text: 'US–Iran 2-week ceasefire brokered on 8 Apr 2026 via Pakistan mediation.' },
  { id: 29, text: 'US–Iran deal announced on 14 Jun 2026 after 108 days of conflict.' },
  { id: 30, text: 'Islamabad MoU (~17 Jun 2026): 60-day ceasefire & Hormuz reopening framework.' },
  { id: 31, text: 'Trump declared ceasefire "over" on 8 Jul 2026 and resumed strikes.' },
  { id: 32, text: 'Strait of Hormuz is transit chokepoint for ~20% of global oil supply.' },
  { id: 33, text: 'India imports ~90% of its crude oil (half crude & >75% LPG via Hormuz).' },
  { id: 34, text: 'RBI Repo trajectory: 5.25% → 5.50% (Oct 2026) → 6.00% (4 Dec 2026).' },
  { id: 35, text: '4 Dec 2026 MPC vote split: 5–1 (Dr Nagesh Kumar favoured 25 bps).' },
  { id: 36, text: 'Dec 2026 policy rates: SDF 5.75%; MSF and Bank Rate 6.25%.' },
  { id: 37, text: 'RBI FY27 projections: Real GDP 7.5%, CPI headline inflation 5.3%.' },
  { id: 38, text: 'Q2 FY27 (Jul–Sep 2026) real GDP growth printed 7.9%.' },
  { id: 39, text: 'Next RBI MPC meeting scheduled for 3–5 Feb 2027 (minutes 18 Dec 2026).' },
  { id: 40, text: 'West Bengal 2026 (294): BJP won 207 seats, TMC 80.' },
  { id: 41, text: 'Suvendu Adhikari sworn in as WB’s first BJP CM on 9 May 2026.' },
  { id: 42, text: 'Mamata Banerjee lost Bhabanipur seat to Suvendu Adhikari by 15,105 votes.' },
  { id: 43, text: 'Tamil Nadu 2026: TVK won 107 seats (120 coalition); C. Joseph Vijay CM (10 May 2026).' },
  { id: 44, text: 'Tamil Nadu saw its first coalition government in May 2026.' },
  { id: 45, text: 'Kerala 2026 (140): UDF won 102 seats (Congress 63).' },
  { id: 46, text: 'V.D. Satheesan became 13th Kerala CM on 18 May 2026.' },
  { id: 47, text: 'Assam 2026 (126): NDA won 102 seats (BJP 82 alone); Himanta Biswa Sarma CM.' },
  { id: 48, text: 'Puducherry 2026: N. Rangasamy returned leading AINRC-NDA coalition.' },
  { id: 49, text: 'New CDS: Lt Gen (Retd) N.S. Raja Subramani (9 May 2026).' },
  { id: 50, text: 'New Chief of Naval Staff: Adm Krishna Swaminathan (9 May 2026).' },
  { id: 51, text: 'AMCA project (₹15,000 crore): Bharat Forge consortium declared L1 bidder (8 Dec 2026).' },
  { id: 52, text: 'Gaganyaan G1 uncrewed flight carries Vyommitra humanoid robot aboard HLVM3.' },
  { id: 53, text: 'Bharatiya Antariksh Station (BAS) target completion: 2035 (BAS-01 module approved).' },
  { id: 54, text: 'Total Gaganyaan programme budget allocation: ₹20,193 crore.' },
  { id: 55, text: 'Men’s T20 WC 2026 Champion: India defeated New Zealand by 96 runs (Ahmedabad).' },
  { id: 56, text: 'India became first men’s team to defend the T20 WC & win 3 titles.' },
  { id: 57, text: 'Women’s T20 WC 2026 Champion: Australia beat England by 7 wickets at Lord’s.' },
  { id: 58, text: 'Women’s ODI WC 2025 Champion: India beat South Africa (2 Nov 2025, Navi Mumbai).' },
  { id: 59, text: 'FIFA World Cup 2026 (48 teams): Spain beat Argentina 1–0 (extra time).' },
  { id: 60, text: 'CWG 2026 (Glasgow): India 4th with 39 medals (13G, 17S, 9B).' },
  { id: 61, text: 'Asian Games 2026 (Aichi-Nagoya): India 4th with 85 medals (21G, 27S, 37B).' },
  { id: 62, text: 'Asian Games 2026 top tally: China 341 total medals (169 Gold).' },
  { id: 63, text: 'Nobel Peace Prize 2025: Maria Corina Machado (Venezuela).' },
  { id: 64, text: 'Nobel Peace Prize 2026: Navi (Navanethem) Pillay (South Africa).' },
  { id: 65, text: 'Nobel Literature 2025: Laszlo Krasznahorkai.' },
  { id: 66, text: 'Nobel Literature 2026: Anne Carson (Canada).' },
  { id: 67, text: 'Nobel Medicine 2026: Optogenetics (Karl Deisseroth, Peter Hegemann, Georg Nagel).' },
  { id: 68, text: 'Nobel Chemistry 2026: Asymmetric synthesis & autocatalysis (Henri B. Kagan, Kenso Soai).' },
  { id: 69, text: 'Nobel Physics 2026: IceCube Neutrino Observatory (Francis Halzen).' },
  { id: 70, text: 'Nobel Economics 2025: Joel Mokyr, Philippe Aghion, Peter Howitt.' },
  { id: 71, text: 'Nobel Economics 2026: Robert E. Hall and Michael Woodford.' },
  { id: 72, text: 'G20 Summit Dec 2026 hosted at Miami, USA (14–15 Dec).' },
  { id: 73, text: 'COP31 Climate Summit held in Antalya, Türkiye (Nov 2026).' },
  { id: 74, text: 'COP30 Climate Summit held in Belém, Brazil (Nov 2025).' },
  { id: 75, text: 'BRICS 2026 Presidency & 18th Summit (New Delhi): India.' },
  { id: 76, text: 'Aero India 2027 (Bengaluru): Envoys from 93 nations invited.' },
  { id: 77, text: '61st DGsP/IGsP Conference held at Tirupati (Dec 2026).' },
  { id: 78, text: 'NACO Sankalak 2026 report: 49,760 annual new HIV infections.' },
  { id: 79, text: 'Cyclone Kaani formed in Indian Ocean / Bay of Bengal (Dec 2026).' },
  { id: 80, text: 'Germany: AfD formed first post-WWII state government in Saxony-Anhalt (Ulrich Siegmund).' },
  { id: 81, text: 'China gold reserves ranked 3rd globally (78.94 million ounces, Dec 2026).' },
  { id: 82, text: 'IndiGo operational disruption (Dec 2025): 5,000+ flights cancelled under crew norms.' },
  { id: 83, text: 'IATA AGM returned to India after 42 years (Jun 2025).' },
  { id: 84, text: '2nd India Biennale inaugurated by PM in New Delhi (5–6 Dec 2026).' },
  { id: 85, text: 'ASI opened "Pratyagam" exhibition gallery at Purana Qila, New Delhi.' },
  { id: 86, text: '11th World Ayurveda Congress held in Bhubaneswar (10 Dec 2026).' },
  { id: 87, text: 'Swasthya Sangam: Digital registration portal for allied healthcare professionals.' },
  { id: 88, text: 'BHASHINI–LIC MoU signed on 7 Dec 2026 for multilingual insurance AI.' },
  { id: 89, text: 'Biopharma SHAKTI outlay: ₹10,000 crore over 5 years.' },
  { id: 90, text: 'Khavda (Gujarat) clean energy battery storage project: 10.14 GWh capacity.' },
  { id: 91, text: 'India–Russia fast-neutron reactor talks held on 7 Dec 2026.' },
  { id: 92, text: 'India nuclear energy target under SHANTI Act 2025: 100 GW by 2047.' },
  { id: 93, text: 'Railways capital budget allocation 2026–27: ₹2.9 lakh crore.' },
  { id: 94, text: 'Debt-to-GDP BE 2026–27: 55.6% (target 50 ± 1% by 2030–31).' },
  { id: 95, text: 'Dated securities gross/net borrowing anchor 2026–27: ₹11.7 lakh crore.' },
  { id: 96, text: 'RBI Universal Bank conversion asset threshold for SFBs: ₹50,000 crore.' },
  { id: 97, text: 'RBI removed investment cap for NRI/OCI in corporate debt securities.' },
  { id: 98, text: 'Sunetra Pawar won Baramati assembly bypoll by 2,18,034 votes.' },
  { id: 99, text: 'Winter Olympics 2026: 2 Indian athletes (Stanzin Lundup & Arif Khan).' },
  { id: 100, text: 'ISSF Athletes of the Year 2026: Esha Singh & Shahu Tushar Mane (Rome).' },
  { id: 101, text: 'Gyaneshwari Yadav set 3 national weightlifting records in 53 kg category.' },
  { id: 102, text: 'Mirabai Chanu won 48kg Gold at CWG 2026 & maiden Asiad medal (Silver) in 2026.' },
  { id: 103, text: 'Lovlina Borgohain won 75kg boxing gold at Asian Games 2026.' },
  { id: 104, text: 'Aman Sehrawat won 57kg freestyle wrestling gold at Asian Games 2026.' },
  { id: 105, text: 'India won Asian Games 2026 Gold in hockey, men’s & women’s cricket, and men’s & women’s kabaddi.' },
  { id: 106, text: 'India CPI headline inflation May 2026: 3.93% (vs 2.75% Jan 2026).' },
  { id: 107, text: 'India CPI inflation Jan 2026: 2.75%; Apr 2026: 3.48%.' },
  { id: 108, text: 'IMF Apr 2026 WEO projected India FY27 real GDP growth at 6.5% (RBI 7.5%).' },
  { id: 109, text: 'Brent crude price benchmark on 1 Dec 2026: $94.79/barrel.' },
  { id: 110, text: 'Official Government documents increasingly using "Keralam" for Kerala.' },
  { id: 111, text: 'Ad legend Piyush Pandey conferred Padma Bhushan 2026 (posthumous).' },
];
