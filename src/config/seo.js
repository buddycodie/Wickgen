export const SITE_URL = "https://wickgen.com";
export const SITE_NAME = "WickGen";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const DEFAULT_OG_IMAGE_ALT =
  "WickGen — Engineering Digital Excellence across web, mobile, management systems, and SaaS platforms";

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "WickGen",
      legalName: "WICKGEN (Pvt) Ltd",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: DEFAULT_OG_IMAGE,
      email: "hello@wickgen.com",
      telephone: ["+94-77-734-4299", "+94-76-767-6693"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "63/A, Devi Road",
        addressLocality: "Kandy",
        addressCountry: "LK",
      },
      founder: {
        "@type": "Person",
        name: "Anjula Wickramaarachchi",
        jobTitle: "Founder & CEO",
      },
      sameAs: [
        "https://www.instagram.com/wickgenco",
        "https://x.com/teamwickgen",
        "https://www.linkedin.com/company/wickgen-cooperation/",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+94-77-734-4299",
          contactType: "customer service",
          email: "hello@wickgen.com",
          areaServed: "Worldwide",
          availableLanguage: ["English"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+94-76-767-6693",
          contactType: "sales",
          email: "hello@wickgen.com",
          areaServed: "Worldwide",
          availableLanguage: ["English"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "WickGen",
      description:
        "Software engineering and digital product studio building modern websites, mobile apps, business management systems, and SaaS platforms.",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-US",
    },
  ],
};

