"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { HomeHeader } from "./HomeHeader";
import { googleBusinessProfileUrl } from "../lib/siteLinks";
import { useQuoteCart } from "../lib/quoteCart";
import styles from "../app/moving/moving.module.css";

type CrewPackage = {
  rank: string;
  name: string;
  badge?: string;
  description: string;
  rates: [number, number, number];
};

const crewPackages: CrewPackage[] = [
  {
    rank: "Rank 1",
    name: "Maple Rookies",
    description:
      "Straightforward, no-frills moving support for customers who need reliable loading, transportation and unloading.",
    rates: [120, 180, 240],
  },
  {
    rank: "Rank 2",
    name: "Maple Pros",
    badge: "Best Value",
    description:
      "Trained professionals with furniture assembly, packing support and skilled handling included in the service level.",
    rates: [145, 205, 265],
  },
  {
    rank: "Rank 3",
    name: "Maple All-Stars",
    description:
      "Top-performing movers with unpacking, minor furniture repair options and complete home setup support.",
    rates: [190, 250, 310],
  },
  {
    rank: "Rank 4",
    name: "Maple League",
    description:
      "White-glove moving support for luxury handling, detailed placement and the highest level of service.",
    rates: [260, 320, 380],
  },
];

const truckOptions = [
  { size: "15 ft", price: 150 },
  { size: "20 ft", price: 200 },
  { size: "26 ft", price: 250 },
];

const quoteServices = [
  "Moving",
  "Item delivery & logistics",
  "Junk removal & property clearing",
  "Combined moving, delivery & junk removal",
] as const;

const deliveryOptions = [
  { name: "Chair, small desk or single flat-pack item", price: "From $150", startingPrice: 150 },
  { name: "Mattress or box spring", price: "From $150", startingPrice: 150 },
  { name: "Sofa or loveseat", price: "From $175", startingPrice: 175 },
  { name: "Dresser or standard cabinet", price: "From $175", startingPrice: 175 },
  {
    name: "Washer, dryer, stove or standard refrigerator",
    price: "From $200 per appliance",
    startingPrice: 200,
  },
  { name: "Dining table and up to four chairs", price: "From $225", startingPrice: 225 },
  { name: "Sectional sofa (up to three sections)", price: "From $250", startingPrice: 250 },
  { name: "Treadmill or elliptical", price: "From $275", startingPrice: 275 },
  { name: "Two to three standard furniture items", price: "From $250", startingPrice: 250 },
  { name: "White-glove delivery", price: "Custom quote", startingPrice: null },
  { name: "Small commercial delivery", price: "From $249", startingPrice: 249 },
  { name: "Standard commercial delivery", price: "Custom quote", startingPrice: null },
  { name: "Large commercial delivery", price: "From $599", startingPrice: 599 },
  { name: "Commercial project delivery", price: "Custom quote", startingPrice: null },
];

const deliveryInclusions = [
  "Furniture and household-item delivery",
  "Retail and marketplace pickups",
  "Commercial item transport",
  "Loading and unloading",
  "Placement at destination",
  "Multi-stop delivery options",
];

const junkRemovalPackages = [
  {
    name: "Single item removal",
    price: "From $149",
    description: "Pickup and responsible disposal of an eligible item.",
  },
  {
    name: "Essential clear-out",
    price: "From $229",
    description: "A practical option for a small group of unwanted items.",
  },
  {
    name: "Half-truck clear-out",
    price: "From $549",
    description: "More room for furniture, household contents and debris.",
  },
];

type HandlingOption = {
  id: string;
  category: string;
  name: string;
  priceLabel: string;
  minPrice: number | null;
  maxPrice: number | null;
  note?: string;
};

const applianceOptions: HandlingOption[] = [
  {
    id: "single-door-refrigerator",
    category: "Appliances",
    name: "Standard single-door refrigerator",
    priceLabel: "From $50",
    minPrice: 50,
    maxPrice: null,
  },
  {
    id: "large-refrigerator",
    category: "Appliances",
    name: "Large French-door or side-by-side refrigerator",
    priceLabel: "$85–$125",
    minPrice: 85,
    maxPrice: 125,
  },
  {
    id: "compact-refrigerator-freezer",
    category: "Appliances",
    name: "Compact refrigerator or small freezer",
    priceLabel: "$0–$35",
    minPrice: 0,
    maxPrice: 35,
    note: "Manageable units may be included in regular hourly labour.",
  },
  {
    id: "upright-chest-freezer",
    category: "Appliances",
    name: "Large upright or chest freezer",
    priceLabel: "$50–$85",
    minPrice: 50,
    maxPrice: 85,
  },
  {
    id: "front-load-washer",
    category: "Appliances",
    name: "Front-load washing machine",
    priceLabel: "$65–$85",
    minPrice: 65,
    maxPrice: 85,
  },
  {
    id: "top-load-washer",
    category: "Appliances",
    name: "Top-load washing machine",
    priceLabel: "$50–$65",
    minPrice: 50,
    maxPrice: 65,
  },
  {
    id: "standard-dryer",
    category: "Appliances",
    name: "Standard dryer",
    priceLabel: "$35–$50",
    minPrice: 35,
    maxPrice: 50,
  },
  {
    id: "washer-dryer-pair",
    category: "Appliances",
    name: "Washer-and-dryer pair",
    priceLabel: "$100–$125 per pair",
    minPrice: 100,
    maxPrice: 125,
    note:
      "Each pair covers one washer and one dryer and replaces their individual handling fees. Select separate units only for additional appliances.",
  },
  {
    id: "stacked-laundry-centre",
    category: "Appliances",
    name: "Stacked laundry centre",
    priceLabel: "$100–$150",
    minPrice: 100,
    maxPrice: 150,
  },
  {
    id: "standard-range",
    category: "Appliances",
    name: "Standard stove or range",
    priceLabel: "$50–$75",
    minPrice: 50,
    maxPrice: 75,
  },
  {
    id: "oversized-range",
    category: "Appliances",
    name: "Oversized professional range",
    priceLabel: "Custom quote",
    minPrice: null,
    maxPrice: null,
  },
  {
    id: "dishwasher",
    category: "Appliances",
    name: "Dishwasher",
    priceLabel: "$35–$50",
    minPrice: 35,
    maxPrice: 50,
    note: "Already disconnected and removed from cabinetry.",
  },
];

