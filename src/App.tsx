import { useEffect, useState } from 'react';
import { AdmissionModal } from './components/AdmissionModal';
import { FacultyDirectoryView } from './components/FacultyDirectoryView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LoginModal } from './components/LoginModal';
import { NoticeModal } from './components/NoticeModal';
import { NoticesArchiveView } from './components/NoticesArchiveView';
import { PortalView } from './components/PortalView';
import {
  AdmissionApplication,
  AppView,
  PortalTab,
  PortalUser,
  SchoolNotice,
} from './types';

const STORAGE_KEYS = {
  user: 'gsss_kalri_portal_user',
  bookmarks: 'gsss_kalri_bookmarked_notices',
  applications: 'gsss_kalri_admission_applications',
};

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [portalTab, setPortalTab] = useState<PortalTab>('attendance');
  const [admissionOpen, setAdmissionOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState<SchoolNotice | null>(null);

  const [portalUser, setPortalUser] = useState<PortalUser | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.user);
      return raw ? (JSON.parse(raw) as PortalUser) : null;
    } catch {
      return null;
    }
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.bookmarks);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [, setApplications] = useState<AdmissionApplication[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.applications);
      return raw ? (JSON.parse(raw) as AdmissionApplication[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      if (portalUser) {
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(portalUser));
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [portalUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedIds]);

  const handleNavigate = (view: AppView, sectionId?: string) => {
    setCurrentView(view);
    if (view === 'home' && sectionId && sectionId !== 'top') {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenPortalTab = (tab: PortalTab) => {
    setPortalTab(tab);
    setCurrentView('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmitApplication = (app: AdmissionApplication) => {
    setApplications((prev) => {
      const updated = [app, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.applications, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  };

  const handleNoticeAction = (action: NonNullable<SchoolNotice['ctaAction']>) => {
    if (action === 'admission') {
      setAdmissionOpen(true);
    } else if (action === 'portal-results') {
      handleOpenPortalTab('results');
    } else if (action === 'portal-scholarships') {
      handleOpenPortalTab('scholarships');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        currentView={currentView}
        portalUser={portalUser}
        onNavigate={handleNavigate}
        onOpenLogin={() => setLoginOpen(true)}
        onLogout={() => setPortalUser(null)}
        onOpenAdmission={() => setAdmissionOpen(true)}
      />

      <main className="flex-1 flex flex-col">
        {currentView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenPortalTab={handleOpenPortalTab}
            onOpenAdmission={() => setAdmissionOpen(true)}
            onSelectNotice={setSelectedNotice}
          />
        )}
        {currentView === 'faculty' && (
          <FacultyDirectoryView onNavigate={handleNavigate} />
        )}
        {currentView === 'portal' && (
          <PortalView
            activeTab={portalTab}
            portalUser={portalUser}
            onChangeTab={setPortalTab}
            onNavigate={handleNavigate}
            onOpenLogin={() => setLoginOpen(true)}
          />
        )}
        {currentView === 'notices' && (
          <NoticesArchiveView
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onNavigate={handleNavigate}
            onSelectNotice={setSelectedNotice}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <AdmissionModal
        isOpen={admissionOpen}
        onClose={() => setAdmissionOpen(false)}
        onSubmitApplication={handleSubmitApplication}
      />

      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onLogin={(user) => {
          setPortalUser(user);
          handleNavigate('portal');
        }}
      />

      <NoticeModal
        notice={selectedNotice}
        isBookmarked={selectedNotice ? bookmarkedIds.includes(selectedNotice.id) : false}
        onClose={() => setSelectedNotice(null)}
        onToggleBookmark={handleToggleBookmark}
        onAction={handleNoticeAction}
      />
    </div>
  );
}
