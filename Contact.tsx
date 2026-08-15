"use client";

import { useState, FormEvent } from "react";
import { services } from "@/lib/config";
import { cn } from "@/lib/utils";

type FormState = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim() || undefined,
      company: String(formData.get("company") || "").trim() || undefined,
      service: String(formData.get("service") || "").trim() || undefined,
      message: String(formData.get("message") || "").trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submission failed");
      }

      setState("success");
      form.reset();
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 py-24 md:py-32 px-5 md:px-8 border-t border-border"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-accent/70 text-xs tracking-[0.4em] uppercase font-mono">
            Contact
          </span>
          <h2
            id="contact-heading"
            className="mt-3 text-3xl md:text-5xl font-light text-white"
          >
            LET&apos;S CONNECT.
          </h2>
        </div>

        {state === "success" ? (
          <div
            className="text-center py-12 border border-accent/30 bg-accent/5"
            role="status"
          >
            <p className="text-accent text-lg">Enquiry received.</p>
            <p className="mt-2 text-muted text-sm">
              Our team will respond shortly.
            </p>
            <button
              type="button"
              onClick={() => setState("idle")}
              className="mt-6 text-xs tracking-widest uppercase text-white/70 hover:text-white"
            >
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" />
              <Field label="Company" name="company" />
            </div>

            <div>
              <label
                htmlFor="service"
                className="block text-xs tracking-widest uppercase text-muted mb-2"
              >
                Service
              </label>
              <select
                id="service"
                name="service"
                className="w-full bg-surface border border-border px-4 py-3 text-sm text-white focus:outline-none focus:border-accent transition-colors appearance-none"
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs tracking-widest uppercase text-muted mb-2"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full bg-surface border border-border px-4 py-3 text-sm text-white focus:outline-none focus:border-accent transition-colors resize-y min-h-[120px]"
              />
            </div>

            {state === "error" && (
              <p className="text-red-400 text-sm" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={state === "submitting"}
              className={cn(
                "w-full sm:w-auto px-10 py-3.5 text-xs tracking-[0.2em] uppercase bg-accent text-background font-medium transition-all",
                state === "submitting" && "opacity-60 cursor-not-allowed"
              )}
            >
              {state === "submitting" ? "Sending..." : "Send Enquiry"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs tracking-widest uppercase text-muted mb-2"
      >
        {label}
        {required && " *"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full bg-surface border border-border px-4 py-3 text-sm text-white focus:outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}
