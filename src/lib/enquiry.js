const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function localDateIso() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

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
  const email = String(payload.email || "").trim();

  if (String(payload.name || "").trim().length < 2) {
    throw new Error("Please enter your name.");
  }
  if (String(payload.contact || "").trim().length < 2) {
    throw new Error("Please enter a phone number or messaging contact.");
  }
  if (!String(payload.enquiryType || "").trim()) {
    throw new Error("Please choose the type of enquiry.");
  }
  if (email && !EMAIL_PATTERN.test(email)) {
    throw new Error("Please enter a valid email address or leave the email field blank.");
  }
  if (payload.desiredDate && payload.desiredDate < localDateIso()) {
    throw new Error("Please choose today or a future date.");
  }
  if (partySize !== null && (!Number.isInteger(partySize) || partySize < 1 || partySize > 30)) {
    throw new Error("Please enter a party size between 1 and 30.");
  }
  if (payload.consent !== true) {
    throw new Error("Please confirm that the cafe may use your details to reply.");
  }

  return insertEnquiry("cafe_enquiries", {
    name: payload.name,
    contact: payload.contact,
    email: email || null,
    enquiry_type: payload.enquiryType,
    desired_date: payload.desiredDate || null,
    desired_time: payload.desiredTime || null,
    party_size: partySize,
    details: payload.details || "",
    consent: true,
  });
}
