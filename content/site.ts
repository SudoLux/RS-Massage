export type SiteRoute =
  | "/"
  | "/services"
  | "/about"
  | "/faqs-policies"
  | "/book";

export interface NavigationItem {
  label: string;
  href: SiteRoute;
  ariaLabel?: string;
}

export interface RouteSeo {
  title: string;
  description: string;
  path: SiteRoute;
}

export interface License {
  jurisdiction: "Oregon" | "California";
  credential: string;
  number: string;
  display: string;
}

export interface Credential {
  name: string;
  issuer?: string;
  type: "education" | "certification" | "membership";
}

export interface ContactDetails {
  email: string;
  emailHref: `mailto:${string}`;
  phoneDisplay: string;
  phoneHref: `tel:${string}`;
  phoneDigits: string;
  textMessagePreferred: boolean;
  responseNote: string;
}

export interface LocationDetails {
  venueName: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  countryCode: "US";
  displayAddress: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  mapTitle: string;
  parkingNote: string;
}

export interface AvailabilityWindow {
  day: "Sunday" | "Monday" | "Tuesday";
  shortDay: "Sun" | "Mon" | "Tue";
  opens: string;
  closes: string;
  display: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  href: string;
}

export interface SchedulerConfiguration {
  provider: "Acuity Scheduling";
  publicUrl: string;
  embedUrl: string;
  iframeTitle: string;
  loadingMessage: string;
  blockedMessage: string;
  noScriptMessage: string;
  fallbackLabel: string;
}

export interface ImageAsset {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  focalPoint?: string;
  mobileFocalPoint?: string;
}

export interface Service {
  id: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  description: string;
  techniques: readonly string[];
  emphasis: readonly string[];
  image: keyof SiteImages;
  individuallyBookable: boolean;
  educationalDetailRoute?: `/services/${string}`;
}

