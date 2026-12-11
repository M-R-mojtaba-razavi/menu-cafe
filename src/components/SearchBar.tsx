import { Search, X } from 'lucide-react';
import { RefObject } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  inputRef,
  placeholder = 'جستجو در منو...',
}: SearchBarProps) {
  return (
    <div className="relative w-full">
      <label htmlFor="menu-search-input" className="sr-only">
        جستجوی منو
      </label>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-neutral-400">
        <Search className="h-5 w-5" aria-hidden="true" />
      </div>
      <input
        ref={inputRef}
        id="menu-search-input"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="جستجوی منو"
        className="min-h-[48px] w-full rounded-full border border-neutral-200 bg-white py-3 pr-11 pl-11 text-sm text-[#111111] placeholder:text-neutral-400 transition-colors duration-200 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25 dark:border-white/10 dark:bg-[#19191D] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#D4AF37] sm:text-base"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="پاک کردن جستجو"
          className="absolute inset-y-0 left-0 flex min-w-[48px] items-center justify-center pl-2 text-neutral-400 transition-colors hover:text-[#111111] dark:hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
