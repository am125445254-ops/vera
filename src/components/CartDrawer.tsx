import { useEffect, useState } from 'react';
import type { CartItem, JacketSize, PaymentStatus } from '../types';
import { formatPrice } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  cart: CartItem[];
  couponDiscount: number;
  onClose: () => void;
  onUpdateQty: (id: string, size: JacketSize, delta: number) => void;
  onApplyCoupon: (code: string) => boolean;
  onSimulatePayment: (status: PaymentStatus, finalTotal: number) => void;
}

const PAYMENT_MESSAGES: Record<PaymentStatus, string> = {
  Successful: 'وضعیت پرداخت آزمایشی: موفق (Successful) — سفارش ثبت شد.',
  Pending: 'وضعیت پرداخت آزمایشی: در انتظار تایید (Pending).',
  Failed: 'وضعیت پرداخت آزمایشی: ناموفق (Failed) — لطفاً مجدداً تلاش کنید.',
  Cancelled: 'وضعیت پرداخت آزمایشی: لغو شده توسط کاربر (Cancelled).',
};

export function CartDrawer({
  open,
  cart,
  couponDiscount,
  onClose,
  onUpdateQty,
  onApplyCoupon,
  onSimulatePayment,
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const [paymentMsg, setPaymentMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const finalTotal = Math.round(subtotal * (1 - couponDiscount));

  const handleCouponClick = () => {
    const ok = onApplyCoupon(couponCode);
    setCouponFeedback(
      ok
        ? 'کد تخفیف ۱۰٪ (VERA10) با موفقیت اعمال شد.'
        : 'کد تخفیف معتبر نیست (از کد VERA10 استفاده کنید).'
    );
  };

  const handlePaymentClick = (status: PaymentStatus) => {
    if (cart.length === 0 && status === 'Successful') {
      setPaymentMsg('سبد خرید خالی است. ابتدا یک کاپشن به سبد اضافه کنید.');
      return;
    }
    setPaymentMsg(PAYMENT_MESSAGES[status]);
    onSimulatePayment(status, finalTotal);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-surface-dim/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <aside
        id="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        className="h-full max-h-screen w-full max-w-md bg-light-surface-container-lowest text-light-on-surface border-r border-light-outline-variant p-gutter-lg shadow-2xl flex flex-col justify-between gap-gutter-md"
      >
        <header className="flex items-center justify-between pb-gutter-md border-b border-light-outline-variant">
          <h2 id="cart-drawer-title" className="font-headline text-title-md text-light-on-surface">
            سبد خرید شما
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن سبد خرید"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-light-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto flex flex-col gap-gutter-md py-gutter-sm">
          {cart.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant text-center py-gutter-xl">
              سبد خرید شما در حال حاضر خالی است. از رگال سه‌بعدی کاپشن دلخواه را انتخاب کنید.
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex items-center gap-gutter-md p-gutter-sm rounded border border-light-outline-variant bg-light-surface"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.name}
                  fallbackLabel={item.name}
                  className="w-16 h-20 object-contain rounded bg-light-surface-container shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <span className="font-display text-title-md text-light-on-surface truncate">
                    {item.name}
                  </span>
                  <span className="font-mono text-label-sm text-light-on-surface-variant">
                    سایز: {item.size} · {formatPrice(item.price)}
                  </span>
                  <div className="flex items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.size, -1)}
                      aria-label="کاهش تعداد"
                      className="w-6 h-6 rounded-full border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container"
                    >
                      -
                    </button>
                    <span className="font-mono text-label-md tabular-nums">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.size, 1)}
                      aria-label="افزایش تعداد"
                      className="w-6 h-6 rounded-full border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Coupon & Totals & Sandbox Payment */}
        <footer className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <input
                id="coupon-input"
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="کد تخفیف (VERA10)"
                className="flex-1 px-gutter-md py-gutter-sm rounded-full border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-light-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCouponClick}
                className="px-gutter-md py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                اعمال
              </button>
            </div>
            {couponFeedback && (
              <span className="font-label text-label-sm text-light-secondary px-gutter-sm">
                {couponFeedback}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between text-light-on-surface-variant">
              <span className="font-body text-body-md">هزینه ارسال VIP:</span>
              <span className="font-mono text-mono-md tabular-nums">رایگان</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex items-center justify-between text-success">
                <span className="font-body text-body-md">تخفیف اعمال‌شده (VERA10):</span>
                <span className="font-mono text-mono-md tabular-nums">
                  {Math.round(couponDiscount * 100)}٪
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="font-headline text-title-md text-light-on-surface">
                مبلغ قابل پرداخت:
              </span>
              <span className="font-mono text-headline-sm text-light-primary tabular-nums">
                {cart.length === 0 ? '۰ تومان' : formatPrice(finalTotal)}
              </span>
            </div>
          </div>

          {/* Sandbox Payment Gateway Simulator */}
          <div className="p-gutter-md rounded bg-light-surface-container border border-light-outline-variant flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              درگاه پرداخت آزمایشی (Sandbox Mode — غیرواقعی)
            </span>
            <div className="grid grid-cols-2 gap-gutter-xs">
              <button
                type="button"
                onClick={() => handlePaymentClick('Successful')}
                className="px-gutter-sm py-gutter-xs rounded-full bg-success text-on-success font-label text-label-sm hover:opacity-90 transition-opacity"
              >
                پرداخت موفق
              </button>
              <button
                type="button"
                onClick={() => handlePaymentClick('Pending')}
                className="px-gutter-sm py-gutter-xs rounded-full bg-warning text-on-warning font-label text-label-sm hover:opacity-90 transition-opacity"
              >
                در انتظار
              </button>
              <button
                type="button"
                onClick={() => handlePaymentClick('Failed')}
                className="px-gutter-sm py-gutter-xs rounded-full bg-light-error text-light-on-error font-label text-label-sm hover:opacity-90 transition-opacity"
              >
                ناموفق
              </button>
              <button
                type="button"
                onClick={() => handlePaymentClick('Cancelled')}
                className="px-gutter-sm py-gutter-xs rounded-full border border-light-outline text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-high transition-colors"
              >
                لغو شده
              </button>
            </div>
            {paymentMsg && (
              <p className="font-label text-label-md text-light-primary pt-gutter-xs">
                {paymentMsg}
              </p>
            )}
          </div>
        </footer>
      </aside>
    </div>
  );
}
