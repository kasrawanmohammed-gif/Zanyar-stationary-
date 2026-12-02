import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface PWAState {
  deferredPrompt: BeforeInstallPromptEvent | null;
  isInstalled: boolean;
  isIOS: boolean;
  isBannerDismissed: boolean;
}

const DISMISS_KEY = 'zanyar_pwa_banner_dismissed';

function getInitialState(): PWAState {
  let isInstalled = false;
  let isIOS = false;
  let isBannerDismissed = false;

  if (typeof window !== 'undefined') {
    try {
      const matchesStandalone =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(display-mode: standalone)').matches;
      const iosStandalone =
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      isInstalled = Boolean(matchesStandalone || iosStandalone);

      const ua = (window.navigator.userAgent || '').toLowerCase();
      isIOS = /iphone|ipad|ipod/.test(ua);

      isBannerDismissed = window.sessionStorage?.getItem(DISMISS_KEY) === '1';
    } catch {
      // Ignore restricted WebView storage/media errors
    }
  }

  return {
    deferredPrompt: null,
    isInstalled,
    isIOS,
    isBannerDismissed,
  };
}

let sharedState: PWAState = getInitialState();
let initialized = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function ensureGlobalListeners() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    sharedState = {
      ...sharedState,
      deferredPrompt: e as BeforeInstallPromptEvent,
    };
    notifyListeners();
  });

  window.addEventListener('appinstalled', () => {
    sharedState = {
      ...sharedState,
      isInstalled: true,
      deferredPrompt: null,
    };
    notifyListeners();
  });
}

export function usePWAInstall() {
  const [state, setState] = useState<PWAState>(sharedState);

  useEffect(() => {
    ensureGlobalListeners();
    const sync = () => setState(sharedState);
    listeners.add(sync);
    sync();
    return () => {
      listeners.delete(sync);
    };
  }, []);

  const install = async (): Promise<boolean> => {
    const promptEvent = sharedState.deferredPrompt;
    if (!promptEvent) return false;
    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      if (outcome === 'accepted') {
        sharedState = {
          ...sharedState,
          isInstalled: true,
          deferredPrompt: null,
        };
        notifyListeners();
        return true;
      }
    } catch {
      // Ignore prompt cancellation or unsupported browser errors
    }
    return false;
  };

  const dismissBanner = () => {
    try {
      window.sessionStorage?.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    sharedState = {
      ...sharedState,
      isBannerDismissed: true,
    };
    notifyListeners();
  };

  return {
    isInstallable: Boolean(state.deferredPrompt),
    isInstalled: state.isInstalled,
    isIOS: state.isIOS,
    isBannerDismissed: state.isBannerDismissed,
    install,
    dismissBanner,
  };
}
