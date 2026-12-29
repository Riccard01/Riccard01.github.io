import React, { useState } from "react";
import "./Faq.css";
import { getLocale, LOCALES } from '../utils/locale';

export default function Faq({ lang = 'en' }) {
  const locale = LOCALES[lang] || getLocale(lang);
  const fallback = LOCALES.en || getLocale('en');
  const faqData = Array.isArray(locale?.faq?.items) && locale.faq.items.length
    ? locale.faq.items
    : fallback.faq.items;
  const faqTitle = locale?.faq?.title || fallback.faq.title;
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="faq-inner">
        <h2 className="faq-title" id="faq-title">{faqTitle}</h2>
        <div className="faq-list">
          {faqData.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <details
                className="faq-item"
                key={item.id || item.question}
                open={isOpen}
              >
                <summary
                  onClick={(event) => {
                    event.preventDefault();
                    setActiveIndex((currentIndex) => (
                      currentIndex === index ? null : index
                    ));
                  }}
                >
                  {item.question}
                </summary>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}