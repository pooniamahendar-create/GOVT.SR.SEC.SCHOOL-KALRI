import { useEffect } from 'react';
import { Bookmark, Printer, X } from 'lucide-react';
import { SchoolNotice } from '../types';

interface NoticeModalProps {
  notice: SchoolNotice | null;
  isBookmarked: boolean;
  onClose: () => void;
  onToggleBookmark: (id: string) => void;
  onAction: (action: NonNullable<SchoolNotice['ctaAction']>) => void;
}

export function NoticeModal({
  notice,
  isBookmarked,
  onClose,
  onToggleBookmark,
  onAction,
}: NoticeModalProps) {
  useEffect(() => {
    if (!notice) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [notice, onClose]);

  if (!notice) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-surface-container-lowest border border-outline-variant shadow-xl animate-modal-enter">
        <div className="px-6 py-5 bg-surface-container-low border-b border-outline-variant flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                {notice.date}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                {notice.category}
              </span>
              <span className="font-mono text-mono-md text-on-surface-variant">
                Ref: {notice.circularNo}
              </span>
            </div>
            <h2 id="notice-modal-title" className="font-headline text-headline-md text-on-surface">
              {notice.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close circular"
            className="p-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4">
          {notice.body.map((paragraph, i) => (
            <p key={i} className="font-body text-body-lg text-on-surface leading-relaxed">
              {paragraph}
            </p>
          ))}

          <div className="mt-2 pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4 text-body-md text-on-surface-variant">
            <span>
              Issued by: <strong className="text-on-surface">{notice.issuedBy}</strong>
            </span>
            {notice.deadline && (
              <span className="font-mono text-mono-md text-secondary tabular-nums">
                Key Date: {notice.deadline}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant no-print">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleBookmark(notice.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded border font-label text-label-md cursor-pointer transition-colors ${
                  isBookmarked
                    ? 'border-primary bg-primary-container text-on-primary-container'
                    : 'border-outline-variant text-on-surface-variant hover:text-primary'
                }`}
              >
                <Bookmark className="w-4 h-4" aria-hidden="true" />
                <span>{isBookmarked ? 'Saved' : 'Save Circular'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-outline-variant text-on-surface-variant hover:text-primary font-label text-label-md cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print</span>
              </button>
            </div>

            {notice.ctaLabel && notice.ctaAction && notice.ctaAction !== 'notice' && (
              <button
                type="button"
                onClick={() => {
                  const action = notice.ctaAction!;
                  onClose();
                  onAction(action);
                }}
                className="px-5 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container cursor-pointer transition-colors"
              >
                {notice.ctaLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
