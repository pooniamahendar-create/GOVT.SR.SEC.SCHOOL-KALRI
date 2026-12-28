import { useMemo, useState } from 'react';
import { ArrowLeft, Clock, GraduationCap, Mail, MapPin, Search } from 'lucide-react';
import { FACULTY_MEMBERS } from '../data/schoolData';
import { AppView, FacultyDepartment } from '../types';
import { SafeImage } from './SafeImage';

interface FacultyDirectoryViewProps {
  onNavigate: (view: AppView) => void;
}

const DEPARTMENTS: FacultyDepartment[] = [
  'All',
  'Administration',
  'Science',
  'Commerce',
  'Humanities',
  'Secondary & Sports',
];

export function FacultyDirectoryView({ onNavigate }: FacultyDirectoryViewProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<FacultyDepartment>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaculty = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FACULTY_MEMBERS.filter((member) => {
      const matchesDept =
        selectedDepartment === 'All' || member.department === selectedDepartment;
      if (!matchesDept) return false;
      if (!q) return true;
      return (
        member.name.toLowerCase().includes(q) ||
        member.role.toLowerCase().includes(q) ||
        member.department.toLowerCase().includes(q) ||
        member.subjects.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [selectedDepartment, searchQuery]);

  const principal = FACULTY_MEMBERS.find((m) => m.featured);

  return (
    <div className="flex-1 bg-surface">
      {/* Header Banner */}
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
                ACADEMIC STAFF · SESSION 2026–27
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-on-surface">
                Faculty Directory
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant">
                Connect with experienced subject lecturers, laboratory mentors, and administrative staff at Govt. Sr. Sec. School, Kalri.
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
                placeholder="Search by name or subject..."
                aria-label="Search faculty by name or subject"
                className="w-full pl-10 pr-4 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Department Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {DEPARTMENTS.map((dept) => {
              const active = selectedDepartment === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDepartment(dept)}
                  className={`px-3.5 py-1.5 rounded font-label text-label-md transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-10">
        {/* Principal Spotlight */}
        {selectedDepartment === 'All' && !searchQuery.trim() && principal && (
          <div className="rounded-lg bg-surface-container-lowest border border-outline-variant p-6 lg:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-3 flex justify-center md:justify-start">
              <SafeImage
                src={principal.photo || ''}
                alt={principal.name}
                className="w-40 h-40 rounded-lg object-cover object-top border border-outline-variant"
                fallbackTitle={principal.name}
              />
            </div>
            <div className="md:col-span-9 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-mono-md text-secondary">HEAD OF INSTITUTION</span>
                <span aria-hidden="true" className="text-outline-variant">·</span>
                <span className="font-body text-body-md text-on-surface-variant">
                  {principal.qualification}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-headline-md text-on-surface">{principal.name}</h2>
                <span className="font-body text-body-md text-on-surface-variant">
                  {principal.role} · {principal.experienceYears} years experience
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-outline-variant text-body-md text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>{principal.room}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-mono-md tabular-nums">
                  <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>{principal.officeHours}</span>
                </span>
                <a
                  href={`mailto:${principal.email}`}
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{principal.email}</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Faculty Grid */}
        {filteredFaculty.length === 0 ? (
          <div className="rounded-lg bg-surface-container-lowest border border-outline-variant p-12 text-center flex flex-col items-center gap-3">
            <span className="font-headline text-title-lg text-on-surface">
              No matching faculty members found
            </span>
            <p className="font-body text-body-md text-on-surface-variant">
              Try clearing your search or selecting a different department filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDepartment('All');
                setSearchQuery('');
              }}
              className="mt-2 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFaculty
              .filter((m) => !(selectedDepartment === 'All' && !searchQuery.trim() && m.featured))
              .map((member) => (
                <article
                  key={member.id}
                  className="rounded-md bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start gap-4">
                      {member.photo ? (
                        <SafeImage
                          src={member.photo}
                          alt={member.name}
                          className="w-14 h-14 rounded-md object-cover object-top border border-outline-variant shrink-0"
                          fallbackTitle={member.initials}
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-md bg-primary-container text-on-primary-container font-headline text-title-md flex items-center justify-center shrink-0">
                          {member.initials}
                        </div>
                      )}
                      <div className="flex flex-col min-w-0">
                        <h3 className="font-headline text-title-md text-on-surface">
                          {member.name}
                        </h3>
                        <span className="font-body text-body-md text-on-surface-variant">
                          {member.role}
                        </span>
                        <span className="font-mono text-mono-md text-secondary mt-1">
                          {member.department}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 text-body-md text-on-surface-variant">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                        <span>
                          {member.qualification} · {member.experienceYears} yrs exp.
                        </span>
                      </div>
                      <div className="text-on-surface font-medium">
                        {member.subjects.join(' · ')}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-outline-variant flex flex-col gap-1.5 text-label-md text-on-surface-variant">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span>{member.room}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-mono-md tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span>{member.officeHours}</span>
                    </div>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 text-primary hover:underline mt-0.5"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{member.email}</span>
                    </a>
                  </div>
                </article>
              ))}
          </div>
        )}
      </section>
    </div>
  );
}
