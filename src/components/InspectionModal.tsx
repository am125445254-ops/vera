import { useEffect, useRef, useState } from 'react';
import type { JacketSize, Product } from '../types';
import { formatPrice } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface InspectionModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: JacketSize) => void;
  onToggleWishlist: (id: string) => void;
}

const SIZES: JacketSize[] = ['S', 'M', 'L', 'XL'];

export function InspectionModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: InspectionModalProps) {
  const [selectedSize, setSelectedSize] = useState<JacketSize>('M');
  const [zoomed, setZoomed] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0 });

  useEffect(() => {
    setZoomed(false);
    setRotation({ x: 0, y: 0 });
    setSelectedSize('M');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      setRotation({
        y: Math.max(-45, Math.min(45, dx * 0.35)),
        x: Math.max(-15, Math.min(15, -dy * 0.15)),
      });
    };
    const handleUp = () => {
      dragRef.current.active = false;
    };
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, []);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface-dim/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        id="inspection-modal"
        onClick={(e) => e.stopPropagation()}
        className="w-[95vw] max-w-5xl max-h-[92vh] overflow-y-auto rounded-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant shadow-2xl grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left/Top: Interactive 3D Turnaround Stage */}
        <div className="lg:col-span-6 bg-dark-surface-container-lowest p-gutter-xl flex flex-col items-center justify-between gap-gutter-md relative">
          <div className="w-full flex items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-md text-accent">SKU: {product.id}</span>
            <div className="flex items-center gap-gutter-xs">
              <button
                type="button"
                onClick={() => setRotation({ x: 0, y: 0 })}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full border border-dark-outline-variant text-label-md hover:bg-dark-surface-container-high transition-colors"
                aria-label="بازنشانی زاویه"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  restart_alt
                </span>
              </button>
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-dark-outline-variant text-label-md hover:bg-dark-surface-container-high transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  {zoomed ? 'zoom_out' : 'zoom_in'}
                </span>
                <span>{zoomed ? 'کوچک‌نمایی' : 'بزرگنمایی'}</span>
              </button>
            </div>
          </div>

          <div
            id="jacket-3d-stage"
            onPointerDown={(e) => {
              dragRef.current = {
                active: true,
                startX: e.clientX,
                startY: e.clientY,
              };
            }}
            className="jacket-3d-stage w-full h-80 lg:h-96 flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
          >
            <div
              id="jacket-3d-card"
              className="jacket-3d-card relative w-64 h-80 rounded-md overflow-hidden shadow-2xl border border-dark-outline-variant/40 bg-light-surface-container"
              style={{
                transform: `rotateY(${rotation.y}deg) rotateX(${rotation.x}deg) ${
                  rotation.y !== 0 || rotation.x !== 0 ? 'scale(1.03)' : ''
                }`,
              }}
            >
              <ResilientImage
                src={product.image}
                alt={product.name}
                fallbackLabel={product.name}
                className="w-full h-full object-cover transition-transform duration-rack-glide pointer-events-none"
                style={{ transform: zoomed ? 'scale(1.35)' : 'scale(1)' }}
              />
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm text-dark-on-surface-variant">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              360
            </span>
            <span className="font-label text-label-md">
              برای چرخش زاویه سه‌بعدی روی تصویر بکشید
            </span>
          </div>
        </div>

        {/* Right/Bottom: Product Details, Color/Size & Add to Cart */}
        <div className="lg:col-span-6 p-gutter-xl flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <span className="font-label text-label-md text-accent">
                  {product.brand} · {product.colorName}
                </span>
                <h2
                  id="modal-title"
                  className="font-display text-headline-lg-mobile lg:text-headline-md text-dark-on-surface mt-gutter-xs"
                >
                  {product.name}
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant mt-1">
                  {product.faName}
                </p>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                  className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center hover:bg-dark-surface-container-high text-accent"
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
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="بازگشت به رگال"
                  className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center hover:bg-dark-surface-container-high"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-gutter-md flex-wrap">
              <span className="font-mono text-headline-md text-dark-primary tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-body-md text-dark-on-surface-variant line-through tabular-nums">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-success text-on-success font-label text-label-sm">
                موجود در انبار
              </span>
            </div>

            <p className="font-body text-body-md text-dark-on-surface-variant">{product.desc}</p>

            {/* Fabric & Specs */}
            <div className="p-gutter-md rounded bg-dark-surface-container-low border border-dark-outline-variant/50 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-surface">
                مشخصات فنی و متریال:
              </span>
              <span className="font-body text-body-md text-dark-on-surface-variant">
                {product.specs}
              </span>
            </div>

            {/* Size Selector */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-surface">انتخاب سایز:</span>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {SIZES.map((size) => {
                  const isActive = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-gutter-md py-gutter-xs rounded-full font-mono text-mono-md transition-colors ${
                        isActive
                          ? 'bg-dark-primary text-dark-on-primary'
                          : 'border border-dark-outline-variant hover:border-accent text-dark-on-surface'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch gap-gutter-sm pt-gutter-md border-t border-dark-outline-variant">
            <button
              type="button"
              onClick={() => onAddToCart(product, selectedSize)}
              className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent font-label text-label-lg transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add_shopping_cart
              </span>
              <span>افزودن به سبد خرید</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-lg py-gutter-md rounded-full border border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-container-high font-label text-label-lg transition-colors whitespace-nowrap"
            >
              بازگشت به رگال
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
