import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import './Image.css';

export type ImageVersion = 'cover' | 'card' | 'plain' | 'avatar' | 'stories';
export type ImageAspectRatio = '16:9' | '19:13' | '9:16' | '1:1' | 'auto';
export type ImageRadius = 'none' | 'sm' | 'md' | 'lg' | 'full' | 'xl';
export type ImageSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type ImageShadow = 'none' | 'sm' | 'md' | 'lg' | 'drop';

export interface StorySlide {
  src: string;
  alt?: string;
}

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
  innerStroke?: boolean;
  responsive?: boolean;
  className?: string;
  fallbackSrc?: string;
  slides?: StorySlide[];
  loopStories?: boolean;
  storyDuration?: number;
  autoAdvanceStories?: boolean;
}

const RATIO_CLASS: Record<ImageAspectRatio, string> = {
  '16:9': 'ui-image--ratio-16x9',
  '19:13': 'ui-image--ratio-19x13',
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
  avatar: 'ui-image--version-avatar',
  stories: 'ui-image--version-stories',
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
  drop: 'ui-image--shadow-drop',
};

const TAP_MOVE_THRESHOLD = 8;
const DEFAULT_STORY_DURATION = 4000;

export function Image({
  src,
  srcSet,
  sizes,
  alt,
  version = 'cover',
  ratio = '1:1',
  radius = 'none',
  size = 'md',
  shadow = 'sm',
  innerStroke = false,
  responsive = true,
  className = '',
  fallbackSrc,
  slides,
  loopStories = false,
  storyDuration = DEFAULT_STORY_DURATION,
  autoAdvanceStories = true,
}: ImageProps) {
  const isStories = version === 'stories';
  const storyItems: StorySlide[] =
    slides && slides.length > 0 ? slides : src ? [{ src, alt }] : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(
    isStories ? storyItems[0]?.src : src
  );
  const [failed, setFailed] = useState(false);

  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [src, slides, isStories]);

  const resolvedTargetSrc = isStories
    ? storyItems[activeIndex]?.src
    : src;

  const resolvedTargetAlt = isStories
    ? storyItems[activeIndex]?.alt || alt
    : alt;

  useEffect(() => {
    setCurrentSrc(resolvedTargetSrc);
    setFailed(false);
  }, [resolvedTargetSrc]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  const goPrev = () => {
    if (storyItems.length <= 1) return;
    setActiveIndex((prev) => {
      if (prev > 0) return prev - 1;
      return loopStories ? storyItems.length - 1 : 0;
    });
  };

  const goNext = () => {
    if (storyItems.length <= 1) return;
    setActiveIndex((prev) => {
      if (prev < storyItems.length - 1) return prev + 1;
      return loopStories ? 0 : prev;
    });
  };

  const canAdvanceAutomatically =
    isStories &&
    autoAdvanceStories &&
    storyItems.length > 1 &&
    (loopStories || activeIndex < storyItems.length - 1);

  useEffect(() => {
    if (!canAdvanceAutomatically) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => {
        if (prev < storyItems.length - 1) return prev + 1;
        return loopStories ? 0 : prev;
      });
    }, storyDuration);

    return () => window.clearTimeout(timer);
  }, [
    canAdvanceAutomatically,
    activeIndex,
    storyDuration,
    storyItems.length,
    loopStories,
  ]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!isStories || storyItems.length <= 1) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isStories || storyItems.length <= 1 || !pointerStartRef.current) return;

    const dx = Math.abs(e.clientX - pointerStartRef.current.x);
    const dy = Math.abs(e.clientY - pointerStartRef.current.y);
    pointerStartRef.current = null;

    if (dx > TAP_MOVE_THRESHOLD || dy > TAP_MOVE_THRESHOLD) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const midpoint = rect.width / 2;

    if (clickX < midpoint) {
      goPrev();
    } else {
      goNext();
    }
  };

  const resolvedRadius: ImageRadius =
    version === 'avatar' && radius === 'none' ? 'full' : radius;

  const classes = [
    'ui-image',
    VERSION_CLASS[version],
    RATIO_CLASS[ratio],
    RADIUS_CLASS[resolvedRadius],
    SIZE_CLASS[size],
    SHADOW_CLASS[shadow],
    innerStroke ? 'ui-image--inner-stroke' : '',
    responsive ? 'ui-image--responsive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const imgStyle: CSSProperties | undefined = undefined;
  const barStyle = {
    '--story-duration': `${storyDuration}ms`,
  } as CSSProperties;

  return (
    <div
      className={classes}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {isStories && storyItems.length > 1 && (
        <div className="ui-image__story-bars" aria-hidden="true">
          {storyItems.map((slide, idx) => {
            const isDone = idx < activeIndex;
            const isActive = idx === activeIndex;

            return (
              <span
                key={`${slide.src}-${idx}`}
                style={barStyle}
                className={`ui-image__story-bar ${
                  isDone ? 'is-done' : ''
                } ${
                  isActive && canAdvanceAutomatically ? 'is-animating' : ''
                } ${
                  isActive && !canAdvanceAutomatically ? 'is-active' : ''
                }`.trim()}
              />
            );
          })}
        </div>
      )}

      {currentSrc && !failed ? (
        <img
          src={currentSrc}
          srcSet={!isStories ? srcSet : undefined}
          sizes={!isStories ? sizes : undefined}
          alt={resolvedTargetAlt}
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