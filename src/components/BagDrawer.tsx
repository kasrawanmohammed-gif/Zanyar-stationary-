import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Send,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { formatPrice, type CatalogItem } from '../data/catalog';
import type { Language, TranslationStrings } from '../data/translations';
import { copyTextSafe, useBodyScrollLock } from '../utils/dom';

export interface BagEntry {
  item: CatalogItem;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: BagEntry[];
  lang: Language;
  t: TranslationStrings;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

const STORE_PHONE_INTL = '9647503721616';
const STORE_PHONE_DISPLAY = '+964 750 372 1616';

export function BagDrawer({
  isOpen,
  onClose,
  entries,
  lang,
  t,
  onUpdateQty,
  onRemove,
  onClear,
}: BagDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [channelCopied, setChannelCopied] = useState(false);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) {
      setCheckoutOpen(false);
      setChannelCopied(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (checkoutOpen) {
          setCheckoutOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, checkoutOpen, onClose]);

  const totalItems = entries.reduce((sum, e) => sum + e.quantity, 0);
  const subtotal = entries.reduce((sum, e) => sum + e.item.priceIqd * e.quantity, 0);

  const formattedOrderMessage = useMemo(() => {
    const header =
      lang === 'en'
        ? 'Zanyar Stationery / پەڕاوگەی زانیار'
        : `${t.brandName} (Zanyar Stationery)`;

    const lines = [
      `${header} — ${t.bag.title}`,
      '----------------------------',
      ...entries.map(
        ({ item, quantity }) =>
          `• ${item.title[lang]} × ${quantity} = ${formatPrice(item.priceIqd * quantity, lang)} ${t.product.currency}`
      ),
      '----------------------------',
      `${t.bag.subtotal}: ${formatPrice(subtotal, lang)} ${t.product.currency}`,
    ];
    return lines.join('\n');
  }, [entries, lang, subtotal, t]);

  if (!isOpen) return null;

  const encodedMessage = encodeURIComponent(formattedOrderMessage);
  const whatsappUrl = `https://wa.me/${STORE_PHONE_INTL}?text=${encodedMessage}`;
  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(`https://t.me/+${STORE_PHONE_INTL}`)}&text=${encodedMessage}`;
  const telegramDirectUrl = `https://t.me/+${STORE_PHONE_INTL}`;
  const viberUrl = `viber://chat?number=%2B${STORE_PHONE_INTL}`;

  const copyTextToClipboard = async (onDone: () => void) => {
    await copyTextSafe(formattedOrderMessage);
    onDone();
  };

