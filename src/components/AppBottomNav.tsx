import React from 'react';
import { Home, LayoutGrid, ShoppingBag, Percent, MessageCircle } from 'lucide-react';
import { Language } from '../i18n/translations';

// Tells whether the site runs inside the installed app (Android app or
// installed PWA) rather than in a normal browser tab. The Android app opens
// the site with an android-app:// referrer; in-app navigation keeps the flag
// for the rest of the session.
const APP_MODE_KEY = 'greenleaf_app_mode';

export function detectAppMode(): boolean {
  if (typeof window === 'undefined') return false;
  let remembered = false;
  try {
    remembered = window.sessionStorage.getItem(APP_MODE_KEY) === '1';
  } catch {
    // Storage can be blocked; fall back to the live checks below
  }
  const standalone =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.matchMedia?.('(display-mode: fullscreen)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const fromAndroidApp = document.referrer.startsWith('android-app://');
  const forced = new URLSearchParams(window.location.search).get('app') === '1';
  const isApp = remembered || standalone || fromAndroidApp || forced;
  if (isApp) {
    try {
      window.sessionStorage.setItem(APP_MODE_KEY, '1');
    } catch {
      // Not critical
    }
  }
  return isApp;
}

const LABELS = {
  ky: { home: 'Башкы', catalog: 'Каталог', cart: 'Себет', discount: '35%', contact: 'Байланыш' },
  ru: { home: 'Главная', catalog: 'Каталог', cart: 'Корзина', discount: '35%', contact: 'Связаться' },
};

interface AppBottomNavProps {
  language: Language;
  cartCount: number;
  whatsappPhone: string;
  onOpenCart: () => void;
}

export const AppBottomNav: React.FC<AppBottomNavProps> = ({ language, cartCount, whatsappPhone, onOpenCart }) => {
  const t = LABELS[language] ?? LABELS.ru;
  const cleanPhone = whatsappPhone.replace(/[^0-9]/g, '');
  const waUrl = cleanPhone ? `https://wa.me/${cleanPhone}` : undefined;

  const scrollTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const item =
    'flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-semibold text-[#2D4A3A] active:scale-95 active:text-[#1B4332] transition-transform select-none';

  return (
    <nav
      aria-label={language === 'ky' ? 'Тиркеменин менюсу' : 'Меню приложения'}
      className="fixed inset-x-0 bottom-0 z-40 lg:hidden bg-white/95 backdrop-blur border-t border-[#D5DFD1] shadow-[0_-4px_16px_rgba(27,67,50,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="flex items-stretch max-w-xl mx-auto">
        <button type="button" className={item} onClick={() => scrollTo('top')}>
          <Home className="w-5 h-5" />
          {t.home}
        </button>
        <button type="button" className={item} onClick={() => scrollTo('catalog')}>
          <LayoutGrid className="w-5 h-5" />
          {t.catalog}
        </button>
        <button type="button" className={item} onClick={onOpenCart}>
          <span className="relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E07A5F] text-white text-[10px] leading-[18px] text-center">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </span>
          {t.cart}
        </button>
        <button type="button" className={item} onClick={() => scrollTo('discount')}>
          <Percent className="w-5 h-5 text-[#C9972B]" />
          {t.discount}
        </button>
        {waUrl ? (
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className={item}>
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            {t.contact}
          </a>
        ) : (
          <button type="button" className={item} onClick={() => scrollTo('location-map')}>
            <MessageCircle className="w-5 h-5" />
            {t.contact}
          </button>
        )}
      </div>
    </nav>
  );
};
