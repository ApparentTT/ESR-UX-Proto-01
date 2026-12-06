"use client";

import { useId, useEffect, useMemo, useRef } from "react";
import { usePathname } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { T, PAD } from "@/components/ui/type";
import { CheckboxField, InputField, OptInCopy, SelectField, TextAreaField, useValidatedForm, type FieldRule } from "./fields";
import { EnquirySuccess, ErrorSummary, SubmitButton, useEnquiryStatus } from "./FormConfirmation";
import { EMAIL_INVALID, type EnquirySuccessCopy } from "./formPresets";
import { recordSignups, type PrefSignup } from "./preferenceStore";

/** Fields in drawn order ("name" is the First name + Last name row) */
export type ContactFieldKey = "enquiryType" | "name" | "company" | "email" | "mobile" | "phone" | "message";
export type ContactRequiredKey = "enquiryType" | "firstName" | "lastName" | "company" | "email" | "mobile" | "phone" | "message";

export type ContactEnquiryFormProps = {
  title: string;
  body: string;
  /** Enquiry type select options (not drawn: the five route titles). Omit for no select (InvestorEnquiryForm). */
  enquiryTypes?: string[];
  /** Company field before Email (default shown) */
  company?: boolean;
  /** Phone number field after Email (the property detail enquiry) */
  phone?: boolean;
  /** Mobile number field after Email (local sites) */
  mobile?: boolean;
  /** Explicit field order, in place of the enquiryTypes / company / phone / mobile switches (e.g. Contact us) */
  fields?: ContactFieldKey[];
  /** Required fields, marked " *" (default First name, Last name, Email; Enquiry type when the select is shown) */
  required?: ContactRequiredKey[];
  /** Info line at the top of the form, e.g. the local Contact us market note */
  note?: string;
  /** Topics the Preference centre shows ticked after a submit with the opt-in ticked */
  prefs?: PrefSignup[];
  /** Extra content under the intro copy, e.g. the property detail's contact cards */
  aside?: React.ReactNode;
  /** Band padding (default 80 / 80) */
  padClassName?: string;
  /** Content column classes in place of the shared Container (e.g. the property detail's 67px gutters) */
  gutterClassName?: string;
  /** Opt-in checkbox label ("Preference centre" in it links to /preferences). Omit for no checkbox. */
  optIn?: string;
  submitLabel: string;
  /** Success card copy (Figma "Enquiry form — states") */
  success: EnquirySuccessCopy;
  headingLevel?: "h2" | "h3";
  id?: string;
};

const MISSING: Record<ContactRequiredKey, string> = {
  enquiryType: "Select an enquiry type",
  firstName: "Enter your first name",
  lastName: "Enter your last name",
  company: "Enter your company name",
  email: "Enter your email address",
  mobile: "Enter your mobile number",
  phone: "Enter your phone number",
  message: "Enter your message",
};

const GRID = "grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-16";

/** The custom content column when gutterClassName is set (else the Section's Container already wraps it) */
function Wrap({ gutter, children }: { gutter?: string; children: React.ReactNode }) {
  return gutter ? <div className={`${gutter} ${GRID}`}>{children}</div> : <>{children}</>;
}

/**
 * B41 ContactEnquiryForm (CONTACT §3 "Send us a message", Forms Journey 10), also the fund detail Investor
 * enquiry (Journey 07: company, opt-in) and the Japan property detail enquiry (1507:52333, Journey 05: company,
 * phone, opt-in, contact cards under the intro). Required fields carry " *" on the label. Surface band, 80/80 padding, two equal columns 64px apart
 * at 1024+, stacked below, copy top-aligned. Bold 36 heading + 17/1.5 muted body on the left; the "contact"
 * field family on the right (16px gaps) and a dark Submit. First/last name stack at 390 and sit side by side
 * from 768. Submit is full width at 390. States as drawn (Figma 1265:30373): error summary under the body,
 * ~1.2s "Sending" (fields disabled, aria-busy), then the success card in place of the whole row.
 */
