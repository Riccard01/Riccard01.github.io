import type { ReactNode } from 'react';
import {
  ExperienceCard,
  type ExperienceCardProps,
} from '../ExperienceCard/ExperienceCard';
import cheersImg from '../../assets/cheers.jpg';
import imperialeImg from '../../assets/imperiale.png';
import spumanteImg from '../../assets/spumante.jpg';
import boxImg from '../../assets/box.jpg';
import allingleseImg from '../../assets/allinglese.jpg'
import festeggiataImg from '../../assets/festeggiata.jpg'
import michelangeloImg from '../../assets/michelangelo.jpg'
import aperitivorImg from '../../assets/aperitivor.webp'
import bocconeImg from '../../assets/boccone.jpg'
import meapeImg from '../../assets/meape.webp'
import boccadasseImg from '../../assets/boccadasse.jpg'
import delfinoImg from '../../assets/delfino.jpg'
import aperitivoImg from '../../assets/aperitivo.webp'
import deliverImg from '../../assets/deliver.jpg'


import Img from '../../assets/clone.webp'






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
  rotateOnScroll?: boolean;
  ariaLabel?: string;
  className?: string;
  emptyState?: ReactNode;
}

const DEFAULT_ITEMS: ExperienceCarouselItem[] = [
  {
    id: 'aperitivo',
    src: cheersImg,
    alt: 'Aperitivo al tramonto',
    slides: [
      { src: cheersImg, alt: 'Aperitivo al tramonto — brindisi' },
      { src: spumanteImg, alt: 'Aperitivo al tramonto — calici' },
      { src: boxImg, alt: 'Aperitivo al tramonto — vista costa' },
      { src: bocconeImg, alt: 'Aperitivo al tramonto — vista costa' },
      { src: michelangeloImg, alt: 'Aperitivo al tramonto — vista costa' },
      { src: delfinoImg, alt: 'Aperitivo al tramonto — vista costa' },
      { src: meapeImg, alt: 'Aperitivo al tramonto — vista costa' },
      { src: boccadasseImg, alt: 'Aperitivo al tramonto — vista costa' },
      { src: aperitivorImg, alt: 'Aperitivo al tramonto — vista costa' },
      { src: deliverImg, alt: 'Aperitivo al tramonto — vista costa' },
      { src: aperitivoImg, alt: 'Aperitivo al tramonto — vista costa' },

    ],
    version: 'stories',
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
    slides: [
      { src: cheersImg, alt: 'Aperitivo al tramonto — brindisi' },
      { src: allingleseImg, alt: 'Aperitivo al tramonto — calici' },
      { src: festeggiataImg, alt: 'Aperitivo al tramonto — vista costa' },
    ],
    version: 'stories',
    ratio: '1:1',
    radius: 'md',
    size: 'full',
    title: 'Feste di compleanno',
    description: 'Celebra il tuo compleanno in un ambiente speciale.',
  },
  {
    id: 'imperiale',
    src: imperialeImg,
    alt: 'Romantic escape',
    version: 'card',
    ratio: '1:1',
    radius: 'md',
    size: 'full',
    title: 'Romantic escape',
    description: 'Navigazione tiepida verso il tavolo per due a capo dei due golfi, la scelta più gettonata dell\'estate!',
  },
  {
    id: 'rainbow',
    src: boxImg,
    alt: 'Rainbow tour',
    version: 'card',
    ratio: '1:1',
    radius: 'md',
    size: 'full',
    title: 'Rainbow tour',
    description: 'Navigazione tiepida verso il tavolo per due a capo dei due golfi, la scelta più gettonata dell\'estate!',
  },
  {
    id: 'romantic',
    src: boxImg,
    alt: 'Romantic escape',
    version: 'card',
    ratio: '1:1',
    radius: 'md',
    size: 'full',
    title: 'Romantic escape 2',
    description: 'Navigazione tiepida verso il tavolo per due a capo dei due golfi, la scelta più gettonata dell\'estate!',
  },
];

export function ExperienceCarousel({
  items,
  layout = 'row',
  rotateOnScroll = false,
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
    !rotateOnScroll ? 'experience-carousel--no-rotate' : '',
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
