import { CATEGORY_ORDER } from '../data/catalog';
import type { CategoryId, TranslationStrings } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  t: TranslationStrings;
  onSelectCategory: (cat: CategoryId) => void;
}

export function Footer({ t, onSelectCategory }: FooterProps) {
  const handleJump = (catId: CategoryId) => {
    onSelectCategory(catId);
    requestAnimationFrame(() => {
      const target = document.getElementById('catalog-root');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <footer className="border-t border-neutral-200 dark:border-white/10 bg-[#FAFAFB] dark:bg-[#0D0D0F] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Column with Toucan Hexagon Logo */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandLogo size="md" />
              <div>
                <div className="text-lg font-bold text-neutral-950 dark:text-white">
                  {t.brandName}
                </div>
                <div className="text-xs font-semibold text-[#F37021]">{t.brandSubtitle}</div>
              </div>
            </div>
            <p className="max-w-sm text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Categories Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
              {t.footer.categoriesTitle}
            </h3>
            <ul className="space-y-2">
              {CATEGORY_ORDER.map((catId) => (
                <li key={catId}>
                  <button
                    type="button"
                    onClick={() => handleJump(catId)}
                    className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-[#F37021] dark:hover:text-[#F37021] transition-colors cursor-pointer text-start"
                  >
                    {t.categories[catId].title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Info */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
              {t.footer.contactTitle}
            </h3>
            <dl className="space-y-2.5 text-sm">
              <div>
                <dt className="text-xs font-semibold text-[#F37021]">{t.footer.phoneLabel}</dt>
                <dd>
                  <a
                    href="tel:+9647503721616"
                    dir="ltr"
                    className="inline-block text-neutral-700 dark:text-neutral-300 hover:text-[#F37021] transition-colors font-semibold tabular-nums"
                  >
                    +964 750 372 1616
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#F37021]">{t.footer.hoursLabel}</dt>
                <dd className="text-neutral-600 dark:text-neutral-400">{t.footer.hoursValue}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#F37021]">{t.footer.locationLabel}</dt>
                <dd className="text-neutral-600 dark:text-neutral-400">{t.footer.locationValue}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#F37021]">{t.footer.servicesLabel}</dt>
                <dd className="text-neutral-600 dark:text-neutral-400">{t.footer.servicesValue}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-200 dark:border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400">
          <p>{t.footer.copyright}</p>
          <p dir="ltr" className="font-semibold text-neutral-700 dark:text-neutral-200">
            Powered by :
            <a
              href="https://wa.me/9647505630692"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F37021] underline decoration-neutral-400/50 underline-offset-4 hover:decoration-[#F37021] transition-colors"
            >
              Mr. Kasrawan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
