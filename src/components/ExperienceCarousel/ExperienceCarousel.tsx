import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  ExperienceCard,
  type ExperienceCardAction,
  type ExperienceCardProps,
} from '../ExperienceCard/ExperienceCard';
import aperitivo640 from '../../assets/optimized/1.jpg';
import aperitivo1280 from '../../assets/optimized/1.jpg';
import camogli640 from '../../assets/new/sanfru-boat.jpg';
import camogli1280 from '../../assets/new/sanfru-boat.jpg';
import { getLocale } from '../../utils/locale';
import { getHomeUi } from '../../locales/homeUi';
import { getExperienceSlugById } from '../../utils/experienceRoutes';
import './ExperienceCarousel.css';

export type ExperienceCarouselLayout = 'row' | 'column';

export interface ExperienceCarouselItem
  extends Omit<ExperienceCardProps, 'className'> {
  id: string | number;
  cardClassName?: string;
  /** Sovrascrive o integra le azioni predefinite del carosello per questa card */
  actions?: ExperienceCardAction[];
  /** Se true, nasconde le azioni di default anche se il carosello ha bookingHref/onDetailsClick */
  hideDefaultActions?: boolean;
}

export interface ExperienceCarouselProps {
  items?: ExperienceCarouselItem[];
  excludeIds?: Array<string | number>;
  lang?: string;
  layout?: ExperienceCarouselLayout;
  rotateOnScroll?: boolean;
  ariaLabel?: string;
  className?: string;
  emptyState?: ReactNode;
  /** URL di prenotazione condiviso (es. WhatsApp) usato se l'item non definisce azioni proprie */
  bookingHref?: string;
  /** Callback condiviso per aprire dettagli/modale dell'esperienza */
  onDetailsClick?: (item: ExperienceCarouselItem) => void;
  /** Callback condiviso per prenotare un'esperienza specifica */
  onBookClick?: (item: ExperienceCarouselItem) => void;
  /** Default di eyebrow applicato solo agli item che non ne specificano uno */
  defaultEyebrow?: string;
}

const DEFAULT_BOOKING_HREF = 'https://wa.me/393463365699';

function getDefaultItems(lang: string): ExperienceCarouselItem[] {
  const dict = getLocale(lang);
  const cards = dict.specialCards || getLocale('en').specialCards;
  const ui = dict.experienceSection || getLocale('en').experienceSection;
  const homeUi = getHomeUi(lang);
  const localizedExperiences = dict.experienceCarousel?.experiences ?? [];
  const localizedAperitivo = localizedExperiences.find((experience) => String(experience.id) === '1');
  const localizedPuntaChiappa = localizedExperiences.find((experience) => String(experience.id) === '4');
  const localizedCard = (
    card: typeof cards.aperitivo,
    experience: typeof localizedAperitivo,
    eyebrow: string,
  ) => lang === 'en' || lang === 'it'
    ? card
    : {
      ...card,
      alt: experience?.title ?? card.alt,
      eyebrow,
      title: experience?.title ?? card.title,
      description: experience?.desc ?? card.description,
    };
  const experiencePrefix = lang === 'it' ? 'esperienze' : 'experiences';
  const getDetailsHref = (experienceId: string) =>
    `/${lang}/${experiencePrefix}/${getExperienceSlugById(experienceId)}`;
  const aperitivoCard = localizedCard(cards.aperitivo, localizedAperitivo, homeUi.friendsEyebrow);
  const romanticPuntaChiappaCard = localizedCard(
    cards.romanticPuntaChiappa,
    localizedPuntaChiappa,
    homeUi.coupleEyebrow,
  );

  return [
    {
      id: 'aperitivo',
      src: aperitivo640,
      srcSet: `${aperitivo640} 640w, ${aperitivo1280} 1280w`,
      sizes: '(max-width: 480px) calc(100vw - 54px), 400px',
      alt: aperitivoCard.alt,
      eyebrow: aperitivoCard.eyebrow,
      version: 'plain',
      ratio: '1:1',
      radius: 'xl',
      size: 'xl',
      title: aperitivoCard.title,
      description: aperitivoCard.description,
      detailsAction: { label: homeUi.experienceDetails || ui.details, href: getDetailsHref('1') },
      actions: [],
    },
    {
      id: 'romantic-punta-chiappa',
      src: camogli640,
      srcSet: `${camogli640} 640w, ${camogli1280} 1280w`,
      sizes: '(max-width: 480px) calc(100vw - 54px), 400px',
      alt: romanticPuntaChiappaCard.alt,
      eyebrow: romanticPuntaChiappaCard.eyebrow,
      version: 'plain',
      ratio: '1:1',
      radius: 'xl',
      size: 'full',
      title: romanticPuntaChiappaCard.title,
      description: romanticPuntaChiappaCard.description,
      detailsAction: { label: homeUi.experienceDetails || ui.details, href: getDetailsHref('4') },
      actions: [],
    },
  ];
}

