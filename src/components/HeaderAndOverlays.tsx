import { useEffect, useState } from 'react';
import type { FilterCategory, OrderRecord, Product } from '../types';
import { formatPrice } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface SiteHeaderProps {
  cartCount: number;
  wishlistCount: number;
  onFilterNavigate: (filter: FilterCategory) => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onToggleMobileNav: () => void;
}

export function SiteHeader({
  cartCount,
  wishlistCount,
  onFilterNavigate,
  onOpenSearch,
  onOpenAccount,
  onOpenWishlist,
  onOpenCart,
  onToggleMobileNav,
}: SiteHeaderProps) {
  return (
    <header
      id="site-header"
      className="fixed top-0 inset-x-0 z-40 transition-colors duration-surface-enter ease-surface-enter bg-dark-surface/75 backdrop-blur-md border-b border-dark-outline-variant/40 text-dark-on-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Logo */}
        <a href="#hero-showroom" className="flex items-center gap-gutter-sm group shrink-0">
          <span className="w-9 h-9 rounded-full border border-accent flex items-center justify-center text-accent font-display text-headline-sm">
            V
          </span>
          <div className="flex flex-col">
            <span className="font-display text-headline-md tracking-wider leading-none whitespace-nowrap">
              ATELIER VÉRA
            </span>
            <span className="font-label text-label-sm opacity-75 whitespace-nowrap">
              خانه کاپشن سه‌بعدی
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-gutter-lg">
          <a
            href="#hero-showroom"
            className="font-label text-label-lg hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            خانه
          </a>
          <a
            href="#collection"
            className="font-label text-label-lg hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            فروشگاه
          </a>
          <a
            href="#collection"
            onClick={() => onFilterNavigate('men')}
            className="font-label text-label-lg hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            مردانه
          </a>
          <a
            href="#collection"
            onClick={() => onFilterNavigate('women')}
            className="font-label text-label-lg hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            زنانه
          </a>
          <a
            href="#brand-experience"
            className="font-label text-label-lg hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            درباره ما
          </a>
          <a
            href="#site-footer"
            className="font-label text-label-lg hover:text-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            تماس
          </a>
        </nav>

        {/* Global Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="جستجوی محصول"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              search
            </span>
          </button>
          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="حساب کاربری"
            className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center hover:bg-dark-surface-container-high transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              person
            </span>
          </button>
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="علاقه‌مندی‌ها"
            className="hidden sm:flex relative w-10 h-10 rounded-full items-center justify-center hover:bg-dark-surface-container-high transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              favorite
            </span>
            {wishlistCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent" />
            )}
          </button>

          {/* Cart Trigger with Numeric Badge */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="سبد خرید"
            className="relative inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span className="font-label text-label-md hidden sm:inline">سبد خرید</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-gutter-xs rounded-full bg-light-primary text-light-on-primary tabular-nums">
              <span id="cart-count" className="font-label text-label-sm">
                {cartCount}
              </span>
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={onToggleMobileNav}
            aria-label="باز کردن منو"
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
}

export function MobileNavDrawer({
  open,
  onClose,
  onOpenAccount,
  onOpenWishlist,
}: MobileNavDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-surface-dim/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="منوی موبایل"
      onClick={onClose}
    >
      <aside
        id="mobile-nav-drawer"
        onClick={(e) => e.stopPropagation()}
        className="h-full max-h-screen w-72 bg-dark-surface text-dark-on-surface border-r border-dark-outline-variant p-gutter-lg shadow-2xl flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between pb-gutter-md border-b border-dark-outline-variant">
            <span className="font-display text-headline-md">ATELIER VÉRA</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن منو"
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <nav className="flex flex-col gap-gutter-md pt-gutter-lg">
            <a
              href="#hero-showroom"
              onClick={onClose}
              className="font-headline text-title-md hover:text-accent"
            >
              خانه و رگال سه‌بعدی
            </a>
            <a
              href="#collection"
              onClick={onClose}
              className="font-headline text-title-md hover:text-accent"
            >
              کلکسیون کاپشن‌ها
            </a>
            <a
              href="#featured"
              onClick={onClose}
              className="font-headline text-title-md hover:text-accent"
            >
              محصولات منتخب
            </a>
            <a
              href="#brand-experience"
              onClick={onClose}
              className="font-headline text-title-md hover:text-accent"
            >
              تجربه برند
            </a>
            <a
              href="#site-footer"
              onClick={onClose}
              className="font-headline text-title-md hover:text-accent"
            >
              تماس و پشتیبانی
            </a>
          </nav>
        </div>

        <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-dark-outline-variant">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenWishlist();
            }}
            className="w-full px-gutter-md py-gutter-sm rounded-full border border-dark-outline-variant text-label-md hover:border-accent flex items-center justify-center gap-gutter-xs"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              favorite
            </span>
            <span>علاقه‌مندی‌ها</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAccount();
            }}
            className="w-full px-gutter-md py-gutter-sm rounded-full bg-dark-primary text-dark-on-primary text-label-md flex items-center justify-center gap-gutter-xs"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              person
            </span>
            <span>حساب کاربری</span>
          </button>
        </div>
      </aside>
    </div>
  );
}

interface SearchModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onInspect: (id: string) => void;
}

