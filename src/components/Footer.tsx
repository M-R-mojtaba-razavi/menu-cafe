import { useState } from 'react';
import { MENU_CATEGORIES, SHAHRZAD_BRAND } from '../data/menuData';

interface FooterProps {
  onSelectCategory: (slug: string | null) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  const featuredLinks = MENU_CATEGORIES.slice(0, 6);

  return (
    <footer className="mt-16 border-t border-neutral-200 bg-white pb-24 dark:border-white/10 dark:bg-[#08080A]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand & Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#D4AF37]/50 bg-[#0a0a0a]">
                {!logoError ? (
                  <img
                    src={SHAHRZAD_BRAND.logoUrl}
                    alt="لوگوی کافه رستوران پیشرو"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-bold text-[#D4AF37]">پ</span>
                )}
              </div>
              <div>
                <h2 className="text-base font-bold text-[#111111] dark:text-white">
                  {SHAHRZAD_BRAND.name}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  منوی آنلاین غذاها و نوشیدنی‌ها
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {SHAHRZAD_BRAND.subtitle}
            </p>
          </div>

          {/* Quick Category Links */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-[#111111] dark:text-white">
              دسترسی سریع به منو
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              {featuredLinks.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="min-h-[36px] text-right transition-colors hover:text-[#D4AF37]"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Hours */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#111111] dark:text-white">اطلاعات مجموعه</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {SHAHRZAD_BRAND.addressPlaceholder}
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{SHAHRZAD_BRAND.hours}</p>
            <p className="pt-1 text-xs text-neutral-400 dark:text-neutral-500">
              تمامی قیمت‌ها به تومان محاسبه شده است.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 dark:border-white/10 dark:text-neutral-400 sm:flex-row">
          <p>© کافه رستوران پیشرو — تمامی حقوق محفوظ است.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="min-h-[36px] font-medium text-neutral-600 transition-colors hover:text-[#111111] dark:text-neutral-300 dark:hover:text-white"
          >
            بازگشت به بالا ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
