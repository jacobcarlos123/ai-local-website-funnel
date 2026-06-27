"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
// import { siteConfig } from "../lib/config"; // <- uncomment when connecting a real email tool

// Email capture form.
//
// FOR NOW: this is a PLACEHOLDER. On submit it just redirects the
// visitor to /thank-you. It does NOT save the email anywhere yet.
//
// ============================================================
//  HOW TO CONNECT A REAL EMAIL TOOL LATER (pick ONE):
// ============================================================
//  Option A — Tally or Airtable form:
//    Easiest path: replace this whole component on the page with
//    an embedded Tally/Airtable form, OR point the submit at your
//    form. Set siteConfig.emailFormEndpoint in lib/config.js.
//
//  Option B — ConvertKit / MailerLite:
//    Put your form's "action" URL in siteConfig.emailFormEndpoint,
//    then in handleSubmit below, POST the form data to it before
//    redirecting. Example:
//
//      await fetch(siteConfig.emailFormEndpoint, {
//        method: "POST",
//        headers: { "Content-Type": "application/json" },
//        body: JSON.stringify({ firstName, email }),
//      });
//
//  Until then, leave it as-is — a placeholder redirect is fine
//  for launching and testing the funnel flow.
// ============================================================
export default function EmailCaptureForm() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    // TODO (later): send { firstName, email } to your email tool here.
    // See siteConfig.emailFormEndpoint in lib/config.js.

    // For now: just move the visitor to the thank-you page.
    router.push("/thank-you");
  }

  return (
    <form className="email-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="firstName"
        placeholder="First name"
        aria-label="First name"
        required
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <input
        type="email"
        name="email"
        placeholder="Email address"
        aria-label="Email address"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit" className="btn btn-primary btn-block">
        Download the Free Checklist
      </button>
      <p className="form-microcopy">
        No spam. Just the checklist and helpful tips. Unsubscribe anytime.
      </p>
    </form>
  );
}
