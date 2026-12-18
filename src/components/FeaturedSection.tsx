import type { FeaturedTab, Product } from '../types';
import { FEATURED_TABS, formatPrice } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface FeaturedSectionProps {
  products: Product[];
  activeTab: FeaturedTab;
  onTabChange: (tab: FeaturedTab) => void;
  onInspect: (id: string) => void;
}

export function FeaturedSection({
  products,
  activeTab,
  onTabChange,
  onInspect,
}: FeaturedSectionProps) {
  const items = products.filter((p) => p.featured.includes(activeTab)).slice(0, 3);

  return (
    <section id="featured" className="py-section bg-light-surface-container text-light-on-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-light-secondary uppercase">
              ATELIER SELECTION
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              محصولات منتخب فصل
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="tablist"
            aria-label="تب‌های محصولات منتخب"
          >
            {FEATURED_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-gutter-md py-gutter-sm rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div id="featured-grid" className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {items.map((p) => (
            <article
              key={p.id}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md shadow-sm hover:border-light-primary transition-colors duration-state-change"
            >
              <div
                className="w-full h-64 rounded bg-light-surface-container overflow-hidden cursor-pointer group"
                onClick={() => onInspect(p.id)}
              >
                <ResilientImage
                  src={p.image}
                  alt={p.name}
                  fallbackLabel={p.name}
                  className="w-full h-full object-contain p-gutter-sm group-hover:scale-105 transition-transform duration-rack-glide ease-rack-glide"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-display text-headline-sm text-light-on-surface">{p.name}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{p.faName}</p>
              </div>
              <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {formatPrice(p.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onInspect(p.id)}
                  className="font-label text-label-md text-light-secondary hover:text-light-primary underline whitespace-nowrap shrink-0"
                >
                  بررسی سه‌بعدی
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
