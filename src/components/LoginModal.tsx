import { FormEvent, useEffect, useState } from 'react';
import { LockOpen, X } from 'lucide-react';
import { PortalUser } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: PortalUser) => void;
}

export function LoginModal({ isOpen, onClose, onLogin }: LoginModalProps) {
  const [role, setRole] = useState<'parent' | 'student'>('parent');
  const [identifier, setIdentifier] = useState('');
  const [name, setName] = useState('');
  const [className, setClassName] = useState('Class XII • Arts');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const displayName =
      name.trim() || (role === 'parent' ? 'Shri Ramesh Choudhary' : 'Aarav Choudhary');
    onLogin({
      role,
      name: displayName,
      identifier: identifier.trim() || '2026101',
      className,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-lg bg-surface-container-lowest border border-outline-variant shadow-xl animate-modal-enter overflow-hidden">
        <div className="px-6 py-5 bg-primary text-on-primary flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-md text-on-primary-container">
              GSSS KALRI PORTAL
            </span>
            <h2 id="login-modal-title" className="font-headline text-headline-md text-on-primary">
              Parent &amp; Student Login
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded text-on-primary-container hover:text-on-primary hover:bg-primary-container cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-md bg-surface-container border border-outline-variant">
            <button
              type="button"
              onClick={() => setRole('parent')}
              className={`py-2 rounded font-label text-label-md transition-colors cursor-pointer ${
                role === 'parent'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Parent Login
            </button>
            <button
              type="button"
              onClick={() => setRole('student')}
              className={`py-2 rounded font-label text-label-md transition-colors cursor-pointer ${
                role === 'student'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Student Login
            </button>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">
              {role === 'parent' ? 'Parent / Guardian Name' : 'Student Name'}
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={role === 'parent' ? 'e.g. Shri Ramesh Choudhary' : 'e.g. Aarav Choudhary'}
              className="px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none focus:border-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">
              {role === 'parent' ? 'Registered Mobile or Roll No.' : 'Student Roll Number'}
            </span>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. 2026101"
              className="px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-mono text-mono-md focus:outline-none focus:border-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">Class &amp; Stream</span>
            <select
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none focus:border-primary"
            >
              <option>Class XII • Arts</option>
              <option>Class X • Secondary</option>
            </select>
          </label>

          <button
            type="submit"
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container cursor-pointer transition-colors"
          >
            <LockOpen className="w-4 h-4" aria-hidden="true" />
            <span>Continue to Portal</span>
          </button>
        </form>
      </div>
    </div>
  );
}
