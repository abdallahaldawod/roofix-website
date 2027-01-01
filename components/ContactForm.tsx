"use client";

import { useFormStatus } from "react-dom";
import { useActionState, useEffect, useRef, useState } from "react";
import CustomSelect from "@/components/CustomSelect";
import FieldError from "@/components/FieldError";
import AddressAutocomplete from "@/components/AddressAutocomplete";
import { submitContactForm } from "@/app/contact/actions";
import { trackLeadSubmit } from "@/lib/analytics/ga4";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";

const DEFAULT_SERVICE_OPTIONS = [
  "New Roof",
  "Re-Roof",
  "Roof Restoration",
  "Gutters",
  "Repairs",
  "Inspections",
  "Other",
];

const PROJECT_TYPE_OPTIONS = [
  "Residential",
  "Commercial",
  "Strata",
];

type FormState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  formData?: {
    name: string;
    email: string;
    suburb: string;
    message: string;
    phone: string;
    projectType: string;
    service: string;
  };
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn btn-accent w-full disabled:opacity-50 sm:w-auto sm:px-10"
    >
      {pending ? "Sending…" : "Send request"}
    </button>
  );
}

type ContactFormProps = {
  /** Service options for the dropdown (e.g. from Firestore). Falls back to default list if empty. */
  serviceOptions?: string[];
};

