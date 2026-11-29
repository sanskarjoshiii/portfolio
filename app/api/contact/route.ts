import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

import { profile } from "@/lib/content/profile"

type ContactPayload = {
  email?: string
  message?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const GMAIL_HOST = "smtp.gmail.com"

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}

/** Visitor text is untrusted: without this it could inject links or markup. */
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char])
}

export async function POST(request: Request) {
  let data: ContactPayload
  try {
    data = await request.json()
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    )
  }

  const email = String(data.email || "").trim()
  const message = String(data.message || "").trim()

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 })
  }

  if (message.length < 10) {
    return NextResponse.json(
      { error: "Message is too short." },
      { status: 400 }
    )
  }

  // Defaults to sending from the profile's own Gmail account, so an app
  // password in SMTP_PASS is the only setting required.
  const host = process.env.SMTP_HOST || GMAIL_HOST
  const port = Number(process.env.SMTP_PORT || 465)
  const user = process.env.SMTP_USER || profile.email
  const rawPass = process.env.SMTP_PASS
  // Google displays app passwords in groups of four; the spaces are not
  // part of the password.
  const pass = host === GMAIL_HOST ? rawPass?.replace(/\s/g, "") : rawPass
  const rawFrom = process.env.SMTP_FROM || user
  const to = process.env.CONTACT_TO || profile.email
  const isDev = process.env.NODE_ENV !== "production"
  const isPortValid = Number.isFinite(port) && port > 0

  const missing = [
    !isPortValid && "SMTP_PORT",
    !pass && "SMTP_PASS",
  ].filter(Boolean)

  if (missing.length > 0) {
    return NextResponse.json(
      {
        error: isDev
          ? `Email service is not configured: ${missing.join(", ")}.`
          : "Email service is not configured.",
      },
      { status: 500 }
    )
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })

  try {
    if (isDev) {
      await transporter.verify()
    }
    const from = /@/.test(rawFrom) ? rawFrom : user
    await transporter.sendMail({
      from,
      to,
      replyTo: email,
      subject: "New portfolio message",
      text: `From: ${email}\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(email)}</p><p>${escapeHtml(
        message
      ).replace(/\n/g, "<br />")}</p>`,
    })
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Contact email failed:", error)
    const detail =
      isDev && error instanceof Error ? ` ${error.message}` : ""
    return NextResponse.json(
      { error: `Failed to send message.${detail}` },
      { status: 500 }
    )
  }
}
