export interface GrammarTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface GrammarChapter {
  id: string;
  number: string;
  title: string;
  hindiTitle: string;
  summary: string;
  englishRuleBox?: { title: string; points: string[] };
  hindiRuleBox?: { title: string; points: string[] };
  gyaniUlluTip?: string;
  tables: GrammarTable[];
  tryItExercises: { prompt: string; answer: string }[];
}

export interface GrammarRevisionQuestion {
  id: string;
  test: 'A' | 'B';
  question: string;
  answer: string;
  explanation: string;
}

export const GRAMMAR_WORKBOOK_DATA = {
  title: 'My Grammar Book: English ↔ हिन्दी व्याकरण',
  subtitle: 'Side-by-Side Bilingual Foundation Guide with Gyani Ullu',
  welcomeBigPicture: [
    { group: 'Letters · वर्ण', items: ['26 English Letters (5 Vowels + 21 Consonants)', '11 स्वर + 33 व्यंजन (+ अं, अः अयोगवाह)'] },
    { group: 'Words · शब्द', items: ['8 Word Kinds · आठ पद (4 विकारी + 4 अविकारी)', 'Gender · Number · Case (लिंग · वचन · कारक)'] },
    { group: 'Sentences · वाक्य', items: ['Kinds · Word Order (SVO ↔ SOV) · Questions & No · Punctuation', 'Tenses · काल (Past, Present, Future + Helping Verbs)'] },
    { group: 'Word Treasure · शब्द-भंडार', items: ['Opposites · विलोम', 'Synonyms · पर्यायवाची', 'Idioms · मुहावरे', 'Prefix · Suffix (उपसर्ग · प्रत्यय)'] }
  ],
  chapters: [
    {
      id: 'gram-ch1-letters',
      number: 'Chapter 1',
      title: 'Letters & Sounds: English Alphabet & Hindi Varnamala',
      hindiTitle: 'अध्याय 1: अक्षर और ध्वनियाँ (अंग्रेजी वर्णमाला एवं हिन्दी वर्णमाला)',
      summary: 'English has 26 letters (5 vowels A, E, I, O, U + 21 consonants; Y acts as semivowel in my/gym). Hindi Varnamala has 11 Swar (vowels) + 33 Vyanjan (consonants), read left-to-right hanging from Shirorekha (शिरोरेखा), with no capital/small letters.',
      englishRuleBox: {
        title: 'Capital & Small Letters (English)',
        points: [
          '26 letters = 5 Vowels (A, E, I, O, U) + 21 Consonants.',
          'Use Capital letters for the first word of a sentence, proper names (Ravi, Delhi), and the pronoun I.'
        ]
      },
      hindiRuleBox: {
        title: 'हिन्दी वर्णमाला एवं मात्राएँ',
        points: [
          '11 स्वर (अ, आ, इ, ई, उ, ऊ, ऋ, ए, ऐ, ओ, औ) + 2 अयोगवाह (अं, अः)।',
          '33 व्यंजन = 25 स्पर्श (क से म) + 4 अंतःस्थ (य, र, ल, व) + 4 ऊष्म (श, ष, स, ह); संयुक्त व्यंजन: क्ष, त्र, ज्ञ, श्र।',
          'हिन्दी में बड़े-छोटे अक्षर नहीं होते और हर अक्षर शिरोरेखा से लटकता है।'
        ]
      },
      gyaniUlluTip: 'The letter Y is a consonant in "yes" but sounds like a vowel in "my" and "gym".',
      tables: [
        {
          title: 'Hindi Vyanjan Varga & Vowel Signs (मात्राएँ)',
          headers: ['Group', 'Characters', 'Note'],
          rows: [
            ['क-वर्ग / च-वर्ग', 'क ख ग घ ङ | च छ ज झ ञ', 'Guttural & Palatal stops'],
            ['ट-वर्ग / त-वर्ग / प-वर्ग', 'ट ठ ड ढ ण | त थ द ध न | प फ ब भ म', 'Retroflex, Dental & Labial stops'],
            ['अंतःस्थ / ऊष्म / संयुक्त', 'य र ल व | श ष स ह | क्ष त्र ज्ञ श्र', 'Semivowels, Sibilants, Conjuncts'],
            ['मात्राएँ (क के साथ)', 'का, कि, की, कु, कू, के, कै, को, कौ', 'आ(ा), इ(ि), ई(ी), उ(ु), ऊ(ू), ए(े), ऐ(ै), ओ(ो), औ(ौ)']
          ]
        }
      ],
      tryItExercises: [
        { prompt: 'Count the vowels in ELEPHANT and UMBRELLA.', answer: 'ELEPHANT: 3 (E, E, A); UMBRELLA: 3 (U, E, A)' },
        { prompt: 'Put in ABC order: cat, apple, bat', answer: 'apple, bat, cat' },
        { prompt: 'Add all मात्राएँ to म', answer: 'मा मि मी मु मू मे मै मो मौ' }
      ]
    },
    {
      id: 'gram-ch2-word-kinds',
      number: 'Chapter 2',
      title: 'The Eight Word Kinds (Parts of Speech), Articles & Detective Flowchart',
      hindiTitle: 'अध्याय 2: आठ प्रकार के पद (विकारी-अविकारी) एवं Articles',
      summary: 'English has 8 parts of speech (+ articles a, an, the) and Hindi has 8 पद twins: first 4 are विकारी (change form: लड़का→लड़के) and last 4 are अविकारी (never change).',
      englishRuleBox: {
        title: 'Articles: a, an, the + Sound Rule',
        points: [
          'a = before consonant sound (a dog, a university — starts with "yoo" sound).',
          'an = before vowel sound (an apple, an hour — silent h).',
          'the = specific thing both speaker and listener know (the sun, the boy who is crying).'
        ]
      },
      hindiRuleBox: {
        title: 'हिन्दी में विकारी vs अविकारी + Postposition',
        points: [
          'पहले 4 विकारी: संज्ञा (Noun), सर्वनाम (Pronoun), विशेषण (Adjective), क्रिया (Verb).',
          'आख़िरी 4 अविकारी: क्रियाविशेषण (Adverb), संबंधबोधक/परसर्ग (Preposition), समुच्चयबोधक (Conjunction), विस्मयादिबोधक (Interjection).',
          'English PREposition goes BEFORE noun (in the box); Hindi POSTposition goes AFTER noun (डिब्बे में).'
        ]
      },
      gyaniUlluTip: 'Remember the 8 Word Kinds order: "Nice Pandas Always Visit A Pretty Cool Island" (Noun, Pronoun, Adjective, Verb, Adverb, Preposition, Conjunction, Interjection). Always use "आप" for teachers and elders!',
      tables: [
        {
          title: 'The 8 Word Kinds: English ↔ हिन्दी Twin Table',
          headers: ['English Word Kind', 'हिन्दी पद (प्रकार)', 'Example Pair'],
          rows: [
            ['Noun', 'संज्ञा (विकारी)', 'boy = लड़का (Common, Proper, Collective, Abstract, Material)'],
            ['Pronoun', 'सर्वनाम (विकारी)', 'I/we (मैं/हम), you (तू/तुम/आप), he/she/they (वह/वे)'],
            ['Adjective', 'विशेषण (विकारी)', 'tall = लंबा (Degrees: tall / taller / tallest; लंबा / अधिक लंबा / सबसे लंबा)'],
            ['Verb', 'क्रिया (विकारी)', 'eat→ate (खाना→खाया), go→went (जाना→गया)'],
            ['Adverb', 'क्रियाविशेषण (अविकारी)', 'slowly = धीरे, outside = बाहर (Manner, Time, Place, Frequency, Degree)'],
            ['Preposition', 'संबंधबोधक / परसर्ग (अविकारी)', 'in = में, on = पर, under = के नीचे, near = के पास'],
            ['Conjunction', 'समुच्चयबोधक (अविकारी)', 'and (और), but (लेकिन), or (या), because (क्योंकि), so (इसलिए)'],
            ['Interjection', 'विस्मयादिबोधक (अविकारी)', 'Hurray!/Wow! (शाबाश!/वाह!), Ouch! (आह!), Alas! (हाय!)']
          ]
        },
        {
          title: 'Word Detective Flowchart (Top-to-Bottom Diagnostic)',
          headers: ['Ask This Question', 'If Yes → Word Kind'],
          rows: [
            ['1. Is it a name of a person, place or thing?', 'NOUN · संज्ञा'],
            ['2. Does it take a noun’s place?', 'PRONOUN · सर्वनाम'],
            ['3. Does it describe a noun?', 'ADJECTIVE · विशेषण'],
            ['4. Is it an action or is/am/are?', 'VERB · क्रिया'],
            ['5. Does it tell how / when / where?', 'ADVERB · क्रियाविशेषण'],
            ['6. Does it show where something is?', 'PREPOSITION · संबंधबोधक'],
            ['7. Does it join words or clauses?', 'CONJUNCTION · समुच्चयबोधक'],
            ['8. Is it a sudden feeling word?', 'INTERJECTION · विस्मयादिबोधक']
          ]
        }
      ],
      tryItExercises: [
        { prompt: 'Fill articles: ___ apple, ___ umbrella, ___ banana, ___ university, ___ hour', answer: 'an apple, an umbrella, a banana, a university, an hour' },
        { prompt: 'Use Word Detective Flowchart: happily, under, Wow!, blue', answer: 'happily = Adverb, under = Preposition, Wow! = Interjection, blue = Adjective' }
      ]
    },
    {
      id: 'gram-ch3-gender-number-case',
      number: 'Chapter 3',
      title: 'Gender, Number & Case (लिंग, वचन और कारक)',
      hindiTitle: 'अध्याय 3: लिंग, वचन (एकवचन-बहुवचन) एवं 8 कारक चिह्न',
      summary: 'In Hindi, even inanimate nouns have gender (पंखा/पेड़/चाँद = पुल्लिंग; मेज़/किताब/नदी/हवा = स्त्रीलिंग), and verbs/adjectives change accordingly. Hindi nouns take postpositional case markers (कारक विभक्तियाँ).',
      gyaniUlluTip: 'का, के, की work like adjectives: they match the THING OWNED, not the owner! (राम का बेटा, राम के बेटे, राम की बेटी).',
      tables: [
        {
          title: 'Singular → Plural Rules (English & Hindi)',
          headers: ['Rule', 'Examples'],
          rows: [
            ['English: -s / -es (after s,x,ch,sh) / consonant+y→ies / f,fe→ves', 'cat→cats, box→boxes, baby→babies, leaf→leaves, child→children, mouse→mice, tooth→teeth'],
            ['हिन्दी: आ→ए | ई→इयाँ | -एँ जोड़ो', 'लड़का→लड़के, कमरा→कमरे | लड़की→लड़कियाँ, रोटी→रोटियाँ | किताब→किताबें, रात→रातें']
          ]
        },
        {
          title: 'Hindi 8 Karaks (कारक एवं विभक्ति)',
          headers: ['कारक', 'Helper', 'English Role & Example'],
          rows: [
            ['कर्ता / कर्म', 'ने / को', 'Subject who did it (राम ने आम खाया) / Object (माँ बच्चे को बुलाती है)'],
            ['करण / संप्रदान', 'से / के लिए', 'Tool/instrument (कलम से लिखना) / For whom (तुम्हारे लिए उपहार)'],
            ['अपादान / संबंध', 'से (अलग) / का, के, की', 'Separation (पेड़ से पत्ते गिरे) / Possession (राम की किताब)'],
            ['अधिकरण / संबोधन', 'में, पर / हे, अरे', 'Location (कमरे में बच्चे) / Calling out (अरे भाई!)']
          ]
        }
      ],
      tryItExercises: [
        { prompt: 'Opposite gender: horse, nephew, बेटा, शेर & gender of किताब', answer: 'mare, niece, बेटी, शेरनी; किताब = स्त्रीलिंग' },
        { prompt: 'Which कारक is से in "चाकू से सेब काटा"?', answer: 'करण कारक (with/by a tool)' }
      ]
    },
    {
      id: 'gram-ch4-sentences',
      number: 'Chapter 4',
      title: 'Sentences, SVO ↔ SOV Word Order, Questions & Punctuation',
      hindiTitle: 'अध्याय 4: वाक्य भेद, शब्द-क्रम (SVO ↔ SOV), प्रश्न-निषेध व विराम चिह्न',
      summary: 'English follows Subject–Verb–Object (SVO: Ram eats an apple), while Hindi follows Subject–Object–Verb (SOV: राम सेब खाता है). Hindi sentences end with पूर्ण विराम (।).',
      gyaniUlluTip: 'Hindi has three "not" words: नहीं (ordinary), न (formal/poetic), and मत (imperative orders like "दौड़ो मत!").',
      tables: [
        {
          title: 'Five Sentence Kinds & Punctuation Marks',
          headers: ['Kind / Mark', 'English', 'हिन्दी'],
          rows: [
            ['Statement · विधानवाचक', 'Ravi plays.', 'रवि खेलता है।'],
            ['Question · प्रश्नवाचक', 'Does Ravi play?', 'क्या रवि खेलता है?'],
            ['Command · आज्ञावाचक', 'Please sit down.', 'कृपया बैठ जाओ।'],
            ['Exclamation · विस्मयादिबोधक', 'What a lovely day!', 'कितना सुंदर दिन है!'],
            ['Wish · इच्छावाचक', 'May you be happy.', 'तुम सदा सुखी रहो।'],
            ['Punctuation (. । , ? ! ’ “ ” ;)', 'Full stop, Comma, Question, Exclamation, Apostrophe, Quotes, Semicolon', 'पूर्ण विराम (।), अल्पविराम (,), प्रश्नवाचक (?), विस्मयादिबोधक (!), ऊर्ध्व अल्पविराम (’), उद्धरण (“ ”), अर्धविराम (;)']
          ]
        }
      ],
      tryItExercises: [
        { prompt: 'Convert to Hindi SOV word order: Sita / drinks / milk & Ravi reads a book.', answer: 'सीता दूध पीती है। | रवि किताब पढ़ता है।' },
        { prompt: 'Convert to Question: He plays football.', answer: 'Does he play football?' }
      ]
    },
    {
      id: 'gram-ch5-tenses',
      number: 'Chapter 5',
      title: 'Tenses (काल), Helping Verbs & Time Clue Words',
      hindiTitle: 'अध्याय 5: काल (भूत, वर्तमान, भविष्यत्), सहायक क्रिया व काल के संकेत',
      summary: 'English counts 12 tenses (3 times × 4 forms); Hindi groups them into 3 काल (भूतकाल, वर्तमानकाल, भविष्यत्काल) where helping verbs follow gender and number (था/थी/थे).',
      gyaniUlluTip: 'In Hindi "कल" means BOTH yesterday and tomorrow! Always check the verb ending to tell which one ("कल मैं खेला" = past vs "कल मैं खेलूँगा" = future).',
      tables: [
        {
          title: 'Tense Aspect Matrix (Past · Now · Future)',
          headers: ['Aspect', 'Past · भूत', 'Now · वर्तमान', 'Future · भविष्यत्'],
          rows: [
            ['Simple', 'Ram played cricket (राम ने क्रिकेट खेला)', 'Ram plays cricket (राम क्रिकेट खेलता है)', 'Ram will play cricket (राम क्रिकेट खेलेगा)'],
            ['Continuous (Doing)', 'Ram was playing (राम खेल रहा था)', 'Ram is playing (राम खेल रहा है)', 'Ram will be playing (राम खेल रहा होगा)'],
            ['Perfect (Finished)', 'Ram had played (राम ने खेला था)', 'Ram has played (राम ने खेला है)', 'Ram will have played (राम खेल चुका होगा)']
          ]
        }
      ],
      tryItExercises: [
        { prompt: 'Make past: "We are late." & identify tense of "कल मैं स्कूल गया।"', answer: 'We were late. | भूतकाल (Past, since गया = went)' }
      ]
    },
    {
      id: 'gram-ch6-word-treasure',
      number: 'Chapter 6',
      title: 'Word Treasure: Opposites, Synonyms, Idioms & Word Families',
      hindiTitle: 'अध्याय 6: शब्द-भंडार (विलोम, पर्यायवाची, मुहावरे, उपसर्ग-प्रत्यय)',
      summary: 'Build rich bilingual vocabulary across 12 opposite pairs, key synonym sets, figurative English↔Hindi idiom twins, and prefix/suffix morphology.',
      gyaniUlluTip: 'Idioms are never literal! If it is "raining cats and dogs", no animals fall from the sky — it means मूसलाधार बारिश हो रही है!',
      tables: [
        {
          title: 'Idioms & Muhavare Twins + Word Families',
          headers: ['Hindi / Concept', 'Meaning', 'English Twin / Rule'],
          rows: [
            ['बाएँ हाथ का खेल', 'Very easy', 'A piece of cake'],
            ['ईद का चाँद होना', 'Seen very rarely', 'Once in a blue moon'],
            ['आगे कुआँ पीछे खाई', 'Stuck between two problems', 'Between the devil and the deep blue sea'],
            ['नौ दो ग्यारह होना', 'Run away quickly', 'To take to one’s heels'],
            ['आँखों का तारा', 'Very dear child', 'The apple of one’s eye'],
            ['जहाँ चाह वहाँ राह', 'Determination finds path', 'Where there’s a will, there’s a way'],
            ['Prefix (उपसर्ग) / Suffix (प्रत्यय)', 'un-, re-, dis-, अ-, सु-, कु- | -ful, -less, -er, -वाला, -आई, -पन', 'unhappy, अज्ञान | teacher, बचपन, ऊँचाई']
          ]
        }
      ],
      tryItExercises: [
        { prompt: 'Translate: Let the cat out of the bag & Break the ice', answer: 'राज़ खोल देना | बातचीत शुरू करना' },
        { prompt: 'Combine words: दूध + वाला, अ + ज्ञान, ऊँचा + आई', answer: 'दूधवाला, अज्ञान, ऊँचाई' }
      ]
    }
  ] as GrammarChapter[],
  glossary: [
    { en: 'Noun', hi: 'संज्ञा', meaning: 'Name of a person, place or thing' },
    { en: 'Pronoun', hi: 'सर्वनाम', meaning: 'Takes the place of a noun' },
    { en: 'Adjective', hi: 'विशेषण', meaning: 'Describes a noun' },
    { en: 'Verb', hi: 'क्रिया', meaning: 'Action or state word' },
    { en: 'Adverb', hi: 'क्रियाविशेषण', meaning: 'Tells how, when, where' },
    { en: 'Preposition', hi: 'संबंधबोधक / परसर्ग', meaning: 'Shows position or relation' },
    { en: 'Conjunction', hi: 'समुच्चयबोधक', meaning: 'Joins words or sentences' },
    { en: 'Interjection', hi: 'विस्मयादिबोधक', meaning: 'Word of sudden feeling' },
    { en: 'Article', hi: '—', meaning: 'a, an, the (English only)' },
    { en: 'Gender', hi: 'लिंग', meaning: 'Masculine / Feminine' },
    { en: 'Number', hi: 'वचन', meaning: 'One (Singular) or Many (Plural)' },
    { en: 'Case', hi: 'कारक', meaning: 'Job of a noun in a sentence' },
    { en: 'Tense', hi: 'काल', meaning: 'Time of the action' },
    { en: 'Past · Present · Future', hi: 'भूत · वर्तमान · भविष्यत्', meaning: 'Before, now, after' },
    { en: 'Sentence', hi: 'वाक्य', meaning: 'Words making complete sense' },
    { en: 'Subject · Object', hi: 'कर्ता · कर्म', meaning: 'Who does · what gets done' },
    { en: 'Vowel / Consonant', hi: 'स्वर / व्यंजन', meaning: 'a,e,i,o,u (अ,आ,इ...) / remaining letters' },
    { en: 'Opposite / Synonym', hi: 'विलोम / पर्यायवाची', meaning: 'Opposite meaning / same meaning' },
    { en: 'Idiom', hi: 'मुहावरा', meaning: 'Phrase with special figurative meaning' },
    { en: 'Prefix · Suffix', hi: 'उपसर्ग · प्रत्यय', meaning: 'Piece before · after a word' },
    { en: 'Punctuation', hi: 'विराम चिह्न', meaning: 'Marks like . , ? ! । ;' }
  ],
  revisionTests: [
    { id: 'rev-a1', test: 'A', question: 'Find the noun: The tiger roared loudly.', answer: 'tiger', explanation: 'Animal name = Noun' },
    { id: 'rev-a2', test: 'A', question: 'Find the pronoun: She likes tea.', answer: 'She', explanation: 'Replaces a female noun' },
    { id: 'rev-a3', test: 'A', question: 'Find the adjective: I carried a heavy bag.', answer: 'heavy', explanation: 'Describes the noun bag' },
    { id: 'rev-a4', test: 'A', question: 'Write the verb: Birds fly in the sky.', answer: 'fly', explanation: 'Action word' },
    { id: 'rev-a5', test: 'A', question: 'Write the adverb: She spoke softly.', answer: 'softly', explanation: 'Tells how she spoke' },
    { id: 'rev-a6', test: 'A', question: 'Write the preposition: The book is under the bed.', answer: 'under', explanation: 'Shows position relative to bed' },
    { id: 'rev-a7', test: 'A', question: 'Plural of leaf and past of write:', answer: 'leaves; wrote', explanation: 'f/fe → ves; irregular past' },
    { id: 'rev-a8', test: 'A', question: 'Fill articles: ___ owl sat on ___ tree.', answer: 'An; a / the', explanation: 'Vowel sound takes An' },
    { id: 'rev-a9', test: 'A', question: 'Make a question: He plays football.', answer: 'Does he play football?', explanation: 'Move helper Does to front + base verb' },
    { id: 'rev-a10', test: 'A', question: 'Write in the future: We eat lunch.', answer: 'We will eat lunch.', explanation: 'Add will before base verb' },
    { id: 'rev-b1', test: 'B', question: 'संज्ञा छाँटो: चिड़िया उड़ती है।', answer: 'चिड़िया', explanation: 'पक्षी का नाम = जातिवाचक संज्ञा' },
    { id: 'rev-b2', test: 'B', question: 'सर्वनाम छाँटो: वह स्कूल जाता है।', answer: 'वह', explanation: 'संज्ञा के स्थान पर प्रयुक्त' },
    { id: 'rev-b3', test: 'B', question: 'विशेषण छाँटो: लाल गुब्बारा', answer: 'लाल', explanation: 'गुणवाचक विशेषण' },
    { id: 'rev-b4', test: 'B', question: 'क्रिया लिखो: बच्चे खेल रहे हैं।', answer: 'खेल रहे हैं', explanation: 'कार्य करने का बोध' },
    { id: 'rev-b5', test: 'B', question: 'बहुवचन: लड़की → ___ , कमरा → ___', answer: 'लड़कियाँ; कमरे', explanation: 'ई→इयाँ; आ→ए' },
    { id: 'rev-b6', test: 'B', question: 'स्त्रीलिंग: राजा → ___ , शेर → ___', answer: 'रानी; शेरनी', explanation: 'मानक स्त्रीलिंग रूप' },
    { id: 'rev-b7', test: 'B', question: 'विलोम: दिन → ___ , पर्यायवाची: जल → ___', answer: 'रात; पानी / नीर', explanation: 'विपरीत व समानार्थी शब्द' },
    { id: 'rev-b8', test: 'B', question: '‘राम ने खाना खाया।’ में ‘ने’ कौन-सा कारक है?', answer: 'कर्ता कारक', explanation: 'क्रिया करने वाले का चिह्न' },
    { id: 'rev-b9', test: 'B', question: 'सही क्रम में लिखो: आम / मैं / खाता हूँ →', answer: 'मैं आम खाता हूँ।', explanation: 'हिन्दी में SOV (कर्ता-कर्म-क्रिया) क्रम' },
    { id: 'rev-b10', test: 'B', question: 'अंग्रेज़ी में लिखो: किताब मेज़ पर है। →', answer: 'The book is on the table.', explanation: 'Preposition "on" comes before "the table"' }
  ] as GrammarRevisionQuestion[]
};