export interface SessionDuration {
  id: string;
  minutes: 60 | 75 | 90;
  durationLabel: string;
  price: number;
  currency: "USD";
  priceLabel: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface PracticePillar {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  initials: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: readonly string[];
  category: "Planning your visit" | "Policies" | "Rates & booking";
  relatedContent?: "sessionRates" | "location";
}

export interface FooterContent {
  tagline: string;
  legalLine: string;
  navigationLabel: string;
  contactLabel: string;
  bookingLabel: string;
}

export interface SiteImages {
  portrait: ImageAsset;
  heroPortrait: ImageAsset;
  studio: ImageAsset;
  treatment: ImageAsset;
  curtainLight: ImageAsset;
}

export interface SiteContent {
  business: {
    name: string;
    practitionerName: string;
    firstName: string;
    professionalTitle: string;
    descriptor: string;
    establishedYear: number;
    yearsPracticingLabel: string;
    licenses: readonly License[];
    credentials: readonly Credential[];
    contact: ContactDetails;
    location: LocationDetails;
    currentAvailability: readonly AvailabilityWindow[];
    socialLinks: readonly SocialLink[];
    scheduler: SchedulerConfiguration;
  };
  images: SiteImages;
  home: {
    hero: {
      eyebrow: string;
      headline: string;
      body: string;
      primaryActionLabel: string;
      secondaryActionLabel: string;
      trustMarker: string;
    };
    introduction: {
      eyebrow: string;
      title: string;
      body: string;
      actionLabel: string;
    };
    servicesPreview: {
      eyebrow: string;
      title: string;
      body: string;
      actionLabel: string;
    };
    sessions: {
      eyebrow: string;
      title: string;
      body: string;
      rateNote: string;
    };
    pillars: {
      eyebrow: string;
      title: string;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      previousLabel: string;
      nextLabel: string;
    };
    location: {
      eyebrow: string;
      title: string;
      body: string;
      contactActionLabel: string;
      bookingActionLabel: string;
    };
    finalCta: FinalCtaContent;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    introduction: string;
    bookingNote: string;
    approachTitle: string;
    approachBody: readonly string[];
    finalCta: FinalCtaContent;
  };
  services: readonly Service[];
  sessions: readonly SessionDuration[];
  pillars: readonly PracticePillar[];
  testimonials: readonly Testimonial[];
  aboutPage: {
    eyebrow: string;
    title: string;
    introduction: string;
    storyTitle: string;
    story: readonly string[];
    credentialsTitle: string;
    approachTitle: string;
    approachBody: string;
    finalCta: FinalCtaContent;
  };
  faqPage: {
    eyebrow: string;
    title: string;
    introduction: string;
    contactPrompt: string;
    contactActionLabel: string;
  };
  faqs: readonly FaqItem[];
  bookContactPage: {
    eyebrow: string;
    title: string;
    introduction: string;
    schedulerEyebrow: string;
    schedulerTitle: string;
    schedulerDescription: string;
    contactEyebrow: string;
    contactTitle: string;
    contactBody: string;
    hoursTitle: string;
    locationTitle: string;
    textPreferenceNote: string;
    paymentNote: string;
    mapEyebrow: string;
    mapTitle: string;
    mapDescription: string;
  };
  footer: FooterContent;
}

export interface FinalCtaContent {
  eyebrow: string;
  title: string;
  body: string;
  primaryActionLabel: string;
  secondaryActionLabel?: string;
}

const contact: ContactDetails = {
  email: "rsuen.mt@gmail.com",
  emailHref: "mailto:rsuen.mt@gmail.com",
  phoneDisplay: "(971) 245-2285",
  phoneHref: "tel:+19712452285",
  phoneDigits: "+19712452285",
  textMessagePreferred: true,
  responseNote:
    "Text messages are preferred to calls during appointment hours. Rachel will respond after her current session.",
};

const location: LocationDetails = {
  venueName: "Anytime Fitness",
  streetAddress: "8502B SW Terwilliger Blvd",
  addressLocality: "Portland",
  addressRegion: "OR",
  postalCode: "97219",
  countryCode: "US",
  displayAddress:
    "Anytime Fitness | 8502B SW Terwilliger Blvd, Portland, OR 97219",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=8502B%20SW%20Terwilliger%20Blvd%2C%20Portland%2C%20OR%2097219",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=8502B%20SW%20Terwilliger%20Blvd%2C%20Portland%2C%20OR%2097219&output=embed",
  mapTitle: "Map of Rachel Suen’s massage studio in Southwest Portland",
  parkingNote: "A parking lot is available on site.",
};

const socialLinks: readonly SocialLink[] = [
  {
    platform: "Instagram",
    label: "Rachel Suen on Instagram",
    href: "https://www.instagram.com/rachelsuen.lmt/",
  },
] as const;

const currentAvailability: readonly AvailabilityWindow[] = [
  {
    day: "Sunday",
    shortDay: "Sun",
    opens: "10:00",
    closes: "15:00",
    display: "10am–3pm",
  },
  {
    day: "Monday",
    shortDay: "Mon",
    opens: "10:00",
    closes: "15:00",
    display: "10am–3pm",
  },
  {
    day: "Tuesday",
    shortDay: "Tue",
    opens: "13:00",
    closes: "18:00",
    display: "1pm–6pm",
  },
] as const;

const sessions: readonly SessionDuration[] = [
  {
    id: "session-60",
    minutes: 60,
    durationLabel: "60 minutes",
    price: 120,
    currency: "USD",
    priceLabel: "$120",
    title: "Focused care",
    description:
      "A focused session for one or two priority areas, with time for a thoughtful intake and integrated bodywork.",
  },
  {
    id: "session-75",
    minutes: 75,
    durationLabel: "75 minutes",
    price: 135,
    currency: "USD",
    priceLabel: "$135",
    title: "Space to integrate",
    description:
      "Additional time to address key areas while allowing the session to unfold at an unhurried, grounded pace.",
    featured: true,
  },
  {
    id: "session-90",
    minutes: 90,
    durationLabel: "90 minutes",
    price: 155,
    currency: "USD",
    priceLabel: "$155",
    title: "Full-body reset",
    description:
      "A full-body session with room for focused therapeutic work, mobility, and deep relaxation.",
  },
] as const;

export const siteNavigation: readonly NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  {
    label: "FAQs & Policies",
    href: "/faqs-policies",
    ariaLabel: "Frequently asked questions and policies",
  },
  { label: "Book / Contact", href: "/book" },
] as const;

