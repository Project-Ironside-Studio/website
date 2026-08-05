import { Resend } from "resend";

const CONTACT_EMAIL = "Contact@projectironside.com";
const FROM_ADDRESS = "Project Ironside <noreply@projectironside.com>";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const debug = {
    isUndefined: apiKey === undefined,
    rawLength: apiKey?.length ?? 0,
    trimmedLength: apiKey?.trim().length ?? 0,
    startsWithRe: apiKey?.trim().startsWith("re_") ?? false,
  };

  if (!apiKey || !apiKey.trim()) {
    return Response.json(
      { error: "Email is not configured yet.", debug },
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
    return Response.json(
      { error: "Failed to send message.", debug: { ...debug, resendError: error.message } },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
