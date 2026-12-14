import type { MasterCompendium } from './types';

export const GEOGRAPHY_COMPENDIUM: MasterCompendium = {
  id: 'geography-demography-2026',
  subjectId: 'geography',
  badge: 'Geography & Census 2011 · India + UP',
  title: 'Geography & Demography Compendium (India + Uttar Pradesh)',
  hindiTitle: 'भूगोल एवं जनसांख्यिकी मास्टर संग्रह (भारत + उत्तर प्रदेश)',
  subtitle:
    'Complete Physical Geography, Rivers, Panch Prayag, Monsoons, Soils, Crops, Minerals, Expressways, Census 2011 India vs UP, Mnemonics & 12 Confusing Pairs.',
  sourceNote:
    'UP TGT/PRT GS Geography & Demography Revision Guide + NCERT Classes 6–12 + ISFR 2023 + Census 2011 PCA.',
  mcqFilterSubject: 'Geography',
  sections: [
    {
      id: 'geo-physiography',
      title: 'Section 1: Physical Geography — Physiography, Passes & Channels',
      hindiTitle: 'भौतिक भूगोल: भारत के भू-आकृतिक विभाग, दर्रे एवं चैनल',
      tables: [
        {
          title: 'Physiographic Divisions of India',
          headers: ['Division', 'Key Features & Exam Anchors'],
          rows: [
            ['Trans-Himalaya', 'Karakoram, Ladakh & Zanskar ranges; high-altitude cold desert; Siachen glacier in Karakoram system.'],
            ['Greater Himalaya (Himadri)', 'Highest, most continuous Himalayan range; permanent snow & glaciers; Kanchenjunga (8,586 m, India-Nepal) & Nanda Devi (7,816 m, highest wholly within India).'],
            ['Lesser Himalaya (Himachal)', 'Pir Panjal, Dhauladhar, Mahabharat ranges; Kashmir Valley lies between Pir Panjal & Greater Himalaya.'],
            ['Shiwalik', 'Outer/youngest foothill range; unconsolidated sediments; longitudinal valleys = duns (Dehra Dun, Patli Dun).'],
            ['Purvanchal', 'Patkai, Naga, Manipur & Mizo/Lushai hills; southward bend of Himalaya after Dihang gorge.'],
            ['Northern Plains', 'Indus–Ganga–Brahmaputra alluvium; fertile, densely populated; Bhabar–Terai–Bhangar–Khadar sequence.'],
            ['Peninsular Plateau', 'Ancient crystalline shield; Central Highlands north of Narmada; Deccan south of Narmada; black-soil Deccan Trap.'],
            ['Coastal Plains & Islands', 'Western coastal plain narrow (Konkan, Kanara, Malabar); Eastern broader/deltaic (Northern Circars, Coromandel). Andaman-Nicobar volcanic arc; Lakshadweep coral atolls.'],
          ],
        },
        {
          title: 'Major Himalayan Passes & Highest Peaks',
          headers: ['Pass / Peak', 'Location / Strategic Cue'],
          rows: [
            ['Karakoram Pass', 'Ladakh; historic Central Asia trade route.'],
            ['Zoji La', 'Kashmir Valley – Ladakh link.'],
            ['Shipki La', 'Himachal Pradesh; Sutlej enters India nearby.'],
            ['Rohtang Pass', 'Himachal Pradesh; Kullu – Lahaul connection.'],
            ['Baralacha La', 'Himachal Pradesh; route towards Ladakh.'],
            ['Nathu La / Jelep La', 'Sikkim; routes towards Tibet.'],
            ['Bomdi La / Sela', 'Arunachal Pradesh (NOT Nagaland!).'],
            ['Kanchenjunga (8,586 m)', 'India–Nepal border (Sikkim); highest peak associated with India.'],
            ['Nanda Devi (7,816 m)', 'Uttarakhand; highest peak wholly within India.'],
            ['Anamudi (2,695 m)', 'Kerala (Anaimalai); highest peak of Western Ghats & South India.'],
            ['Doddabetta / Jindhagada', 'Doddabetta = highest Nilgiri peak; Jindhagada / Arma Konda (AP) cited for Eastern Ghats.'],
          ],
        },
        {
          title: 'Northern Plains Belt & UP 3 Physical Divisions',
          headers: ['Belt / UP Division', 'Characteristics & Identification'],
          rows: [
            ['Bhabar', 'South of Shiwalik foothills; coarse pebbles & boulders; high porosity causes streams to disappear underground.'],
            ['Terai', 'South of Bhabar; marshy, waterlogged belt; streams re-emerge; dense grasslands & wetlands.'],
            ['Bhangar', 'Older alluvium; elevated terraces away from active floodplains; kankar (calcareous nodules) common.'],
            ['Khadar', 'Newer floodplain alluvium; annually renewed by floods; extremely fertile.'],
            ['UP: Bhabar–Terai Belt', 'Northern edge (Saharanpur–Pilibhit–Lakhimpur Kheri–Bahraich belt); forests, wetlands, high water table.'],
            ['UP: Gangetic Alluvial Plain', 'Largest division; Ganga-Yamuna Doab & eastern plains; intensive agriculture.'],
            ['UP: Southern Plateau', 'Bundelkhand + Vindhyan uplands; rocky, undulating, ravines, shallow soils, water-stress pockets.'],
          ],
        },
      ],
      bullets: [
        'Degree Channels: 10° Channel separates Andaman from Nicobar; 9° Channel separates Minicoy from main Lakshadweep; 8° Channel lies between Minicoy & Maldives.',
        'India’s only active volcano: Barren Island (Andaman Sea). Lakshadweep islands are coral atolls.',
      ],
    },
    {
      id: 'geo-rivers-dams',
      title: 'Section 2: Drainage Systems, Panch Prayag, UP Rivers & Major Dams',
      hindiTitle: 'अपवाह तंत्र: हिमालयी बनाम प्रायद्वीपीय नदियाँ, पंच प्रयाग और बाँध',
      tables: [
        {
          title: 'Himalayan vs Peninsular Rivers & Major Systems',
          headers: ['System / Category', 'Origin / Flow Route', 'Major Tributaries & Anchors'],
          rows: [
            ['Himalayan (Perennial)', 'Snow/glacier + rain fed; deep mountain gorges & plains meanders.', 'Indus, Ganga, Brahmaputra; form huge deltas/alluvial plains.'],
            ['Peninsular (Mostly Seasonal)', 'Mature fixed valleys; waterfalls/rapids on plateau.', 'East-flowing form deltas (Godavari, Krishna, Kaveri, Mahanadi); west-flowing in rifts form estuaries (Narmada, Tapi).'],
            ['Indus System', 'Near Lake Manasarovar, Tibet → Ladakh → Pakistan → Arabian Sea.', 'Left: Zanskar, Jhelum, Chenab, Ravi, Beas, Sutlej; Right: Shyok, Gilgit, Kabul.'],
            ['Ganga System', 'Bhagirathi (Gangotri) + Alaknanda meet at Devprayag; enters plains at Haridwar.', 'Left: Ramganga, Gomti, Ghaghara, Gandak, Kosi, Mahananda. Right: Yamuna, Son, Punpun.'],
            ['Brahmaputra System', 'Yarlung Tsangpo (Tibet) → Siang/Dihang (Arunachal) → Brahmaputra (Assam) → Jamuna (Bangladesh).', 'Dibang, Lohit, Subansiri, Manas, Teesta, Dhansiri.'],
            ['East-Flowing Peninsular', 'Mahanadi (Sihawa, Hirakud), Godavari (Trimbakeshwar, Dakshin Ganga, largest basin), Krishna (Mahabaleshwar), Kaveri (Talakaveri, Shivanasamudra).', 'Krishna tributaries: Bhima, Tungabhadra.'],
            ['West-Flowing Peninsular', 'Narmada (Amarkantak, rift valley, Sardar Sarovar), Tapi (Multai Satpura, rift valley), Mahi (crosses Tropic of Cancer twice), Sabarmati, Luni (inland to Rann of Kachchh).', 'Narmada-Tapi flow westward into Arabian Sea / Gulf of Khambhat.'],
          ],
        },
        {
          title: 'Panch Prayag (Alaknanda System — North to South)',
          headers: ['Prayag', 'Confluence'],
          rows: [
            ['Vishnuprayag', 'Alaknanda + Dhauliganga'],
            ['Nandprayag', 'Alaknanda + Nandakini'],
            ['Karnaprayag', 'Alaknanda + Pindar'],
            ['Rudraprayag', 'Alaknanda + Mandakini'],
            ['Devprayag', 'Alaknanda + Bhagirathi = Ganga'],
          ],
        },
        {
          title: 'Uttar Pradesh River Network & Major Dams',
          headers: ['River / Dam', 'Origin / River & UP Anchor'],
          rows: [
            ['Ganga in UP', 'Enters plains near Bijnor side, exits Bihar boundary near Ballia; Haridwar–Kanpur–Prayagraj–Varanasi–Ghazipur belt.'],
            ['Yamuna', 'Yamunotri glacier → Delhi–Mathura–Agra–Etawah–Prayagraj (Sangam with Ganga).'],
            ['Gomti', 'Gomat Taal (Fulhaar Jheel), Pilibhit → Lucknow, Jaunpur → meets Ganga near Kaithi/Varanasi.'],
            ['Ramganga', 'Garhwal Himalaya → Bareilly–Moradabad → joins Ganga near Kannauj.'],
            ['Ghaghara (Saryu)', 'Karnali system (Himalaya/Tibet-Nepal) → Bahraich–Ayodhya → joins Ganga near Chhapra (Bihar).'],
            ['Rapti / Gandak', 'Rapti (Nepal hills) flows past Gorakhpur into Ghaghara; Gandak marks UP-Bihar eastern border.'],
            ['Betwa & Ken', 'Betwa (Vindhyan): Jhansi–Hamirpur (Matatila & Rajghat dams); Ken: Chilla (Banda) joins Yamuna; Ken-Betwa link.'],
            ['Son & Rihand', 'Son (Amarkantak) flows through Sonbhadra; Rihand Dam (Govind Ballabh Pant Sagar) in Sonbhadra, UP.'],
            ['Tehri / Bhakra / Hirakud', 'Tehri on Bhagirathi (UK); Bhakra-Nangal on Sutlej (Gobind Sagar); Hirakud on Mahanadi (Odisha); Sardar Sarovar on Narmada (Gujarat).'],
          ],
        },
      ],
    },
    {
      id: 'geo-climate-soils-forests',
      title: 'Section 3: Monsoons, UP 9 Agro-Climatic Zones, Forests (ISFR 2023) & Soils',
      hindiTitle: 'मानसून, यूपी के 9 कृषि-जलवायु क्षेत्र, वन स्थिति (ISFR 2023) और मृदा प्रकार',
      bullets: [
        'Tropic of Cancer crosses 8 states West → East: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram.',
        'Monsoon Mechanics: Normal Kerala onset ~1 June (Arabian Sea + Bay of Bengal branches). Retreating / North-East Monsoon (Oct–Dec) gives main winter rain to Tamil Nadu (Coromandel Coast). Western Disturbances (Mediterranean) aid NW India Rabi wheat.',
        'Pre-monsoon & Winds: Loo (hot dry summer NW wind), Mango showers (Kerala/Karnataka), Kalbaisakhi / Nor’westers (Bengal-Assam). El Niño warms Central/East Pacific (weakens monsoon); La Niña favours monsoon; Positive IOD can offset El Niño stress.',
        'ISFR 2023 Benchmarks: India Forest Cover ~21.76%; Forest + Tree Cover ~25.17%. UP Forest Cover 15,045.80 km² (~6.24% of geographical area). Note: Forest cover (canopy) ≠ Recorded Forest Area (legal).',
      ],
      tables: [
        {
          title: 'UP’s 9 Agro-Climatic Zones',
          headers: ['Zone', 'Key Districts & Crops'],
          rows: [
            ['1. Tarai / Bhabhar-Tarai', 'Pilibhit, Lakhimpur Kheri, Bahraich, Shravasti; paddy, wheat, aromatic rice.'],
            ['2. Western Plain', 'Meerut, Baghpat, Ghaziabad, GB Nagar; sugarcane, wheat, dairy.'],
            ['3. Mid-Western Plain', 'Bareilly, Budaun, Moradabad, Rampur; paddy-wheat, pulses.'],
            ['4. South-Western Semi-Arid', 'Agra, Mathura, Aligarh, Firozabad; bajra, mustard, pulses.'],
            ['5. Central Plain', 'Lucknow, Kanpur, Unnao, Hardoi, Rae Bareli; wheat, paddy, pulses.'],
            ['6. Bundelkhand', 'Jhansi, Lalitpur, Jalaun, Hamirpur, Mahoba, Banda, Chitrakoot; gram, pulses, oilseeds.'],
            ['7. North-Eastern Plain', 'Gorakhpur, Deoria, Basti, Gonda, Maharajganj; paddy, wheat, maize.'],
            ['8. Eastern Plain', 'Varanasi, Jaunpur, Azamgarh, Ballia, Ghazipur; paddy, wheat, pulses.'],
            ['9. Vindhyan', 'Mirzapur, Sonbhadra, southern Prayagraj; pulses, millets, oilseeds.'],
          ],
        },
        {
          title: 'ICAR Soil Groups & UP Local Soil Names',
          headers: ['Soil Group / UP Name', 'Properties, Deficiencies & Key Crops'],
          rows: [
            ['Alluvial Soil', 'River deposits; potash/lime adequate, N/P often low; rice, wheat, sugarcane, jute.'],
            ['Black / Regur Soil', 'Deccan basalt; clayey, shrink-swell cracks, high moisture retention; lime/Fe/Mg rich; cotton, soybean.'],
            ['Red & Yellow / Laterite', 'Red = iron oxide; Laterite = heavy rainfall leaching (acidic), ideal for tea, coffee, cashew.'],
            ['UP: Bhur & Usar/Reh', 'Bhur = sandy river tracts (West UP); Usar/Reh = saline-alkaline crust reclaimed by gypsum & drainage.'],
            ['UP: Mar, Kabar, Parwa, Rakar', 'Bundelkhand belt: Mar (black clayey), Kabar (heavy dark water-retentive), Parwa (light brownish-red), Rakar (coarse gravelly upland).'],
          ],
        },
      ],
    },
    {
      id: 'geo-econ-census',
      title: 'Section 4: Crops, Minerals, Expressways, Rail HQ & Census 2011 (India vs UP)',
      hindiTitle: 'फसलें, खनिज, एक्सप्रेसवे, रेलवे मुख्यालय एवं जनगणना 2011 (भारत बनाम यूपी)',
      tables: [
        {
          title: 'Agricultural Revolutions, Mineral Hubs & Infrastructure',
          headers: ['Domain', 'High-Yield Anchors'],
          rows: [
            ['Crop Seasons', 'Kharif (Jun–Nov: Rice, maize, cotton, jute, soybean); Rabi (Oct–Apr: Wheat, gram, mustard, barley, lentil); Zaid (Summer: melons, cucumber).'],
            ['Revolutions', 'Green (Wheat/Rice: Borlaug & Swaminathan); White (Milk/Op Flood: Kurien); Blue (Fish); Yellow (Oilseeds); Pink (Onion/Prawn/Meat).'],
            ['Minerals (India)', 'Coal (Jharia, Bokaro, Talcher, Korba, Raniganj); Iron (Keonjhar, Bailadila, Ballari); Copper (Malanjkhand MP, Khetri Raj, Singhbhum); Uranium (Jaduguda JH, Tummalapalle AP); Gold (Hutti).'],
            ['UP Mineral Districts', 'Sonbhadra (coal, limestone, bauxite, thermal power), Mirzapur (sandstone/limestone), Lalitpur/Banda (granite), Prayagraj (silica sand).'],
            ['Nuclear & Power', 'Narora Atomic Power Station (Bulandshahr, UP); Anpara, Obra, Rihand thermal plants (Sonbhadra); National Green Hydrogen Mission (2023).'],
            ['Steel Plants', 'Jamshedpur (JH), Bhilai (CG), Rourkela (OD), Durgapur (WB), Bokaro (JH), Vijayanagar (KA), Visakhapatnam (AP).'],
            ['UP Expressways & Rail', 'Yamuna (Gr. Noida-Agra), Agra-Lucknow, Purvanchal (Lucknow-Ghazipur), Bundelkhand (Chitrakoot-Etawah), Ganga Exp (Meerut-Prayagraj). Rail HQs in UP: NCR = Prayagraj, NER = Gorakhpur. NW-1 = Prayagraj–Haldia (~1,620 km).'],
            ['UP ODOP Classics', 'Moradabad (Brassware), Kannauj (Perfume), Bhadohi (Carpets), Varanasi (Silk), Agra/Kanpur (Leather), Lucknow (Chikankari).'],
          ],
        },
        {
          title: 'Census 2011 Master Comparison: India vs Uttar Pradesh',
          headers: ['Indicator (Census 2011)', 'India Benchmark', 'Uttar Pradesh Benchmark', 'Top / Bottom Districts & Notes'],
          rows: [
            ['Population', '121.09 Crore (1,210,854,977; ~17.5% world)', '19.98 Crore (199,812,341; Largest state)', 'UP Top: Prayagraj (~59.54L), Moradabad, Ghaziabad. Bottom: Mahoba, Chitrakoot, Hamirpur.'],
            ['Area Share', '~2.4% of world land', '~7.3% of India area (2,40,928 km²)', '4th largest state by area (Raj > MP > Mah > UP).'],
            ['Density (per km²)', '382', '829', 'India High: Bihar (1106), Low: Arunachal (17). UP High: Ghaziabad; Low: Lalitpur.'],
            ['Decadal Growth (2001–11)', '17.7%', '20.23%', 'India exception: Nagaland (-0.58%). UP High: GB Nagar, Ghaziabad.'],
            ['Literacy (Overall / M / F)', '72.98% (M 80.9%, F 64.6%)', '67.68% (M 77.3%, F 57.2%)', 'UP High: GB Nagar, Kanpur Nagar, Auraiya. Low: Shravasti, Bahraich, Balrampur.'],
            ['Sex Ratio (All / Child 0–6)', '943 / 919', '912 / 902', 'India High: Kerala, Low: Haryana. UP High: Jaunpur (1024), Azamgarh (1019), Deoria (1017). Low: GB Nagar.'],
            ['Urban Share', '31.16% (Rural 68.84%)', '22.27% (Rural 77.73%)', 'UP Most Urban: Ghaziabad, Lucknow, Kanpur Nagar. Least Urban: Shravasti.'],
            ['SC / ST Share', 'SC 16.6% / ST 8.6%', 'SC ~20.7% / ST ~0.6%', 'UP STs: Tharu, Buksa, Gond, Kharwar. (Jaunsari is primarily Uttarakhand!).'],
          ],
        },
      ],
      examAlert:
        'Census 2011 vs SRS Rule: Census provides full 10-year district population, density, and literacy data; Sample Registration System (SRS) gives annual Birth Rate, Death Rate, IMR, and TFR. Never mix SRS vital rates with Census 2011 district tables.',
    },
  ],
  mnemonics: [
    { topic: 'Tropic of Cancer (8 States W→E)', mnemonic: 'Gu-Ra-Ma-Ch-Jh-WB-Tri-Mi', recall: 'Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram' },
    { topic: 'Panch Prayag (Downstream)', mnemonic: 'Vi-Na-Ka-Ru-De', recall: 'Vishnuprayag, Nandprayag, Karnaprayag, Rudraprayag, Devprayag' },
    { topic: 'Ganga Left-Bank Tributaries', mnemonic: 'Ra-Go-Gha-Gan-Ko-Ma', recall: 'Ramganga, Gomti, Ghaghara, Gandak, Kosi, Mahananda' },
    { topic: 'Ganga Right-Bank Tributaries', mnemonic: 'Ya-So-Pu', recall: 'Yamuna, Son, Punpun' },
    { topic: 'UP Nepal Border (7 Districts W→E)', mnemonic: 'Pi-La-Ba-Shr-Bal-Sid-Ma', recall: 'Pilibhit, Lakhimpur Kheri, Bahraich, Shravasti, Balrampur, Siddharthnagar, Maharajganj' },
    { topic: 'UP Literacy Top 3', mnemonic: 'Gau-Kan-Au', recall: 'Gautam Buddha Nagar, Kanpur Nagar, Auraiya' },
    { topic: 'UP Sex Ratio Top 3', mnemonic: 'Jau-Aza-Deo', recall: 'Jaunpur (1024), Azamgarh (1019), Deoria (1017)' },
  ],
  confusingPairs: [
    { pair: 'Highest UP Pop vs Density vs Literacy', distinction: 'Population: Prayagraj | Density: Ghaziabad | Literacy: GB Nagar', trap: 'Examiners swap Ghaziabad (density/urban%) with Prayagraj (population) and GB Nagar (literacy).' },
    { pair: 'Bhabar vs Terai', distinction: 'Bhabar = coarse pebbles (streams vanish); Terai = marshy (streams re-emerge)', trap: 'Mixing which belt comes immediately at Shiwalik foothills.' },
    { pair: '8° / 9° / 10° Channels', distinction: '8° Minicoy-Maldives | 9° Minicoy-Lakshadweep | 10° Andaman-Nicobar', trap: 'Confusing 8° and 9° around Minicoy.' },
    { pair: 'ISFR Forest Cover vs Recorded Area', distinction: 'ISFR = satellite canopy cover; RFA = legal forest land classification', trap: 'Forest cover includes tree plantations outside notified forest blocks too.' },
    { pair: 'Western vs Eastern Ghats Peaks', distinction: 'Anamudi (Western Ghats) vs Jindhagada/Arma Konda (Eastern Ghats)', trap: 'Doddabetta is highest Nilgiri peak, NOT Eastern Ghats.' },
    { pair: 'Jaunsari Tribe Trap', distinction: 'Jaunsari is chiefly Uttarakhand', trap: 'Tharu, Buksa, Gond, Kharwar are UP notified ST communities.' },
  ],
  rapidChecklist: [
    'Trans → Greater → Lesser → Shiwalik North-South order & Barren Island active volcano.',
    'Panch Prayag (Vi-Na-Ka-Ru-De) + 8 Tropic of Cancer states + 8°/9°/10° channels.',
    'UP Rivers: Ganga entry Bijnor → exit Ballia; Gomti Pilibhit origin; NCR Prayagraj / NER Gorakhpur.',
    'Census 2011: India (121.09 Cr, 382, 72.98%, 943) vs UP (19.98 Cr, 829, 67.68%, 912).',
    'UP 9 Agro-climatic zones, 6 local soils (Bhur, Usar, Mar, Kabar, Parwa, Rakar) & ISFR 2023 6.24% forest cover.',
  ],
};

