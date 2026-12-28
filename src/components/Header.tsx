import { useState } from 'react';
import { Landmark, LockOpen, Menu, X, LogOut } from 'lucide-react';
import { AppView, PortalUser } from '../types';

interface HeaderProps {
  currentView: AppView;
  portalUser: PortalUser | null;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenLogin: () => void;
  onLogout: () => void;
  onOpenAdmission: () => void;
}

export function Header({
  currentView,
  portalUser,
  onNavigate,
  onOpenLogin,
  onLogout,
  onOpenAdmission,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ label: string; view: AppView; sectionId?: string; isActive: boolean }> = [
    { label: 'Home', view: 'home', sectionId: 'top', isActive: currentView === 'home' },
    { label: 'Academics', view: 'home', sectionId: 'academics', isActive: false },
    { label: 'Faculty', view: 'faculty', isActive: currentView === 'faculty' },
    { label: 'Admissions', view: 'home', sectionId: 'admissions', isActive: false },
    { label: 'News & Events', view: 'notices', isActive: currentView === 'notices' },
    { label: 'Portal', view: 'portal', isActive: currentView === 'portal' },
  ];

  const handleNavClick = (view: AppView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <>
      {/* Top Utility Notice Bar */}
      <div className="bg-primary text-on-primary py-2 px-6 no-print">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <span
              role="status"
              aria-label="Active announcement"
              className="inline-block w-2 h-2 rounded-full bg-secondary-container shrink-0"
            />
            <span className="font-body text-body-md text-on-primary">
              Admissions open for Academic Session 2026–27 (Classes VI–XII) · Last date: 1 April 2026
            </span>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <span className="hidden sm:inline font-mono text-mono-md text-on-primary-container tabular-nums">
              RBSE Affiliated · Hindi Medium
            </span>
            <button
              type="button"
              onClick={() => handleNavClick('portal')}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-on-primary hover:underline cursor-pointer whitespace-nowrap"
            >
              <LockOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Student Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant no-print">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => handleNavClick('home', 'top')}
            className="flex items-center gap-3 text-left cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
          >
            <div className="w-11 h-11 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Landmark className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-on-surface whitespace-nowrap">
                Govt. Sr. Sec. School, Kalri
              </span>
              <span className="font-body text-label-md text-on-surface-variant whitespace-nowrap" style={{ fontFamily: 'var(--font-devanagari)' }}>
                राजकीय उच्च माध्यमिक विद्यालय, कालरी
              </span>
            </div>
          </button>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.view, item.sectionId)}
                className={`font-label text-label-lg pb-1 border-b-2 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  item.isActive
                    ? 'text-primary border-primary'
                    : 'text-on-surface-variant border-transparent hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            {portalUser ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleNavClick('portal')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-outline-variant bg-surface-container-low text-primary font-label text-label-lg hover:bg-surface-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>{portalUser.name}</span>
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Sign out"
                  aria-label="Sign out"
                  className="inline-flex items-center justify-center p-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-primary font-label text-label-lg hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Parent Login</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenAdmission}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>Apply Now</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-6 py-4 flex flex-col gap-3">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.view, item.sectionId)}
                  className={`text-left px-3 py-2.5 rounded font-label text-label-lg transition-colors cursor-pointer ${
                    item.isActive
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-outline-variant">
              {portalUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-primary font-label text-label-lg"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out ({portalUser.name})</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLogin();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-primary font-label text-label-lg"
                >
                  <span>Parent Login</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmission();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg"
              >
                <span>Apply Now</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
