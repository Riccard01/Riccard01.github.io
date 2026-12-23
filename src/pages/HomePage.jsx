import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './HomePage.css';
import ReviewCarousel from '../components/ReviewCarousel';
import Faq from '../components/Faq';
import { getLocale } from '../utils/locale';
import backgroundImg from '../assets/optimized/home-bg-1247.webp';
import backgroundImgSmall from '../assets/optimized/home-bg-800.webp';
import MoodCarousel from '../components/MoodCarousel';
import ExperienceCard from '../components/ExperienceCard/ExperienceCard';
import ExperienceCarousel from '../components/ExperienceCarousel/ExperienceCarousel';
import liguriaTraceSvg from '../assets/liguria-trace.svg'
import CustomerStories from '../components/CustomerStories';
function HomePage({ lang = 'en', setLang = () => {} }) {
  const dict = getLocale(lang);
  const titleLines = (dict.homepage.title || '').split('\n');

  useEffect(() => {
    document.body.classList.add('page-home');
    return () => { document.body.classList.remove('page-home'); };
  }, []);

  return (
    <>
      <Navbar lang={lang} setLang={setLang} />
      <section className="hero-section" id="about">
        <img
          src={backgroundImg}
          srcSet={`${backgroundImgSmall} 800w, ${backgroundImg} 1247w`}
          sizes="100vw"
          alt={dict.homepage.heroImageAlt || getLocale('en').homepage.heroImageAlt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={{
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.10)',
            zIndex: '-1'
          }}
        />
        <div className="app-content">
          <h1 className="main-title">
            {titleLines.length > 1
              ? <>{titleLines[0]}<br /> {titleLines[1]}</>
              : (titleLines[0] || '')}
          </h1>
          <div className="hero-subtitle">
            <p>{dict.homepage.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="experiences" id="experiences">
      <ExperienceCarousel lang={lang} ariaLabel={dict.experienceSection?.ariaLabel} />
        <img
          src={liguriaTraceSvg}
          alt=""
          aria-hidden="true"
          className="experiences__trace"
        />
      </section>

      <ReviewCarousel lang={lang} />

      <Faq lang={lang} />

      <Footer lang={lang} />
    </>
  );
}

export default HomePage;