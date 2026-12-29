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

export interface ExperienceCardAction {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  external?: boolean;
}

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
  innerStroke?: boolean;
  responsive?: boolean;
  fallbackSrc?: string;
  imageClassName?: string;
  slides?: StorySlide[];
  loopStories?: boolean;

  eyebrow?: string;
  title: string;
  titleFontSize?: string;
  description?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  onClick?: () => void;
  rowPadding?: ListRowProps['padding'];

  detailsAction?: ExperienceCardAction;
  actions?: ExperienceCardAction[];
  showDivider?: boolean;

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
  shadow = 'drop',
  innerStroke = true,
  responsive = true,
  fallbackSrc,
  imageClassName = '',
  slides,
  loopStories,
  eyebrow,
  title,
  titleFontSize = 'var(--heading-h2)',
  description,
  leadingIcon,
  trailingIcon,
  onClick,
  rowPadding = 'none',
  detailsAction,
  actions = [],
  showDivider,
  maxWidth,
  className = '',
  footer,
}: ExperienceCardProps) {
  const cardClasses = ['experience-card', className].filter(Boolean).join(' ');
  const cardStyle: CSSProperties | undefined = maxWidth
    ? ({ '--experience-card-max-width': maxWidth } as CSSProperties)
    : undefined;

  const hasActions = actions.length > 0;
  const shouldShowDivider = showDivider ?? hasActions;

  return (
    <article className={cardClasses} style={cardStyle}>
      <div className="experience-card__media">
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
          innerStroke={innerStroke}
          responsive={responsive}
          fallbackSrc={fallbackSrc}
          slides={slides}
          loopStories={loopStories}
          className={`experience-card__image ${imageClassName}`.trim()}
        />
      </div>

      <div className="experience-card__content">
        {eyebrow && (
          <span className="experience-card__eyebrow">{eyebrow}</span>
        )}

        <ListRow
          title={title}
          titleFontSize={titleFontSize}
          description={description}
          leadingIcon={leadingIcon}
          trailingIcon={trailingIcon}
          onClick={onClick}
          padding={rowPadding}
          gap="large"
        />
        {detailsAction?.href ? (
          <a
            href={detailsAction.href}
            onClick={detailsAction.onClick}
            className="experience-card__details-action"
            target={detailsAction.external ? '_blank' : undefined}
            rel={detailsAction.external ? 'noopener noreferrer' : undefined}
          >
            {detailsAction.label}
          </a>
        ) : detailsAction ? (
          <button
            type="button"
            onClick={detailsAction.onClick}
            className="experience-card__details-action"
          >
            {detailsAction.label}
          </button>
        ) : null}
      </div>

      {(shouldShowDivider || hasActions || footer) && (
        <div className="experience-card__footer">
          {shouldShowDivider && (
            <hr className="experience-card__divider" aria-hidden="true" />
          )}

          {hasActions && (
            <div className="experience-card__actions">
              {actions.map((action) => {
                const variantClass = `experience-card__action--${
                  action.variant ?? 'secondary'
                }`;

                if (action.href) {
                  return (
                    <a
                      key={action.label}
                      href={action.href}
                      onClick={action.onClick}
                      className={`experience-card__action ${variantClass}`}
                      target={action.external ? '_blank' : undefined}
                      rel={action.external ? 'noopener noreferrer' : undefined}
                    >
                      {action.label}
                    </a>
                  );
                }

                return (
                  <button
                    key={action.label}
                    type="button"
                    onClick={action.onClick}
                    className={`experience-card__action ${variantClass}`}
                  >
                    {action.label}
                  </button>
                );
              })}
            </div>
          )}

          {footer}
        </div>
      )}
    </article>
  );
}

export default ExperienceCard;