export const seoData = {
  canonicalBaseUrl:
    "https://rachel-suen-massage-portland.sudolux.chatgpt.site",
  defaultTitle: "Rachel Suen, LMT | Massage Therapy in Portland, Oregon",
  titleTemplate: "%s | Rachel Suen, LMT",
  defaultDescription:
    "Personalized integrative massage therapy in Portland, Oregon, with Rachel Suen, LMT.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Rachel Suen, LMT",
    image: "/og.png",
    imageAlt:
      "Rachel Suen, LMT — therapeutic massage, attuned to your whole self in Portland, Oregon",
  },
  routes: {
    "/": {
      title: "Personalized Massage Therapy in Portland, Oregon",
      description:
        "Grounded, personalized massage therapy with Rachel Suen, LMT, integrating therapeutic techniques, mobility work, and restorative care.",
      path: "/",
    },
    "/services": {
      title: "Massage Therapy Services",
      description:
        "Explore integrative therapeutic massage, clinical massage, and deep-tissue and mobility-focused work with Rachel Suen, LMT.",
      path: "/services",
    },
    "/about": {
      title: "About Rachel Suen, LMT",
      description:
        "Meet Portland massage therapist Rachel Suen and learn about her grounded approach, training, credentials, and practice philosophy.",
      path: "/about",
    },
    "/faqs-policies": {
      title: "Massage FAQs & Studio Policies",
      description:
        "Review session preparation, rates, arrival guidance, cancellation terms, and other policies for Rachel Suen’s Portland massage practice.",
      path: "/faqs-policies",
    },
    "/book": {
      title: "Book a Massage Session or Contact Rachel",
      description:
        "Schedule a massage session with Rachel Suen, LMT, or find current hours, contact details, and the Portland studio location.",
      path: "/book",
    },
  } satisfies Record<SiteRoute, RouteSeo>,
  localBusiness: {
    "@context": "https://schema.org",
    "@type": ["HealthAndBeautyBusiness", "LocalBusiness"],
    "@id":
      "https://rachel-suen-massage-portland.sudolux.chatgpt.site/#business",
    name: "Rachel Suen, LMT",
    url: "https://rachel-suen-massage-portland.sudolux.chatgpt.site",
    image:
      "https://rachel-suen-massage-portland.sudolux.chatgpt.site/images/rachel-suen.jpg",
    email: contact.email,
    telephone: contact.phoneDigits,
    priceRange: "$$",
    description:
      "Personalized integrative massage therapy in Portland, Oregon.",
    address: {
      "@type": "PostalAddress",
      streetAddress: location.streetAddress,
      addressLocality: location.addressLocality,
      addressRegion: location.addressRegion,
      postalCode: location.postalCode,
      addressCountry: location.countryCode,
    },
    areaServed: {
      "@type": "City",
      name: "Portland, Oregon",
    },
    sameAs: socialLinks.map((link) => link.href),
  },
} as const;

