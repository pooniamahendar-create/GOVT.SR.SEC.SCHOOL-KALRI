import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Download, X } from 'lucide-react';
import { downloadAdmissionFormTemplate } from '../data/schoolData';
import { AdmissionApplication } from '../types';

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitApplication: (app: AdmissionApplication) => void;
}

export function AdmissionModal({
  isOpen,
  onClose,
  onSubmitApplication,
}: AdmissionModalProps) {
  const [studentName, setStudentName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [phone, setPhone] = useState('');
  const [targetClass, setTargetClass] = useState('Class XI');
  const [stream, setStream] = useState('Arts & Humanities');
  const [previousSchool, setPreviousSchool] = useState('');
  const [janAadhaar, setJanAadhaar] = useState('');
  const [error, setError] = useState('');
  const [submittedApp, setSubmittedApp] = useState<AdmissionApplication | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isSeniorSec = targetClass === 'Class XI' || targetClass === 'Class XII';

  const resetAndClose = () => {
    setSubmittedApp(null);
    setError('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !fatherName.trim() || !phone.trim()) {
      setError('Please enter student name, parent/guardian name, and contact mobile number.');
      return;
    }
    if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const newApp: AdmissionApplication = {
      id: `KLR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      studentName: studentName.trim(),
      fatherName: fatherName.trim(),
      phone: phone.trim(),
      targetClass,
      stream: isSeniorSec ? stream : 'General Foundation',
      previousSchool: previousSchool.trim() || 'Not specified',
      janAadhaar: janAadhaar.trim() || 'To be submitted at desk',
    };

    onSubmitApplication(newApp);
    setSubmittedApp(newApp);
    setError('');
    setStudentName('');
    setFatherName('');
    setPhone('');
    setPreviousSchool('');
    setJanAadhaar('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-lg bg-surface-container-lowest border border-outline-variant shadow-xl animate-modal-enter">
        <div className="px-6 py-5 bg-primary text-on-primary flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-md text-on-primary-container">
              SESSION 2026–27 · CLASSES VI–XII
            </span>
            <h2 id="admission-modal-title" className="font-headline text-headline-md text-on-primary">
              Admission Inquiry Form
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="p-1.5 rounded text-on-primary-container hover:text-on-primary hover:bg-primary-container cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedApp ? (
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3 p-4 rounded-md bg-primary-container text-on-primary-container">
                <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-title-md">
                    Admission Inquiry Submitted
                  </span>
                  <span className="font-body text-body-md">
                    Please carry your Transfer Certificate, last marksheet, and 2 photographs when visiting Hall 2 (8:00 AM – 1:00 PM).
                  </span>
                </div>
              </div>

              <div className="rounded-md bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-2.5 text-body-md">
                <div className="flex items-center justify-between border-b border-outline-variant pb-2">
                  <span className="text-on-surface-variant">Reference ID</span>
                  <span className="font-mono text-mono-md text-primary font-semibold tabular-nums">
                    {submittedApp.id}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">Student Name</span>
                  <span className="font-medium text-on-surface">{submittedApp.studentName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">Father / Guardian</span>
                  <span className="font-medium text-on-surface">{submittedApp.fatherName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">Class &amp; Stream</span>
                  <span className="font-medium text-on-surface">
                    {submittedApp.targetClass} · {submittedApp.stream}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">Contact Mobile</span>
                  <span className="font-mono text-mono-md text-on-surface tabular-nums">
                    {submittedApp.phone}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={downloadAdmissionFormTemplate}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-outline-variant text-primary font-label text-label-lg hover:bg-surface-container-low cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Offline Form</span>
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="flex-1 inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <p className="font-body text-body-md text-on-surface-variant">
                Submit student details to reserve a counseling slot for the upcoming session. Last date for registration is 1 April 2026.
              </p>

              {error && (
                <div className="p-3 rounded bg-error-container text-on-error-container font-body text-body-md">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Student Full Name *</span>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Rohan Choudhary"
                    className="px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none focus:border-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Father / Guardian Name *</span>
                  <input
                    type="text"
                    required
                    value={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                    placeholder="e.g. Shri Mohan Lal"
                    className="px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none focus:border-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Mobile Number *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-mono text-mono-md focus:outline-none focus:border-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Class Applying For</span>
                  <select
                    value={targetClass}
                    onChange={(e) => setTargetClass(e.target.value)}
                    className="px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none focus:border-primary"
                  >
                    <option>Class VI</option>
                    <option>Class VII</option>
                    <option>Class VIII</option>
                    <option>Class IX</option>
                    <option>Class X</option>
                    <option>Class XI</option>
                    <option>Class XII</option>
                  </select>
                </label>
              </div>

              {isSeniorSec && (
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Preferred Stream</span>
                  <select
                    value={stream}
                    onChange={(e) => setStream(e.target.value)}
                    className="px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none focus:border-primary"
                  >
                    <option>Arts &amp; Humanities</option>
                  </select>
                </label>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Previous School</span>
                  <input
                    type="text"
                    value={previousSchool}
                    onChange={(e) => setPreviousSchool(e.target.value)}
                    placeholder="Optional"
                    className="px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none focus:border-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Jan Aadhaar No.</span>
                  <input
                    type="text"
                    value={janAadhaar}
                    onChange={(e) => setJanAadhaar(e.target.value)}
                    placeholder="Optional"
                    className="px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-mono text-mono-md focus:outline-none focus:border-primary"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 rounded border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container-low cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
