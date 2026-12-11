import { useMemo, useRef, useState, useEffect } from 'react';
import { Bell, ClipboardList, LayoutGrid, Moon, Sun } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuItem,
  SHAHRZAD_BRAND,
} from './data/menuData';
import { normalizePersianText, toPersianDigits } from './utils/formatters';
import { SearchBar } from './components/SearchBar';
import { CategoryCard } from './components/CategoryCard';
import { ItemCard } from './components/ItemCard';
import { CategoryPage } from './components/CategoryPage';
import { ItemDetailModal } from './components/ItemDetailModal';
import { WaiterCallModal } from './components/WaiterCallModal';
import { TableNoteDrawer } from './components/TableNoteDrawer';
import { Footer } from './components/Footer';

const HERO_BACKDROP_URL =
  'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/6837a036-dea1-490f-b6a8-5c4b1ab5e7aa/avatar/097607c5-b3ce-45d1-b1a3-885da29ee6ff.webp';

function parseHashRoute(): string | null {
  if (typeof window === 'undefined') return null;
  const hashMatch = window.location.hash.match(/^#\/menu\/([a-z0-9-]+)$/i);
  if (hashMatch) {
    const slug = hashMatch[1];
    return MENU_CATEGORIES.some((c) => c.slug === slug) ? slug : null;
  }
  const pathMatch = window.location.pathname.match(/^\/menu\/([a-z0-9-]+)\/?$/i);
  if (pathMatch) {
    const slug = pathMatch[1];
    return MENU_CATEGORIES.some((c) => c.slug === slug) ? slug : null;
  }
  return null;
}

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeCategorySlug, setActiveCategorySlug] = useState<string | null>(() =>
    parseHashRoute()
  );
  const [globalSearch, setGlobalSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [tableNote, setTableNote] = useState<Record<string, number>>({});
  const [waiterModalOpen, setWaiterModalOpen] = useState(false);
  const [noteDrawerOpen, setNoteDrawerOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveCategorySlug(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectCategory = (slug: string | null) => {
    setActiveCategorySlug(slug);
    setGlobalSearch('');
    if (slug) {
      window.location.hash = `#/menu/${slug}`;
    } else {
      window.location.hash = '#/menu';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateNoteQty = (item: MenuItem, delta: number) => {
    setTableNote((prev) => {
      const nextQty = (prev[item.id] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[item.id];
        return copy;
      }
      return { ...prev, [item.id]: nextQty };
    });
  };

  const categoryMap = useMemo(() => {
    const map: Record<string, (typeof MENU_CATEGORIES)[number]> = {};
    for (const cat of MENU_CATEGORIES) {
      map[cat.slug] = cat;
    }
    return map;
  }, []);

  const itemMap = useMemo(() => {
    const map: Record<string, MenuItem> = {};
    for (const item of MENU_ITEMS) {
      map[item.id] = item;
    }
    return map;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of MENU_ITEMS) {
      counts[item.categorySlug] = (counts[item.categorySlug] ?? 0) + 1;
    }
    return counts;
  }, []);

  const tableNoteItems = useMemo(() => {
    return Object.entries(tableNote)
      .map(([id, quantity]) => ({ item: itemMap[id], quantity }))
      .filter((entry): entry is { item: MenuItem; quantity: number } => Boolean(entry.item));
  }, [tableNote, itemMap]);

  const totalNoteCount = useMemo(
    () => Object.values(tableNote).reduce((sum, q) => sum + q, 0),
    [tableNote]
  );

  const activeCategory = activeCategorySlug ? categoryMap[activeCategorySlug] ?? null : null;

  const activeCategoryItems = useMemo(() => {
    if (!activeCategorySlug) return [];
    return MENU_ITEMS.filter((item) => item.categorySlug === activeCategorySlug);
  }, [activeCategorySlug]);

  const globalSearchResults = useMemo(() => {
    const q = normalizePersianText(globalSearch);
    if (!q) return [];
    return MENU_ITEMS.filter((item) => {
      const catName = categoryMap[item.categorySlug]?.name ?? '';
      return (
        normalizePersianText(item.name).includes(q) ||
        normalizePersianText(catName).includes(q) ||
        (item.description && normalizePersianText(item.description).includes(q)) ||
        (item.subcategory && normalizePersianText(item.subcategory).includes(q))
      );
    });
  }, [globalSearch, categoryMap]);

  const isSearching = globalSearch.trim().length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 text-[#111111] transition-colors duration-200 dark:bg-[#0B0B0D] dark:text-white">
      {/* Top Hero Atmosphere Banner matching screenshot */}
      <div className="relative h-44 w-full overflow-hidden bg-[#121215] sm:h-52">
        {!heroImgError ? (
          <img
            src={HERO_BACKDROP_URL}
            alt="فضای کافه رستوران پیشرو"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="h-full w-full scale-105 object-cover opacity-55 blur-[1px]"
          />
        ) : (
          <div
            className="h-full w-full bg-gradient-to-br from-[#1b1b20] via-[#121215] to-[#0a0a0c]"
            aria-hidden="true"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-[#0B0B0D]/80"
          aria-hidden="true"
        />

        {/* Top-left theme toggle button (Sun / Moon) */}
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-4 sm:px-6 lg:px-8">
          <div />
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تیره'}
            className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white/90 backdrop-blur-sm transition-colors hover:bg-black/60 hover:text-[#D4AF37]"
          >
            {isDark ? (
              <Sun className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Rounded Overlapping Main Sheet */}
      <main className="relative z-10 -mt-7 flex-1 rounded-t-[28px] bg-neutral-50 px-4 pt-2 pb-10 transition-colors duration-200 dark:bg-[#0B0B0D] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Overlapping Brand Logo + Title + Subtitle */}
          <div className="flex flex-col items-center text-center">
            <button
              type="button"
              onClick={() => handleSelectCategory(null)}
              aria-label="بازگشت به صفحه اصلی منوی کافه رستوران پیشرو"
              className="-mt-12 mb-3 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#D4AF37]/75 bg-[#0A0A0A] shadow-xl transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              {!logoError ? (
                <img
                  src={SHAHRZAD_BRAND.logoUrl}
                  alt="لوگوی کافه رستوران پیشرو"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-xl font-bold text-[#D4AF37]">پ</span>
              )}
            </button>

            {!activeCategory && (
              <>
                <h1 className="text-2xl font-bold tracking-tight text-[#111111] dark:text-white sm:text-3xl">
                  کافه رستوران <span className="text-[#0284C7] dark:text-[#38BDF8]">پیشرو</span>
                </h1>
                <p className="mt-1.5 text-xs text-neutral-500 dark:text-neutral-400 sm:text-sm">
                  {SHAHRZAD_BRAND.subtitle}
                </p>
              </>
            )}
          </div>

          {activeCategory ? (
            <div className="mt-4">
              <CategoryPage
                category={activeCategory}
                items={activeCategoryItems}
                tableNoteQuantities={tableNote}
                onBack={() => handleSelectCategory(null)}
                onSelectCategory={handleSelectCategory}
                onSelectItem={setSelectedItem}
                onQuickAdd={(item) => handleUpdateNoteQty(item, 1)}
              />
            </div>
          ) : (
            <div className="mt-6 space-y-8">
              {/* Full-width Pill Search Input */}
              <div>
                <SearchBar
                  value={globalSearch}
                  onChange={setGlobalSearch}
                  inputRef={searchInputRef}
                  placeholder="جستجو در منو..."
                />
              </div>

              {/* Search Results OR 2-Column Category Grid */}
              {isSearching ? (
                <section aria-labelledby="search-results-heading" className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2
                      id="search-results-heading"
                      className="text-lg font-bold text-[#111111] dark:text-white"
                    >
                      نتایج جستجو
                    </h2>
                    <span className="text-sm text-neutral-500 tabular-nums dark:text-neutral-400">
                      {toPersianDigits(globalSearchResults.length)} آیتم یافت شد
                    </span>
                  </div>

                  {globalSearchResults.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                      {globalSearchResults.map((item) => (
                        <ItemCard
                          key={item.id}
                          item={item}
                          categoryLabel={categoryMap[item.categorySlug]?.name}
                          quantityInNote={tableNote[item.id] ?? 0}
                          onSelect={setSelectedItem}
                          onQuickAdd={(clicked) => handleUpdateNoteQty(clicked, 1)}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-12 text-center dark:border-white/10 dark:bg-[#151518]">
                      <p className="text-base font-semibold text-[#111111] dark:text-white">
                        موردی با عبارت «{globalSearch}» در منو پیدا نشد.
                      </p>
                      <button
                        type="button"
                        onClick={() => setGlobalSearch('')}
                        className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#D6B13A] px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-[#C39E2B]"
                      >
                        بازگشت به دسته‌بندی‌ها
                      </button>
                    </div>
                  )}
                </section>
              ) : (
                <section aria-labelledby="categories-heading" className="space-y-4">
                  <div className="flex items-center gap-2">
                    <LayoutGrid
                      className="h-5 w-5 text-[#0284C7] dark:text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <h2
                      id="categories-heading"
                      className="text-base font-bold text-[#111111] dark:text-white sm:text-lg"
                    >
                      دسته‌بندی‌ها
                    </h2>
                  </div>

                  <div className="category-list grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                    {MENU_CATEGORIES.map((category) => (
                      <CategoryCard
                        key={category.slug}
                        category={category}
                        itemCount={categoryCounts[category.slug] ?? 0}
                        onSelect={handleSelectCategory}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer onSelectCategory={handleSelectCategory} />

      {/* Floating Bottom Bar matching screenshot: فراخوان گارسون + یادداشت میز */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4">
        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setWaiterModalOpen(true)}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#D6B13A] px-8 text-sm font-bold text-white shadow-lg shadow-black/35 transition-all duration-200 hover:bg-[#C39E2B] active:scale-[0.98]"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            <span>فراخوان گارسون</span>
          </button>

          <button
            type="button"
            onClick={() => setNoteDrawerOpen(true)}
            aria-label="یادداشت سفارش میز"
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#D6B13A] text-white shadow-lg shadow-black/35 transition-all duration-200 hover:bg-[#C39E2B] active:scale-[0.98]"
          >
            <ClipboardList className="h-5 w-5" aria-hidden="true" />
            {totalNoteCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full border-2 border-[#0B0B0D] bg-[#38BDF8] px-1 text-[11px] font-bold text-black tabular-nums">
                {toPersianDigits(totalNoteCount)}
              </span>
            )}
          </button>
        </div>
      </div>

      <ItemDetailModal
        item={selectedItem}
        categoryName={selectedItem ? categoryMap[selectedItem.categorySlug]?.name ?? '' : ''}
        quantityInNote={selectedItem ? tableNote[selectedItem.id] ?? 0 : 0}
        onUpdateNoteQty={handleUpdateNoteQty}
        onClose={() => setSelectedItem(null)}
      />

      <WaiterCallModal
        open={waiterModalOpen}
        onClose={() => setWaiterModalOpen(false)}
      />

      <TableNoteDrawer
        open={noteDrawerOpen}
        items={tableNoteItems}
        onUpdateQty={handleUpdateNoteQty}
        onClear={() => setTableNote({})}
        onCallWaiter={() => setWaiterModalOpen(true)}
        onClose={() => setNoteDrawerOpen(false)}
      />
    </div>
  );
}
