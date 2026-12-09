export const BUSINESS = {
  name: "Solace View Homes",
  tagline: "A Premier Residential & Rehabilitation Facility",
  status: "Opening Soon",
  address: "3443 Hospital Rd. Saginaw MI 48603",
  phone: "344 532 2352",
  phoneAlt: "(248) 510-8832",
  email: "info@solaceview.com",
  mission:
    "Solace View Homes offers exceptional services in a comfortable home-like setting. Our goal is to provide personalized, one-on-one care to ensure that our patients receive the support they need to regain their independence, reduce disability, and enhance their quality of life.",
} as const;

// Solace View Homes only has two real photos on file: the building/entrance
// sign and the interior common room. Every image slot reuses one of those two
// rather than falling back to generic stock "doctor" photography.
export const IMAGES = {
  exterior: "/images/facility-exterior.webp",
  interior: "/images/facility-interior.webp",
  heroBg: "/images/facility-exterior.webp",
  facilityBg: "/images/facility-interior.webp",
  logo: "/images/logo.png",
} as const;

export const SECTION_IDS = ["home", "care", "facility", "contact"] as const;

export const featureBars = [
  "24 Hour Skilled Nursing",
  "Comprehensive Rehabilitation",
  "Highly Skilled Professionals",
];

export const services = [
  { name: "Short-term\nCare", num: "01", active: true },
  { name: "Long-term\nCare", num: "02", active: false },
  { name: "Personalized\nCare", num: "03", active: false },
  { name: "Comprehensive\nRehab", num: null, active: false },
];

export const amenities = [
  "Private rooms",
  "Private bathroom and shower",
  "Nutritional meals prepared on-site",
  "Huge patio and large yard",
  "Basic cable service",
  "Internet",
  "Comfortable furniture",
  "Family involvement encouraged",
];

export const insurance = [
  "Auto Insurance",
  "Worker's Comp",
  "Private Insurance",
];

export const getInvolved = [
  "Join Our Team",
  "Become a Volunteer",
  "Give a Donation",
];
