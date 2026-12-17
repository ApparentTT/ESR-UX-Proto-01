"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { FieldError } from "./fields";
import { SubmitButton, useEnquiryStatus } from "./FormConfirmation";
import { EMAIL_INVALID } from "./formPresets";
import { loadPrefs, savePrefs } from "./preferenceStore";
import {
  GROUP_TOPICS,
  OPT_INTO_ALL,
  PREF_ACTIONS as ACT,
  PREF_CHANNEL as CH,
  PREF_FOOTER,
  PREF_GROUP,
  PREF_INTRO as INTRO,
  PREF_MARKETS,
  PREF_OTHER_MARKETS as OTHER,
  PREF_SELECT_HEADING,
  PREF_UNSUBSCRIBE,
  defaultPrefs,
  marketTopics,
  type ChannelId,
  type GroupTopicId,
  type LocalTopicId,
  type MarketId,
  type PrefState,
  type PrefTopic,
} from "@/data/site/preferences";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CARD = "rounded-card border border-[#d1d5db] bg-white p-5 md:p-8";
const EYEBROW = "text-[12px] font-bold uppercase leading-[1.25] tracking-[0.02em] text-muted";
const INPUT =
  "block h-[43px] w-full rounded-btn border bg-white px-3.5 text-[14px] text-ink placeholder:text-[#9ca3af] focus:outline-2 focus:outline-offset-2 focus:outline-ink";
const FOCUS_RING = "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink";

const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** A native checkbox drawn as the Material check_box glyphs (ink when ticked, a dash when mixed) */
function Check({
  checked,
  mixed = false,
  onChange,
  size = 22,
  id,
  label,
  className = "",
}: {
  checked: boolean;
  mixed?: boolean;
  onChange: (checked: boolean) => void;
  size?: number;
  id?: string;
  /** aria-label when there is no visible <label> */
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = mixed && !checked;
  }, [mixed, checked]);
  const glyph = checked ? "check_box" : mixed ? "indeterminate_check_box" : "check_box_outline_blank";
  return (
    <span className={`relative inline-flex shrink-0 ${className}`} style={{ width: size, height: size }}>
      <input
        ref={ref}
        id={id}
        type="checkbox"
        checked={checked}
        aria-label={label}
        onChange={(e) => onChange(e.target.checked)}
        className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0 disabled:cursor-default"
      />
      <span className={`inline-flex rounded-[3px] ${FOCUS_RING}`}>
        <Icon
          name={glyph}
          size={size}
          filled={checked || mixed}
          className={checked || mixed ? "text-ink" : "text-muted"}
        />
      </span>
    </span>
  );
}

/** One topic: checkbox + Medium 15 label + 13 muted description */
function TopicRow({ topic, checked, onChange }: { topic: PrefTopic<string>; checked: boolean; onChange: (v: boolean) => void }) {
  const id = useId();
  return (
    <div className="flex items-start gap-3">
      <Check id={id} checked={checked} onChange={onChange} />
      <label htmlFor={id} className="flex min-w-0 cursor-pointer flex-col gap-0.5 pt-0.5">
        <span className="text-[15px] font-medium leading-[1.2] text-ink">{topic.label}</span>
        <span className="text-[13px] leading-[1.25] text-muted">{topic.description}</span>
      </label>
    </div>
  );
}

/** "Opt into all comms" chip in a card head (full width on mobile) */
function AllChip({ checked, mixed, onChange }: { checked: boolean; mixed: boolean; onChange: (v: boolean) => void }) {
  const id = useId();
  return (
    <div className="flex items-center gap-2 rounded-btn bg-surface px-3 py-2 md:shrink-0">
      <Check id={id} size={20} checked={checked} mixed={mixed} onChange={onChange} />
      <label htmlFor={id} className="cursor-pointer text-[14px] font-medium leading-5 text-ink">
        {OPT_INTO_ALL}
      </label>
    </div>
  );
}

