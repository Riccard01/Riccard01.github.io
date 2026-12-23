import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Image } from './Image/Image';
import { ListRow } from './ListRow/ListRow';
import './ReviewCarousel.css';

const DEFAULT_REVIEWS = [
  {
    id: 'deedee',
    author: 'DeeDee',
    rating: 5,
    quote:
      'Ospitalità calorosa e grande professionalità durante il tour verso Portofino, con una cura autentica per i dettagli.',
  },
  {
    id: 'angelica',
    author: 'Angelica Cesarini',
    rating: 5,
    quote:
      'Esperienza di compleanno indimenticabile con la Sunset Gourmet: organizzazione impeccabile, comfort a bordo e formula trasparente.',
  },
  {
    id: 'b333',
    author: 'B 333',
    rating: 5,
    quote:
      'Tour pomeridiano e serale fantastico, ottimi spot per il bagno e un tavolo last-minute da Stella Maris al tramonto.',
  },
  {
    id: 'christina',
    author: 'Christina Speth',
    rating: 5,
    quote:
      'Un genuino spirito “dolce vita” tra storie del territorio, ritmo lento e una pioggia di stelle cadenti sul mare.',
  },
  {
    id: 'logan',
    author: 'Logan Hale',
    rating: 5,
    quote:
      'Itinerario su misura e attenzione straordinaria per l’accessibilità a bordo, così che tutti potessero godersi il Golfo.',
  },
  {
    id: 'linda',
    author: 'Linda',
    rating: 5,
    quote:
      'Flessibilità, Camogli, aperitivo ligure, snorkeling e foto al tramonto: un vero assaggio della “dolce vita”.',
  },
];

const STARS = [0, 1, 2, 3, 4];

function StarIcon({ filled = true }) {
  return (
    <svg className="reviews__star" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill={filled ? '#ff9d2e' : 'rgba(255, 157, 46, 0.22)'}
        d="M12 2.4l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.36l-5.87 3.08 1.12-6.53-4.74-4.62 6.56-.95L12 2.4z"
      />
    </svg>
  );
}

function ReviewStars({ rating = 5 }) {
  const safeRating = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <div
      className="reviews__item-stars"
      role="img"
      aria-label={`${safeRating} stelle su 5`}
    >
      {STARS.map((index) => (
        <StarIcon key={index} filled={index < safeRating} />
      ))}
    </div>
  );
}