  const handleCopyOrder = () => {
    copyTextToClipboard(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    });
  };

  const handleChannelClickWithCopy = () => {
    copyTextToClipboard(() => {
      setChannelCopied(true);
      window.setTimeout(() => setChannelCopied(false), 4000);
    });
  };

  const BackArrow = t.dir === 'rtl' ? ArrowRight : ArrowLeft;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.bag.title}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-screen-safe w-full max-w-md flex-col bg-white dark:bg-[#141416] border-s border-neutral-200 dark:border-white/10 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 dark:border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F37021]" />
            <h2 className="text-base font-bold text-neutral-950 dark:text-white">{t.bag.title}</h2>
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 tabular-nums">
              ({totalItems} {t.bag.itemCount})
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.product.close}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-white/10 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto scroll-touch p-5">
          {entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center gap-3 py-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-[#1E1E22] text-[#F37021]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                {t.bag.emptyTitle}
              </h3>
              <p className="max-w-xs text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {t.bag.emptyDescription}
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {entries.map(({ item, quantity }) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-[#1A1A1E] p-3.5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">
                        {t.categories[item.category].shortTitle}
                      </div>
                      <h4 className="text-sm font-bold text-neutral-900 dark:text-white leading-snug">
                        {item.title[lang]}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={t.bag.remove}
                      className="text-neutral-400 hover:text-red-500 transition-colors p-1 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center rounded-lg border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#141416]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label="-"
                        className="flex h-8 w-8 items-center justify-center text-neutral-700 dark:text-neutral-200 hover:text-[#F37021] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold tabular-nums text-neutral-900 dark:text-white">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label="+"
                        className="flex h-8 w-8 items-center justify-center text-neutral-700 dark:text-neutral-200 hover:text-[#F37021] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-sm font-bold text-neutral-950 dark:text-white tabular-nums">
                      {formatPrice(item.priceIqd * quantity, lang)}{' '}
                      <span className="text-xs font-semibold text-[#F37021]">
                        {t.product.currency}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {entries.length > 0 && (
          <div className="border-t border-neutral-200 dark:border-white/10 p-5 space-y-4 bg-neutral-50 dark:bg-[#111113]">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                {t.bag.subtotal}
              </span>
              <div className="text-xl font-bold text-neutral-950 dark:text-white tabular-nums">
                {formatPrice(subtotal, lang)}{' '}
                <span className="text-sm font-semibold text-[#F37021]">{t.product.currency}</span>
              </div>
            </div>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              {t.bag.orderNote}
            </p>

            {/* Primary Actions: Buy Now ("کڕین") + Copy List ("کۆپیکردن") + Clear */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="flex-1 flex h-11 items-center justify-center gap-2 rounded-lg bg-[#F37021] hover:bg-[#df5f12] text-white text-sm font-bold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
              >
                <ShoppingCart className="h-4 w-4 shrink-0" />
                <span>{t.bag.buyNow}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyOrder}
                className="flex h-11 items-center justify-center gap-1.5 rounded-lg border border-neutral-300 dark:border-white/15 bg-white dark:bg-[#1A1A1E] px-3.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:border-[#F37021] hover:text-[#F37021] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? t.bag.copied : t.bag.copyOrder}</span>
              </button>

              <button
                type="button"
                onClick={onClear}
                aria-label={t.bag.clearAll}
                title={t.bag.clearAll}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-300 dark:border-white/15 text-neutral-600 dark:text-neutral-400 hover:border-red-500 hover:text-red-500 transition-colors shrink-0 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Direct Checkout Channel Modal ("کڕین") */}
      {checkoutOpen && entries.length > 0 && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setCheckoutOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-channel-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-modal-safe overflow-y-auto scroll-touch rounded-2xl border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#17171A] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 dark:border-white/10 px-5 py-4">
              <div className="space-y-1">
                <h3
                  id="checkout-channel-title"
                  className="text-lg font-bold text-neutral-950 dark:text-white"
                >
                  {t.bag.checkoutModal.title}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {t.bag.checkoutModal.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label={t.product.close}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-white/10 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Store Phone Target */}
              <div className="flex items-center justify-between rounded-xl bg-neutral-50 dark:bg-[#111113] border border-neutral-200 dark:border-white/10 px-4 py-2.5 text-xs">
                <span className="font-medium text-neutral-500 dark:text-neutral-400">
                  {t.bag.checkoutModal.phoneLabel}
                </span>
                <span dir="ltr" className="font-bold text-neutral-900 dark:text-white tabular-nums">
                  {STORE_PHONE_DISPLAY}
                </span>
              </div>

              {/* Channel Options */}
              <div className="space-y-2.5">
                {/* 1. WhatsApp */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#1D1D21] px-4 py-3.5 hover:border-[#25D366] dark:hover:border-[#25D366] transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/15 text-[#25D366]">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-neutral-950 dark:text-white group-hover:text-[#25D366] transition-colors">
                        {t.bag.checkoutModal.whatsappLabel}
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                        {t.bag.checkoutModal.whatsappHint}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-neutral-400 group-hover:text-[#25D366] shrink-0" />
                </a>

                {/* 2. Telegram */}
                <div className="rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#1D1D21] overflow-hidden hover:border-[#229ED9] dark:hover:border-[#229ED9] transition-colors">
                  <a
                    href={telegramShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleChannelClickWithCopy}
                    className="flex items-center justify-between gap-3 px-4 py-3.5 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#229ED9]/15 text-[#229ED9]">
                        <Send className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-neutral-950 dark:text-white group-hover:text-[#229ED9] transition-colors">
                          {t.bag.checkoutModal.telegramLabel}
                        </div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                          {t.bag.checkoutModal.telegramHint}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-neutral-400 group-hover:text-[#229ED9] shrink-0" />
                  </a>
                  <div className="border-t border-neutral-100 dark:border-white/8 px-4 py-2 bg-neutral-50/80 dark:bg-[#161619] flex items-center justify-between">
                    <span dir="ltr" className="text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                      {STORE_PHONE_DISPLAY}
                    </span>
                    <a
                      href={telegramDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleChannelClickWithCopy}
                      className="text-xs font-semibold text-[#229ED9] hover:underline"
                    >
                      {t.bag.checkoutModal.telegramDirect}
                    </a>
                  </div>
                </div>

                {/* 3. Viber */}
                <a
                  href={viberUrl}
                  onClick={handleChannelClickWithCopy}
                  className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#1D1D21] px-4 py-3.5 hover:border-[#7360F2] dark:hover:border-[#7360F2] transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#7360F2]/15 text-[#7360F2]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-neutral-950 dark:text-white group-hover:text-[#7360F2] transition-colors">
                        {t.bag.checkoutModal.viberLabel}
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                        {t.bag.checkoutModal.viberHint}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-neutral-400 group-hover:text-[#7360F2] shrink-0" />
                </a>
              </div>

              {channelCopied && (
                <div className="flex items-center gap-2 rounded-lg bg-emerald-500/12 border border-emerald-500/30 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>{t.bag.checkoutModal.copiedHint}</span>
                </div>
              )}

              {/* Formatted Message Preview */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                    {t.bag.checkoutModal.previewLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#F37021] hover:underline cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? t.bag.copied : t.bag.copyOrder}</span>
                  </button>
                </div>
                <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-[#111113] p-3 text-xs font-sans leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {formattedOrderMessage}
                </pre>
              </div>
            </div>

            <div className="border-t border-neutral-200 dark:border-white/10 px-5 py-3 flex justify-end bg-neutral-50 dark:bg-[#111113]">
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <BackArrow className="h-3.5 w-3.5" />
                <span>{t.bag.checkoutModal.back}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
