import { type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import './ListRow.css';

export interface ListRowProps {
  className?: string;
  title: string;
  description?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
  align?: 'start' | 'center';
  gap?: 'small' | 'medium' | 'large';
  cut?: boolean;
  marquee?: boolean;
  marqueeMaxWidthPx?: number;
  fontSizePx?: number;
  titleFontSize?: string;
  fontWeight?: number;
  letterSpacingPx?: number;
  padding?: 'none' | 'small' | 'medium' | 'large';
  fill?: boolean;
  textAlign?: 'left' | 'center' | 'right';
}

export function cutText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + '...';
}

/**
 * Stima manuale della larghezza in px di un testo su singola riga
 * in base a fontSize, fontWeight e letterSpacing.
 */
export function estimateTextWidthPx(
  text: string,
  fontSizePx = 12,
  fontWeight = 400,
  letterSpacingPx = 0,
): number {
  if (!text) return 0;

  const weightFactor = fontWeight >= 600 ? 0.57 : fontWeight >= 500 ? 0.55 : 0.53;
  const avgCharWidth = fontSizePx * weightFactor + letterSpacingPx;

  return text.length * avgCharWidth;
}

export function ListRow({
  className = '',
  title,
  description,
  leadingIcon,
  trailingIcon,
  onClick,
  disabled = false,
  active = false,
  align = 'start',
  gap = 'small',
  cut = false,
  marquee = false,
  marqueeMaxWidthPx = 260,
  fontSizePx = 12,
  titleFontSize,
  fontWeight = 400,
  letterSpacingPx = 0,
  padding = 'medium',
  fill = true,
  textAlign = 'left',
}: ListRowProps) {
  const isInteractive = Boolean(onClick) && !disabled;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!isInteractive) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick?.();
    }
  };

  const rowClasses = [
    'list-row',
    className,
    align === 'center' ? 'list-row--centered' : '',
    isInteractive ? 'list-row--interactive' : '',
    active ? 'list-row--active' : '',
    disabled ? 'list-row--disabled' : '',
    gap ? `list-row--gap-${gap}` : '',
    padding ? `list-row--padding-${padding}` : '',
    fill ? 'list-row--fill' : '',
    textAlign ? `list-row--text-align-${textAlign}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const titleStyle: CSSProperties | undefined = titleFontSize
    ? ({ '--list-row-title-size': titleFontSize } as CSSProperties)
    : undefined;

  const estimatedWidth = description
    ? estimateTextWidthPx(description, fontSizePx, fontWeight, letterSpacingPx)
    : 0;

  const overflowPx = Math.max(0, Math.ceil(estimatedWidth - marqueeMaxWidthPx));
  const shouldMarquee = Boolean(marquee && description && overflowPx > 0);

  const marqueeStyle = shouldMarquee
    ? ({ '--marquee-shift': `${overflowPx}px` } as CSSProperties)
    : undefined;

  return (
    <div
      className={rowClasses}
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      aria-disabled={disabled || undefined}
      aria-pressed={isInteractive && active ? true : undefined}
      onClick={isInteractive ? onClick : undefined}
      onKeyDown={isInteractive ? handleKeyDown : undefined}
    >
      {leadingIcon && <div className="list-row__leading">{leadingIcon}</div>}

      <div className="list-row__content">
        <p className="list-row__title" style={titleStyle}>
          {title}
        </p>
        {description && (
          <p
            className={`list-row__description ${
              shouldMarquee ? 'list-row__description--marquee' : ''
            }`}
          >
            {shouldMarquee ? (
              <span className="list-row__marquee-viewport">
                <span className="list-row__marquee-track" style={marqueeStyle}>
                  {description}
                </span>
              </span>
            ) : cut ? (
              cutText(description, 45)
            ) : (
              description
            )}
          </p>
        )}
      </div>

      {trailingIcon && <div className="list-row__trailing">{trailingIcon}</div>}
    </div>
  );
}

export default ListRow;
