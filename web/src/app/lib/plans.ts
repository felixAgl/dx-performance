/** Drops plans whose `availableUntil` moment has passed. */
export function activePlans<T extends { availableUntil?: string }>(plans: T[], now = new Date()): T[] {
  return plans.filter((p) => !p.availableUntil || now < new Date(p.availableUntil));
}
