import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { getIp, limiter } from "@/lib/rateLimit";
import { escapeHtml, validateWaitlistInput } from "@/lib/sanitize";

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
  const result = validateWaitlistInput(body);
  if ("error" in result) {
    return Response.json({ error: result.error.message }, { status: 400 });
  }
  const { name, email, businessType } = result;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error: dbError } = await supabase
    .from("waitlist")
    .insert({ name, email, business_type: businessType });

  if (dbError) {
    if (dbError.code === "23505") {
      return Response.json({ error: "You're already on the waitlist!" }, { status: 409 });
    }
    console.error("Supabase error:", dbError);
    return Response.json({ error: "Failed to join waitlist. Please try again." }, { status: 500 });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeBusinessType = businessType ? escapeHtml(businessType) : null;

  // Notify team — non-fatal
  resend.emails
    .send({
      from: process.env.FROM_EMAIL!,
      to: process.env.NOTIFY_EMAIL!,
      subject: `New waitlist signup: ${safeName}`,
      html: `<p><strong>${safeName}</strong> (${safeEmail}) just joined the waitlist.</p>${safeBusinessType ? `<p>Business type: ${safeBusinessType}</p>` : ""}`,
    })
    .catch((err) => console.error("Resend notify error:", err));

  // Confirm to user — non-fatal
  resend.emails
    .send({
      from: process.env.FROM_EMAIL!,
      to: email,
      subject: "You're on the Viloquent waitlist",
      html: `<p>Hi ${safeName},</p><p>You're on the list! We'll be in touch soon with early access details.</p><p>— The Viloquent Team</p>`,
    })
    .catch((err) => console.error("Resend confirm error:", err));

  return Response.json({ success: true });
}
