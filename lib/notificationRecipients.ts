const office = "khalbneialiyah@gmail.com";

export function notificationRecipients(kind: "membership" | "kiddush") {
  const coordinator = (kind === "membership"
    ? process.env.MEMBERSHIP_COORDINATOR_EMAIL
    : process.env.KIDDUSH_COORDINATOR_EMAIL
  )?.trim();

  if (!coordinator && process.env.VERCEL_ENV === "production") {
    console.error("MISSING_NOTIFICATION_COORDINATOR", kind);
  }

  return coordinator && coordinator.toLowerCase() !== office
    ? [office, coordinator]
    : [office];
}
