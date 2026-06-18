export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  quote: string;
  image: string;
  treatment?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sneha Kapoor",
    rating: 5,
    quote:
      "The most gentle dental experience I've ever had. Dr. Sharma explained everything clearly and the results exceeded my expectations.",
    image: "/images/testimonials/patient-1.svg",
    treatment: "Smile Makeover",
  },
  {
    id: "2",
    name: "Arjun Desai",
    rating: 5,
    quote:
      "My kids actually look forward to their dental visits now. Dr. Ananya is amazing with children — patient, kind, and thorough.",
    image: "/images/testimonials/patient-2.svg",
    treatment: "Pediatric Care",
  },
  {
    id: "3",
    name: "Meera Iyer",
    rating: 5,
    quote:
      "Got my dental implants done here. The entire process was painless and the staff made me feel comfortable every step of the way.",
    image: "/images/testimonials/patient-3.svg",
    treatment: "Dental Implants",
  },
  {
    id: "4",
    name: "Rohan Malhotra",
    rating: 5,
    quote:
      "Transparent pricing, no hidden costs, and exceptional care. Karuna Dental Clinic is now our family's go-to for all dental needs.",
    image: "/images/testimonials/patient-4.svg",
    treatment: "General Dentistry",
  },
];

export interface GoogleReview {
  id: string;
  name: string;
  rating: number;
  snippet: string;
  date: string;
}

export const googleReviews: GoogleReview[] = [
  {
    id: "gr-1",
    name: "Kavita N.",
    rating: 5,
    snippet: "Best dental clinic in the area. Clean, modern, and the doctors are incredibly skilled and caring.",
    date: "2 weeks ago",
  },
  {
    id: "gr-2",
    name: "Amit S.",
    rating: 5,
    snippet: "Had a root canal done in one sitting. Zero pain during and after. Highly recommend Karuna Dental.",
    date: "1 month ago",
  },
  {
    id: "gr-3",
    name: "Divya R.",
    rating: 5,
    snippet: "Beautiful clinic with a spa-like atmosphere. My teeth whitening results are stunning!",
    date: "3 weeks ago",
  },
];
