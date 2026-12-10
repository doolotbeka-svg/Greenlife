import React from 'react';
import { UserPlus, IdCard, Percent, X, ShoppingCart, Heart, MessageCircle } from 'lucide-react';
import { SellerSettings } from '../types/store';
import { Language } from '../i18n/translations';

interface DiscountPromoProps {
  sellerSettings: SellerSettings;
  language: Language;
}

const TEXT = {
  ky: {
    kicker: 'Greenleaf — эми 35% арзандатуу менен!',
    forEveryone: 'Ар бир кардар үчүн!',
    intro:
      'Greenleaf компаниясынын сапаттуу продукцияларын эми сиз жана үй-бүлөңүз туруктуу 35% арзандатуу менен сатып ала аласыз!',
    best: 'Эң жакшысы — эч кандай милдеттенмесиз!',
    perks: ['Акысыз катталуу', 'Жеке ID номериңиз', 'Бардык продукцияга туруктуу 35% арзандатуу'],
    notNeededTitle: 'Ал эми сизге эмне керек эмес?',
    notNeeded: [
      'Адам чакыруунун кереги жок.',
      'Продукция сатуунун кереги жок.',
      'Ай сайын план аткаруунун кереги жок.',
      'Упай топтоонун кереги жок.',
      'Эч кандай программага катышуу милдеттүү эмес.',
      'Милдеттүү түрдө товар сатып алуу талап кылынбайт.',
    ],
    buyWhenYouWant: 'Өзүңүзгө керектүү товарды гана, өзүңүзгө ыңгайлуу убакта сатып алыңыз!',
    save: 'Көп акча үнөмдөп, үй-бүлөңүзгө керектүү сапаттуу продукцияларды пайдаланыңыз.',
    question: 'Сиз дагы туруктуу 35% арзандатууга ээ болгуңуз келеби?',
    cta: 'Арзандатуу каалайм',
    ctaHint: 'Бизге жазыңыз, акысыз катталуу үчүн шилтеме жөнөтөбүз!',
    waMessage: 'Саламатсызбы! Арзандатуу каалайм. Greenleaf 35% арзандатуу үчүн акысыз катталууга шилтеме жөнөтүп коюңузчу.',
  },
  ru: {
    kicker: 'Greenleaf — теперь со скидкой 35%!',
    forEveryone: 'Для каждого покупателя!',
    intro:
      'Теперь вы и ваша семья можете покупать качественную продукцию Greenleaf с постоянной скидкой 35%!',
    best: 'И самое главное — без каких-либо обязательств!',
    perks: ['Бесплатная регистрация', 'Ваш личный ID-номер', 'Постоянная скидка 35% на всю продукцию'],
    notNeededTitle: 'А что вам НЕ нужно делать?',
    notNeeded: [
      'Не нужно приглашать людей.',
      'Не нужно продавать продукцию.',
      'Не нужно выполнять ежемесячный план.',
      'Не нужно набирать баллы.',
      'Участие в программах не обязательно.',
      'Обязательных покупок нет.',
    ],
    buyWhenYouWant: 'Покупайте только то, что вам нужно, и тогда, когда вам удобно!',
    save: 'Экономьте и пользуйтесь качественной продукцией для всей семьи.',
    question: 'Хотите тоже получить постоянную скидку 35%?',
    cta: 'Хочу скидку',
    ctaHint: 'Напишите нам — пришлём ссылку для бесплатной регистрации!',
    waMessage: 'Здравствуйте! Хочу скидку. Пришлите, пожалуйста, ссылку для бесплатной регистрации со скидкой 35% на Greenleaf.',
  },
};

const PERK_ICONS = [UserPlus, IdCard, Percent];

export const DiscountPromo: React.FC<DiscountPromoProps> = ({ sellerSettings, language }) => {
  const t = TEXT[language];
  const cleanPhone = sellerSettings.whatsappPhone.replace(/[^0-9]/g, '');
  const waUrl = cleanPhone ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(t.waMessage)}` : undefined;

  return (
    <section id="discount" className="bg-gradient-to-b from-[#FBF7EC] to-[#F4F0E3] border-y border-[#E9DFC3] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Headline */}
        <div className="space-y-3">
          <p className="text-lg sm:text-2xl font-serif font-bold text-[#1B4332]">{t.kicker}</p>
          <div className="flex items-center justify-center gap-4">
            <span className="inline-block px-4 py-3 text-7xl sm:text-8xl lg:text-9xl font-serif font-bold leading-[1.15] bg-gradient-to-b from-[#E9C46A] via-[#C9972B] to-[#9C6B12] bg-clip-text text-transparent drop-shadow-sm">
              35%
            </span>
          </div>
          <p className="text-xl sm:text-2xl font-serif font-bold text-[#1B4332] italic">{t.forEveryone}</p>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#3F5446] leading-relaxed">{t.intro}</p>
          <p className="inline-block bg-gradient-to-r from-[#E9C46A] to-[#D4A53C] text-[#143427] font-bold text-sm sm:text-base px-5 py-2 rounded-full shadow-sm">
            {t.best}
          </p>
        </div>

        {/* Perks */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {t.perks.map((perk, i) => {
            const Icon = PERK_ICONS[i];
            return (
              <div key={perk} className="bg-white border border-[#E6DCC0] rounded-2xl p-5 flex sm:flex-col items-center gap-3 shadow-sm">
                <div className="w-11 h-11 rounded-full bg-[#E6F0E7] text-[#1B4332] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm sm:text-base font-semibold text-[#143427] text-left sm:text-center">{perk}</span>
              </div>
            );
          })}
        </div>

        {/* What you don't need */}
        <div className="bg-white border border-[#E6DCC0] rounded-2xl p-5 sm:p-7 shadow-sm space-y-4">
          <h3 className="inline-block bg-[#1B4332] text-white font-bold text-sm sm:text-base px-5 py-2 rounded-full">
            {t.notNeededTitle}
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-left">
            {t.notNeeded.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#2F4436]">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#C0392B] text-white flex items-center justify-center shrink-0">
                  <X className="w-3 h-3" strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Benefits */}
        <div className="space-y-3">
          <p className="flex items-center justify-center gap-2.5 text-sm sm:text-base font-semibold text-[#143427]">
            <ShoppingCart className="w-5 h-5 text-[#C9972B] shrink-0" />
            <span>{t.buyWhenYouWant}</span>
          </p>
          <p className="flex items-center justify-center gap-2.5 text-sm sm:text-base text-[#3F5446]">
            <Heart className="w-5 h-5 text-[#2D6A4F] shrink-0" />
            <span>{t.save}</span>
          </p>
        </div>

        {/* CTA */}
        <div className="space-y-3">
          <p className="text-base sm:text-lg font-serif font-bold text-[#1B4332]">{t.question}</p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#B3261E] hover:bg-[#931F18] text-white font-bold uppercase tracking-wide text-base sm:text-lg px-8 py-4 rounded-full shadow-lg transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>«{t.cta}»</span>
          </a>
          <p className="text-xs sm:text-sm text-[#546A5C]">{t.ctaHint}</p>
        </div>
      </div>
    </section>
  );
};
