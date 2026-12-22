/**
 * LISHARO Motion Design System Tokens
 * Consistent timing and easing curves with sophisticated deceleration.
 */

export const MOTION_TIMING = {
  micro: 0.22, // 150-300ms
  component: 0.48, // 350-650ms
  editorial: 0.9, // 700-1200ms
  cinematic: 1.45, // 1200-2000ms
} as const;

export const MOTION_EASING = {
  editorial: [0.22, 1, 0.36, 1] as const,
  crisp: [0.16, 1, 0.3, 1] as const,
  gentle: [0.25, 0.46, 0.45, 0.94] as const,
  gsapEditorial: "power3.out",
  gsapCinematic: "power4.out",
} as const;

