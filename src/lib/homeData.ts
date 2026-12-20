import type {
    ContactSection,
    HeroSection,
    ServiceItem,
    StatItem,
    WhyChooseItem,
} from "../types/home";

/* Home page data */

export const hero: HeroSection = {
    headline: "Reliable Home Services in Ottawa, All in One Place.",
    description:
        "From moving and repairs to home improvements, organization, yard care, and seasonal upkeep, Eco-Home provides dependable service with a polished, professional finish.",
    badge: "Ottawa's all-in-one home service team",
    primaryAction: "Explore services",
    secondaryAction: "Request a quote",
};

export const services: ServiceItem[] = [
    {
        title: "Moving & Transition Support",
        description:
            "We support local residential and commercial office moves, including labour-only unloading when your transportation is arranged separately. Our team handles the heavy lifting and setup so you can focus on settling in.",
        offerings: [
            "Expert in large, medium, and small moves, both locally and long-distance",
            "Commercial office relocations and labour-only unloading",
            "Skilled moving labour for loading and unloading",
            "Reliable individual item transport",
            "Packing, unpacking, and organization services",
        ],
        priceEstimate: "From $120/hr",
        image: "/img/Moving.jpg",
        alt: "Moving labor and transition support",
        href: "/moving",
    },
    {
        title: "Interlock Installation & Paver Sealing",
        description:
            "Build patios, walkways and entrances with careful base preparation, or refresh existing pavers with cleaning, joint re-sanding and sealing.",
        offerings: [
            "Patios, walkways and front entrances",
            "Excavation and compacted base preparation",
            "Grading and drainage planning",
            "Interlock cleaning, re-sanding and paver sealing",
        ],
        priceEstimate: "From $25/sq. ft.",
        image: "/img/Interlock-Hero.png",
        alt: "Finished interlock paver driveway at a brick home",
        href: "/interlock",
    },
    {
        title: "Junk Removal & Property Clearing",
        description:
            "Premium junk removal and property-clearing services—removal, loading, transport, and responsible disposal handled end-to-end.",
        offerings: [
            "Single item removal from $149",
            "Essential clear-out from $229",
            "Half-truck clear-out from $549",
            "Add-ons such as mattresses, tires, appliances, and demolition",
        ],
        priceEstimate: "From $149",
        image: "/img/Junk.jpeg",
        alt: "Junk removal and property clearing",
        href: "/moving#junk-removal",
    },
    {
        title: "Item Delivery & Commercial Logistics",
        description:
            "Pickup, transportation, and delivery for residential and commercial items throughout Ottawa and surrounding areas.",
        offerings: [
            "Single item delivery from $150",
            "Small commercial delivery from $249",
            "Large commercial delivery from $599",
            "White-glove, room-of-choice, and after-hours delivery options",
        ],
        priceEstimate: "From $150",
        image: "/img/Delivery.jpg",
        alt: "Item delivery and commercial logistics",
        href: "/moving#delivery",
    },
    {
        title: "Cleaning Services",
        description:
            "Cleaning for homes, offices and commercial properties, including construction and post-construction cleanup. We review the space, scope and timing before quoting.",
        offerings: [
            "Residential cleaning requests",
            "Commercial office cleaning",
            "Commercial construction and post-construction cleaning",
            "Custom quotes based on site scope and schedule",
        ],
        priceEstimate: "Custom quote",
        image: "/img/Repairs2.jpg",
        alt: "Commercial renovation site before construction cleanup",
        href: "/cleaning",
    },
    {
        title: "Premium Painting Services",
        description:
            "Professional preparation, premium materials, and flawless finishes for residential and commercial properties.",
        offerings: [
            "Single room from $650",
            "Multi-room package from $2,750",
            "Full interior from $6,500",
            "Exterior, trim, cabinetry, and feature-wall upgrades available",
        ],
        priceEstimate: "From $650",
        image: "/img/Paint.jpeg",
        alt: "Premium painting services",
    },
    {
        title: "Handyman & Senior Home Assistance",
        description:
            "Straightforward minor home repairs and respectful senior home assistance at a clear hourly rate.",
        offerings: [
            "Minor repairs, adjustments and installations",
            "Everyday household and seasonal assistance for older adults",
            "Flexible 2-hour, half-day and full-day bookings",
        ],
        priceEstimate: "$95/hr · 2-hour minimum",
        image: "/img/Repairs.jpg",
        alt: "Home handyman repairs and assistance",
        href: "/handyman",
    },
    {
        title: "Home Improvement Projects",
        description:
            "Enhance your    living space with practical upgrades that add comfort and value.",
        offerings: [
            "Painting and touch-ups",
            "Minor renovations and upgrades",
            "Interior enhancements",
            "Execution of small projects",
        ],
        priceEstimate: "$120–$220/hr",
        image: "/img/Driveway.jpeg",
        alt: "Home improvement projects",
        imagePosition: "center 40%",
    },
    {
        title: "Seasonal Maintenance",
        description:
            "Stay ahead of the weather with services designed to protect your home year-round.",
        offerings: [
            "Snow removal and winter prep",
            "Seasonal property preparation and readiness",
            "Routine weeding, trimming, fertilizing, and soil care",
            "Pressure washing of driveways, decks, siding, patios, etc",
        ],
        priceEstimate: "$120–$200 per hour",
        image: "/img/Snow.jpeg",
        alt: "Seasonal maintenance and snow removal",
        imagePosition: "center center",
    },
    {
        title: "Sod Installation & Lawn Restoration",
        description:
            "Replace a dead or damaged lawn with careful turf removal, soil preparation, premium sod and practical aftercare guidance.",
        offerings: [
            "Old lawn removal and disposal",
            "Soil preparation, topsoil and leveling",
            "Premium Kentucky bluegrass sod installation",
            "Watering instructions and establishment follow-up",
        ],
        priceEstimate: "From $3.75/sq. ft.",
        image: "/img/LawnCare.jpeg",
        alt: "Freshly maintained green lawn",
        imagePosition: "center 48%",
        href: "/sod",
    },
    {
        title: "Driveway Sealing",
        description:
            "Refresh and protect asphalt with driveway cleaning, surface preparation and professional sealcoating.",
        offerings: [
            "Driveway condition and surface assessment",
            "Cleaning and preparation before sealcoating",
            "Asphalt sealer application for a refreshed finish",
            "Project-specific recommendations and aftercare guidance",
        ],
        priceEstimate: "Free project estimate",
        image: "/img/DrivewayLay.jpeg",
        alt: "Residential driveway prepared for sealing",
        imagePosition: "center 48%",
        href: "/driveway-sealing",
    },
    {
        title: "Fence Installation",
        description:
            "Install a fence that suits your property, privacy needs and style—from low-maintenance PVC to classic wood and chain-link.",
        offerings: [
            "PVC, chain-link and wood fence installation",
            "Aluminum, picket, privacy and semi-private options",
            "Gates, posts, layout planning and fence repairs",
        ],
        priceEstimate: "Free project estimate",
        image: "/img/DrivewayLay.jpeg",
        alt: "Residential property ready for a new fence",
        imagePosition: "center 42%",
        href: "/fence-installation",
    },
    {
        title: "Custom & Special Projects",
        description:
            "Have something unique in mind? We tailor our services to fit your specific needs.",
        offerings: [
            "One-off requests",
            "Multi-service projects",
            "Ongoing support arrangements",
        ],
        priceEstimate: "Estimates from $120 per hour",
        image: "/img/Interlock.jpeg",
        alt: "Custom and special projects",
        imagePosition: "center 42%",
    },
];

export const stats: StatItem[] = [
    { value: "10+", label: "Years of trusted local service" },
    { value: "300+", label: "Completed landscape and driveway projects" },
    { value: "Fast", label: "Responsive seasonal service" },
];

export const whyChoose: WhyChooseItem[] = [
    {
        title: "Reliable craftsmanship",
        description:
            "We use quality materials and professional techniques to ensure long-lasting results.",
    },
    {
        title: "Seasonal expertise",
        description:
            "From spring planting to winter snow clearing, we keep your property in top condition year-round.",
    },
    {
        title: "Clear communication",
        description:
            "We provide transparent estimates and keep you informed every step of the way.",
    },
];

export const contactSection: ContactSection = {
    heading: "Tell us what your property needs.",
    description:
        "Share the service, location, approximate size and timing. Photos and measurements help us prepare a more useful first response.",
    phone: "+1 (343) 314-0177",
    email: "info@ecohomeservices.ca",
    requestOptions: services.map((service) => service.title),
    imageA: "/img/Lawn.jpeg",
    imageB: "/img/Driveway.jpeg",
};
