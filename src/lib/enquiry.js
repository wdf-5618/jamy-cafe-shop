export async function sendCafeEnquiry(payload) {
  const endpoint = import.meta.env.VITE_CAFE_ENQUIRY_ENDPOINT;

  if (!endpoint) {
    return { sent: false, reason: "not-configured" };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      formName: "jamy-cafe-visit-order-enquiry",
      submittedAt: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error("Your enquiry could not be sent. Please try again later.");
  }

  return { sent: true };
}
