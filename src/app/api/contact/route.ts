import { NextResponse } from "next/server";
import { getDb, mongoConfigured } from "@/lib/mongo";

export const dynamic = "force-dynamic";

interface ContactBody {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

export async function POST(request: Request) {
  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const service = (body.service || "").trim();
  const message = (body.message || "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and message are required." },
      { status: 400 },
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (mongoConfigured()) {
    try {
      const db = await getDb();
      await db.collection("messages").insertOne({
        name,
        email,
        service,
        message,
        createdAt: new Date(),
        source: "portfolio-contact-form",
      });
      return NextResponse.json({
        ok: true,
        stored: true,
        message: "Message received. Dev replies within one business day.",
      });
    } catch {
      // Fall through to the honest fallback below.
    }
  }

  return NextResponse.json({
    ok: false,
    stored: false,
    fallback: true,
    message:
      "The message store is not connected yet, so nothing was saved here. Please send this on WhatsApp or email instead, the buttons below carry your text over.",
    whatsapp: `https://wa.me/2349032811254?text=${encodeURIComponent(
      `Hi Dev, I am ${name}. I need: ${service || "a project"}. ${message}`,
    )}`,
    mailto: `mailto:aimdev.xyz@gmail.com?subject=${encodeURIComponent(
      `Project enquiry from ${name}`,
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`,
    )}`,
  });
}
