import { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Check,
  Globe,
  GraduationCap,
  Layers,
  Menu,
  Moon,
  Palette,
  Printer,
  ShoppingBag,
  Sun,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { CATALOG_ITEMS } from '../data/catalog';
import type { CategoryId, Language, TranslationStrings } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import type { CustomerAccount } from './CreateAccountModal';
import { PWAInstallButton } from './PWAInstallButton';
import { safeScrollIntoView, safeScrollToTop, useBodyScrollLock } from '../utils/dom';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  t: TranslationStrings;
  bagCount: number;
  onOpenBag: () => void;
  activeCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  account: CustomerAccount | null;
  onOpenAccountModal: () => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'ku', label: 'کوردی' },
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
];

export function Navbar({
  lang,
  onChangeLang,
  isDark,
  onToggleTheme,
  t,
  bagCount,
  onOpenBag,
  activeCategory,
  onSelectCategory,
  account,
  onOpenAccountModal,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(drawerOpen);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  useEffect(() => {
    if (!langMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    const onClickOutside = (e: MouseEvent | TouchEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('touchstart', onClickOutside, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('touchstart', onClickOutside);
    };
  }, [langMenuOpen]);

  const navItems: { id: CategoryId; label: string; icon: typeof GraduationCap }[] = [
    { id: 'school', label: t.nav.school, icon: GraduationCap },
    { id: 'office', label: t.nav.office, icon: Briefcase },
    { id: 'printing', label: t.nav.printing, icon: Printer },
    { id: 'art', label: t.nav.art, icon: Palette },
  ];

  const getCategoryCount = (id: CategoryId | 'all') =>
    id === 'all'
      ? CATALOG_ITEMS.length
      : CATALOG_ITEMS.filter((item) => item.category === id).length;

  const handleNavClick = (id: CategoryId | 'all') => {
    setDrawerOpen(false);
    onSelectCategory(id);
    requestAnimationFrame(() => {
      const targetId = id === 'all' ? 'catalog-root' : `category-${id}`;
      const target = document.getElementById(targetId) ?? document.getElementById('catalog-root');
      safeScrollIntoView(target, 'start');
    });
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 dark:border-white/10 bg-white/95 dark:bg-[#111111]/95 backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          {/* Zone 1: Menu Trigger + Store Logo & Name */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.controls.menuOpen}
              aria-expanded={drawerOpen}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-neutral-200 dark:border-white/12 bg-neutral-50 dark:bg-[#1A1A1D] text-neutral-700 dark:text-neutral-200 hover:border-[#F37021] hover:text-[#F37021] transition-colors duration-150 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
            >
              <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                safeScrollToTop();
              }}
              className="flex items-center gap-2 sm:gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] rounded-lg"
            >
              <BrandLogo size="sm" />
              <span className="text-sm sm:text-lg font-bold tracking-tight text-neutral-900 dark:text-white whitespace-nowrap shrink-0">
                {t.brandName}
              </span>
            </a>
          </div>

          {/* Zone 2: Category Navigation Links (Desktop) */}
          <nav
            aria-label={t.controls.departmentsLabel}
            className="hidden xl:flex items-center gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-300"
          >
            {navItems.map((item) => {
              const isActive = activeCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] rounded ${
                    isActive
                      ? 'text-[#F37021] font-bold'
                      : 'hover:text-[#F37021] dark:hover:text-[#F37021]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Circle of Earth Language Selector + Dark/Light Toggle (side by side), Create Account & Bag */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Side-by-side Earth Globe Language Button & Dark/Light Mode Toggle */}
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Circle of Earth Language Selector */}
              <div ref={langMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setLangMenuOpen((open) => !open)}
                  aria-label={t.controls.languageLabel}
                  aria-expanded={langMenuOpen}
                  aria-haspopup="menu"
                  title={t.controls.languageLabel}
                  className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] ${
                    langMenuOpen
                      ? 'border-[#F37021] bg-[#F37021]/12 text-[#F37021]'
                      : 'border-neutral-200 dark:border-white/12 bg-neutral-50 dark:bg-[#1A1A1D] text-neutral-700 dark:text-neutral-200 hover:border-[#F37021] hover:text-[#F37021] dark:hover:border-[#F37021] dark:hover:text-[#F37021]'
                  }`}
                >
                  <Globe className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                </button>

                {langMenuOpen && (
                  <div
                    role="menu"
                    aria-label={t.controls.languageLabel}
                    className="absolute end-0 mt-2 w-40 rounded-xl border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#17171A] p-1.5 shadow-xl z-50"
                  >
                    {LANGUAGES.map((item) => {
                      const active = lang === item.code;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          role="menuitemradio"
                          aria-checked={active}
                          onClick={() => {
                            onChangeLang(item.code);
                            setLangMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#F37021] text-white'
                              : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/8'
                          }`}
                        >
                          <span>{item.label}</span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Dark / Light Mode Toggle */}
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? t.controls.lightMode : t.controls.darkMode}
                title={isDark ? t.controls.lightMode : t.controls.darkMode}
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-neutral-200 dark:border-white/12 bg-neutral-50 dark:bg-[#1A1A1D] text-neutral-700 dark:text-neutral-200 hover:border-[#F37021] hover:text-[#F37021] dark:hover:border-[#F37021] dark:hover:text-[#F37021] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>

            {/* Compact Install App Button (shown only when browser triggers installability) */}
            <PWAInstallButton t={t} variant="header" />

            {/* Subtle Create Account Button in Header */}
            <button
              type="button"
              onClick={onOpenAccountModal}
              className="hidden md:inline-flex h-10 items-center gap-1.5 rounded-full border border-neutral-200 dark:border-white/12 bg-neutral-50 dark:bg-[#1A1A1D] px-3.5 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:border-[#F37021] hover:text-[#F37021] dark:hover:border-[#F37021] dark:hover:text-[#F37021] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
            >
              {account ? (
                <>
                  <UserCheck className="h-3.5 w-3.5 text-[#F37021] shrink-0" />
                  <span className="max-w-[110px] truncate">{account.name}</span>
                </>
              ) : (
                <>
                  <UserPlus className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.account.triggerLabel}</span>
                </>
              )}
            </button>

            {/* Bag Button */}
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={t.controls.bag}
              className="relative flex h-9 sm:h-10 items-center gap-1.5 sm:gap-2 rounded-lg bg-neutral-900 dark:bg-[#F37021] px-2.5 sm:px-3.5 text-xs font-semibold text-white hover:bg-[#F37021] dark:hover:bg-[#df5f12] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span className="hidden lg:inline">{t.controls.bag}</span>
              <span className="tabular-nums inline-flex min-w-[1.25rem] h-5 items-center justify-center rounded-md bg-white/15 px-1 text-[11px] font-bold">
                {bagCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Out Navigation Menu Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-start bg-black/60 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t.controls.menuTitle}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-screen-safe w-full max-w-xs sm:max-w-sm flex-col bg-white dark:bg-[#141416] border-e border-neutral-200 dark:border-white/10 shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 dark:border-white/10 px-5 py-4">
              <div className="flex items-center gap-3 min-w-0">
                <BrandLogo size="sm" />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-neutral-950 dark:text-white truncate">
                    {t.brandName}
                  </div>
                  <div className="text-xs text-[#F37021] font-medium truncate">
                    {t.controls.menuTitle}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={t.controls.menuClose}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-white/10 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto scroll-touch px-5 py-6 space-y-7">
              {/* Store Departments Section */}
              <div className="space-y-2.5">
                <div className="px-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                  {t.controls.departmentsLabel}
                </div>

                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => handleNavClick('all')}
                    className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                      activeCategory === 'all'
                        ? 'bg-[#F37021]/12 text-[#F37021]'
                        : 'text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/6'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Layers className="h-4 w-4 shrink-0 text-[#F37021]" />
                      <span className="truncate">{t.hero.allCategories}</span>
                    </span>
                    <span className="text-xs font-bold tabular-nums text-neutral-500 dark:text-neutral-400">
                      {getCategoryCount('all')}
                    </span>
                  </button>

                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = activeCategory === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#F37021]/12 text-[#F37021]'
                            : 'text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/6'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon className="h-4 w-4 shrink-0 text-[#F37021]" />
                          <span className="truncate">{t.categories[item.id].shortTitle}</span>
                        </span>
                        <span className="text-xs font-bold tabular-nums text-neutral-500 dark:text-neutral-400">
                          {getCategoryCount(item.id)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Order List & Account Quick Actions */}
              <div className="border-t border-neutral-200 dark:border-white/10 pt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenBag();
                  }}
                  className="w-full flex items-center justify-between gap-3 rounded-xl bg-neutral-950 dark:bg-[#F37021] px-4 py-3.5 text-sm font-bold text-white hover:bg-[#F37021] dark:hover:bg-[#df5f12] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <ShoppingBag className="h-4 w-4 shrink-0" />
                    <span>{t.bag.title}</span>
                  </span>
                  <span className="tabular-nums text-xs font-bold bg-white/15 px-2 py-0.5 rounded-md">
                    {bagCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenAccountModal();
                  }}
                  className="w-full flex items-center justify-between gap-3 rounded-xl border border-neutral-200 dark:border-white/12 bg-neutral-50 dark:bg-[#1B1B1F] px-4 py-3 text-sm font-semibold text-neutral-800 dark:text-neutral-100 hover:border-[#F37021] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    {account ? (
                      <UserCheck className="h-4 w-4 text-[#F37021] shrink-0" />
                    ) : (
                      <UserPlus className="h-4 w-4 text-[#F37021] shrink-0" />
                    )}
                    <span className="truncate">
                      {account ? account.name : t.account.triggerLabel}
                    </span>
                  </span>
                </button>

                <PWAInstallButton
                  t={t}
                  variant="drawer"
                  onActionStart={() => setDrawerOpen(false)}
                />
              </div>

              {/* Language & Theme Controls */}
              <div className="border-t border-neutral-200 dark:border-white/10 pt-5 space-y-4">
                <div className="px-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                  {t.controls.preferencesLabel}
                </div>

                {/* Language Switcher */}
                <div className="space-y-2">
                  <span className="px-2 text-xs font-medium text-neutral-600 dark:text-neutral-300">
                    {t.controls.languageLabel}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-neutral-100 dark:bg-[#1C1C20] p-1 border border-neutral-200 dark:border-white/10">
                    {LANGUAGES.map((item) => {
                      const active = lang === item.code;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => onChangeLang(item.code)}
                          className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#F37021] text-white'
                              : 'text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Theme Mode Switcher */}
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="w-full flex items-center justify-between gap-3 rounded-xl border border-neutral-200 dark:border-white/12 bg-neutral-50 dark:bg-[#1B1B1F] px-4 py-3 text-sm font-semibold text-neutral-800 dark:text-neutral-100 hover:border-[#F37021] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    {isDark ? (
                      <Sun className="h-4 w-4 text-[#F37021]" />
                    ) : (
                      <Moon className="h-4 w-4 text-[#F37021]" />
                    )}
                    <span>{isDark ? t.controls.lightMode : t.controls.darkMode}</span>
                  </span>
                </button>
              </div>
            </div>

            <div className="border-t border-neutral-200 dark:border-white/10 px-5 py-3 text-center text-xs text-neutral-500 dark:text-neutral-400">
              <span dir="ltr" className="font-medium">
                Powered by :
                <a
                  href="https://wa.me/9647505630692"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-700 dark:text-neutral-200 hover:text-[#F37021] underline decoration-neutral-400/50 underline-offset-4 hover:decoration-[#F37021] transition-colors"
                >
                  Mr. Kasrawan
                </a>
              </span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