export function SearchModal({ open, products, onClose, onInspect }: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.faName.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.colorName.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q)
      )
    : products;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-dark-surface-dim/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی کاپشن"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant p-gutter-lg shadow-2xl flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-dark-outline-variant">
          <div className="flex-1 flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-accent" aria-hidden="true">
              search
            </span>
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجو بر اساس برند، نام کاپشن، رنگ یا کد (مثلاً Tod's، جیر، AV-03)..."
              className="w-full bg-transparent text-dark-on-surface placeholder:text-dark-on-surface-variant font-body text-body-md focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن جستجو"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto flex flex-col gap-gutter-sm">
          {matches.length === 0 ? (
            <p className="font-body text-body-md text-dark-on-surface-variant text-center py-gutter-lg">
              محصولی مطابق با جستجوی شما یافت نشد.
            </p>
          ) : (
            matches.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onClose();
                  onInspect(p.id);
                }}
                className="flex items-center gap-gutter-md p-gutter-sm rounded border border-dark-outline-variant/60 hover:border-accent bg-dark-surface-container-low text-right transition-colors"
              >
                <ResilientImage
                  src={p.image}
                  alt={p.name}
                  fallbackLabel={p.name}
                  className="w-14 h-16 object-contain rounded bg-light-surface-container shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col">
                  <span className="font-mono text-label-sm text-accent">
                    {p.id} · {p.brand}
                  </span>
                  <span className="font-display text-title-md text-dark-on-surface truncate">
                    {p.name}
                  </span>
                  <span className="font-body text-label-md text-dark-on-surface-variant truncate">
                    {p.faName}
                  </span>
                </div>
                <span className="font-mono text-mono-md text-dark-primary tabular-nums shrink-0">
                  {formatPrice(p.price)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface WishlistModalProps {
  open: boolean;
  products: Product[];
  wishlistIds: string[];
  onClose: () => void;
  onInspect: (id: string) => void;
  onToggleWishlist: (id: string) => void;
}

export function WishlistModal({
  open,
  products,
  wishlistIds,
  onClose,
  onInspect,
  onToggleWishlist,
}: WishlistModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const items = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface-dim/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="لیست علاقه‌مندی‌ها"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-gutter-lg shadow-2xl flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
          <h2 className="font-headline text-title-md text-light-on-surface">
            علاقه‌مندی‌های شما ({items.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto flex flex-col gap-gutter-sm">
          {items.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant text-center py-gutter-lg">
              هنوز کاپشنی را به علاقه‌مندی‌ها اضافه نکرده‌اید. روی آیکون قلب در کارت محصول کلیک کنید.
            </p>
          ) : (
            items.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-gutter-md p-gutter-sm rounded border border-light-outline-variant bg-light-surface"
              >
                <ResilientImage
                  src={p.image}
                  alt={p.name}
                  fallbackLabel={p.name}
                  className="w-14 h-16 object-contain rounded bg-light-surface-container shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col">
                  <span className="font-display text-title-md text-light-on-surface truncate">
                    {p.name}
                  </span>
                  <span className="font-mono text-label-sm text-light-primary tabular-nums">
                    {formatPrice(p.price)}
                  </span>
                </div>
                <div className="flex items-center gap-gutter-xs shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspect(p.id);
                    }}
                    className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
                  >
                    بررسی
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(p.id)}
                    aria-label="حذف"
                    className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container"
                  >
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      delete
                    </span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface AccountModalProps {
  open: boolean;
  orders: OrderRecord[];
  onClose: () => void;
}

export function AccountModal({ open, orders, onClose }: AccountModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface-dim/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="حساب کاربری"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-gutter-lg shadow-2xl flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                person
              </span>
            </span>
            <div className="flex flex-col">
              <h2 className="font-headline text-title-md text-light-on-surface">
                حساب کاربری مهمان VIP
              </h2>
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                ATELIER VÉRA · SANDBOX PROFILE
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-label-lg text-light-on-surface">تاریخچه سفارش‌های آزمایشی</h3>
          {orders.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant py-gutter-md">
              هنوز سفارشی ثبت نشده است. پس از افزودن محصول به سبد و انتخاب «پرداخت موفق»، رسید سفارش در اینجا نمایش داده می‌شود.
            </p>
          ) : (
            <div className="max-h-72 overflow-y-auto flex flex-col gap-gutter-sm">
              {orders.map((ord) => (
                <div
                  key={ord.orderId}
                  className="p-gutter-md rounded border border-light-outline-variant bg-light-surface flex items-center justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-md text-light-primary">
                      سفارش #{ord.orderId}
                    </span>
                    <span className="font-body text-label-sm text-light-on-surface-variant">
                      {ord.date} · {ord.itemsCount} عدد کاپشن
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-gutter-xs">
                    <span className="font-mono text-label-md text-light-on-surface tabular-nums">
                      {formatPrice(ord.total)}
                    </span>
                    <span className="font-label text-label-sm text-success">{ord.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface PolicyModalProps {
  info: { title: string; body: string } | null;
  onClose: () => void;
}

export function PolicyModal({ info, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!info) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [info, onClose]);

  if (!info) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface-dim/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={info.title}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant p-gutter-lg shadow-2xl flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between pb-gutter-sm border-b border-dark-outline-variant">
          <h2 className="font-headline text-title-md text-dark-on-surface">{info.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
          {info.body}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="self-end px-gutter-lg py-gutter-sm rounded-full bg-dark-primary text-dark-on-primary font-label text-label-md hover:bg-accent transition-colors"
        >
          متوجه شدم
        </button>
      </div>
    </div>
  );
}
