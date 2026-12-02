/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Palette,
  Printer,
  RotateCcw,
  SearchX,
  type LucideIcon,
} from 'lucide-react';
import { BagDrawer, type BagEntry } from './components/BagDrawer';
import { BottomNav, type BottomNavTab } from './components/BottomNav';
import { CreateAccountModal, type CustomerAccount } from './components/CreateAccountModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ShowcaseCarousel } from './components/ShowcaseCarousel';
import { CATALOG_ITEMS, CATEGORY_ORDER, type CatalogItem } from './data/catalog';
import { TRANSLATIONS, type CategoryId, type Language } from './data/translations';
import { safeScrollIntoView, safeScrollToTop } from './utils/dom';

const SECTION_ICONS: Record<CategoryId, LucideIcon> = {
  school: GraduationCap,
  office: Briefcase,
  printing: Printer,
  art: Palette,
};

/**
 * Determines whether it is currently nighttime (18:00–05:59) in Kurdistan (Asia/Baghdad, UTC+3).
 * Daytime (06:00–17:59) -> false (Light Mode)
 * Nighttime (18:00–05:59) -> true (Dark Mode)
 */
function isKurdistanNighttime(): boolean {
  try {
    const hourStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Baghdad',
      hour: 'numeric',
      hour12: false,
      hourCycle: 'h23',
    }).format(new Date());
    if (!/[a-zA-Z]/.test(hourStr)) {
      const hour = parseInt(hourStr, 10) % 24;
      if (!Number.isNaN(hour)) {
        return hour >= 18 || hour < 6;
      }
    }
  } catch {
    // fallback to UTC+3 calculation
  }
  const now = new Date();
  const kurdistanHour = (now.getUTCHours() + 3) % 24;
  return kurdistanHour >= 18 || kurdistanHour < 6;
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('zanyar_lang');
      if (saved === 'ku' || saved === 'ar' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'ku';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const manual = localStorage.getItem('zanyar_theme_manual');
      if (manual === 'light') return false;
      if (manual === 'dark') return true;
    } catch {
      // ignore storage errors
    }
    return isKurdistanNighttime();
  });

  const [account, setAccount] = useState<CustomerAccount | null>(() => {
    try {
      const raw = localStorage.getItem('zanyar_account');
      if (raw) {
        const parsed = JSON.parse(raw) as CustomerAccount;
        if (parsed?.name && parsed?.contact) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [bagOpen, setBagOpen] = useState(false);
  const [bagEntries, setBagEntries] = useState<BagEntry[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const t = TRANSLATIONS[lang];

  // Sync HTML lang & dir (RTL for Kurdish/Arabic, LTR for English)
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = t.dir;
    try {
      localStorage.setItem('zanyar_lang', lang);
    } catch {
      // ignore
    }
  }, [lang, t.dir]);

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('zanyar_theme_manual', next ? 'dark' : 'light');
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCreateAccount = (newAccount: CustomerAccount) => {
    setAccount(newAccount);
    try {
      localStorage.setItem('zanyar_account', JSON.stringify(newAccount));
    } catch {
      // ignore
    }
  };

  const handleSignOut = () => {
    setAccount(null);
    try {
      localStorage.removeItem('zanyar_account');
    } catch {
      // ignore
    }
  };

  // Match helper used strictly per item without cross-category leakage
  const matchesQuery = (item: CatalogItem, query: string) => {
    if (!query) return true;
    const haystack = [
      item.title.ku,
      item.title.ar,
      item.title.en,
      item.description.ku,
      item.description.ar,
      item.description.en,
      item.spec.ku,
      item.spec.ar,
      item.spec.en,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Compute exact counts per category (respecting current search query)
  const categoryCounts = useMemo<Record<CategoryId | 'all', number>>(() => {
    const counts: Record<CategoryId | 'all', number> = {
      all: 0,
      school: 0,
      office: 0,
      printing: 0,
      art: 0,
    };
    for (const item of CATALOG_ITEMS) {
      if (matchesQuery(item, normalizedQuery)) {
        counts[item.category] += 1;
        counts.all += 1;
      }
    }
    return counts;
  }, [normalizedQuery]);

  // Strict category isolation: when activeCategory !== 'all', ONLY that category's items are returned
  const filteredItems = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      return matchesQuery(item, normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);

  const groupedSections = useMemo(() => {
    const categoriesToShow =
      activeCategory === 'all' ? CATEGORY_ORDER : [activeCategory];

    return categoriesToShow
      .map((catId) => ({
        catId,
        items: filteredItems.filter((item) => item.category === catId),
      }))
      .filter((section) => section.items.length > 0);
  }, [activeCategory, filteredItems]);

  const handleAddToBag = (item: CatalogItem, qty = 1) => {
    setBagEntries((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + qty } : e
        );
      }
      return [...prev, { item, quantity: qty }];
    });

    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBagEntries((prev) =>
      prev
        .map((e) =>
          e.item.id === id ? { ...e, quantity: e.quantity + delta } : e
        )
        .filter((e) => e.quantity > 0)
    );
  };

  const handleRemoveFromBag = (id: string) => {
    setBagEntries((prev) => prev.filter((e) => e.item.id !== id));
  };

  const totalBagCount = bagEntries.reduce((sum, e) => sum + e.quantity, 0);
  const isOverviewMode = activeCategory === 'all' && normalizedQuery.length === 0;
  const showShowcase = isOverviewMode;
  const BackArrow = t.dir === 'rtl' ? ArrowRight : ArrowLeft;
  const ForwardArrow = t.dir === 'rtl' ? ArrowLeft : ArrowRight;

  const handleOpenCategorySection = (catId: CategoryId) => {
    setActiveCategory(catId);
    safeScrollIntoView(document.getElementById('catalog-root'), 'start');
  };

  const handleGoHome = () => {
    setBagOpen(false);
    setAccountModalOpen(false);
    setSearchQuery('');
    setActiveCategory('all');
    safeScrollToTop();
  };

  const handleFocusSearch = () => {
    setBagOpen(false);
    setAccountModalOpen(false);
    const input = document.getElementById('store-search-input') as HTMLInputElement | null;
    if (input) {
      safeScrollIntoView(input, 'center');
      window.setTimeout(() => {
        try {
          input.focus({ preventScroll: true });
        } catch {
          input.focus();
        }
      }, 150);
    } else {
      safeScrollToTop();
    }
  };

  const activeBottomTab: BottomNavTab = bagOpen
    ? 'cart'
    : accountModalOpen
      ? 'account'
      : isSearchFocused || normalizedQuery.length > 0
        ? 'search'
        : 'home';

  return (
    <div
      dir={t.dir}
      className="min-h-screen-safe flex flex-col pb-safe-bottom-nav bg-white dark:bg-[#111111] text-neutral-900 dark:text-neutral-100 transition-colors duration-200"
    >
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        t={t}
        bagCount={totalBagCount}
        onOpenBag={() => setBagOpen(true)}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        account={account}
        onOpenAccountModal={() => setAccountModalOpen(true)}
      />

      <main className="flex-1 overflow-x-hidden">
        <HeroSection
          t={t}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          totalResults={filteredItems.length}
          categoryCounts={categoryCounts}
          onSearchFocusChange={setIsSearchFocused}
        />

        {/* Auto-Sliding 4-Second Featured Showcase Banner (only in All Categories unfiltered overview) */}
        {showShowcase && (
          <ShowcaseCarousel t={t} onSelectCategory={setActiveCategory} />
        )}

        {/* Sleek Dismissible Install App Strip (when not standalone & installable/iOS) */}
        <PWAInstallButton t={t} variant="banner" />

        {/* Product & Services Catalog */}
        <div
          id="catalog-root"
          className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 space-y-10"
        >
          {/* Clear Active Category Isolation Banner with Easy Reset to All Categories */}
          {activeCategory !== 'all' && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F37021]/30 bg-[#F37021]/8 px-4 py-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-neutral-600 dark:text-neutral-300 font-medium">
                  {t.hero.filteringPrefix}
                </span>
                <span className="font-bold text-neutral-950 dark:text-white">
                  {t.categories[activeCategory].title}
                </span>
                <span className="text-neutral-400 dark:text-neutral-500" aria-hidden="true">
                  ·
                </span>
                <span className="font-bold text-[#F37021] tabular-nums">
                  {filteredItems.length} {t.bag.itemCount}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-[#1A1A1E] border border-neutral-300 dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-neutral-800 dark:text-neutral-100 hover:border-[#F37021] hover:text-[#F37021] transition-colors cursor-pointer"
              >
                <BackArrow className="h-3.5 w-3.5" />
                <span>{t.hero.allCategories}</span>
              </button>
            </div>
          )}

          {groupedSections.length === 0 ? (
            <div className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-[#FAFAFB] dark:bg-[#161618] px-6 py-14 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-200/70 dark:bg-white/8 text-[#F37021]">
                <SearchX className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-neutral-950 dark:text-white">
                {t.emptyState.title}
              </h2>
              <p className="mx-auto max-w-md text-sm text-neutral-600 dark:text-neutral-400">
                {t.emptyState.description}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {normalizedQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F37021] hover:bg-[#df5f12] px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>{t.hero.clearSearch}</span>
                  </button>
                )}
                {activeCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 dark:border-white/15 bg-white dark:bg-[#1C1C20] hover:border-[#F37021] px-4 py-2.5 text-sm font-semibold text-neutral-800 dark:text-neutral-100 transition-colors cursor-pointer"
                  >
                    <span>{t.hero.allCategories}</span>
                  </button>
                )}
              </div>
            </div>
          ) : isOverviewMode ? (
            /* Compact Overview Mode: 1 Featured Item per Category + "Click for more" action */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {groupedSections.map(({ catId, items }) => {
                const catMeta = t.categories[catId];
                const SectionIcon = SECTION_ICONS[catId];
                const featuredItem = items[0];
                const entry = bagEntries.find((e) => e.item.id === featuredItem.id);

                return (
                  <section
                    key={catId}
                    id={`category-${catId}`}
                    className="scroll-mt-24 flex flex-col gap-3 rounded-2xl border border-neutral-200/80 dark:border-white/10 bg-[#FAFAFB] dark:bg-[#141416] p-4 sm:p-5"
                  >
                    {/* Section Header with Category Icon + Item Count + Click for More Button */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 dark:border-white/10 pb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F37021]/10 text-[#F37021] shrink-0"
                          aria-hidden="true"
                        >
                          <SectionIcon className="h-4 w-4" />
                        </span>
                        <h2 className="text-base sm:text-lg font-bold tracking-tight text-neutral-950 dark:text-white truncate">
                          {catMeta.shortTitle}
                        </h2>
                        <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                          ({items.length})
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenCategorySection(catId)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#F37021]/35 bg-[#F37021]/10 hover:bg-[#F37021] px-3 py-1.5 text-xs font-bold text-[#F37021] hover:text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
                      >
                        <span>{t.hero.clickForMore}</span>
                        <ForwardArrow className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    </div>

                    {/* Single Featured Product Card */}
                    <ProductCard
                      item={featuredItem}
                      lang={lang}
                      t={t}
                      justAdded={recentlyAddedId === featuredItem.id}
                      inBagCount={entry ? entry.quantity : 0}
                      onAdd={(prod) => handleAddToBag(prod, 1)}
                      onOpenBag={() => setBagOpen(true)}
                      layout="horizontal"
                    />
                  </section>
                );
              })}
            </div>
          ) : (
            groupedSections.map(({ catId, items }) => {
              const catMeta = t.categories[catId];
              const SectionIcon = SECTION_ICONS[catId];
              return (
                <section
                  key={catId}
                  id={`category-${catId}`}
                  className="scroll-mt-24 space-y-5"
                >
                  {/* Clean Scannable Section Heading with Icon */}
                  <div className="flex items-center justify-between gap-3 border-b border-neutral-200 dark:border-white/10 pb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F37021]/10 text-[#F37021] shrink-0"
                        aria-hidden="true"
                      >
                        <SectionIcon className="h-4 w-4" />
                      </span>
                      <h2 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-950 dark:text-white truncate">
                        {catMeta.title}
                      </h2>
                    </div>

                    <div className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                      ({items.length}) {t.bag.itemCount}
                    </div>
                  </div>

                  {/* 4-column desktop / 2-column tablet / 1-column mobile grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {items.map((item) => {
                      const entry = bagEntries.find((e) => e.item.id === item.id);
                      return (
                        <ProductCard
                          key={item.id}
                          item={item}
                          lang={lang}
                          t={t}
                          justAdded={recentlyAddedId === item.id}
                          inBagCount={entry ? entry.quantity : 0}
                          onAdd={(prod) => handleAddToBag(prod, 1)}
                          onOpenBag={() => setBagOpen(true)}
                        />
                      );
                    })}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </main>

      <Footer t={t} onSelectCategory={setActiveCategory} />

      <BagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        entries={bagEntries}
        lang={lang}
        t={t}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromBag}
        onClear={() => setBagEntries([])}
      />

      <CreateAccountModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        t={t}
        account={account}
        onCreateAccount={handleCreateAccount}
        onSignOut={handleSignOut}
      />

      <BottomNav
        t={t}
        activeTab={activeBottomTab}
        bagCount={totalBagCount}
        hasAccount={Boolean(account)}
        onGoHome={handleGoHome}
        onFocusSearch={handleFocusSearch}
        onOpenBag={() => {
          setAccountModalOpen(false);
          setBagOpen(true);
        }}
        onOpenAccount={() => {
          setBagOpen(false);
          setAccountModalOpen(true);
        }}
      />
    </div>
  );
}
