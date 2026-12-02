import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { CategoryId, TranslationStrings } from '../data/translations';
import { ProductIllustration } from './ProductIllustration';
import type { IllustrationKey } from '../data/catalog';

interface ShowcaseCarouselProps {
  t: TranslationStrings;
  onSelectCategory: (cat: CategoryId) => void;
}

const SLIDE_ILLUSTRATIONS: Record<CategoryId, [IllustrationKey, IllustrationKey]> = {
  school: ['notebook', 'backpack'],
  printing: ['color_print', 'spiral_binding'],
  office: ['lever_files', 'desk_organizer'],
  art: ['watercolor', 'brushes'],
};

export function ShowcaseCarousel({ t, onSelectCategory }: ShowcaseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = t.showcase.slides;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const currentSlide = slides[activeIndex];
  const [primaryVisual, secondaryVisual] = SLIDE_ILLUSTRATIONS[currentSlide.category];

  const handleSlideClick = (cat: CategoryId) => {
    onSelectCategory(cat);
    requestAnimationFrame(() => {
      const target = document.getElementById('catalog-root');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const ActionArrow = t.dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t.showcase.exploreAction}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-[#FAFAFB] dark:bg-[#17171A] shadow-xs transition-colors duration-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Text & Action Column */}
          <div className="lg:col-span-7 p-4 sm:p-5 lg:p-6 flex flex-col justify-between gap-3.5">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#F37021]">
                {currentSlide.kicker}
              </div>

              <h2
                className="text-base sm:text-lg lg:text-xl font-bold tracking-tight text-neutral-950 dark:text-white leading-snug max-w-xl"
                style={{ textWrap: 'balance' }}
              >
                {currentSlide.title}
              </h2>

              <p className="max-w-xl text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed line-clamp-2">
                {currentSlide.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleSlideClick(currentSlide.category)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F37021] hover:bg-[#df5f12] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021]"
              >
                <span>{currentSlide.cta}</span>
                <ActionArrow className="h-4 w-4 shrink-0" />
              </button>

              {/* Slide Indicators & Prev/Next Controls */}
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
                  {slides.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={slide.title}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F37021] ${
                          isActive
                            ? 'w-6 bg-[#F37021]'
                            : 'w-1.5 bg-neutral-300 dark:bg-neutral-600 hover:bg-neutral-400 dark:hover:bg-neutral-500'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t.showcase.previousSlide}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#1E1E22] text-neutral-700 dark:text-neutral-200 hover:border-[#F37021] hover:text-[#F37021] transition-colors cursor-pointer"
                  >
                    {t.dir === 'rtl' ? (
                      <ChevronRight className="h-4 w-4" />
                    ) : (
                      <ChevronLeft className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.showcase.nextSlide}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#1E1E22] text-neutral-700 dark:text-neutral-200 hover:border-[#F37021] hover:text-[#F37021] transition-colors cursor-pointer"
                  >
                    {t.dir === 'rtl' ? (
                      <ChevronLeft className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Clickable Visual Duo Column */}
          <button
            type="button"
            onClick={() => handleSlideClick(currentSlide.category)}
            aria-label={currentSlide.cta}
            className="lg:col-span-5 grid grid-cols-2 border-t lg:border-t-0 lg:border-s border-neutral-200 dark:border-white/10 min-h-[135px] sm:min-h-[155px] group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F37021]"
          >
            <div className="border-e border-neutral-200/80 dark:border-white/8 overflow-hidden">
              <ProductIllustration kind={primaryVisual} />
            </div>
            <div className="overflow-hidden">
              <ProductIllustration kind={secondaryVisual} />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
