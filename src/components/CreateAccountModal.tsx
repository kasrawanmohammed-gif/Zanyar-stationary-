import { useEffect, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, LogOut, UserPlus, X } from 'lucide-react';
import type { TranslationStrings } from '../data/translations';
import { useBodyScrollLock } from '../utils/dom';
import { PWAInstallButton } from './PWAInstallButton';

export interface CustomerAccount {
  name: string;
  contact: string;
}

interface CreateAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationStrings;
  account: CustomerAccount | null;
  onCreateAccount: (account: CustomerAccount) => void;
  onSignOut: () => void;
}

export function CreateAccountModal({
  isOpen,
  onClose,
  t,
  account,
  onCreateAccount,
  onSignOut,
}: CreateAccountModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) {
      setError(null);
      setPassword('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (!trimmedName || !trimmedContact || !password) {
      setError(t.account.errorRequired);
      return;
    }
    if (password.length < 6) {
      setError(t.account.errorPasswordLength);
      return;
    }

    setError(null);
    onCreateAccount({ name: trimmedName, contact: trimmedContact });
    setName('');
    setContact('');
    setPassword('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-account-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-modal-safe overflow-y-auto scroll-touch rounded-2xl border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#17171A] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 dark:border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F37021]/15 text-[#F37021]">
              <UserPlus className="h-4 w-4" />
            </div>
            <div>
              <h2
                id="create-account-title"
                className="text-base font-bold text-neutral-950 dark:text-white"
              >
                {account ? t.account.successTitle : t.account.modalTitle}
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {account ? account.contact : t.account.modalSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.product.close}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-white/10 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {account ? (
          <div className="p-6 space-y-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
                {account.name}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {t.account.successSubtitle}
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-10 rounded-lg bg-[#F37021] hover:bg-[#df5f12] text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {t.account.done}
              </button>
              <button
                type="button"
                onClick={() => {
                  onSignOut();
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-neutral-300 dark:border-white/15 px-3.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:border-red-500 hover:text-red-500 transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t.account.signOut}</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="account-name"
                className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300"
              >
                {t.account.nameLabel}
              </label>
              <input
                id="account-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.account.namePlaceholder}
                autoComplete="name"
                className="w-full h-11 rounded-lg border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-[#111113] px-3.5 text-base sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-[#F37021] focus:outline-none focus:ring-2 focus:ring-[#F37021]/25"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="account-contact"
                className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300"
              >
                {t.account.contactLabel}
              </label>
              <input
                id="account-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={t.account.contactPlaceholder}
                autoComplete="username"
                className="w-full h-11 rounded-lg border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-[#111113] px-3.5 text-base sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-[#F37021] focus:outline-none focus:ring-2 focus:ring-[#F37021]/25"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="account-password"
                className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300"
              >
                {t.account.passwordLabel}
              </label>
              <div className="relative">
                <input
                  id="account-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.account.passwordPlaceholder}
                  autoComplete="new-password"
                  className="w-full h-11 rounded-lg border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-[#111113] ps-3.5 pe-11 text-base sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-[#F37021] focus:outline-none focus:ring-2 focus:ring-[#F37021]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label="Toggle password visibility"
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 flex h-8 w-8 items-center justify-center rounded-md text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-500/10 border border-red-500/25 px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-[#F37021] hover:bg-[#df5f12] text-sm font-bold text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
            >
              {t.account.submitButton}
            </button>
          </form>
        )}

        <PWAInstallButton t={t} variant="accountFooter" />
      </div>
    </div>
  );
}
