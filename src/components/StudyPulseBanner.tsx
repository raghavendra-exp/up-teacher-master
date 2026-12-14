import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  Zap,
  Clock,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Trophy
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import rawQuestions from '../data/questions.json';
import { QuestionItem } from '../types';

const GYANI_ULLU_TIPS = [
  {
    tag: 'OMR Maths 🎯',
    hinglish: '+3 / −1 exam mein break-even accuracy sirf 25% hoti hai! Agar 2 options confirm eliminate ho jayein (50/50 chance), toh attempt zaroor karo — EV = +1 mark!',
    hi: '+3 / -1 अंकन में ब्रेक-ईवन सटीकता 25% होती है; दो विकल्प हटाने के बाद उत्तर अवश्य चुनें।',
    en: 'Under +3/−1 negative marking, break-even accuracy is 25% — always attempt genuine 50/50 eliminations (+1 EV).'
  },
  {
    tag: 'UP Geography Trap 🗺️',
    hinglish: 'Nepal border ke 7 UP districts West→East: "Pi-La-Ba-Sha-Ba-Si-Ma" (Pilibhit → Kheri → Bahraich → Shravasti → Balrampur → Siddharthnagar → Maharajganj).',
    hi: 'नेपाल सीमा के 7 जिले (पश्चिम से पूर्व): पीलीभीत, खीरी, बहराइच, श्रावस्ती, बलरामपुर, सिद्धार्थनगर, महराजगंज।',
    en: '7 UP districts touching Nepal West→East: Pilibhit, Kheri, Bahraich, Shravasti, Balrampur, Siddharthnagar, Maharajganj.'
  },
  {
    tag: 'Pedagogy Alert 🧠',
    hinglish: 'Negative Reinforcement ko kabhi Punishment mat samajhna! Reinforcement HAMESHA desired behaviour ko badhata hai (chahe positive ho ya negative).',
    hi: 'नकारात्मक पुनर्बलन दंड नहीं है—यह अप्रिय उद्दीपक हटाकर वांछित व्यवहार को बढ़ाता है।',
    en: 'Negative Reinforcement is NOT punishment — it strengthens desired behaviour by removing an aversive stimulus.'
  },
  {
    tag: 'Science 2026 🌿',
    hinglish: 'Purane notes mein UP ke 10 Ramsar sites likhe honge — lekin Oct 2026 PIB ke baad sahi answer 14 hai! (Sauj Jheel Mainpuri + Surha Tal Ballia latest).',
    hi: 'अक्टूबर 2026 PIB अपडेट के अनुसार उत्तर प्रदेश में अब कुल 14 रामसर आर्द्रभूमि स्थल हैं।',
    en: 'Per the 15 Oct 2026 PIB update, Uttar Pradesh now has 14 Ramsar Wetlands (latest addition: Sauj Jheel, Mainpuri).'
  },
  {
    tag: 'Polity Confusion Killer ⚖️',
    hinglish: 'State PSC (UPPSC) members ko Governor appoint karte hain, par sirf PRESIDENT hi remove kar sakte hain (Art. 317)! Yahi examiner ka favourite trap hai.',
    hi: 'राज्य लोक सेवा आयोग के सदस्यों की नियुक्ति राज्यपाल करते हैं, पर पद से हटाने का अधिकार केवल राष्ट्रपति (अनु. 317) को है।',
    en: 'Governor appoints State PSC members, but ONLY the President can remove them under Article 317.'
  },
  {
    tag: 'UP 2026 Express 🚀',
    hinglish: '594 km lamba Ganga Expressway (Meerut–Prayagraj, 12 districts) 29 April 2026 ko Hardoi se inaugurate hua — ismein Shahjahanpur mein 3.5 km IAF airstrip bhi hai!',
    hi: '29 अप्रैल 2026 को हरदोई से 594 किमी लंबे गंगा एक्सप्रेसवे (12 जिले, शाहजहांपुर में 3.5 किमी हवाई पट्टी) का उद्घाटन हुआ।',
    en: 'The 594-km Ganga Expressway across 12 UP districts was inaugurated in Hardoi on 29 April 2026.'
  }
];

