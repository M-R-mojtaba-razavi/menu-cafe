import { useEffect } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { MenuItem } from '../data/menuData';
import { formatPrice, toPersianDigits } from '../utils/formatters';
import { MenuImage } from './MenuImage';

interface ItemDetailModalProps {
  item: MenuItem | null;
  categoryName: string;
  quantityInNote: number;
  onUpdateNoteQty: (item: MenuItem, delta: number) => void;
  onClose: () => void;
}

export function ItemDetailModal({
  item,
  categoryName,
  quantityInNote,
  onUpdateNoteQty,
  onClose,
}: ItemDetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#151518]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن جزئیات محصول"
          className="absolute top-3 left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-neutral-800 shadow-sm transition-colors hover:bg-neutral-100 dark:border-white/15 dark:bg-[#0B0B0D]/90 dark:text-white dark:hover:bg-[#1E1E24]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <MenuImage
          src={item.imageUrl}
          alt={item.alt}
          muted={!item.available}
          labelFallback={item.name}
        />

        <div className="space-y-3 p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span>{categoryName}</span>
            {item.subcategory && (
              <>
                <span aria-hidden="true">·</span>
                <span>{item.subcategory}</span>
              </>
            )}
          </div>

          <h2 id="item-detail-title" className="text-xl font-bold text-[#111111] dark:text-white">
            {item.name}
          </h2>

          {item.description && (
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              {item.description}
            </p>
          )}

          <div className="flex items-center justify-between border-t border-neutral-100 pt-4 dark:border-white/10">
            <span className="text-sm text-neutral-500 dark:text-neutral-400">قیمت</span>
            {item.available && item.price !== null ? (
              <span className="price text-lg font-bold text-[#111111] tabular-nums dark:text-white">
                {formatPrice(item.price)}
              </span>
            ) : (
              <span className="text-base font-bold text-rose-600 dark:text-rose-400">ناموجود</span>
            )}
          </div>

          {item.available && (
            <div className="pt-2">
              {quantityInNote > 0 ? (
                <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 p-2">
                  <button
                    type="button"
                    onClick={() => onUpdateNoteQty(item, -1)}
                    aria-label="کاهش تعداد"
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#111111] shadow-xs transition-colors hover:bg-neutral-100 dark:bg-[#0B0B0D] dark:text-white dark:hover:bg-white/10"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="text-sm font-bold text-[#111111] tabular-nums dark:text-white">
                    {toPersianDigits(quantityInNote)} عدد در یادداشت میز
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateNoteQty(item, 1)}
                    aria-label="افزایش تعداد"
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4AF37] text-black transition-colors hover:bg-[#C19B28]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onUpdateNoteQty(item, 1)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D6B13A] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C39E2B]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>افزودن به یادداشت میز</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
