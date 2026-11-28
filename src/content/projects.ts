export interface Project {
  slug: string;
  name: string;
  title: string;
  category: string;
  projectType: string;
  status: string;
  locationFocus: string;
  summary: string;
  overview: string;
  implementedModules: string[];
  technologies: string[];
  verifiedFunctionality: string[];
  designDirection: {
    style: string;
    background: string;
    accent: string;
    typography: string;
    imagery: string;
  };
  notes: string[];
  screenshots: Array<{ src: string; alt: string }>;
  links: {
    github: string | null;
    liveDemo: string | null;
  };
}

export const projects: Project[] = [
  {
    slug: "initial-d",
    name: "INITIAL-D",
    title: "Race Track Discovery & Booking Platform",
    category: "Full-Stack Web Application",
    projectType: "MCA Mini Project",
    status: "Completed (core functionality implemented; UI refinements still pending)",
    locationFocus: "Kerala, India",
    summary:
      "A web-based platform for discovering racing circuits in Kerala and booking racing sessions.",
    overview:
      "INITIAL-D is a web-based platform that allows motorsport enthusiasts to discover racing circuits and book racing sessions. Users can browse racing tracks, view track details, create and cancel bookings, and review their booking history.",
    implementedModules: [
      "User registration and authentication",
      "User dashboard and profile",
      "Track discovery and track details",
      "Booking creation, cancellation and history",
      "Vendor module for managing tracks and bookings",
      "Admin module for vendor approvals and platform management",
      "Simulated Card/UPI payment flow",
    ],
    technologies: [
      "PHP (Procedural)",
      "MySQL",
      "MySQLi",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    verifiedFunctionality: [
      "Users can register, log in and access their dashboard.",
      "Users can browse tracks and create or cancel bookings.",
      "Booking history is persisted in MySQL.",
      "Vendor and admin management workflows are implemented.",
    ],
    designDirection: {
      style: "Dark motorsport-inspired interface",
      background: "Black background with subtle grid patterns",
      accent: "Orange accent colour",
      typography: "Elegant serif typography",
      imagery: "Racing photography",
    },
    notes: [
      "Core functionality is implemented; UI refinements remain pending, so the design direction describes intent rather than a finished visual sign-off.",
      "The Card/UPI payment flow is simulated and does not process real payments.",
      "The showcase images are AI-generated design concepts, not screenshots of the implemented application.",
    ],
    screenshots: [
      {
        src: "/images/projects/initial-d/INITIAL-D Dark Racing Dashboard Montage-2.png",
        alt: "AI-generated concept montage showing INITIAL-D login, dashboard, bookings, track details and admin screens",
      },
      {
        src: "/images/projects/initial-d/Initial-D Racing Booking Website Collage-3.png",
        alt: "AI-generated concept collage showing the INITIAL-D homepage, circuits, dashboard and booking screens",
      },
    ],
    links: {
      github: "https://github.com/vaisakh06/Project-D",
      liveDemo: null,
    },
  },
  {
    slug: "travelease",
    name: "TravelEase",
    title: "TravelEase — Android Travel Planning & Booking App",
    category: "Mobile Application",
    projectType: "Android Application",
    status: "Completed",
    locationFocus: "Not specified",
    summary:
      "An Android travel planning and booking app covering packages, vehicles, profiles, reviews, and provider/admin management.",
    overview:
      "TravelEase is an Android travel planning and booking application. Users can register and log in, browse and book travel packages, book vehicles, view booking history, manage their profile, and submit feedback and reviews. Vehicle providers can register, list and manage vehicles, and manage bookings. Administrators can manage users, providers, packages and feedback. The app also includes GPS/location and map-related functionality.",
    implementedModules: [
      "User registration and authentication",
      "Travel package and vehicle booking",
      "Booking history and profile management",
      "Feedback and reviews",
      "Provider module for vehicle listings and bookings",
      "Admin management of users, providers, packages and feedback",
      "GPS/location and map-related functionality",
    ],
    technologies: [
      "Java",
      "Android SDK",
      "Android Studio",
      "XML",
      "Gradle",
      "Volley",
      "Gson",
      "Google Maps/location utilities",
    ],
    verifiedFunctionality: [
      "Users can register, log in, browse packages/vehicles and manage bookings.",
      "Users can manage their profile and submit feedback.",
      "Providers can register, list vehicles and manage bookings.",
      "Admins can manage users, providers, packages and feedback.",
      "GPS/location and map-related functionality is included.",
    ],
    designDirection: {
      style: "Not specified",
      background: "Not specified",
      accent: "Not specified",
      typography: "Not specified",
      imagery: "Not specified",
    },
    notes: [
      "The Android application communicates with a separate server over HTTP requests. The server implementation is not included in this repository, so no backend technology is claimed.",
      "The showcase image is an AI-generated UI concept, not a screenshot of the implemented application.",
      "Location focus and design direction were not specified in the verified project information.",
    ],
    screenshots: [
      {
        src: "/images/projects/travelease/TravelEase App UI Showcase-2.png",
        alt: "AI-generated concept showing TravelEase login, home, travel packages and booking screens",
      },
    ],
    links: {
      github: "https://github.com/vaisakh06/TravelEase-App",
      liveDemo: null,
    },
  },
  {
    slug: "ads-venture",
    name: "Ads Venture",
    title: "Newspaper Advertisement Management System",
    category: "Full-Stack Web Application",
    projectType: "Academic Project",
    status: "Academic Prototype",
    locationFocus: "Not specified",
    summary:
      "A newspaper advertisement management platform connecting advertisers, newspaper companies and administrators through an online advertisement submission and management workflow.",
    overview:
      "Ads Venture is a newspaper advertisement management platform designed to connect advertisers, newspaper companies and administrators through an online advertisement submission and management workflow. Advertisers can browse newspaper advertisement packages, submit advertisements with creative assets and targeting information, and track request statuses. Newspaper companies can create advertisement packages and review incoming requests. Administrators can manage newspaper approvals, advertisement categories and platform feedback.",
    implementedModules: [
      "Admin: Newspaper approval, category creation, user listings, advertisement overview and feedback replies.",
      "Advertiser: Registration, browsing packages, advertisement submission, request tracking, feedback and payment notifications.",
      "Newspaper: Registration, advertisement package creation, incoming request management, rejection and payment requests.",
    ],
    technologies: [
      "PHP (Procedural)",
      "MySQL",
      "MySQLi",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
    ],
    verifiedFunctionality: [
      "Three-role authentication system.",
      "Database-driven advertisement workflows.",
      "Advertisement image uploads.",
      "Language and district targeting fields.",
      "Advertisement package management.",
      "Feedback and admin replies.",
      "Simulated payment notification and status update.",
    ],
    designDirection: {
      style: "Not specified",
      background: "Not specified",
      accent: "Not specified",
      typography: "Not specified",
      imagery: "Not specified",
    },
    notes: [
      "Payment is simulated; no real payment gateway is integrated.",
      "Advertisement acceptance currently contains a broken database update.",
      "User-side advertisement modification and cancellation are not implemented.",
      "The application requires security improvements, including password hashing, prepared statements, authorization checks and CSRF protection.",
      "Some request, feedback and payment queries have logical issues.",
      "The showcase image is AI-generated and illustrates a conceptual interface rather than the implemented application's actual UI.",
      "Location focus and design direction were not specified in the verified project information.",
    ],
    screenshots: [
      {
        src: "/images/projects/ads-venture/ads-venture-showcase.png",
        alt: "AI-generated visual concept of the Ads Venture advertisement management interface, not an actual application screenshot",
      },
    ],
    links: {
      github: null,
      liveDemo: null,
    },
  },
];
