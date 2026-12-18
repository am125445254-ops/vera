import { useEffect, useState } from 'react';
import { PRODUCTS } from './data/products';
import type {
  CartItem,
  CollectionViewMode,
  FeaturedTab,
  FilterCategory,
  JacketSize,
  OrderRecord,
  PaymentStatus,
  Product,
} from './types';
import { HeroRackShowroom } from './components/HeroRackShowroom';
import { CollectionSection } from './components/CollectionSection';
import { FeaturedSection } from './components/FeaturedSection';
import {
  BrandExperienceSection,
  NewsletterSection,
  SiteFooter,
} from './components/BrandAndNewsletter';
import { InspectionModal } from './components/InspectionModal';
import { CartDrawer } from './components/CartDrawer';
import {
  AccountModal,
  MobileNavDrawer,
  PolicyModal,
  SearchModal,
  SiteHeader,
  WishlistModal,
} from './components/HeaderAndOverlays';

const CART_STORAGE_KEY = 'atelier_vera_cart';
const WISHLIST_STORAGE_KEY = 'atelier_vera_wishlist';
const ORDERS_STORAGE_KEY = 'atelier_vera_orders';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [viewMode, setViewMode] = useState<CollectionViewMode>('grid');
  const [activeFeaturedTab, setActiveFeaturedTab] = useState<FeaturedTab>('newest');

  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(ORDERS_STORAGE_KEY, [])
  );
  const [couponDiscount, setCouponDiscount] = useState(0);

  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [policyInfo, setPolicyInfo] = useState<{ title: string; body: string } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  const handleInspectById = (id: string) => {
    const found = PRODUCTS.find((item) => item.id === id) || PRODUCTS[0];
    setInspectedProduct(found);
  };

  const addItemToCart = (product: Product, size: JacketSize) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.id === product.id && i.size === size);
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          faName: product.faName,
          price: product.price,
          image: product.image,
          size,
          qty: 1,
        },
      ];
    });
  };

  const handleQuickAdd = (id: string) => {
    const prod = PRODUCTS.find((item) => item.id === id);
    if (!prod) return;
    addItemToCart(prod, 'M');
    setCartOpen(true);
  };

  const handleModalAddToCart = (product: Product, size: JacketSize) => {
    addItemToCart(product, size);
    setInspectedProduct(null);
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, size: JacketSize, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleApplyCoupon = (code: string): boolean => {
    if (code.trim().toUpperCase() === 'VERA10') {
      setCouponDiscount(0.1);
      return true;
    }
    return false;
  };

  const handleSimulatePayment = (status: PaymentStatus, finalTotal: number) => {
    if (status === 'Successful' && cart.length > 0) {
      const itemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
      const newOrder: OrderRecord = {
        orderId: String(Math.floor(1000 + Math.random() * 9000)),
        date: new Date().toLocaleDateString('fa-IR'),
        total: finalTotal,
        status,
        itemsCount,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setCouponDiscount(0);
    }
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body">
      <SiteHeader
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onFilterNavigate={setActiveFilter}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)}
      />

      <main>
        <HeroRackShowroom products={PRODUCTS} onInspect={handleInspectById} />

        <CollectionSection
          products={PRODUCTS}
          activeFilter={activeFilter}
          viewMode={viewMode}
          wishlistIds={wishlistIds}
          onFilterChange={setActiveFilter}
          onViewModeChange={setViewMode}
          onInspect={handleInspectById}
          onQuickAdd={handleQuickAdd}
          onToggleWishlist={handleToggleWishlist}
        />

        <FeaturedSection
          products={PRODUCTS}
          activeTab={activeFeaturedTab}
          onTabChange={setActiveFeaturedTab}
          onInspect={handleInspectById}
        />

        <BrandExperienceSection />

        <NewsletterSection />
      </main>

      <SiteFooter onShowPolicy={(title, body) => setPolicyInfo({ title, body })} />

      <InspectionModal
        product={inspectedProduct}
        isWishlisted={inspectedProduct ? wishlistIds.includes(inspectedProduct.id) : false}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleModalAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        cart={cart}
        couponDiscount={couponDiscount}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onApplyCoupon={handleApplyCoupon}
        onSimulatePayment={handleSimulatePayment}
      />

      <MobileNavDrawer
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      <SearchModal
        open={searchOpen}
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onInspect={handleInspectById}
      />

      <WishlistModal
        open={wishlistOpen}
        products={PRODUCTS}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onInspect={handleInspectById}
        onToggleWishlist={handleToggleWishlist}
      />

      <AccountModal
        open={accountOpen}
        orders={orders}
        onClose={() => setAccountOpen(false)}
      />

      <PolicyModal info={policyInfo} onClose={() => setPolicyInfo(null)} />
    </div>
  );
}
