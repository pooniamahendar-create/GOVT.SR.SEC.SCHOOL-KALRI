import { useMemo, useState } from 'react';
import { ArrowLeft, Bookmark, ChevronRight, Search } from 'lucide-react';
import { SCHOOL_NOTICES } from '../data/schoolData';
import { AppView, NoticeCategory, SchoolNotice } from '../types';

interface NoticesArchiveViewProps {
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onNavigate: (view: AppView) => void;
  onSelectNotice: (notice: SchoolNotice) => void;
}

const CATEGORIES: Array<'All' | NoticeCategory | 'Saved'> = [
  'All',
  'Admissions',
  'Events',
  'Examinations',
  'Scholarships',
  'Saved',
];

function getCategoryClass(category: NoticeCategory) {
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

export function NoticesArchiveView({
  bookmarkedIds,
  onToggleBookmark,
  onNavigate,
  onSelectNotice,
}: NoticesArchiveViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | NoticeCategory | 'Saved'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SCHOOL_NOTICES.filter((n) => {
      if (selectedCategory === 'Saved' && !bookmarkedIds.includes(n.id)) return false;
      if (
        selectedCategory !== 'All' &&
        selectedCategory !== 'Saved' &&
        n.category !== selectedCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.circularNo.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery, bookmarkedIds]);

  return (
    <div className="flex-1 bg-surface">
      <section className="bg-surface-container-low border-b border-outline-variant py-10">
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
                OFFICIAL CIRCULARS · 2026–27
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-on-surface">
                News, Events &amp; Notices
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant">
                Stay updated with official school circulars, counseling dates, practical schedules, and student welfare notices.
              </p>
            </div>

            <div className="relative w-full sm:w-80">
              <Search
                className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search circulars or ref no..."
                aria-label="Search circulars"
                className="w-full pl-10 pr-4 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const label = cat === 'Saved' ? `Saved (${bookmarkedIds.length})` : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-4">
        {filtered.length === 0 ? (
          <div className="rounded-lg bg-surface-container-lowest border border-outline-variant p-12 text-center flex flex-col items-center gap-3">
            <span className="font-headline text-title-lg text-on-surface">
              No notices found
            </span>
            <p className="font-body text-body-md text-on-surface-variant">
              Adjust your category filter or search query to see available circulars.
            </p>
          </div>
        ) : (
          filtered.map((notice) => {
            const isSaved = bookmarkedIds.includes(notice.id);
            return (
              <article
                key={notice.id}
                className="p-6 rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="flex flex-col gap-1.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                      {notice.date}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${getCategoryClass(
                        notice.category
                      )}`}
                    >
                      {notice.category}
                    </span>
                    <span className="font-mono text-mono-md text-on-surface-variant">
                      Ref: {notice.circularNo}
                    </span>
                  </div>
                  <h2 className="font-headline text-title-lg text-on-surface">
                    {notice.title}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {notice.summary}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(notice.id)}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark circular'}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded border font-label text-label-md cursor-pointer transition-colors ${
                      isSaved
                        ? 'border-primary bg-primary-container text-on-primary-container'
                        : 'border-outline-variant text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" aria-hidden="true" />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectNotice(notice)}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container cursor-pointer transition-colors"
                  >
                    <span>Read</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
