import { useState, type FormEvent } from 'react';
import { BRAND_EXPERIENCE_IMAGE } from '../data/products';
import { ResilientImage } from './ResilientImage';

export function BrandExperienceSection() {
  return (
    <section
      id="brand-experience"
      className="py-section bg-dark-surface-container-low text-dark-on-surface overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <span className="font-mono text-mono-md text-accent uppercase tracking-widest">
            CRAFTSMANSHIP &amp; ARCHITECTURE
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
            از آتلیه فیزیکی تا فضای سه‌بعدی؛ هر دوخت، یک امضا
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty leading-relaxed">
            در ATELIER VÉRA، خرید کاپشن یک تجربه حسی و معماری است. پارچه‌های ضدآب ژاپنی، پر غاز طبیعی با قدرت عایق‌بندی بالا و پنل‌های جیر و ابریشم ایتالیایی پیش از خرید در فضای سه‌بعدی با نورپردازی استودیویی بررسی می‌شوند.
          </p>
          <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-dark-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-display-md-mobile lg:text-display-md text-dark-primary tabular-nums">
                850+
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                قدرت عایق پر غاز
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-display-md-mobile lg:text-display-md text-dark-primary tabular-nums">
                360°
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                بررسی تعاملی رگال
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-display-md-mobile lg:text-display-md text-dark-primary tabular-nums">
                100%
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                اصالت و بافت واقعی
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-lg overflow-hidden border border-dark-outline-variant shadow-2xl">
            <ResilientImage
              src={BRAND_EXPERIENCE_IMAGE}
              alt="نمای داخلی آتلیه لوکس کاپشن ATELIER VÉRA"
              fallbackLabel="ATELIER VÉRA Winter Showroom"
              className="w-full h-[380px] lg:h-[460px] object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-surface/70 via-transparent to-transparent" />
            <div className="absolute bottom-gutter-lg right-gutter-lg left-gutter-lg flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-lg text-dark-on-surface">
                نمایشگاه خصوصی زمستان ۲۰۲۶
              </span>
              <a
                href="#hero-showroom"
                className="px-gutter-md py-gutter-sm rounded-full bg-dark-primary text-dark-on-primary font-label text-label-md hover:bg-accent transition-colors whitespace-nowrap shrink-0"
              >
                بازگشت به رگال
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="py-gutter-xl lg:py-section bg-light-surface-container-high text-light-on-surface border-t border-light-outline-variant">
      <div className="max-w-3xl mx-auto px-gutter-md text-center flex flex-col items-center gap-gutter-md">
        <span className="font-mono text-mono-md text-light-secondary uppercase">PRIVATE ACCESS</span>
        <h2 className="font-headline text-headline-md text-light-on-surface">
          عضویت در خبرنامه کلکسیون‌های محدود
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
          پیش از عرضه عمومی، از ورود مدل‌های جدید سه‌بعدی و نسخه‌های محدود آگاه شوید.
        </p>
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md flex flex-col sm:flex-row items-stretch gap-gutter-sm mt-gutter-sm"
        >
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ایمیل خود را وارد کنید..."
            className="flex-1 px-gutter-lg py-gutter-md rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
          />
          <button
            type="submit"
            className="px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors whitespace-nowrap shrink-0"
          >
            عضویت
          </button>
        </form>
        {submitted && (
          <p id="newsletter-status" className="font-label text-label-md text-success">
            عضویت شما با موفقیت ثبت شد.
          </p>
        )}
      </div>
    </section>
  );
}

interface SiteFooterProps {
  onShowPolicy: (title: string, body: string) => void;
}

export function SiteFooter({ onShowPolicy }: SiteFooterProps) {
  return (
    <footer
      id="site-footer"
      className="bg-dark-surface text-dark-on-surface border-t border-dark-outline-variant/40 pt-gutter-xl pb-gutter-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-dark-outline-variant/40">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-8 h-8 rounded-full border border-accent flex items-center justify-center text-accent font-display text-title-md">
              V
            </span>
            <span className="font-display text-headline-md tracking-wider">ATELIER VÉRA</span>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            فروشگاه اینترنتی سه‌بعدی پوشاک لوکس زمستانی؛ تلفیق طراحی مینیمال، نورپردازی استودیویی و بررسی واقعی محصولات.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-headline text-title-md text-dark-on-surface mb-gutter-xs">
            درباره و قوانین
          </h3>
          <a
            href="#brand-experience"
            className="font-body text-body-md text-dark-on-surface-variant hover:text-accent"
          >
            درباره ما
          </a>
          <button
            type="button"
            onClick={() =>
              onShowPolicy(
                'قوانین خرید و بازگشت',
                'تمامی کاپشن‌های کلکسیون ATELIER VÉRA دارای ۷ روز ضمانت تعویض سایز و بازگشت وجه در صورت حفظ پلمب اصالت و تگ آتلیه هستند.'
              )
            }
            className="font-body text-body-md text-dark-on-surface-variant hover:text-accent text-right"
          >
            قوانین خرید و بازگشت
          </button>
          <button
            type="button"
            onClick={() =>
              onShowPolicy(
                'شرایط ارسال VIP',
                'ارسال تمامی سفارش‌های تهران با پیک اختصاصی در کمتر از ۳ ساعت و ارسال به سراسر کشور به صورت رایگان و با بسته‌بندی ضدضربه آتلیه انجام می‌شود.'
              )
            }
            className="font-body text-body-md text-dark-on-surface-variant hover:text-accent text-right"
          >
            شرایط ارسال VIP
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-dark-on-surface mb-gutter-xs">
            پشتیبانی و ارتباط
          </h3>
          <span className="font-body text-body-md text-dark-on-surface-variant">
            تماس: ۰۲۱-۸۸۴۴۱۲۹۰
          </span>
          <span className="font-body text-body-md text-dark-on-surface-variant">
            پشتیبانی: concierge@ateliervera.ir
          </span>
          <span className="font-body text-body-md text-dark-on-surface-variant">
            تهران، فرشته، بوتیک مرکزی ورا
          </span>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-dark-on-surface mb-gutter-xs">
            شبکه‌های اجتماعی
          </h3>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() =>
                onShowPolicy(
                  'صفحه رسمی Instagram',
                  'برای مشاهده پشت‌صحنه عکاسی استودیویی و معرفی کالکشن‌های فصلی، صفحه @ateliervera.ir را دنبال کنید.'
                )
              }
              className="px-gutter-md py-gutter-xs rounded-full border border-dark-outline-variant text-label-md hover:border-accent hover:text-accent transition-colors"
            >
              Instagram
            </button>
            <button
              type="button"
              onClick={() =>
                onShowPolicy(
                  'کانال VIP تلگرام',
                  'اطلاع‌رسانی لحظه‌ای موجودی سایزها و مشاوره مستقیم استایلیست در کانال رسمی ATELIER VÉRA.'
                )
              }
              className="px-gutter-md py-gutter-xs rounded-full border border-dark-outline-variant text-label-md hover:border-accent hover:text-accent transition-colors"
            >
              Telegram
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-dark-on-surface-variant">
        <span className="font-label text-label-md">
          © ۲۰۲۶ ATELIER VÉRA — تمامی حقوق محفوظ است.
        </span>
        <span className="font-mono text-mono-md">SANDBOX E-COMMERCE PROTOTYPE</span>
      </div>
    </footer>
  );
}
