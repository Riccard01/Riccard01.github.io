import { useEffect, useState, type CSSProperties } from 'react';
import './Image.css';

export type ImageVersion = 'cover' | 'card' | 'plain';
export type ImageAspectRatio = '16:9' | '9:16' | '1:1' | 'auto';
export type ImageRadius = 'none' | 'sm' | 'md' | 'lg' | 'full' | 'xl';
export type ImageSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type ImageShadow = 'none' | 'sm' | 'md' | 'lg';

export interface ImageProps {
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
  className?: string;
  fallbackSrc?: string;
}

const RATIO_CLASS: Record<ImageAspectRatio, string> = {
  '16:9': 'ui-image--ratio-16x9',
  '9:16': 'ui-image--ratio-9x16',
  '1:1': 'ui-image--ratio-1x1',
  auto: 'ui-image--ratio-auto',
};

const RADIUS_CLASS: Record<ImageRadius, string> = {
  none: 'ui-image--radius-none',
  sm: 'ui-image--radius-sm',
  md: 'ui-image--radius-md',
  lg: 'ui-image--radius-lg',
  xl: 'ui-image--radius-xl',
  full: 'ui-image--radius-full',
};

const VERSION_CLASS: Record<ImageVersion, string> = {
  cover: 'ui-image--version-cover',
  card: 'ui-image--version-card',
  plain: 'ui-image--version-plain',
};

const SIZE_CLASS: Record<ImageSize, string> = {
  sm: 'ui-image--size-sm',
  md: 'ui-image--size-md',
  lg: 'ui-image--size-lg',
  xl: 'ui-image--size-xl',
  full: 'ui-image--size-full',
};

const SHADOW_CLASS: Record<ImageShadow, string> = {
  none: 'ui-image--shadow-none',
  sm: 'ui-image--shadow-sm',
  md: 'ui-image--shadow-md',
  lg: 'ui-image--shadow-lg',
};

export function Image({
  src,
  srcSet,
  sizes,
  alt,
  version = 'cover',
  ratio = '1:1',
  radius = 'none',
  size = 'md',
  shadow = 'lg',
  responsive = true,
  className = '',
  fallbackSrc,
}: ImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  const classes = [
    'ui-image',
    VERSION_CLASS[version],
    RATIO_CLASS[ratio],
    RADIUS_CLASS[radius],
    SIZE_CLASS[size],
    SHADOW_CLASS[shadow],
    responsive ? 'ui-image--responsive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const imgStyle: CSSProperties | undefined = undefined;

  return (
    <div className={classes}>
      {currentSrc && !failed ? (
        <img
          src={currentSrc}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          style={imgStyle}
          className="ui-image__img"
          loading="lazy"
          decoding="async"
          onError={handleError}
        />
      ) : (
        <div className="ui-image__img" aria-hidden="true" />
      )}
    </div>
  );
}

export default Image;