export default function ContactForm(props?: ContactFormProps) {
  const serviceOptions = (props?.serviceOptions?.length ? props.serviceOptions! : DEFAULT_SERVICE_OPTIONS);
  const [state, formAction] = useActionState(submitContactForm, { success: false });
  const [phase, setPhase] = useState<"form" | "exiting" | "success">("form");
  const [successMounted, setSuccessMounted] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [suburb, setSuburb] = useState("");
  const [message, setMessage] = useState("");
  const [projectType, setProjectType] = useState("");
  const [service, setService] = useState("");
  const [phone, setPhone] = useState("");
  const exitTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setFieldErrors(state.fieldErrors ?? {});
  }, [state.fieldErrors]);

  useEffect(() => {
    if (state.success) trackLeadSubmit();
  }, [state.success]);

  useEffect(() => {
    if (state.success && phase === "form") setPhase("exiting");
  }, [state.success, phase]);

  useEffect(() => {
    if (phase === "exiting") {
      exitTimeoutRef.current = setTimeout(() => setPhase("success"), 580);
      return () => {
        if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
      };
    }
  }, [phase]);

  useEffect(() => {
    if (phase === "success") {
      const t = requestAnimationFrame(() => setSuccessMounted(true));
      return () => cancelAnimationFrame(t);
    } else {
      setSuccessMounted(false);
    }
  }, [phase]);

  useEffect(() => {
    if (state.formData) {
      setName(state.formData.name);
      setEmail(state.formData.email);
      setSuburb(state.formData.suburb);
      setMessage(state.formData.message);
      setPhone(state.formData.phone);
      setProjectType(state.formData.projectType);
      setService(state.formData.service);
    }
  }, [state.formData]);

  /** Remove readonly on first interaction so Safari doesn't show contact autofill (fields start readonly). */
  const removeReadOnly = (e: React.FocusEvent<HTMLInputElement> | React.MouseEvent<HTMLInputElement> | React.TouchEvent<HTMLInputElement>) => {
    e.currentTarget.removeAttribute("readOnly");
  };

  function clearFieldError(field: keyof NonNullable<FormState["fieldErrors"]>) {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  const successBlock = (
    <div role="status" className={`bg-zinc p-8 transition-opacity duration-300 ${successMounted ? "opacity-100" : "opacity-0"}`}>
      <svg className="h-14 w-14 rounded-[3px] bg-accent p-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24" aria-hidden>
        <path className="contact-success-tick" d="M5 13l4 4L19 7" />
      </svg>
      <h3 className="display mt-5 text-2xl">Request sent</h3>
      <p className="mt-2 text-lg text-slate">Thanks for getting in touch. We&apos;ll get back to you within 24 hours.</p>
      <p className="mt-4">
        Need a quicker response? Call{" "}
        <TrackedPhoneLink href="tel:0497777755" location="contact_success" className="link">0497 777 755</TrackedPhoneLink>
      </p>
    </div>
  );

  if (phase === "success") return successBlock;

  return (
    <div className={`overflow-hidden transition-all duration-500 ease-out ${phase === "exiting" ? "max-h-0 opacity-0" : "max-h-[2000px] opacity-100"}`}>
      <form action={formAction} noValidate className="space-y-5" autoComplete="nope">
      {state.error && (
        <div className="rounded-[3px] bg-[#fdecea] px-4 py-3 font-semibold text-[#b42318]" role="alert">
          {state.error}
        </div>
      )}
      <div>
        <label htmlFor="name" className="block font-semibold">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="nope"
          readOnly
          placeholder="Your name"
          value={name}
          onFocus={removeReadOnly}
          onMouseDown={removeReadOnly}
          onTouchStart={removeReadOnly}
          onChange={(e) => {
            setName(e.target.value);
            clearFieldError("name");
          }}
          className="field"
          aria-invalid={!!fieldErrors?.name}
          aria-describedby={fieldErrors?.name ? "name-error" : undefined}
        />
        {fieldErrors?.name && (
          <FieldError id="name-error" message={fieldErrors.name} />
        )}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block font-semibold">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="nope"
            readOnly
            placeholder="04XX XXX XXX"
            onFocus={removeReadOnly}
            onMouseDown={removeReadOnly}
            onTouchStart={removeReadOnly}
            inputMode="numeric"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
              clearFieldError("phone");
            }}
            className="field"
            aria-invalid={!!fieldErrors?.phone}
            aria-describedby={fieldErrors?.phone ? "phone-error" : undefined}
          />
          {fieldErrors?.phone && (
            <FieldError id="phone-error" message={fieldErrors.phone} />
          )}
        </div>
        <div>
          <label htmlFor="email" className="block font-semibold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="nope"
            readOnly
            placeholder="you@example.com"
            value={email}
            onFocus={removeReadOnly}
            onMouseDown={removeReadOnly}
            onTouchStart={removeReadOnly}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            className="field"
            aria-invalid={!!fieldErrors?.email}
            aria-describedby={fieldErrors?.email ? "email-error" : undefined}
          />
          {fieldErrors?.email && (
            <FieldError id="email-error" message={fieldErrors.email} />
          )}
        </div>
      </div>
      <div data-address-api="server">
        <label htmlFor="suburb" className="block font-semibold">
          Address
        </label>
        <AddressAutocomplete
          id="suburb"
          name="suburb"
          required
          placeholder="Start typing your suburb or address"
          value={suburb}
          readOnly
          onFocus={removeReadOnly}
          onMouseDown={removeReadOnly}
          onTouchStart={removeReadOnly}
          className="field"
          aria-label="Address or suburb (suggestions from our server)"
          aria-describedby={fieldErrors?.suburb ? "suburb-error" : undefined}
          aria-invalid={!!fieldErrors?.suburb}
          onChange={(e) => {
            setSuburb(e.target.value);
            clearFieldError("suburb");
          }}
        />
        {fieldErrors?.suburb && (
          <FieldError id="suburb-error" message={fieldErrors.suburb} />
        )}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="projectType" className="block font-semibold">
            Project type
          </label>
          <CustomSelect
            id="projectType"
            name="projectType"
            placeholder="Select project type"
            options={PROJECT_TYPE_OPTIONS}
            value={projectType}
            onChange={(v) => {
              setProjectType(v);
              clearFieldError("projectType");
            }}
            required
            aria-invalid={!!fieldErrors?.projectType}
            aria-describedby={fieldErrors?.projectType ? "projectType-error" : undefined}
            error={fieldErrors?.projectType}
          />
        </div>
        <div>
          <label htmlFor="service" className="block font-semibold">
            Services Required
          </label>
          <CustomSelect
            id="service"
            name="service"
            placeholder="Select a service"
            options={serviceOptions}
            value={service}
            onChange={(v) => {
              setService(v);
              clearFieldError("service");
            }}
            required
            aria-invalid={!!fieldErrors?.service}
            aria-describedby={fieldErrors?.service ? "service-error" : undefined}
            error={fieldErrors?.service}
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block font-semibold">
          Message <span className="font-normal text-slate">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={3}
          placeholder="Tell us about your project or enquiry..."
          value={message}
          className="field"
          aria-invalid={!!fieldErrors?.message}
          aria-describedby={fieldErrors?.message ? "message-error" : undefined}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldError("message");
          }}
        />
        {fieldErrors?.message && (
          <FieldError id="message-error" message={fieldErrors.message} />
        )}
      </div>
      <div>
        <label htmlFor="documents" className="block font-semibold">
          Upload documents <span className="font-normal text-slate">(optional)</span>
        </label>
        <input
          id="documents"
          name="documents"
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.heic"
          className="field file:mr-3 file:rounded-[3px] file:border-0 file:bg-zinc file:px-3 file:py-1 file:font-semibold"
          aria-describedby="documents-hint"
        />
        <p id="documents-hint" className="mt-1.5 text-sm text-slate">
          Photos and PDF files. Max 5MB per file.
        </p>
      </div>
      <div>
        <SubmitButton />
      </div>
    </form>
    </div>
  );
}
