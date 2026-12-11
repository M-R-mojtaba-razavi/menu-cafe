import { useMemo, useState, useEffect } from 'react';
import { ArrowRight, ArrowUpDown } from 'lucide-react';
import { MENU_CATEGORIES, MenuCategory, MenuItem } from '../data/menuData';
import { normalizePersianText, toPersianDigits } from '../utils/formatters';
import { ItemCard } from './ItemCard';
import { SearchBar } from './SearchBar';

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc';

interface CategoryPageProps {
  category: MenuCategory;
  items: MenuItem[];
  tableNoteQuantities: Record<string, number>;
  onBack: () => void;
  onSelectCategory: (slug: string) => void;
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export function CategoryPage({
  category,
  items,
  tableNoteQuantities,
  onBack,
  onSelectCategory,
  onSelectItem,
  onQuickAdd,
}: CategoryPageProps) {
  const filterTabs = useMemo(
    () => category.filterTabs ?? ['همه', 'موجود'],
    [category.filterTabs]
  );

  const [activeTab, setActiveTab] = useState<string>(filterTabs[0]);
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [localSearch, setLocalSearch] = useState('');

  useEffect(() => {
    setActiveTab(category.filterTabs?.[0] ?? 'همه');
    setSortBy('default');
    setLocalSearch('');
  }, [category]);

  const filteredAndSortedItems = useMemo(() => {
    const q = normalizePersianText(localSearch);

    const filtered = items.filter((item) => {
      if (activeTab !== 'همه') {
        if (activeTab === 'موجود') {
          if (!item.available) return false;
        } else if (item.subcategory !== activeTab) {
          return false;
        }
      }

      if (q) {
        const nameMatch = normalizePersianText(item.name).includes(q);
        const descMatch = item.description
          ? normalizePersianText(item.description).includes(q)
          : false;
        if (!nameMatch && !descMatch) return false;
      }

      return true;
    });

    if (sortBy === 'default') return filtered;

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') {
        if (a.price === null && b.price === null) return 0;
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return a.price - b.price;
      }
      if (sortBy === 'price-desc') {
        if (a.price === null && b.price === null) return 0;
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return b.price - a.price;
      }
      return a.name.localeCompare(b.name, 'fa');
    });
  }, [items, activeTab, sortBy, localSearch]);

  return (
    <section aria-labelledby="category-page-heading" className="space-y-6">
      {/* Breadcrumb & Back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:border-[#D4AF37] hover:text-[#111111] dark:border-white/10 dark:bg-[#151518] dark:text-neutral-200 dark:hover:border-[#D4AF37] dark:hover:text-white"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span>بازگشت به دسته‌بندی‌ها</span>
        </button>

        <nav aria-label="مسیر صفحه" className="text-xs text-neutral-500 dark:text-neutral-400">
          <button
            type="button"
            onClick={onBack}
            className="hover:text-[#111111] dark:hover:text-white"
          >
            منوی اصلی
          </button>
          <span className="mx-1.5" aria-hidden="true">
            /
          </span>
          <span className="font-semibold text-[#111111] dark:text-[#38BDF8]">{category.name}</span>
        </nav>
      </div>

      {/* Category Title Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-white/10 md:flex-row md:items-end">
        <div>
          <h1
            id="category-page-heading"
            className="text-2xl font-bold text-[#111111] dark:text-white sm:text-3xl"
          >
            {category.name}
          </h1>
          <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">
            {category.subtitle}
          </p>
        </div>
        <span className="text-sm font-medium text-neutral-500 tabular-nums dark:text-neutral-400">
          {toPersianDigits(filteredAndSortedItems.length)} از {toPersianDigits(items.length)} آیتم
        </span>
      </div>

      {/* Quick Category Switcher Strip */}
      <nav
        aria-label="تغییر سریع دسته‌بندی"
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
      >
        {MENU_CATEGORIES.map((cat) => {
          const isCurrent = cat.slug === category.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onSelectCategory(cat.slug)}
              className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                isCurrent
                  ? 'border-[#D4AF37] bg-[#D4AF37] font-bold text-black'
                  : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-[#111111] dark:border-white/10 dark:bg-[#151518] dark:text-neutral-300 dark:hover:border-white/20 dark:hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </nav>

      {/* Filter Tabs, Search & Sort Dropdown */}
      <div className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-4 dark:border-white/10 dark:bg-[#141417] lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label={`فیلترهای ${category.name}`}
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto"
        >
          {filterTabs.map((tab) => {
            const selected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab)}
                className={`min-h-[44px] whitespace-nowrap shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  selected
                    ? 'bg-[#111111] text-[#D4AF37] dark:bg-[#D4AF37] dark:text-black dark:font-bold'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-[#111111] dark:bg-white/5 dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="w-full sm:w-64">
            <SearchBar
              value={localSearch}
              onChange={setLocalSearch}
              placeholder={`جستجو در ${category.name}...`}
            />
          </div>

          <div className="relative shrink-0">
            <label htmlFor="category-sort-select" className="sr-only">
              مرتب‌سازی آیتم‌ها
            </label>
            <div className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-neutral-400">
              <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
            </div>
            <select
              id="category-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="مرتب‌سازی"
              className="min-h-[48px] w-full appearance-none rounded-full border border-neutral-200 bg-white py-2.5 pr-10 pl-8 text-sm font-medium text-[#111111] transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20 dark:border-white/10 dark:bg-[#19191D] dark:text-white sm:w-auto"
            >
              <option value="default">مرتب‌سازی: پیش‌فرض</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
              <option value="name-asc">بر اساس نام</option>
            </select>
          </div>
        </div>
      </div>

      {/* Items Grid */}
      {filteredAndSortedItems.length > 0 ? (
        <div className="item-list grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filteredAndSortedItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              quantityInNote={tableNoteQuantities[item.id] ?? 0}
              onSelect={onSelectItem}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-12 text-center dark:border-white/10 dark:bg-[#151518]">
          <p className="text-base font-semibold text-[#111111] dark:text-white">
            آیتمی مطابق جستجو یا فیلتر انتخابی یافت نشد.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveTab(filterTabs[0]);
              setLocalSearch('');
              setSortBy('default');
            }}
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#D6B13A] px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-[#C39E2B]"
          >
            نمایش همه آیتم‌های {category.name}
          </button>
        </div>
      )}
    </section>
  );
}