export function ReviewCarousel({
  title = 'Chi è stato Leggero',
  ratingLabel = '5.0 su 5',
  reviews = DEFAULT_REVIEWS,
  googleReviewUrl = 'https://search.google.com/local/writereview',
  googleReviewLabel = 'Leggi o lascia una recensione su Google',
  autoScrollSpeed = 42,
  resumeDelay = 1200,
  className = '',
}) {
  const listRef = useRef(null);
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);
  const scrollPosRef = useRef(0);
  const loopWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const isProgrammaticScrollRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const dragRef = useRef({ active: false, pointerId: null, startX: 0, startScrollLeft: 0 });

  const hasLoop = reviews.length > 1;

  const renderedReviews = useMemo(
    () =>
      hasLoop
        ? [
            ...reviews.map((item) => ({ ...item, copy: 'a', isClone: false })),
            ...reviews.map((item) => ({ ...item, copy: 'b', isClone: true })),
          ]
        : reviews.map((item) => ({ ...item, copy: 'a', isClone: false })),
    [reviews, hasLoop]
  );

  const getLoopWidth = useCallback(() => loopWidthRef.current, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !hasLoop) {
      loopWidthRef.current = 0;
      return;
    }

    const updateLoopWidth = () => {
      const firstClone = track.querySelector('[data-copy="b"]');
      loopWidthRef.current = firstClone
        ? firstClone.offsetLeft - track.offsetLeft
        : track.scrollWidth / 2;
    };

    updateLoopWidth();
    const resizeObserver = new ResizeObserver(updateLoopWidth);
    resizeObserver.observe(track);

    return () => resizeObserver.disconnect();
  }, [hasLoop, renderedReviews]);

  const normalizeScrollLeft = useCallback(
    (list) => {
      if (!list || !hasLoop) return;
      const loopWidth = getLoopWidth();
      if (loopWidth <= 0) return;

      if (list.scrollLeft >= loopWidth) {
        isProgrammaticScrollRef.current = true;
        list.scrollLeft -= loopWidth;
        scrollPosRef.current = list.scrollLeft;
      } else if (list.scrollLeft < 0) {
        isProgrammaticScrollRef.current = true;
        list.scrollLeft += loopWidth;
        scrollPosRef.current = list.scrollLeft;
      }
    },
    [getLoopWidth, hasLoop]
  );

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const pauseAutoScroll = useCallback(
    (holdIndefinitely = false) => {
      clearResumeTimer();
      pausedRef.current = true;
      const list = listRef.current;
      if (list) scrollPosRef.current = list.scrollLeft;

      if (!holdIndefinitely) {
        resumeTimerRef.current = window.setTimeout(() => {
          const currentList = listRef.current;
          if (currentList) {
            normalizeScrollLeft(currentList);
            scrollPosRef.current = currentList.scrollLeft;
          }
          lastTimeRef.current = 0;
          pausedRef.current = false;
        }, resumeDelay);
      }
    },
    [clearResumeTimer, normalizeScrollLeft, resumeDelay]
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list || !hasLoop) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    scrollPosRef.current = list.scrollLeft;

    let isVisible = false;

    const tick = (now) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = now;

      const loopWidth = getLoopWidth();
      if (!pausedRef.current && !dragRef.current.active && loopWidth > 0) {
        scrollPosRef.current += autoScrollSpeed * dt;
        if (scrollPosRef.current >= loopWidth) {
          scrollPosRef.current %= loopWidth;
        }
        isProgrammaticScrollRef.current = true;
        list.scrollLeft = scrollPosRef.current;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    const stopAnimation = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = 0;
    };

    const startAnimation = () => {
      if (rafRef.current === null && isVisible && !document.hidden) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopAnimation();
      } else {
        startAnimation();
      }
    };

    const intersectionObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            startAnimation();
          } else {
            stopAnimation();
          }
        });

    if (intersectionObserver) {
      intersectionObserver.observe(list);
    } else {
      isVisible = true;
      startAnimation();
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopAnimation();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearResumeTimer();
    };
  }, [autoScrollSpeed, clearResumeTimer, getLoopWidth, hasLoop, reviews.length]);

  const handlePointerDown = (event) => {
    const list = listRef.current;
    if (!list) return;

    pauseAutoScroll(true);

    if (event.pointerType === 'mouse' && event.button === 0) {
      dragRef.current = {
        active: true,
        pointerId: event.pointerId,
        startX: event.clientX,
        startScrollLeft: list.scrollLeft,
      };
      list.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    const list = listRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId || !list) return;

    const dx = event.clientX - drag.startX;
    isProgrammaticScrollRef.current = true;
    list.scrollLeft = drag.startScrollLeft - dx;
    normalizeScrollLeft(list);
    scrollPosRef.current = list.scrollLeft;
  };

  const handlePointerEnd = (event) => {
    const list = listRef.current;
    const drag = dragRef.current;

    if (drag.active && drag.pointerId === event.pointerId && list?.hasPointerCapture?.(event.pointerId)) {
      list.releasePointerCapture(event.pointerId);
    }

    dragRef.current = { active: false, pointerId: null, startX: 0, startScrollLeft: 0 };
    pauseAutoScroll(false);
  };

  const handleScroll = () => {
    const list = listRef.current;
    if (!list) return;

    if (isProgrammaticScrollRef.current) {
      isProgrammaticScrollRef.current = false;
      return;
    }

    normalizeScrollLeft(list);
    scrollPosRef.current = list.scrollLeft;
    pauseAutoScroll(false);
  };

  const handleWheel = () => {
    pauseAutoScroll(false);
  };

  return (
    <section className={`reviews ${className}`.trim()}>
      <div className="reviews__inner">
        <div className="reviews__header">
          <div className="reviews__stars" role="img" aria-label={ratingLabel}>
            {STARS.map((index) => (
              <StarIcon key={index} />
            ))}
          </div>

          <h2 className="reviews__title">{title}</h2>
        </div>

        <div
          ref={listRef}
          className="reviews__list"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onTouchStart={() => pauseAutoScroll(true)}
          onTouchEnd={() => pauseAutoScroll(false)}
          onTouchCancel={() => pauseAutoScroll(false)}
          onWheel={handleWheel}
          onScroll={handleScroll}
        >
          <div ref={trackRef} className="reviews__track">
            {renderedReviews.map((item) => (
              <article
                key={`${item.copy}-${item.id}`}
                className="reviews__item"
                data-copy={item.copy}
                aria-hidden={item.isClone ? 'true' : undefined}
              >
                <div className="reviews__item-head">
                  <ReviewStars rating={item.rating ?? 5} />
                </div>

                <div className="reviews__top">
                  {item.avatarSrc && (
                    <span className="reviews__avatar-box">
                      <Image
                        src={item.avatarSrc}
                        alt={item.avatarAlt || item.author}
                        version="avatar"
                        ratio="1:1"
                        radius="full"
                        size="sm"
                        shadow="none"
                      />
                    </span>
                  )}

                  <ListRow
                    className="reviews__row"
                    title={item.author}
                    description={`“${item.quote}”`}
                    padding="none"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        {googleReviewUrl && (
          <div className="reviews__footer-cta">
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="reviews__cta-link"
            >
              {googleReviewLabel}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default ReviewCarousel;