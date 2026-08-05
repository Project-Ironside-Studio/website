import { Resend } from "resend";

const CONTACT_EMAIL = "Contact@projectironside.com";
const FROM_ADDRESS = "Project Ironside <noreply@projectironside.com>";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "Email is not configured yet." },
      { status: 500 }
    );
  }

  const body = await request.json();
  const { name, email, category, message } = body as {
    name?: string;
    email?: string;
    category?: string;
    message?: string;
  };

  if (!name || !email || !category || !message) {
    return Response.json({ error: "Missing fields." }, { status: 400 });
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: FROM_ADDRESS,
    to: CONTACT_EMAIL,
    replyTo: email,
    subject: `[${category}] Message from ${name}`,
    text: `${message}\n\n— ${name} (${email})`,
  });

  if (error) {
    return Response.json({ error: "Failed to send message." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
