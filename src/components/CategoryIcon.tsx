import {
  Pizza,
  Sandwich,
  Utensils,
  UtensilsCrossed,
  Salad,
  Flame,
  Coffee,
  CupSoda,
  Leaf,
  Sparkles,
  CakeSlice,
  GlassWater,
  EggFried,
  PlusCircle,
} from 'lucide-react';

interface CategoryIconProps {
  slug: string;
  className?: string;
}

export function CategoryIcon({ slug, className = 'h-5 w-5' }: CategoryIconProps) {
  switch (slug) {
    case 'pizza':
      return <Pizza className={className} aria-hidden="true" />;
    case 'burger':
      return <Sandwich className={className} aria-hidden="true" />;
    case 'panini':
      return <Sandwich className={className} aria-hidden="true" />;
    case 'pasta':
      return <Utensils className={className} aria-hidden="true" />;
    case 'plate':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'salad':
      return <Salad className={className} aria-hidden="true" />;
    case 'sandwich':
      return <Sandwich className={className} aria-hidden="true" />;
    case 'appetizer':
      return <Flame className={className} aria-hidden="true" />;
    case 'hot-bar':
      return <Coffee className={className} aria-hidden="true" />;
    case 'cold-bar':
      return <CupSoda className={className} aria-hidden="true" />;
    case 'matcha-bar':
      return <Leaf className={className} aria-hidden="true" />;
    case 'herbal-tea':
      return <Coffee className={className} aria-hidden="true" />;
    case 'services':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'daily-cake':
      return <CakeSlice className={className} aria-hidden="true" />;
    case 'drinks':
      return <GlassWater className={className} aria-hidden="true" />;
    case 'breakfast':
      return <EggFried className={className} aria-hidden="true" />;
    case 'extra':
    default:
      return <PlusCircle className={className} aria-hidden="true" />;
  }
}