export const ECONOMY_COMPENDIUM: MasterCompendium = {
  id: 'indian-economy-2026',
  subjectId: 'economics',
  badge: 'Indian Economy · Plans, Budget 2026-27 & RBI',
  title: 'Indian Economy & Development Schemes Master Compendium',
  hindiTitle: 'भारतीय अर्थव्यवस्था, बजट 2026-27 एवं कल्याणकारी योजनाएं',
  subtitle:
    'Pre-Independence Plans, 12 Five-Year Plans, NITI Aayog, National Income, Poverty Committees, PLFS, 17 SDGs, Budget 2026-27 (Union + UP), RBI MPC Tools & 25+ Schemes.',
  sourceNote:
    'UP TGT/PRT Indian Economy Revision Guide + PRS State Budget Analysis 2026-27 + RBI Monetary Policy & Union Budget 2026-27.',
  mcqFilterSubject: 'Economics',
  sections: [
    {
      id: 'econ-plans-niti',
      title: 'Section 1: Planning History, All 12 Five-Year Plans & NITI Aayog',
      hindiTitle: 'आर्थिक नियोजन, सभी 12 पंचवर्षीय योजनाएं एवं नीति आयोग',
      tables: [
        {
          title: 'Pre-Independence Plans & Planning Bodies',
          headers: ['Plan / Body', 'Year & Author', 'Core Focus'],
          rows: [
            ['Visvesvaraya Plan', '1934 (M. Visvesvaraya)', 'Planned Economy for India; 10-year industrialisation roadmap.'],
            ['National Planning Committee', '1938 (Chaired by J.L. Nehru)', 'Congress national planning framework.'],
            ['Bombay Plan', '1944–45 (8 Industrialists)', 'State + private investment for rapid industrialisation.'],
            ['Gandhian / People’s / Sarvodaya', '1944 S.N. Agarwal / 1945 M.N. Roy / 1950 JP Narayan', 'Village cottage industry / agriculture & basic needs / Gandhian decentralisation.'],
            ['Planning Commission & NDC', '15 Mar 1950 / 6 Aug 1952', 'Chaired by PM; executive resolution bodies for five-year planning.'],
          ],
        },
        {
          title: 'All 12 Five-Year Plans + Plan Holidays',
          headers: ['Plan & Period', 'Model / Theme', 'Target vs Achieved'],
          rows: [
            ['1st (1951–56)', 'Harrod–Domar; agriculture, irrigation, community dev', '2.1% → 3.6%'],
            ['2nd (1956–61)', 'P.C. Mahalanobis; heavy/basic industries, PSUs', '4.5% → 4.2%'],
            ['3rd (1961–66)', 'Self-reliance (Gadgil/balancement); wars/drought hit', '5.6% → 2.4%'],
            ['Plan Holidays (1966–69)', '3 Annual Plans; Green Revolution foundations', '—'],
            ['4th (1969–74) & 5th (1974–78)', '4th: Gadgil stability; 5th: Garibi Hatao (D.P. Dhar, ended 1978)', '4th: 5.7→3.3% | 5th: 4.4→4.8%'],
            ['Rolling Plan (1978–80)', 'Annual rolling framework (Janata Govt)', '—'],
            ['6th (1980–85) & 7th (1985–90)', '6th: Poverty/tech; 7th: Food, Work & Productivity', '6th: 5.2→5.7% | 7th: 5.0→6.0%'],
            ['Annual Plans (1990–92)', 'BoP crisis → 1991 LPG Reforms (P.V. Narasimha Rao & Dr Manmohan Singh)', '—'],
            ['8th (1992–97) & 9th (1997–02)', '8th: Indicative planning/Human Dev; 9th: Social justice', '8th: 5.6→6.8% | 9th: 6.5→5.4%'],
            ['10th (2002–07) & 11th (2007–12)', '10th: Monitorable targets; 11th: Faster & more inclusive growth', '10th: 8.0→7.6% | 11th: 9.0→7.9%'],
            ['12th (2012–17)', 'Faster, More Inclusive and Sustainable Growth', '8.0% → ~6.8%'],
          ],
        },
      ],
      bullets: [
        'NITI Aayog (1 January 2015): Replaced Planning Commission via Cabinet resolution; policy think tank based on Cooperative & Competitive Federalism (NO fund allocation role).',
        'Initiatives: Aspirational Districts Programme (2018, 112 districts, 5 themes), Aspirational Blocks Programme (2023), National MPI, SDG India Index.',
      ],
    },
    {
      id: 'econ-ni-poverty-sdg',
      title: 'Section 2: National Income, Poverty Committees, PLFS & 17 SDGs',
      hindiTitle: 'राष्ट्रीय आय, गरीबी समितियाँ, बेरोजगारी व सतत विकास लक्ष्य (SDGs)',
      tables: [
        {
          title: 'National Income Formulas & Measurement History',
          headers: ['Formula / Metric', 'Definition & Historical Cue'],
          rows: [
            ['GNP & NNP', 'GNP = GDP + NFIA; NDP = GDP − Depreciation; National Income (trad.) = NNP at FC = NNP at MP − Net Indirect Taxes.'],
            ['GDP Deflator', '(Nominal GDP ÷ Real GDP) × 100. Real GDP removes inflation via constant base-year prices.'],
            ['Three Methods', 'Value Added (Σ GVA), Income (factor incomes, exclude transfers), Expenditure (C + I + G + X − M).'],
            ['Milestones', 'Dadabhai Naoroji (Drain of Wealth); V.K.R.V. Rao (1st scientific estimate 1931–32); National Income Committee 1949 (Mahalanobis); CSO+NSSO merged into NSO (MoSPI).'],
          ],
        },
        {
          title: 'Poverty Committees (Chronology: A-L-T-R) & NITI National MPI',
          headers: ['Committee / Indicator', 'Year & Key Rule'],
          rows: [
            ['Alagh Task Force', '1979: Calorie norm (Rural 2400 kcal, Urban 2100 kcal).'],
            ['Lakdawala Expert Group', '1993: State-specific lines using CPI-AL and CPI-IW.'],
            ['Tendulkar Committee', '2009: Ended calorie anchor; added health/education in uniform poverty line basket.'],
            ['Rangarajan Committee', '2014: Separate normative food + non-food basket; higher poverty threshold.'],
            ['NITI National MPI', '3 Dimensions (Health 3, Education 2, Standard of Living 7 = 12 indicators); UP recorded massive absolute MPI poverty drop.'],
            ['PLFS Concepts', 'Usual Status (365 days), Current Weekly Status / CWS (7 days); Phillips Curve shows short-run inverse inflation-unemployment trade-off.'],
          ],
        },
      ],
      bullets: [
        'Brundtland Report ("Our Common Future", 1987) defined Sustainable Development. 17 SDGs (Agenda 2030): 1 No Poverty, 2 Zero Hunger, 3 Health, 4 Quality Education, 5 Gender Equality, 6 Clean Water, 7 Clean Energy, 8 Decent Work, 9 Industry/Innovation, 10 Reduced Inequalities, 11 Sustainable Cities, 12 Responsible Consumption, 13 Climate Action, 14 Life Below Water, 15 Life on Land, 16 Peace/Institutions, 17 Partnerships.',
        'India Net-Zero Target: 2070 (COP26 Panchamrit: 500 GW non-fossil, 50% RE capacity, 1B tonne CO₂ cut, 45% carbon intensity cut vs 2005 by 2030).',
      ],
    },
    {
      id: 'econ-budget-rbi',
      title: 'Section 3: Union & UP Budget 2026–27, Deficit Formulas, RBI & Banking',
      hindiTitle: 'बजट 2026–27 (केंद्र + यूपी), घाटे के सूत्र, आरबीआई व बैंकिंग',
      tables: [
        {
          title: 'Union Budget 2026–27 vs Uttar Pradesh Budget 2026–27 (BE)',
          headers: ['Indicator', 'Union Budget 2026–27 (BE)', 'Uttar Pradesh Budget 2026–27 (BE)'],
          rows: [
            ['Total Budget Size', 'Approx. ₹53.5 lakh crore (Nirmala Sitharaman 9th Budget, 1 Feb 2026 Sunday)', '₹9,12,696.35 crore (excl. debt repayment ₹8,50,901 cr; PRS)'],
            ['Fiscal Deficit', '4.3% of GDP (Debt-to-GDP 55.6%)', '₹1,18,481 crore (3.0% of GSDP)'],
            ['Revenue Balance', 'Revenue Deficit ~1.5% of GDP', 'Revenue Surplus ₹64,458 crore (1.6% of GSDP)'],
            ['Primary Deficit', '0.7% of GDP', '₹49,560 crore (1.2% of GSDP)'],
            ['Capex / Outlay', 'Capex ~₹12.2 lakh crore (4.4% GDP)', 'Capital Exp ₹2,48,225.80 cr; Capital Outlay ₹1,77,744.12 cr'],
          ],
        },
        {
          title: 'Constitutional Budget Articles, Deficits, RBI & Banking Benchmarks',
          headers: ['Concept', 'Exact Provision / Formula / Fact'],
          rows: [
            ['Budget Articles', 'Art. 112 (Annual Financial Statement), Art. 110 (Money Bill), Art. 266 (Consolidated Fund), Art. 267 (Contingency Fund), Art. 279A (GST Council via 101st Amd). FRBM Act = 2003.'],
            ['Deficit Formulas', 'RD = Rev Exp − Rev Rec | Effective RD = RD − Capital Asset Grants | FD = Total Exp − (Rev Rec + Non-debt Cap Rec) | Primary Deficit = FD − Interest Payments.'],
            ['RBI & MPC', 'Hilton Young Comm → RBI Act 1934 → 1 Apr 1935 ops → 1 Jan 1949 nationalised. MPC: 6 members (3 RBI + 3 Govt), Governor casting vote, inflation target 4% ± 2%.'],
            ['Monetary Tools', 'To fight inflation: raise Repo/SDF/MSF/CRR/SLR or RBI sells G-secs (OMO). SDF = uncollateralised LAF corridor floor. Dec 2026 Repo = 6.00% (SDF 5.75%, MSF 6.25%).'],
            ['Banking Institutions', 'PSBs nationalised 1969 (14) & 1980 (6); RRBs 1975; NABARD 12 Jul 1982 (B. Sivaraman Comm); SIDBI 1990 (HQ Lucknow); NPA = 90 days overdue; PSL target = 40% ANBC; UPI = 2016; CBDC = 2022.'],
          ],
        },
      ],
    },
    {
      id: 'econ-schemes',
      title: 'Section 4: Master Welfare Schemes Table (National + Uttar Pradesh)',
      hindiTitle: 'प्रमुख केंद्रीय एवं उत्तर प्रदेश कल्याणकारी योजनाएं',
      tables: [
        {
          title: '21+ High-Frequency Exam Schemes',
          headers: ['Scheme', 'Launch / Origin', 'Core Provision & Exam Anchor'],
          rows: [
            ['PMJDY / MUDRA / Stand-Up', '2014 / 2015 / 2016', 'Financial inclusion (28 Aug 2014); Micro credit Shishu-Kishor-Tarun-Tarun Plus; SC/ST/Women greenfield enterprise loans.'],
            ['PMJJBY / PMSBY / APY', '2015', 'JJBY = Life cover; PMSBY = Accident cover; APY = ₹1,000–5,000/mo pension after age 60.'],
            ['PM Ujjwala Yojana (PMUY)', '1 May 2016 (Ballia, UP)', 'Clean LPG connection to eligible adult women in poor households.'],
            ['PM-KISAN & PMFBY', '24 Feb 2019 (Gorakhpur) / 2016', '₹6,000/yr in 3 instalments income support / Crop insurance.'],
            ['PM Vishwakarma', '2023 (MoMSME)', '18 traditional artisan trades; ID, training, toolkit & collateral-free credit.'],
            ['MGNREGA / PMAY / JJM', 'Act 2005 (2006) / 2015–16 / 2019', '100 days rural wage work (Budget 2026-27 VB-G RAM G update) / Pucca house / Functional tap water.'],
            ['Ayushman Bharat PM-JAY & PM POSHAN', '2018 / 2021', '₹5 lakh/family health cover / Hot cooked school meal (renamed Mid-Day Meal).'],
            ['BBBP & Sukanya Samriddhi', '2015', 'BBBP = awareness/CSR (not direct cash); Sukanya = girl child savings scheme.'],
            ['UP Schemes (ODOP, Kanya Sumangala, CM-YUVA)', '2018 / 2019 / 2024', 'ODOP (18), Kanya Sumangala (staged cash for girl education), Abhyudaya (2021 free coaching), CM-YUVA (2024 interest-free youth enterprise loan).'],
          ],
        },
      ],
    },
  ],
  mnemonics: [
    { topic: 'Poverty Committees Chronology', mnemonic: 'A-L-T-R (1979–93–09–14)', recall: 'Alagh (1979) → Lakdawala (1993) → Tendulkar (2009) → Rangarajan (2014)' },
    { topic: 'Five-Year Plan Models', mnemonic: 'Ha-Ma-Ga-In', recall: '1st Harrod-Domar, 2nd Mahalanobis, 4th Gadgil, 8th Indicative' },
    { topic: 'RBI Tool Direction', mnemonic: 'Rates/Reserves UP + OMO Sell = Anti-Inflation', recall: 'Sucks liquidity from banks to cool prices; reverse during slowdown.' },
    { topic: 'UP Launch Cities', mnemonic: 'Ballia = Ujjwala (2016) · Gorakhpur = PM-KISAN (2019)', recall: 'Two flagship central schemes launched in Uttar Pradesh.' },
  ],
  confusingPairs: [
    { pair: 'Fiscal Deficit vs Primary Deficit', distinction: 'FD = total borrowing need; Primary = FD minus interest payments', trap: 'If interest = FD, primary deficit becomes zero.' },
    { pair: 'CRR vs SLR', distinction: 'CRR kept as cash with RBI; SLR kept in liquid assets by bank itself', trap: 'Banks earn zero return on CRR.' },
    { pair: 'PMJJBY vs PMSBY', distinction: 'JJBY = Life Insurance; PMSBY = Accident Insurance', trap: 'Do not invert life vs accident.' },
    { pair: 'SDF vs Reverse Repo', distinction: 'SDF needs NO collateral (corridor floor); Reverse Repo uses G-sec collateral', trap: 'Introduced to replace fixed reverse repo as LAF floor.' },
    { pair: 'BBBP vs Kanya Sumangala', distinction: 'BBBP is awareness/intervention (no cash); Kanya Sumangala is UP staged cash aid', trap: 'Frequently tested trap in UP teaching exams.' },
  ],
  rapidChecklist: [
    'All 12 Plan periods + Holidays (1966–69, 1978–80 Rolling, 1990–92) & NITI Aayog (1 Jan 2015).',
    'GDP, GNP (= GDP + NFIA), NNP at FC, GDP Deflator & RD/ERD/FD/PD formulas.',
    'Union Budget 2026-27 (4.3% FD, ₹53.5L cr, ₹12.2L cr Capex) vs UP Budget (₹9,12,696.35 cr, 3.0% FD).',
    'RBI 1935/1949, 6-member MPC (4±2%), CRR/SLR/SDF/OMO, NABARD (1982), SIDBI (1990 Lucknow), PSL 40%.',
  ],
};