const additionalHandlingOptions: HandlingOption[] = [
  {
    id: "treadmill",
    category: "Fitness Equipment",
    name: "Treadmill",
    priceLabel: "$75–$125",
    minPrice: 75,
    maxPrice: 125,
    note: "Disassembly and reassembly are assessed separately.",
  },
  {
    id: "elliptical-exercise-bike",
    category: "Fitness Equipment",
    name: "Elliptical or heavy exercise bike",
    priceLabel: "$50–$100",
    minPrice: 50,
    maxPrice: 100,
    note: "Disassembly and reassembly are assessed separately.",
  },
  {
    id: "home-gym-weight-machine",
    category: "Fitness Equipment",
    name: "Home gym or weight machine",
    priceLabel: "$150–$300",
    minPrice: 150,
    maxPrice: 300,
    note: "Disassembly and reassembly are assessed separately.",
  },
  {
    id: "heavy-wood-cabinet",
    category: "Heavy Furniture & Safes",
    name: "Exceptionally heavy solid-wood cabinet or armoire",
    priceLabel: "$50–$100",
    minPrice: 50,
    maxPrice: 100,
  },
  {
    id: "stone-tabletop",
    category: "Heavy Furniture & Safes",
    name: "Marble, granite or stone tabletop",
    priceLabel: "$100–$200",
    minPrice: 100,
    maxPrice: 200,
  },
  {
    id: "powered-reclining-sofa",
    category: "Heavy Furniture & Safes",
    name: "Large powered reclining sofa requiring special handling",
    priceLabel: "$50–$100",
    minPrice: 50,
    maxPrice: 100,
  },
  {
    id: "safe-150-300",
    category: "Heavy Furniture & Safes",
    name: "Safe weighing approximately 150–300 lb",
    priceLabel: "$100–$175",
    minPrice: 100,
    maxPrice: 175,
  },
  {
    id: "safe-over-300",
    category: "Heavy Furniture & Safes",
    name: "Safe over 300 lb",
    priceLabel: "Custom quote",
    minPrice: null,
    maxPrice: null,
  },
  {
    id: "small-upright-piano",
    category: "Specialty Items",
    name: "Small upright piano",
    priceLabel: "$150–$200",
    minPrice: 150,
    maxPrice: 200,
    note:
      "Subject to assessment, crew capability and suitable equipment; availability must be confirmed.",
  },
  {
    id: "large-upright-piano",
    category: "Specialty Items",
    name: "Large upright piano",
    priceLabel: "$250–$350",
    minPrice: 250,
    maxPrice: 350,
    note:
      "Subject to assessment, crew capability and suitable equipment; availability must be confirmed.",
  },
  {
    id: "grand-piano",
    category: "Specialty Items",
    name: "Baby grand or grand piano",
    priceLabel: "Specialist assessment and custom quote",
    minPrice: null,
    maxPrice: null,
  },
  {
    id: "pool-table",
    category: "Specialty Items",
    name: "Pool table",
    priceLabel: "Custom quote",
    minPrice: null,
    maxPrice: null,
  },
  {
    id: "hot-tub",
    category: "Specialty Items",
    name: "Hot tub",
    priceLabel: "Custom quote",
    minPrice: null,
    maxPrice: null,
  },
  {
    id: "commercial-appliance",
    category: "Specialty Items",
    name: "Commercial appliances",
    priceLabel: "Custom quote",
    minPrice: null,
    maxPrice: null,
  },
  {
    id: "large-aquarium",
    category: "Specialty Items",
    name: "Large aquarium",
    priceLabel: "Custom quote",
    minPrice: null,
    maxPrice: null,
  },
];

const handlingOptions = [...applianceOptions, ...additionalHandlingOptions];

const handlingCategories = [
  {
    title: "Appliances",
    note:
      "A washer-and-dryer pair price covers one of each and replaces individual handling fees. Select separate units only for additional appliances.",
  },
  {
    title: "Fitness Equipment",
    note: "Disassembly and reassembly are assessed separately.",
  },
  {
    title: "Heavy Furniture & Safes",
    note:
      "Ordinary couches, beds, dressers and dining furniture are generally handled within the regular hourly moving rate. Special fees apply only when additional handling is required.",
  },
  {
    title: "Specialty Items",
    note:
      "Specialty services are subject to assessment, crew capability and suitable equipment. Availability and handling requirements must be confirmed before booking.",
  },
];

const specialtyPricing = [
  {
    title: "Appliances",
    items: applianceOptions.map((item) => [
      item.name,
      item.note ? `${item.priceLabel}; ${item.note}` : item.priceLabel,
    ]),
  },
  {
    title: "Fitness Equipment",
    items: [
      ["Treadmill", "$75–$125"],
      ["Elliptical or heavy exercise bike", "$50–$100"],
      ["Home gym or weight machine", "$150–$300"],
    ],
    note: "Disassembly and reassembly are assessed separately.",
  },
  {
    title: "Heavy Furniture & Safes",
    items: [
      ["Exceptionally heavy solid-wood cabinet or armoire", "$50–$100"],
      ["Marble, granite or stone tabletop", "$100–$200"],
      ["Large powered reclining sofa requiring special handling", "$50–$100"],
      ["Safe weighing approximately 150–300 lb", "$100–$175"],
      ["Safe over 300 lb", "Custom quote"],
    ],
    note:
      "Ordinary couches, beds, dressers and dining furniture are generally handled within the regular hourly moving rate. Special fees apply only when additional handling is required.",
  },
  {
    title: "Specialty Items",
    items: [
      ["Small upright piano", "$150–$200"],
      ["Large upright piano", "$250–$350"],
      ["Baby grand or grand piano", "Specialist assessment and custom quote"],
      ["Pool table", "Custom quote"],
      ["Hot tub", "Custom quote"],
      ["Commercial appliances", "Custom quote"],
      ["Large aquarium", "Custom quote"],
    ],
    note:
      "Specialty services are subject to assessment, crew capability and suitable equipment. Availability and handling requirements must be confirmed before booking.",
  },
];

