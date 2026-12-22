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
import cheersImg from '../../assets/cheers.jpg';
import spumanteImg from '../../assets/spumante.jpg';
import allingleseImg from '../../assets/allinglese.jpg';
import festeggiataImg from '../../assets/festeggiata.jpg';
import aperiImg from '../../assets/new/1.jpg';
import camogliImg from '../../assets/new/camogli.jpg';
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

const DEFAULT_ITEMS: ExperienceCarouselItem[] = [
  {
    id: 'aperitivo',
    src: aperiImg,
    alt: 'Aperitivo al tramonto',
    eyebrow: 'PER GLI AMICI',
    version: 'plain',
    ratio: '1:1',
    radius: 'xl',
    size: 'xl',
    title: 'Aperitivo al tramonto',
    description:
      'Lasciati cullare dalle onde e dal Prosecco nel romantico borgo di Boccadasse. Goditi l’aperitivo italiano firmato ‘Il Genovese’, ancora caldo, mentre i delfini danzano intorno a noi e le stelle ci osservano dall’alto.',
    actions: [
      {
        label: 'PRENOTA ORA',
        href: DEFAULT_BOOKING_HREF,
        external: true,
        variant: 'primary',
      },
    ],
  },
  {
    id: 'romantic',
    src: camogliImg,
    alt: 'Romantic escape',
    eyebrow: 'PER LA FAMIGLIA',
    version: 'plain',
    ratio: '1:1',
    radius: 'xl',
    size: 'full',
    title: 'Romantic escape',
    description:
      'La luce calda del tardo pomeriggio, il mare ancora tiepido da godersi tuffo dopo tuffo. Camogli, Punta Chiappa e il lusso di non avere orari, fino alla cena sul mare da Stella Maris.',
    actions: [
      {
        label: 'PRENOTA ORA',
        href: DEFAULT_BOOKING_HREF,
        external: true,
        variant: 'primary',
      },
    ],
  },
  {
    id: 'compleanno',
    src: spumanteImg,
    alt: 'Feste di compleanno',
    eyebrow: 'PER LORO DUE',
    srcSet: undefined,
    slides: [
      { src: cheersImg, alt: 'Aperitivo al tramonto — brindisi' },
      { src: allingleseImg, alt: 'Aperitivo al tramonto — calici' },
      { src: festeggiataImg, alt: 'Aperitivo al tramonto — vista costa' },
    ],
    version: 'plain',
    ratio: '1:1',
    radius: 'xl',
    size: 'xl',
    title: 'Feste di compleanno',
    description: 'Celebra il tuo compleanno in un ambiente speciale.',
    actions: [
      {
        label: 'PRENOTA ORA',
        href: DEFAULT_BOOKING_HREF,
        external: true,
        variant: 'primary',
      },
    ],
  },
];

function buildItemActions(
  item: ExperienceCarouselItem,
  options: {
    bookingHref?: string;
    onBookClick?: (item: ExperienceCarouselItem) => void;
    onDetailsClick?: (item: ExperienceCarouselItem) => void;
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

  if (options.onBookClick || bookHref) {
    actions.push({
      label: 'PRENOTA',
      href: options.onBookClick ? undefined : bookHref,
      external: !options.onBookClick,
      onClick: options.onBookClick ? () => options.onBookClick?.(item) : undefined,
      variant: 'primary',
    });
  }

  if (options.onDetailsClick) {
    actions.push({
      label: 'DETTAGLI',
      onClick: () => options.onDetailsClick?.(item),
      variant: 'secondary',
    });
  }

  return actions.length ? actions : undefined;
}

export function ExperienceCarousel({
  items,
  layout = 'row',
  rotateOnScroll = false,
  ariaLabel = 'Esperienze',
  className = '',
  emptyState = null,
  bookingHref = DEFAULT_BOOKING_HREF,
  onDetailsClick,
  onBookClick,
  defaultEyebrow,
}: ExperienceCarouselProps) {
  const resolvedItems = items ?? DEFAULT_ITEMS;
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
      aria-label={ariaLabel}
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