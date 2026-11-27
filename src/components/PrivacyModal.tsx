import { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl border border-outline-variant/30 bg-surface-base p-6 text-on-surface shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant/20 pb-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-primary-accent" aria-hidden="true" />
            <h3 id="privacy-modal-title" className="font-display text-2xl font-bold">
              Privacy &amp; NDA Policy
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface-variant hover:bg-surface-high hover:text-on-surface"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-on-surface-variant">
          <p>
            Digit Studio treats all client inquiries, project briefs, technical architecture
            documents, and proprietary metrics with strict confidentiality.
          </p>
          <p>
            Information submitted via the inquiry form is used solely by Emmanuel Oluyemi
            and designated senior collaborators to scope your project and respond to your
            request. We never sell, rent, or distribute contact records to third parties.
          </p>
          <p>
            Mutual Non-Disclosure Agreements (NDAs) are executed prior to sharing protected
            case studies or reviewing sensitive pre-launch intellectual property.
          </p>
        </div>

        <div className="mt-6 flex justify-end border-t border-outline-variant/20 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-secondary-container px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-container"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}
