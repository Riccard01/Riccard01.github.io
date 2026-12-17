import type { ReactNode } from 'react';
import {
  ExperienceCard,
  type ExperienceCardProps,
} from '../ExperienceCard/ExperienceCard';
import cheersImg from '../../assets/cheers.jpg';
import soriImg from '../../assets/sori.webp';
import spumanteImg from '../../assets/spumante.jpg';
import './ExperienceCarousel.css';

export type ExperienceCarouselLayout = 'row' | 'column';

export interface ExperienceCarouselItem
  extends Omit<ExperienceCardProps, 'className'> {
  id: string | number;
  cardClassName?: string;
}

export interface ExperienceCarouselProps {
  items?: ExperienceCarouselItem[];
  layout?: ExperienceCarouselLayout;
  ariaLabel?: string;
  className?: string;
  emptyState?: ReactNode;
}

const DEFAULT_ITEMS: ExperienceCarouselItem[] = [
  {
    id: 'aperitivo',
    src: cheersImg,
    alt: 'Aperitivo al tramonto',
    version: 'card',
    ratio: '1:1',
    radius: 'md',
    size: 'full',
    title: 'Aperitivo al tramonto',
    description: 'Goditi un ricco aperitivo Ligure ancora caldo direttamente in prima fila su Boccadasse.',
  },
  {
    id: 'compleanno',
    src: spumanteImg,
    alt: 'Feste di compleanno',
    version: 'card',
    ratio: '1:1',
    radius: 'md',
    size: 'full',
    title: 'Feste di compleanno',
    description: 'Celebra il tuo compleanno in un ambiente speciale.',
  },
  {
    id: 'sori',
    src: soriImg,
    alt: 'Rotta su Sori',
    version: 'card',
    ratio: '1:1',
    radius: 'md',
    size: 'full',
    title: 'Rotta costiera',
    description: 'Navigazione lungo la costa ligure.',
  },
];

export function ExperienceCarousel({
  items,
  layout = 'row',
  ariaLabel = 'Esperienze',
  className = '',
  emptyState = null,
}: ExperienceCarouselProps) {
  const resolvedItems = items ?? DEFAULT_ITEMS;

  if (!resolvedItems.length) {
    return <>{emptyState}</>;
  }

  const carouselClasses = [
    'experience-carousel',
    `experience-carousel--${layout}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={carouselClasses}
      role="region"
      aria-label={ariaLabel}
    >
      <div className="experience-carousel__track">
        {resolvedItems.map(({ id, cardClassName = '', ...cardProps }) => (
          <div key={id} className="experience-carousel__slide">
            <ExperienceCard
              {...cardProps}
              className={`experience-carousel__card ${cardClassName}`.trim()}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExperienceCarousel;
