const onsiteQuoteServices = new Set([
  "Driveway Sealing",
  "Fence Installation",
  "Interlock Installation & Paver Sealing",
  "Sod Installation & Lawn Restoration",
]);

export function requiresOnsiteEstimateAddress(serviceTitles: string[]) {
  return serviceTitles.some((title) => onsiteQuoteServices.has(title));
}
