import React, { useState } from 'react';
import {
  Compass,
  FileText,
  HelpCircle,
  Sparkles,
  Layers,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  RotateCw,
  Search,
  BookOpen
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UP_GK_DATA } from '../data/up-gk';
import { UPGK_COMPENDIUM } from '../data/compendiums/ict-gs-upgk';
import { SubjectBreadcrumbs } from '../components/SubjectBreadcrumbs';

export const UPGKPage: React.FC = () => {
  const { language } = useApp();

  const [activeTab, setActiveTab] = useState<'topics' | 'oneliners' | 'flashcards' | 'traps'>('topics');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(UP_GK_DATA[0].id);
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const activeTopic = UP_GK_DATA.find(t => t.id === selectedTopicId) || UP_GK_DATA[0];

  const toggleFlip = (index: number) => {
    setFlippedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const breadcrumbs = [
    { label: 'Home', hindiLabel: 'होम', href: '/' },
    { label: 'Uttar Pradesh Special GK', hindiLabel: 'उत्तर प्रदेश विशेष सामान्य ज्ञान', active: true }
  ];

  return (
    <div className="w-full space-y-6">
      <SubjectBreadcrumbs items={breadcrumbs} />

      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                {language === 'hi' ? 'उत्तर प्रदेश विशेष ज्ञानकोश' : 'UP Special Encyclopedia'}
              </span>
              <span className="text-xs text-slate-400 font-semibold">
                {language === 'hi' ? '75 जिले • 18 मंडल • संपूर्ण तथ्य' : '75 Districts • 18 Divisions'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {language === 'hi'
                ? 'उत्तर प्रदेश विशेष सामान्य ज्ञान (UP Special GK)'
                : 'Uttar Pradesh Special General Knowledge'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              {language === 'hi'
                ? 'इतिहास, नदियां, वन्यजीव, 1857 क्रांति, कला, लोकनृत्य, मेले, घराने, अर्थव्यवस्था एवं प्रमुख राजकीय प्रतीक।'
                : 'Exhaustive state compendium for UP teacher recruitment exams featuring one-liners, flashcards, and conceptual overviews.'}
            </p>
          </div>
        </div>

        {/* Mode Switcher Tabs (Section 26: One-liner mode, Flashcard mode, Topic mode) */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('topics')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'topics'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {language === 'hi' ? 'अध्यायवार विषय ज्ञान (Detailed Topics)' : 'Detailed Topics'}
          </button>
          <button
            onClick={() => setActiveTab('oneliners')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'oneliners'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {language === 'hi' ? 'एक-पंक्ति तथ्य (One-Liners)' : 'High-Yield One-Liners'}
          </button>
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'flashcards'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {language === 'hi' ? 'स्मृति फ्लैशकार्ड्स (Flashcards)' : 'Interactive Flashcards'}
          </button>
          <button
            onClick={() => setActiveTab('traps')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'traps'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {language === 'hi' ? 'भ्रामक युग्म व अंतिम स्ट्रिप' : 'Confusing Pairs & 15-Min Strip'}
          </button>
          <Link
            to="/practice?subject=General%20Knowledge&chapter=Uttar%20Pradesh%20Special%20GK%20Compendium&mode=all"
            className="ml-auto px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5"
          >
            <span>{language === 'hi' ? 'UP GK अभ्यास (30 MCQs)' : 'Practice UP GK (30 MCQs)'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Tab 1: Detailed Topics View */}
      {activeTab === 'topics' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Topics Sidebar */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">
              {language === 'hi' ? 'अध्याय सूची' : 'Topic Categories'}
            </h3>
            {UP_GK_DATA.map(t => {
              const isSelected = selectedTopicId === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTopicId(t.id)}
                  className={`w-full text-left p-3.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-400'
                  }`}
                >
                  <span className="truncate">{language === 'hi' ? t.hindiTitle : t.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-80" />
                </button>
              );
            })}
          </div>

          {/* Active Topic Content Panel */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                {activeTopic.category}
              </span>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                {language === 'hi' ? activeTopic.hindiTitle : activeTopic.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'hi' ? activeTopic.hindiContent : activeTopic.content}
              </p>
            </div>

            {/* Key Bullet Facts */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {language === 'hi' ? 'परीक्षा उपयोगी मुख्य बिंदु (Core Key Points):' : 'Key Examination Points:'}
              </h4>
              <ul className="space-y-2">
                {(language === 'hi' ? activeTopic.hindiKeyPoints : activeTopic.keyPoints).map((pt, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: High-Yield One-Liners (Section 26) */}
      {activeTab === 'oneliners' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{language === 'hi' ? 'त्वरित पुनरावलोकन: एक-पंक्ति तथ्य' : 'High-Yield Static One-Liners'}</span>
            </h3>
            <span className="text-xs text-slate-400">Direct Fact Recall</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {UP_GK_DATA.flatMap(t => t.oneLiners).map((line, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-lg bg-amber-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                  {language === 'hi' ? line.hi : line.en}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Interactive Memory Flashcards (Section 26) */}
      {activeTab === 'flashcards' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {language === 'hi' ? 'उत्तर प्रदेश स्मृति फ्लैशकार्ड्स (Click to Flip)' : 'UP Interactive Flashcards (Click to Flip)'}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {language === 'hi' ? 'कार्ड पर क्लिक करके उत्तर देखें' : 'Click on any card to reveal the answer.'}
              </p>
            </div>
            <RotateCw className="w-4 h-4 text-slate-400" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {UP_GK_DATA.flatMap(t => t.flashcards).map((card, idx) => {
              const isFlipped = !!flippedCards[idx];

              return (
                <div
                  key={idx}
                  onClick={() => toggleFlip(idx)}
                  className={`min-h-[160px] p-5 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isFlipped
                      ? 'bg-amber-600 text-white border-amber-600 shadow-md'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-amber-400'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-wider opacity-70">
                    <span>Card #{idx + 1}</span>
                    <span>{isFlipped ? 'Answer' : 'Question'}</span>
                  </div>

                  <p className="text-sm font-bold my-3 leading-relaxed">
                    {isFlipped
                      ? language === 'hi'
                        ? card.hindiBack
                        : card.back
                      : language === 'hi'
                      ? card.hindiFront
                      : card.front}
                  </p>

                  <div className="text-[11px] font-semibold opacity-80 flex items-center justify-between pt-2 border-t border-white/20">
                    <span>{isFlipped ? (language === 'hi' ? 'प्रश्न पर लौटें' : 'Back to question') : (language === 'hi' ? 'उत्तर देखें' : 'Tap to reveal')}</span>
                    <RotateCw className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 4: Confusing Pairs, Mnemonics & 15-Min Strip */}
      {activeTab === 'traps' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="font-black text-base text-slate-900 dark:text-white">
                {language === 'hi' ? 'भ्रामक युग्म एवं निगेटिव मार्किंग ट्रैप्स' : 'UP GK Confusing Pairs & Negative-Marking Traps'}
              </h3>
              <div className="space-y-2.5 text-xs">
                {UPGK_COMPENDIUM.confusingPairs.map((cp, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/40 space-y-1">
                    <div className="font-bold text-rose-900 dark:text-rose-300">{cp.pair}</div>
                    <div className="text-slate-700 dark:text-slate-200">{cp.distinction}</div>
                    <div className="text-[11px] font-semibold text-rose-700 dark:text-rose-400">Trap: {cp.trap}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="font-black text-base text-slate-900 dark:text-white">
                {language === 'hi' ? 'स्मृति सूत्र व अंतिम 15-मिनट रिवीजन स्ट्रिप' : 'Mnemonics & Final 15-Min Revision Strip'}
              </h3>
              <div className="space-y-2.5 text-xs">
                {UPGK_COMPENDIUM.mnemonics.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 space-y-0.5">
                    <div className="font-bold text-amber-900 dark:text-amber-300">{m.topic}</div>
                    <div className="font-mono font-bold text-slate-900 dark:text-white">{m.mnemonic}</div>
                    <div className="text-slate-600 dark:text-slate-300">{m.recall}</div>
                  </div>
                ))}
              </div>
              <ul className="space-y-1.5 text-xs">
                {UPGK_COMPENDIUM.rapidChecklist.map((chk, idx) => (
                  <li key={idx} className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-slate-800 dark:text-slate-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{chk}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/notes/up-special-gk-2026"
                className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <span>Open Full UP GK Tables & Budget Data</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
