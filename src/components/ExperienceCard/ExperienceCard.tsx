import type { CSSProperties, ReactNode } from 'react';
import {
  Image,
  type ImageAspectRatio,
  type ImageRadius,
  type ImageShadow,
  type ImageSize,
  type ImageVersion,
  type StorySlide,
} from '../Image/Image';
import { ListRow, type ListRowProps } from '../ListRow/ListRow';
import './ExperienceCard.css';

export interface ExperienceCardProps {
  src?: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  version?: ImageVersion;
  ratio?: ImageAspectRatio;
  radius?: ImageRadius;
  size?: ImageSize;
  shadow?: ImageShadow;
  responsive?: boolean;
  fallbackSrc?: string;
  imageClassName?: string;
  slides?: StorySlide[];
  loopStories?: boolean;

  title: string;
  titleFontSize?: string;
  description?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  onClick?: () => void;
  rowPadding?: ListRowProps['padding'];

  maxWidth?: string;
  className?: string;
  footer?: ReactNode;
}

export function ExperienceCard({
  src,
  srcSet,
  sizes,
  alt,
  version = 'card',
  ratio = '1:1',
  radius = 'full',
  size = 'full',
  shadow = 'sm',
  responsive = true,
  fallbackSrc,
  imageClassName = '',
  slides,
  loopStories,
  title,
  titleFontSize = 'var(--heading-h2)',
  description,
  leadingIcon,
  trailingIcon,
  onClick,
  rowPadding = 'none',
  maxWidth,
  className = '',
  footer,
}: ExperienceCardProps) {
  const cardClasses = ['experience-card', className].filter(Boolean).join(' ');
  const cardStyle: CSSProperties | undefined = maxWidth
    ? ({ '--experience-card-max-width': maxWidth } as CSSProperties)
    : undefined;

  return (
    <article className={cardClasses} style={cardStyle}>
      <Image
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        version={version}
        ratio={ratio}
        radius={radius}
        size={size}
        shadow={shadow}
        responsive={responsive}
        fallbackSrc={fallbackSrc}
        slides={slides}
        loopStories={loopStories}
        className={`experience-card__image ${imageClassName}`.trim()}
      />

      <div className="experience-card__content">
        <ListRow
          title={title}
          titleFontSize={titleFontSize}
          description={description}
          leadingIcon={leadingIcon}
          trailingIcon={trailingIcon}
          onClick={onClick}
          padding={rowPadding}
          gap = 'large'
        />
      </div>

      {footer && <div className="experience-card__footer">{footer}</div>}
    </article>
  );
}

export default ExperienceCard;
