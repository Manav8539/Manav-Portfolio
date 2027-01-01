import { profile } from "@/data/portfolio";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim().slice(0, 100);
  const email = String(body?.email ?? "").trim().slice(0, 200);
  const message = String(body?.message ?? "").trim().slice(0, 3000);
  const subject = String(body?.subject ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, 150);
  if (!subject || !name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    return Response.json({ error: "Invalid input" }, { status: 400 });
  }
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "Email is not set up" }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: profile.email,
      reply_to: email,
      subject: `Portfolio: ${subject}`,
      text: `${message}\n\n${name} <${email}>`,
    }),
  });
  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
