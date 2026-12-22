/**
 * LISHARO Testimonials Configuration
 * IMPORTANT: Never fabricate testimonials.
 * Keep this array empty until genuine, client-approved testimonials are provided.
 * The homepage testimonial section automatically hides when this list is empty.
 */

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
}

export const TESTIMONIALS: TestimonialItem[] = [];
