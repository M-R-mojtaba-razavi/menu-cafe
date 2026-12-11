import { Plus, Check } from 'lucide-react';
import { MenuItem } from '../data/menuData';
import { formatPrice } from '../utils/formatters';
import { MenuImage } from './MenuImage';

interface ItemCardProps {
  item: MenuItem;
  categoryLabel?: string;
  quantityInNote?: number;
  onSelect?: (item: MenuItem) => void;
  onQuickAdd?: (item: MenuItem) => void;
}

export function ItemCard({
  item,
  categoryLabel,
  quantityInNote = 0,
  onSelect,
  onQuickAdd,
}: ItemCardProps) {
  const shortText = item.description || item.name;

  return (
    <article className="item-card group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:border-[#D4AF37]/70 hover:shadow-md dark:border-white/10 dark:bg-[#151518] dark:hover:border-[#D4AF37]/60">
      <button
        type="button"
        onClick={() => onSelect?.(item)}
        aria-label={`${item.name} — ${
          item.available && item.price !== null ? formatPrice(item.price) : 'ناموجود'
        }`}
        className="flex flex-1 flex-col text-right focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37]"
      >
        <div className="relative w-full overflow-hidden">
          <MenuImage
            src={item.imageUrl}
            alt={item.alt}
            muted={!item.available}
            labelFallback={item.name}
            className="transition-transform duration-200 ease-in-out group-hover:scale-[1.03]"
          />
          {!item.available && (
            <div className="absolute inset-0 flex items-end justify-start bg-gradient-to-t from-black/75 via-black/20 to-transparent p-3">
              <span className="text-xs font-semibold text-white">در حال حاضر ناموجود</span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-4 pb-2">
          <div>
            {categoryLabel && (
              <span className="mb-1 block text-xs text-neutral-500 dark:text-neutral-400">
                {categoryLabel}
                {item.subcategory ? ` · ${item.subcategory}` : ''}
              </span>
            )}
            <h3 className="text-base font-bold leading-snug text-[#111111] transition-colors duration-200 group-hover:text-[#D4AF37] dark:text-white sm:text-lg">
              {item.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-neutral-500 dark:text-neutral-400">
              {shortText}
            </p>
          </div>
        </div>
      </button>

      <div className="mt-2 flex items-center justify-between gap-2 border-t border-neutral-100 px-4 py-3 dark:border-white/10">
        {item.available && item.price !== null ? (
          <span className="price text-base font-bold text-[#111111] tabular-nums dark:text-white">
            {formatPrice(item.price)}
          </span>
        ) : (
          <span className="price text-sm font-semibold text-rose-600 dark:text-rose-400">
            ناموجود
          </span>
        )}

        {item.available && onQuickAdd ? (
          <button
            type="button"
            onClick={() => onQuickAdd(item)}
            aria-label={`افزودن ${item.name} به یادداشت سفارش`}
            className={`inline-flex h-9 min-w-[36px] items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors duration-200 ${
              quantityInNote > 0
                ? 'border-[#D4AF37] bg-[#D4AF37] text-black'
                : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-[#D4AF37] hover:text-[#B89427] dark:border-white/10 dark:bg-white/5 dark:text-neutral-200 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]'
            }`}
          >
            {quantityInNote > 0 ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">{quantityInNote}</span>
              </>
            ) : (
              <Plus className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : (
          <span className="text-xs text-neutral-400 dark:text-neutral-500">جزئیات</span>
        )}
      </div>
    </article>
  );
}
