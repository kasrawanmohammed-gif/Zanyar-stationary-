import { Check, Plus, ShoppingBag } from 'lucide-react';
import { formatPrice, type CatalogItem } from '../data/catalog';
import type { Language, TranslationStrings } from '../data/translations';
import { ProductIllustration } from './ProductIllustration';

interface ProductCardProps {
  item: CatalogItem;
  lang: Language;
  t: TranslationStrings;
  justAdded: boolean;
  inBagCount: number;
  onAdd: (item: CatalogItem) => void;
  onOpenBag: () => void;
  layout?: 'vertical' | 'horizontal';
}

export function ProductCard({
  item,
  lang,
  t,
  justAdded,
  inBagCount,
  onAdd,
  onOpenBag,
  layout = 'vertical',
}: ProductCardProps) {
  const showViewCart = inBagCount > 0 || justAdded;
  const isHorizontal = layout === 'horizontal';

  return (
    <article
      className={`group flex ${
        isHorizontal ? 'flex-col sm:flex-row' : 'flex-col justify-between'
      } rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#17171A] overflow-hidden transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F37021]/60 dark:hover:border-[#F37021]/60 hover:shadow-sm`}
    >
      {/* Compact Studio Visual */}
      <div
        className={
          isHorizontal
            ? 'aspect-[16/10] min-h-[148px] sm:min-h-[156px] sm:aspect-auto sm:w-44 shrink-0 border-b sm:border-b-0 sm:border-e border-neutral-100 dark:border-white/8 overflow-hidden'
            : 'aspect-[16/10] min-h-[156px] w-full border-b border-neutral-100 dark:border-white/8 overflow-hidden'
        }
      >
        <ProductIllustration kind={item.illustration} />
      </div>

      {/* Scannable Content: Title, Compact Spec, Price & Instant Actions */}
      <div className="p-4 flex-1 min-w-0 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-sm sm:text-[15px] font-bold text-neutral-900 dark:text-white leading-snug line-clamp-2">
            {item.title[lang]}
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
            {item.spec[lang]}
          </p>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-neutral-100 dark:border-white/8">
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-sm sm:text-base font-bold text-neutral-950 dark:text-white tabular-nums">
              {formatPrice(item.priceIqd, lang)}{' '}
              <span className="text-xs font-semibold text-[#F37021]">{t.product.currency}</span>
            </div>
            <span className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
              {item.unit[lang]}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onAdd(item)}
              className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] ${
                showViewCart ? 'shrink-0' : 'w-full'
              } ${
                justAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#F37021] text-white hover:bg-[#df5f12]'
              }`}
            >
              {justAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{justAdded ? t.product.added : t.product.addToBag}</span>
              {inBagCount > 0 && !justAdded && (
                <span className="tabular-nums rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-bold">
                  {inBagCount}
                </span>
              )}
            </button>

            {showViewCart && (
              <button
                type="button"
                onClick={onOpenBag}
                className="flex-1 inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-[#1E1E22] px-2.5 text-xs font-semibold text-neutral-900 dark:text-white hover:border-[#F37021] hover:text-[#F37021] dark:hover:border-[#F37021] dark:hover:text-[#F37021] whitespace-nowrap transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#F37021] shrink-0" />
                <span className="truncate">{t.product.viewCart}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