function buildItemActions(
  item: ExperienceCarouselItem,
  options: {
    bookingHref?: string;
    onBookClick?: (item: ExperienceCarouselItem) => void;
    onDetailsClick?: (item: ExperienceCarouselItem) => void;
    lang?: string;
  }
): ExperienceCardAction[] | undefined {
  if (item.actions) {
    return item.actions;
  }
  if (item.hideDefaultActions) {
    return undefined;
  }

  const actions: ExperienceCardAction[] = [];
  const bookHref = options.bookingHref ?? DEFAULT_BOOKING_HREF;
  const dict = getLocale(options.lang || 'en');
  const ui = dict.experienceSection || getLocale('en').experienceSection;

  if (options.onBookClick || bookHref) {
    actions.push({
      label: ui.bookNow,
      href: options.onBookClick ? undefined : bookHref,
      external: !options.onBookClick,
      onClick: options.onBookClick ? () => options.onBookClick?.(item) : undefined,
      variant: 'primary',
    });
  }

  if (options.onDetailsClick) {
    actions.push({
      label: ui.details,
      onClick: () => options.onDetailsClick?.(item),
      variant: 'secondary',
    });
  }

  return actions.length ? actions : undefined;
}

export function ExperienceCarousel({
  items,
  excludeIds = [],
  lang = 'en',
  layout = 'row',
  rotateOnScroll = false,
  ariaLabel,
  className = '',
  emptyState = null,
  bookingHref = DEFAULT_BOOKING_HREF,
  onDetailsClick,
  onBookClick,
  defaultEyebrow,
}: ExperienceCarouselProps) {
  const dict = getLocale(lang);
  const excludedIds = new Set(excludeIds.map(String));
  const resolvedItems = (items ?? getDefaultItems(lang)).filter(
    (item) => !excludedIds.has(String(item.id))
  );
  const resolvedAriaLabel = ariaLabel || dict.experienceSection?.ariaLabel || 'Experiences';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !resolvedItems.length) return;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [resolvedItems.length]);

  if (!resolvedItems.length) {
    return <>{emptyState}</>;
  }

  const carouselClasses = [
    'experience-carousel',
    `experience-carousel--${layout}`,
    !rotateOnScroll ? 'experience-carousel--no-rotate' : '',
    isVisible ? 'experience-carousel--revealed' : 'experience-carousel--pending',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={containerRef}
      className={carouselClasses}
      role="region"
      aria-label={resolvedAriaLabel}
    >
      <div className="experience-carousel__track">
        {resolvedItems.map((item, index) => {
          const {
            id,
            cardClassName = '',
            eyebrow,
            actions,
            hideDefaultActions: _hideDefaultActions,
            ...cardProps
          } = item;

          const resolvedActions = buildItemActions(item, {
            bookingHref,
            onBookClick,
            onDetailsClick,
            lang,
          });

          const slideStyle = {
            '--slide-index': index,
          } as CSSProperties;

          return (
            <div
              key={id}
              className="experience-carousel__slide"
              style={slideStyle}
            >
              <ExperienceCard
                {...cardProps}
                innerStroke
                eyebrow={eyebrow ?? defaultEyebrow}
                actions={actions ?? resolvedActions}
                className={`experience-carousel__card ${cardClassName}`.trim()}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExperienceCarousel;