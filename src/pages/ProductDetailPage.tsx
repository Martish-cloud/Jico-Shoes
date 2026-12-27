import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Box, Check, Heart, Image as ImageIcon, Minus, Plus, Rotate3d, ShieldAlert, ShoppingBag } from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { KineticText } from '../components/KineticText';
import type { ShoeVariantName } from '../components/Shoe3DCanvas';
import { availabilityLabel, cn, formatPrice } from '../utils/format';

const LazyShoe3DCanvas = lazy(() => import('../components/Shoe3DCanvas'));

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, openCart, toggleWishlist, isWishlisted } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [zoomed, setZoomed] = useState(false);
  const [view3D, setView3D] = useState(false);
  const [modelVariant, setModelVariant] = useState<ShoeVariantName>('midnight');

  const supports3D = product?.id === 'jc-m-001';

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedColorIdx(0);
      setSelectedSize(product.sizes[Math.min(2, product.sizes.length - 1)] ?? product.sizes[0]);
      setQuantity(1);
      setView3D(false);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-muted">Not Found</p>
        <h1 className="font-display text-4xl sm:text-5xl text-obsidian">
          Style not found in sample catalogue
        </h1>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-obsidian text-champagne px-6 py-3 text-xs uppercase tracking-[0.2em]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>
      </div>
    );
  }

  const galleryImages = Array.from(
    new Set([
      ...product.images,
      ...product.colors.map((c) => c.image).filter((x): x is string => Boolean(x)),
    ]),
  );

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const mainSrc = galleryImages[activeImage] ?? product.images[0];
  const status = availabilityLabel(product.availability);
  const wishlisted = isWishlisted(product.id);
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.gender === product.gender || p.categoryGroup === product.categoryGroup),
  ).slice(0, 4);

  const handleColorPick = (idx: number) => {
    setSelectedColorIdx(idx);
    const colImg = product.colors[idx]?.image;
    if (colImg) {
      const imgIdx = galleryImages.indexOf(colImg);
      if (imgIdx >= 0) setActiveImage(imgIdx);
    }
  };

  const handleZoomMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  return (
    <div className="bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-charcoal/55 mb-8">
          <Link to="/" className="hover:text-obsidian">Home</Link>
          <span>/</span>
          <Link to={`/${product.gender}`} className="hover:text-obsidian">
            {product.gender === 'men' ? "Men's" : "Women's"}
          </Link>
          <span>/</span>
          <span className="text-obsidian">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Gallery + Optional Interactive 3D View */}
          <div className="lg:col-span-7 space-y-4">
            {supports3D && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-white border border-stonebg">
                  <button
                    type="button"
                    onClick={() => setView3D(false)}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-[10px] font-mono uppercase tracking-[0.16em] transition-colors',
                      !view3D ? 'bg-obsidian text-champagne font-bold' : 'text-charcoal/70 hover:text-obsidian',
                    )}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    Studio Gallery
                  </button>
                  <button
                    type="button"
                    onClick={() => setView3D(true)}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-[10px] font-mono uppercase tracking-[0.16em] transition-colors',
                      view3D ? 'bg-obsidian text-champagne font-bold' : 'text-charcoal/70 hover:text-obsidian',
                    )}
                  >
                    <Box className="w-3.5 h-3.5" />
                    Interactive 3D
                  </button>
                </div>

                {view3D && (
                  <div className="flex items-center gap-1.5">
                    {(['midnight', 'street', 'beach'] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setModelVariant(v)}
                        className={cn(
                          'px-2.5 py-1 rounded border text-[10px] font-mono uppercase tracking-wider transition-colors',
                          modelVariant === v
                            ? 'bg-obsidian text-champagne border-obsidian'
                            : 'bg-white text-charcoal border-stonebg hover:border-obsidian',
                        )}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {view3D && supports3D ? (
              <div className="relative aspect-[4/3] hero-obsidian-stage rounded-2xl overflow-hidden border border-champagne/30 shadow-luxury">
                <Suspense
                  fallback={
                    <div className="w-full h-full flex flex-col items-center justify-center text-champagne">
                      <Rotate3d className="w-6 h-6 animate-spin mb-2" />
                      <span className="font-mono text-[10px] uppercase tracking-widest">
                        Loading WebGL 3D View...
                      </span>
                    </div>
                  }
                >
                  <LazyShoe3DCanvas variant={modelVariant} autoRotate />
                </Suspense>
              </div>
            ) : (
              <div
                onMouseEnter={() => setZoomed(true)}
                onMouseLeave={() => setZoomed(false)}
                onMouseMove={handleZoomMove}
                className="relative aspect-[4/3] bg-white rounded-2xl overflow-hidden border border-stonebg cursor-zoom-in"
              >
                <img
                  src={mainSrc}
                  alt={`${product.name} — ${activeColor?.name ?? ''}`}
                  style={{
                    transformOrigin: zoomOrigin,
                    transform: zoomed ? 'scale(1.55)' : 'scale(1)',
                  }}
                  className="w-full h-full object-cover transition-transform duration-200 ease-out"
                />
                <span className="absolute bottom-3 right-3 bg-obsidian/75 text-ivory/85 font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded backdrop-blur-sm pointer-events-none">
                  Hover to zoom
                </span>
              </div>
            )}

            {galleryImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {galleryImages.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      'w-24 aspect-[4/3] rounded-lg overflow-hidden border transition-all shrink-0 bg-white',
                      activeImage === idx
                        ? 'border-champagne ring-1 ring-champagne'
                        : 'border-stonebg opacity-70 hover:opacity-100',
                    )}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2 border-b border-stonebg pb-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.22em] text-champagne-muted font-medium">
                  {product.gender === 'men' ? "Men's" : "Women's"} · {product.category}
                </span>
                <span className={cn('text-[10px] uppercase tracking-wider px-2 py-0.5 border rounded-sm font-medium', status.tone)}>
                  {status.label}
                </span>
              </div>
              <KineticText
                key={product.id}
                triggerKey={product.id}
                as="h1"
                mode="chars"
                immediate
                staggerMs={18}
                text={product.name}
                className="font-display text-4xl sm:text-5xl text-obsidian leading-tight"
              />
              <p className="text-sm text-charcoal/70">{product.subtitle}</p>
              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-2xl font-semibold text-obsidian">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-base text-charcoal/45 line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
                <span className="text-[11px] text-charcoal/50">(Sample price)</span>
              </div>
            </div>

            <p className="text-sm text-charcoal/80 leading-relaxed">{product.description}</p>

            {/* Colour Swatches */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-obsidian font-semibold mb-2.5">
                Colour: <span className="font-normal text-charcoal/70">{activeColor.name}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => handleColorPick(idx)}
                    aria-label={`Select colour ${c.name}`}
                    className={cn(
                      'w-8 h-8 rounded-full border transition-transform',
                      selectedColorIdx === idx
                        ? 'border-obsidian ring-2 ring-champagne ring-offset-2 scale-105'
                        : 'border-charcoal/25 hover:scale-105',
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-obsidian font-semibold">
                  Select EU Size (Sample)
                </p>
                <span className="text-[11px] text-charcoal/55">{product.fitNotes}</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={cn(
                      'py-2.5 text-xs font-medium border transition-colors',
                      selectedSize === sz
                        ? 'bg-burgundy text-cream border-burgundy'
                        : 'bg-ivory text-charcoal border-cream-dark hover:border-burgundy',
                    )}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center border border-stonebg bg-white h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-full flex items-center justify-center hover:bg-ivory transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-full flex items-center justify-center hover:bg-ivory transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, selectedSize, activeColor.name, quantity);
                  openCart();
                }}
                className="flex-1 min-w-[180px] h-12 bg-burgundy text-cream text-xs uppercase tracking-[0.22em] font-semibold hover:bg-burgundy-dark transition-colors flex items-center justify-center gap-2 shadow-burgundy"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={cn(
                  'w-12 h-12 border flex items-center justify-center transition-colors',
                  wishlisted
                    ? 'bg-burgundy text-cream border-burgundy'
                    : 'bg-ivory text-charcoal border-cream-dark hover:border-forest hover:text-forest',
                )}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart className={cn('w-4 h-4', wishlisted && 'fill-current')} />
              </button>
            </div>

            {/* Highlights & Specs */}
            <div className="bg-white border border-stonebg rounded-xl p-5 space-y-4">
              <h2 className="text-[11px] uppercase tracking-[0.22em] text-obsidian font-sans font-semibold">
                Key Highlights (Sample Spec)
              </h2>
              <ul className="space-y-2 text-xs text-charcoal/80">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-champagne-dark shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-stonebg grid grid-cols-1 gap-2 text-xs">
                <p>
                  <span className="font-semibold text-obsidian">Materials:</span>{' '}
                  <span className="text-charcoal/75">{product.materials}</span>
                </p>
                <p>
                  <span className="font-semibold text-obsidian">Sole:</span>{' '}
                  <span className="text-charcoal/75">{product.soleType}</span>
                </p>
                <p>
                  <span className="font-semibold text-obsidian">Catalogue Ref:</span>{' '}
                  <span className="text-charcoal/75">{product.referenceNote}</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-[11px] text-charcoal/65 bg-stonebg/55 p-3.5 rounded-lg">
              <ShieldAlert className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
              <p>
                This is a clearly identified sample product entry. Real SKU pricing, stock
                availability, and payment processing are not live yet.
              </p>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-20 pt-12 border-t border-stonebg">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-champagne-muted">
                  Continue Exploring
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-obsidian mt-1">
                  Pair &amp; Compare
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
