import { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import type { TranslationStrings } from '../data/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useBodyScrollLock } from '../utils/dom';

interface PWAInstallButtonProps {
  t: TranslationStrings;
  variant?: 'drawer' | 'banner' | 'accountFooter';
  onActionStart?: () => void;
}

export function PWAInstallButton({
  t,
  variant = 'drawer',
  onActionStart,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isBannerDismissed, install, dismissBanner } =
    usePWAInstall();
  const [guideMode, setGuideMode] = useState<'ios' | 'browser' | null>(null);

  useBodyScrollLock(guideMode !== null);

  if (isInstalled) {
    return null;
  }

  const handleInstallAction = () => {
    if (isInstallable) {
      onActionStart?.();
      void install();
    } else if (isIOS) {
      setGuideMode('ios');
    } else {
      setGuideMode('browser');
    }
  };

  const guideModal = guideMode && (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
      onClick={() => setGuideMode(null)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-guide-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm max-h-modal-safe overflow-y-auto scroll-touch rounded-2xl border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#17171A] p-5 shadow-2xl space-y-4"
      >
        <div className="flex items-center justify-between gap-3 border-b border-neutral-200 dark:border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F37021]/15 text-[#F37021]">
              {guideMode === 'ios' ? (
                <Share className="h-4 w-4" />
              ) : (
                <Smartphone className="h-4 w-4" />
              )}
            </span>
            <h3
              id="pwa-install-guide-title"
              className="text-base font-bold text-neutral-950 dark:text-white"
            >
              {guideMode === 'ios' ? t.pwa.iosTitle : t.pwa.browserTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setGuideMode(null)}
            aria-label={t.product.close}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>{guideMode === 'ios' ? t.pwa.iosStep1 : t.pwa.browserStep1}</p>
          <p>{guideMode === 'ios' ? t.pwa.iosStep2 : t.pwa.browserStep2}</p>
        </div>

        <button
          type="button"
          onClick={() => setGuideMode(null)}
          className="w-full h-10 rounded-lg bg-[#F37021] hover:bg-[#df5f12] text-sm font-semibold text-white transition-colors cursor-pointer"
        >
          {t.product.close}
        </button>
      </div>
    </div>
  );

  // Sleek, dismissible install prompt strip (only shown when installable or on iOS Safari, and not dismissed)
  if (variant === 'banner') {
    if (isBannerDismissed || (!isInstallable && !isIOS)) {
      return guideModal;
    }

    return (
      <>
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F37021]/30 bg-[#FAFAFB] dark:bg-[#17171A] px-3.5 py-2.5 sm:px-4 shadow-xs">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F37021]/12 text-[#F37021]">
                <Download className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-neutral-950 dark:text-white truncate">
                  {t.pwa.installButton}
                </div>
                <div className="text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400 truncate">
                  {t.pwa.bannerSubtitle}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleInstallAction}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#F37021] hover:bg-[#df5f12] px-3 text-xs font-semibold text-white whitespace-nowrap transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span>{t.pwa.installShort}</span>
              </button>

              <button
                type="button"
                onClick={dismissBanner}
                aria-label={t.pwa.dismissLabel}
                title={t.pwa.dismissLabel}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-200/70 dark:hover:bg-white/10 hover:text-neutral-700 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
        {guideModal}
      </>
    );
  }

  if (variant === 'accountFooter') {
    return (
      <>
        <div className="border-t border-neutral-200 dark:border-white/10 px-6 py-4 bg-neutral-50/60 dark:bg-[#131316]">
          <button
            type="button"
            onClick={handleInstallAction}
            className="w-full flex items-center justify-center gap-2.5 rounded-xl border border-[#F37021]/35 bg-[#F37021]/10 px-4 py-2.5 text-sm font-semibold text-[#F37021] hover:bg-[#F37021] hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>{t.pwa.installButton}</span>
          </button>
        </div>
        {guideModal}
      </>
    );
  }

  // Drawer Button
  return (
    <>
      <button
        type="button"
        onClick={handleInstallAction}
        className="w-full flex items-center justify-between gap-3 rounded-xl border border-[#F37021]/35 bg-[#F37021]/10 px-4 py-3 text-sm font-semibold text-[#F37021] hover:bg-[#F37021] hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
      >
        <span className="flex items-center gap-3 min-w-0">
          <Download className="h-4 w-4 shrink-0" />
          <span className="truncate">{t.pwa.installButton}</span>
        </span>
      </button>
      {guideModal}
    </>
  );
}