const pricingPrinciples = [
  "One handling surcharge per item covers pickup and delivery combined.",
  "Regular hourly moving labour and quoted truck/travel charges apply separately.",
  "Appliance, oversized-item and weight fees are not stacked for the same handling requirement.",
  "Bundle pricing replaces individual handling fees.",
  "Straightforward ground-floor or suitable elevator access is assumed.",
  "Standalone appliance deliveries receive a complete quote covering labour, transport, access and handling.",
  "Final fees are confirmed in writing before booking.",
];

const preparationChecklist = [
  "Appliances must be empty, disconnected, drained or defrosted as appropriate.",
  "Prepare washing machines according to the manufacturer’s transport instructions.",
  "Plumbing, gas and electrical disconnection or reconnection are not included.",
  "Provide the item’s make/model, estimated weight, dimensions and photos.",
  "Include photos of stairs, landings, doorways and access at both addresses.",
];

const includedServices = [
  "Residential and commercial moving",
  "Apartment, condo and house moves",
  "Furniture wrapping and protection",
  "Assembly and disassembly",
  "Loading, unloading and placement",
  "Packing and unpacking options",
  "Residential and commercial item delivery",
  "Junk removal and property clear-outs",
];

const movingSteps = [
  {
    title: "Plan",
    description: "We confirm addresses, access, parking, inventory and timing.",
  },
  {
    title: "Protect",
    description: "Furniture is wrapped and the move path is prepared.",
  },
  {
    title: "Move",
    description: "Your crew loads, transports and unloads with care.",
  },
  {
    title: "Set up",
    description:
      "Items are placed where requested and furniture can be reassembled.",
  },
];

const movingQuestions = [
  {
    question: "What does the hourly rate include?",
    answer:
      "The starting rate covers two movers. The truck fee and special requirements are confirmed in your quote.",
  },
  {
    question: "Can you help with packing?",
    answer:
      "Yes. Packing, unpacking and moving-supply coordination can be added.",
  },
  {
    question: "Do you move specialty items?",
    answer:
      "Tell us about specialty items so we can assess the request, crew capability and suitable equipment before confirming whether it can be accommodated.",
  },
  {
    question: "Can I combine moving, delivery and junk removal?",
    answer:
      "Yes. Tell us which services you need, the items involved and the property access at each location. We will confirm availability and provide a written quote for the combined scope.",
  },
];

const currency = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});

