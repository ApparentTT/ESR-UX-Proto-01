"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SmartLink } from "@/components/ui/SmartLink";
import { HIT, T } from "@/components/ui/type";
import { CheckboxField, FieldError, InputField, SelectField, TextAreaField, useValidatedForm, type FieldRule } from "@/components/sections/forms/fields";
import { ErrorSummary, SubmitButton, useEnquiryStatus } from "@/components/sections/forms/FormConfirmation";
import type { JP_TOUR_PAGE, Tour, TourSession } from "@/data/site/local/property-tours";

type Copy = typeof JP_TOUR_PAGE;

/** Section headings on the left column (Bold 28) */
const H2 = "text-[24px] lg:text-[28px] leading-[1.25] font-bold text-ink";

/** The drawn success green (confirmation border, check, intro "Registered" pill): there is no success token */
const OK = "#15803D";

type Registration = { email: string; sessions: TourSession[]; attendees: string; transport: string };

/**
 * A property tour's page (registration flow, Figma section 1258:28435):
 * These are HubSpot pages on the live site: the page shell draws the logo-only header and there is no breadcrumb
 * (client feedback round).
 * - 02 Tour detail + sign-up form (1991:23815, mobile 1993:24863). Intro: "← All tours", Bold 48
 *   event name, the property and city, date / time / address, and an "XX places left" chip. Body: a 2-column
 *   layout, the facade, About this tour, Agenda (time + item rows), What you'll see (icon tiles) and Getting there
 *   (map + access notes) on the left, "Register for this tour" in a bordered card on the right. On mobile the
 *   card follows About this tour, as drawn.
 * - 03 Registered (1991:24052, mobile 1993:25028): a valid Register swaps the card for "You’re registered"
 *   (green border and check, the summary of what was entered, Add to calendar, Back to all tours, View the
 *   property) and the intro chip reads "Registered". Add to calendar downloads an .ics invite for the chosen
 *   sessions. Back to all tours opens the list (?registered=<id>), which shows as the normal list: the ESR site
 *   cannot know that someone registered on HubSpot.
 * Nothing is sent: the form validates on the client, as the other prototype forms do.
 */
