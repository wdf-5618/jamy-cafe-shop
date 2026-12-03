async function insertEnquiry(table, row) {
  let projectUrl = String(import.meta.env.VITE_SUPABASE_URL || "");
  while (projectUrl.endsWith("/")) projectUrl = projectUrl.slice(0, -1);
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!projectUrl || !publishableKey) {
    return { sent: false, reason: "not-configured" };
  }

  const response = await fetch(projectUrl + "/rest/v1/" + table, {
    method: "POST",
    headers: {
      apikey: publishableKey,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Too many attempts. Please wait a moment and try again.");
    }
    throw new Error("Your enquiry could not be submitted. Please try again later.");
  }

  return { sent: true };
}

export async function sendCafeEnquiry(payload) {
  const partySize = payload.partySize ? Number(payload.partySize) : null;
  if (partySize !== null && (!Number.isInteger(partySize) || partySize < 1 || partySize > 30)) {
    throw new Error("Please enter a party size between 1 and 30.");
  }

  return insertEnquiry("cafe_enquiries", {
    name: payload.name,
    contact: payload.contact,
    email: payload.email || null,
    enquiry_type: payload.enquiryType,
    desired_date: payload.desiredDate || null,
    desired_time: payload.desiredTime || null,
    party_size: partySize,
    details: payload.details || "",
    consent: payload.consent === true,
  });
}
