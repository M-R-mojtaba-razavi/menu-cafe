import { useState, useEffect } from 'react';
import { Bell, CheckCircle2, X } from 'lucide-react';

interface WaiterCallModalProps {
  open: boolean;
  onClose: () => void;
}

const REQUEST_REASONS = [
  'ثبت سفارش',
  'درخواست صورت‌حساب',
  'نیاز به راهنمایی منو',
  'سرویس قلیان / زغال',
];

export function WaiterCallModal({ open, onClose }: WaiterCallModalProps) {
  const [tableNumber, setTableNumber] = useState('');
  const [reason, setReason] = useState(REQUEST_REASONS[0]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tableNumber.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waiter-call-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#151518]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن پنجره فراخوان گارسون"
          className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-white/10"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="space-y-4 py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <h2
              id="waiter-call-title"
              className="text-xl font-bold text-[#111111] dark:text-white"
            >
              درخواست شما ثبت شد
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              همکار ما تا لحظاتی دیگر برای «{reason}» به میز شماره{' '}
              <span className="font-bold text-[#D4AF37]">{tableNumber}</span> مراجعه خواهد کرد.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 min-h-[44px] w-full rounded-xl bg-[#D6B13A] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C39E2B]"
            >
              بستن
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D6B13A]/15 text-[#D6B13A]">
                <Bell className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="waiter-call-title"
                  className="text-lg font-bold text-[#111111] dark:text-white"
                >
                  فراخوان گارسون
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  شماره میز و نوع درخواست خود را مشخص کنید
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="waiter-table-number"
                className="mb-1.5 block text-sm font-medium text-[#111111] dark:text-neutral-200"
              >
                شماره میز
              </label>
              <input
                id="waiter-table-number"
                type="text"
                inputMode="numeric"
                required
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                placeholder="مثلاً: ۴"
                className="min-h-[48px] w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm text-[#111111] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25 dark:border-white/10 dark:bg-[#1D1D22] dark:text-white"
              />
            </div>

            <div>
              <span className="mb-2 block text-sm font-medium text-[#111111] dark:text-neutral-200">
                موضوع درخواست
              </span>
              <div className="grid grid-cols-2 gap-2">
                {REQUEST_REASONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setReason(item)}
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                      reason === item
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#B89427] dark:text-[#D4AF37]'
                        : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 dark:border-white/10 dark:bg-[#1D1D22] dark:text-neutral-300'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D6B13A] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C39E2B]"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              <span>ارسال فراخوان</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