export function TourDetail({ tour, copy, propertyHref }: { tour: Tour; copy: Copy; propertyHref: string | null }) {
  const d = tour.detail!;
  const [done, setDone] = useState<Registration | null>(null);

  return (
    <>
      {/* Intro (1991:23852) */}
      <section className="bg-white pb-8 pt-8 md:pt-10 lg:pb-11 lg:pt-10">
        <Container className="flex flex-col gap-3">
          <SmartLink href={copy.back.href} className={`group inline-flex w-fit items-center gap-1.5 text-[14px] font-medium leading-5 text-ink ${HIT}`}>
            <Icon name="arrow_back" size={16} className="transition-transform group-hover:-translate-x-0.5" />
            <span className="group-hover:underline group-hover:underline-offset-4">{copy.back.label}</span>
          </SmartLink>
          <h1 className={`${T.display48} mt-1`}>{tour.name}</h1>
          <p className="text-[16px] leading-[1.48] text-muted lg:text-[18px]">
            {d.property}
            <span aria-hidden="true" className="whitespace-pre">
              {"  ·  "}
            </span>
            <span className="sr-only">, </span>
            {d.city}
          </p>
          <ul className="mt-1 flex flex-col gap-2 text-[15px] leading-[1.48] text-ink md:flex-row md:flex-wrap md:items-center md:gap-x-6">
            <li className="flex items-center gap-2">
              <Icon name="calendar_today" size={17} className="text-muted" />
              {tour.date}
            </li>
            <li className="flex items-center gap-2">
              <Icon name="schedule" size={17} className="text-muted" />
              {d.times}
            </li>
            <li className="flex items-center gap-2">
              <Icon name="location_on" size={17} className="text-muted" />
              {tour.address}
            </li>
            <li className="hidden md:block">
              {done ? (
                <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium" style={{ color: OK, background: "#DCFCE7" }}>
                  <Icon name="check_circle" size={15} />
                  {copy.registered}
                </span>
              ) : (
                <span className="rounded-full bg-surface px-3 py-1 text-[13px] font-medium text-ink">{copy.placesLeft}</span>
              )}
            </li>
          </ul>
        </Container>
      </section>

      {/* Body (1991:23871): left column items run in column 1, the card spans the rows in column 2 */}
      <section className="bg-white pb-14 lg:pb-24">
        <Container className="flex flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-x-14 lg:gap-y-11">
          <ImagePlaceholder className="aspect-[810/440] w-full rounded-card border border-muted/60 lg:col-start-1" iconSize={40} />
          <div className="flex flex-col gap-3 lg:col-start-1">
            <h2 className={H2}>{copy.aboutTitle}</h2>
            <p className="text-[16px] leading-[1.48] text-muted">{copy.about}</p>
          </div>
          <aside className="lg:col-start-2 lg:row-span-5 lg:row-start-1 lg:self-start">
            {done ? (
              <Confirmation tour={tour} copy={copy} reg={done} propertyHref={propertyHref} />
            ) : (
              <RegisterForm tour={tour} copy={copy} onDone={setDone} />
            )}
          </aside>
          <div className="flex flex-col gap-2 lg:col-start-1">
            <h2 className={H2}>{copy.agendaTitle}</h2>
            <dl>
              {copy.agenda.map((a) => (
                <div key={a.time} className="flex gap-6 border-b border-line py-3.5 text-[15px] leading-[1.48] text-ink lg:gap-12 lg:text-[16px]">
                  <dt className="w-10 shrink-0 font-medium">{a.time}</dt>
                  <dd>{a.item}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col gap-3 lg:col-start-1">
            <h2 className={H2}>{copy.seeTitle}</h2>
            <ul className="grid gap-3 md:grid-cols-2 md:gap-4 lg:max-w-[760px]">
              {copy.see.map((s) => (
                <li key={s.label} className="flex items-center gap-3 rounded-control bg-surface px-5 py-4 text-[15px] leading-[1.48] text-ink">
                  <Icon name={s.icon} size={20} />
                  {s.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 lg:col-start-1">
            <h2 className={H2}>{copy.gettingThereTitle}</h2>
            {/* Location map (a static placeholder: no map service in the prototype) */}
            <div
              role="img"
              aria-label={`Map: ${tour.address}`}
              className="relative flex h-[200px] items-center justify-center overflow-hidden rounded-control bg-[#EEF0F2] md:h-[260px]"
            >
              <svg aria-hidden="true" className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 800 260">
                <path d="M0 180 C160 140 260 210 400 160 S640 90 800 120" fill="none" stroke="#C9CDD2" strokeWidth="10" />
                <path d="M120 0 L220 260 M520 0 L460 260 M0 70 L800 40 M0 230 L800 210" fill="none" stroke="#DDE0E3" strokeWidth="3" />
              </svg>
              <Icon name="location_on" size={36} className="relative text-ink" />
            </div>
            <p className="text-[15px] leading-[1.48] text-muted">
              {tour.address}. {copy.accessNotes}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------------------------------------ form */

const SECTION_LABEL = "text-[12px] font-semibold uppercase leading-[1.4] tracking-[0.06em] text-muted-surface";

function RegisterForm({ tour, copy, onDone }: { tour: Tour; copy: Copy; onDone: (r: Registration) => void }) {
  const d = tour.detail!;
  const f = copy.form;
  const formRef = useRef<HTMLFormElement>(null);
  const titleId = useId();
  const sessionsId = useId();
  const { status, send } = useEnquiryStatus();
  const rules: FieldRule[] = [
    { name: "attendees", kind: "select", required: true, missing: f.attendees.missing },
    { name: "sessions", kind: "checkbox", required: true, missing: f.sessions.missing },
    { name: "company", kind: "text", required: true, missing: f.company.missing },
    { name: "firstName", kind: "text", required: true, missing: f.firstName.missing },
    { name: "lastName", kind: "text", required: true, missing: f.lastName.missing },
    { name: "phone", kind: "text", required: true, missing: f.phone.missing },
    { name: "email", kind: "email", required: true, missing: f.email.missing, invalid: f.email.invalid },
    { name: "department", kind: "text", required: true, missing: f.department.missing },
    { name: "transport", kind: "text", required: true, missing: f.transport.missing },
    { name: "consent", kind: "checkbox", required: true, missing: f.consent.missing },
  ];
  const { errors, onSubmit, onChange } = useValidatedForm(rules, () => {
    if (status !== "idle" || !formRef.current) return;
    const data = new FormData(formRef.current);
    const picked = data.getAll("sessions").map(String);
    const reg: Registration = {
      email: String(data.get("email") ?? "").trim(),
      sessions: d.sessions.filter((s) => picked.includes(s.start)),
      attendees: String(data.get("attendees") ?? ""),
      transport: String(data.get("transport") ?? "").trim(),
    };
    send();
    window.setTimeout(() => onDone(reg), 1200);
  });
  const count = Object.keys(errors).length;

  return (
    <form
      ref={formRef}
      noValidate
      aria-labelledby={titleId}
      onSubmit={(e) => {
        const form = e.currentTarget;
        onSubmit(e);
        // useValidatedForm cannot focus the session group (several boxes share the name): when it is the first
        // error, focus its first box
        const data = new FormData(form);
        if (data.get("attendees") && !data.get("sessions")) form.querySelector<HTMLInputElement>("input[data-first]")?.focus();
      }}
      onChange={onChange}
      className="flex flex-col gap-5 rounded-card border border-line bg-white p-6 md:p-7"
    >
      <div className="flex flex-col gap-1.5">
        <h2 id={titleId} className="text-[22px] font-bold leading-[1.3] text-ink lg:text-[24px]">
          {f.title}
        </h2>
        <p className="text-[14px] leading-[1.48] text-muted-surface">{f.sub.replace("{closes}", d.closes)}</p>
      </div>
      <ErrorSummary count={count} />

      <fieldset className="flex flex-col gap-4">
        <legend className={`${SECTION_LABEL} mb-3`}>{f.visit}</legend>
        <SelectField
          family="contact"
          label={f.attendees.label}
          name="attendees"
          required
          placeholder={f.attendees.placeholder}
          options={f.attendees.options}
          error={errors.attendees}
        />
        <fieldset aria-describedby={`${sessionsId}-hint${errors.sessions ? ` ${sessionsId}-error` : ""}`} className="flex flex-col gap-1.5">
          <legend className={`text-[13px] leading-[1.5] ${errors.sessions ? "text-error" : "text-muted-surface"}`}>{f.sessions.label}</legend>
          <p id={`${sessionsId}-hint`} className="-mt-1 text-[12px] leading-[1.48] text-muted-surface">
            {f.sessions.hint}
          </p>
          <div className="flex flex-col gap-2">
            {d.sessions.map((s, i) => (
              <label
                key={s.start}
                className={`flex cursor-pointer items-center gap-3 rounded-btn border bg-white px-4 py-3 text-[15px] leading-[1.45] text-ink hover:border-[#9CA3AF] has-checked:border-2 has-checked:border-ink has-checked:bg-surface has-checked:px-[15px] has-checked:py-[11px] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink ${
                  errors.sessions ? "border-error" : "border-line"
                }`}
              >
                <input
                  type="checkbox"
                  name="sessions"
                  value={s.start}
                  defaultChecked={d.sessions.length === 1 || undefined}
                  aria-invalid={errors.sessions ? true : undefined}
                  className="peer sr-only"
                  data-first={i === 0 || undefined}
                />
                <Icon name="check_box_outline_blank" size={20} className="peer-checked:hidden" />
                <Icon name="check_box" size={20} className="hidden peer-checked:inline-block" />
                {s.label}
              </label>
            ))}
          </div>
          {errors.sessions && <FieldError id={`${sessionsId}-error`}>{errors.sessions}</FieldError>}
        </fieldset>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className={`${SECTION_LABEL} mb-3`}>{f.details}</legend>
        <InputField family="contact" label={f.company.label} name="company" required placeholder={f.company.placeholder} autoComplete="organization" error={errors.company} />
        <div className="grid gap-4 md:grid-cols-2 md:gap-3">
          <InputField family="contact" label={f.firstName.label} name="firstName" required placeholder={f.firstName.placeholder} autoComplete="given-name" error={errors.firstName} />
          <InputField family="contact" label={f.lastName.label} name="lastName" required placeholder={f.lastName.placeholder} autoComplete="family-name" error={errors.lastName} />
          <InputField family="contact" type="tel" label={f.phone.label} name="phone" required placeholder={f.phone.placeholder} autoComplete="tel" error={errors.phone} />
          <InputField family="contact" type="email" label={f.email.label} name="email" required placeholder={f.email.placeholder} autoComplete="email" error={errors.email} />
          <InputField family="contact" label={f.department.label} name="department" required placeholder={f.department.placeholder} error={errors.department} />
          <InputField family="contact" label={f.role.label} name="role" placeholder={f.role.placeholder} autoComplete="organization-title" />
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className={`${SECTION_LABEL} mb-3`}>{f.gettingThere}</legend>
        <div className="flex flex-col gap-1">
          <InputField family="contact" label={f.transport.label} name="transport" required placeholder={f.transport.placeholder} error={errors.transport} />
          <p className="text-[12px] leading-[1.48] text-muted-surface">{f.transport.hint}</p>
        </div>
        <TextAreaField family="contact" label={f.comments.label} name="comments" placeholder={f.comments.placeholder} />
        <CheckboxField family="contact" label={f.consent.label} name="consent" required error={errors.consent} />
      </fieldset>

      <SubmitButton sending={status !== "idle"} label={f.submit} sendingLabel={f.sending} variant="dark" className="w-full" />
    </form>
  );
}

/* ------------------------------------------------------------------------------------------------ confirmation */

/** An .ics invite with one event per chosen session (Japan time) */
function downloadInvite(tour: Tour, reg: Registration, meetingPoint: string) {
  const d = tour.detail!;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const esc = (s: string) => s.replace(/[\\,;]/g, (c) => `\\${c}`);
  const events = reg.sessions.map((s) =>
    [
      "BEGIN:VEVENT",
      `UID:${tour.id}-${s.start}@esr-prototype`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Tokyo:${s.start}`,
      `DTEND;TZID=Asia/Tokyo:${s.end}`,
      `SUMMARY:${esc(`${tour.name} – ${d.property}`)}`,
      `LOCATION:${esc(tour.address)}`,
      `DESCRIPTION:${esc(`Meeting point: ${meetingPoint}`)}`,
      "END:VEVENT",
    ].join("\r\n"),
  );
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ESR//Property tours prototype//EN", ...events, "END:VCALENDAR"].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${tour.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Confirmation({ tour, copy, reg, propertyHref }: { tour: Tour; copy: Copy; reg: Registration; propertyHref: string | null }) {
  const c = copy.done;
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
    ref.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, []);
  const rows: [string, string, string?][] = [
    [c.tour, tour.name, "hidden md:flex"],
    [c.sessions, reg.sessions.map((s) => s.short).join(", ")],
    [c.attendees, reg.attendees],
    [c.gettingThere, reg.transport.charAt(0).toUpperCase() + reg.transport.slice(1)],
    [c.meetingPoint, c.meetingPointValue, "hidden md:flex"],
  ];
  return (
    <div className="anim-pop flex flex-col gap-4 rounded-card border-2 bg-white p-6 md:p-7" style={{ borderColor: OK }}>
      <span style={{ color: OK }} className="inline-flex">
        <Icon name="check_circle" size={44} />
      </span>
      <h2 ref={ref} tabIndex={-1} className="text-[24px] font-bold leading-[1.3] text-ink outline-none">
        {c.title}
      </h2>
      <p className="text-[14px] leading-[1.48] text-muted-surface">{c.body.replace("{email}", reg.email)}</p>
      <dl className="flex flex-col gap-2 rounded-control text-[13px] leading-[1.48] md:bg-surface md:p-4">
        {rows.map(([k, v, cls]) => (
          <div key={k} className={`flex gap-4 ${cls ?? ""}`}>
            <dt className="w-[100px] shrink-0 text-muted-surface md:w-[110px]">{k}</dt>
            <dd className="min-w-0 font-medium text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => downloadInvite(tour, reg, c.meetingPointValue)}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-btn border border-ink bg-white px-6 text-[15px] font-medium text-ink hover:bg-surface"
        >
          <Icon name="event" size={18} />
          {c.addToCalendar}
        </button>
        <SmartLink
          href={`${copy.back.href}?registered=${tour.id}`}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-btn bg-ink px-6 text-[15px] font-medium text-white hover:bg-black"
        >
          <Icon name="arrow_back" size={18} />
          {c.backToTours}
        </SmartLink>
        <SmartLink href={propertyHref} className={`group hidden w-fit items-center gap-1.5 pt-1 text-[14px] font-medium text-ink md:inline-flex ${HIT}`}>
          <span className="group-hover:underline group-hover:underline-offset-4">{c.viewProperty}</span>
          <Icon name="arrow_forward" size={16} />
        </SmartLink>
      </div>
    </div>
  );
}
