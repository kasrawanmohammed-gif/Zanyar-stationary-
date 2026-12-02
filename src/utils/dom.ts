import { useEffect } from 'react';

/**
 * Safely scrolls the window to the top across older and newer mobile browsers.
 */
export function safeScrollToTop(): void {
  try {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch {
    window.scrollTo(0, 0);
  }
}

/**
 * Safely scrolls an element into view across older iOS/Android WebViews.
 */
export function safeScrollIntoView(
  element: HTMLElement | null,
  block: ScrollLogicalPosition = 'start'
): void {
  if (!element) return;
  try {
    element.scrollIntoView({ behavior: 'smooth', block });
  } catch {
    element.scrollIntoView(block === 'start');
  }
}

/**
 * Prevents background page scrolling while a drawer or modal is open without getting stuck.
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked || typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [locked]);
}

/**
 * Copies text safely with Clipboard API and legacy execCommand fallback for older WebViews.
 */
export async function copyTextSafe(text: string): Promise<void> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // Fall through to legacy textarea fallback
  }

  try {
    if (typeof document === 'undefined') return;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    document.execCommand('copy');
    document.body.removeChild(textarea);
  } catch {
    // Ignore if copying is blocked by host WebView permissions
  }
}
