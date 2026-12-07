import { sendBooking } from "../server/send-booking.mjs";

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  let input = request.body;
  if (typeof input === "string" || Buffer.isBuffer(input)) {
    try {
      input = JSON.parse(input.toString());
    } catch {
      return response.status(400).json({ error: "Send the inquiry as valid JSON." });
    }
  }

  const result = await sendBooking(input);
  return response.status(result.status).json(result.body);
}
