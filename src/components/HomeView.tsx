import { useState, useRef, KeyboardEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Calculator,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Download,
  FileEdit,
  FlaskConical,
  Globe2,
  MapPin,
  Megaphone,
  Monitor,
  Trophy,
  Users,
  Utensils,
} from 'lucide-react';
import {
  ACADEMIC_STREAMS,
  SCHOOL_IMAGES,
  SCHOOL_NOTICES,
  downloadAdmissionFormTemplate,
} from '../data/schoolData';
import { AcademicFeature, AcademicStreamId, AppView, PortalTab, SchoolNotice } from '../types';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenPortalTab: (tab: PortalTab) => void;
  onOpenAdmission: () => void;
  onSelectNotice: (notice: SchoolNotice) => void;
}

function FeatureIcon({ icon }: { icon: AcademicFeature['icon'] }) {
  const cls = 'w-5 h-5 text-primary shrink-0';
  switch (icon) {
    case 'science':
      return <FlaskConical className={cls} aria-hidden="true" />;
    case 'computer':
      return <Monitor className={cls} aria-hidden="true" />;
    case 'calculate':
      return <Calculator className={cls} aria-hidden="true" />;
    case 'menu_book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'public':
      return <Globe2 className={cls} aria-hidden="true" />;
    case 'campaign':
      return <Megaphone className={cls} aria-hidden="true" />;
    case 'sports_cricket':
      return <Trophy className={cls} aria-hidden="true" />;
    case 'restaurant':
      return <Utensils className={cls} aria-hidden="true" />;
  }
}

function getNoticeCategoryStyle(category: SchoolNotice['category']) {
  switch (category) {
    case 'Admissions':
      return 'bg-secondary-container text-on-secondary-container';
    case 'Events':
      return 'bg-primary-container text-on-primary-container';
    case 'Scholarships':
      return 'bg-secondary-container/70 text-on-secondary-container';
    case 'Examinations':
    default:
      return 'bg-surface-variant text-on-surface-variant';
  }
}

