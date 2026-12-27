import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { ALL_CATEGORIES, MENS_CATEGORIES, WOMENS_CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { KineticText } from '../components/KineticText';
import { Gender, SortOption } from '../types';
import { cn } from '../utils/format';

interface CollectionPageProps {
  scope: 'all' | Gender;
}

const PRICE_RANGES = [
  { id: 'all', label: 'Any Price', min: 0, max: Infinity },
  { id: 'under-160', label: 'Under $160', min: 0, max: 159 },
  { id: '160-200', label: '$160 – $200', min: 160, max: 200 },
  { id: '201-250', label: '$201 – $250', min: 201, max: 250 },
  { id: 'over-250', label: '$250+', min: 251, max: Infinity },
];

export const CollectionPage: React.FC<CollectionPageProps> = ({ scope }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category') ?? 'All';
  const initialNewOnly = searchParams.get('filter') === 'new';

  const [query, setQuery] = useState(initialQuery);
  const [genderFilter, setGenderFilter] = useState<'all' | Gender>(scope);
  const [categoryGroup, setCategoryGroup] = useState(initialCategory);
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [sizeFilter, setSizeFilter] = useState('All');
  const [newOnly, setNewOnly] = useState(initialNewOnly);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync genderFilter when route switches between /men, /women, /shop
  React.useEffect(() => {
    setGenderFilter(scope);
    setCategoryGroup(searchParams.get('category') ?? 'All');
    setQuery(searchParams.get('q') ?? '');
    setNewOnly(searchParams.get('filter') === 'new');
  }, [scope, searchParams]);

  const categoryPool = useMemo(() => {
    if (genderFilter === 'men') return MENS_CATEGORIES;
    if (genderFilter === 'women') return WOMENS_CATEGORIES;
    return ALL_CATEGORIES;
  }, [genderFilter]);

  const categoryOptions = useMemo(() => {
    const names = Array.from(new Set(categoryPool.map((c) => c.group)));
    return ['All', ...names];
  }, [categoryPool]);

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    for (const p of PRODUCTS) {
      if (genderFilter === 'all' || p.gender === genderFilter) {
        p.sizes.forEach((s) => set.add(s));
      }
    }
    return ['All', ...Array.from(set).sort((a, b) => Number(a) - Number(b))];
  }, [genderFilter]);

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRangeId) ?? PRICE_RANGES[0];
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (genderFilter !== 'all' && p.gender !== genderFilter) return false;
      if (categoryGroup !== 'All' && p.categoryGroup !== categoryGroup) return false;
      if (newOnly && !p.newArrival) return false;
      if (p.price < range.min || p.price > range.max) return false;
      if (sizeFilter !== 'All' && !p.sizes.includes(sizeFilter)) return false;
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.category} ${p.categoryGroup} ${p.gender} ${p.referenceNote}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [genderFilter, categoryGroup, newOnly, priceRangeId, sizeFilter, query, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setCategoryGroup('All');
    setPriceRangeId('all');
    setSizeFilter('All');
    setNewOnly(false);
    setSortBy('featured');
    if (scope === 'all') setGenderFilter('all');
    setSearchParams({});
  };

  const hasActiveFilters =
    query !== '' ||
    categoryGroup !== 'All' ||
    priceRangeId !== 'all' ||
    sizeFilter !== 'All' ||
    newOnly ||
    (scope === 'all' && genderFilter !== 'all');

  const heading =
    scope === 'men'
      ? "Men's Collection"
      : scope === 'women'
        ? "Women's Collection"
        : 'All Footwear';

  const subheading =
    scope === 'men'
      ? 'Formal Oxfords, derbies, monk straps, loafers, moccasins, boots, sneakers, and sandals guided by our 60-style men’s reference sheet.'
      : scope === 'women'
        ? 'High heels, pumps, stilettos, block heels, wedges, espadrilles, sneakers, ballet flats, and loafers guided by our 50-style women’s reference sheet.'
        : 'Explore every sample entry across the JICO SHOES men’s and women’s collections. Replace entries centrally in src/data/products.ts.';

  const FilterPanel = (
    <div className="space-y-7">
      {scope === 'all' && (
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.22em] text-obsidian font-semibold mb-3">
            Department
          </h3>
          <div className="flex flex-wrap gap-2">
            {(['all', 'men', 'women'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  setGenderFilter(g);
                  setCategoryGroup('All');
                }}
                className={cn(
                  'px-3.5 py-1.5 text-xs border transition-colors capitalize',
                  genderFilter === g
                    ? 'bg-burgundy text-cream border-burgundy'
                    : 'bg-ivory text-charcoal border-cream-dark hover:border-burgundy',
                )}
              >
                {g === 'all' ? 'All' : g}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-[11px] uppercase tracking-[0.22em] text-obsidian font-semibold mb-3">
          Category Family
        </h3>
        <div className="flex flex-col gap-1.5">
          {categoryOptions.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryGroup(cat)}
              className={cn(
                'text-left px-3 py-2 text-xs rounded-sm transition-colors flex items-center justify-between',
                categoryGroup === cat
                  ? 'bg-forest text-cream font-medium'
                  : 'text-charcoal hover:bg-sage/60',
              )}
            >
              <span>{cat}</span>
              {categoryGroup === cat && <span className="w-1.5 h-1.5 rounded-full bg-champagne" />}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[11px] uppercase tracking-[0.22em] text-obsidian font-semibold mb-3">
          Sample Price Range
        </h3>
        <div className="flex flex-col gap-1.5">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => setPriceRangeId(range.id)}
              className={cn(
                'text-left px-3 py-1.5 text-xs rounded-sm transition-colors',
                priceRangeId === range.id
                  ? 'bg-champagne/25 text-obsidian font-semibold border border-champagne/50'
                  : 'text-charcoal hover:bg-stonebg/60 border border-transparent',
              )}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[11px] uppercase tracking-[0.22em] text-obsidian font-semibold mb-3">
          EU Size
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {availableSizes.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setSizeFilter(sz)}
              className={cn(
                'min-w-[38px] h-8 px-2 text-xs border transition-colors',
                sizeFilter === sz
                  ? 'bg-burgundy text-cream border-burgundy font-semibold'
                  : 'bg-ivory text-charcoal border-cream-dark hover:border-burgundy',
              )}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2.5 cursor-pointer text-xs text-obsidian">
          <input
            type="checkbox"
            checked={newOnly}
            onChange={(e) => setNewOnly(e.target.checked)}
            className="accent-obsidian w-4 h-4"
          />
          <span>New arrivals only</span>
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-champagne-dark hover:text-obsidian font-semibold"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-cream min-h-screen">
      {/* Dark Cinematic Collection Banner */}
      <section className={cn(
        'text-cream border-b border-champagne/25 relative overflow-hidden',
        scope === 'men' ? 'atelier-forest-stage' : 'hero-burgundy-stage',
      )}>
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-4 bottom-0 font-display text-[18vw] leading-[0.78] uppercase text-stroke-ivory whitespace-nowrap"
        >
          {scope === 'men' ? 'MENS' : scope === 'women' ? 'WOMENS' : 'ARCHIVE'}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative z-10">
          <KineticText
            as="p"
            mode="typewriter"
            immediate
            staggerMs={24}
            text={`JICO SHOES // ${scope === 'men' ? '01 MENS EDITION' : scope === 'women' ? '02 WOMENS EDITION' : 'FULL CATALOGUE'}`}
            className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-champagne"
          />
          <KineticText
            key={heading}
            triggerKey={heading}
            as="h1"
            mode="chars"
            immediate
            staggerMs={24}
            text={heading}
            className="font-display text-5xl sm:text-7xl mt-2 leading-none"
          />
          <KineticText
            as="p"
            mode="blur"
            immediate
            delayMs={260}
            text={subheading}
            className="text-sm text-ivory/75 max-w-2xl mt-4 leading-relaxed"
          />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-stonebg">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-charcoal/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${heading.toLowerCase()}...`}
              className="w-full bg-white border border-stonebg pl-10 pr-4 py-2.5 text-sm text-obsidian placeholder:text-charcoal/40 focus:outline-none focus:border-champagne rounded-sm"
            />
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden inline-flex items-center gap-2 bg-white border border-stonebg px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-medium"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters
            </button>

            <span className="text-xs text-charcoal/65 hidden sm:inline">
              {filteredProducts.length} sample {filteredProducts.length === 1 ? 'style' : 'styles'}
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="bg-white border border-stonebg px-3.5 py-2.5 text-xs uppercase tracking-[0.14em] text-obsidian focus:outline-none focus:border-champagne rounded-sm"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 bg-white border border-stonebg rounded-xl p-6">
              {FilterPanel}
            </div>
          </aside>

          <div className="lg:col-span-9 space-y-12">
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-stonebg rounded-xl p-12 text-center space-y-4">
                <p className="font-display text-3xl text-obsidian">No styles match these filters</p>
                <p className="text-xs text-charcoal/65">
                  Try widening your price range, clearing the search term, or selecting another size.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-obsidian text-champagne px-6 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-champagne hover:text-obsidian transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Complete Reference Category Guide */}
            <section className="bg-white border border-stonebg rounded-2xl p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-muted font-medium">
                  Reference Range Guide (Not Live Stock)
                </p>
                <h2 className="font-display text-3xl text-obsidian mt-1">
                  Supported Style Families
                </h2>
                <p className="text-xs text-charcoal/65 mt-1 leading-relaxed">
                  All footwear categories referenced in your supplied catalogue sheets are mapped
                  below so real SKUs can be added directly into{' '}
                  <code className="font-mono text-[11px] bg-ivory px-1 py-0.5 rounded">
                    src/data/products.ts
                  </code>
                  .
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categoryPool.map((meta) => (
                  <div
                    key={meta.id}
                    className="p-4 rounded-lg bg-ivory/70 border border-stonebg space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl text-obsidian">{meta.label}</h3>
                      <span className="text-[10px] uppercase tracking-wider text-champagne-muted">
                        {meta.gender}
                      </span>
                    </div>
                    <p className="text-[11px] text-charcoal/65">{meta.styles.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-obsidian/65 backdrop-blur-sm"
            onClick={() => setShowMobileFilters(false)}
          />
          <div className="absolute inset-y-0 right-0 w-[85%] max-w-sm bg-ivory p-6 overflow-y-auto shadow-luxury">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-stonebg">
              <h2 className="font-display text-2xl text-obsidian">Filters</h2>
              <button
                type="button"
                onClick={() => setShowMobileFilters(false)}
                className="p-1.5 text-obsidian hover:text-champagne-dark"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setShowMobileFilters(false)}
              className="mt-6 w-full py-3 bg-obsidian text-champagne text-xs uppercase tracking-[0.2em] font-semibold"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
