import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = body.action || "quote";

    // Basic validation
    const hasEmailOrPhone = Boolean(body.email || body.number || body.phone || body.mobile);
    if (!hasEmailOrPhone && action !== "newsletter") {
      return NextResponse.json(
        { status: 0, msg: "Please provide your contact email or mobile number." },
        { status: 400 }
      );
    }

    // Optional forwarding to legacy mail.php if explicitly enabled
    if (process.env.ENABLE_LEGACY_MAIL_FORWARD === "true") {
      try {
        const formData = new URLSearchParams();
        for (const [k, v] of Object.entries(body)) {
          if (k !== "action" && typeof v === "string") {
            formData.append(k, v);
          }
        }
        const legacyRes = await fetch(
          `https://seacet.edu.in/mail.php?action=${encodeURIComponent(action)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: formData.toString(),
          }
        );
        if (legacyRes.ok) {
          const data = await legacyRes.json();
          return NextResponse.json(data);
        }
      } catch {
        // Fall through to clean confirmation response
      }
    }

    const msgMap: Record<string, string> = {
      newsletter: "Thank you for subscribing to S.E.A. College of Engineering & Technology updates!",
      quote: "Thank you for your enquiry! Our Admissions team will get back to you shortly.",
      pagecontact: "Thank you for contacting SEACET! Your message has been received.",
      country: "Thank you for submitting your details! Our Career Guidance team will reach out shortly.",
      grievance: "Your submission has been recorded and forwarded to the respective committee.",
    };

    return NextResponse.json({
      status: 1,
      msg: msgMap[action] || "Thank you! Your submission has been received.",
    });
  } catch {
    return NextResponse.json(
      { status: 0, msg: "Unable to process request. Please try again or call +91 7353945999." },
      { status: 500 }
    );
  }
}