function TopicCard<T extends string>({
  eyebrow,
  title,
  topics,
  selected,
  onChange,
}: {
  eyebrow: string;
  title: string;
  topics: PrefTopic<T>[];
  selected: T[];
  onChange: (next: T[]) => void;
}) {
  const all = topics.every((t) => selected.includes(t.id));
  const some = topics.some((t) => selected.includes(t.id));
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={`${CARD} flex flex-col gap-5`}>
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-1">
          <p className={EYEBROW}>{eyebrow}</p>
          <h3 id={headingId} className="text-[20px] font-medium leading-[1.25] text-ink md:text-[22px]">
            {title}
          </h3>
        </div>
        <AllChip checked={all} mixed={some} onChange={(v) => onChange(v ? topics.map((t) => t.id) : [])} />
      </div>
      <hr className="border-0 border-t border-[#d1d5db]" />
      <div className="flex flex-col gap-5">
        {topics.map((t) => (
          <TopicRow
            key={t.id}
            topic={t}
            checked={selected.includes(t.id)}
            onChange={(v) => onChange(v ? [...selected, t.id] : selected.filter((x) => x !== t.id))}
          />
        ))}
      </div>
    </section>
  );
}

/** A market row under "Local markets": tick for all its comms, expand to choose topics */
function MarketRow({
  name,
  topics,
  selected,
  open,
  onToggle,
  onChange,
}: {
  name: string;
  topics: PrefTopic<LocalTopicId>[];
  selected: LocalTopicId[];
  open: boolean;
  onToggle: () => void;
  onChange: (next: LocalTopicId[]) => void;
}) {
  const id = useId();
  const panelId = `${id}-topics`;
  const count = topics.filter((t) => selected.includes(t.id)).length;
  const all = count === topics.length;
  const setAll = (v: boolean) => onChange(v ? topics.map((t) => t.id) : []);
  return (
    <li className="border-b border-[#d1d5db] py-4">
      <div className="flex items-center gap-3">
        <Check id={id} checked={all} mixed={count > 0} onChange={setAll} label={`${OPT_INTO_ALL}: ${name}`} className="hidden md:inline-flex" />
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-[26px] min-w-0 flex-1 items-center gap-3 text-left"
        >
          <span className="min-w-0 flex-1 text-[16px] font-medium leading-[1.2] text-ink">{name}</span>
          {count > 0 && <span className="text-[13px] leading-[1.25] text-muted md:hidden">{OTHER.selected(count)}</span>}
        </button>
        <label htmlFor={id} className="hidden cursor-pointer text-[13px] leading-[1.25] text-muted md:block">
          {OPT_INTO_ALL}
        </label>
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={onToggle} aria-label={`${open ? "Hide" : "Show"} topics for ${name}`} className="inline-flex text-ink">
          <Icon name={open ? "keyboard_arrow_up" : "keyboard_arrow_down"} size={22} />
        </button>
      </div>
      <div id={panelId} hidden={!open} className="pl-0 pt-3.5 md:pl-[34px]">
        <ul className="flex flex-col gap-2.5 md:gap-2">
          <li className="flex items-center gap-2.5 md:hidden">
            <Check id={`${id}-all`} size={20} checked={all} mixed={count > 0} onChange={setAll} />
            <label htmlFor={`${id}-all`} className="cursor-pointer text-[14px] font-bold leading-[1.3] text-ink">
              {OTHER.allFor(name)}
            </label>
          </li>
          {topics.map((t) => (
            <li key={t.id} className="flex items-center gap-2.5 pl-6 md:pl-0">
              <Check
                id={`${id}-${t.id}`}
                size={20}
                checked={selected.includes(t.id)}
                onChange={(v) => onChange(v ? [...selected, t.id] : selected.filter((x) => x !== t.id))}
              />
              <label htmlFor={`${id}-${t.id}`} className="cursor-pointer text-[14px] leading-[1.3] text-ink">
                {t.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/**
 * Email / Mobile / Both. Not at go-live (India won't pursue mobile until H2 2027): kept for a later phase and shown
 * only with /preferences?comms=full.
 */
function ChannelChoice({ channel, onChange }: { channel: ChannelId; onChange: (c: ChannelId) => void }) {
  return (
    <>
      <p aria-hidden="true" className={EYEBROW}>
        {CH.heading}
      </p>
      <div role="radiogroup" aria-label="Communication preference" className="grid gap-3 md:grid-cols-3 md:gap-4">
        {CH.options.map((o) => {
          const on = channel === o.id;
          return (
            <label
              key={o.id}
              className={`relative flex cursor-pointer items-center gap-3 rounded-control border px-[18px] py-4 ${
                on ? "border-ink bg-surface shadow-[inset_0_0_0_0.5px_var(--color-ink)]" : "border-[#d1d5db] bg-white hover:border-[#9ca3af]"
              }`}
            >
              <input
                type="radio"
                name="channel"
                value={o.id}
                checked={on}
                onChange={() => onChange(o.id as ChannelId)}
                className="peer sr-only"
              />
              <span className={`inline-flex rounded-full ${FOCUS_RING}`}>
                <Icon name={on ? "radio_button_checked" : "radio_button_unchecked"} size={22} className={on ? "text-ink" : "text-muted"} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[15px] font-medium leading-[1.2] text-ink">{o.label}</span>
                <span className="text-[12px] leading-[1.25] text-muted">{o.description}</span>
              </span>
              <Icon name={o.icon} size={22} className="text-muted" />
            </label>
          );
        })}
      </div>
    </>
  );
}

/**
 * The Preference centre (Figma Forms page 2261:402: desktop 2261:404, mobile 2261:623), a standalone page
 * with the drawn logo-only header and slim footer. The details box (email address only at go-live; `fullComms`,
 * /preferences?comms=full, brings back the later-phase Email / Mobile / Both choice with the mobile number), then
 * ESR Group, then the live markets alphabetically (expand to choose topics; the visitor's market starts open),
 * unsubscribe from all, and Save preferences. Starts on the drawn state, plus anything signed
 * up for in this browser; Save validates, shows "Saving", then keeps the choices in this browser and updates
 * "Last updated". On mobile, a sticky "Unsaved changes" bar (2261:823) appears while the main Save is out of view.
 */
export function PreferenceCentre({ localMarket = "anz", fullComms = false }: { localMarket?: MarketId; fullComms?: boolean }) {
  const [state, setState] = useState<PrefState>(defaultPrefs);
  const [baseline, setBaseline] = useState(() => JSON.stringify(defaultPrefs()));
  const [lastUpdated, setLastUpdated] = useState<string>(ACT.drawnDate);
  const [savedNote, setSavedNote] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; mobile?: string }>({});
  const [attempted, setAttempted] = useState(false);
  const [open, setOpen] = useState<MarketId[]>([localMarket]);
  const [saveInView, setSaveInView] = useState(true);
  const { status, send, reset } = useEnquiryStatus();
  const saving = status === "sending";
  const saveRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const mobileRef = useRef<HTMLInputElement>(null);
  const ids = { email: useId(), mobile: useId() };

  // Saved choices and later sign-ups from this browser
  useEffect(() => {
    const { state: loaded, savedOn } = loadPrefs();
    setState(loaded);
    setBaseline(JSON.stringify(loaded));
    if (savedOn) setLastUpdated(savedOn);
  }, []);

  // Sticky save bar only while the inline Save is off screen
  useEffect(() => {
    const el = saveRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setSaveInView(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const dirty = JSON.stringify(state) !== baseline;
  const showMobile = fullComms && state.channel !== "email";

  const validate = (s: PrefState) => {
    const e: { email?: string; mobile?: string } = {};
    if (!s.email.trim()) e.email = "Enter your email address";
    else if (!EMAIL_RE.test(s.email.trim())) e.email = EMAIL_INVALID;
    if (fullComms && s.channel !== "email" && !s.mobile.trim()) e.mobile = "Enter your mobile number";
    return e;
  };

  const update = (patch: Partial<PrefState>) => {
    const next = { ...state, ...patch };
    setSavedNote(false);
    setState(next);
    if (attempted) setErrors(validate(next));
  };
  const setMarket = (m: MarketId, topics: LocalTopicId[]) => update({ markets: { ...state.markets, [m]: topics } });

  // After the "Saving" state: keep the choices and stamp the date
  useEffect(() => {
    if (status !== "sent") return;
    const date = today();
    savePrefs(state, date);
    setBaseline(JSON.stringify(state));
    setLastUpdated(date);
    setSavedNote(true);
    reset();
  }, [status, state, reset]);

  const save = () => {
    if (saving) return;
    const e = validate(state);
    setErrors(e);
    setAttempted(true);
    if (e.email) return emailRef.current?.focus();
    if (e.mobile) return mobileRef.current?.focus();
    saveRef.current?.querySelector<HTMLElement>("button")?.focus();
    send();
  };

  const ticked = (m: MarketId) => state.markets[m] ?? [];
  const othersAll = PREF_MARKETS.every((m) => marketTopics(m.id).every((t) => ticked(m.id).includes(t.id)));
  const othersSome = PREF_MARKETS.some((m) => ticked(m.id).length > 0);
  const setAllOthers = (v: boolean) =>
    update({
      markets: { ...state.markets, ...Object.fromEntries(PREF_MARKETS.map((m) => [m.id, v ? marketTopics(m.id).map((t) => t.id) : []])) },
    });
  const home = localMarket === "japan" ? "/jp" : "/";

  return (
    <>
      <header className="border-b border-line bg-white px-6 py-4 md:px-10 lg:px-[67px]">
        <Link href={home} aria-label="ESR home" className="inline-flex">
          <Logo />
        </Link>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <form
          noValidate
          aria-busy={saving || undefined}
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
          className="mx-auto flex w-full max-w-[1008px] flex-col gap-8 px-6 pb-16 pt-10 md:pb-24 md:pt-14"
        >
          {/* Introduction */}
          <div className="flex flex-col items-start gap-3">
            <h1 className="text-[32px] font-medium leading-[1.2] tracking-[-0.02em] text-ink md:text-[44px]">{INTRO.title}</h1>
            <p className="text-[16px] leading-[1.4] text-muted md:text-[18px]">{INTRO.body}</p>
            <p className="flex items-center gap-2 rounded-btn bg-surface px-3.5 py-2.5 text-[14px] font-medium leading-[1.25] text-ink">
              <Icon name="mail" size={18} className="shrink-0 text-muted" />
              <span className="min-w-0 break-words">
                {INTRO.signedInAs} {state.email || INTRO.email}
              </span>
            </p>
          </div>

          {/* Communication preference */}
          <fieldset className={`${CARD} m-0 flex min-w-0 flex-col gap-5`}>
            <legend className="sr-only">{fullComms ? "Communication preference" : CH.emailLabel}</legend>
            {fullComms && <ChannelChoice channel={state.channel} onChange={(channel) => update({ channel })} />}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor={ids.email} className={`text-[13px] font-medium leading-[1.25] ${errors.email ? "text-error" : "text-ink"}`}>
                  {CH.emailLabel} *
                </label>
                <input
                  ref={emailRef}
                  id={ids.email}
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={state.email}
                  onChange={(e) => update({ email: e.target.value })}
                  aria-required
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                  className={`${INPUT} ${errors.email ? "border-error bg-error-bg" : "border-[#d1d5db]"}`}
                />
                {errors.email && <FieldError id={`${ids.email}-error`}>{errors.email}</FieldError>}
              </div>
              {showMobile && (
                <div className="anim-pop flex flex-col gap-1.5">
                  <label htmlFor={ids.mobile} className={`text-[13px] font-medium leading-[1.25] ${errors.mobile ? "text-error" : "text-ink"}`}>
                    {CH.mobileLabel} *
                  </label>
                  <input
                    ref={mobileRef}
                    id={ids.mobile}
                    type="tel"
                    autoComplete="tel"
                    placeholder={CH.mobilePlaceholder}
                    value={state.mobile}
                    onChange={(e) => update({ mobile: e.target.value })}
                    aria-required
                    aria-invalid={errors.mobile ? true : undefined}
                    aria-describedby={errors.mobile ? `${ids.mobile}-error` : undefined}
                    className={`${INPUT} ${errors.mobile ? "border-error bg-error-bg" : "border-[#d1d5db]"}`}
                  />
                  {errors.mobile && <FieldError id={`${ids.mobile}-error`}>{errors.mobile}</FieldError>}
                </div>
              )}
            </div>
          </fieldset>

          {/* Topics (dimmed and locked while unsubscribed from all) */}
          <fieldset disabled={state.unsubscribeAll} className={`m-0 flex min-w-0 flex-col gap-8 border-0 p-0 ${state.unsubscribeAll ? "opacity-50" : ""}`}>
            <legend className="sr-only">{PREF_SELECT_HEADING.title}</legend>
            <div aria-hidden="true" className="flex flex-col gap-1.5 pt-4">
              <h2 className="text-[24px] font-medium leading-[1.2] text-ink md:text-[28px]">{PREF_SELECT_HEADING.title}</h2>
              <p className="text-[15px] leading-[1.25] text-muted">{PREF_SELECT_HEADING.body}</p>
            </div>

            <TopicCard<GroupTopicId>
              eyebrow={PREF_GROUP.eyebrow}
              title={PREF_GROUP.title}
              topics={GROUP_TOPICS}
              selected={state.group}
              onChange={(t) => update({ group: t })}
            />

            <section aria-labelledby="pref-other-markets" className={`${CARD} flex flex-col gap-5`}>
              <div className="flex flex-col gap-1">
                <p className={EYEBROW}>{OTHER.eyebrow}</p>
                <h3 id="pref-other-markets" className="text-[18px] font-medium leading-[1.2] text-ink md:text-[20px]">
                  {OTHER.title}
                </h3>
                <p className="hidden text-[13px] leading-[1.25] text-muted md:block">{OTHER.hint}</p>
                <p className="text-[13px] leading-[1.25] text-muted md:hidden">{OTHER.hintMobile}</p>
              </div>
              <ul>
                {PREF_MARKETS.map((m) => (
                  <MarketRow
                    key={m.id}
                    name={m.name}
                    topics={marketTopics(m.id)}
                    selected={ticked(m.id)}
                    open={open.includes(m.id)}
                    onToggle={() => setOpen((o) => (o.includes(m.id) ? o.filter((x) => x !== m.id) : [...o, m.id]))}
                    onChange={(t) => setMarket(m.id, t)}
                  />
                ))}
              </ul>
              <div className="flex items-center gap-3 pt-2">
                <Check id="pref-all-markets" checked={othersAll} mixed={othersSome} onChange={setAllOthers} />
                <label htmlFor="pref-all-markets" className="cursor-pointer text-[15px] font-bold leading-[1.2] text-ink">
                  {OTHER.allMarkets}
                </label>
              </div>
            </section>
          </fieldset>

          {/* Opt out from all */}
          <div className="flex items-start gap-3 pt-2">
            <Check
              id="pref-unsubscribe"
              checked={state.unsubscribeAll}
              onChange={(v) =>
                update(
                  v
                    ? {
                        unsubscribeAll: true,
                        group: [],
                        markets: Object.fromEntries(PREF_MARKETS.map((m) => [m.id, []])) as unknown as PrefState["markets"],
                      }
                    : { unsubscribeAll: false },
                )
              }
            />
            <label htmlFor="pref-unsubscribe" className="flex cursor-pointer flex-col gap-0.5 pt-0.5">
              <span className="text-[15px] font-bold leading-[1.2] text-ink">{PREF_UNSUBSCRIBE.label}</span>
              <span className="text-[13px] leading-[1.25] text-muted">{PREF_UNSUBSCRIBE.description}</span>
            </label>
          </div>

          {/* Save */}
          <div ref={saveRef} className="flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-4">
            <SubmitButton sending={saving} label={ACT.save} sendingLabel="Saving" variant="dark" className="w-full md:w-auto md:px-7 md:text-[16px]" />
            <p className="text-[13px] leading-[1.25] text-muted" aria-live="polite">
              {savedNote ? (
                <span className="inline-flex items-center gap-1.5 text-ink">
                  <Icon name="check_circle" size={16} />
                  {ACT.saved}.
                </span>
              ) : null}{" "}
              {ACT.lastUpdated} {lastUpdated}
            </p>
          </div>
        </form>
      </main>

      {/* Mobile sticky bar while there are unsaved changes and the inline Save is off screen */}
      {dirty && !saveInView && (
        <div className="anim-pop fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-line bg-white px-6 py-2.5 shadow-[0_-4px_16px_rgba(17,24,38,0.08)] md:hidden">
          <span className="text-[14px] leading-[1.25] text-muted">{ACT.unsaved}</span>
          <Button variant="dark" onClick={save} aria-disabled={saving || undefined} className="min-h-11 px-5 py-2.5 text-[15px]">
            {saving ? "Saving" : ACT.save}
          </Button>
        </div>
      )}

      <footer className="border-t border-line bg-white">
        <div className="mx-auto max-w-(--page-max) px-6 md:px-10 lg:px-[67px]">
          <div className="py-10 md:py-14">
            <Logo />
          </div>
          <div className="border-t border-line py-8 text-[13px] leading-[1.45] text-muted">{PREF_FOOTER}</div>
        </div>
      </footer>
    </>
  );
}