export function ContactEnquiryForm({
  title,
  body,
  enquiryTypes,
  company = true,
  phone = false,
  mobile = false,
  fields: fieldsProp,
  required: requiredProp,
  note,
  prefs,
  aside,
  padClassName = PAD.data,
  gutterClassName,
  optIn,
  submitLabel,
  success,
  headingLevel: H = "h2",
  id,
}: ContactEnquiryFormProps) {
  const headingId = useId();
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const fields = useMemo<ContactFieldKey[]>(
    () =>
      fieldsProp ??
      ([
        enquiryTypes && "enquiryType",
        "name",
        company && "company",
        "email",
        mobile && "mobile",
        phone && "phone",
        "message",
      ].filter(Boolean) as ContactFieldKey[]),
    [fieldsProp, enquiryTypes, company, mobile, phone],
  );
  const required = useMemo<ContactRequiredKey[]>(
    () => requiredProp ?? [...(fields.includes("enquiryType") ? (["enquiryType"] as const) : []), "firstName", "lastName", "email"],
    [requiredProp, fields],
  );
  const req = (k: ContactRequiredKey) => required.includes(k);
  const lbl = (text: string, k: ContactRequiredKey) => (req(k) ? `${text} *` : text);
  const rules = useMemo<FieldRule[]>(() => {
    const r: FieldRule[] = [];
    for (const f of fields) {
      const keys: ContactRequiredKey[] = f === "name" ? ["firstName", "lastName"] : [f];
      for (const k of keys)
        r.push({
          name: k,
          kind: k === "email" ? "email" : k === "enquiryType" ? "select" : "text",
          required: required.includes(k),
          missing: MISSING[k],
          invalid: k === "email" ? EMAIL_INVALID : undefined,
        });
    }
    return r;
  }, [fields, required]);
  const { status, send, reset } = useEnquiryStatus();
  const sending = status === "sending";
  const { errors, onSubmit, onChange, resetErrors } = useValidatedForm(rules, () => {
    const form = formRef.current;
    if (form && optIn && new FormData(form).get("optIn") !== null) recordSignups(prefs, pathname);
    // Keep focus on Submit while the fields are disabled; the success heading takes it next.
    form?.querySelector<HTMLElement>("[type=submit]")?.focus();
    send();
  });

  // "Send another enquiry" brings the empty form back with focus on its first field.
  const refocus = useRef(false);
  useEffect(() => {
    if (status !== "idle" || !refocus.current) return;
    refocus.current = false;
    formRef.current?.querySelector<HTMLElement>("input, select, textarea")?.focus();
  }, [status]);
  const startAgain = () => {
    refocus.current = true;
    resetErrors();
    reset();
  };

  return (
    <Section
      id={id}
      bg="surface"
      className={padClassName}
      contained={!gutterClassName}
      containerClassName={GRID}
    >
      <Wrap gutter={gutterClassName}>
      {status === "sent" ? (
        <EnquirySuccess copy={success} onReset={startAgain} headingLevel={H} className="lg:col-span-2" />
      ) : (
        <>
          <div className="flex flex-col gap-2.5">
            <H id={headingId} className={`${T.h36b} lg:leading-[1.18]`}>
              {title}
            </H>
            <p className="text-[16px] leading-[1.5] text-muted-surface lg:text-[17px]">{body}</p>
            <ErrorSummary count={Object.keys(errors).length} />
            {aside && <div className="pt-3.5 md:pt-1.5">{aside}</div>}
          </div>
          <form
            ref={formRef}
            noValidate
            aria-labelledby={headingId}
            aria-busy={sending || undefined}
            onSubmit={(e) => (sending ? e.preventDefault() : onSubmit(e))}
            onChange={onChange}
            className="flex min-w-0 flex-col gap-4"
          >
            <fieldset disabled={sending} className="m-0 flex min-w-0 flex-col gap-4 border-0 p-0">
              {note && (
                <p className="flex items-start gap-2 rounded-control bg-white px-3.5 py-3 text-[13px] leading-[1.5] text-muted-surface">
                  <Icon name="info" size={18} className="shrink-0" />
                  <span>{note}</span>
                </p>
              )}
              {fields.map((f) => {
                switch (f) {
                  case "enquiryType":
                    return (
                      <SelectField
                        key={f}
                        family="contact"
                        name="enquiryType"
                        label={lbl("Enquiry type", "enquiryType")}
                        placeholder="Select an enquiry type"
                        options={enquiryTypes ?? []}
                        required={req("enquiryType")}
                        error={errors.enquiryType}
                      />
                    );
                  case "name":
                    return (
                      <div key={f} className="grid gap-4 md:grid-cols-2">
                        <InputField
                          family="contact"
                          name="firstName"
                          label={lbl("First name", "firstName")}
                          autoComplete="given-name"
                          required={req("firstName")}
                          error={errors.firstName}
                        />
                        <InputField
                          family="contact"
                          name="lastName"
                          label={lbl("Last name", "lastName")}
                          autoComplete="family-name"
                          required={req("lastName")}
                          error={errors.lastName}
                        />
                      </div>
                    );
                  case "company":
                    return (
                      <InputField key={f} family="contact" name="company" label={lbl("Company", "company")} autoComplete="organization" required={req("company")} error={errors.company} />
                    );
                  case "email":
                    return (
                      <InputField key={f} family="contact" name="email" type="email" label={lbl("Email", "email")} autoComplete="email" required={req("email")} error={errors.email} />
                    );
                  case "mobile":
                  case "phone":
                    return (
                      <InputField
                        key={f}
                        family="contact"
                        name={f}
                        type="tel"
                        label={lbl(f === "mobile" ? "Mobile number" : "Phone number", f)}
                        autoComplete="tel"
                        required={req(f)}
                        error={errors[f]}
                      />
                    );
                  case "message":
                    return <TextAreaField key={f} family="contact" name="message" label={lbl("Message", "message")} required={req("message")} error={errors.message} />;
                  default:
                    return null;
                }
              })}
              {optIn && <CheckboxField family="contact" name="optIn" label={<OptInCopy text={optIn} />} />}
            </fieldset>
            <div className="flex">
              <SubmitButton sending={sending} label={submitLabel} variant="dark" className="w-full px-8 md:w-auto" />
            </div>
          </form>
        </>
      )}
      </Wrap>
    </Section>
  );
}
