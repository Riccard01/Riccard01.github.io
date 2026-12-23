import { getLocale } from '../../utils/locale';
import ExperienceCarousel from '../ExperienceCarousel/ExperienceCarousel';
import './RelatedExperiences.css';

const CARD_ID_BY_EXPERIENCE_ID: Record<string, string> = {
  '0': 'compleanno',
  '1': 'aperitivo',
  '4': 'romantic-punta-chiappa',
  '5': 'romantic-san-fruttuoso',
};

interface RelatedExperiencesProps {
  lang: string;
  experienceId: string;
}

export default function RelatedExperiences({
  lang,
  experienceId,
}: RelatedExperiencesProps) {
  const locale = getLocale(lang);
  const fallbackLocale = getLocale('en');
  const ariaLabel = locale.experienceSection?.ariaLabel
    || fallbackLocale.experienceSection.ariaLabel;
  const excludedCardId = CARD_ID_BY_EXPERIENCE_ID[experienceId];

  return (
    <section className="related-experiences">
      <ExperienceCarousel
        lang={lang}
        ariaLabel={ariaLabel}
        excludeIds={excludedCardId ? [excludedCardId] : []}
        className="experience-carousel--white-stroke"
      />
    </section>
  );
}