export const StudyPulseBanner: React.FC = () => {
  const { language, pickText, xp, rankInfo, progress, recordQuestionAttempt } = useApp();
  const [tipIndex, setTipIndex] = useState(0);
  const [teaserIndex, setTeaserIndex] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  const teaserPool = useMemo(() => {
    const items = (rawQuestions as QuestionItem[]).filter(
      q => q.id.startsWith('WEB-DEC26-') || q.id.startsWith('COMP-CA60-') || q.id.startsWith('COMP-UPGK-') || q.id.startsWith('COMP-POL-')
    );
    return items.length > 0 ? items : (rawQuestions as QuestionItem[]).slice(0, 20);
  }, []);

  const currentTeaser = teaserPool[teaserIndex % teaserPool.length];
  const currentTip = GYANI_ULLU_TIPS[tipIndex % GYANI_ULLU_TIPS.length];

  // Live countdown to UP TGT (23 Dec 2026)
  const tgtExamDate = new Date('2026-12-23T09:00:00+05:30').getTime();
  const daysToTgt = Math.max(0, Math.ceil((tgtExamDate - Date.now()) / 86400000));

  const handleTeaserPick = (idx: number) => {
    if (pickedOption !== null || !currentTeaser) return;
    setPickedOption(idx);
    recordQuestionAttempt(currentTeaser.id, idx === currentTeaser.answer, idx);
  };

  const handleNextTeaser = () => {
    setPickedOption(null);
    setTeaserIndex(prev => (prev + 1) % teaserPool.length);
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Left 5 Cols: Aspirant Power Card + Live Countdown + Gyani Ullu Tip */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {/* XP, Streak & Countdown Card */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950 text-white rounded-3xl p-5 sm:p-6 border border-slate-800 shadow-lg space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-xl animate-float-slow">
                {rankInfo.emoji}
              </span>
              <div>
                <div className="text-[10px] uppercase tracking-wider font-bold text-amber-300">
                  {pickText('Aapka Study Rank', 'आपका अध्ययन स्तर', 'Your Aspirant Rank')}
                </div>
                <div className="text-base font-black text-white">{rankInfo.title}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-xl bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                {progress.streakDays}d
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                {xp} XP
              </span>
            </div>
          </div>

          {/* Progress to next rank */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-300 font-medium">
              <span>{pickText(`Agle level tak safar (${xp}/${rankInfo.nextRankXp} XP)`, `अगला स्तर (${xp}/${rankInfo.nextRankXp} XP)`, `Progress to next rank (${xp}/${rankInfo.nextRankXp} XP)`)}</span>
              <span className="font-bold text-amber-300">{rankInfo.progressPercent}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all duration-500"
                style={{ width: `${Math.max(8, rankInfo.progressPercent)}%` }}
              />
            </div>
          </div>

          {/* Live Exam Countdown Strip */}
          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/10 text-xs">
            <Link
              to="/notifications"
              className="p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center justify-between"
            >
              <div>
                <div className="text-[10px] text-amber-300 font-bold uppercase">UP TGT (07/2026)</div>
                <div className="font-black text-sm text-white">
                  {daysToTgt} {pickText('Din Baaki ⏳', 'दिन शेष', 'Days Left')}
                </div>
              </div>
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
            </Link>

            <Link
              to="/tests"
              className="p-2.5 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 transition-colors flex items-center justify-between"
            >
              <div>
                <div className="text-[10px] text-emerald-300 font-bold uppercase">120-Q Arena</div>
                <div className="font-black text-sm text-white">
                  {pickText('Mock Lagao 🚀', 'मॉक टेस्ट', 'Take Mock')}
                </div>
              </div>
              <Trophy className="w-4 h-4 text-emerald-300 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Gyani Ullu Dimaag Ki Batti Widget */}
        <div className="bg-amber-50/80 dark:bg-amber-950/30 rounded-3xl p-5 border-2 border-amber-200 dark:border-amber-900/50 space-y-2.5 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xl" aria-hidden="true">🦉</span>
                <span className="font-black text-xs text-amber-900 dark:text-amber-200 uppercase tracking-wide">
                  {pickText('Gyani Ullu Ki Trick', 'ज्ञानी उल्लू की ट्रिक', "Gyani Ullu's Study Hack")}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-amber-200/80 dark:bg-amber-900 text-amber-900 dark:text-amber-200 text-[10px] font-bold">
                {currentTip.tag}
              </span>
            </div>

            <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
              {language === 'hi' ? currentTip.hi : language === 'en' ? currentTip.en : currentTip.hinglish}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-amber-200/70 dark:border-amber-800/40">
            <Link to="/tips" className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline">
              {pickText('Saari Tricks Dekho →', 'सभी ट्रिक्स देखें →', 'All Tips & Tricks →')}
            </Link>
            <button
              onClick={() => setTipIndex(prev => (prev + 1) % GYANI_ULLU_TIPS.length)}
              className="px-3 py-1 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{pickText('Agli Trick', 'अगली ट्रिक', 'Next Hack')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right 7 Cols: Interactive 1-Tap Brain Teaser ("Fatafat Sawaal Challenge") */}
      {currentTeaser && (
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-extrabold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {pickText('Fatafat 1-Min Challenge (+10 XP)', 'फटाफट अभ्यास (+10 XP)', 'Quick Brain Teaser (+10 XP)')}
                  </span>
                </span>
                <span className="text-[11px] font-semibold text-slate-400">{currentTeaser.subject}</span>
              </div>
              <button
                onClick={handleNextTeaser}
                className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{pickText('Naya Sawaal Lao', 'अन्य प्रश्न', 'Swap Question')}</span>
              </button>
            </div>

            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
              {language === 'hi' ? currentTeaser.hindiQuestion : currentTeaser.question}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentTeaser.options.map((optEn, idx) => {
                const text = language === 'hi' ? currentTeaser.hindiOptions[idx] : optEn;
                const answered = pickedOption !== null;
                const isCorrect = idx === currentTeaser.answer;
                const isPicked = pickedOption === idx;

                let style =
                  'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-amber-400 hover:bg-amber-50/40';
                if (answered) {
                  if (isCorrect) {
                    style = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                  } else if (isPicked && !isCorrect) {
                    style = 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200 font-bold';
                  } else {
                    style = 'opacity-50 border-slate-200 dark:border-slate-800';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={answered}
                    onClick={() => handleTeaserPick(idx)}
                    className={`p-3 rounded-2xl border text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-all cursor-pointer ${style}`}
                  >
                    <span className="flex items-start gap-2">
                      <span className="font-black text-amber-600 dark:text-amber-400">{String.fromCharCode(65 + idx)}.</span>
                      <span>{text}</span>
                    </span>
                    {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                    {answered && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {pickedOption !== null && (
              <div
                className={`p-3.5 rounded-2xl border text-xs space-y-1 animate-pop-badge ${
                  pickedOption === currentTeaser.answer
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/50 text-emerald-900 dark:text-emerald-200'
                    : 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/50 text-rose-900 dark:text-rose-200'
                }`}
              >
                <div className="font-black">
                  {pickedOption === currentTeaser.answer
                    ? pickText('Gazab! Ekdam Sahi Jawaab (+10 XP & +3 Marks) 🎉', 'सही उत्तर! (+10 XP)', 'Spot On! +10 XP Earned 🎉')
                    : pickText('Trap Alert! −1 se bachna hai — Sahi logic dekho ⚠️', 'गलत उत्तर! व्याख्या देखें:', 'Watch the Trap! Correct logic below ⚠️')}
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {language === 'hi' ? currentTeaser.hindiExplanation : currentTeaser.explanation}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleNextTeaser}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <span>{pickText('Agla Sawaal Lagao →', 'अगला प्रश्न →', 'Next Challenge →')}</span>
            </button>
            <Link
              to="/practice?mode=all"
              className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-amber-600 flex items-center gap-1"
            >
              <span>{pickText('Poora Practice Engine Kholo', 'अभ्यास बैंक खोलें', 'Open Full Practice Engine')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </section>
  );
};
