import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiMapPin, FiHeart, FiCompass } from 'react-icons/fi';
import './Works.css';

import voosImg from '../assets/project_voos_1776359260540.avif';
import placeverImg from '../assets/project_placever_1776359311873.avif';
import { pdfCaseStudies } from '../data/caseStudyDecks';

const existingProjects = [
  {
    id: 'voos-cinema',
    title: "Voo's Cinema",
    category: 'UI/UX',
    desc: 'Ultimate american mobile ticketing app for a seamless movie experience at offline cinemas. All in one place.',
    location: 'USA',
    link: '#/project/voos-cinema',
    img: voosImg
  },
  {
    id: 'placever',
    title: 'Placever',
    category: 'UI/UX',
    desc: 'Tourist and navigation mobile app, which helps people who are walking around the city to discover local places and sights.',
    location: 'EU',
    link: '#/project/placever',
    img: placeverImg
  }
];

const allProjects = [
  ...existingProjects,
  ...pdfCaseStudies.map((study) => ({
    id: study.id,
    title: study.title,
    category: study.category,
    desc: study.desc,
    isPdf: true,
    pdfUrl: study.pdfUrl,
    totalPages: study.totalPages
  }))
];

const renderProjectPreview = (project) => {
  if (project.img) {
    return (
      <div className="project-image">
        <img src={project.img} alt={project.title} />
      </div>
    );
  }

  if (project.id === 'expedia-ai-trip-planner') {
    return (
      <div className="project-preview-mockup preview-expedia">
        <div className="preview-phone-bar">
          <span>Expedia</span>
          <span className="preview-pill-tag">UI/UX</span>
        </div>
        <div className="preview-expedia-card">
          <div className="preview-icon-circle expedia-icon">
            <FiCompass />
          </div>
          <h4>Plan a new escape with AI ✨</h4>
          <p>Personalized itinerary builder &amp; dynamic trip customization</p>
        </div>
        <div className="preview-mini-chips">
          <span>Family</span>
          <span>Budget</span>
          <span>3-Day Plan</span>
        </div>
      </div>
    );
  }

  if (project.id === 'hinge-match-assistant') {
    return (
      <div className="project-preview-mockup preview-hinge">
        <div className="preview-phone-bar">
          <span>Hinge</span>
          <span className="preview-pill-tag">PM Case</span>
        </div>
        <div className="preview-hinge-card">
          <div className="preview-icon-circle hinge-icon">
            <FiHeart />
          </div>
          <h4>Meet &lsquo;Dobby&rsquo;</h4>
          <p>Match Score 8.5 • BERT Similarity &amp; Prompt Assistant</p>
        </div>
        <div className="preview-mini-metrics">
          <div>
            <strong>4.2 ↑</strong>
            <span>Target Rating</span>
          </div>
          <div>
            <strong>22.5</strong>
            <span>Priority Score</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview-mockup preview-ola">
      <div className="preview-phone-bar">
        <span>OLA Maps</span>
        <span className="preview-pill-tag">PM Case</span>
      </div>
      <div className="preview-ola-card">
        <div className="preview-icon-circle ola-icon">
          <FiMapPin />
        </div>
        <h4>Interactive Map &amp; AR Live View</h4>
        <p>Category search along your ride route</p>
      </div>
      <div className="preview-mini-metrics">
        <div>
          <strong>92.57</strong>
          <span>RICE Score</span>
        </div>
        <div>
          <strong>3 Phases</strong>
          <span>Search UX</span>
        </div>
      </div>
    </div>
  );
};

const Works = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? allProjects
      : allProjects.filter((project) => project.category === activeFilter);

  return (
    <section id="works" className="works-section">
      <div className="container">
        <div className="works-header-row">
          <motion.p
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="section-subtext"
          >
            What I'm proud of :
          </motion.p>

          <div className="works-filter-tabs" role="tablist" aria-label="Filter works by category">
            {['All', 'UI/UX', 'Product Management'].map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab}
                className={`works-filter-tab ${activeFilter === tab ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-list">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50, filter: 'blur(10px)', scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="project-card pill-card"
            >
              <div className="project-content">
                <span
                  className={`project-category-badge ${
                    project.category === 'Product Management' ? 'badge-pm' : 'badge-ux'
                  }`}
                >
                  {project.category}
                </span>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc text-muted">{project.desc}</p>

                {project.isPdf ? (
                  <a
                    href={project.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-pdf-btn"
                  >
                    <FiFileText />
                    <span>View PDF ({project.totalPages} pages)</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                ) : (
                  <a href={project.link} className="project-link">
                    View full UX case
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                )}
              </div>

              {renderProjectPreview(project)}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