export const SCIENCE_ENV_COMPENDIUM: MasterCompendium = {
  id: 'science-environment-2026',
  subjectId: 'science',
  badge: 'General Science, Health & Environment (Oct 2026 Ramsar)',
  title: 'General Science, Human Health & Environment-Ecology Compendium',
  hindiTitle: 'सामान्य विज्ञान, मानव स्वास्थ्य एवं पर्यावरण-पारिस्थितिकी संग्रह',
  subtitle:
    'Physics Units/Optics/Sound, Chemistry Formulas & Alloys, Cell & Hormones, Complete Vitamins B1–B12/ADEK & Diseases, Env Laws 1971–2026, COP28–32 & All 14 UP Ramsar Wetlands.',
  sourceNote:
    'UP TGT/PRT Science & Environment Revision Guide + NCERT Classes 6–10 + PIB 15 Oct 2026 (14 UP Ramsar sites) + UNFCCC COP31.',
  mcqFilterSubject: 'Science',
  sections: [
    {
      id: 'sci-physics-chem',
      title: 'Section 1: Everyday Physics & Chemistry Master Tables',
      hindiTitle: 'दैनिक भौतिकी एवं रसायन विज्ञान: यंत्र, प्रकाशिकी, सूत्र और मिश्रधातु',
      tables: [
        {
          title: 'Key Scientific Instruments, Light & Electricity',
          headers: ['Topic / Instrument', 'Measurement / Principle & Trap'],
          rows: [
            ['Barometer / Hygrometer / Anemometer', 'Atmospheric pressure / Humidity / Wind speed.'],
            ['Lactometer / Sphygmomanometer', 'Milk relative density (not direct fat!) / Blood pressure (mm Hg).'],
            ['Light Year & Parsec', 'Astronomical DISTANCE (not time!); 1 parsec ≈ 3.26 light years.'],
            ['Ammeter vs Voltmeter', 'Ammeter (series, measures current in Ampere); Voltmeter (parallel, measures potential difference in Volt).'],
            ['Mirrors & Lenses', 'Concave mirror (shaving/headlights); Convex mirror (rear-view wide field). Myopia = concave lens; Hypermetropia = convex lens.'],
            ['Optics Phenomena', 'TIR (optical fibre, diamond sparkle); Dispersion (violet bends most, red least); Scattering (blue sky); Water max density = 4°C; Escape velocity = 11.2 km/s.'],
            ['Sound, Fuse & Nuclear', 'Sound = longitudinal mechanical (needs medium, echo min ~17 m / 0.1 s); Fuse = live wire series; Ohm V = IR; Sun = nuclear fusion; Power plants = fission.'],
          ],
        },
        {
          title: 'Common Chemical Formulas, Acids, Alloys & Polymers',
          headers: ['Common Name / Material', 'Chemical Formula / Composition'],
          rows: [
            ['Baking Soda / Washing Soda', 'NaHCO₃ (Sodium hydrogen carbonate) / Na₂CO₃·10H₂O'],
            ['Bleaching Powder / PoP / Gypsum', 'CaOCl₂ / Plaster of Paris: CaSO₄·½H₂O / Gypsum: CaSO₄·2H₂O'],
            ['Quicklime / Slaked Lime', 'CaO / Ca(OH)₂'],
            ['Dry Ice / Laughing Gas / Marsh Gas', 'Solid CO₂ / N₂O (Nitrous oxide) / CH₄ (Methane); Vinegar = CH₃COOH'],
            ['Natural Acids', 'Citric (lemon), Acetic (vinegar), Lactic (curd), Tartaric (tamarind), Oxalic (spinach), Formic (ant sting).'],
            ['pH Benchmarks', 'Blood 7.35–7.45; Gastric 1.5–3.5; Milk 6.5–6.8; Acid rain < 5.6.'],
            ['Alloys & Ores', 'Brass (Cu+Zn), Bronze (Cu+Sn), Solder (Pb+Sn), Stainless steel (Fe+Cr+Ni), Galvanization (Zn coating); Bauxite (Al), Haematite/Magnetite (Fe), Copper pyrites (Cu).'],
            ['Carbon & Polymers', 'Diamond (hard insulator), Graphite (soft conductor), Fullerene; PVC (pipes), Teflon (PTFE non-stick), Bakelite (switches thermoset), Vulcanization (rubber + sulphur).'],
          ],
        },
      ],
    },
    {
      id: 'sci-bio-health',
      title: 'Section 2: Cell Biology, Complete Vitamins, Enzymes, Hormones & Diseases',
      hindiTitle: 'जीव विज्ञान, संपूर्ण विटामिन (A–K), एंजाइम, हार्मोन एवं प्रमुख रोग',
      tables: [
        {
          title: 'Complete Vitamins & Essential Minerals',
          headers: ['Vitamin / Mineral', 'Chemical Name / Role & Deficiency'],
          rows: [
            ['Vitamin A (Fat-soluble)', 'Retinol — Night blindness, xerophthalmia (carrots, liver, dairy).'],
            ['B1, B2, B3', 'B1 Thiamine (Beriberi) · B2 Riboflavin (Cheilosis) · B3 Niacin (Pellagra).'],
            ['B5, B6, B7', 'B5 Pantothenic acid · B6 Pyridoxine (anaemia/dermatitis) · B7 Biotin (hair/skin).'],
            ['B9 & B12', 'B9 Folic acid (neural tube defects, megaloblastic anaemia) · B12 Cobalamin (pernicious anaemia).'],
            ['Vitamin C, D, E, K', 'C Ascorbic acid (Scurvy) · D Calciferol (Rickets/Osteomalacia) · E Tocopherol · K Phylloquinone (Blood clotting!).'],
            ['Minerals', 'Iron (Hb/anaemia), Iodine (Goitre), Calcium/Phosphorus (bones), Potassium/Sodium (nerve/heart), Fluoride (excess = fluorosis).'],
          ],
        },
        {
          title: 'Cell Organelles, Digestive Enzymes, Endocrine Glands & Diseases',
          headers: ['Category', 'Key Organelles / Enzymes / Pathogens & Vectors'],
          rows: [
            ['Cell & Plant Transport', 'Mitochondria (ATP powerhouse), Ribosome (protein), Lysosome (suicidal bag), Chloroplast (photosynthesis). Xylem = water; Phloem = food; Ethylene = fruit ripening.'],
            ['Digestive Enzymes', 'Ptyalin (mouth starch), Pepsin (stomach protein), Infant Rennin (milk casein — NOT renal renin!), Trypsin/Lipase (pancreas), Maltase/Lactase/Sucrase (small intestine).'],
            ['Endocrine Hormones', 'Pituitary (GH, Oxytocin/ADH store), Thyroid (Thyroxine), Parathyroid (↑Ca), Adrenal (Adrenaline), Pancreas (Beta = Insulin, Alpha = Glucagon), Pineal (Melatonin).'],
            ['Bacterial Diseases', 'TB (Mycobacterium, BCG), Typhoid (Salmonella Typhi, Widal supportive), Cholera (Vibrio, ORS), Tetanus, Diphtheria, Leprosy, Plague (rat flea).'],
            ['Viral Diseases', 'Dengue & Chikungunya (Aedes mosquito), Polio, Hepatitis A/B/C, Rabies (animal bite), Measles, HIV/AIDS (ELISA screening).'],
            ['Protozoan & Fungal', 'Malaria (Plasmodium / Female Anopheles), Kala-azar (Leishmania / Sandfly), Amoebiasis (Entamoeba), Sleeping sickness (Trypanosoma / Tsetse fly); Ringworm (fungal).'],
          ],
        },
      ],
      examAlert:
        'Rennin vs Renin Trap: Digestive enzyme "rennin" (chymosin) curdles milk casein in infants; renal "renin" is part of blood pressure regulation (RAAS). Also note antibiotics DO NOT work against viruses.',
    },
    {
      id: 'sci-env-ramsar',
      title: 'Section 3: Ecology, Biodiversity, Laws (1971–2026), COPs & UP 14 Ramsar Sites',
      hindiTitle: 'पारिस्थितिकी, पर्यावरण कानून, COP28–32 और यूपी की 14 रामसर साइट्स (Oct 2026)',
      bullets: [
        'Ecology Core: Lindeman’s 10% energy transfer law; Energy Pyramid is ALWAYS upright (numbers/biomass may invert). 4 Biodiversity Hotspots of India: Himalaya, Indo-Burma, Western Ghats–Sri Lanka, Sundaland (Nicobar).',
        'Pollution Traps: India AQI tracks 8 pollutants (PM10, PM2.5, NO₂, SO₂, CO, O₃, NH₃, Pb). Minamata = Methylmercury; Itai-itai = Cadmium; Stratospheric O₃ measured in Dobson Units (DU); Kigali Amendment phases down HFCs.',
        'COP Timeline: COP28 (2023 Dubai, 1st Global Stocktake), COP29 (2024 Baku, $300B/yr climate finance), COP30 (2025 Belém), COP31 (Nov 2026 Antalya, Türkiye), COP32 (2027 Ethiopia).',
        'UP’s 4 Tiger Reserves: Dudhwa (Lakhimpur Kheri), Pilibhit, Amangarh (Bijnor), Ranipur (Chitrakoot). (Kaziranga = Assam!).',
      ],
      tables: [
        {
          title: 'Environmental Chronology & Conventions',
          headers: ['Year', 'Law / Treaty'],
          rows: [
            ['1971 / 1972 / 1973', 'Ramsar Convention (Wetlands) · Wildlife (Protection) Act · Project Tiger & CITES'],
            ['1974 / 1980 / 1981', 'Water Act · Forest (Conservation) Act · Air Act'],
            ['1985 / 1986 / 1987', 'Vienna Convention (Ozone) · Environment Protection Act (Umbrella) · Montreal Protocol'],
            ['1992 / 1997 / 2002', 'Rio Earth Summit (UNFCCC + CBD) · Kyoto Protocol · Biological Diversity Act'],
            ['2015 / 2016 / 2021', 'Paris Agreement (well below 2°C / 1.5°C) · Kigali Amendment · COP26 Glasgow Panchamrit'],
          ],
        },
        {
          title: 'Uttar Pradesh 14 Ramsar Wetlands (Updated 15 Oct 2026 PIB)',
          headers: ['Ramsar Site', 'District / Location Cue'],
          rows: [
            ['1. Upper Ganga River (Brijghat–Narora)', 'Bulandshahr / Ganga river stretch'],
            ['2. Nawabganj Bird Sanctuary', 'Unnao (Shaheed Chandra Shekhar Azad BS)'],
            ['3. Sarsai Nawar Jheel', 'Etawah (Sarus crane habitat)'],
            ['4. Sandi / 5. Samaspur / 6. Saman / 7. Parvati Arga', 'Hardoi / Raebareli / Mainpuri / Gonda'],
            ['8. Sur Sarovar (Keetham) / 9. Haiderpur / 10. Bakhira', 'Agra / Muzaffarnagar-Bijnor / Sant Kabir Nagar'],
            ['11. Patna BS / 12. Shekha Jheel BS', 'Etah / Aligarh (2025-26 addition)'],
            ['13. Surha Tal (Jai Prakash Narayan BS)', 'Ballia (India’s 100th Ramsar milestone site)'],
            ['14. Sauj Jheel (Added Oct 2026!)', 'Mainpuri — brings UP Ramsar count to 14!'],
          ],
        },
      ],
    },
  ],
  mnemonics: [
    { topic: 'Fat-Soluble Vitamins', mnemonic: 'A-D-E-K ("Aaj Dadi Eent Khaaye")', recall: 'Only A, D, E, K are fat-soluble; B-complex & C are water-soluble.' },
    { topic: 'Greenhouse Gases', mnemonic: 'C-M-N + W-O-F', recall: 'CO₂, CH₄, N₂O + Water vapour, Ozone, Fluorinated gases.' },
    { topic: 'India’s 4 Hotspots', mnemonic: 'H-I-W-S', recall: 'Himalaya, Indo-Burma, Western Ghats–SL, Sundaland.' },
    { topic: 'B-Complex Missing Numbers', mnemonic: '1, 2, 3, 5, 6, 7, 9, 12', recall: 'Thiamine, Riboflavin, Niacin, Pantothenic, Pyridoxine, Biotin, Folate, Cobalamin.' },
  ],
  confusingPairs: [
    { pair: 'Concave vs Convex Mirror', distinction: 'Concave = converging (shaving/headlights); Convex = diverging (rear-view wide angle)', trap: 'Myopia uses concave LENS, not mirror.' },
    { pair: 'BOD vs COD', distinction: 'BOD = biological oxygen demand; COD = total chemical oxidation demand (COD ≥ BOD)', trap: 'Measured in mg/L O₂.' },
    { pair: 'Montreal vs Kyoto/Paris', distinction: 'Montreal (1987) = Ozone (ODS); Kyoto (1997)/Paris (2015) = Climate/GHGs', trap: 'Do not label Montreal as climate treaty.' },
    { pair: 'UP Ramsar Count (10 vs 14)', distinction: '15 Oct 2026 PIB confirmed 14 Ramsar sites in UP (latest: Sauj Jheel Mainpuri)', trap: 'Older notes stop at 10; always pick 14 for 2026 exams.' },
    { pair: 'In-situ vs Ex-situ', distinction: 'In-situ = National Park/Biosphere Reserve; Ex-situ = Zoo/Seed Bank/Botanical Garden', trap: 'Conservation inside vs outside natural habitat.' },
  ],
  rapidChecklist: [
    'Vitamins A–K chemical names + diseases & Vector chart (Anopheles, Aedes, Sandfly, Tsetse).',
    'Formulas: V=IR, F=ma, NaHCO₃ (Baking), Na₂CO₃·10H₂O (Washing), CaSO₄·½H₂O (PoP).',
    'Laws: 1972 Wildlife, 1973 Tiger, 1974 Water, 1981 Air, 1986 EPA, 1987 Montreal, 2015 Paris.',
    'UP 4 Tiger Reserves (Dudhwa, Pilibhit, Amangarh, Ranipur) & 14 Ramsar sites (Oct 2026).',
  ],
};