export function HomeView({
  onNavigate,
  onOpenPortalTab,
  onOpenAdmission,
  onSelectNotice,
}: HomeViewProps) {
  const [activeStreamId, setActiveStreamId] = useState<AcademicStreamId>('arts');
  const [downloadedMessage, setDownloadedMessage] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStream =
    ACADEMIC_STREAMS.find((s) => s.id === activeStreamId) || ACADEMIC_STREAMS[0];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % ACADEMIC_STREAMS.length;
    else if (e.key === 'ArrowLeft')
      nextIndex = (index - 1 + ACADEMIC_STREAMS.length) % ACADEMIC_STREAMS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = ACADEMIC_STREAMS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveStreamId(ACADEMIC_STREAMS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleDownloadForm = () => {
    downloadAdmissionFormTemplate();
    setDownloadedMessage(true);
    window.setTimeout(() => setDownloadedMessage(false), 3500);
  };

  return (
    <div id="top" className="flex-1">
      {/* Asymmetric Split Hero */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                Admissions Open 2026–27
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                Classes VI to XII
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Empowering Students for a Brighter Tomorrow in Kalri
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Government Senior Secondary School, Kalri provides accessible, disciplined, and modern education across Arts &amp; Humanities and Classes VI–X foundation—nurturing academic excellence and community values.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onOpenAdmission}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
              >
                <FileEdit className="w-4 h-4" aria-hidden="true" />
                <span>Apply for Admission</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('home', 'academics')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-outline-variant bg-surface-container-lowest text-primary font-label text-label-lg hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
              >
                <span>Explore Streams</span>
              </button>
            </div>

            {/* Key School Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 mt-2 border-t border-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="font-display text-headline-lg text-primary tabular-nums">100%</span>
                <span className="font-body text-body-md text-on-surface-variant">
                  Class XII Pass Rate
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-headline-lg text-primary tabular-nums">150+</span>
                <span className="font-body text-body-md text-on-surface-variant">
                  Enrolled Students
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-headline-lg text-primary tabular-nums">20+</span>
                <span className="font-body text-body-md text-on-surface-variant">
                  Qualified Faculty
                </span>
              </div>
            </div>
          </div>

          {/* Right Campus Showcase */}
          <div className="lg:col-span-6">
            <figure className="rounded-lg overflow-hidden bg-surface-container-lowest border border-outline-variant shadow-sm">
              <SafeImage
                src={SCHOOL_IMAGES.campusHero}
                alt="Welcome banner and main assembly courtyard of Govt. Sr. Sec. School, Kalri"
                className="w-full h-80 lg:h-96 object-cover"
                fallbackTitle="Kalri Campus • Main Assembly Courtyard"
              />
              <figcaption className="px-5 py-3.5 bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-label text-label-md text-on-surface">
                    Kalri Campus · Main Assembly Courtyard
                  </span>
                </div>
                <span className="font-mono text-mono-md text-on-surface-variant tabular-nums whitespace-nowrap">
                  Est. 1968
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Student & Parent Portal Quick Access */}
      <section
        id="portal"
        className="bg-surface-container-low border-y border-outline-variant py-12"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-on-surface">
                Student &amp; Parent Portal
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Direct access to daily academic schedules, board results, and student welfare schemes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portal')}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline cursor-pointer"
            >
              <span>Go to Full Portal</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            <button
              type="button"
              onClick={() => onOpenPortalTab('attendance')}
              className="group text-left flex flex-col justify-between gap-3 p-5 rounded-md bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors duration-150 h-full cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3 w-full">
                <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                  <CalendarDays className="w-5 h-5" aria-hidden="true" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                  Attendance &amp; Timetable
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Daily class schedules and monthly attendance summaries.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenPortalTab('results')}
              className="group text-left flex flex-col justify-between gap-3 p-5 rounded-md bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors duration-150 h-full cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3 w-full">
                <div className="w-10 h-10 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                  Exam Results
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Download half-yearly, annual, and RBSE board marklists.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenPortalTab('scholarships')}
              className="group text-left flex flex-col justify-between gap-3 p-5 rounded-md bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors duration-150 h-full cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3 w-full">
                <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                  Scholarships &amp; Schemes
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  State merit scholarships, free textbooks, and cycle distribution.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('faculty')}
              className="group text-left flex flex-col justify-between gap-3 p-5 rounded-md bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors duration-150 h-full cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3 w-full">
                <div className="w-10 h-10 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                  Faculty Directory
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Connect with subject lecturers and class mentors.
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Academics & Streams (Interactive Tabs) */}
      <section id="academics" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Academics &amp; Senior Secondary Streams
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Structured RBSE curriculum from Class VI to XII with dedicated laboratories, library resources, and experienced subject lecturers.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div
              role="tablist"
              aria-label="Academic Streams"
              className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-md bg-surface-container border border-outline-variant w-fit"
            >
              {ACADEMIC_STREAMS.map((stream, index) => {
                const isSelected = stream.id === activeStreamId;
                return (
                  <button
                    key={stream.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    role="tab"
                    id={`tab-${stream.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${stream.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveStreamId(stream.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`px-4 py-2 rounded font-label text-label-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isSelected
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    {stream.tabLabel}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${activeStream.id}`}
              aria-labelledby={`tab-${activeStream.id}`}
              tabIndex={0}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-8 rounded-lg bg-surface-container-lowest border border-outline-variant items-center"
            >
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-mono-md text-secondary">
                    {activeStream.kicker}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {activeStream.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {activeStream.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeStream.features.map((feat) => (
                    <div
                      key={feat.title}
                      className="p-4 rounded bg-surface-container-low border border-outline-variant flex items-start gap-3"
                    >
                      <FeatureIcon icon={feat.icon} />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-title-md text-on-surface">
                          {feat.title}
                        </span>
                        <span className="font-body text-body-md text-on-surface-variant">
                          {feat.subtitle}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2 border-t border-outline-variant text-body-md text-on-surface-variant">
                  <span className="font-label text-label-md text-on-surface">Core Subjects:</span>
                  {activeStream.subjects.map((subj, idx) => (
                    <span key={subj} className="inline-flex items-center gap-3">
                      <span>{subj}</span>
                      {idx < activeStream.subjects.length - 1 && (
                        <span aria-hidden="true" className="text-outline-variant">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <SafeImage
                  src={activeStream.image}
                  alt={activeStream.imageAlt}
                  className="w-full h-64 lg:h-72 object-cover rounded-md border border-outline-variant"
                  fallbackTitle={activeStream.tabLabel}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions & Campus Noticeboard Split */}
      <section
        id="admissions"
        className="bg-surface-container-low border-y border-outline-variant py-16"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Admissions Card */}
          <div className="lg:col-span-5 rounded-lg bg-primary text-on-primary p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-md text-on-primary-container">
                ADMISSIONS 2026–27
              </span>
              <h2 className="font-headline text-headline-lg text-on-primary">
                Begin Your Enrollment at Kalri
              </h2>
              <p className="font-body text-body-md text-on-primary-container text-pretty">
                Zero tuition fee for eligible government school students. Visit the admission desk between 8:00 AM and 1:00 PM or submit an inquiry online.
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-primary-container">
              <span className="font-label text-label-lg text-on-primary">Required Documents</span>
              <ul className="flex flex-col gap-2.5">
                <li className="flex items-center gap-2.5 font-body text-body-md text-on-primary">
                  <CheckCircle2 className="w-4 h-4 text-on-primary-container shrink-0" aria-hidden="true" />
                  <span>Previous School Transfer Certificate (TC)</span>
                </li>
                <li className="flex items-center gap-2.5 font-body text-body-md text-on-primary">
                  <CheckCircle2 className="w-4 h-4 text-on-primary-container shrink-0" aria-hidden="true" />
                  <span>Last Annual Marksheet &amp; Jan Aadhaar</span>
                </li>
                <li className="flex items-center gap-2.5 font-body text-body-md text-on-primary">
                  <CheckCircle2 className="w-4 h-4 text-on-primary-container shrink-0" aria-hidden="true" />
                  <span>2 Passport-size Photographs</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadForm}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-surface-container-lowest text-primary font-label text-label-lg hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
              >
                {downloadedMessage ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-success" aria-hidden="true" />
                    <span>Form Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Admission Form</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onOpenAdmission}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-on-primary-container/40 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" aria-hidden="true" />
                <span>Submit Online Inquiry</span>
              </button>
            </div>
          </div>

          {/* Right: Campus News & Official Notices */}
          <div id="news" className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Campus News &amp; Notices
                </h2>
                <span className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-secondary text-on-secondary font-label text-label-sm tabular-nums">
                  {SCHOOL_NOTICES.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('notices')}
                className="font-label text-label-lg text-primary hover:underline cursor-pointer"
              >
                All Circulars
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {SCHOOL_NOTICES.map((notice) => (
                <article
                  key={notice.id}
                  className="p-5 rounded-md bg-surface-container-lowest border border-outline-variant hover:border-outline transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                        {notice.date}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${getNoticeCategoryStyle(
                          notice.category
                        )}`}
                      >
                        {notice.category}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-md text-on-surface">
                      {notice.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {notice.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectNotice(notice)}
                    className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:underline shrink-0 cursor-pointer self-start sm:self-center"
                  >
                    <span>Read</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="rounded-lg bg-surface-container-lowest border border-outline-variant p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-3 flex justify-center lg:justify-start">
            <SafeImage
              src={SCHOOL_IMAGES.principal}
              alt="Principal of Govt. Sr. Sec. School, Kalri"
              className="w-48 h-48 rounded-lg object-cover object-top border border-outline-variant"
              fallbackTitle="Principal"
            />
          </div>
          <div className="lg:col-span-9 flex flex-col gap-4">
            <span className="font-mono text-mono-md text-secondary">
              FROM THE PRINCIPAL&apos;S DESK
            </span>
            <blockquote className="font-headline text-headline-md text-on-surface text-pretty">
              “Our mission at Govt. Sr. Sec. School, Kalri is to ensure every student—regardless of background—receives strong foundational learning, scientific curiosity, and ethical grounding.”
            </blockquote>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant">
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  Mr. Pawan Poniya
                </span>
                <span className="font-body text-body-md text-on-surface-variant">
                  Principal · Govt. Sr. Sec. School, Kalri
                </span>
              </div>
              <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                Office Hours: Mon–Sat, 10:00 AM – 4:30 PM
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
