import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight, FiFileText } from 'react-icons/fi';
import './CaseStudyModal.css';

const CaseStudyModal = ({ study, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setCurrentSlide(0);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setCurrentSlide((prev) => Math.min(prev + 1, study.slides.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  const slide = study.slides[currentSlide];
  const isFirst = currentSlide === 0;
  const isLast = currentSlide === study.slides.length - 1;

  return (
    <AnimatePresence>
      <motion.div
        className="deck-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={study.deckTitle}
      >
        <motion.div
          className="deck-modal-shell"
          initial={{ opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 18 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="deck-modal-header" style={{ backgroundColor: study.brandBg }}>
            <div className="deck-header-info">
              <span className="deck-category-pill">
                <FiFileText />
                {study.category}
              </span>
              <h3 className="deck-header-title">{study.deckTitle}</h3>
            </div>

            <div className="deck-header-actions">
              <span className="deck-page-counter">
                Page {slide.page} of {study.totalPages}
              </span>
              <button
                type="button"
                className="deck-close-btn"
                onClick={onClose}
                aria-label="Close case study viewer"
              >
                <FiX />
              </button>
            </div>
          </div>

          {/* Slide Body */}
          <div className="deck-slide-body">
            <div className="deck-slide-meta">
              <span
                className="deck-slide-badge"
                style={{ backgroundColor: `${study.accentColor}15`, color: study.accentColor }}
              >
                Slide {slide.page}
              </span>
              <h4 className="deck-slide-heading">{slide.heading}</h4>
              {slide.subheading && <p className="deck-slide-subheading">{slide.subheading}</p>}
            </div>

            <ul className="deck-slide-highlights">
              {slide.highlights.map((item, idx) => (
                <li key={idx} className="deck-highlight-item">
                  <span
                    className="deck-highlight-dot"
                    style={{ backgroundColor: study.accentColor }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {slide.callout && (
              <div
                className="deck-slide-callout"
                style={{ borderLeftColor: study.accentColor }}
              >
                {slide.callout}
              </div>
            )}
          </div>

          {/* Footer Controls */}
          <div className="deck-modal-footer">
            <button
              type="button"
              className="deck-nav-btn"
              onClick={() => setCurrentSlide((prev) => Math.max(prev - 1, 0))}
              disabled={isFirst}
            >
              <FiChevronLeft />
              Previous
            </button>

            <div className="deck-dots" aria-label="Slide navigation">
              {study.slides.map((s, idx) => (
                <button
                  key={s.page}
                  type="button"
                  className={`deck-dot ${idx === currentSlide ? 'active' : ''}`}
                  style={idx === currentSlide ? { backgroundColor: study.accentColor } : undefined}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to page ${s.page}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="deck-nav-btn deck-nav-btn-primary"
              style={!isLast ? { backgroundColor: study.accentColor } : undefined}
              onClick={() => setCurrentSlide((prev) => Math.min(prev + 1, study.slides.length - 1))}
              disabled={isLast}
            >
              Next
              <FiChevronRight />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CaseStudyModal;
