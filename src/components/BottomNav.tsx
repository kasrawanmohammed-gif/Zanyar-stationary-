import { Home, Search, ShoppingBag, User, UserCheck } from 'lucide-react';
import type { TranslationStrings } from '../data/translations';

export type BottomNavTab = 'home' | 'search' | 'cart' | 'account';

interface BottomNavProps {
  t: TranslationStrings;
  activeTab: BottomNavTab;
  bagCount: number;
  hasAccount: boolean;
  onGoHome: () => void;
  onFocusSearch: () => void;
  onOpenBag: () => void;
  onOpenAccount: () => void;
}

export function BottomNav({
  t,
  activeTab,
  bagCount,
  hasAccount,
  onGoHome,
  onFocusSearch,
  onOpenBag,
  onOpenAccount,
}: BottomNavProps) {
  const AccountIcon = hasAccount ? UserCheck : User;

  return (
    <nav
      aria-label={t.controls.menuTitle}
      className="fixed bottom-0 inset-x-0 z-40 border-t border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-[#141416]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-xl grid grid-cols-4 h-16 px-2">
        {/* Home */}
        <button
          type="button"
          onClick={onGoHome}
          aria-current={activeTab === 'home' ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center gap-1 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] ${
            activeTab === 'home'
              ? 'text-[#F37021]'
              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          {activeTab === 'home' && (
            <span
              className="absolute top-0 h-0.5 w-8 rounded-full bg-[#F37021]"
              aria-hidden="true"
            />
          )}
          <Home className="h-5 w-5 shrink-0" strokeWidth={activeTab === 'home' ? 2.3 : 1.9} />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
            {t.bottomNav.home}
          </span>
        </button>

        {/* Search */}
        <button
          type="button"
          onClick={onFocusSearch}
          aria-current={activeTab === 'search' ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center gap-1 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] ${
            activeTab === 'search'
              ? 'text-[#F37021]'
              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          {activeTab === 'search' && (
            <span
              className="absolute top-0 h-0.5 w-8 rounded-full bg-[#F37021]"
              aria-hidden="true"
            />
          )}
          <Search className="h-5 w-5 shrink-0" strokeWidth={activeTab === 'search' ? 2.3 : 1.9} />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
            {t.bottomNav.search}
          </span>
        </button>

        {/* Cart */}
        <button
          type="button"
          onClick={onOpenBag}
          aria-current={activeTab === 'cart' ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center gap-1 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] ${
            activeTab === 'cart'
              ? 'text-[#F37021]'
              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          {activeTab === 'cart' && (
            <span
              className="absolute top-0 h-0.5 w-8 rounded-full bg-[#F37021]"
              aria-hidden="true"
            />
          )}
          <span className="relative inline-flex items-center justify-center">
            <ShoppingBag
              className="h-5 w-5 shrink-0"
              strokeWidth={activeTab === 'cart' ? 2.3 : 1.9}
            />
            {bagCount > 0 && (
              <span className="absolute -top-1.5 -end-2.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#F37021] px-1 text-[10px] font-bold text-white tabular-nums shadow-xs">
                {bagCount}
              </span>
            )}
          </span>
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
            {t.bottomNav.cart}
          </span>
        </button>

        {/* Account */}
        <button
          type="button"
          onClick={onOpenAccount}
          aria-current={activeTab === 'account' ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center gap-1 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] ${
            activeTab === 'account'
              ? 'text-[#F37021]'
              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          {activeTab === 'account' && (
            <span
              className="absolute top-0 h-0.5 w-8 rounded-full bg-[#F37021]"
              aria-hidden="true"
            />
          )}
          <AccountIcon
            className="h-5 w-5 shrink-0"
            strokeWidth={activeTab === 'account' ? 2.3 : 1.9}
          />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
            {t.bottomNav.account}
          </span>
        </button>
      </div>
    </nav>
  );
}
