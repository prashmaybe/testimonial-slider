<script setup lang="ts">
import { ref } from 'vue';
import '../html/testimonial-slider.css';

interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatarUrl: string;
  featured?: boolean;
}

const props = withDefaults(defineProps<{ title?: string }>(), { title: 'Testimonials' });

const slides: TestimonialItem[][] = [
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

const activeSlide = ref(0);
const prev = () => (activeSlide.value = (activeSlide.value - 1 + slides.length) % slides.length);
const next = () => (activeSlide.value = (activeSlide.value + 1) % slides.length);
</script>

<template>
  <section class="carousel slide d-flex flex-column gap-2" aria-label="Customer testimonials">
    <header class="d-flex align-items-center justify-content-between gap-1">
      <h2 class="fs-2xl fw-bold mb-0">{{ props.title }}</h2>
      <div class="d-flex align-items-center gap-0.5">
        <button type="button" class="boodoo-testimonials__nav btn btn-outline-primary rounded-pill d-flex align-items-center justify-content-center p-0" aria-label="Previous testimonial" @click="prev">
          <i class="hi-arrow-left" aria-hidden="true"></i>
        </button>
        <button type="button" class="boodoo-testimonials__nav btn btn-primary rounded-pill d-flex align-items-center justify-content-center p-0" aria-label="Next testimonial" @click="next">
          <i class="hi-arrow-right" aria-hidden="true"></i>
        </button>
      </div>
    </header>

    <div class="carousel-inner">
      <div v-for="(group, slideIdx) in slides" :key="slideIdx" class="carousel-item" :class="{ active: slideIdx === activeSlide }">
        <div class="row g-1">
          <div v-for="item in group" :key="item.id" class="col-12 col-md-4">
            <article class="card rounded-4 border p-1 h-100" :class="{ 'border-primary shadow-sm': item.featured }">
              <div class="card-body d-flex flex-column gap-1 p-0.5">
                <div class="d-flex gap-0.5" :class="item.featured ? 'text-primary' : 'text-warning'" aria-label="5 out of 5 stars">
                  <i class="hi-star" aria-hidden="true"></i>
                  <i class="hi-star" aria-hidden="true"></i>
                  <i class="hi-star" aria-hidden="true"></i>
                  <i class="hi-star" aria-hidden="true"></i>
                  <i class="hi-star" aria-hidden="true"></i>
                </div>
                <p class="mb-0" :class="{ 'text-muted': !item.featured }"><span>{{ item.quote }}</span></p>
                <div class="d-flex align-items-center gap-1 pt-0.5">
                  <img :src="item.avatarUrl" :alt="item.name" class="boodoo-testimonials__avatar rounded-pill" />
                  <div>
                    <p class="fw-semibold fs-sm mb-0" :class="{ 'text-primary': item.featured }"><span>{{ item.name }}</span></p>
                    <p class="text-muted fs-xs mb-0"><span>{{ item.role }}</span></p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
