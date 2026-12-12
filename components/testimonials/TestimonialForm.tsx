"use client";

import { ArrowUpRight, Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { TestimonialFormContent } from "@/types/testimonials";

type Feedback = { type: "success" | "error"; message: string };

export function TestimonialForm({
  content,
  email,
}: {
  content: TestimonialFormContent;
  email: string;
}) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>();
  const shown = hover || rating;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    setFeedback(undefined);
    if (!form.checkValidity() || rating < 1) {
      form.reportValidity();
      setFeedback({ type: "error", message: content.invalid });
      return;
    }
    // Static site: never simulate a successful submission.
    if (!email || email.endsWith(".example")) {
      setFeedback({ type: "error", message: content.notConfigured });
      return;
    }
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const body = [
      `${content.labels.name}: ${data.name}`,
      `${content.labels.rating}: ${rating}/5`,
      "",
      data.comment,
    ].join("\n");
    setBusy(true);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Testimonial — ${data.name}`)}&body=${encodeURIComponent(body)}`;
    setTimeout(() => {
      setBusy(false);
      setFeedback({ type: "success", message: content.opened });
    }, 600);
  }

  return (
    <form className="enquiry-form testimonial-form" onSubmit={submit} aria-busy={busy} noValidate>
      <div className="fields">
        <label className="full-field">
          <span>{content.labels.name}</span>
          <input name="name" required autoComplete="name" minLength={2} maxLength={120} />
        </label>
        <fieldset className="full-field rating-field">
          <legend>{content.labels.rating}</legend>
          <div className="rating-input" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((value) => (
              <label key={value} onMouseEnter={() => setHover(value)}>
                <input
                  type="radio"
                  name="rating"
                  value={value}
                  required
                  checked={rating === value}
                  onChange={() => setRating(value)}
                />
                <Star
                  size={30}
                  strokeWidth={1.4}
                  className={value <= shown ? "is-filled" : ""}
                  aria-hidden="true"
                />
                <span className="sr-only">
                  {value} {value === 1 ? content.ratingOption : content.ratingOptions}
                </span>
              </label>
            ))}
            {rating > 0 && <span className="rating-value">{rating}/5</span>}
          </div>
        </fieldset>
        <label className="full-field">
          <span>{content.labels.comment}</span>
          <textarea name="comment" required rows={6} minLength={20} maxLength={600} />
          <small>{content.commentHint}</small>
        </label>
        <div className="full-field consent-field">
          <label className="consent">
            <input name="consent" type="checkbox" required />
            <span>{content.consent}</span>
          </label>
        </div>
      </div>
      <button className="button" disabled={busy}>
        <span>{busy ? content.sending : content.submit}</span>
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
