import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import type { TranslationStrings } from '../data/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useBodyScrollLock } from '../utils/dom';

interface PWAInstallButtonProps {
  t: TranslationStrings;
  variant?: 'header' | 'drawer';
  onActionStart?: () => void;
}

export function PWAInstallButton({
  t,
  variant = 'drawer',
  onActionStart,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useBodyScrollLock(showIOSGuide);

  if (isInstalled) {
    return null;
  }

  if (variant === 'header') {
    if (!isInstallable) return null;
    return (
      <button
        type="button"
        onClick={() => void install()}
        aria-label={t.pwa.installButton}
        title={t.pwa.installButton}
        className="hidden sm:inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-full border border-[#F37021]/40 bg-[#F37021]/10 px-3 text-xs font-semibold text-[#F37021] hover:bg-[#F37021] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
      >
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span>{t.pwa.installShort}</span>
      </button>
    );
  }

  if (!isInstallable && !isIOS) {
    return null;
  }

  const handleClick = () => {
    if (isInstallable) {
      onActionStart?.();
      void install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="w-full flex items-center justify-between gap-3 rounded-xl border border-[#F37021]/35 bg-[#F37021]/10 px-4 py-3 text-sm font-semibold text-[#F37021] hover:bg-[#F37021] hover:text-white transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-3 min-w-0">
          {isIOS && !isInstallable ? (
            <Share className="h-4 w-4 shrink-0" />
          ) : (
            <Download className="h-4 w-4 shrink-0" />
          )}
          <span className="truncate">{t.pwa.installButton}</span>
        </span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
          onClick={() => setShowIOSGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm max-h-modal-safe overflow-y-auto scroll-touch rounded-2xl border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#17171A] p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-3 border-b border-neutral-200 dark:border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F37021]/15 text-[#F37021]">
                  <Share className="h-4 w-4" />
                </span>
                <h3
                  id="ios-install-title"
                  className="text-base font-bold text-neutral-950 dark:text-white"
                >
                  {t.pwa.iosTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label={t.product.close}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>{t.pwa.iosStep1}</p>
              <p>{t.pwa.iosStep2}</p>
            </div>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full h-10 rounded-lg bg-[#F37021] hover:bg-[#df5f12] text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              {t.product.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
