import { NextResponse } from "next/server";
import { requiresOnsiteEstimateAddress } from "../../../lib/estimateRules";

type ContactPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  service?: string;
  services?: string[];
  message?: string;
  address?: string;
  consent?: boolean;
};

function formatRequestedService(payload: ContactPayload) {
  if (typeof payload.service === "string" && payload.service.trim()) {
    return payload.service.trim();
  }
  if (Array.isArray(payload.services)) {
    const services = payload.services.filter(
      (service): service is string => typeof service === "string",
    );
    if (services.length > 0) return services.join(", ");
  }
  return "General inquiry";
}

async function submitToHubSpot(payload: ContactPayload) {
  const portalId = process.env.HUBSPOT_PORTAL_ID;
  const formId = process.env.HUBSPOT_FORM_ID;

  if (!portalId || !formId) {
    throw new Error("HubSpot form configuration is missing.");
  }

  const address = typeof payload.address === "string" ? payload.address.trim() : "";
  const message = typeof payload.message === "string" ? payload.message : "";
  const response = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${encodeURIComponent(portalId)}/${encodeURIComponent(formId)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: [
          { name: "firstname", value: payload.firstName ?? "" },
          { name: "lastname", value: payload.lastName ?? "" },
          { name: "email", value: payload.email ?? "" },
          { name: "phone", value: payload.phone ?? "" },
          { name: "service", value: formatRequestedService(payload) },
          {
            name: "message",
            value: [
              address
                ? `Project address for an in-person quote: ${address}`
                : "",
              message,
              "Customer consented to send this information to Eco-Home Services for follow-up.",
            ]
              .filter(Boolean)
              .join("\n\n"),
          },
        ],
      }),
    },
  );

  if (!response.ok) {
    const details = await response.text();
    console.error("HubSpot form submission failed", response.status, details);
    throw new Error("HubSpot form submission failed.");
  }
}

export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "Contact API test endpoint is working.",
    timestamp: new Date().toISOString(),
  });
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (
    typeof payload.firstName !== "string" ||
    !payload.firstName.trim() ||
    typeof payload.lastName !== "string" ||
    !payload.lastName.trim() ||
    typeof payload.email !== "string" ||
    !payload.email.trim() ||
    typeof payload.phone !== "string" ||
    !payload.phone.trim() ||
    payload.consent !== true
  ) {
    return NextResponse.json(
      { error: "Contact information and consent are required." },
      { status: 400 },
    );
  }

  const requestedServices = [
    ...(Array.isArray(payload.services)
      ? payload.services.filter(
          (service): service is string => typeof service === "string",
        )
      : []),
    ...(typeof payload.service === "string"
      ? payload.service.split(",").map((service) => service.trim())
      : []),
  ];
  if (
    requiresOnsiteEstimateAddress(requestedServices) &&
    (typeof payload.address !== "string" || !payload.address.trim())
  ) {
    return NextResponse.json(
      { error: "A project address is required for an in-person quote." },
      { status: 400 },
    );
  }

  try {
    await submitToHubSpot(payload);
  } catch (error) {
    console.error("Contact submission failed", error);
    return NextResponse.json(
      { error: "We could not process your request. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    status: "success",
    receivedAt: new Date().toISOString(),
    message: "Your message has been sent successfully.",
  });
}
