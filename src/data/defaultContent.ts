import type { Product, SellerSettings, SiteContent } from '../types/store';
import { INITIAL_PRODUCTS, IMAGES } from './products.js';

export const DEFAULT_SELLER_SETTINGS: SellerSettings = {
  storeName: 'Greenleaf Osh',
  sellerName: 'Дөөлөтбек (Менеджер)',
  sellerCity: 'Ош шаары, Кыргызстан',
  sellerAddress: 'Кыргызстан, Ош ш., Курманжан Датка көч.',
  whatsappPhone: '+996770123456',
  partnerId: 'KG-884920',
  globalMarkupPercent: 60,
  currency: 'KGS',
  language: 'ky',
  deliveryOshCost: 150,
  deliveryKgCost: 250,
  freeDeliveryThreshold: 3000,
  freeDeliveryKgThreshold: 5000,
  workingHours: '09:00 - 20:00 (без выходных)',
  workingHoursKy: '09:00 - 20:00 (күн сайын)',
  instagram: '',
  telegram: '',
  email: '',
};

// Used until the admin publishes content for the first time
export const DEFAULT_CONTENT: SiteContent = {
  settings: DEFAULT_SELLER_SETTINGS,
  products: INITIAL_PRODUCTS,
  slides: [
    {
      id: 'slide-1',
      image: IMAGES.hero,
      titleKy: 'Үй-бүлөңүз үчүн премиум эко-өнүмдөр',
      titleRu: 'Премиальная эко-продукция для всей семьи',
      subtitleKy: 'Кыргызстан, Ош ш. · Түз жеткирүү',
      subtitleRu: 'Кыргызстан, г. Ош · Прямые поставки',
      link: '#catalog',
      enabled: true,
    },
  ],
  promoCodes: [
    { id: 'promo-eco2026', code: 'ECO2026', type: 'fixed', value: 300, minOrder: 0, active: true },
    { id: 'promo-osh', code: 'OSH', type: 'fixed', value: 300, minOrder: 0, active: true },
    { id: 'promo-greenleaf', code: 'GREENLEAF', type: 'fixed', value: 300, minOrder: 0, active: true },
  ],
  announcement: { enabled: false, textKy: '', textRu: '', link: '' },
  hero: {},
};

// Fills fields missing from older saved content so the app can rely on them
// Product texts that shipped with an older "50%" offer. Shops that published
// their catalog before the switch to the 35% offer still store these exact
// strings, so they are swapped for the current wording when content loads.
// Text the shop owner edited themselves never matches and is left alone.
const LEGACY_PRODUCT_TEXT: Record<string, string> = {
  'Хотите заказывать напрямую у завода со скидкой 50%? Поможем подключиться!':
    'Хотите заказывать со скидкой 35%? Поможем подключиться!',
  'Заводдон 50% арзандатуу менен түз алгыңыз келеби? Ош ш. жардам беребиз!':
    '35% арзандатуу менен алгыңыз келеби? Ош ш. жардам беребиз!',
  'Официальный регистрационный пакет Greenleaf. Мы регистрируем вас напрямую в корпорации как официального партнера. Вы получаете пожизненную оптовую цену со скидкой 50% на все товары, кэшбэк-ваучер на 88 000 сом и стартовый набор флагманской продукции.':
    'Официальный регистрационный пакет Greenleaf. Мы регистрируем вас напрямую в корпорации как официального партнера. Вы получаете постоянную скидку 35% на все товары, кэшбэк-ваучер на 88 000 сом и стартовый набор флагманской продукции.',
  'Greenleaf корпорациясынын расмий катталуу пакети. Сизди расмий өнөктөш катары каттайбыз. Өмүр бою 50% заводдук арзандатуу, 88 000 сомдук кэшбэк-ваучер жана флагмандык продукциялардын топтому берилет.':
    'Greenleaf корпорациясынын расмий катталуу пакети. Сизди расмий өнөктөш катары каттайбыз. Бардык продукцияга туруктуу 35% арзандатуу, 88 000 сомдук кэшбэк-ваучер жана флагмандык продукциялардын топтому берилет.',
  'Ортотомчуларсыз өмүр бою 50% арзан баа': 'Бардык продукцияга туруктуу 35% арзандатуу',
};

const upgradeText = (value: string | undefined) =>
  value !== undefined && LEGACY_PRODUCT_TEXT[value] !== undefined ? LEGACY_PRODUCT_TEXT[value] : value;

function upgradeLegacyProduct(product: Product): Product {
  return {
    ...product,
    tagline: upgradeText(product.tagline) as string,
    taglineKy: upgradeText(product.taglineKy),
    description: upgradeText(product.description) as string,
    descriptionKy: upgradeText(product.descriptionKy),
    features: Array.isArray(product.features) ? product.features.map((f) => upgradeText(f) as string) : product.features,
    featuresKy: Array.isArray(product.featuresKy) ? product.featuresKy.map((f) => upgradeText(f) as string) : product.featuresKy,
  };
}

export function normalizeContent(raw: Partial<SiteContent> | null | undefined): SiteContent {
  const c = raw || {};
  const settings = { ...DEFAULT_SELLER_SETTINGS, ...(c.settings || {}) };
  delete settings.adminPin;
  return {
    settings,
    products: Array.isArray(c.products) ? c.products.map(upgradeLegacyProduct) : DEFAULT_CONTENT.products,
    slides: Array.isArray(c.slides) ? c.slides : DEFAULT_CONTENT.slides,
    promoCodes: Array.isArray(c.promoCodes) ? c.promoCodes : DEFAULT_CONTENT.promoCodes,
    announcement: { ...DEFAULT_CONTENT.announcement, ...(c.announcement || {}) },
    hero: { ...(c.hero || {}) },
    updatedAt: c.updatedAt,
  };
}
