import nodemailer from "nodemailer";
import { smtpPassword } from "@/lib/smtpPassword";

// Every enquiry form on this site posts here.
// 1. The lead is emailed to LEAD_TO with "MYSORE LEAD" in the subject.
// 2. A copy goes to the existing enquiry system, as before.
// Mail settings come from the server environment: SMTP_USER and SMTP_PASS are required.
// SMTP_HOST, SMTP_PORT, LEAD_TO and ENQUIRY_API_URL are optional.

const SITE = "nakshatranamahacreations.in";
const LEAD_TO = process.env.LEAD_TO || "info@nakshatranamahacreations.com";
const API_URL = process.env.ENQUIRY_API_URL || "https://api.nakshatranamahacreations.in/api/enquiries";

const line = (v, max = 200) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

async function emailLead(lead) {
  const { SMTP_USER } = process.env;
  const SMTP_PASS = smtpPassword();
  if (!SMTP_USER || !SMTP_PASS) throw new Error("SMTP_USER and SMTP_PASS are not set");
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
  const time = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  await transport.sendMail({
    from: { name: "NNC Mysore Website", address: SMTP_USER },
    to: LEAD_TO,
    replyTo: lead.email || undefined,
    subject: `MYSORE LEAD: ${lead.service || "Website enquiry"} - ${lead.name}`,
    text: [
      `This lead is from the MYSORE website (${SITE}).`,
      "",
      `Name: ${lead.name}`,
      `Phone: ${lead.phone}`,
      `Email: ${lead.email || "Not given"}`,
      `Company: ${lead.company || "Not given"}`,
      `Service: ${lead.service || "Not given"}`,
      `Customer's city: ${lead.city || "Not given"}`,
      ...(lead.details.length ? lead.details.map((d) => `${d.label}: ${d.value}`) : [`Message: ${lead.message || "Not given"}`]),
      "",
      `Page: ${lead.page || "Not known"}`,
      `Time: ${time} (India)`,
    ].join("\n"),
  });
}

async function saveToApi(body) {
  const send = (type, data) =>
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": type, Accept: "application/json" },
      body: data,
      signal: AbortSignal.timeout(8000),
    });
  let res = await send("application/json", JSON.stringify(body));
  if (res.status >= 400) {
    // Some versions of the API accept only form data
    const form = new URLSearchParams(Object.entries(body).map(([k, v]) => [k, String(v ?? "")]));
    res = await send("application/x-www-form-urlencoded", form);
  }
  if (!res.ok) throw new Error(`Enquiry API returned ${res.status}`);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });

  const input = req.body && typeof req.body === "object" ? req.body : {};
  const email = line(input.email, 120);
  const lead = {
    name: line(input.name, 80),
    phone: line(input.phoneNo || input.phone, 20),
    email: /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ? email : "",
    company: line(input.companyName, 120),
    service: line(input.service || input.subject, 80),
    city: line(input.city, 80),
    message: line(input.message, 2000),
    // The Get a Quote form sends its answers one by one, so each gets its own line in the email
    details: (Array.isArray(input.details) ? input.details : [])
      .slice(0, 20)
      .map((d) => ({ label: line(d?.label, 60), value: line(d?.value, 1000) }))
      .filter((d) => d.label && d.value),
    page: line(req.headers.referer, 300).split("?")[0],
  };
  const digits = lead.phone.replace(/\D/g, "").length;
  if (!lead.name || digits < 8 || digits > 15) {
    return res.status(400).json({ message: "Please enter your name and a valid phone number." });
  }

  const { details: _details, ...rest } = input;
  const body = { ...rest, sourceDomain: input.sourceDomain || "nakshatra.in" };
  if (body.phoneNo && !body.phone) body.phone = body.phoneNo;

  // Run both together. The visitor waits for the older system only when the email could not be sent.
  const saved = saveToApi(body).then(() => true, (err) => {
    console.error("[enquiry] API copy failed:", err.message);
    return false;
  });
  const emailed = await emailLead(lead).then(() => true, (err) => {
    console.error("[enquiry] email failed:", err.message);
    return false;
  });

  if (emailed || (await saved)) return res.status(201).json({ message: "Enquiry received" });
  return res.status(502).json({ message: "The enquiry service is not available." });
}
