import React, { useState } from 'react';
import '../html/testimonial-slider.css';

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatarUrl: string;
  featured?: boolean;
}

export interface TestimonialSliderProps {
  title?: string;
  slides?: TestimonialItem[][];
  className?: string;
}

const DEFAULT_SLIDES: TestimonialItem[][] = [
  [
    { id: '1', quote: 'Pagedone is simply the best tool of investment in the market right now.', name: 'Emily Johnson', role: 'CEO', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80' },
    { id: '2', quote: "I was hesitant to try pagedone at first, but I'm so glad I did - it's exceeded all of my expectations.", name: 'Ethan Miller', role: 'Product Designer', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80', featured: true },
    { id: '3', quote: "Pagedone stands out as the most user-friendly and effective solution I've ever used.", name: 'Olivia Carter', role: 'Design Lead', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
  ],
  [
    { id: '4', quote: 'Clean tokens, fast builds, and zero lock-in across our web and mobile teams.', name: 'Noah Bennett', role: 'Staff Engineer', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
    { id: '5', quote: 'Our shipping speed doubled after switching to a single shared design system.', name: 'Maya Rivera', role: 'Creative Director', avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80', featured: true },
    { id: '6', quote: 'Dark mode and accessibility just work right out of the box.', name: 'Lucas Kim', role: 'Frontend Lead', avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80' },
  ],
  [
    { id: '7', quote: 'Best component kit we have used for rapid product prototyping.', name: 'Sophia Patel', role: 'VP Product', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80' },
    { id: '8', quote: 'Consistency across HTML, React, and Vue saved us weeks of QA.', name: 'Daniel Brooks', role: 'Engineering Manager', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80', featured: true },
    { id: '9', quote: 'Tiny footprint, crisp typography, and genuinely zero runtime bloat.', name: 'Liam Foster', role: 'Tech Lead', avatarUrl: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=120&q=80' },
  ],
];

export function TestimonialSlider({
  title = 'Testimonials',
  slides = DEFAULT_SLIDES,
  className = '',
}: TestimonialSliderProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const prev = () => setActiveSlide((s) => (s - 1 + slides.length) % slides.length);
  const next = () => setActiveSlide((s) => (s + 1) % slides.length);

  return (
    <section className={`carousel slide d-flex flex-column gap-2 ${className}`.trim()} aria-label="Customer testimonials">
      <header className="d-flex align-items-center justify-content-between gap-1">
        <h2 className="fs-2xl fw-bold mb-0">{title}</h2>
        <div className="d-flex align-items-center gap-0.5">
          <button type="button" className="boodoo-testimonials__nav btn btn-outline-primary rounded-pill d-flex align-items-center justify-content-center p-0" aria-label="Previous testimonial" onClick={prev}>
            <i className="hi-arrow-left" aria-hidden="true" />
          </button>
          <button type="button" className="boodoo-testimonials__nav btn btn-primary rounded-pill d-flex align-items-center justify-content-center p-0" aria-label="Next testimonial" onClick={next}>
            <i className="hi-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="carousel-inner">
        {slides.map((group, slideIdx) => (
          <div key={slideIdx} className={`carousel-item${slideIdx === activeSlide ? ' active' : ''}`}>
            <div className="row g-1">
              {group.map((item) => (
                <div key={item.id} className="col-12 col-md-4">
                  <article className={`card rounded-4 border p-1 h-100${item.featured ? ' border-primary shadow-sm' : ''}`}>
                    <div className="card-body d-flex flex-column gap-1 p-0.5">
                      <div className={`d-flex gap-0.5 ${item.featured ? 'text-primary' : 'text-warning'}`} aria-label="5 out of 5 stars">
                        <i className="hi-star" aria-hidden="true" />
                        <i className="hi-star" aria-hidden="true" />
                        <i className="hi-star" aria-hidden="true" />
                        <i className="hi-star" aria-hidden="true" />
                        <i className="hi-star" aria-hidden="true" />
                      </div>
                      <p className={`mb-0${item.featured ? '' : ' text-muted'}`}><span>{item.quote}</span></p>
                      <div className="d-flex align-items-center gap-1 pt-0.5">
                        <img src={item.avatarUrl} alt={item.name} className="boodoo-testimonials__avatar rounded-pill" />
                        <div>
                          <p className={`fw-semibold fs-sm mb-0${item.featured ? ' text-primary' : ''}`}><span>{item.name}</span></p>
                          <p className="text-muted fs-xs mb-0"><span>{item.role}</span></p>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TestimonialSlider;
