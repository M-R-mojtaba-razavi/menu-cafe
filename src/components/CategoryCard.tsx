import { useState } from 'react';
import { MenuCategory } from '../data/menuData';
import { toPersianDigits } from '../utils/formatters';
import { CategoryIcon } from './CategoryIcon';

interface CategoryCardProps {
  category: MenuCategory;
  itemCount: number;
  onSelect: (slug: string) => void;
}

export function CategoryCard({ category, itemCount, onSelect }: CategoryCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={`#/menu/${category.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onSelect(category.slug);
      }}
      className="category-card group relative flex h-28 items-center overflow-hidden rounded-2xl border border-neutral-200 bg-[#141417] shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:border-[#D4AF37]/70 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:border-white/10 sm:h-32"
    >
      {/* Full-bleed background photography */}
      {!imgError ? (
        <img
          src={category.coverImageUrl}
          alt={category.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-l from-[#18181D] via-[#222229] to-[#121215]"
          aria-hidden="true"
        />
      )}

      {/* Right-weighted contrast scrim matching screenshot */}
      <div
        className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/55 to-black/15 transition-opacity duration-200 group-hover:via-black/45"
        aria-hidden="true"
      />

      {/* Right-aligned category icon, title & Persian item count */}
      <div className="relative z-10 flex flex-col items-start justify-center px-5 text-right">
        <CategoryIcon
          slug={category.slug}
          className="mb-1.5 h-5 w-5 text-[#E2B73B] transition-transform duration-200 group-hover:scale-110"
        />
        <h3 className="text-base font-bold leading-snug text-white sm:text-lg">
          {category.name}
        </h3>
        <span className="mt-0.5 text-xs font-normal text-neutral-300 tabular-nums">
          {toPersianDigits(itemCount)} آیتم
        </span>
      </div>
    </a>
  );
}
