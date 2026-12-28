import { useState, type ChangeEvent, type FormEvent } from "react";
import { site } from "../site";
import { validateContact, type ContactErrors, type ContactPayload } from "../shared/contact";

const empty: ContactPayload = { name: "", company: "", contact: "", makes: "" };
const FIELDS = Object.keys(empty) as (keyof ContactPayload)[];

const inputClass =
  "w-full border-b border-fg/30 bg-transparent py-3 text-lg text-fg outline-none transition-colors placeholder:text-fg/40 focus:border-gold-500 aria-[invalid=true]:border-red-400";

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const showErrors = (found: ContactErrors) => {
    setErrors(found);
    const first = FIELDS.find((k) => found[k]);
    if (first) document.getElementById(`field-${first}`)?.focus();
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const website = new FormData(e.currentTarget).get("website");
    const found = validateContact(form);
    showErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, website }),
      });
      const body = (await res.json()) as { ok?: boolean; errors?: ContactErrors };
      if (body.errors) {
        setStatus("idle");
        showErrors(body.errors);
      } else {
        setStatus(res.ok && body.ok ? "sent" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-3xl border border-fg/10 bg-canvas p-8 md:p-12">
        <h3 className="display text-4xl">Thank you, {form.name.trim()}.</h3>
        <p className="mt-6 max-w-xl text-lg text-fg/85">
          Your message has been sent. I will reply to {form.contact.trim()}.
        </p>
        <button
          type="button"
          className="btn-ghost mt-8"
          onClick={() => {
            setForm(empty);
            setStatus("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const field = (k: keyof ContactPayload) => ({
    id: `field-${k}`,
    name: k,
    value: form[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((s) => ({ ...s, [k]: e.target.value }));
      setErrors((s) => ({ ...s, [k]: undefined }));
    },
    className: inputClass,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `field-${k}-error` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-fg/10 bg-canvas p-6 md:p-12">
      <div className="grid gap-8 md:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input {...field("name")} autoComplete="name" required />
        </Field>
        <Field id="company" label="Company (optional)" error={errors.company}>
          <input {...field("company")} autoComplete="organization" />
        </Field>
      </div>
      <div className="mt-8">
        <Field id="contact" label="Email or WhatsApp" error={errors.contact}>
          <input {...field("contact")} placeholder="you@company.com or +971…" required />
        </Field>
      </div>
      <div className="mt-8">
        <Field id="makes" label="What you make" error={errors.makes}>
          <textarea
            {...field("makes")}
            rows={4}
            placeholder="For example: team kits, kitchens, an apartment tower"
            required
          />
        </Field>
      </div>

      {/* Hidden from people; bots fill it in. */}
      <div className="hidden" aria-hidden>
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-sm text-sm text-fg/75">
          Your details are emailed to me and used only to reply to you.
        </p>
        <button type="submit" className="btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
          <span aria-hidden className="arrow">→</span>
        </button>
      </div>

      <div role="alert">
        {status === "failed" && (
          <p className="mt-8 rounded-2xl border border-red-400/60 p-5 text-fg">
            Your message was not sent. Please try again, or use{" "}
            <a className="underline" href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a> or{" "}
            <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`field-${id}`} className="mb-1 block font-mono text-xs uppercase tracking-[0.14em] text-fg/75">
        {label}
      </label>
      {children}
      {error && (
        <p id={`field-${id}-error`} className="mt-2 text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