export const ROUTE_SEO = {
  "/": {
    title: "WickGen | Engineering Digital Excellence",
    description:
      "WickGen is a software engineering and digital product studio in Kandy, Sri Lanka. We craft modern responsive websites, mobile apps, business management systems, and scalable SaaS platforms.",
    keywords:
      "WickGen, software engineering studio, web development Sri Lanka, mobile app development, SaaS development, business management systems, FITGENCORE, WICKY AI",
    canonicalPath: "/",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumb: [{ name: "Home", path: "/" }],
  },
  "/services/web-development": {
    title: "Web Development | Responsive Modern Websites — WickGen",
    description:
      "Fast, responsive, modern websites crafted for desktop, tablet, and mobile screens. Partner with WickGen to build high-impact web experiences engineered for speed and clarity.",
    keywords:
      "web development, responsive web design, modern websites, custom web development, WickGen web development, Kandy Sri Lanka",
    canonicalPath: "/services/web-development",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Web Development", path: "/services/web-development" },
    ],
    service: {
      name: "Web Development",
      serviceType: "Custom Responsive Web Development",
      description:
        "Modern, fast, and responsive websites designed for seamless experiences across desktop, tablet, and mobile devices.",
    },
  },
  "/services/mobile-development": {
    title: "Mobile App Development | iOS & Android Apps — WickGen",
    description:
      "Fluid, intuitive iOS and Android mobile apps built for everyday use. WickGen designs and develops high-performance mobile experiences tailored to your brand and audience.",
    keywords:
      "mobile app development, iOS app development, Android app development, cross-platform apps, WickGen mobile apps",
    canonicalPath: "/services/mobile-development",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Mobile App Development", path: "/services/mobile-development" },
    ],
    service: {
      name: "Mobile App Development",
      serviceType: "iOS and Android Mobile Application Development",
      description:
        "Intuitive, high-performance iOS and Android mobile applications crafted with smooth gestures and modern UI.",
    },
  },
  "/services/admin-dashboards": {
    title: "Business Management Systems | Dashboards & Workflows — WickGen",
    description:
      "Real-time business management systems, executive dashboards, and automated operational workflows. Simplify daily operations and stay in control across every device.",
    keywords:
      "business management systems, admin dashboards, workflow automation, real-time analytics dashboards, ERP systems Sri Lanka, WickGen",
    canonicalPath: "/services/admin-dashboards",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Business Management Systems", path: "/services/admin-dashboards" },
    ],
    service: {
      name: "Business Management Systems",
      serviceType: "Enterprise Dashboard and Workflow Software Development",
      description:
        "Live operations dashboards, role-based team controls, and automated business workflows accessible from desktop and mobile.",
    },
  },
  "/services/saas-development": {
    title: "SaaS Product Development | Multi-Tenant Cloud Platforms — WickGen",
    description:
      "Launch and scale multi-tenant SaaS products from MVP to global reach. WickGen engineers dedicated workspaces, subscription billing, and resilient cloud software.",
    keywords:
      "SaaS product development, multi-tenant cloud platforms, subscription billing software, MVP development, WickGen SaaS",
    canonicalPath: "/services/saas-development",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "SaaS Product Development", path: "/services/saas-development" },
    ],
    service: {
      name: "SaaS Product Development",
      serviceType: "Multi-Tenant SaaS Cloud Engineering",
      description:
        "Multi-tenant cloud software with isolated organization workspaces, subscription billing, and scalable architecture.",
    },
  },
  "/fitgencore": {
    title: "FITGENCORE Ecosystem | Fitness Technology Platform — WickGen",
    description:
      "Discover FITGENCORE, WickGen's flagship fitness technology ecosystem unifying gym dashboards, mobile training apps, wearable telemetry, and WICKY AI.",
    keywords:
      "FITGENCORE, fitness technology platform, gym management software, WICKY AI, WickGen flagship product",
    canonicalPath: "/fitgencore",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "FITGENCORE Ecosystem", path: "/fitgencore" },
    ],
  },
  "/services/fitgencore": {
    title: "FITGENCORE Ecosystem | Fitness Technology Platform — WickGen",
    description:
      "Discover FITGENCORE, WickGen's flagship fitness technology ecosystem unifying gym dashboards, mobile training apps, wearable telemetry, and WICKY AI.",
    keywords:
      "FITGENCORE, fitness technology platform, gym management software, WICKY AI, WickGen flagship product",
    canonicalPath: "/fitgencore",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "FITGENCORE Ecosystem", path: "/fitgencore" },
    ],
  },
  "/about": {
    title: "About WickGen | Engineering Studio & Founder",
    description:
      "Meet WickGen — where wisdom meets innovation. Learn about our engineering principles, purpose, and founder Anjula Wickramaarachchi.",
    keywords:
      "About WickGen, Anjula Wickramaarachchi, software studio Kandy, Sri Lanka tech company, engineering excellence",
    canonicalPath: "/about",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ],
  },
  "/careers": {
    title: "Careers at WickGen | Join Our Remote Engineering Team",
    description:
      "Explore remote-first software engineering, mobile development, UI/UX design, and DevOps roles at WickGen. Build what comes next with us.",
    keywords:
      "WickGen careers, remote software jobs Sri Lanka, frontend developer jobs, full stack engineer, mobile developer, UI/UX designer",
    canonicalPath: "/careers",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Careers", path: "/careers" },
    ],
  },
  "/contact": {
    title: "Contact WickGen | Start Your Project",
    description:
      "Get in touch with WickGen in Kandy, Sri Lanka. Call +94 77 734 4299 or +94 76 767 6693, email hello@wickgen.com, or send a project inquiry online.",
    keywords:
      "contact WickGen, software agency Kandy, hire web developer Sri Lanka, start a software project",
    canonicalPath: "/contact",
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
  },
  "/privacy": {
    title: "Terms & Privacy Policy | WickGen",
    description:
      "Read WickGen's Terms of Service and Privacy Policy covering data handling, security practices, intellectual property, and client engagements.",
    keywords: "WickGen privacy policy, terms of service, data protection",
    canonicalPath: "/privacy",
    ogType: "website",
    robots: "index, follow",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Terms & Privacy", path: "/privacy" },
    ],
  },
};

export const NOT_FOUND_SEO = {
  title: "Page Not Found | WickGen",
  description: "The page you are looking for could not be found on WickGen.",
  keywords: "WickGen",
  canonicalPath: null,
  ogType: "website",
  robots: "noindex, follow",
  breadcrumb: [],
};
