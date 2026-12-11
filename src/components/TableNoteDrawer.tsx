import { useEffect } from 'react';
import { ClipboardList, Minus, Plus, Trash2, X } from 'lucide-react';
import { MenuItem } from '../data/menuData';
import { formatPrice, toPersianDigits } from '../utils/formatters';

interface TableNoteDrawerProps {
  open: boolean;
  items: Array<{ item: MenuItem; quantity: number }>;
  onUpdateQty: (item: MenuItem, delta: number) => void;
  onClear: () => void;
  onCallWaiter: () => void;
  onClose: () => void;
}

export function TableNoteDrawer({
  open,
  items,
  onUpdateQty,
  onClear,
  onCallWaiter,
  onClose,
}: TableNoteDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const totalAmount = items.reduce(
    (sum, entry) => sum + (entry.item.price ?? 0) * entry.quantity,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="table-note-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-neutral-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#151518] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-[#D6B13A]" aria-hidden="true" />
            <h2 id="table-note-title" className="text-base font-bold text-[#111111] dark:text-white">
              یادداشت سفارش میز
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                aria-label="پاک کردن یادداشت"
                className="flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-500/10 dark:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>پاک کردن</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن یادداشت"
              className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-neutral-600 dark:text-neutral-300">
                هنوز آیتمی به یادداشت میز اضافه نکرده‌اید.
              </p>
              <p className="mt-1 text-xs text-neutral-400 dark:text-neutral-500">
                از داخل دسته‌بندی‌ها با دکمه + آیتم‌های دلخواهتان را یادداشت کنید تا هنگام سفارش همراهتان باشد.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map(({ item, quantity }) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3 dark:border-white/10 dark:bg-[#1C1C21]"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-[#111111] dark:text-white">
                      {item.name}
                    </h3>
                    <span className="mt-0.5 block text-xs text-neutral-500 tabular-nums dark:text-neutral-400">
                      {item.price !== null ? formatPrice(item.price * quantity) : 'ناموجود'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item, -1)}
                      aria-label={`کاهش تعداد ${item.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-800 dark:border-white/10 dark:bg-[#121215] dark:text-white"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-[24px] text-center text-sm font-bold tabular-nums text-[#111111] dark:text-white">
                      {toPersianDigits(quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item, 1)}
                      aria-label={`افزایش تعداد ${item.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D6B13A] text-white"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-neutral-200 bg-neutral-50/80 p-5 dark:border-white/10 dark:bg-[#101013]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600 dark:text-neutral-400">جمع کل تقریبی</span>
              <span className="text-base font-bold text-[#111111] tabular-nums dark:text-white">
                {formatPrice(totalAmount)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onCallWaiter();
              }}
              className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#D6B13A] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C39E2B]"
            >
              فراخوان گارسون برای ثبت سفارش
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
