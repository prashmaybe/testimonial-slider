# testimonial-slider

Responsive **Testimonial Slider** organism built for the [Boodoo Component Registry](https://boodooframework.com/registry/) using native Boodoo components, `var(--boodoo-*)` tokens, and `haticons`.

## Installation

```bash
npx create-boodoo add testimonial-slider
npx create-boodoo add testimonial-slider --stack react
npx create-boodoo add testimonial-slider --stack vue
npx create-boodoo add testimonial-slider --stack react-native
```

## Included Stacks

- `html/testimonial-slider.html` + `html/testimonial-slider.css` — Complete HTML document with Boodoo CDN links, minimal custom CSS, and `haticons`
- `js/testimonial-slider.js` — Zero-dependency script with prev/next cycling and click-to-highlight active card
- `react/TestimonialSlider.tsx` — Typed React component
- `vue/TestimonialSlider.vue` — Vue 3 `<script setup lang="ts">` component
- `react-native/TestimonialSlider.tsx` — React Native component using `StyleSheet.create`
- `preview/index.html` — Standalone live preview
