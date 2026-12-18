import type { CollectionViewMode, FilterCategory, Product } from '../types';
import { FILTER_OPTIONS, formatPrice } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface CollectionSectionProps {
  products: Product[];
  activeFilter: FilterCategory;
  viewMode: CollectionViewMode;
  wishlistIds: string[];
  onFilterChange: (filter: FilterCategory) => void;
  onViewModeChange: (mode: CollectionViewMode) => void;
  onInspect: (id: string) => void;
  onQuickAdd: (id: string) => void;
  onToggleWishlist: (id: string) => void;
}

export function CollectionSection({
  products,
  activeFilter,
  viewMode,
  wishlistIds,
  onFilterChange,
  onViewModeChange,
  onInspect,
  onQuickAdd,
  onToggleWishlist,
}: CollectionSectionProps) {
  const filtered =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.categories.includes(activeFilter));

  return (
    <section id="collection" className="py-section bg-light-surface text-light-on-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        {/* Section Header + View Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-light-secondary uppercase">
              CURATED ARCHIVE · 06 PIECES
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              کلکسیون تعاملی کاپشن‌ها
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              تمامی محصولات مستقیماً بر اساس نمونه‌های واقعی شما با حفظ دقیق فرم یقه، زیپ، دوخت و رنگ‌بندی اصلی ارائه شده‌اند.
            </p>
          </div>

          {/* Grid vs Rack View Toggle */}
          <div className="inline-flex items-center p-gutter-xs rounded-full bg-light-surface-container border border-light-outline-variant self-start">
            <button
              id="btn-view-grid"
              type="button"
              onClick={() => onViewModeChange('grid')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                viewMode === 'grid'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                grid_view
              </span>
              <span className="font-label text-label-md">نمای گرید</span>
            </button>
            <button
              id="btn-view-rack"
              type="button"
              onClick={() => onViewModeChange('rack')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                viewMode === 'rack'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                view_in_ar
              </span>
              <span className="font-label text-label-md">نمای رگال</span>
            </button>
          </div>
        </div>

        {/* 8 Category Filter Chips */}
        <div
          id="collection-filters"
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="فیلتر دسته‌بندی کاپشن‌ها"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isSelected = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onFilterChange(opt.id as FilterCategory)}
                className={`inline-flex items-center px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high'
                }`}
              >
                <span className="font-label text-label-md">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Collection Container (Grid or Rack Strip) */}
        <div
          id="collection-grid"
          className={
            viewMode === 'rack'
              ? 'flex items-stretch gap-gutter-lg overflow-x-auto pb-gutter-md snap-x'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch'
          }
        >
          {filtered.map((p) => {
            const isWishlisted = wishlistIds.includes(p.id);
            return (
              <article
                key={p.id}
                className={`${
                  viewMode === 'rack' ? 'min-w-[300px] snap-center' : ''
                } rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md shadow-sm hover:border-light-primary transition-colors duration-state-change`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div
                    className="relative w-full h-72 rounded bg-light-surface-container overflow-hidden group cursor-pointer"
                    onClick={() => onInspect(p.id)}
                  >
                    <ResilientImage
                      src={p.image}
                      alt={p.name}
                      fallbackLabel={p.name}
                      className="w-full h-full object-contain p-gutter-sm group-hover:scale-105 transition-transform duration-rack-glide ease-rack-glide"
                    />
                    <span className="absolute top-gutter-sm right-gutter-sm px-gutter-sm py-gutter-xs rounded-full bg-dark-surface/80 text-dark-on-surface font-mono text-label-sm">
                      {p.id}
                    </span>
                    {p.originalPrice ? (
                      <span className="absolute top-gutter-sm left-gutter-sm px-gutter-sm py-gutter-xs rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
                        تخفیف
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWishlist(p.id);
                        }}
                        aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                        className="absolute top-gutter-sm left-gutter-sm w-8 h-8 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant flex items-center justify-center text-light-primary hover:border-light-primary transition-colors"
                      >
                        <span
                          className="material-symbols-outlined text-title-md"
                          style={{
                            fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0",
                          }}
                          aria-hidden="true"
                        >
                          favorite
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-label-md text-light-secondary">
                        {p.brand}
                      </span>
                      <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                        <span
                          className="w-3 h-3 rounded-full border border-light-outline shrink-0"
                          style={{ backgroundColor: p.colorHex }}
                        />
                        {p.colorName}
                      </span>
                    </div>
                    <h3 className="font-display text-headline-sm text-light-on-surface">
                      {p.name}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {p.faName}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-title-md text-light-primary tabular-nums">
                      {formatPrice(p.price)}
                    </span>
                    {p.originalPrice && (
                      <span className="font-mono text-label-md text-light-on-surface-variant line-through tabular-nums">
                        {formatPrice(p.originalPrice)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => onInspect(p.id)}
                      className="flex-1 px-gutter-md py-gutter-sm rounded-full border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-on-primary font-label text-label-md transition-colors duration-state-change whitespace-nowrap"
                    >
                      جداسازی از رگال
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(p.id)}
                      aria-label="افزودن سریع به سبد خرید"
                      className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container flex items-center justify-center shrink-0 transition-colors"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        add_shopping_cart
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
