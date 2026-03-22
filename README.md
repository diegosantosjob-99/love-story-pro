# Diego & Ana | Love Story

Single-page experience built with React, Vite, GSAP and Storybook. The project focuses on a cinematic scrolling narrative, responsive layout behavior and component-level visual checks.

## Scripts

- `npm run dev`: starts the Vite app locally.
- `npm run build`: generates the production build.
- `npm run lint`: runs ESLint over the app, config and Storybook files.
- `npm run storybook`: opens Storybook for isolated component review.
- `npm run build-storybook`: builds the Storybook static bundle.
- `npm exec vitest run`: runs Storybook-powered browser tests.

## Project Notes

- Smooth scrolling is handled with `lenis`.
- Scroll-based animation is powered by `gsap` + `ScrollTrigger`.
- Visual regression coverage now comes from real app stories instead of template examples.
