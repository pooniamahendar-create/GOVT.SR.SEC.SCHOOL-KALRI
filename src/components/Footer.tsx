import { Landmark } from 'lucide-react';
import { AppView } from '../types';

interface FooterProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-primary text-on-primary py-12 no-print">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Landmark className="w-6 h-6 text-on-primary-container shrink-0" aria-hidden="true" />
            <span className="font-headline text-title-lg text-on-primary">
              Govt. Sr. Sec. School, Kalri
            </span>
          </div>
          <p className="font-body text-body-md text-on-primary-container max-w-sm">
            राजकीय उच्च माध्यमिक विद्यालय, कालरी — Affiliated to Board of Secondary Education, Rajasthan (RBSE).
          </p>
          <span className="font-mono text-mono-md text-on-primary-container/80 tabular-nums pt-1">
            Established 1968 · Classes VI–XII
          </span>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5">
          <span className="font-label text-label-lg text-on-primary">Quick Links</span>
          <button
            type="button"
            onClick={() => onNavigate('home', 'academics')}
            className="text-left font-body text-body-md text-on-primary-container hover:text-on-primary hover:underline cursor-pointer"
          >
            Academics &amp; Streams
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'admissions')}
            className="text-left font-body text-body-md text-on-primary-container hover:text-on-primary hover:underline cursor-pointer"
          >
            Admissions 2026–27
          </button>
          <button
            type="button"
            onClick={() => onNavigate('notices')}
            className="text-left font-body text-body-md text-on-primary-container hover:text-on-primary hover:underline cursor-pointer"
          >
            Notices &amp; Circulars
          </button>
          <button
            type="button"
            onClick={() => onNavigate('faculty')}
            className="text-left font-body text-body-md text-on-primary-container hover:text-on-primary hover:underline cursor-pointer"
          >
            Faculty Directory
          </button>
          <button
            type="button"
            onClick={() => onNavigate('portal')}
            className="text-left font-body text-body-md text-on-primary-container hover:text-on-primary hover:underline cursor-pointer"
          >
            Student &amp; Parent Portal
          </button>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2.5">
          <span className="font-label text-label-lg text-on-primary">Campus Contact</span>
          <span className="font-body text-body-md text-on-primary-container">
            Main School Road, Kalri, Rajasthan
          </span>
          <span className="font-mono text-mono-md text-on-primary-container tabular-nums">
            Mon–Sat · 7:30 AM – 1:30 PM
          </span>
          <a
            href="mailto:office@gssskalri.edu.in"
            className="font-body text-body-md text-on-primary-container hover:text-on-primary hover:underline w-fit"
          >
            office@gssskalri.edu.in
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-primary-container flex flex-wrap items-center justify-between gap-4 text-label-md text-on-primary-container/80">
        <span>© 2026 Government Senior Secondary School, Kalri. All rights reserved.</span>
        <span>Department of Education, Government of Rajasthan</span>
      </div>
    </footer>
  );
}
