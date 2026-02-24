import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { getIp, limiter } from "@/lib/rateLimit";
import { escapeHtml, validateDemoInput } from "@/lib/sanitize";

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
  const result = validateDemoInput(body);
  if ("error" in result) {
    return Response.json({ error: result.error.message }, { status: 400 });
  }
  const { name, email, phone } = result;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error: dbError } = await supabase
    .from("demo_requests")
    .insert({ name, email, phone });

  if (dbError) {
    console.error("Supabase error:", dbError);
    return Response.json({ error: "Failed to submit request. Please try again." }, { status: 500 });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = phone ? escapeHtml(phone) : null;

  // Notify team — non-fatal
  resend.emails
    .send({
      from: process.env.FROM_EMAIL!,
      to: process.env.NOTIFY_EMAIL!,
      subject: `Demo request: ${safeName}`,
      html: `<p><strong>${safeName}</strong> (${safeEmail}${safePhone ? ` · ${safePhone}` : ""}) requested a demo.</p>`,
    })
    .catch((err) => console.error("Resend notify error:", err));

  // Confirm to user — non-fatal
  resend.emails
    .send({
      from: process.env.FROM_EMAIL!,
      to: email,
      subject: "Your Viloquent demo request",
      html: `<p>Hi ${safeName},</p><p>Thanks for reaching out! Someone from our team will contact you within 1 business day to schedule your demo.</p><p>— The Viloquent Team</p>`,
    })
    .catch((err) => console.error("Resend confirm error:", err));

  return Response.json({ success: true });
}
