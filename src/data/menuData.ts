export interface MenuItem {
  id: string;
  name: string;
  categorySlug: string;
  price: number | null; // null indicates "ناموجود"
  available: boolean;
  imageUrl: string;
  alt: string;
  description?: string;
  subcategory?: string;
}

export interface MenuCategory {
  slug: string;
  name: string;
  subtitle: string;
  coverImageUrl: string;
  filterTabs?: string[];
}

export const SHAHRZAD_BRAND = {
  name: 'کافه رستوران پیشرو',
  subtitle: 'منوی آنلاین غذاها، نوشیدنی‌ها و آیتم‌های ویژه پیشرو',
  logoUrl: '/src/assets/images/pishro_cafe_logo_1796914566191.jpg',
  // Placeholder footer metadata where exact street/phone were not present in the source markup
  hours: 'همه‌روزه از ۸:۰۰ تا ۲۳:۳۰',
  addressPlaceholder: 'کافه رستوران پیشرو (آدرس دقیق در نسخه مرجع ثبت نشده است)',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    slug: 'pizza',
    name: 'پیتزا',
    subtitle: 'پیتزاهای تنوری آمریکایی و ایتالیایی با مواد تازه',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/1fe3a73f-3ded-4191-adaf-0699704837cc/avatar/394af9cc-24a7-41d5-9dac-a2441c9ff071.webp',
    filterTabs: ['همه', 'پیتزا آمریکایی', 'پیتزا ایتالیایی'],
  },
  {
    slug: 'burger',
    name: 'برگر',
    subtitle: 'برگرهای دست‌ساز گریل‌شده و ترکیبی',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/2733b6f1-0477-42a0-b2ac-d9eeb9b34c2c/avatar/574d64a3-ee3e-478f-88ed-bccb328e6453.webp',
  },
  {
    slug: 'panini',
    name: 'پنینی',
    subtitle: 'پنینی‌های گریل شده داغ و ترد',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/a635e993-f925-4caf-95ba-7bf8a8cd9e5f/avatar/5f36f0b1-c21d-4f95-8236-c647fe9d01fa.webp',
  },
  {
    slug: 'pasta',
    name: 'پاستا',
    subtitle: 'پاستا و فتوچینی با سس‌های اصیل ایتالیایی',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/5bad225a-74d7-4672-83ee-20d26300f464/avatar/cd8c32cd-31ea-4551-aa01-a642b97c9374.webp',
  },
  {
    slug: 'plate',
    name: 'بشقاب',
    subtitle: 'بشقاب‌های ویژه استیک، مرغ و سبزیجات',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/baa6fa1b-3b80-478d-b0b0-89675f32e409/avatar/d45375e9-58db-4f94-a51a-1ef26ab7823c.webp',
  },
  {
    slug: 'salad',
    name: 'سالاد',
    subtitle: 'سالادهای تازه و سالم روزانه',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/9e464a58-c369-4ac6-8afa-85ac44517e95/avatar/1a71bcdc-4429-4575-b59c-488b93d4b314.webp',
  },
  {
    slug: 'sandwich',
    name: 'ساندویچ',
    subtitle: 'ساندویچ‌های ویژه سرآشپز',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/207c9e8b-6cbb-453e-8fc0-b907bba7c276/avatar/ebc429c1-278d-4c47-9838-5903630c7963.webp',
  },
  {
    slug: 'appetizer',
    name: 'پیش غذا',
    subtitle: 'پیش‌غذاهای داغ و اشتهاآور',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/cbe065cf-f282-4eb4-8f98-9271df10b368/avatar/442ca285-99c3-4dc3-8eaa-fa56e0292c19.webp',
  },
  {
    slug: 'hot-bar',
    name: 'بار گرم',
    subtitle: 'قهوه‌های تخصصی و نوشیدنی‌های گرم کافه',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/6837a036-dea1-490f-b6a8-5c4b1ab5e7aa/avatar/097607c5-b3ce-45d1-b1a3-885da29ee6ff.webp',
    filterTabs: ['همه', 'قهوه و اسپرسو', 'نوشیدنی گرم ویژه'],
  },
  {
    slug: 'cold-bar',
    name: 'بار سرد',
    subtitle: 'آیس کافی، موکتل‌های خنک و میلک‌شیک‌ها',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/54d3b940-15b7-487e-9e82-b5a1464a2230/avatar/024b71d8-6bb4-4bc5-9a56-bb9627e75be0.webp',
    filterTabs: ['همه', 'قهوه سرد', 'موکتل و نوشیدنی', 'شیک'],
  },
  {
    slug: 'matcha-bar',
    name: 'ماچا بار',
    subtitle: 'نوشیدنی‌های بر پایه ماچا خالص',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/5ec44a40-6192-4a9e-9373-016ed32a20cf/avatar/456c39a1-5b6c-4ecf-a942-22fc2f9622e3.webp',
  },
  {
    slug: 'herbal-tea',
    name: 'دمنوش',
    subtitle: 'دمنوش‌های گیاهی و چای‌های اصیل',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/84b1ff41-0cf0-4c3d-98b1-626fe52c0fe3/avatar/03150f1f-c5ed-493d-b90f-97d308bbba03.webp',
  },
  {
    slug: 'services',
    name: 'سرویس‌ها',
    subtitle: 'سرویس‌های چای و قلیان مجموعه پیشرو',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/6d603e24-6bd6-4552-a171-790ed47ac96d/avatar/9541bb45-9b07-4822-8920-ab8461d0f4c8.webp',
  },
  {
    slug: 'daily-cake',
    name: 'کیک روز',
    subtitle: 'کیک‌ها و دسرهای تازه پخت روز',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/08e07cff-2468-4390-9ad4-b29c90cc72ec/avatar/eb4571a7-ddce-4171-b826-2fd9b0e82198.webp',
  },
  {
    slug: 'drinks',
    name: 'نوشیدنی',
    subtitle: 'نوشابه‌ها، دلستر و نوشیدنی‌های بسته‌بندی',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/f37ebb4e-ef73-4ff8-85d8-79a8240ff9bc/avatar/d9925d0b-2f33-4f53-889f-70b7aa8d57f4.webp',
  },
  {
    slug: 'breakfast',
    name: 'صبحانه',
    subtitle: 'صبحانه‌های کامل گرم و آبمیوه‌های طبیعی',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/62b058aa-a34f-4abf-8aac-59be564141c8/avatar/bcfaf10a-9922-40ac-8274-2019fe35f80d.webp',
    filterTabs: ['همه', 'صبحانه گرم', 'آبمیوه طبیعی'],
  },
  {
    slug: 'extra',
    name: 'Extra',
    subtitle: 'موارد اضافی و طعم‌دهنده‌های جانبی',
    coverImageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/28cb7947-3b02-4eba-9484-ef8d37b252ec/avatar/3109e138-e22d-4e82-804f-fc7f2ae52f34.webp',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // پیتزا (13 آیتم)
  {
    id: 'pizza-1',
    name: 'پیتزا رست بیف',
    categorySlug: 'pizza',
    price: 893000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/1fe3a73f-3ded-4191-adaf-0699704837cc/avatar/394af9cc-24a7-41d5-9dac-a2441c9ff071.webp',
    alt: 'تصویر پیتزا رست بیف در کافه رستوران پیشرو',
    subcategory: 'پیتزا ایتالیایی',
  },
  {
    id: 'pizza-2',
    name: 'پیتزا فرانک فورتر',
    categorySlug: 'pizza',
    price: 722000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/958921a8-b519-4025-9396-90b51724be8d/avatar/92f2ff44-176e-49b6-a4fd-8d4b78276af1.webp',
    alt: 'تصویر پیتزا فرانک فورتر در کافه رستوران پیشرو',
    subcategory: 'پیتزا آمریکایی',
  },
  {
    id: 'pizza-3',
    name: 'پیتزا چیکن آلفردو',
    categorySlug: 'pizza',
    price: 679000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/604c0a8a-3870-4aac-914f-46f80afbf609/avatar/59c93b6b-0c50-4453-b9df-21c21c28ae78.webp',
    alt: 'تصویر پیتزا چیکن آلفردو در کافه رستوران پیشرو',
    subcategory: 'پیتزا آمریکایی',
  },
  {
    id: 'pizza-4',
    name: 'پیتزا ژامبون بیکن',
    categorySlug: 'pizza',
    price: 520000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/50483bd8-0c06-412a-9c2e-441223b07fbb/avatar/7dab0f0d-ba35-4cca-aea6-b8494ead0fd5.webp',
    alt: 'تصویر پیتزا ژامبون بیکن در کافه رستوران پیشرو',
    subcategory: 'پیتزا آمریکایی',
  },
  {
    id: 'pizza-5',
    name: 'پیتزا چیکن باربیکیو',
    categorySlug: 'pizza',
    price: 849000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/d3320fdb-369e-4985-91d5-81b47ff062d5/avatar/81d41e66-0e58-4aaf-9445-d96560674536.webp',
    alt: 'تصویر پیتزا چیکن باربیکیو در کافه رستوران پیشرو',
    subcategory: 'پیتزا آمریکایی',
  },
  {
    id: 'pizza-6',
    name: 'پیتزا چیکن پستو',
    categorySlug: 'pizza',
    price: 863000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/3f66bfb8-9cf1-4976-a8af-d86231b8c30c/avatar/e1aa49f5-e183-4d80-9cd3-c65c3f9a72dd.webp',
    alt: 'تصویر پیتزا چیکن پستو در کافه رستوران پیشرو',
    subcategory: 'پیتزا ایتالیایی',
  },
  {
    id: 'pizza-7',
    name: 'پیتزا بیکن',
    categorySlug: 'pizza',
    price: 961000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/f4daece4-a2f8-4f8b-86f8-ec057e5bd3ff/avatar/3d7ab6ed-64c5-4d90-91b8-07c5ebed1e14.webp',
    alt: 'تصویر پیتزا بیکن در کافه رستوران پیشرو',
    subcategory: 'پیتزا آمریکایی',
  },
  {
    id: 'pizza-8',
    name: 'پیتزا فیله استیک',
    categorySlug: 'pizza',
    price: 1357000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/e239dda5-b1fb-4c52-a6b4-b09319d2b22e/avatar/f1c4954c-28c9-4ffb-9476-47b53638daea.webp',
    alt: 'تصویر پیتزا فیله استیک در کافه رستوران پیشرو',
    subcategory: 'پیتزا ایتالیایی',
  },
  {
    id: 'pizza-9',
    name: 'پیتزا بیف آلفردو',
    categorySlug: 'pizza',
    price: 1229000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/1373c13c-9bbd-4a92-b016-6f86fc9175a0/avatar/ad1be4fb-61b1-4d2f-ba1f-415136621f75.webp',
    alt: 'تصویر پیتزا بیف آلفردو در کافه رستوران پیشرو',
    subcategory: 'پیتزا ایتالیایی',
  },
  {
    id: 'pizza-10',
    name: 'پیتزا استاف کراست',
    categorySlug: 'pizza',
    price: 879000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/fd32568e-476e-4bea-a9ce-702ad43fcd97/avatar/9403b580-cccb-4aeb-b061-a9d23f5fa64f.webp',
    alt: 'تصویر پیتزا استاف کراست در کافه رستوران پیشرو',
    subcategory: 'پیتزا آمریکایی',
  },
  {
    id: 'pizza-11',
    name: 'پیتزا چهارفصل',
    categorySlug: 'pizza',
    price: 977000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/37550231-01b9-45f4-9182-c3545e1a8e8f/avatar/214277e9-1482-40e7-a91e-611effa5db15.webp',
    alt: 'تصویر پیتزا چهارفصل در کافه رستوران پیشرو',
    subcategory: 'پیتزا ایتالیایی',
  },
  {
    id: 'pizza-12',
    name: 'پیتزا پپرونی',
    categorySlug: 'pizza',
    price: 944000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/8509c6d5-696e-4b81-9fc2-cc569871cbac/avatar/f57c25a6-00f0-4a4f-9cd2-52f5e48a3928.webp',
    alt: 'تصویر پیتزا پپرونی در کافه رستوران پیشرو',
    subcategory: 'پیتزا ایتالیایی',
  },
  {
    id: 'pizza-13',
    name: 'پیتزا بوقلمون اسفناج',
    categorySlug: 'pizza',
    price: null,
    available: false,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/905ade22-03cf-4653-8243-42c9a19d0c75/avatar/cd432a4c-41df-408a-9282-758646d784f4.webp',
    alt: 'تصویر پیتزا بوقلمون اسفناج در کافه رستوران پیشرو',
    subcategory: 'پیتزا ایتالیایی',
  },

  // برگر (6 آیتم)
  {
    id: 'burger-1',
    name: 'برگر کلاسیک',
    categorySlug: 'burger',
    price: 592000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/092c8d8d-bf05-498c-97ec-d88cda8e097c/avatar/46bdd004-2e2d-4feb-95ee-10f26994d28b.webp',
    alt: 'تصویر برگر کلاسیک در کافه رستوران پیشرو',
  },
  {
    id: 'burger-2',
    name: 'چیکن برگر',
    categorySlug: 'burger',
    price: 583000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/75caf9a1-ee2b-47d5-a804-6c348c0877d9/avatar/50b43850-3e58-41f1-9db9-7e08e10682ad.webp',
    alt: 'تصویر چیکن برگر در کافه رستوران پیشرو',
  },
  {
    id: 'burger-3',
    name: 'چیز برگر',
    categorySlug: 'burger',
    price: 652000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/5a67b0ea-a8b0-47b4-b586-90f3398a1973/avatar/4ce8987c-7e7f-4ba3-9f11-7cca87efbc6f.webp',
    alt: 'تصویر چیز برگر در کافه رستوران پیشرو',
  },
  {
    id: 'burger-4',
    name: 'برگر شهرزاد',
    categorySlug: 'burger',
    price: 853000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/2733b6f1-0477-42a0-b2ac-d9eeb9b34c2c/avatar/574d64a3-ee3e-478f-88ed-bccb328e6453.webp',
    alt: 'تصویر برگر شهرزاد در کافه رستوران پیشرو',
  },
  {
    id: 'burger-5',
    name: 'برگر هاوایی',
    categorySlug: 'burger',
    price: 706000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/72316b68-735c-4ffb-bc74-4a59c072c10b/avatar/2f829c42-e57b-4d47-96e9-d6068c25f641.webp',
    alt: 'تصویر برگر هاوایی در کافه رستوران پیشرو',
  },
  {
    id: 'burger-6',
    name: 'برگر چهار پنیر',
    categorySlug: 'burger',
    price: 953000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/5ea1ad54-7ff2-4e3c-89af-f2f7e7d0bb85/avatar/af9bc868-8d91-4d42-a777-985c237ccf61.webp',
    alt: 'تصویر برگر چهار پنیر در کافه رستوران پیشرو',
  },

  // پنینی (4 آیتم)
  {
    id: 'panini-1',
    name: 'پنینی چیکن اسفناج',
    categorySlug: 'panini',
    price: 998000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/ff7e6f39-5f9d-4750-a28c-f3a6adeacac6/avatar/ec731ff2-3a78-4071-a4a4-017b55d0c534.webp',
    alt: 'تصویر پنینی چیکن اسفناج در کافه رستوران پیشرو',
  },
  {
    id: 'panini-2',
    name: 'پنینی چیکن باربیکیو',
    categorySlug: 'panini',
    price: 918000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/a1cc1c60-9b17-448f-92f7-e4acd7f01b57/avatar/f6d39e15-3a32-4c2f-9fa4-1b429359b15a.webp',
    alt: 'تصویر پنینی چیکن باربیکیو در کافه رستوران پیشرو',
  },
  {
    id: 'panini-3',
    name: 'پنینی ژامبون',
    categorySlug: 'panini',
    price: 696000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/608b0016-6e4f-4e6d-9a40-2686e4893fc9/avatar/8a3b385b-86e5-4998-a195-942582a1d6cd.webp',
    alt: 'تصویر پنینی ژامبون در کافه رستوران پیشرو',
  },
  {
    id: 'panini-4',
    name: 'پنینی رست بیف',
    categorySlug: 'panini',
    price: 991000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/a635e993-f925-4caf-95ba-7bf8a8cd9e5f/avatar/5f36f0b1-c21d-4f95-8236-c647fe9d01fa.webp',
    alt: 'تصویر پنینی رست بیف در کافه رستوران پیشرو',
  },

  // پاستا (5 آیتم)
  {
    id: 'pasta-1',
    name: 'پاستا پنیر و ریحون',
    categorySlug: 'pasta',
    price: 798000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/3a9a36da-2dc8-4829-9c54-81f2382da2cf/avatar/3d3f695f-865d-4983-99e1-3f803dbd44af.webp',
    alt: 'تصویر پاستا پنیر و ریحون در کافه رستوران پیشرو',
  },
  {
    id: 'pasta-2',
    name: 'پاستا چیکن آلفردو',
    categorySlug: 'pasta',
    price: 658000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/f6b5ce93-d487-4dea-9ef5-855bb7232b92/avatar/04bec07b-2b80-4ef8-884a-5f1a4f773fd0.webp',
    alt: 'تصویر پاستا چیکن آلفردو در کافه رستوران پیشرو',
  },
  {
    id: 'pasta-3',
    name: 'فتوچینی بیف',
    categorySlug: 'pasta',
    price: 937000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/5bad225a-74d7-4672-83ee-20d26300f464/avatar/cd8c32cd-31ea-4551-aa01-a642b97c9374.webp',
    alt: 'تصویر فتوچینی بیف در کافه رستوران پیشرو',
  },
  {
    id: 'pasta-4',
    name: 'وج اسپاگتی',
    categorySlug: 'pasta',
    price: 337000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/57b76ebf-c2d7-44a8-b614-9a35ad33705b/avatar/edfef4ac-524d-49e2-9432-57f90569b2a2.webp',
    alt: 'تصویر وج اسپاگتی در کافه رستوران پیشرو',
  },
  {
    id: 'pasta-5',
    name: 'لازانیا',
    categorySlug: 'pasta',
    price: null,
    available: false,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/c0b70db7-e5c3-4eda-82b6-8cd9f8f233ce/avatar/a3f500c5-d860-4355-8a54-0d90773a0114.webp',
    alt: 'تصویر لازانیا در کافه رستوران پیشرو',
  },

  // بشقاب (4 آیتم)
  {
    id: 'plate-1',
    name: 'بشقاب سبزیجات',
    categorySlug: 'plate',
    price: 383000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/f4fd6b2f-c1ff-4068-86bb-acd44e8b9c70/avatar/6462b4f5-4c47-49c8-bef6-91694947f342.webp',
    alt: 'تصویر بشقاب سبزیجات در کافه رستوران پیشرو',
  },
  {
    id: 'plate-2',
    name: 'بشقاب فیله استیک',
    categorySlug: 'plate',
    price: 1363000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/baa6fa1b-3b80-478d-b0b0-89675f32e409/avatar/d45375e9-58db-4f94-a51a-1ef26ab7823c.webp',
    alt: 'تصویر بشقاب فیله استیک در کافه رستوران پیشرو',
  },
  {
    id: 'plate-3',
    name: 'بشقاب چیکن استیک',
    categorySlug: 'plate',
    price: 625000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/1d1391d9-ce5d-4e31-8743-01707b04b210/avatar/cb14969f-0166-47c4-afd5-dda28ac4dbf1.webp',
    alt: 'تصویر بشقاب چیکن استیک در کافه رستوران پیشرو',
  },
  {
    id: 'plate-4',
    name: 'بشقاب استاف چیکن',
    categorySlug: 'plate',
    price: 669000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/59968c6e-13b3-43e0-9fc9-dc71c0c5c487/avatar/29618bc0-b796-43bb-9692-a06f96255e5a.webp',
    alt: 'تصویر بشقاب استاف چیکن در کافه رستوران پیشرو',
  },

  // سالاد (3 آیتم)
  {
    id: 'salad-1',
    name: 'سالاد چیکن',
    categorySlug: 'salad',
    price: 599000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/9e464a58-c369-4ac6-8afa-85ac44517e95/avatar/1a71bcdc-4429-4575-b59c-488b93d4b314.webp',
    alt: 'تصویر سالاد چیکن در کافه رستوران پیشرو',
  },
  {
    id: 'salad-2',
    name: 'گیرین سالاد',
    categorySlug: 'salad',
    price: 469000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/14cc38d1-f0df-4ba1-b71b-a19898133521/avatar/991b1d50-1167-41f5-9bee-866b4923b837.webp',
    alt: 'تصویر گیرین سالاد در کافه رستوران پیشرو',
  },
  {
    id: 'salad-3',
    name: 'سالاد کینوا',
    categorySlug: 'salad',
    price: 445000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/3393fc0c-2045-4266-91d6-0eae36e6dc22/avatar/d04d493d-1684-4ae9-bdd5-5e886b9a8786.webp',
    alt: 'تصویر سالاد کینوا در کافه رستوران پیشرو',
  },

  // ساندویچ (4 آیتم)
  {
    id: 'sandwich-1',
    name: 'ساندویچ استیک',
    categorySlug: 'sandwich',
    price: 643000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/207c9e8b-6cbb-453e-8fc0-b907bba7c276/avatar/ebc429c1-278d-4c47-9838-5903630c7963.webp',
    alt: 'تصویر ساندویچ استیک در کافه رستوران پیشرو',
  },
  {
    id: 'sandwich-2',
    name: 'ساندویچ پارمژان',
    categorySlug: 'sandwich',
    price: 428000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/592db68c-8de9-4f55-b286-c6afd5248511/avatar/ceea247f-831f-4897-949d-ed3cbf6b5a1c.webp',
    alt: 'تصویر ساندویچ پارمژان در کافه رستوران پیشرو',
  },
  {
    id: 'sandwich-3',
    name: 'ساندویچ ژامبون پنیر',
    categorySlug: 'sandwich',
    price: 383000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/917de3fc-e565-4a90-8af5-1399c7df6bf2/avatar/1d8b46af-2b63-414e-af0c-33132e84cf39.webp',
    alt: 'تصویر ساندویچ ژامبون پنیر در کافه رستوران پیشرو',
  },
  {
    id: 'sandwich-4',
    name: 'ساندویچ چیکن پستو',
    categorySlug: 'sandwich',
    price: 458000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/8f2397ea-e3b9-4383-bfb6-6a93dc36b6e0/avatar/bd5d8bd6-9bf2-42b7-8868-02fa30d84e6f.webp',
    alt: 'تصویر ساندویچ چیکن پستو در کافه رستوران پیشرو',
  },

  // پیش غذا (6 آیتم)
  {
    id: 'appetizer-1',
    name: 'سیب زمینی با بیکن',
    categorySlug: 'appetizer',
    price: 441000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/264b275b-45ce-4521-8ffc-e76bdca9c51d/avatar/c0469829-d556-4006-8b22-47a102877da1.webp',
    alt: 'تصویر سیب زمینی با بیکن در کافه رستوران پیشرو',
  },
  {
    id: 'appetizer-2',
    name: 'سیب ساده',
    categorySlug: 'appetizer',
    price: 268000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/128f0e94-ef7d-460c-b446-3146cce14438/avatar/7bdb3b11-28b0-4f55-94df-142cd3bb359a.webp',
    alt: 'تصویر سیب ساده در کافه رستوران پیشرو',
  },
  {
    id: 'appetizer-3',
    name: 'سیب آلفردو',
    categorySlug: 'appetizer',
    price: 393000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/f7cb6a14-c71c-4a33-a670-991612abeafd/avatar/9ca4e4be-0c1e-479d-b1ee-4eac5b29a938.webp',
    alt: 'تصویر سیب آلفردو در کافه رستوران پیشرو',
  },
  {
    id: 'appetizer-4',
    name: 'نون سیر',
    categorySlug: 'appetizer',
    price: 399000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/0bb44f58-93c3-4b64-883a-294cf71cb5cd/avatar/8c0593d3-9c97-4e9c-8d2f-b3dc04c5bb3c.webp',
    alt: 'تصویر نون سیر در کافه رستوران پیشرو',
  },
  {
    id: 'appetizer-5',
    name: 'بوفالو وینگز',
    categorySlug: 'appetizer',
    price: 411000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/cbe065cf-f282-4eb4-8f98-9271df10b368/avatar/442ca285-99c3-4dc3-8eaa-fa56e0292c19.webp',
    alt: 'تصویر بوفالو وینگز در کافه رستوران پیشرو',
  },
  {
    id: 'appetizer-6',
    name: 'سیب پنیری',
    categorySlug: 'appetizer',
    price: 488000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/e6981faf-2b4a-4cea-b974-e0ef6a7f38b2/avatar/e2427400-76f3-4f9b-bc83-136208268045.webp',
    alt: 'تصویر سیب پنیری در کافه رستوران پیشرو',
  },

  // بار گرم (16 آیتم)
  {
    id: 'hot-1',
    name: 'اسپرسو',
    categorySlug: 'hot-bar',
    price: 205000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/28359f88-aaf2-45ee-b4fa-529a6ece5109/avatar/556c94aa-8786-425b-a272-537eeed23f64.webp',
    alt: 'تصویر اسپرسو در کافه رستوران پیشرو',
    subcategory: 'قهوه و اسپرسو',
  },
  {
    id: 'hot-2',
    name: 'امریکانو',
    categorySlug: 'hot-bar',
    price: 215000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/fc8d2156-335a-4df3-828b-09cb72e2995d/avatar/71fd8fbb-7aa4-4bc6-8546-a27825807304.webp',
    alt: 'تصویر امریکانو در کافه رستوران پیشرو',
    subcategory: 'قهوه و اسپرسو',
  },
  {
    id: 'hot-3',
    name: 'کورتادو',
    categorySlug: 'hot-bar',
    price: 229000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/c0cecec5-6be2-4f1b-a2bb-96326d1791dc/avatar/b5ec0ab9-f7ff-4a04-8d1e-ee38a7085d53.webp',
    alt: 'تصویر کورتادو در کافه رستوران پیشرو',
    subcategory: 'قهوه و اسپرسو',
  },
  {
    id: 'hot-4',
    name: 'کاپوچینو',
    categorySlug: 'hot-bar',
    price: 240000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/898478d3-c3da-4b8a-a550-6a5db94fdd30/avatar/a613b493-e046-4dfd-85a9-740700cc05b8.webp',
    alt: 'تصویر کاپوچینو در کافه رستوران پیشرو',
    subcategory: 'قهوه و اسپرسو',
  },
  {
    id: 'hot-5',
    name: 'لاته',
    categorySlug: 'hot-bar',
    price: 249000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/6837a036-dea1-490f-b6a8-5c4b1ab5e7aa/avatar/097607c5-b3ce-45d1-b1a3-885da29ee6ff.webp',
    alt: 'تصویر لاته در کافه رستوران پیشرو',
    subcategory: 'قهوه و اسپرسو',
  },
  {
    id: 'hot-6',
    name: 'زعفران لاته',
    categorySlug: 'hot-bar',
    price: 261000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/6262b8f8-989c-4fd5-92f4-3c30b215f18d/avatar/721ff23e-ff4d-4a3a-94de-1f10c8f4aa01.webp',
    alt: 'تصویر زعفران لاته در کافه رستوران پیشرو',
    subcategory: 'قهوه و اسپرسو',
  },
  {
    id: 'hot-7',
    name: 'موکا',
    categorySlug: 'hot-bar',
    price: 289000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/502158a5-9e97-4db7-b4a9-1cf6e2d4be51/avatar/3a760b75-92ce-4d02-84ad-92ecc1469dba.webp',
    alt: 'تصویر موکا در کافه رستوران پیشرو',
    subcategory: 'قهوه و اسپرسو',
  },
  {
    id: 'hot-8',
    name: 'کارامل ماکیاتو',
    categorySlug: 'hot-bar',
    price: 269000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/8ea57b25-048b-471f-aaca-8b387969e067/avatar/522d4c24-a90d-417b-94dc-9d0d273dd220.webp',
    alt: 'تصویر کارامل ماکیاتو در کافه رستوران پیشرو',
    subcategory: 'قهوه و اسپرسو',
  },
  {
    id: 'hot-9',
    name: 'وی 60',
    categorySlug: 'hot-bar',
    price: 350000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/03b3803e-723a-4fdb-aa43-00b3c37296f5/avatar/96b84e14-caae-4a5c-8f0c-e208d5e938a8.webp',
    alt: 'تصویر وی 60 در کافه رستوران پیشرو',
    subcategory: 'قهوه و اسپرسو',
  },
  {
    id: 'hot-10',
    name: 'کرک',
    categorySlug: 'hot-bar',
    price: 189000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/41627fb9-bdbb-49a2-886a-d7c2680279db/avatar/ec094ecc-1045-40e3-93c3-6bf4ea4d2fbc.webp',
    alt: 'تصویر کرک در کافه رستوران پیشرو',
    subcategory: 'نوشیدنی گرم ویژه',
  },
  {
    id: 'hot-11',
    name: 'هات چاکلت',
    categorySlug: 'hot-bar',
    price: 239000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/0f5666ae-9fd3-4b47-827f-d828f01b82fc/avatar/ca0ef8a9-57db-49d6-b9df-3e0a3f22f22c.webp',
    alt: 'تصویر هات چاکلت در کافه رستوران پیشرو',
    subcategory: 'نوشیدنی گرم ویژه',
  },
  {
    id: 'hot-12',
    name: 'پرشین لاته',
    categorySlug: 'hot-bar',
    price: 290000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/6c07163c-9574-4f75-9cff-8f8a3f90f26a/avatar/ee719708-6d3e-4d58-9466-ae01347e1389.webp',
    alt: 'تصویر پرشین لاته در کافه رستوران پیشرو',
    subcategory: 'قهوه و اسپرسو',
  },
  {
    id: 'hot-13',
    name: 'ماسالا',
    categorySlug: 'hot-bar',
    price: 189000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/2fdaabc1-378c-4dda-9cc2-cb8f578f41ea/avatar/3ac85dce-9c2d-44b7-892c-ad94d47339dd.webp',
    alt: 'تصویر ماسالا در کافه رستوران پیشرو',
    subcategory: 'نوشیدنی گرم ویژه',
  },
  {
    id: 'hot-14',
    name: 'هات لوتوس',
    categorySlug: 'hot-bar',
    price: 234000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/94ec6d6e-7444-4c25-8b67-b4cb183b6191/avatar/39447a85-7c89-42f0-bf75-992e2ea34716.webp',
    alt: 'تصویر هات لوتوس در کافه رستوران پیشرو',
    subcategory: 'نوشیدنی گرم ویژه',
  },
  {
    id: 'hot-15',
    name: 'هات نوتلا',
    categorySlug: 'hot-bar',
    price: 369000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/129f4cff-e048-4f4e-a163-8de440fcfdd9/avatar/728f78c5-44b9-4f57-9a39-0e840f0bba63.webp',
    alt: 'تصویر هات نوتلا در کافه رستوران پیشرو',
    subcategory: 'نوشیدنی گرم ویژه',
  },
  {
    id: 'hot-16',
    name: 'شیر نسکافه',
    categorySlug: 'hot-bar',
    price: 189000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/5b136062-4df4-4d7c-85e7-fdbbe8073f09/avatar/00b69f2e-4e12-4ad9-9be6-8f7f04858af8.webp',
    alt: 'تصویر شیر نسکافه در کافه رستوران پیشرو',
    subcategory: 'نوشیدنی گرم ویژه',
  },

  // بار سرد (23 آیتم)
  {
    id: 'cold-1',
    name: 'آیس امریکانو',
    categorySlug: 'cold-bar',
    price: 210000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/dfadf7dc-8163-4b9c-b5aa-8867ced6c1ee/avatar/befdc3f4-9415-4d9c-bad1-6fc5ddef553b.webp',
    alt: 'تصویر آیس امریکانو در کافه رستوران پیشرو',
    subcategory: 'قهوه سرد',
  },
  {
    id: 'cold-2',
    name: 'اسپرسو تونیک',
    categorySlug: 'cold-bar',
    price: 220000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/30b521de-0fcb-46d9-9eb7-338953f45d20/avatar/855f2cbd-ab72-4c9f-b78b-84890d6641ae.webp',
    alt: 'تصویر اسپرسو تونیک در کافه رستوران پیشرو',
    subcategory: 'قهوه سرد',
  },
  {
    id: 'cold-3',
    name: 'آیس لاته',
    categorySlug: 'cold-bar',
    price: 265000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/54d3b940-15b7-487e-9e82-b5a1464a2230/avatar/024b71d8-6bb4-4bc5-9a56-bb9627e75be0.webp',
    alt: 'تصویر آیس لاته در کافه رستوران پیشرو',
    subcategory: 'قهوه سرد',
  },
  {
    id: 'cold-4',
    name: 'آفوگاتو',
    categorySlug: 'cold-bar',
    price: 289000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/24a0e2a0-e3aa-4170-b1ae-4002df9d9c4b/avatar/0416bcc3-3386-4caa-9976-c51789ad61ab.webp',
    alt: 'تصویر آفوگاتو در کافه رستوران پیشرو',
    subcategory: 'قهوه سرد',
  },
  {
    id: 'cold-5',
    name: 'بلک اورنج',
    categorySlug: 'cold-bar',
    price: 268000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/30dc905d-4e18-4288-a00b-4377a94859d1/avatar/e74798af-92b2-4335-8a3c-356611123d5b.webp',
    alt: 'تصویر بلک اورنج در کافه رستوران پیشرو',
    subcategory: 'قهوه سرد',
  },
  {
    id: 'cold-6',
    name: 'آیس کارامل ماکیاتو',
    categorySlug: 'cold-bar',
    price: 288000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/1bbdab14-67c9-4bc8-abbe-1ca4897984bc/avatar/0698434b-d97b-41ee-97d4-0a446cd7f7fb.webp',
    alt: 'تصویر آیس کارامل ماکیاتو در کافه رستوران پیشرو',
    subcategory: 'قهوه سرد',
  },
  {
    id: 'cold-7',
    name: 'آیس موکا',
    categorySlug: 'cold-bar',
    price: 295000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/13f52b65-63dd-4e30-93ad-0371a8f618fa/avatar/7740f979-55c9-41df-aec8-bb33190b143e.webp',
    alt: 'تصویر آیس موکا در کافه رستوران پیشرو',
    subcategory: 'قهوه سرد',
  },
  {
    id: 'cold-8',
    name: 'ماسالا چیلو',
    categorySlug: 'cold-bar',
    price: 266000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/08500612-4853-4c3d-bb11-52124db58012/avatar/c219b094-5b10-4658-b4ce-e4e0886a669d.webp',
    alt: 'تصویر ماسالا چیلو در کافه رستوران پیشرو',
    subcategory: 'موکتل و نوشیدنی',
  },
  {
    id: 'cold-9',
    name: 'آیس چاکلت',
    categorySlug: 'cold-bar',
    price: 245000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/a08335c3-11ab-4ec1-b009-d480b3462d13/avatar/3f7c3ff7-70ef-4918-bf62-ea483d141ba5.webp',
    alt: 'تصویر آیس چاکلت در کافه رستوران پیشرو',
    subcategory: 'قهوه سرد',
  },
  {
    id: 'cold-10',
    name: 'آیس نوتلا',
    categorySlug: 'cold-bar',
    price: 374000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/65ad8f95-1e3a-4c05-9160-bbb1db8e69c5/avatar/29e94a25-9625-44df-bc16-9a7e174af0e0.webp',
    alt: 'تصویر آیس نوتلا در کافه رستوران پیشرو',
    subcategory: 'قهوه سرد',
  },
  {
    id: 'cold-11',
    name: 'تیفانی',
    categorySlug: 'cold-bar',
    price: 289000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/8e4b4afc-ef45-4b15-94d6-d062ce027fe7/avatar/ccb2d83d-8ae6-4694-bfde-36a19c4ec0ac.webp',
    alt: 'تصویر تیفانی در کافه رستوران پیشرو',
    subcategory: 'موکتل و نوشیدنی',
  },
  {
    id: 'cold-12',
    name: 'گلکسی',
    categorySlug: 'cold-bar',
    price: 289000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/6f5c3895-ccfb-4e34-b03f-a9445b2f89d3/avatar/d0bb3ff2-bb82-4d60-be82-fbe34bb5a673.webp',
    alt: 'تصویر گلکسی در کافه رستوران پیشرو',
    subcategory: 'موکتل و نوشیدنی',
  },
  {
    id: 'cold-13',
    name: 'سروین',
    categorySlug: 'cold-bar',
    price: 269000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/faeabb3a-ce2f-4efc-b080-1c4ecce5ee47/avatar/dcb3ff66-58f4-4b0e-881b-d5ef8c89469c.webp',
    alt: 'تصویر سروین در کافه رستوران پیشرو',
    subcategory: 'موکتل و نوشیدنی',
  },
  {
    id: 'cold-14',
    name: 'رد موهیتو',
    categorySlug: 'cold-bar',
    price: 239000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/4c3d1988-2cf2-4c5c-8b98-ebfe1f47d4c4/avatar/0e0f5472-4479-4398-b660-72c7033155c4.webp',
    alt: 'تصویر رد موهیتو در کافه رستوران پیشرو',
    subcategory: 'موکتل و نوشیدنی',
  },
  {
    id: 'cold-15',
    name: 'موهیتو',
    categorySlug: 'cold-bar',
    price: 239000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/ae0390ae-e571-4e83-a993-8305085bf1ea/avatar/3d883a45-3a9d-4a53-837d-63b6017a389b.webp',
    alt: 'تصویر موهیتو در کافه رستوران پیشرو',
    subcategory: 'موکتل و نوشیدنی',
  },
  {
    id: 'cold-16',
    name: 'لیموناد',
    categorySlug: 'cold-bar',
    price: 239000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/2940a2e7-c1b4-498f-b5b4-32d02d7be598/avatar/74a8a98b-662c-4b99-9af2-2fe16a34456d.webp',
    alt: 'تصویر لیموناد در کافه رستوران پیشرو',
    subcategory: 'موکتل و نوشیدنی',
  },
  {
    id: 'cold-17',
    name: 'کاکتوس لیموناد',
    categorySlug: 'cold-bar',
    price: 217000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/9ad4cab9-7cab-4afa-9747-5eb255d3416b/avatar/271dfc73-1243-4061-8ed3-c98f944bf890.webp',
    alt: 'تصویر کاکتوس لیموناد در کافه رستوران پیشرو',
    subcategory: 'موکتل و نوشیدنی',
  },
  {
    id: 'cold-18',
    name: 'رد هالوپینو',
    categorySlug: 'cold-bar',
    price: 252000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/e732863f-5f41-41a8-8dea-99f40f89bd15/avatar/07f05ab3-31e9-411b-8893-58d317a04b8c.webp',
    alt: 'تصویر رد هالوپینو در کافه رستوران پیشرو',
    description: 'نوشیدنی سرد ولی گرم و تند',
    subcategory: 'موکتل و نوشیدنی',
  },
  {
    id: 'cold-19',
    name: 'شیک لوتوس',
    categorySlug: 'cold-bar',
    price: 345000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/d58f6a9f-4ea6-4d40-905b-9ef2650c9c24/avatar/a4ec1488-23ce-40dd-8f02-890af7ab493f.webp',
    alt: 'تصویر شیک لوتوس در کافه رستوران پیشرو',
    subcategory: 'شیک',
  },
  {
    id: 'cold-20',
    name: 'شیک اورئو',
    categorySlug: 'cold-bar',
    price: 335000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/ab164faa-6892-4812-851a-62596841f5f3/avatar/6ff67588-0a62-4cd7-aaad-2a2ddae367ee.webp',
    alt: 'تصویر شیک اورئو در کافه رستوران پیشرو',
    subcategory: 'شیک',
  },
  {
    id: 'cold-21',
    name: 'شیک کیت کت',
    categorySlug: 'cold-bar',
    price: 340000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/62bdb33a-1889-4bd0-9980-4dcb5933d91c/avatar/a316b54d-f992-4c3c-999f-0319b58759ed.webp',
    alt: 'تصویر شیک کیت کت در کافه رستوران پیشرو',
    subcategory: 'شیک',
  },
  {
    id: 'cold-22',
    name: 'پینات (شیک بادام زمینی)',
    categorySlug: 'cold-bar',
    price: 340000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/405f764f-dbfc-4c0d-b9ef-a28f554b90e5/avatar/b7cb77e6-0ed6-4a3a-9cf0-bc2935b2e43a.webp',
    alt: 'تصویر پینات (شیک بادام زمینی) در کافه رستوران پیشرو',
    subcategory: 'شیک',
  },
  {
    id: 'cold-23',
    name: 'شیک شکلات',
    categorySlug: 'cold-bar',
    price: 335000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/f527dcb6-6515-456e-a2a1-a1d8b86501c6/avatar/38a41dc7-78fb-454c-a857-36aadcd01af3.webp',
    alt: 'تصویر شیک شکلات در کافه رستوران پیشرو',
    subcategory: 'شیک',
  },

  // ماچا بار (5 آیتم)
  {
    id: 'matcha-1',
    name: 'ماچا لاته',
    categorySlug: 'matcha-bar',
    price: 200000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/5ec44a40-6192-4a9e-9373-016ed32a20cf/avatar/456c39a1-5b6c-4ecf-a942-22fc2f9622e3.webp',
    alt: 'تصویر ماچا لاته در کافه رستوران پیشرو',
  },
  {
    id: 'matcha-2',
    name: 'آیس لاته ماچا',
    categorySlug: 'matcha-bar',
    price: 210000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/4924db89-4584-4b7b-88ff-7ea81fd5d24c/avatar/c33fc046-81d4-46a5-8d9d-37d7306cf689.webp',
    alt: 'تصویر آیس لاته ماچا در کافه رستوران پیشرو',
  },
  {
    id: 'matcha-3',
    name: 'آیس ماچا انبه',
    categorySlug: 'matcha-bar',
    price: 240000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/d443c3f4-5ec6-4c3f-9ca3-bffc01305809/avatar/6507961e-b014-4f20-8cfa-b88c098c6e61.webp',
    alt: 'تصویر آیس ماچا انبه در کافه رستوران پیشرو',
  },
  {
    id: 'matcha-4',
    name: 'آیس ماچا نارگیل',
    categorySlug: 'matcha-bar',
    price: 240000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/156b1bc8-c6ab-4e7a-a3ac-f3d891d6fe3b/avatar/c3a9c5d4-8e71-4723-a679-9a6177c1ec6d.webp',
    alt: 'تصویر آیس ماچا نارگیل در کافه رستوران پیشرو',
  },
  {
    id: 'matcha-5',
    name: 'آیس ماچا',
    categorySlug: 'matcha-bar',
    price: 200000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/31cf55f6-35ce-4f0c-8dd6-7403e47f61ad/avatar/f3cfc5c4-6363-4a2f-b189-1d664ea97f19.webp',
    alt: 'تصویر آیس ماچا در کافه رستوران پیشرو',
  },

  // دمنوش (7 آیتم)
  {
    id: 'herbal-1',
    name: 'دمنوش پاییز',
    categorySlug: 'herbal-tea',
    price: 190000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/84b1ff41-0cf0-4c3d-98b1-626fe52c0fe3/avatar/03150f1f-c5ed-493d-b90f-97d308bbba03.webp',
    alt: 'تصویر دمنوش پاییز در کافه رستوران پیشرو',
  },
  {
    id: 'herbal-2',
    name: 'دمنوش نشاط',
    categorySlug: 'herbal-tea',
    price: 150000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/7deae59d-8152-4084-b601-16a575635d48/avatar/c5172482-29a2-49a0-9941-a5ea9bb472f0.webp',
    alt: 'تصویر دمنوش نشاط در کافه رستوران پیشرو',
  },
  {
    id: 'herbal-3',
    name: 'چای مراکشی',
    categorySlug: 'herbal-tea',
    price: 140000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/cc937790-0f96-4b75-a32b-ea1bd0df512c/avatar/220ff2b7-ed0f-4fa8-8b8b-4ba3e36330b2.webp',
    alt: 'تصویر چای مراکشی در کافه رستوران پیشرو',
  },
  {
    id: 'herbal-4',
    name: 'گرمینه',
    categorySlug: 'herbal-tea',
    price: 150000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/f8bb08a5-0104-4eaa-b5e3-005ba1b1f9fb/avatar/66f11f25-358a-4cac-a792-1ba7a86978ef.webp',
    alt: 'تصویر گرمینه در کافه رستوران پیشرو',
  },
  {
    id: 'herbal-5',
    name: 'دمنوش آرامش',
    categorySlug: 'herbal-tea',
    price: 150000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/d805eb1f-cc65-44a0-b922-494fa0735845/avatar/a59b8be3-ba34-44fd-b5a9-73b6bb428e3f.webp',
    alt: 'تصویر دمنوش آرامش در کافه رستوران پیشرو',
  },
  {
    id: 'herbal-6',
    name: 'گلدن',
    categorySlug: 'herbal-tea',
    price: 145000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/bc12b035-e9a8-4c3d-980b-86524df4159a/avatar/aa43da31-c103-4fb7-a902-d55ca85e35da.webp',
    alt: 'تصویر گلدن در کافه رستوران پیشرو',
  },
  {
    id: 'herbal-7',
    name: 'چای سبز',
    categorySlug: 'herbal-tea',
    price: 130000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/117b58ef-9da7-4347-a3ab-b6d3e4f41db3/avatar/362db733-c5de-4c5a-b22a-dee5705e0b1f.webp',
    alt: 'تصویر چای سبز در کافه رستوران پیشرو',
  },

  // سرویس‌ها (4 آیتم)
  {
    id: 'service-1',
    name: 'سرویس چای و قلیان',
    categorySlug: 'services',
    price: 398000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/6d603e24-6bd6-4552-a171-790ed47ac96d/avatar/9541bb45-9b07-4822-8920-ab8461d0f4c8.webp',
    alt: 'تصویر سرویس چای و قلیان در کافه رستوران پیشرو',
  },
  {
    id: 'service-2',
    name: 'سرویس چای و قلیان وی آی پی',
    categorySlug: 'services',
    price: 599000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/ee7d3b51-2aac-4df7-b1a9-73e65036b82d/avatar/90dab197-970b-4c4e-b630-475aab2f467b.webp',
    alt: 'تصویر سرویس چای و قلیان وی آی پی در کافه رستوران پیشرو',
  },
  {
    id: 'service-3',
    name: 'سرویس چای',
    categorySlug: 'services',
    price: 150000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/dd1ff121-d84f-442d-a114-a1f4a7d79b38/avatar/4b33f2ca-a95a-4809-b385-e2b58c0f7fae.webp',
    alt: 'تصویر سرویس چای در کافه رستوران پیشرو',
  },
  {
    id: 'service-4',
    name: 'سرویس قلیان بدون چای',
    categorySlug: 'services',
    price: 330000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/25158930-df46-4ac9-9747-5bc54e620022/avatar/8bc4bf5d-3ef8-4869-a74a-fb4762c7225a.webp',
    alt: 'تصویر سرویس قلیان بدون چای در کافه رستوران پیشرو',
  },

  // کیک روز (4 آیتم)
  {
    id: 'cake-1',
    name: 'کیک شکلاتی (کیک خیس)',
    categorySlug: 'daily-cake',
    price: 158000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/742d25b4-870b-4bee-979a-1a746a09f8f0/avatar/2193703d-f98f-4bbe-aad4-dc1843c9b7fb.webp',
    alt: 'تصویر کیک شکلاتی (کیک خیس) در کافه رستوران پیشرو',
  },
  {
    id: 'cake-2',
    name: 'چیز کیک لوتوس',
    categorySlug: 'daily-cake',
    price: 210000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/3fc22aa9-66a8-4f5d-9a19-58138ab2a031/avatar/3b9183bb-d87a-4987-ad1e-1ca68e5e61df.webp',
    alt: 'تصویر چیز کیک لوتوس در کافه رستوران پیشرو',
  },
  {
    id: 'cake-3',
    name: 'تیرامیسو',
    categorySlug: 'daily-cake',
    price: 225000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/08e07cff-2468-4390-9ad4-b29c90cc72ec/avatar/eb4571a7-ddce-4171-b826-2fd9b0e82198.webp',
    alt: 'تصویر تیرامیسو در کافه رستوران پیشرو',
  },
  {
    id: 'cake-4',
    name: 'سه شیر',
    categorySlug: 'daily-cake',
    price: 210000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/fa0f1b24-3764-4af8-93d9-6ac6929d23b8/avatar/d499497c-e164-444f-904f-a6543c5206ce.webp',
    alt: 'تصویر سه شیر در کافه رستوران پیشرو',
  },

  // نوشیدنی (6 آیتم)
  {
    id: 'drink-1',
    name: 'دلستر قوطی',
    categorySlug: 'drinks',
    price: 100000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/3089d38c-a08d-4abf-963a-81cb21d47b0f/avatar/b2155666-42bd-4a5b-89dc-92625d79a5ec.webp',
    alt: 'تصویر دلستر قوطی در کافه رستوران پیشرو',
  },
  {
    id: 'drink-2',
    name: 'نوشابه مشکی',
    categorySlug: 'drinks',
    price: 85000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/df0cc7cd-ffab-434d-94bc-c2f649b574b1/avatar/b2a4cd0e-ce66-4817-8d2b-5cf649faea9a.webp',
    alt: 'تصویر نوشابه مشکی در کافه رستوران پیشرو',
  },
  {
    id: 'drink-3',
    name: 'نوشابه میرندا',
    categorySlug: 'drinks',
    price: 85000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/66b3d6a4-7a1f-47a2-a98c-7a5b10801609/avatar/0b1fad38-e4f6-4b9f-a95a-6430e8ba918b.webp',
    alt: 'تصویر نوشابه میرندا در کافه رستوران پیشرو',
  },
  {
    id: 'drink-4',
    name: 'نوشابه سون آپ',
    categorySlug: 'drinks',
    price: 90000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/2605271f-ab93-4e76-8bff-1d016ec58584/avatar/522aa80a-f59e-41a1-ac11-2e95b10a6671.webp',
    alt: 'تصویر نوشابه سون آپ در کافه رستوران پیشرو',
  },
  {
    id: 'drink-5',
    name: 'آب معدنی کوچک',
    categorySlug: 'drinks',
    price: 25000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/8bde3bb3-1da0-4a45-bb1c-a8c6106b4f9e/avatar/ae904126-5e16-411f-839e-e795b8804b42.webp',
    alt: 'تصویر آب معدنی کوچک در کافه رستوران پیشرو',
  },
  {
    id: 'drink-6',
    name: 'نوشابه شهرزاد',
    categorySlug: 'drinks',
    price: 159000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/f37ebb4e-ef73-4ff8-85d8-79a8240ff9bc/avatar/d9925d0b-2f33-4f53-889f-70b7aa8d57f4.webp',
    alt: 'تصویر نوشابه شهرزاد در کافه رستوران پیشرو',
  },

  // صبحانه (10 آیتم)
  {
    id: 'breakfast-1',
    name: 'املت فرانسوی',
    categorySlug: 'breakfast',
    price: 217000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/1e32c20b-3ff4-41f4-88aa-5c9e162d9cc3/avatar/43e381e6-c837-426a-84f1-f24b9bee8475.webp',
    alt: 'تصویر املت فرانسوی در کافه رستوران پیشرو',
    subcategory: 'صبحانه گرم',
  },
  {
    id: 'breakfast-2',
    name: 'املت کلاسیک',
    categorySlug: 'breakfast',
    price: 198000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/7a8abbb8-52ea-4de8-919d-57d7abdc8c0d/avatar/4871979d-2e5a-4439-a255-03ed46918472.webp',
    alt: 'تصویر املت کلاسیک در کافه رستوران پیشرو',
    subcategory: 'صبحانه گرم',
  },
  {
    id: 'breakfast-3',
    name: 'املت پنیری',
    categorySlug: 'breakfast',
    price: 207000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/66f1c7d5-ba47-4e1f-81a0-0f32bd0ae3c8/avatar/916fbd3b-55c1-4e60-b2ba-fa4a6135142a.webp',
    alt: 'تصویر املت پنیری در کافه رستوران پیشرو',
    subcategory: 'صبحانه گرم',
  },
  {
    id: 'breakfast-4',
    name: 'هات پلیت',
    categorySlug: 'breakfast',
    price: 385000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/8dc9b28b-945f-44d7-807d-b5d1fe8670f5/avatar/adc74979-8661-4c37-a493-f86f5d1b4afc.webp',
    alt: 'تصویر هات پلیت در کافه رستوران پیشرو',
    subcategory: 'صبحانه گرم',
  },
  {
    id: 'breakfast-5',
    name: 'لقمه بیکن',
    categorySlug: 'breakfast',
    price: 297000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/ccdbf73b-8e73-48f5-a8a8-e9b9ab13261d/avatar/a2b39b39-1e75-4a41-bacb-84be4837edf5.webp',
    alt: 'تصویر لقمه بیکن در کافه رستوران پیشرو',
    subcategory: 'صبحانه گرم',
  },
  {
    id: 'breakfast-6',
    name: 'قارچ اسفناج',
    categorySlug: 'breakfast',
    price: 219000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/9f3d971a-2f40-453c-8631-8b0fdfe89bce/avatar/08eb5203-a2a9-4daf-bc0b-a28a476c54e4.webp',
    alt: 'تصویر قارچ اسفناج در کافه رستوران پیشرو',
    subcategory: 'صبحانه گرم',
  },
  {
    id: 'breakfast-7',
    name: 'صبحانه ایرانی',
    categorySlug: 'breakfast',
    price: 274000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/62b058aa-a34f-4abf-8aac-59be564141c8/avatar/bcfaf10a-9922-40ac-8274-2019fe35f80d.webp',
    alt: 'تصویر صبحانه ایرانی در کافه رستوران پیشرو',
    subcategory: 'صبحانه گرم',
  },
  {
    id: 'breakfast-8',
    name: 'آب هویج',
    categorySlug: 'breakfast',
    price: 90000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/0a615c38-ba19-45db-9401-d8ab6d63cf71/avatar/a1ccaf6f-eb68-415f-a325-aa1d64200975.webp',
    alt: 'تصویر آب هویج در کافه رستوران پیشرو',
    subcategory: 'آبمیوه طبیعی',
  },
  {
    id: 'breakfast-9',
    name: 'آب سیب',
    categorySlug: 'breakfast',
    price: 90000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/b9cd0b11-6f92-49c9-9560-3a7c9ae4df74/avatar/928401c7-33d5-4511-9889-2d3a187dd691.webp',
    alt: 'تصویر آب سیب در کافه رستوران پیشرو',
    subcategory: 'آبمیوه طبیعی',
  },
  {
    id: 'breakfast-10',
    name: 'آب پرتقال',
    categorySlug: 'breakfast',
    price: 110000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/7596beb9-2705-4717-8ad4-2a72d1c6ce03/avatar/2c9a13b5-b3b4-4a4d-8a19-874c7ebb39f3.webp',
    alt: 'تصویر آب پرتقال در کافه رستوران پیشرو',
    subcategory: 'آبمیوه طبیعی',
  },

  // Extra (1 آیتم)
  {
    id: 'extra-1',
    name: 'سیروپ اضافه',
    categorySlug: 'extra',
    price: 25000,
    available: true,
    imageUrl:
      'https://s3.ir-thr-at1.arvanstorage.ir/shahrzad-assets/menu/items/28cb7947-3b02-4eba-9484-ef8d37b252ec/avatar/3109e138-e22d-4e82-804f-fc7f2ae52f34.webp',
    alt: 'تصویر سیروپ اضافه در کافه رستوران پیشرو',
  },
];