export const siteContent: SiteContent = {
  business: {
    name: "Rachel Suen, LMT",
    practitionerName: "Rachel Suen",
    firstName: "Rachel",
    professionalTitle: "Licensed Massage Therapist",
    descriptor: "Massage therapist in Portland, Oregon",
    establishedYear: 2018,
    yearsPracticingLabel: "Practicing massage therapy since 2018",
    licenses: [
      {
        jurisdiction: "Oregon",
        credential: "Licensed Massage Therapist",
        number: "28064",
        display: "OR LMT #28064",
      },
      {
        jurisdiction: "California",
        credential: "Certified Massage Therapist",
        number: "81132",
        display: "CA CMT #81132",
      },
    ],
    credentials: [
      {
        name: "Embody Lab Integrative Somatic Trauma Certificate",
        issuer: "Embody Lab",
        type: "certification",
      },
      {
        name: "American Massage Therapy Association (AMTA)",
        type: "membership",
      },
      {
        name: "Massage Therapy Certification",
        issuer: "National Holistic Institute, Emeryville",
        type: "education",
      },
      {
        name: "B.A. in Psychology",
        issuer: "California State University, East Bay",
        type: "education",
      },
      {
        name: "A.S. in Natural Sciences",
        issuer: "California State University, East Bay",
        type: "education",
      },
    ],
    contact,
    location,
    currentAvailability,
    socialLinks,
    scheduler: {
      provider: "Acuity Scheduling",
      publicUrl:
        "https://massagetherapywithrachel.as.me/schedule/2e517c53",
      embedUrl:
        "https://app.acuityscheduling.com/schedule.php?owner=36697330",
      iframeTitle: "Schedule a massage session with Rachel Suen",
      loadingMessage: "Loading Rachel’s appointment calendar…",
      blockedMessage:
        "The embedded calendar is taking longer than expected or may be blocked by your browser. You can continue securely in Acuity.",
      noScriptMessage:
        "JavaScript is unavailable, but Rachel’s Acuity scheduler can still be opened directly.",
      fallbackLabel: "Open Scheduler",
    },
  },
  images: {
    portrait: {
      src: "/images/rachel-suen.jpg",
      srcSet:
        "/images/rachel-suen-900.jpg 900w, /images/rachel-suen.jpg 1800w",
      alt: "Portrait of Rachel Suen, a licensed massage therapist in Portland",
      width: 1800,
      height: 1199,
      focalPoint: "31% 45%",
    },
    heroPortrait: {
      src: "/images/rachel-suen.jpg",
      srcSet:
        "/images/rachel-suen-900.jpg 900w, /images/rachel-suen.jpg 1800w",
      alt: "Portrait of Rachel Suen, a licensed massage therapist in Portland",
      width: 1800,
      height: 1199,
      focalPoint: "27% 45%",
      mobileFocalPoint: "29% 45%",
    },
    studio: {
      src: "/images/rs-meassage-image3.jpg",
      srcSet:
        "/images/rs-meassage-image3-900.jpg 900w, /images/rs-meassage-image3.jpg 1536w",
      alt: "Massage table and face cradle in Rachel Suen’s Portland treatment studio",
      width: 1536,
      height: 1024,
      focalPoint: "48% 55%",
      mobileFocalPoint: "52% 55%",
    },
    treatment: {
      src: "/images/rs-meassage-image6.jpg",
      srcSet:
        "/images/rs-meassage-image6-960.jpg 960w, /images/rs-meassage-image6.jpg 1683w",
      alt: "A therapist’s hand applying measured pressure to a client’s back during a massage",
      width: 1683,
      height: 935,
      focalPoint: "54% 54%",
      mobileFocalPoint: "58% 54%",
    },
    curtainLight: {
      src: "/images/curtain-light.webp",
      alt: "Soft daylight passing through a warm neutral curtain",
      width: 1408,
      height: 768,
      focalPoint: "50% 50%",
    },
  },
  home: {
    hero: {
      eyebrow: "Therapeutic massage · Portland, Oregon",
      headline: "Personalized care for the body you live in.",
      body:
        "Grounded, integrative massage that meets you where you are—whether you’re tending to persistent tension, supporting mobility, or making room to slow down.",
      primaryActionLabel: "Book a Session",
      secondaryActionLabel: "Explore Services",
      trustMarker: "Portland, Oregon · OR LMT #28064",
    },
    introduction: {
      eyebrow: "An integrated approach",
      title: "Clinical attention, human warmth.",
      body:
        "Rachel blends Eastern and Western perspectives with thoughtful communication, slow pacing, and responsive pressure. Every session is shaped around your goals, comfort, and lived experience in your body.",
      actionLabel: "Meet Rachel",
    },
    servicesPreview: {
      eyebrow: "Ways to work together",
      title: "Care that adapts to you.",
      body:
        "Appointments are booked by duration rather than modality. Rachel draws from an integrated set of techniques to create a session for your priorities that day.",
      actionLabel: "View All Services",
    },
    sessions: {
      eyebrow: "Session lengths",
      title: "Choose the time your body needs.",
      body:
        "Not sure where to begin? Sixty minutes works well for focused care; ninety minutes offers room for a full-body session. Seventy-five minutes sits comfortably between the two.",
      rateNote: "Rates current as of December 2025.",
    },
    pillars: {
      eyebrow: "Practice principles",
      title: "Care rooted in attention.",
    },
    testimonials: {
      eyebrow: "Client reflections",
      title: "In their own words.",
      previousLabel: "Show previous testimonial",
      nextLabel: "Show next testimonial",
    },
    location: {
      eyebrow: "The studio",
      title: "Therapeutic care in Southwest Portland.",
      body:
        "Rachel’s appointment-only studio is located inside Anytime Fitness on SW Terwilliger Boulevard, with on-site parking available.",
      contactActionLabel: "Contact Rachel",
      bookingActionLabel: "Book a Session",
    },
    finalCta: {
      eyebrow: "Make space for yourself",
      title: "A session shaped around what you need today.",
      body:
        "Choose your session length and Rachel will bring together the techniques, pacing, and pressure that best support your goals and comfort.",
      primaryActionLabel: "Book a Session",
      secondaryActionLabel: "Ask a Question",
    },
  },
  servicesPage: {
    eyebrow: "Services",
    title: "Thoughtful bodywork, composed for you.",
    introduction:
      "Every appointment begins with a conversation about your goals, health history, and how your body feels that day. From there, Rachel creates a personalized session that can be focused, restorative, or a blend of both.",
    bookingNote:
      "Sessions are booked by duration, not massage style. Techniques are selected collaboratively during your intake.",
    approachTitle: "What to expect from Rachel’s style",
    approachBody: [
      "Rachel works at an intentional, grounding pace so the body has time to anticipate and respond. Pressure is adjusted to your preferences and may be paired with trigger point therapy, myofascial work, joint mobility, or light stretching when appropriate.",
      "Communication is welcome throughout your session. You are encouraged to speak up about pressure, positioning, temperature, or anything else that affects your comfort. Your only job is to breathe and stay connected to what you notice.",
    ],
    finalCta: {
      eyebrow: "Ready when you are",
      title: "Start with the amount of time that feels right.",
      body:
        "Book a 60-, 75-, or 90-minute appointment. Your intake will help shape the session from there.",
      primaryActionLabel: "View Appointment Times",
      secondaryActionLabel: "Read FAQs",
    },
  },
  services: [
    {
      id: "integrative-therapeutic-massage",
      name: "Integrative Therapeutic Massage",
      eyebrow: "Whole-person care",
      shortDescription:
        "A customized session drawing from multiple massage traditions, responsive pressure, and thoughtful communication.",
      description:
        "Integrative therapeutic massage brings techniques together rather than treating them as isolated styles. Rachel listens to your goals and preferences, then may combine Swedish massage, myofascial release, trigger point work, deep-tissue techniques, and mobility support within one cohesive session.",
      techniques: [
        "Myofascial release",
        "Trigger point therapy",
        "Swedish massage",
        "Deep-tissue techniques",
      ],
      emphasis: ["Personalized pacing", "Body awareness", "Relaxation"],
      image: "treatment",
      individuallyBookable: false,
    },
    {
      id: "clinical-massage",
      name: "Clinical Massage",
      eyebrow: "Focused attention",
      shortDescription:
        "Targeted bodywork for a specific area of tension, discomfort, or movement concern.",
      description:
        "Clinical massage focuses the session on a clearly defined concern. Rachel uses the intake, observation, and ongoing feedback to direct appropriate hands-on techniques toward the areas that matter most to you, while keeping the experience collaborative and within the scope of massage therapy.",
      techniques: [
        "Focused soft-tissue work",
        "Trigger point therapy",
        "Myofascial techniques",
        "Joint mobilization",
      ],
      emphasis: ["Specific priorities", "Clear communication", "Comfort"],
      image: "portrait",
      individuallyBookable: false,
    },
    {
      id: "deep-tissue-mobility",
      name: "Deep Tissue & Mobility-Focused Work",
      eyebrow: "Strength and movement",
      shortDescription:
        "Slow, responsive pressure paired with stretching or mobility work when it supports your session goals.",
      description:
        "For clients who prefer firmer work or want to focus on movement, Rachel can incorporate deep-tissue techniques, sports massage, light stretching, and joint mobility. Intensity is adjusted to your preferences and your body’s response rather than treated as a fixed formula.",
      techniques: [
        "Integrated deep tissue",
        "Sports massage",
        "Light stretching",
        "Joint mobility",
      ],
      emphasis: ["Responsive pressure", "Mobility", "Slow pacing"],
      image: "curtainLight",
      individuallyBookable: false,
      educationalDetailRoute: "/services/integrative-deep-tissue",
    },
  ],
  sessions,
  pillars: [
    {
      id: "compassion",
      title: "Compassion",
      description:
        "A respectful, welcoming environment is foundational. Care begins with listening and making room for your physical and emotional comfort.",
    },
    {
      id: "therapeutic",
      title: "Therapeutic",
      description:
        "A considered mix of hands-on techniques supports the goals you name for tension, movement, recovery, or rest.",
    },
    {
      id: "intuition",
      title: "Intuition",
      description:
        "Rachel combines close observation with verbal and nonverbal feedback, adapting the session as your body responds.",
    },
    {
      id: "somatics",
      title: "Somatics",
      description:
        "Body-aware practice invites attention to sensation, breath, and choice, supporting a session that feels grounded and connected.",
    },
  ],
  testimonials: [
    {
      id: "ba-2022-07-22",
      quote:
        "Rachel is thorough, thoughtful, and very warm. She takes time to listen to you, and to your body to best assist with releasing tension, and bringing about a sense of relaxation and restoration! Each session with her is customized to your bodies specific need (at that time). She adjusts her pressure according to what your preference is. And even gives recommendations on stretches that can help/support you on your own time.\n\nRachel is one of the better masseuse I’ve worked with over the years, and I’d highly recommend her to be your Massage Therapist.",
      initials: "B.A.",
      date: "7/22/22",
    },
    {
      id: "jb-2023-06-22",
      quote:
        "Rachel is a master of her craft! I saw her for deep tissue & myofascial release to aid in the recovery of old injuries and to relieve stiffness in my neck, shoulders, and legs from strength training and scar tissue build up. I like my massages with firm pressure, and Rachel does a great job communicating pressure preferences with me & meeting those preferences. She does a lot of intervention work for me around my scar tissues to effectively break up adhesions and stored tension.\n\nI always leave her sessions feeling deeply relaxed in my body, mind, and nervous system. She has a very welcoming & comfortable energy to be around, and it's clear that she is very experienced in her craft and knows her way around the body's systems from the muscle & soft tissues, to the skeletal system, and even the subtle body (mental/emotional/spiritual).",
      initials: "J.B.",
      date: "6/22/23",
    },
    {
      id: "cc-2023-08-05",
      quote:
        "I highly recommend Rachel. I’ve seen a lot of massage therapists over the years and she’s one of the best! She’s very attuned and is listens well - to you and your body. She is clearly driven to do excellent work and it shows. She’s also very friendly and easy to schedule with.",
      initials: "C.C.",
      date: "8/5/23",
    },
  ],
  aboutPage: {
    eyebrow: "About Rachel",
    title: "Care shaped by curiosity, compassion, and connection.",
    introduction:
      "Rachel Suen is a licensed massage therapist in Portland, Oregon. She has practiced massage therapy since 2018, bringing a thoughtful, whole-person perspective to every session.",
    storyTitle: "A practice grounded in mind-body care",
    story: [
      "Rachel’s path began with studies in biochemistry and psychology before she discovered massage therapy. She earned an A.S. in Natural Sciences and a B.A. in Psychology from California State University, East Bay, then continued her training at the National Holistic Institute in Emeryville.",
      "Her work draws from integrated deep tissue, myofascial release, trigger point therapy, Swedish massage, sports massage, and somatic awareness. Rather than follow a preset sequence, Rachel listens closely and builds each session around the client in front of her.",
      "Rachel sees massage as a meeting point between Eastern and Western perspectives: practical, attentive care that makes space to slow down, reconnect, and notice what the body is communicating.",
    ],
    credentialsTitle: "Licenses, training & membership",
    approachTitle: "Centered around you",
    approachBody:
      "Open communication guides Rachel’s work. Together, you’ll establish priorities for the session, and Rachel will adjust technique, pace, positioning, and pressure with care and intention.",
    finalCta: {
      eyebrow: "Work with Rachel",
      title: "Come as you are. Start with a conversation.",
      body:
        "If you’re unsure which session length to choose or have a question about Rachel’s approach, reach out before booking.",
      primaryActionLabel: "Book a Session",
      secondaryActionLabel: "Contact Rachel",
    },
  },
  faqPage: {
    eyebrow: "FAQs & policies",
    title: "A clear, comfortable start.",
    introduction:
      "Find practical details about preparing for your massage, choosing a session length, arriving at the studio, and Rachel’s booking policies.",
    contactPrompt:
      "Still wondering about something? Rachel is happy to help before your appointment.",
    contactActionLabel: "Ask Rachel a Question",
  },
  faqs: [
    {
      id: "cancellation-policy",
      question: "What is the cancellation policy?",
      answer: [
        "A credit card is required to hold your appointment time. Because that time is reserved especially for you, please give at least 24 hours’ notice by call or text if you need to reschedule or cancel.",
        "Appointments cancelled with less than 24 hours’ notice and missed appointments are charged at the full session rate and are non-refundable.",
      ],
      category: "Policies",
    },
    {
      id: "first-massage",
      question: "What should I expect for my first massage?",
      answer: [
        "Rachel will guide you through what to expect. Before hands-on work begins, you’ll have time to discuss your goals, relevant health history, and how your body feels that day.",
        "Questions are always welcome. The session is collaborative, and you can share feedback or request changes at any point.",
      ],
      category: "Planning your visit",
    },
    {
      id: "arrival",
      question: "When should I arrive?",
      answer: [
        "Please arrive 5–10 minutes before your scheduled appointment so you have time to park, find the studio, use the restroom, and complete an intake form if needed. Your appointment time is the start of treatment, not your arrival time.",
        "If you arrive late, Rachel will accommodate where the schedule allows, but the session will still end at the originally scheduled time and the original appointment rate will apply.",
      ],
      category: "Planning your visit",
    },
    {
      id: "session-length",
      question: "How long of a session should I book?",
      answer: [
        "As a general guide, 60 minutes works well for focused bodywork on one or two priority areas. A 90-minute appointment provides time for focused work within a fuller-body session. The 75-minute option offers additional breathing room between the two.",
      ],
      category: "Rates & booking",
      relatedContent: "sessionRates",
    },
    {
      id: "rates",
      question: "What are your rates?",
      answer: [
        "Rates are based on session duration rather than massage style so the techniques can be tailored to your needs. Current rates are listed below and are current as of December 2025.",
      ],
      category: "Rates & booking",
      relatedContent: "sessionRates",
    },
    {
      id: "location",
      question: "Where are you located?",
      answer: [`The studio is inside ${location.displayAddress}.`],
      category: "Planning your visit",
      relatedContent: "location",
    },
    {
      id: "parking",
      question: "Is there parking nearby?",
      answer: [location.parkingNote],
      category: "Planning your visit",
    },
    {
      id: "what-to-wear",
      question: "What should I wear for my session?",
      answer: [
        "For the massage, you may undress to your level of comfort. You will be covered with a sheet and blanket, with professional draping adjusted to support modesty, warmth, and comfort throughout the session.",
      ],
      category: "Planning your visit",
    },
    {
      id: "massage-benefits",
      question: "What are the benefits of massage?",
      answer: [
        "People seek massage for many reasons, including relaxation, everyday muscular tension, stress support, body awareness, and greater ease of movement. Responses vary, and Rachel will discuss your goals without presenting massage as a substitute for medical care.",
      ],
      category: "Planning your visit",
    },
    {
      id: "insurance",
      question: "Do you accept insurance?",
      answer: ["Insurance is not accepted at this time."],
      category: "Rates & booking",
    },
    {
      id: "walk-ins",
      question: "Do you accept walk-in clients?",
      answer: [
        "The studio is appointment-only. Same-day appointments may be available; contact Rachel to ask about the current schedule.",
      ],
      category: "Rates & booking",
    },
    {
      id: "gratuity",
      question: "Is gratuity expected?",
      answer: [
        "Gratuity is not expected, though it is customary and appreciated. If you choose to leave a tip, 15–25% is customary. Rachel would rather regular massage feel sustainable than have gratuity add stress to your visit.",
        "Referrals, reviews, and cash payments that avoid card-processing fees are also meaningful ways to support the practice.",
      ],
      category: "Rates & booking",
    },
  ],
  bookContactPage: {
    eyebrow: "Book / Contact",
    title: "Your next session starts here.",
    introduction:
      "View current appointment times in Rachel’s secure Acuity calendar, or get in touch if you have a question before booking.",
    schedulerEyebrow: "Online scheduling",
    schedulerTitle: "Find a time that works for you.",
    schedulerDescription:
      "The calendar below is provided by Acuity Scheduling. If it does not load, use the Open Scheduler link to continue in a new tab.",
    contactEyebrow: "Contact Rachel",
    contactTitle: "Questions are welcome.",
    contactBody:
      "Reach out if you’d like help choosing a session length or want to talk through what to expect.",
    hoursTitle: "Current availability",
    locationTitle: "Studio location",
    textPreferenceNote: contact.responseNote,
    paymentNote:
      "This website does not collect or process payment information. Scheduling is handled through Acuity.",
    mapEyebrow: "Studio location",
    mapTitle: "Find the studio in Southwest Portland.",
    mapDescription:
      "Rachel’s appointment-only studio is inside Anytime Fitness on SW Terwilliger Boulevard. The public studio address is listed below, with on-site parking available.",
  },
  footer: {
    tagline: "Personalized therapeutic massage in Portland, Oregon.",
    legalLine: "Rachel Suen, LMT · OR LMT #28064",
    navigationLabel: "Explore",
    contactLabel: "Contact",
    bookingLabel: "Book a Session",
  },
};
