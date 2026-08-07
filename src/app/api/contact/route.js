import { Resend } from "resend";

import {
  contactEmailPattern,
  contactFormLimits,
} from "../../../../data/contact";

const MAX_REQUEST_BYTES = 25000;

function escapeHtml(value) {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };

  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function normalizeSingleLine(value) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}

function validatePayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { error: "Invalid request." };
  }

  const values = {
    name: normalizeSingleLine(payload.name),
    email: normalizeSingleLine(payload.email).toLowerCase(),
    subject: normalizeSingleLine(payload.subject),
    message: typeof payload.message === "string" ? payload.message.trim() : "",
  };

  if (
    values.name.length < contactFormLimits.name.min ||
    values.name.length > contactFormLimits.name.max ||
    values.email.length > contactFormLimits.email.max ||
    !contactEmailPattern.test(values.email) ||
    values.subject.length < contactFormLimits.subject.min ||
    values.subject.length > contactFormLimits.subject.max ||
    values.message.length < contactFormLimits.message.min ||
    values.message.length > contactFormLimits.message.max
  ) {
    return { error: "Please check the submitted fields." };
  }

  return { values };
}

export async function POST(request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return Response.json(
      { message: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_REQUEST_BYTES) {
    return Response.json({ message: "Request is too large." }, { status: 413 });
  }

  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).length > MAX_REQUEST_BYTES) {
      return Response.json({ message: "Request is too large." }, { status: 413 });
    }

    let payload;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return Response.json({ message: "Invalid JSON request." }, { status: 400 });
    }

    if (
      payload &&
      typeof payload === "object" &&
      typeof payload.website === "string" &&
      payload.website.trim()
    ) {
      return Response.json({ success: true, message: "Message received." });
    }

    const result = validatePayload(payload);
    if (result.error) {
      return Response.json({ message: result.error }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;
    if (!apiKey || !contactEmail) {
      return Response.json(
        { message: "Contact service is unavailable." },
        { status: 503 },
      );
    }

    const { name, email, subject, message } = result.values;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "MAÉRA <onboarding@resend.dev>",
      to: [contactEmail],
      replyTo: email,
      subject: `MAÉRA Contact — ${subject}`,
      text: `New message from the MAÉRA website\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <h2>New message from the MAÉRA website</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    });

    if (error) {
      return Response.json(
        { message: "Failed to send message." },
        { status: 502 },
      );
    }

    return Response.json({
      success: true,
      message: "Message sent successfully.",
    });
  } catch {
    return Response.json(
      { message: "We could not send your message." },
      { status: 500 },
    );
  }
}
