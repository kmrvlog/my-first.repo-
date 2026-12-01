import type { FAQ, Location, Service, Testimonial } from "@/lib/types";
import { residential } from "@/content/services/residential";
import { commercial } from "@/content/services/commercial";
import { automotive } from "@/content/services/automotive";
import { locations } from "@/content/locations";

/**
 * Built-in content. WordPress content (Services / Locations post types)
 * replaces it automatically once published there.
 */

export const fallbackServices: Service[] = [residential, commercial, automotive];

export const fallbackLocations: Location[] = locations;

/** Add REAL customer reviews here (copy them from Google with permission). Empty = section hidden. */
export const fallbackTestimonials: Testimonial[] = [];

export const homeFaqs: FAQ[] = [
  {
    question: "How fast can a Denver locksmith get to me?",
    answer: `It depends on where you are and the time of day. Because we are based in Thornton, we reach north Denver suburbs fastest. When you call, we give you an honest arrival time before we set off.`,
  },
  {
    question: "Are you really open 24 hours a day?",
    answer: "Yes. We answer calls 24 hours a day, 7 days a week, including weekends and holidays. Lockouts never keep office hours, so neither do we.",
  },
  {
    question: "How much does a locksmith cost in Denver?",
    answer: "Prices depend on the job, the type of lock and the time of day. We always give you a clear quote on the phone before we drive out, so there are no surprises.",
  },
  {
    question: "Can you open my door without damaging it?",
    answer: "In most cases, yes. We use non-destructive entry methods first. If we ever need to drill a lock, we explain why and ask for your approval first.",
  },
  {
    question: "Can you make a car key if I lost all my keys?",
    answer: "Yes, for most vehicles. We use your VIN and proof of ownership to cut and program a new key on the spot, often for less than a dealership.",
  },
  {
    question: "What areas do you serve?",
    answer: "We serve Thornton, Denver, Northglenn, Westminster, Federal Heights, Commerce City, Brighton, Broomfield, Henderson, Arvada, Aurora, Lakewood, Wheat Ridge, Golden, Englewood, Littleton, Centennial, Erie, Lafayette, Louisville, Superior, Frederick, Firestone and Dacono, plus Denver neighborhoods such as Highland, LoDo, Capitol Hill and Cherry Creek.",
  },
];