export function MovingServicePage() {
  const { addProject } = useQuoteCart();
  const [selectedPackage, setSelectedPackage] = useState<string>(
    crewPackages[0].name,
  );
  const [selectedService, setSelectedService] =
    useState<(typeof quoteServices)[number]>(quoteServices[0]);
  const [selectedQuoteOption, setSelectedQuoteOption] = useState("");
  const [deliveryOption, setDeliveryOption] = useState(deliveryOptions[0].name);
  const [deliveryAccess, setDeliveryAccess] = useState("Standard access");
  const [deliveryEstimateCalculated, setDeliveryEstimateCalculated] =
    useState(false);
  const [moverCount, setMoverCount] = useState("2");
  const [truckSize, setTruckSize] = useState(truckOptions[0].size);
  const [movingHours, setMovingHours] = useState("3");
  const [handlingQuantities, setHandlingQuantities] = useState<
    Record<string, number>
  >({});
  const [contact, setContact] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    details: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedCrew = crewPackages.find(
    (crew) => crew.name === selectedPackage,
  );
  const selectedRate =
    selectedCrew?.rates[Number(moverCount) - 2] ??
    crewPackages[0].rates[Number(moverCount) - 2] ??
    crewPackages[0].rates[0];
  const selectedTruck =
    truckOptions.find((truck) => truck.size === truckSize) ?? truckOptions[0];
  const selectedDeliveryOption =
    deliveryOptions.find((option) => option.name === deliveryOption) ??
    deliveryOptions[0];
  const isMovingQuote =
    selectedService === quoteServices[0] ||
    selectedService === quoteServices[3];
  const estimatedHours = Math.max(3, Number(movingHours) || 3);
  const selectedHandlingItems = handlingOptions.flatMap((item) => {
    const quantity = handlingQuantities[item.id] ?? 0;
    return quantity > 0 ? [{ ...item, quantity }] : [];
  });
  const handlingSubtotal = selectedHandlingItems.reduce(
    (total, appliance) => ({
      min:
        total.min +
        (appliance.minPrice === null ? 0 : appliance.minPrice * appliance.quantity),
      max:
        total.max +
        (appliance.maxPrice === null ? 0 : appliance.maxPrice * appliance.quantity),
    }),
    { min: 0, max: 0 },
  );
  const hasUnboundedHandlingPrice = selectedHandlingItems.some(
    (appliance) =>
      appliance.minPrice !== null && appliance.maxPrice === null,
  );
  const customQuoteItems = selectedHandlingItems.filter(
    (appliance) => appliance.minPrice === null,
  );
  const selectedHandlingUnits = selectedHandlingItems.reduce(
    (total, appliance) =>
      total +
      appliance.quantity *
        (appliance.id === "washer-dryer-pair" ? 2 : 1),
    0,
  );
  const movingBaseSubtotal = selectedRate * estimatedHours + selectedTruck.price;
  const estimatedSubtotalMin = movingBaseSubtotal + handlingSubtotal.min;
  const estimatedSubtotalMax = movingBaseSubtotal + handlingSubtotal.max;

  function addMovingEstimateToCart() {
    const details = [
      `Crew: ${selectedCrew?.name ?? "To be confirmed"}, ${moverCount} movers for ${estimatedHours} hours.`,
      `Truck: ${selectedTruck.size} (${currency.format(selectedTruck.price)}).`,
      selectedHandlingItems.length > 0
        ? `Additional handling: ${selectedHandlingItems.map((item) => `${item.quantity} × ${item.name}`).join(", ")}.`
        : "",
    ].filter(Boolean).join("\n");
    const estimate = customQuoteItems.length > 0
      ? `From ${currency.format(estimatedSubtotalMin)} + custom-priced items before tax`
      : `${formatEstimatedPrice(estimatedSubtotalMin, estimatedSubtotalMax, hasUnboundedHandlingPrice)} before tax`;
    addProject({ service: "Moving & Transition Support", estimate, details });
  }

  function addDeliveryToCart(
    option: (typeof deliveryOptions)[number],
    access: string,
  ) {
    addProject({
      service: "Item Delivery & Commercial Logistics",
      estimate: option.startingPrice === null ? undefined : `${option.price} before tax`,
      details: [
        `Selected delivery: ${option.name}.`,
        `Access: ${access}.`,
        option.startingPrice === null ? "Custom price to be confirmed after scope review." : "",
      ].filter(Boolean).join("\n"),
    });
  }

  function addJunkRemovalToCart(option: (typeof junkRemovalPackages)[number]) {
    addProject({
      service: "Junk Removal & Property Clearing",
      estimate: option.price === "Custom quote" ? undefined : `${option.price} before tax`,
      details: `${option.name}. ${option.description}`,
    });
  }

  function updateHandlingQuantity(id: string, value: string) {
    const quantity = Math.max(0, Math.floor(Number(value) || 0));
    setHandlingQuantities((current) => ({ ...current, [id]: quantity }));
  }

  function formatPriceRange(min: number, max: number) {
    return min === max
      ? currency.format(min)
      : `${currency.format(min)}–${currency.format(max)}`;
  }

  function formatEstimatedPrice(min: number, max: number, isOpenEnded: boolean) {
    return isOpenEnded
      ? `From ${currency.format(min)}`
      : formatPriceRange(min, max);
  }

  function handlingPriceSummary(item: HandlingOption, quantity: number) {
    if (item.minPrice === null) {
      return "custom quote required";
    }

    if (item.maxPrice === null) {
      return `from ${currency.format(item.minPrice * quantity)}`;
    }

    return formatPriceRange(
      item.minPrice * quantity,
      item.maxPrice * quantity,
    );
  }

  function choosePackage(name: string) {
    setSelectedPackage(name);
    setSelectedService(quoteServices[0]);
    setSelectedQuoteOption("");
    document.getElementById("quote")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  function chooseQuoteOption(
    service: (typeof quoteServices)[number],
    option: string,
  ) {
    setSelectedService(service);
    setSelectedQuoteOption(option);
    document.getElementById("quote")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  function requestSpecialtyQuote() {
    setSelectedService(quoteServices[0]);
    setSelectedQuoteOption("");
    const quoteTemplate = [
      "Item type and quantity:",
      "Make/model:",
      "Weight or estimated weight:",
      "Dimensions:",
      "Pickup location:",
      "Delivery location:",
      "Stairs at pickup (number of flights):",
      "Stairs at delivery (number of flights):",
      "Elevator availability at each address:",
      "Narrow passages or tight turns:",
      "Disassembly requirements:",
      "Preferred moving date:",
    ].join("\n");

    setContact((current) => {
      const existingDetails = current.details.trim();
      const details = existingDetails.endsWith(quoteTemplate)
        ? existingDetails
        : [existingDetails, quoteTemplate].filter(Boolean).join("\n\n");

      return { ...current, details };
    });
    document.getElementById("quote")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSending(true);

    const packageDetails = isMovingQuote
      ? selectedCrew
        ? `Selected crew: ${selectedCrew.name}; ${moverCount} movers at ${currency.format(selectedRate)}/hour. Estimated duration: ${estimatedHours} hours. Selected truck: ${selectedTruck.size} (${currency.format(selectedTruck.price)}).`
        : "No crew package selected yet."
      : "";
    const handlingDetails = !isMovingQuote
      ? ""
      : selectedHandlingItems.length > 0
        ? [
            "Selected additional handling:",
            ...selectedHandlingItems.map((item) => {
              const itemPrice = handlingPriceSummary(
                item,
                item.quantity,
              );
              return `- ${item.quantity} × ${item.name}: ${itemPrice}`;
            }),
            `Selected additional-item estimate: ${formatEstimatedPrice(handlingSubtotal.min, handlingSubtotal.max, hasUnboundedHandlingPrice)}${customQuoteItems.length > 0 ? " plus custom-quoted items" : ""}.`,
            `Estimated moving subtotal: ${formatEstimatedPrice(estimatedSubtotalMin, estimatedSubtotalMax, hasUnboundedHandlingPrice)} before applicable tax, assessed access charges and any custom-quoted items.`,
            "Handling surcharges are per item and cover pickup and delivery combined; bundle pricing replaces individual fees. Fees for the same handling requirement are not stacked. Final pricing and access requirements are confirmed in writing.",
          ].join("\n")
        : `Estimated moving subtotal: ${currency.format(movingBaseSubtotal)} before applicable tax and assessed add-ons.`;
    const serviceDetails = [
      `Requested service: ${selectedService}.`,
      selectedQuoteOption ? `Selected option: ${selectedQuoteOption}.` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const message = [
      serviceDetails,
      packageDetails,
      handlingDetails,
      contact.details.trim(),
    ]
      .filter(Boolean)
      .join("\n\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: contact.firstName,
          lastName: contact.lastName,
          email: contact.email,
          phone: contact.phone,
          service:
            selectedService === quoteServices[0] && selectedCrew
              ? `Professional Moving Services - ${selectedCrew.name} (${moverCount} movers)`
              : selectedService,
          message,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data?.error || "We could not send your request. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className={styles.page} id="top">
      <HomeHeader />

      <main>
        <section className={styles.hero}>
          <Image
            src="/img/Moving-Hero.png"
            alt="Eco-Home Services moving truck outside a warehouse"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroShade} />
          <div className={styles.heroContent}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Maple Movers by Eco-Home Services</p>
              <h1>Moving, Delivery &amp; Junk Removal</h1>
              <p className={styles.heroTagline}>
                A smoother move, with careful delivery and property clearing from one local team.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.button} href="#quote">
                  Request a Quote
                </a>
                <a className={styles.buttonOutline} href="#delivery">
                  Explore Delivery &amp; Clearing
                </a>
                <a className={styles.buttonOutline} href="tel:+13433140177">
                  Call 343-314-0177
                </a>
              </div>
            </div>
            <aside className={styles.heroPlanner} aria-label="Plan your project">
              <p className={styles.heroPlannerEyebrow}>Plan your project</p>
              <h2>What can we help with?</h2>
              <div className={styles.heroPlannerOptions}>
                <button
                  type="button"
                  onClick={() => chooseQuoteOption(quoteServices[0], "Moving estimate")}
                >
                  <span>Moving</span><strong>From $120/hour</strong>
                </button>
                <button
                  type="button"
                  onClick={() => chooseQuoteOption(quoteServices[1], "Delivery estimate")}
                >
                  <span>Item delivery</span><strong>From $150</strong>
                </button>
                <button
                  type="button"
                  onClick={() => chooseQuoteOption(quoteServices[2], "Junk removal estimate")}
                >
                  <span>Junk removal</span><strong>From $149</strong>
                </button>
              </div>
              <a href="#packages">Start my estimate <span aria-hidden="true">→</span></a>
            </aside>
          </div>
        </section>

        <section className={styles.statsBand} aria-label="Company highlights">
          <div><strong>2019</strong><span>Serving local property owners since</span></div>
          <div><strong>Ottawa</strong><span>Local moving, delivery and clearing</span></div>
          <div><strong>One team</strong><span>Multiple services, one point of contact</span></div>
        </section>

        <section className={styles.summary}>
          <div className={styles.summaryCopy}>
            <p className={styles.eyebrowDark}>About this service</p>
            <h2>Professional help planned around your move.</h2>
            <p>
              Our professional crews protect your belongings, manage the heavy
              lifting and help set up your new space. Choose movers-only support
              or a more complete moving experience.
            </p>
          </div>
          <aside className={styles.basePrice}>
            <span>Starting price</span>
            <strong>$120/hour</strong>
            <p>Two movers · 3-hour minimum · truck fee additional</p>
          </aside>
        </section>

        <section className={styles.logisticsSection} aria-labelledby="logistics-heading">
          <div className={styles.logisticsHeading}>
            <p className={styles.eyebrowDark}>One team for the in-between</p>
            <h2 id="logistics-heading">Move, deliver or clear your space.</h2>
            <p>
              Add a delivery or a responsible clear-out to your move, or book
              either service on its own throughout Ottawa and surrounding areas.
            </p>
          </div>
          <div className={styles.logisticsGrid}>
            <article className={styles.logisticsCard} id="delivery">
              <Image
                src="/img/Delivery.jpg"
                alt="Furniture and household items ready for delivery"
                width={900}
                height={600}
                className={styles.logisticsImage}
              />
              <div className={styles.logisticsCardBody}>
                <p className={styles.eyebrowDark}>Residential and commercial transport</p>
                <h3>Item Delivery &amp; Logistics</h3>
                <p>
                  Careful pickup, transportation and delivery for furniture,
                  household items, business goods and project materials. Local
                  delivery starts at $150 with standard access, plus applicable tax.
                </p>
                <div className={`${styles.estimateCalculator} ${styles.deliveryCalculator}`}>
                  <div className={styles.calculatorIntro}>
                    <p className={styles.eyebrowDark}>Delivery estimate</p>
                    <h3>Calculate my estimate.</h3>
                    <p>
                      Get a preliminary starting estimate. Access, distance
                      and the complete scope are confirmed in your written quote.
                    </p>
                  </div>
                  <div className={styles.calculatorControls}>
                    <label>
                      Delivery item or package
                      <select
                        value={deliveryOption}
                        onChange={(event) => {
                          setDeliveryOption(event.target.value);
                          setDeliveryEstimateCalculated(false);
                        }}
                      >
                        {deliveryOptions.map((option) => (
                          <option key={option.name} value={option.name}>
                            {option.name} · {option.price}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Access
                      <select
                        value={deliveryAccess}
                        onChange={(event) => {
                          setDeliveryAccess(event.target.value);
                          setDeliveryEstimateCalculated(false);
                        }}
                      >
                        <option>Standard access</option>
                        <option>Stairs or elevator</option>
                        <option>Long carry / difficult access</option>
                      </select>
                    </label>
                    <button
                      className={styles.button}
                      type="button"
                      onClick={() => {
                        setDeliveryEstimateCalculated(true);
                        setSelectedService(quoteServices[1]);
                        setSelectedQuoteOption(
                          `${selectedDeliveryOption.name} (${selectedDeliveryOption.price}); ${deliveryAccess}`,
                        );
                      }}
                    >
                      Calculate estimate
                    </button>
                    {deliveryEstimateCalculated ? (
                      <div className={styles.calculatorResult} aria-live="polite">
                        <span>Preliminary estimate (CAD)</span>
                        <strong>
                          {selectedDeliveryOption.startingPrice === null
                            ? "Custom quote required"
                            : `From ${currency.format(selectedDeliveryOption.startingPrice)}`}
                        </strong>
                        <p>
                          {selectedDeliveryOption.price} · {deliveryAccess} ·
                          {" "}plus applicable tax. Final pricing is confirmed
                          after review of the complete scope.
                        </p>
                        <button
                          className={styles.button}
                          type="button"
                          onClick={() => addDeliveryToCart(selectedDeliveryOption, deliveryAccess)}
                        >
                          Add delivery to quote cart
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
                <details className={styles.logisticsDetails} open>
                  <summary>
                    <span>Common local delivery prices</span>
                    <span className={styles.accordionIcon} aria-hidden="true">+</span>
                  </summary>
                  <div className={styles.logisticsPriceList}>
                    {deliveryOptions.map((option) => (
                      <div className={styles.logisticsPriceRow} key={option.name}>
                        <span>{option.name}</span>
                        <strong>{option.price}</strong>
                        <button type="button" onClick={() => addDeliveryToCart(option, deliveryAccess)}>
                          Add to quote cart
                        </button>
                      </div>
                    ))}
                  </div>
                </details>
                <details className={styles.logisticsDetails}>
                  <summary>
                    <span>What we can include</span>
                    <span className={styles.accordionIcon} aria-hidden="true">+</span>
                  </summary>
                  <ul className={styles.logisticsInclusions}>
                    {deliveryInclusions.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </details>
              </div>
            </article>

            <article className={styles.logisticsCard} id="junk-removal">
              <Image
                src="/img/Junk.jpeg"
                alt="Unwanted household items collected for removal"
                width={900}
                height={600}
                className={styles.logisticsImage}
              />
              <div className={styles.logisticsCardBody}>
                <p className={styles.eyebrowDark}>Clear-outs and property transitions</p>
                <h3>Junk Removal &amp; Property Clearing</h3>
                <p>
                  We handle loading, transport and responsible disposal for
                  eligible unwanted items. Share photos and access details so
                  we can confirm the right scope and final price.
                </p>
                <div className={styles.junkPackageGrid}>
                  {junkRemovalPackages.map((option) => (
                    <article className={styles.junkPackage} key={option.name}>
                      <h4>{option.name}</h4>
                      <strong>{option.price}</strong>
                      <p>{option.description}</p>
                      <button type="button" onClick={() => addJunkRemovalToCart(option)}>
                        Add to quote cart
                      </button>
                    </article>
                  ))}
                </div>
                <p className={styles.logisticsNote}>
                  Mattresses, tires, appliances and demolition material may
                  require additional fees or assessment. Disposal and access
                  costs are confirmed in your written quote.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className={styles.packages} aria-labelledby="packages-heading">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrowDark}>Maple Movers rank system</p>
              <h2 id="packages-heading">
                Choose the crew level that fits your move.
              </h2>
            </div>
            <p>
              Every rank is available with two, three or four movers. Moving
              services have a three-hour minimum, and the selected truck fee is
              additional.
            </p>
          </div>

          <div className={styles.packageGrid}>
            {crewPackages.map((crew) => (
              <article
                key={crew.name}
                className={`${styles.packageCard} ${
                  crew.badge ? styles.featuredPackage : ""
                }`}
              >
                <div className={styles.packageTopline}>
                  <span>{crew.rank}</span>
                  {"badge" in crew ? (
                    <b className={styles.bestValue}>{crew.badge}</b>
                  ) : null}
                </div>
                <h3>{crew.name}</h3>
                <p className={styles.packageDescription}>{crew.description}</p>
                <div className={styles.rateList}>
                  {crew.rates.map((rate, index) => (
                    <div key={rate}>
                      <span>{index + 2} movers</span>
                      <strong>{currency.format(rate)}/hr</strong>
                    </div>
                  ))}
                </div>
                <button
                  className={styles.packageButton}
                  type="button"
                  onClick={() => choosePackage(crew.name)}
                >
                  Estimate this package
                </button>
              </article>
            ))}
          </div>
          <div className={styles.estimateCalculator}>
            <div className={styles.calculatorIntro}>
              <p className={styles.eyebrowDark}>Moving estimate calculator</p>
              <h3>Plan your crew, truck and hours.</h3>
              <p>
                A planning estimate using the selected hourly crew rate and
                truck charge. Your written quote confirms the final scope.
              </p>
            </div>
            <div className={styles.calculatorControls}>
              <label>
                Crew package
                <select
                  value={selectedPackage}
                  onChange={(event) => setSelectedPackage(event.target.value)}
                >
                  {crewPackages.map((crew) => (
                    <option key={crew.name} value={crew.name}>
                      {crew.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Movers
                <select
                  value={moverCount}
                  onChange={(event) => setMoverCount(event.target.value)}
                >
                  <option value="2">2 movers</option>
                  <option value="3">3 movers</option>
                  <option value="4">4 movers</option>
                </select>
              </label>
              <label>
                Estimated hours (3-hour minimum)
                <input
                  type="number"
                  min="3"
                  step="1"
                  value={movingHours}
                  onChange={(event) => setMovingHours(event.target.value)}
                />
              </label>
              <label>
                Truck
                <select
                  value={truckSize}
                  onChange={(event) => setTruckSize(event.target.value)}
                >
                  {truckOptions.map((truck) => (
                    <option key={truck.size} value={truck.size}>
                      {truck.size} truck · {currency.format(truck.price)}
                    </option>
                  ))}
                </select>
              </label>
              <div className={styles.calculatorResult} aria-live="polite">
                <span>Estimated moving subtotal (CAD)</span>
                <strong>
                  {formatEstimatedPrice(
                    estimatedSubtotalMin,
                    estimatedSubtotalMax,
                    hasUnboundedHandlingPrice,
                  )}
                </strong>
                <p>
                  {currency.format(selectedRate)} × {estimatedHours} hours +{" "}
                  {currency.format(selectedTruck.price)} truck
                  {selectedHandlingUnits > 0
                    ? ` + handling for ${selectedHandlingUnits} item${selectedHandlingUnits === 1 ? "" : "s"}`
                    : ""}
                  . Before tax, assessed access charges
                  {customQuoteItems.length > 0
                    ? " and custom-quoted items."
                    : "."}
                </p>
                {selectedHandlingItems.length > 0 ? (
                  <p>
                    Additional-item handling:{" "}
                    {formatEstimatedPrice(
                      handlingSubtotal.min,
                      handlingSubtotal.max,
                      hasUnboundedHandlingPrice,
                    )}
                    {customQuoteItems.length > 0
                      ? " plus custom quote."
                      : ""}
                  </p>
                ) : null}
              </div>
              <p className={styles.truckPriceNote}>
                Truck charges: 15 ft — $150 · 20 ft — $200 · 26 ft — $250.
              </p>
              <button
                type="button"
                className={styles.button}
                onClick={addMovingEstimateToCart}
              >
                Add this estimate to quote cart
              </button>
            </div>
          </div>
          <p className={styles.packageNote}>
            All prices are in Canadian dollars, before applicable tax. Hourly
            rates are shown before the selected truck charge and applicable
            add-ons.
            Your written quote confirms the crew, truck, scope and final pricing.
          </p>
        </section>

        <section
          className={styles.specialtyPricing}
          id="specialty-pricing"
          aria-labelledby="specialty-heading"
        >
          <div className={styles.specialtyHeading}>
            <p className={styles.eyebrowDark}>Appliance &amp; item handling</p>
            <h2 id="specialty-heading">
              Clear pricing for items that need extra handling.
            </h2>
            <p>
              All prices are in Canadian dollars, before applicable tax.
              Handling surcharges are per item unless a bundle price is stated.
            </p>
          </div>
          <div className={styles.pricingPrinciples}>
            <h3>How pricing works</h3>
            <ul>
              {pricingPrinciples.map((principle) => (
                <li key={principle}>{principle}</li>
              ))}
            </ul>
          </div>
          <div className={styles.pricingAccordion}>
            {specialtyPricing.map((category) => (
              <details key={category.title} className={styles.pricingCategory}>
                <summary>
                  <span>{category.title}</span>
                  <span className={styles.accordionIcon} aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className={styles.pricingContent}>
                  <dl className={styles.pricingRows}>
                    {category.items.map(([item, price]) => (
                      <div key={item} className={styles.pricingRow}>
                        <dt>{item}</dt>
                        <dd>{price}</dd>
                      </div>
                    ))}
                  </dl>
                  {category.note ? (
                    <p className={styles.pricingNote}>{category.note}</p>
                  ) : null}
                </div>
              </details>
            ))}
            <details className={styles.pricingCategory}>
              <summary>
                <span>Stairs &amp; Special Access</span>
                <span className={styles.accordionIcon} aria-hidden="true">
                  +
                </span>
              </summary>
              <div className={styles.pricingContent}>
                <ul className={styles.accessPricingList}>
                  <li>
                    Standard appliance on a straight staircase: additional
                    $40–$60 per item, per flight.
                  </li>
                  <li>
                    Two appliances using the same staircase: $75–$100 per
                    flight for the pair, replacing individual stair fees.
                  </li>
                  <li>Count flights at both pickup and delivery.</li>
                  <li>
                    Pianos, heavy safes, stone furniture, narrow staircases and
                    difficult turns require an assessed quote.
                  </li>
                  <li>
                    Extra movers, door removal, disassembly, hoisting or
                    specialist equipment must be disclosed and priced before
                    booking.
                  </li>
                </ul>
                <p className={styles.pricingNote}>
                  A surcharge does not guarantee that an item can be moved.
                  Feasibility is confirmed after assessment.
                </p>
              </div>
            </details>
          </div>
          <div className={styles.preparationCard}>
            <div>
              <p className={styles.eyebrowDark}>Before moving day</p>
              <h3>Preparation checklist</h3>
            </div>
            <ul>
              {preparationChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <button
            className={`${styles.button} ${styles.specialtyQuoteButton}`}
            type="button"
            onClick={requestSpecialtyQuote}
          >
            Get an Appliance or Heavy-Item Quote
          </button>
        </section>

        <section className={styles.included} id="included">
          <div>
            <p className={styles.eyebrowDark}>What we can include</p>
            <h2>A service built around your move.</h2>
          </div>
          <ul className={styles.includedList}>
            {includedServices.map((item) => (
              <li key={item}>
                <span aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.process}>
          <div className={styles.processHeading}>
            <p className={styles.eyebrowDark}>How it works</p>
            <h2>Clear steps from quote to completion.</h2>
          </div>
          <ol className={styles.processList}>
            {movingSteps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.faq}>
          <div className={styles.faqHeading}>
            <p className={styles.eyebrowDark}>Common questions</p>
            <h2>Helpful answers before you book.</h2>
          </div>
          <div className={styles.faqList}>
            {movingQuestions.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>
                  {item.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.quoteSection} id="quote">
          <div className={styles.quoteIntro}>
            <p className={styles.eyebrow}>Request an estimate</p>
            <h2>
              Tell us about your <span>moving project.</span>
            </h2>
            <p>
              Photos, measurements, access details and preferred timing help us
              prepare a useful first response.
            </p>
            <div className={styles.quoteContact}>
              <a href="tel:+13433140177">343-314-0177</a>
              <a href="mailto:info@ecohomeservices.ca">
                info@ecohomeservices.ca
              </a>
            </div>
          </div>

          <form className={styles.quoteForm} onSubmit={handleSubmit}>
            <h3>Request your {selectedService.toLowerCase()} quote</h3>
            <label>
              Service requested
              <select
                value={selectedService}
                onChange={(event) => {
                  const service = quoteServices.find(
                    (option) => option === event.target.value,
                  );
                  if (service) {
                    setSelectedService(service);
                  }
                  setSelectedQuoteOption("");
                }}
              >
                {quoteServices.map((service) => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </label>
            {selectedQuoteOption ? (
              <p className={styles.selectedPackage}>
                Selected option: <strong>{selectedQuoteOption}</strong>
              </p>
            ) : null}
            {isMovingQuote && selectedCrew ? (
              <p className={styles.selectedPackage}>
                Selected package: <strong>{selectedCrew.name}</strong>
              </p>
            ) : isMovingQuote ? (
              <p className={styles.formHint}>
                Choose a crew package above or ask us for a recommendation.
              </p>
            ) : null}
            <div className={styles.formGrid}>
              <label>
                First name
                <input
                  autoComplete="given-name"
                  required
                  value={contact.firstName}
                  onChange={(event) =>
                    setContact({ ...contact, firstName: event.target.value })
                  }
                />
              </label>
              <label>
                Last name
                <input
                  autoComplete="family-name"
                  required
                  value={contact.lastName}
                  onChange={(event) =>
                    setContact({ ...contact, lastName: event.target.value })
                  }
                />
              </label>
              <label>
                Email
                <input
                  autoComplete="email"
                  type="email"
                  required
                  value={contact.email}
                  onChange={(event) =>
                    setContact({ ...contact, email: event.target.value })
                  }
                />
              </label>
              <label>
                Phone
                <input
                  autoComplete="tel"
                  type="tel"
                  required
                  value={contact.phone}
                  onChange={(event) =>
                    setContact({ ...contact, phone: event.target.value })
                  }
                />
              </label>
            </div>
            {isMovingQuote ? (
            <>
              <label>
                Number of movers
                <select
                  value={moverCount}
                  onChange={(event) => setMoverCount(event.target.value)}
                >
                  <option value="2">2 movers</option>
                  <option value="3">3 movers</option>
                  <option value="4">4 movers</option>
                </select>
              </label>
              {selectedCrew && selectedRate ? (
                <p className={styles.rateSummary}>
                  {moverCount} movers with {selectedCrew.name}:{" "}
                  <strong>{currency.format(selectedRate)}/hour</strong>
                  <br />
                  {estimatedHours} hours with a {selectedTruck.size} truck (
                  {currency.format(selectedTruck.price)}).
                </p>
              ) : null}
              <details className={styles.handlingDropdown}>
              <summary>
                <span>
                  Additional items &amp; handling
                  <small>
                    Choose multiple items and quantities; prices and short
                    descriptions are shown below.
                  </small>
                </span>
                <span className={styles.handlingDropdownIcon} aria-hidden="true">
                  +
                </span>
              </summary>
              <div className={styles.handlingDropdownContent}>
                {handlingCategories.map((category) => (
                  <section
                    className={styles.handlingCategory}
                    key={category.title}
                    aria-labelledby={`handling-${category.title
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")}`}
                  >
                    <h4
                      id={`handling-${category.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")}`}
                    >
                      {category.title}
                    </h4>
                    <p>{category.note}</p>
                    <div className={styles.applianceOptions}>
                      {handlingOptions
                        .filter((item) => item.category === category.title)
                        .map((item) => (
                          <div
                            className={styles.applianceOption}
                            key={item.id}
                          >
                            <label htmlFor={`handling-${item.id}`}>
                              <span>{item.name}</span>
                              <small>{item.priceLabel}</small>
                              <small className={styles.applianceNote}>
                                {item.note ??
                                  (item.minPrice === null
                                    ? "Requires assessment; availability and price must be confirmed."
                                    : "Handling surcharge per item; pickup and delivery combined.")}
                              </small>
                            </label>
                            <input
                              id={`handling-${item.id}`}
                              type="number"
                              min="0"
                              step="1"
                              inputMode="numeric"
                              value={handlingQuantities[item.id] ?? 0}
                              onChange={(event) =>
                                updateHandlingQuantity(
                                  item.id,
                                  event.target.value,
                                )
                              }
                              aria-label={`${item.name} quantity`}
                            />
                          </div>
                        ))}
                    </div>
                  </section>
                ))}
                <section className={styles.handlingAccess}>
                  <h4>Stairs &amp; Special Access</h4>
                  <p>
                    Straight-stair appliance access: $40–$60 per item, per
                    flight; two appliances on the same staircase: $75–$100
                    per flight for the pair, replacing individual stair fees.
                    Count flights at pickup and delivery. Difficult stairs,
                    turns, heavy or specialty items require an assessed quote.
                    Extra movers, door removal, disassembly, hoisting or
                    specialist equipment must be disclosed and priced before
                    booking. A surcharge does not guarantee an item can be
                    moved.
                  </p>
                </section>
                {selectedHandlingItems.length > 0 ? (
                  <p className={styles.applianceSelectionSummary} aria-live="polite">
                    {selectedHandlingUnits} additional item
                    {selectedHandlingUnits === 1 ? "" : "s"} selected. Estimated
                    handling:{" "}
                    <strong>
                      {formatEstimatedPrice(
                        handlingSubtotal.min,
                        handlingSubtotal.max,
                        hasUnboundedHandlingPrice,
                      )}
                    </strong>
                    {customQuoteItems.length > 0
                      ? "; custom-quote items require assessment."
                      : "."}
                  </p>
                ) : null}
                <p className={styles.applianceSelectorNote}>
                  Handling surcharges are per item and cover pickup and
                  delivery combined. Bundle pricing replaces individual fees.
                  Do not stack appliance, oversized-item and weight fees for
                  the same handling requirement. Regular hourly moving labour
                  and truck/travel charges apply separately. Final fees are
                  confirmed in writing before booking.
                </p>
              </div>
                </details>
              </>
            ) : null}
            <label>
              {selectedService === quoteServices[1]
                ? "Delivery items, locations and access"
                : selectedService === quoteServices[2]
                  ? "Items to remove and property access"
                  : "Move details, timing or special items"}
              <textarea
                rows={4}
                placeholder={
                  selectedService === quoteServices[1]
                    ? "Include item names and quantities, dimensions, pickup and drop-off locations, stairs or elevator access, parking, multi-stop or assembly needs, and preferred date."
                    : selectedService === quoteServices[2]
                      ? "List items and quantities, share approximate volume and photos by email, and include stairs, parking, access constraints, and preferred date."
                      : "Include item type and quantity, make/model, weight, dimensions, both locations, stairs and elevator access, tight turns, disassembly needs, preferred date and any other details."
                }
                value={contact.details}
                onChange={(event) =>
                  setContact({ ...contact, details: event.target.value })
                }
              />
            </label>
            <p className={styles.uploadNote}>
              This form does not support file uploads. You can email photos of
              the items and access areas to{" "}
              <a href="mailto:info@ecohomeservices.ca">
                info@ecohomeservices.ca
              </a>{" "}
              after submitting your request.
            </p>
            <button
              className={styles.button}
              type="submit"
              disabled={isSending}
              aria-busy={isSending}
            >
              {isSending ? "Sending request..." : "Request my estimate"}
            </button>
            {error ? (
              <p className={styles.formError} role="alert">
                {error}
              </p>
            ) : null}
            {submitted ? (
              <p className={styles.formSuccess} role="status">
                Thanks! Your {selectedService.toLowerCase()} estimate request was received.
              </p>
            ) : null}
          </form>
        </section>
      </main>

      <footer className={styles.footer}>
        <strong>ECO-HOME <span>SERVICES</span></strong>
        <span>Moving · Delivery · Junk Removal · Property Services</span>
        <span>Ottawa, Gatineau and surrounding communities</span>
        <nav aria-label="Footer navigation">
          <Link href="/#services">Services</Link>
          <Link href="/#realtor-partners">Realtor Partners</Link>
          <Link href="/blog">Tips &amp; Guides</Link>
          <Link href="/#contact">Contact</Link>
          <a href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
            Google Business Profile
          </a>
        </nav>
        <small>© {new Date().getFullYear()} Eco-Home Services.</small>
      </footer>
      <div className={styles.quickContact} aria-label="Quick contact options">
        <a href="tel:+13433140177">Call 343-314-0177</a>
        <a href="#quote">Get a Quote</a>
      </div>
    </div>
  );
}
