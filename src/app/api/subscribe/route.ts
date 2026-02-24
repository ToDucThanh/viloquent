import { Resend } from "resend";
import { getIp, limiter } from "@/lib/rateLimit";
import { validateSubscribeInput } from "@/lib/sanitize";

export async function POST(request: Request) {
  // Rate limit: 5 submissions per IP per 10 minutes
  const ip = getIp(request);
  const { success, reset } = await limiter.limit(ip);
  if (!success) {
    const retryAfter = Math.ceil((reset - Date.now()) / 1000);
    return Response.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  const body = await request.json();
  const result = validateSubscribeInput(body);
  if ("error" in result) {
    return Response.json({ error: result.error.message }, { status: 400 });
  }
  const { email } = result;

  const resend = new Resend(process.env.RESEND_API_KEY);

  // Add to Resend Audience
  const { error } = await resend.contacts.create({
    email,
    unsubscribed: false,
    audienceId: process.env.RESEND_AUDIENCE_ID!,
  });

  if (error) {
    // Treat "already exists" as success — they're already subscribed
    if (error.message?.toLowerCase().includes("already")) {
      return Response.json({ success: true });
    }
    console.error("Resend contacts error:", error);
    return Response.json({ error: "Failed to subscribe. Please try again." }, { status: 500 });
  }

  // Welcome email — non-fatal
  resend.emails
    .send({
      from: process.env.FROM_EMAIL!,
      to: email,
      subject: "You're in — welcome to the Viloquent newsletter",
      html: `<p>You're in!</p><p>Every Monday you'll get practical tips on automating customer service, capturing more leads, and growing your home service business with AI.</p><p>— The Viloquent Team</p>`,
    })
    .catch((err) => console.error("Resend welcome error:", err));

  // Notify team — non-fatal
  resend.emails
    .send({
      from: process.env.FROM_EMAIL!,
      to: process.env.NOTIFY_EMAIL!,
      subject: "New newsletter subscriber",
      html: `<p><strong>${email}</strong> just subscribed to the Viloquent newsletter.</p>`,
    })
    .catch((err) => console.error("Resend notify error:", err));

  return Response.json({ success: true });
}
