import {
  Briefcase,
  GraduationCap,
  LayoutGrid,
  Palette,
  Printer,
  Search,
  X,
  type LucideIcon,
} from 'lucide-react';
import { CATEGORY_ORDER } from '../data/catalog';
import type { CategoryId, TranslationStrings } from '../data/translations';

interface HeroSectionProps {
  t: TranslationStrings;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: CategoryId | 'all';
  onCategoryChange: (cat: CategoryId | 'all') => void;
  totalResults: number;
  categoryCounts: Record<CategoryId | 'all', number>;
  onSearchFocusChange?: (focused: boolean) => void;
}

const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  school: GraduationCap,
  office: Briefcase,
  printing: Printer,
  art: Palette,
};

export function HeroSection({
  t,
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  totalResults,
  categoryCounts,
  onSearchFocusChange,
}: HeroSectionProps) {
  const searchPlaceholder =
    activeCategory === 'all'
      ? t.hero.searchPlaceholder
      : `${t.hero.searchInCategoryPlaceholder} ${t.categories[activeCategory].shortTitle}`;

  return (
    <section
      id="top"
      className="border-b border-neutral-200/80 dark:border-white/10 bg-[#FAFAFB] dark:bg-[#141416] transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8 space-y-4">
        {/* Single-Language Welcome Title & Brief Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div className="space-y-1 max-w-2xl">
            <h1
              className="font-bold tracking-tight text-neutral-950 dark:text-white leading-tight"
              style={{
                fontSize: 'clamp(1.45rem, 2.6vw, 2.15rem)',
                textWrap: 'balance',
              }}
            >
              {t.hero.greeting}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {t.hero.subtitle}
            </p>
          </div>

          <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-300 tabular-nums shrink-0">
            {totalResults} {t.hero.resultsCount}
          </p>
        </div>

        {/* Search Bar + Single-Row Horizontal Scrollable Category Pills Below */}
        <div className="space-y-3">
          <div className="relative w-full">
            <Search
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-neutral-400 dark:text-neutral-500"
              aria-hidden="true"
            />
            <input
              id="store-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => onSearchFocusChange?.(true)}
              onBlur={() => onSearchFocusChange?.(false)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full h-11 rounded-xl border border-neutral-300 dark:border-white/15 bg-white dark:bg-[#1B1B1E] ps-10 pe-10 text-base sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-[#F37021] focus:outline-none focus:ring-2 focus:ring-[#F37021]/25 transition-colors duration-150"
            />
            {searchQuery.trim().length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={t.hero.clearSearch}
                className="absolute top-1/2 -translate-y-1/2 end-2.5 flex h-7 w-7 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-white/10 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label={t.controls.departmentsLabel}
            className="flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible no-scrollbar scroll-touch -mx-4 px-4 sm:mx-0 sm:px-0 py-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => onCategoryChange('all')}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] ${
                activeCategory === 'all'
                  ? 'bg-[#F37021] text-white border border-[#F37021] shadow-xs'
                  : 'bg-white dark:bg-[#1C1C20] text-neutral-700 dark:text-neutral-200 border border-neutral-200/90 dark:border-white/10 hover:border-[#F37021]/60 hover:text-neutral-950 dark:hover:text-white'
              }`}
            >
              <LayoutGrid
                className={`h-3.5 w-3.5 shrink-0 ${
                  activeCategory === 'all' ? 'text-white' : 'text-[#F37021]'
                }`}
                aria-hidden="true"
              />
              <span>{t.hero.allCategories}</span>
              <span
                className={`tabular-nums rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                  activeCategory === 'all'
                    ? 'bg-white/20 text-white'
                    : 'bg-neutral-100 dark:bg-white/8 text-neutral-500 dark:text-neutral-400'
                }`}
              >
                {categoryCounts.all}
              </span>
            </button>

            {CATEGORY_ORDER.map((catId) => {
              const active = activeCategory === catId;
              const Icon = CATEGORY_ICONS[catId];
              return (
                <button
                  key={catId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(catId)}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] ${
                    active
                      ? 'bg-[#F37021] text-white border border-[#F37021] shadow-xs'
                      : 'bg-white dark:bg-[#1C1C20] text-neutral-700 dark:text-neutral-200 border border-neutral-200/90 dark:border-white/10 hover:border-[#F37021]/60 hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      active ? 'text-white' : 'text-neutral-500 dark:text-neutral-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{t.categories[catId].shortTitle}</span>
                  <span
                    className={`tabular-nums rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-neutral-100 dark:bg-white/8 text-neutral-500 dark:text-neutral-400'
                    }`}
                  >
                    {categoryCounts[catId]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
