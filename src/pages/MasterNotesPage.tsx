import React, { useState, useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Calculator,
  Languages,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Layers,
  Award,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SubjectBreadcrumbs } from '../components/SubjectBreadcrumbs';
import { MASTER_COMPENDIUMS } from '../data/master-notes';
import { TGT_MATHS_UNITS } from '../data/tgt-maths-units';
import { GRAMMAR_WORKBOOK_DATA } from '../data/grammar-workbook';

type HubMode = 'compendiums' | 'tgt-maths' | 'grammar';

export const MasterNotesPage: React.FC = () => {
  const { compendiumId } = useParams<{ compendiumId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { language, pickText } = useApp();

  const tabParam = searchParams.get('tab') as HubMode | null;
  const unitParam = searchParams.get('unit');
  const chapterParam = searchParams.get('chapter');

  const [hubMode, setHubMode] = useState<HubMode>(tabParam || 'compendiums');
  const [activeCompendiumId, setActiveCompendiumId] = useState<string>(
    compendiumId || MASTER_COMPENDIUMS[0].id
  );
  const [activeMathUnitNum, setActiveMathUnitNum] = useState<number>(
    unitParam ? Math.max(1, Math.min(12, parseInt(unitParam, 10) || 1)) : 1
  );
  const [activeGrammarIdx, setActiveGrammarIdx] = useState<number>(
    chapterParam ? Math.max(0, Math.min(GRAMMAR_WORKBOOK_DATA.chapters.length - 1, parseInt(chapterParam, 10) || 0)) : 0
  );
  const [revealedTryIt, setRevealedTryIt] = useState<Record<string, boolean>>({});
  const [revealedRevTest, setRevealedRevTest] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (tabParam && ['compendiums', 'tgt-maths', 'grammar'].includes(tabParam)) {
      setHubMode(tabParam);
    }
    if (compendiumId) {
      const found = MASTER_COMPENDIUMS.find((c) => c.id === compendiumId);
      if (found) {
        setHubMode('compendiums');
        setActiveCompendiumId(found.id);
      }
    }
    if (unitParam) {
      const u = parseInt(unitParam, 10);
      if (!isNaN(u) && u >= 1 && u <= TGT_MATHS_UNITS.length) {
        setHubMode('tgt-maths');
        setActiveMathUnitNum(u);
      }
    }
  }, [compendiumId, tabParam, unitParam]);

  const switchMode = (nextMode: HubMode) => {
    setHubMode(nextMode);
    setSearchParams({ tab: nextMode });
  };

  // Current active items & Prev/Next indices
  const compIdx = Math.max(0, MASTER_COMPENDIUMS.findIndex((c) => c.id === activeCompendiumId));
  const activeCompendium = MASTER_COMPENDIUMS[compIdx] || MASTER_COMPENDIUMS[0];
  const prevComp = compIdx > 0 ? MASTER_COMPENDIUMS[compIdx - 1] : null;
  const nextComp = compIdx < MASTER_COMPENDIUMS.length - 1 ? MASTER_COMPENDIUMS[compIdx + 1] : null;

  const mathIdx = Math.max(0, TGT_MATHS_UNITS.findIndex((u) => u.unitNumber === activeMathUnitNum));
  const activeMathUnit = TGT_MATHS_UNITS[mathIdx] || TGT_MATHS_UNITS[0];
  const prevMath = mathIdx > 0 ? TGT_MATHS_UNITS[mathIdx - 1] : null;
  const nextMath = mathIdx < TGT_MATHS_UNITS.length - 1 ? TGT_MATHS_UNITS[mathIdx + 1] : null;

  const activeGrammarChapter = GRAMMAR_WORKBOOK_DATA.chapters[activeGrammarIdx] || GRAMMAR_WORKBOOK_DATA.chapters[0];
  const prevGram = activeGrammarIdx > 0 ? activeGrammarIdx - 1 : null;
  const nextGram = activeGrammarIdx < GRAMMAR_WORKBOOK_DATA.chapters.length - 1 ? activeGrammarIdx + 1 : null;

  const breadcrumbItems = [
    { label: 'Master Notes & Compendiums', hindiLabel: 'मास्टर नोट्स व संग्रह', path: '/notes' },
    ...(hubMode === 'compendiums'
      ? [{ label: activeCompendium.title, hindiLabel: activeCompendium.hindiTitle }]
      : hubMode === 'tgt-maths'
      ? [
          { label: 'UP TGT Maths (12 Units)', hindiLabel: 'UP TGT गणित (12 यूनिट)' },
          { label: `Unit ${activeMathUnit.unitNumber}: ${activeMathUnit.title}` }
        ]
      : [
          { label: 'English ↔ Hindi Grammar', hindiLabel: 'अंग्रेजी ↔ हिन्दी व्याकरण' },
          { label: `${activeGrammarChapter.number}: ${activeGrammarChapter.title}`, hindiLabel: activeGrammarChapter.hindiTitle }
        ]),
  ];

  const getCompendiumPracticeChapterQuery = (id: string): string => {
    const chapterMap: Record<string, string> = {
      'indian-polity-constitution': 'Polity & Constitutional Framework (2026 Compendium)',
      'indian-history-movement': 'Indian History Master Compendium',
      'geography-demography-2026': 'Geography & Census 2011 Compendium',
      'indian-economy-2026': 'Indian Economy & Budget 2026-27 Compendium',
      'science-environment-2026': 'General Science, Health & Environment (14 Ramsar)',
      'ict-teaching-aptitude-2026': 'ICT, Teaching Aptitude & Educational Psychology',
      'up-special-gk-2026': 'Uttar Pradesh Special GK Compendium',
      'gs-current-affairs-strategy-2026': 'Part I GS & Current Affairs (Dec 2026)',
      'current-affairs-jun2025-dec2026': 'Current Affairs Mega Compendium (Jun 2025–Dec 2026)',
    };
    return chapterMap[id] || '';
  };

  return (
    <div className="space-y-6 pb-20">
      <SubjectBreadcrumbs items={breadcrumbItems} />

      {/* Top Hub Header + Mode Switcher */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {language === 'hi'
                  ? 'संपूर्ण UP PRT + UP TGT 2026 मास्टर नोट्स हब'
                  : 'Complete UP PRT + UP TGT 2026 Master Notes Hub'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {pickText(
                'Sabhi Master Notes, 12 TGT Maths Units & Bilingual Grammar Ek Jagah 🚀',
                'विषय-वार मास्टर संग्रह, TGT गणित (12 यूनिट्स) व द्विभाषी व्याकरण',
                'Master Study Compendiums, TGT Maths (12 Units) & Bilingual Grammar'
              )}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
              {pickText(
                '9 GS/Subject Hinglish Compendiums + 12 UP TGT Maths Complete Units (360 MCQs) + Gyani Ullu English↔Hindi Grammar Workbook — bina boring textbook ke, seedha exam point-to-point!',
                'सभी 9 GS/विषय मास्टर गाइड्स, UP TGT गणित के 12 पूर्ण यूनिट (360 MCQs सहित) तथा अंग्रेजी ↔ हिन्दी व्याकरण कार्यपुस्तिका एक स्थान पर।',
                'All 9 complete GS & Subject Compendiums, all 12 UP TGT Mathematics revision units (with 360 solved MCQs), and the English ↔ Hindi Grammar Workbook.'
              )}
            </p>
          </div>
        </div>

        {/* 3 Primary Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => switchMode('compendiums')}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              hubMode === 'compendiums'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>
              {language === 'hi'
                ? `9 GS एवं विषय संग्रह (${MASTER_COMPENDIUMS.length})`
                : `GS & Subject Compendiums (${MASTER_COMPENDIUMS.length})`}
            </span>
          </button>

          <button
            onClick={() => switchMode('tgt-maths')}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              hubMode === 'tgt-maths'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>
              {language === 'hi' ? 'UP TGT गणित (12 यूनिट · 360 MCQs)' : 'UP TGT Maths (12 Units · 360 MCQs)'}
            </span>
          </button>

          <button
            onClick={() => switchMode('grammar')}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              hubMode === 'grammar'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <Languages className="w-4 h-4" />
            <span>
              {language === 'hi' ? 'अंग्रेजी ↔ हिन्दी व्याकरण कार्यपुस्तिका' : 'English ↔ Hindi Grammar Workbook'}
            </span>
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: MASTER GS & SUBJECT COMPENDIUMS */}
      {/* ===================================================================== */}
      {hubMode === 'compendiums' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Selector Sidebar */}
          <aside className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2">
              {language === 'hi' ? 'संग्रह चुनें (9 गाइड्स)' : 'Select Compendium (9 Guides)'}
            </h2>
            <div className="space-y-1.5">
              {MASTER_COMPENDIUMS.map((comp) => {
                const isSelected = comp.id === activeCompendium.id;
                return (
                  <button
                    key={comp.id}
                    onClick={() => setActiveCompendiumId(comp.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-amber-400'
                    }`}
                  >
                    <span className={`text-[10px] font-bold uppercase block mb-0.5 ${isSelected ? 'text-amber-100' : 'text-amber-600 dark:text-amber-400'}`}>
                      {comp.badge}
                    </span>
                    <span className="font-bold leading-snug block">
                      {language === 'hi' ? comp.hindiTitle : comp.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Main Compendium Reader */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {activeCompendium.badge}
                </span>

                <Link
                  to={`/practice?subject=${encodeURIComponent(activeCompendium.mcqFilterSubject)}&chapter=${encodeURIComponent(getCompendiumPracticeChapterQuery(activeCompendium.id))}&mode=all`}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>{language === 'hi' ? 'इस संग्रह के MCQs हल करें' : 'Practice Compendium MCQs'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">
                {language === 'hi' ? activeCompendium.hindiTitle : activeCompendium.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeCompendium.subtitle}
              </p>
              <p className="text-[11px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
                Source: {activeCompendium.sourceNote}
              </p>
            </div>

            {/* Sections */}
            {activeCompendium.sections.map((sec) => (
              <section
                key={sec.id}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5"
              >
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                  {language === 'hi' && sec.hindiTitle ? sec.hindiTitle : sec.title}
                </h3>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2">
                    {sec.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2.5 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.tables &&
                  sec.tables.map((tbl, tIdx) => (
                    <div key={tIdx} className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        {tbl.title}
                      </h4>
                      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                            <tr>
                              {tbl.headers.map((h, hIdx) => (
                                <th key={hIdx} className="p-3 font-bold border-b border-slate-200 dark:border-slate-700">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {tbl.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-800/40"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`p-3 align-top leading-relaxed ${
                                      cIdx === 0
                                        ? 'font-bold text-slate-900 dark:text-white whitespace-normal min-w-[140px]'
                                        : 'text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}

                {sec.examAlert && (
                  <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold uppercase block text-[10px] mb-0.5">Exam Trap Alert</span>
                      <span>{sec.examAlert}</span>
                    </div>
                  </div>
                )}
              </section>
            ))}

            {/* Mnemonics + Confusing Pairs + Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>{language === 'hi' ? 'स्मृति सूत्र (Mnemonics)' : 'Quick Memory Mnemonics'}</span>
                </h3>
                <div className="space-y-2.5">
                  {activeCompendium.mnemonics.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/40 text-xs space-y-1">
                      <div className="font-bold text-amber-900 dark:text-amber-300">{m.topic}</div>
                      <div className="font-mono font-bold text-slate-900 dark:text-white">{m.mnemonic}</div>
                      <div className="text-slate-600 dark:text-slate-300">{m.recall}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-500" />
                  <span>{language === 'hi' ? 'भ्रामक युग्म एवं ट्रैप्स' : 'Confusing Pairs & Exam Traps'}</span>
                </h3>
                <div className="space-y-2.5">
                  {activeCompendium.confusingPairs.map((cp, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40 text-xs space-y-1">
                      <div className="font-bold text-rose-900 dark:text-rose-300">{cp.pair}</div>
                      <div className="text-slate-700 dark:text-slate-200">{cp.distinction}</div>
                      <div className="text-[11px] text-rose-700 dark:text-rose-400 font-semibold">Trap: {cp.trap}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Rapid Checklist */}
            <div className="bg-emerald-50/60 dark:bg-emerald-950/20 rounded-3xl p-6 border border-emerald-200 dark:border-emerald-900/40 space-y-3">
              <h3 className="font-black text-base text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>{language === 'hi' ? 'अंतिम 15-मिनट रिवीजन चेकलिस्ट' : 'Last-Hour Rapid Revision Checklist'}</span>
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-800 dark:text-slate-200">
                {activeCompendium.rapidChecklist.map((chk, idx) => (
                  <li key={idx} className="flex items-start gap-2 p-2 rounded-xl bg-white/80 dark:bg-slate-900/60">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{chk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prev / Next Topic Footer */}
            <div className="flex items-center justify-between gap-3 pt-2">
              {prevComp ? (
                <button
                  onClick={() => setActiveCompendiumId(prevComp.id)}
                  className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold flex items-center gap-1.5 hover:border-amber-400 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev: {prevComp.title}</span>
                </button>
              ) : (
                <div />
              )}

              {nextComp && (
                <button
                  onClick={() => setActiveCompendiumId(nextComp.id)}
                  className="px-4 py-2.5 rounded-2xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-amber-700 cursor-pointer"
                >
                  <span>Next: {nextComp.title}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: UP TGT MATHEMATICS 12-UNIT MASTER HUB */}
      {/* ===================================================================== */}
      {hubMode === 'tgt-maths' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Unit List */}
          <aside className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2">
              {language === 'hi' ? 'UP TGT गणित (सभी 12 यूनिट्स)' : 'UP TGT Maths (All 12 Units)'}
            </h2>
            <div className="space-y-1.5">
              {TGT_MATHS_UNITS.map((u) => {
                const isSelected = u.unitNumber === activeMathUnit.unitNumber;
                return (
                  <button
                    key={u.id}
                    onClick={() => setActiveMathUnitNum(u.unitNumber)}
                    className={`w-full text-left p-3 rounded-2xl border text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-amber-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold uppercase ${isSelected ? 'text-amber-100' : 'text-amber-600 dark:text-amber-400'}`}>
                        Unit {u.unitNumber} · {u.mcqCount} MCQs
                      </span>
                    </div>
                    <span className="font-bold block mt-0.5">{u.title}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Unit Content */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  UP TGT Mathematics · Unit {activeMathUnit.unitNumber} of 12
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-2">
                  {activeMathUnit.title}
                </h2>
              </div>
              <Link
                to={`/practice?subject=Mathematics&chapter=${encodeURIComponent(`Unit ${activeMathUnit.unitNumber}: ${activeMathUnit.title}`)}&mode=all`}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <span>Practice Unit {activeMathUnit.unitNumber} ({activeMathUnit.mcqCount} MCQs)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {activeMathUnit.sections.map((sec, sIdx) => (
              <section
                key={sIdx}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4"
              >
                <h3 className="text-base sm:text-lg font-black text-amber-700 dark:text-amber-400">
                  {sec.title}
                </h3>

                <div className="space-y-3">
                  {sec.blocks.map((blk, bIdx) => {
                    if (blk.type === 'text') {
                      const isSubheading = /^\d+\.\d+/.test(blk.content);
                      return (
                        <p
                          key={bIdx}
                          className={
                            isSubheading
                              ? 'text-sm font-black text-slate-900 dark:text-white pt-2 border-t border-slate-100 dark:border-slate-800'
                              : 'text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50/70 dark:bg-slate-800/40 p-3 rounded-2xl'
                          }
                        >
                          {blk.content}
                        </p>
                      );
                    }
                    const [hdr, ...rows] = blk.rows;
                    return (
                      <div key={bIdx} className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full text-left text-xs border-collapse">
                          {hdr && (
                            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                              <tr>
                                {hdr.map((cell, cIdx) => (
                                  <th key={cIdx} className="p-3 font-bold border-b border-slate-200 dark:border-slate-700">
                                    {cell}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                          )}
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {rows.map((r, rIdx) => (
                              <tr key={rIdx} className="odd:bg-white even:bg-slate-50/60 dark:odd:bg-slate-900 dark:even:bg-slate-800/40">
                                {r.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`p-3 align-top leading-relaxed ${
                                      cIdx === 0 ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}

            {/* Cheat Sheet & Top 10 Traps */}
            {activeMathUnit.cheatSheet.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-500" />
                  <span>{pickText(`Last-Minute Formula Dhamaka ⚡ (Unit ${activeMathUnit.unitNumber})`, `अंतिम समय सूत्र सारणी (Unit ${activeMathUnit.unitNumber})`, `Last-Minute Formula Cheat Sheet (Unit ${activeMathUnit.unitNumber})`)}</span>
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {activeMathUnit.cheatSheet.map((row, rIdx) => (
                        <tr key={rIdx} className="odd:bg-amber-50/30 even:bg-white dark:odd:bg-slate-800/40 dark:even:bg-slate-900">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="p-2.5 text-slate-800 dark:text-slate-200 font-mono text-[11px]">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeMathUnit.traps.length > 0 && (
              <div className="bg-rose-50/50 dark:bg-rose-950/20 rounded-3xl p-6 border border-rose-200 dark:border-rose-900/40 space-y-3">
                <h3 className="font-black text-base text-rose-900 dark:text-rose-200 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>{pickText(`Top-10 Negative Marking Traps ⚠️ — Yahaan Galti Mat Karna! (Unit ${activeMathUnit.unitNumber})`, `शीर्ष 10 नकारात्मक अंकन ट्रैप (Unit ${activeMathUnit.unitNumber})`, `Top-10 Negative Marking Traps (Unit ${activeMathUnit.unitNumber})`)}</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {activeMathUnit.traps.map((t, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-rose-200/70 dark:border-rose-900/40 space-y-1">
                      <div className="font-bold text-slate-900 dark:text-white">{t.area}</div>
                      <div className="text-rose-700 dark:text-rose-400">Mistake: {t.mistake}</div>
                      <div className="text-emerald-700 dark:text-emerald-400 font-semibold">Rule: {t.rule}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Prev / Next Unit */}
            <div className="flex items-center justify-between gap-3">
              {prevMath ? (
                <button
                  onClick={() => setActiveMathUnitNum(prevMath.unitNumber)}
                  className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold flex items-center gap-1.5 hover:border-amber-400 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Unit {prevMath.unitNumber}: {prevMath.title}</span>
                </button>
              ) : (
                <div />
              )}

              {nextMath && (
                <button
                  onClick={() => setActiveMathUnitNum(nextMath.unitNumber)}
                  className="px-4 py-2.5 rounded-2xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-amber-700 cursor-pointer"
                >
                  <span>Unit {nextMath.unitNumber}: {nextMath.title}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: BILINGUAL ENGLISH <-> HINDI GRAMMAR WORKBOOK */}
      {/* ===================================================================== */}
      {hubMode === 'grammar' && (
        <div className="space-y-6">
          {/* Big Picture 4 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {GRAMMAR_WORKBOOK_DATA.welcomeBigPicture.map((box, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="text-xs font-black text-amber-600 dark:text-amber-400">{box.group}</div>
                {box.items.map((it, i) => (
                  <p key={i} className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                    • {it}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Chapter Sidebar */}
            <aside className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2">
                {language === 'hi' ? 'अध्याय (Chapters 1–6)' : 'Workbook Chapters (1–6)'}
              </h2>
              {GRAMMAR_WORKBOOK_DATA.chapters.map((ch, idx) => {
                const isSelected = idx === activeGrammarIdx;
                return (
                  <button
                    key={ch.id}
                    onClick={() => setActiveGrammarIdx(idx)}
                    className={`w-full text-left p-3.5 rounded-2xl border text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-amber-400'
                    }`}
                  >
                    <span className={`text-[10px] font-bold uppercase block ${isSelected ? 'text-amber-100' : 'text-amber-600 dark:text-amber-400'}`}>
                      {ch.number}
                    </span>
                    <span className="font-bold block mt-0.5">
                      {language === 'hi' ? ch.hindiTitle : ch.title}
                    </span>
                  </button>
                );
              })}

              <div className="pt-2 space-y-1.5">
                <Link
                  to="/practice?subject=English&chapter=Grammar%20Revision%20Test%20A&mode=all"
                  className="w-full p-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-between"
                >
                  <span>Revision Test A (English MCQ)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/practice?subject=Hindi&chapter=%E0%A4%B5%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%95%E0%A4%B0%E0%A4%A3%20%E0%A4%AA%E0%A5%81%E0%A4%A8%E0%A4%B0%E0%A4%BE%E0%A4%B5%E0%A4%B2%E0%A5%8B%E0%A4%95%E0%A4%A8%20%E0%A4%9F%E0%A5%87%E0%A4%B8%E0%A5%8D%E0%A4%9F%20B&mode=all"
                  className="w-full p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-between"
                >
                  <span>Revision Test B (हिन्दी व्याकरण)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>

            {/* Chapter Body */}
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {activeGrammarChapter.number}
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  {language === 'hi' ? activeGrammarChapter.hindiTitle : activeGrammarChapter.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeGrammarChapter.summary}
                </p>

                {/* Side-by-side English & Hindi rule boxes */}
                {(activeGrammarChapter.englishRuleBox || activeGrammarChapter.hindiRuleBox) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {activeGrammarChapter.englishRuleBox && (
                      <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 space-y-2 text-xs">
                        <div className="font-bold text-blue-900 dark:text-blue-200">
                          {activeGrammarChapter.englishRuleBox.title}
                        </div>
                        {activeGrammarChapter.englishRuleBox.points.map((p, idx) => (
                          <p key={idx} className="text-slate-700 dark:text-slate-300">• {p}</p>
                        ))}
                      </div>
                    )}
                    {activeGrammarChapter.hindiRuleBox && (
                      <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 space-y-2 text-xs">
                        <div className="font-bold text-amber-900 dark:text-amber-200">
                          {activeGrammarChapter.hindiRuleBox.title}
                        </div>
                        {activeGrammarChapter.hindiRuleBox.points.map((p, idx) => (
                          <p key={idx} className="text-slate-700 dark:text-slate-300">• {p}</p>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeGrammarChapter.gyaniUlluTip && (
                  <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900/50 text-xs text-purple-900 dark:text-purple-200 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold uppercase block text-[10px]">Gyani Ullu’s Grammar Secret</span>
                      <span>{activeGrammarChapter.gyaniUlluTip}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Grammar Tables */}
              {activeGrammarChapter.tables.map((tbl, tIdx) => (
                <div key={tIdx} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
                  {tbl.title && <h3 className="font-bold text-sm text-amber-700 dark:text-amber-400">{tbl.title}</h3>}
                  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 dark:bg-slate-800">
                        <tr>
                          {tbl.headers.map((h, hIdx) => (
                            <th key={hIdx} className="p-3 font-bold border-b border-slate-200 dark:border-slate-700">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {tbl.rows.map((r, rIdx) => (
                          <tr key={rIdx} className="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-800/40">
                            {r.map((cell, cIdx) => (
                              <td key={cIdx} className={`p-3 ${cIdx === 0 ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}

              {/* Interactive Try-It Exercises */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-500" />
                  <span>Try It Yourself (Tap to Check Answer)</span>
                </h3>
                <div className="space-y-2.5">
                  {activeGrammarChapter.tryItExercises.map((ex, eIdx) => {
                    const key = `${activeGrammarChapter.id}-${eIdx}`;
                    const open = !!revealedTryIt[key];
                    return (
                      <div key={key} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                        <div className="font-bold text-slate-900 dark:text-white">{ex.prompt}</div>
                        <button
                          onClick={() => setRevealedTryIt((prev) => ({ ...prev, [key]: !open }))}
                          className="px-3 py-1.5 rounded-xl bg-amber-600 text-white font-bold cursor-pointer"
                        >
                          {open ? 'Hide Answer' : 'Show Answer'}
                        </button>
                        {open && (
                          <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-semibold">
                            {ex.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Prev/Next */}
              <div className="flex items-center justify-between gap-3">
                {prevGram !== null ? (
                  <button
                    onClick={() => setActiveGrammarIdx(prevGram)}
                    className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>{GRAMMAR_WORKBOOK_DATA.chapters[prevGram].number}</span>
                  </button>
                ) : (
                  <div />
                )}
                {nextGram !== null && (
                  <button
                    onClick={() => setActiveGrammarIdx(nextGram)}
                    className="px-4 py-2.5 rounded-2xl bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{GRAMMAR_WORKBOOK_DATA.chapters[nextGram].number}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* 21-Term Bilingual Glossary & Revision Tests A/B */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="font-black text-base text-slate-900 dark:text-white">
                  {language === 'hi' ? 'द्विभाषी व्याकरण शब्दकोश (21 मुख्य पद)' : '21-Term English ↔ Hindi Grammar Glossary'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  {GRAMMAR_WORKBOOK_DATA.glossary.map((g, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                      <div className="font-black text-slate-900 dark:text-white">
                        {g.en} <span className="text-amber-600 dark:text-amber-400">· {g.hi}</span>
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">{g.meaning}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="font-black text-base text-slate-900 dark:text-white">
                  {language === 'hi' ? 'पुनरावलोकन अभ्यास सेट (Test A + Test B)' : 'Self-Check Revision Tests (A: English & B: Hindi)'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {GRAMMAR_WORKBOOK_DATA.revisionTests.map((rt) => {
                    const shown = !!revealedRevTest[rt.id];
                    return (
                      <div key={rt.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                        <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[10px] font-bold">
                          Test {rt.test}
                        </span>
                        <div className="font-bold text-slate-900 dark:text-white">{rt.question}</div>
                        <button
                          onClick={() => setRevealedRevTest((p) => ({ ...p, [rt.id]: !shown }))}
                          className="text-amber-600 dark:text-amber-400 font-bold underline cursor-pointer"
                        >
                          {shown ? 'Hide' : 'Reveal Answer'}
                        </button>
                        {shown && (
                          <div className="text-emerald-700 dark:text-emerald-300 font-semibold">
                            {rt.answer} — <span className="font-normal text-slate-600 dark:text-slate-400">{rt.explanation}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
