import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Printer,
  Search,
  UserCheck,
} from 'lucide-react';
import {
  MONTHLY_ATTENDANCE,
  SCHOLARSHIP_SCHEMES,
  STUDENT_RESULTS,
  TIMETABLES_BY_CLASS,
} from '../data/schoolData';
import { AppView, PortalTab, PortalUser, StudentResultRecord } from '../types';

interface PortalViewProps {
  activeTab: PortalTab;
  portalUser: PortalUser | null;
  onChangeTab: (tab: PortalTab) => void;
  onNavigate: (view: AppView) => void;
  onOpenLogin: () => void;
}

const CLASS_OPTIONS = Object.keys(TIMETABLES_BY_CLASS);

export function PortalView({
  activeTab,
  portalUser,
  onChangeTab,
  onNavigate,
  onOpenLogin,
}: PortalViewProps) {
  const [selectedClass, setSelectedClass] = useState(CLASS_OPTIONS[0]);
  const [rollInput, setRollInput] = useState('2026101');
  const [selectedResult, setSelectedResult] = useState<StudentResultRecord | null>(
    STUDENT_RESULTS[0]
  );
  const [resultError, setResultError] = useState('');

  const schedule = TIMETABLES_BY_CLASS[selectedClass] || [];
  const totalPresent = MONTHLY_ATTENDANCE.reduce((acc, m) => acc + m.present, 0);
  const totalDays = MONTHLY_ATTENDANCE.reduce((acc, m) => acc + m.total, 0);
  const overallPct = Math.round((totalPresent / totalDays) * 100);

  const handleSearchResult = (rollToFind?: string) => {
    const query = (rollToFind ?? rollInput).trim();
    if (rollToFind) setRollInput(rollToFind);
    const found = STUDENT_RESULTS.find((r) => r.rollNo === query);
    if (found) {
      setSelectedResult(found);
      setResultError('');
    } else {
      setSelectedResult(null);
      setResultError(
        `No record found for Roll No. "${query}". Try sample Roll Nos: 2026101, 2026102, or 2026103.`
      );
    }
  };

  const tabs: Array<{ id: PortalTab; label: string; icon: typeof CalendarDays }> = [
    { id: 'attendance', label: 'Attendance & Timetable', icon: CalendarDays },
    { id: 'results', label: 'Exam Results', icon: ClipboardCheck },
    { id: 'scholarships', label: 'Scholarships & Schemes', icon: Award },
  ];

  return (
    <div className="flex-1 bg-surface">
      {/* Header Banner */}
      <section className="bg-surface-container-low border-b border-outline-variant py-10 no-print">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-5">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline w-fit cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-mono text-mono-md text-secondary">
                STUDENT &amp; PARENT PORTAL · 2026–27
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-on-surface">
                Academic Services &amp; Records
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant">
                Access class timetables, monthly attendance summaries, half-yearly exam marklists, and Rajasthan student welfare schemes.
              </p>
            </div>

            {portalUser ? (
              <div className="px-4 py-3 rounded-md bg-surface-container-lowest border border-outline-variant flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                  <UserCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-lg text-on-surface">
                    {portalUser.name}
                  </span>
                  <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                    {portalUser.role === 'parent' ? 'Parent Account' : 'Student'} · {portalUser.className}
                  </span>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
              >
                <span>Sign In to Portal</span>
              </button>
            )}
          </div>

          {/* Portal Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Portal sections"
            className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-md bg-surface-container border border-outline-variant w-fit"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* TAB 1: Attendance & Timetable */}
        {activeTab === 'attendance' && (
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="p-5 rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface-variant">
                  Session Attendance (Jul–Dec)
                </span>
                <span className="font-display text-headline-lg text-primary tabular-nums">
                  {overallPct}%
                </span>
                <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                  {totalPresent} / {totalDays} working days
                </span>
              </div>
              <div className="p-5 rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface-variant">
                  Morning Assembly
                </span>
                <span className="font-display text-headline-lg text-primary tabular-nums">
                  7:30 AM
                </span>
                <span className="font-body text-body-md text-on-surface-variant">
                  Mon–Sat · Main Courtyard
                </span>
              </div>
              <div className="p-5 rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface-variant">
                  Minimum Requirement
                </span>
                <span className="font-display text-headline-lg text-secondary tabular-nums">
                  75%
                </span>
                <span className="font-body text-body-md text-on-surface-variant">
                  Required for RBSE board exams
                </span>
              </div>
            </div>

            {/* Monthly Attendance Chart (clean Tailwind bars) */}
            <div className="p-6 rounded-lg bg-surface-container-lowest border border-outline-variant flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-headline text-title-lg text-on-surface">
                  Monthly Attendance Overview
                </h2>
                <span className="font-mono text-mono-md text-on-surface-variant">
                  Academic Session 2026–27
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {MONTHLY_ATTENDANCE.map((m) => (
                  <div
                    key={m.month}
                    className="p-4 rounded bg-surface-container-low border border-outline-variant flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-on-surface">{m.month}</span>
                      <span className="font-mono text-mono-md text-primary tabular-nums">
                        {m.pct}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-variant overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${m.pct}%` }}
                      />
                    </div>
                    <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                      {m.present}/{m.total} days
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Timetable */}
            <div className="rounded-lg bg-surface-container-lowest border border-outline-variant overflow-hidden">
              <div className="p-6 border-b border-outline-variant flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-headline text-title-lg text-on-surface">
                    Weekly Class Timetable
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Select a class or stream to view daily periods and practical blocks.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CLASS_OPTIONS.map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setSelectedClass(cls)}
                      className={`px-3 py-1.5 rounded font-label text-label-md cursor-pointer transition-colors whitespace-nowrap ${
                        selectedClass === cls
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant text-label-md text-on-surface-variant">
                      <th className="py-3 px-4 font-semibold">Time</th>
                      <th className="py-3 px-4 font-semibold">Slot</th>
                      <th className="py-3 px-4 font-semibold">Mon</th>
                      <th className="py-3 px-4 font-semibold">Tue</th>
                      <th className="py-3 px-4 font-semibold">Wed</th>
                      <th className="py-3 px-4 font-semibold">Thu</th>
                      <th className="py-3 px-4 font-semibold">Fri</th>
                      <th className="py-3 px-4 font-semibold">Sat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant text-body-md">
                    {schedule.map((row) => (
                      <tr
                        key={row.time}
                        className={row.period === 'Mid-Break' ? 'bg-surface-container/60' : ''}
                      >
                        <td className="py-3.5 px-4 font-mono text-mono-md text-on-surface-variant tabular-nums whitespace-nowrap">
                          {row.time}
                        </td>
                        <td className="py-3.5 px-4 font-label text-label-md text-primary whitespace-nowrap">
                          {row.period}
                        </td>
                        <td className="py-3.5 px-4 text-on-surface">{row.mon}</td>
                        <td className="py-3.5 px-4 text-on-surface">{row.tue}</td>
                        <td className="py-3.5 px-4 text-on-surface">{row.wed}</td>
                        <td className="py-3.5 px-4 text-on-surface">{row.thu}</td>
                        <td className="py-3.5 px-4 text-on-surface">{row.fri}</td>
                        <td className="py-3.5 px-4 text-on-surface">{row.sat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Exam Results */}
        {activeTab === 'results' && (
          <div className="flex flex-col gap-8">
            <div className="p-6 rounded-lg bg-surface-container-lowest border border-outline-variant flex flex-col gap-4 no-print">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-title-lg text-on-surface">
                    RBSE &amp; School Examination Results
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Enter your school roll number to view and print your half-yearly provisional marklist.
                  </p>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSearchResult();
                  }}
                  className="flex flex-wrap items-center gap-2 w-full sm:w-auto"
                >
                  <div className="relative flex-1 sm:w-56">
                    <Search
                      className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={rollInput}
                      onChange={(e) => setRollInput(e.target.value)}
                      placeholder="Roll No. (e.g. 2026101)"
                      aria-label="Enter student roll number"
                      className="w-full pl-9 pr-3 py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-mono text-mono-md focus:outline-none focus:border-primary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
                  >
                    View Marklist
                  </button>
                </form>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-label-md text-on-surface-variant">
                <span>Sample records:</span>
                {STUDENT_RESULTS.map((rec) => (
                  <button
                    key={rec.rollNo}
                    type="button"
                    onClick={() => handleSearchResult(rec.rollNo)}
                    className="font-mono text-mono-md text-primary hover:underline cursor-pointer"
                  >
                    {rec.rollNo} ({rec.className})
                  </button>
                ))}
              </div>
            </div>

            {resultError && (
              <div className="p-5 rounded-md bg-error-container text-on-error-container font-body text-body-md">
                {resultError}
              </div>
            )}

            {selectedResult && (() => {
              const totalObtained = selectedResult.subjects.reduce(
                (acc, s) => acc + s.theory + s.practical,
                0
              );
              const totalMax = selectedResult.subjects.reduce((acc, s) => acc + s.max, 0);
              const percentage = ((totalObtained / totalMax) * 100).toFixed(1);

              return (
                <div className="rounded-lg bg-surface-container-lowest border border-outline-variant overflow-hidden">
                  <div className="bg-primary text-on-primary p-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-md text-on-primary-container">
                        PROVISIONAL MARKLIST · {selectedResult.session.toUpperCase()}
                      </span>
                      <h3 className="font-headline text-headline-md text-on-primary">
                        {selectedResult.name}
                      </h3>
                      <span className="font-body text-body-md text-on-primary-container">
                        S/D of {selectedResult.fatherName} · {selectedResult.className} ({selectedResult.stream})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-container-lowest text-primary font-label text-label-md hover:bg-surface-container-low cursor-pointer no-print"
                    >
                      <Printer className="w-4 h-4" aria-hidden="true" />
                      <span>Print Marklist</span>
                    </button>
                  </div>

                  <div className="p-6 flex flex-col gap-6">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-outline-variant">
                      <div className="flex flex-col">
                        <span className="font-label text-label-md text-on-surface-variant">Roll Number</span>
                        <span className="font-mono text-title-md text-on-surface tabular-nums">
                          {selectedResult.rollNo}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label text-label-md text-on-surface-variant">Total Marks</span>
                        <span className="font-mono text-title-md text-on-surface tabular-nums">
                          {totalObtained} / {totalMax}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label text-label-md text-on-surface-variant">Percentage</span>
                        <span className="font-mono text-title-md text-primary tabular-nums">
                          {percentage}%
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label text-label-md text-on-surface-variant">Result</span>
                        <span className="font-label text-label-lg text-success">
                          {selectedResult.resultStatus}
                        </span>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-surface-container-low border-b border-outline-variant text-label-md text-on-surface-variant">
                            <th className="py-3 px-4 font-semibold">Subject</th>
                            <th className="py-3 px-4 font-semibold text-right">Theory</th>
                            <th className="py-3 px-4 font-semibold text-right">Practical / Internal</th>
                            <th className="py-3 px-4 font-semibold text-right">Total</th>
                            <th className="py-3 px-4 font-semibold text-right">Max</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant text-body-md">
                          {selectedResult.subjects.map((sub) => (
                            <tr key={sub.name}>
                              <td className="py-3 px-4 text-on-surface font-medium">{sub.name}</td>
                              <td className="py-3 px-4 text-right font-mono tabular-nums text-on-surface-variant">
                                {sub.theory}
                              </td>
                              <td className="py-3 px-4 text-right font-mono tabular-nums text-on-surface-variant">
                                {sub.practical}
                              </td>
                              <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-on-surface">
                                {sub.theory + sub.practical}
                              </td>
                              <td className="py-3 px-4 text-right font-mono tabular-nums text-on-surface-variant">
                                {sub.max}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 3: Scholarships & Welfare Schemes */}
        {activeTab === 'scholarships' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SCHOLARSHIP_SCHEMES.map((scheme) => (
              <article
                key={scheme.id}
                className="rounded-lg bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                        scheme.status === 'Open'
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-primary-container text-on-primary-container'
                      }`}
                    >
                      {scheme.status}
                    </span>
                    <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                      {scheme.deadline}
                    </span>
                  </div>

                  <h3 className="font-headline text-title-lg text-on-surface">
                    {scheme.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    <span className="font-semibold text-on-surface">Eligibility: </span>
                    {scheme.eligibility}
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    <span className="font-semibold text-on-surface">Benefit: </span>
                    {scheme.benefit}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface">
                    Required Documents
                  </span>
                  <ul className="flex flex-col gap-1.5">
                    {scheme.documents.map((doc) => (
                      <li
                        key={doc}
                        className="flex items-center gap-2 font-body text-body-md text-on-surface-variant"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
