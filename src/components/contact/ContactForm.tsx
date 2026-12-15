"use client";

import { useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { sendMail, type Mail } from "@/lib/api";
import { buttonClass } from "@/lib/styles";

const INITIAL: Mail = { name: "", email: "", message: "" };

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const fieldClass =
  "w-full border-2 border-neutral-300 bg-white px-4 py-3 text-base text-neutral-900 transition-colors placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:focus:border-white";

const labelClass = "mb-1.5 block text-sm font-semibold tracking-wide text-neutral-700 uppercase dark:text-neutral-300";

export function ContactForm() {
  const [values, setValues] = useState<Mail>(INITIAL);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ kind: "sending" });
    try {
      await sendMail(values);
      setValues(INITIAL);
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Failed sending email" });
    }
  };

  const sending = status.kind === "sending";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your name
          </label>
          <input id="name" name="name" required autoComplete="name" value={values.name} onChange={onChange} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Your email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={onChange}
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={values.message}
          onChange={onChange}
          className={`${fieldClass} resize-y`}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={sending} className={buttonClass("solid", "min-w-32")}>
          {sending ? (
            <span className="size-5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-label="Sending" />
          ) : (
            "Send"
          )}
        </button>

        {(status.kind === "sent" || status.kind === "error") && (
          <p
            role="status"
            className={`inline-flex items-center gap-3 text-sm font-semibold ${
              status.kind === "sent" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
            }`}
          >
            {status.kind === "sent" ? "Email sent successfully!" : status.message}
            <button type="button" onClick={() => setStatus({ kind: "idle" })} aria-label="Dismiss" className="opacity-70 hover:opacity-100">
              <RxCross1 />
            </button>
          </p>
        )}
      </div>
    </form>
  );
}
