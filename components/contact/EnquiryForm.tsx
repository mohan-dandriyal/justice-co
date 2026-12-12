"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type Feedback = { type: "success" | "error"; message: string };

export interface EnquiryConfig {
  email: string;
  submit: string;
  labels: Record<
    "name" | "email" | "phone" | "practice" | "message" | "date" | "time" | "format",
    string
  >;
  messageHint: string;
  practices: { slug: string; title: string }[];
  formats: string[];
  notice: string;
  privacy: string;
  text: {
    selectPractice: string;
    selectFormat: string;
    sending: string;
    privacyLink: string;
    invalid: string;
    pastDate: string;
    opened: string;
    notConfigured: string;
  };
}

function today() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function EnquiryForm({
  kind,
  practice,
  config,
}: {
  kind: "contact" | "consultation";
  practice?: string;
  config: EnquiryConfig;
}) {
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>();
  const isConsultation = kind === "consultation";
  const { labels, text } = config;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    setFeedback(undefined);

    if (!form.checkValidity()) {
      form.reportValidity();
      setFeedback({ type: "error", message: text.invalid });
      return;
    }
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (isConsultation && data.date < today()) {
      setFeedback({ type: "error", message: text.pastDate });
      return;
    }
    // No backend: never simulate a successful submission.
    if (!config.email || config.email.endsWith(".example")) {
      setFeedback({ type: "error", message: text.notConfigured });
      return;
    }

    setBusy(true);
    const area = config.practices.find(({ slug }) => slug === data.practice)?.title ?? "";
    const lines = [
      `${labels.name}: ${data.name}`,
      `${labels.email}: ${data.email}`,
      `${labels.phone}: ${data.phone}`,
      `${labels.practice}: ${area}`,
      ...(isConsultation
        ? [
            `${labels.date}: ${data.date}`,
            `${labels.time}: ${data.time}`,
            `${labels.format}: ${data.format}`,
          ]
        : []),
      "",
      data.message,
    ];
    const subject = `${isConsultation ? "Consultation request" : "Enquiry"} — ${area}`;
    window.location.href = `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setTimeout(() => {
      setBusy(false);
      setFeedback({ type: "success", message: text.opened });
    }, 600);
  }

  return (
    <form className="enquiry-form" onSubmit={submit} aria-busy={busy} noValidate>
      {isConsultation && <p className="form-notice">{config.notice}</p>}
      <div className="fields">
        <label>
          <span>{labels.name}</span>
          <input name="name" required autoComplete="name" minLength={2} maxLength={120} />
        </label>
        <label>
          <span>{labels.email}</span>
          <input name="email" required type="email" autoComplete="email" maxLength={254} />
        </label>
        <label>
          <span>{labels.phone}</span>
          <input
            name="phone"
            required
            type="tel"
            autoComplete="tel"
            minLength={7}
            maxLength={25}
            pattern="[+\d() .\-]{7,25}"
          />
        </label>
        <label>
          <span>{labels.practice}</span>
          <select name="practice" required defaultValue={practice ?? ""}>
            <option value="" disabled>
              {text.selectPractice}
            </option>
            {config.practices.map(({ slug, title }) => (
              <option key={slug} value={slug}>
                {title}
              </option>
            ))}
          </select>
        </label>
        {isConsultation && (
          <>
            <label>
              <span>{labels.date}</span>
              <input name="date" type="date" required />
            </label>
            <label>
              <span>{labels.time}</span>
              <input name="time" type="time" required />
            </label>
            <label className="full-field">
              <span>{labels.format}</span>
              <select name="format" defaultValue="" required>
                <option value="" disabled>
                  {text.selectFormat}
                </option>
                {config.formats.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </>
        )}
        <label className="full-field">
          <span>{labels.message}</span>
          <textarea name="message" required rows={5} minLength={10} maxLength={2000} />
          <small>{config.messageHint}</small>
        </label>
        {isConsultation && (
          <div className="full-field consent-field">
            <label className="consent">
              <input name="consent" type="checkbox" required />
              <span>{config.privacy}</span>
            </label>
            <Link className="text-link" href="/privacy-policy">
              {text.privacyLink}
            </Link>
          </div>
        )}
      </div>
      <button className="button" disabled={busy}>
        <span>{busy ? text.sending : config.submit}</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {feedback && (
        <p
          className={`feedback feedback-${feedback.type}`}
          role={feedback.type === "error" ? "alert" : "status"}
        >
          {feedback.message}
        </p>
      )}
    </form>
  );
}
