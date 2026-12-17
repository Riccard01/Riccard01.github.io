import { Image } from './Image/Image';
import { ListRow } from './ListRow/ListRow';
import './ReviewCarousel.css';

const DEFAULT_REVIEWS = [
  {
    id: 'florence',
    author: 'Florence Kalle',
    quote:
      'The private boat tour with Riccardo was just absolutely wonderful and for us definitely unique! He’s super friendly, funny, and gave the tour that “dolce vita” vibe.',
    reviewUrl: 'https://search.google.com/local/writereview',
  },
  {
    id: 'logan',
    author: 'Logan Hale',
    quote:
      'Splendida giornata sul Mar Ligure con Riccardo. Acqua limpida, ritmo rilassato e aperitivo al tramonto indimenticabile.',
    reviewUrl: 'https://search.google.com/local/writereview',
  },
  {
    id: 'linda',
    author: 'Linda',
    quote:
      'We were able to explore the beautiful village of Camogli at our own rhythm, swim in warm waters, and end the day watching the sunset.',
    reviewUrl: 'https://search.google.com/local/writereview',
  },
];

export function ReviewCarousel({
  title = 'Chi è stato Leggero',
  reviews = DEFAULT_REVIEWS,
  googleReviewUrl = 'https://search.google.com/local/writereview',
  googleReviewLabel = 'Leggi o lascia una recensione su Google',
  className = '',
}) {
  return (
    <section className={`reviews ${className}`.trim()}>
      <div className="reviews__inner">
        <h2 className="reviews__title">{title}</h2>

        <div className="reviews__list">
          {reviews.map((item) => (
            <article key={item.id} className="reviews__item">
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

              {(item.reviewUrl || googleReviewUrl) && (
                <a
                  href={item.reviewUrl || googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reviews__link"
                >
                  Google Review
                </a>
              )}
            </article>
          ))}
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
