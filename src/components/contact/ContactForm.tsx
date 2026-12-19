"use client";

import { useActionState, type ReactNode } from "react";
import { sendContact, type ContactState, type Field } from "@/app/[locale]/contact/actions";
import styles from "./ContactForm.module.css";

export type ContactLabels = {
  name: string; email: string; company: string; offer: string; offerUnsure: string;
  country: string; language: string; more: string; message: string; messagePlaceholder: string;
  submit: string; sending: string; success: string; error: string; required: string; invalidEmail: string;
};

type Props = {
  labels: ContactLabels;
  /** Offers to choose from: [id, name]. */
  offers: [string, string][];
  languages: [string, string][];
  defaultOffer?: string;
  locale: string;
  /** Page the visitor came from (offer or demo), sent along with the request. */
  source?: string;
  privacy: ReactNode;
  /** Shown after a successful request (the booking link), by call language as named in `languages`. */
  after: Record<string, ReactNode>;
};

export function ContactForm({ labels, offers, languages, defaultOffer, locale, source, privacy, after }: Props) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });

  const pageLanguage = languages.find(([code]) => code === locale)?.[1] ?? "";

  if (state.status === "success") {
    return (
      <div className={`glass ${styles.form}`} role="status">
        <p className={`serif ${styles.success}`}>{labels.success}</p>
        {after[state.fields?.language ?? ""] ?? after[pageLanguage]}
      </div>
    );
  }

  const v = state.fields ?? {};
  const err = (f: Field) => state.errors?.[f];
  const errorText = (f: Field) => (err(f) === "invalidEmail" ? labels.invalidEmail : labels.required);
  const a11y = (f: Field) =>
    err(f) ? { "aria-invalid": true as const, "aria-describedby": `${f}-error` } : {};
  const message = (f: Field) =>
    err(f) && (
      <span id={`${f}-error`} className={styles.fieldError}>
        {errorText(f)}
      </span>
    );

  return (
    <form action={action} className={`glass ${styles.form}`} noValidate>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="source" value={source ?? ""} />
      <div className={styles.row}>
        <label>
          {labels.name}
          <input name="name" required autoComplete="name" defaultValue={v.name} {...a11y("name")} />
          {message("name")}
        </label>
        <label>
          {labels.email}
          <input name="email" type="email" required autoComplete="email" defaultValue={v.email} {...a11y("email")} />
          {message("email")}
        </label>
      </div>
      <label>
        {labels.message}
        <textarea name="message" required rows={5} placeholder={labels.messagePlaceholder} defaultValue={v.message} {...a11y("message")} />
        {message("message")}
      </label>
      {/* Optional fields stay folded: three fields are enough to write. They are sent either way. */}
      <details className={styles.more}>
        <summary>{labels.more}</summary>
        <div className={styles.row}>
          <label>
            {labels.company}
            <input name="company" autoComplete="organization" defaultValue={v.company} />
          </label>
          <label>
            {labels.country}
            <input name="country" autoComplete="country-name" defaultValue={v.country} />
          </label>
        </div>
        <div className={styles.row}>
          <label>
            {labels.offer}
            <select name="offer" defaultValue={v.offer ?? defaultOffer ?? ""}>
              <option value="">{labels.offerUnsure}</option>
              {offers.map(([id, name]) => (
                <option key={id} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            {labels.language}
            <select name="language" defaultValue={v.language ?? pageLanguage}>
              {languages.map(([code, name]) => (
                <option key={code} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </details>
      <input className={styles.trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state.status === "error" && (
        <p className={styles.error} role="alert">
          {labels.error}
        </p>
      )}
      <div className={styles.submit}>
        <button type="submit" className="btn btn-lg" disabled={pending}>
          {pending ? labels.sending : labels.submit}
        </button>
        <p className={styles.privacy}>{privacy}</p>
      </div>
    </form>
  );
}
