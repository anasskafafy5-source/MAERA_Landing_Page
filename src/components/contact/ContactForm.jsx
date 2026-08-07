"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  contactEmailPattern,
  contactFormLimits,
} from "../../../data/contact";
import ContactField from "./ContactField";

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < contactFormLimits.name.min)
    errors.name = "Please enter at least 2 characters.";
  else if (name.length > contactFormLimits.name.max)
    errors.name = "Please keep your name under 80 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (
    email.length > contactFormLimits.email.max ||
    !contactEmailPattern.test(email)
  )
    errors.email = "Please enter a valid email address.";

  if (!subject) errors.subject = "Please enter a subject.";
  else if (subject.length < contactFormLimits.subject.min)
    errors.subject = "Please enter at least 2 characters.";
  else if (subject.length > contactFormLimits.subject.max)
    errors.subject = "Please keep the subject under 150 characters.";

  if (!message) errors.message = "Please enter a message.";
  else if (message.length < contactFormLimits.message.min)
    errors.message = "Please enter at least 20 characters.";
  else if (message.length > contactFormLimits.message.max)
    errors.message = "Please keep the message under 5,000 characters.";

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const formRef = useRef(null);
  const statusRef = useRef(null);
  const reduceMotion = Boolean(useReducedMotion());

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name])
      setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== "idle" && status !== "submitting") setStatus("idle");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    setStatus("idle");

    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() =>
        formRef.current?.querySelector('[aria-invalid="true"]')?.focus(),
      );
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          website: values.website,
        }),
      });

      if (!response.ok) throw new Error("Contact request failed");

      setValues(initialValues);
      setErrors({});
      setStatus("success");
      window.requestAnimationFrame(() => statusRef.current?.focus());
    } catch {
      setStatus("error");
      window.requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  const isSubmitting = status === "submitting";

  return (
    <motion.form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
      className="relative w-full lg:pt-2"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: reduceMotion ? 0 : 0.76,
        delay: reduceMotion ? 0 : 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className="absolute -left-[10000px] top-auto size-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-x-8">
        <ContactField
          name="name"
          label="Full Name"
          type="text"
          autoComplete="name"
          maxLength={contactFormLimits.name.max}
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
        <ContactField
          name="email"
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={contactFormLimits.email.max}
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <div className="sm:col-span-2">
          <ContactField
            name="subject"
            label="Subject"
            type="text"
            maxLength={contactFormLimits.subject.max}
            value={values.subject}
            onChange={handleChange}
            error={errors.subject}
          />
        </div>
        <div className="sm:col-span-2">
          <ContactField
            name="message"
            label="Message"
            multiline
            rows={6}
            maxLength={contactFormLimits.message.max}
            value={values.message}
            onChange={handleChange}
            error={errors.message}
          />
        </div>
      </div>

      <div className="mt-9 flex flex-col items-start gap-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 min-w-44 items-center justify-center border border-foreground bg-foreground px-7 py-3 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-surface transition-colors hover:bg-transparent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>

        <div
          ref={statusRef}
          tabIndex={-1}
          role={status === "error" ? "alert" : "status"}
          aria-live={status === "error" ? "assertive" : "polite"}
          className="max-w-sm text-sm leading-6 outline-none"
        >
          {status === "success" && (
            <p className="text-success">
              Thank you. Your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p className="text-danger">
              We could not send your message. Please try again.
            </p>
          )}
        </div>
      </div>
    </motion.form>
  );
}
