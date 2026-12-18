import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Product } from '../types';
import { formatPrice } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface HeroRackShowroomProps {
  products: Product[];
  onInspect: (id: string) => void;
}

export function HeroRackShowroom({ products, onInspect }: HeroRackShowroomProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [rackOffset, setRackOffset] = useState(0);
  const [activeDotIdx, setActiveDotIdx] = useState<number | null>(null);
  const [hoveredProduct, setHoveredProduct] = useState<Product | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    totalMoved: 0,
  });

  // Three.js WebGL architectural floor & studio spotlight ambiance
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      setWebglReady(false);
      return;
    }

    const scene = new THREE.Scene();
    const getSize = () => ({
      width: canvas.clientWidth || 1200,
      height: canvas.clientHeight || 500,
    });

    const { width, height } = getSize();
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 8.4);

    const ambient = new THREE.AmbientLight(0xfff5ea, 1.0);
    scene.add(ambient);

    const spot1 = new THREE.SpotLight(0xffe4c4, 1.4, 30, Math.PI / 4, 0.5);
    spot1.position.set(0, 6, 5);
    scene.add(spot1);

    const floorGeo = new THREE.PlaneGeometry(24, 10);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x1a1512,
      roughness: 0.65,
      metalness: 0.2,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.25;
    scene.add(floor);

    // Subtle brushed bronze architectural pillars on sides for depth
    const pillarGeo = new THREE.CylinderGeometry(0.03, 0.03, 4.6, 16);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0xc8a487,
      roughness: 0.35,
      metalness: 0.85,
    });
    const leftPillar = new THREE.Mesh(pillarGeo, pillarMat);
    leftPillar.position.set(-5.2, 0.05, -0.8);
    const rightPillar = new THREE.Mesh(pillarGeo, pillarMat);
    rightPillar.position.set(5.2, 0.05, -0.8);
    scene.add(leftPillar, rightPillar);

    const handleResize = () => {
      if (!canvas) return;
      const next = getSize();
      renderer.setSize(next.width, next.height, false);
      camera.aspect = next.width / next.height;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      floorGeo.dispose();
      floorMat.dispose();
      pillarGeo.dispose();
      pillarMat.dispose();
      renderer.dispose();
    };
  }, []);

  // Drag left/right on the rack stage
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragStateRef.current.active) return;
      const dx = e.clientX - dragStateRef.current.startX;
      dragStateRef.current.startX = e.clientX;
      dragStateRef.current.totalMoved += Math.abs(dx);
      setRackOffset((prev) => Math.max(-420, Math.min(420, prev + dx)));
    };

    const handlePointerUp = () => {
      dragStateRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const nudgeRack = (dir: number) => {
    setActiveDotIdx(null);
    setRackOffset((prev) => Math.max(-420, Math.min(420, prev + dir * 220)));
  };

  const resetRackCamera = () => {
    setActiveDotIdx(null);
    setRackOffset(0);
  };

  const focusRackIndex = (idx: number) => {
    setActiveDotIdx(idx);
    const centerOffset = (2.5 - idx) * 140;
    setRackOffset(Math.max(-420, Math.min(420, centerOffset)));
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      totalMoved: 0,
    };
  };

  const handleJacketClick = (id: string) => {
    // Prevent accidental inspection trigger when finishing a drag gesture
    if (dragStateRef.current.totalMoved > 8) return;
    onInspect(id);
  };

  return (
    <section
      id="hero-showroom"
      className="relative min-h-screen bg-dark-surface text-dark-on-surface pt-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Ambient Studio Top Lighting */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-dark-primary-container/35 to-transparent" />

      {/* Hero Copy Overlay (Top) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md lg:px-page-margin pt-gutter-lg lg:pt-gutter-xl flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pointer-events-none">
        <div className="max-w-xl flex flex-col gap-gutter-sm pointer-events-auto">
          <span className="font-mono text-mono-md text-accent uppercase tracking-widest">
            WINTER 2026 · 3D ATELIER SHOWROOM
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
            رگال سه‌بعدی کاپشن‌های لوکس؛ لمسِ دیجیتالِ معماریِ پوشاک
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty max-w-prose">
            رگال را با ماوس یا لمس حرکت دهید، روی هر کاپشن مکث کنید و برای جداسازی از رگال و بررسی دقیق متریال، سایز و رنگ کلیک کنید.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md pointer-events-auto">
          <a
            href="#collection"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent transition-transform duration-state-change ease-state-change active:scale-95 whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">کاوش در کلکسیون</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_downward
            </span>
          </a>
          <button
            type="button"
            onClick={() => onInspect('AV-03')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-dark-outline text-dark-on-surface hover:bg-dark-surface-container-high transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              360
            </span>
            <span className="font-label text-label-lg">خرید فوری منتخب</span>
          </button>
        </div>
      </div>

      {/* 3D Interactive Clothing Rack Stage */}
      <div
        id="rack-stage-container"
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
        className="relative flex-1 w-full min-h-[460px] lg:min-h-[540px] flex items-center justify-center my-gutter-md overflow-hidden select-none"
      >
        {/* Three.js WebGL Architectural Rack & Studio Floor */}
        {webglReady && (
          <canvas
            id="three-rack-canvas"
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block pointer-events-none"
          />
        )}

        {/* Brushed Bronze Top Rail + Hanging Jackets in 3D Perspective */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-md flex flex-col items-center">
          <div className="w-full h-1.5 rounded-full bg-gradient-to-r from-dark-outline-variant via-accent to-dark-outline-variant shadow-lg mb-gutter-xs" />
          <div
            id="rack-hangers-track"
            className="w-full flex items-start justify-center gap-gutter-md lg:gap-gutter-lg py-gutter-sm transition-transform duration-rack-glide ease-rack-glide"
            style={{
              perspective: '1200px',
              transform: `translateX(${rackOffset}px)`,
            }}
          >
            {products.map((prod) => (
              <div
                key={prod.id}
                onClick={() => handleJacketClick(prod.id)}
                onMouseEnter={() => setHoveredProduct(prod)}
                onMouseLeave={() => setHoveredProduct(null)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspect(prod.id);
                  }
                }}
                aria-label={`جداسازی ${prod.name} از رگال`}
                className="group relative w-44 sm:w-48 lg:w-52 shrink-0 flex flex-col items-center cursor-pointer transition-transform duration-rack-glide ease-rack-glide hover:-translate-y-2 hover:scale-105 focus-visible:outline-2 focus-visible:outline-accent rounded-md"
              >
                {/* Metallic Hanger Hook */}
                <div className="w-6 h-5 border-t-2 border-r-2 border-l-2 border-accent rounded-t-full -mb-1" />
                <div className="w-24 h-2 rounded-full bg-dark-primary-container border border-accent/60 mb-gutter-xs" />
                {/* Jacket Silhouette Frame */}
                <div className="w-full h-64 sm:h-72 rounded-md overflow-hidden bg-light-surface-container border border-dark-outline-variant/60 shadow-2xl group-hover:border-accent transition-all duration-rack-glide">
                  <ResilientImage
                    src={prod.image}
                    alt={prod.name}
                    fallbackLabel={prod.name}
                    className="w-full h-full object-contain p-gutter-xs pointer-events-none"
                  />
                </div>
                <div className="mt-gutter-sm text-center opacity-85 group-hover:opacity-100 transition-opacity">
                  <span className="block font-display text-title-md text-dark-on-surface leading-tight">
                    {prod.brand}
                  </span>
                  <span className="block font-mono text-label-sm text-accent tabular-nums">
                    {formatPrice(prod.price)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Hover Tooltip on Rack */}
        {hoveredProduct && (
          <div
            id="rack-hover-card"
            className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 z-20 px-gutter-lg py-gutter-md rounded-md bg-dark-surface-container/95 border border-dark-outline-variant shadow-2xl flex items-center gap-gutter-lg max-w-[92vw]"
          >
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-mono-md text-accent">{hoveredProduct.brand}</span>
              <span className="font-headline text-title-md text-dark-on-surface truncate">
                {hoveredProduct.name}
              </span>
            </div>
            <div className="h-8 w-px bg-dark-outline-variant shrink-0" />
            <div className="flex flex-col items-end shrink-0">
              <span className="font-mono text-mono-md text-dark-primary tabular-nums">
                {formatPrice(hoveredProduct.price)}
              </span>
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                کلیک برای جداسازی از رگال
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Rack Controls & Scroll Indicator */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md lg:px-page-margin pb-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md border-t border-dark-outline-variant/30 pt-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => nudgeRack(-1)}
            aria-label="حرکت رگال به راست"
            className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center hover:bg-dark-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chevron_right
            </span>
          </button>
          <button
            type="button"
            onClick={() => nudgeRack(1)}
            aria-label="حرکت رگال به چپ"
            className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center hover:bg-dark-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            onClick={resetRackCamera}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              center_focus_strong
            </span>
            <span className="font-label text-label-md">بازنشانی دوربین</span>
          </button>
        </div>

        {/* Quick Jacket Selector Dots */}
        <div id="rack-dots" className="flex items-center gap-gutter-sm">
          {products.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => focusRackIndex(idx)}
              aria-label={`انتخاب ${p.name}`}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                activeDotIdx === idx ? 'bg-accent scale-125' : 'bg-dark-outline hover:bg-accent'
              }`}
            />
          ))}
        </div>

        <a
          href="#collection"
          className="hidden md:inline-flex items-center gap-gutter-xs text-dark-on-surface-variant hover:text-accent transition-colors whitespace-nowrap shrink-0"
        >
          <span className="font-label text-label-md">اسکرول به کلکسیون</span>
          <span className="material-symbols-outlined text-label-lg animate-bounce" aria-hidden="true">
            south
          </span>
        </a>
      </div>
    </section>
  );
}
