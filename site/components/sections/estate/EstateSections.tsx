import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SmartLink } from "@/components/ui/SmartLink";
import { HIT } from "@/components/ui/type";
import type { ContactsVariant } from "@/config/prototype";
import { EYEBROW, H2 } from "./styles";

/**
 * Static sections of the Estate leasing page (Figma 2276:817 desktop, 2011:21535 mobile). Section padding 72 at
 * 1440 (56 at 390), 67px gutters (the shared Container).
 */

const TEXT_LINK = `${HIT} group inline-flex w-fit items-center gap-3 text-[13px] font-bold leading-5 text-ink underline underline-offset-2`;

function Head({ id, eyebrow, title, sub, center = false }: { id: string; eyebrow: string; title?: string; sub?: string; center?: boolean }) {
  return (
    <div className={center ? "text-center" : undefined}>
      <p className={EYEBROW}>{eyebrow}</p>
      {title && (
        <h2 id={id} className={`mt-2 ${H2}`}>
          {title}
        </h2>
      )}
      {sub && <p className="mt-2 text-[15px] leading-[1.5] text-muted lg:text-[17px]">{sub}</p>}
    </div>
  );
}

/** "Intro — 50/50" (2009:21413): three Medium 32 lines on the left, muted 17 body and a text link on the right */
export function EstateIntro({ copy, href }: { copy: { lines: string[]; body: string; link: string }; href: string }) {
  return (
    <section aria-label={copy.lines.join(" ")} className="bg-white py-14 lg:py-[100px]">
      <Container className="grid gap-6 lg:grid-cols-2 lg:gap-16">
        <p className="text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-ink md:text-[30px] lg:text-[34px]">
          {copy.lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
        <div className="flex flex-col gap-5">
          <p className="text-[15px] leading-[1.5] text-muted lg:text-[17px]">{copy.body}</p>
          <a href={href} className={TEXT_LINK}>
            {copy.link}
            <Icon name="arrow_forward" size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </Container>
    </section>
  );
}

/**
 * "Location" (2009:21446): surface band; on the left the eyebrow, Medium 32 heading, address with a pin and the
 * drive times (label left, Medium value right, line rules), then "Explore Westlink →"; on the right a greyscale map
 * placeholder with the dark estate pin. Stacked below 1024 (map first at 390, as drawn).
 */
export function EstateLocation({
  copy,
}: {
  copy: { eyebrow: string; title: string; address: string; rows: { label: string; value: string }[]; link: { label: string; href: string | null }; pin: string };
}) {
  return (
    <section aria-labelledby="estate-location" className="bg-surface py-14 lg:py-[100px]">
      <Container className="grid gap-8 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-4">
          <Head id="estate-location" eyebrow={copy.eyebrow} title={copy.title} />
          <p className="flex items-start gap-2 text-[14px] leading-[1.5] text-ink">
            <Icon name="location_on" size={18} className="mt-px" />
            {copy.address}
          </p>
          <dl className="mt-2">
            {copy.rows.map((r) => (
              <div key={r.label} className="flex items-center justify-between gap-3 border-b border-line py-3 text-[14px] leading-[1.5]">
                <dt className="text-ink">{r.label}</dt>
                <dd className="font-medium text-ink">{r.value}</dd>
              </div>
            ))}
          </dl>
          <SmartLink href={copy.link.href} className={`mt-2 ${TEXT_LINK}`}>
            {copy.link.label}
            <Icon name="arrow_forward" size={18} className="transition-transform group-hover:translate-x-1" />
          </SmartLink>
        </div>
        <div className="relative max-lg:-order-1">
          <ImagePlaceholder label={`Map: ${copy.pin}, ${copy.address}`} icon={false} className="aspect-[780/520] w-full rounded-control bg-[#ECEDEF]" />
          <span className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white shadow-panel">
            <Icon name="location_on" size={16} />
            {copy.pin}
          </span>
        </div>
      </Container>
    </section>
  );
}

/** "Estate amenities — mosaic" (2010:21516): one large captioned image beside two stacked (stacked at 390) */
export function EstateAmenities({ copy }: { copy: { eyebrow: string; title: string; sub: string; images: string[] } }) {
  const [big, ...small] = copy.images;
  const tile = (caption: string, large: boolean) => (
    <figure className={`relative overflow-hidden rounded-control ${large ? "min-h-[300px] lg:min-h-[584px]" : "min-h-[200px] lg:min-h-0"}`}>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#EEEFF1] via-[#C9CBD0] to-[#50545D]" />
      <span aria-hidden="true" className="icon absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white" style={{ fontSize: 32 }}>
        image
      </span>
      <figcaption className={`absolute inset-x-0 bottom-0 p-5 font-medium text-white lg:p-6 ${large ? "text-[17px] lg:text-[20px]" : "text-[14px] lg:text-[15px]"}`}>{caption}</figcaption>
    </figure>
  );
  return (
    <section aria-labelledby="estate-amenities" className="bg-white py-14 lg:py-[72px]">
      <Container>
        <Head id="estate-amenities" eyebrow={copy.eyebrow} title={copy.title} sub={copy.sub} />
        <div className="mt-6 grid gap-4 lg:mt-8 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-6">
          {tile(big, true)}
          <div className="grid gap-4 lg:grid-rows-2 lg:gap-6">{small.map((c) => tile(c, false))}</div>
        </div>
      </Container>
    </section>
  );
}

/**
 * "Sustainability" (2010:21569): surface band; five white icon cards (radius 12) in a row (two columns at 390),
 * then a white feature card with an image placeholder beside the Medium 24 quote and "Read about our
 * sustainability approach →".
 */
export function EstateSustainability({
  copy,
}: {
  copy: { eyebrow: string; title: string; sub: string; items: { icon: string; title: string; body: string }[]; quote: string; link: { label: string; href: string | null } };
}) {
  return (
    <section aria-labelledby="estate-sustainability" className="bg-surface py-14 lg:py-[100px]">
      <Container>
        <Head id="estate-sustainability" eyebrow={copy.eyebrow} title={copy.title} sub={copy.sub} />
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:mt-8 lg:grid-cols-5 lg:gap-6">
          {copy.items.map((i) => (
            <li key={i.title} className="flex flex-col gap-2 rounded-card bg-white p-5 lg:p-6">
              <Icon name={i.icon} size={24} className="text-ink" />
              <p className="mt-1 text-[15px] font-medium leading-[1.4] text-ink lg:text-[16px]">{i.title}</p>
              <p className="text-[12px] leading-[1.5] text-muted lg:text-[13px]">{i.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 grid items-center gap-6 rounded-card bg-white p-5 md:grid-cols-[minmax(0,376px)_minmax(0,1fr)] md:gap-10 lg:mt-6 lg:p-6">
          <ImagePlaceholder className="aspect-square w-full rounded-control border border-muted" />
          <div className="flex flex-col gap-4">
            <p className="text-[20px] font-medium leading-[1.35] text-ink lg:text-[24px]">{copy.quote}</p>
            <SmartLink href={copy.link.href} className={TEXT_LINK}>
              {copy.link.label}
              <Icon name="arrow_forward" size={18} className="transition-transform group-hover:translate-x-1" />
            </SmartLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** "Feature — image + text" (2010:21609): copy and a dark "View available space →" button on the left, a large image on the right */
export function EstateFeature({ copy, href }: { copy: { eyebrow: string; title: string; body: string; cta: string }; href: string }) {
  return (
    <section aria-labelledby="estate-feature" className="bg-white py-14 lg:py-[100px]">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col gap-4">
          <Head id="estate-feature" eyebrow={copy.eyebrow} title={copy.title} />
          <p className="text-[15px] leading-[1.5] text-muted lg:text-[16px]">{copy.body}</p>
          <a href={href} className="mt-2 inline-flex min-h-[48px] w-fit items-center gap-2 rounded-btn bg-ink px-5 text-[14px] font-medium text-white hover:bg-black">
            {copy.cta}
            <Icon name="arrow_forward" size={18} />
          </a>
        </div>
        <ImagePlaceholder className="aspect-[740/552] w-full rounded-control border border-muted max-lg:-order-1" />
      </Container>
    </section>
  );
}

/** "Connected community" (2010:21668): centred eyebrow, quote mark, Medium 32 quote, avatar + name, a rule and the customer names */
export function EstateCommunity({ copy }: { copy: { eyebrow: string; quote: string; name: string; role: string; customers: string[] } }) {
  return (
    <section aria-label={copy.eyebrow} className="bg-white py-14 lg:py-[100px]">
      <Container className="flex flex-col items-center text-center">
        <p className={EYEBROW}>{copy.eyebrow}</p>
        <figure className="mt-6 flex max-w-[960px] flex-col items-center">
          <span aria-hidden="true" className="text-[64px] font-bold leading-[0.6] text-line lg:text-[80px]">
            “
          </span>
          <blockquote className="mt-6 text-[22px] font-medium leading-[1.35] text-ink lg:text-[34px]">{copy.quote}</blockquote>
          <figcaption className="mt-6 flex items-center gap-3 text-left">
            <span aria-hidden="true" className="size-11 rounded-full bg-line" />
            <span className="flex flex-col">
              <span className="text-[14px] font-medium text-ink">{copy.name}</span>
              <span className="text-[12px] text-muted">{copy.role}</span>
            </span>
          </figcaption>
        </figure>
        <ul aria-label="Customers at Westlink" className="mt-8 flex w-full flex-wrap justify-center gap-x-10 gap-y-3 border-t border-line pt-8 lg:mt-10">
          {copy.customers.map((c) => (
            <li key={c} className="text-[13px] font-semibold tracking-[0.02em] text-muted">
              {c}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/**
 * "Downloads + planning documentation" (2010:21692): surface band, three white cards (radius 8) in a row: icon, Medium
 * 15 title over a muted 12 line, and a download icon (the files: inert) or an arrow (Planning documentation: its page).
 */
export function EstateResources({
  copy,
}: {
  copy: { eyebrow: string; title: string; items: { icon: string; title: string; meta: string; href: string | null; kind: "download" | "page" }[] };
}) {
  return (
    <section aria-labelledby="estate-resources" className="bg-surface py-14 lg:py-[72px]">
      <Container>
        <Head id="estate-resources" eyebrow={copy.eyebrow} title={copy.title} />
        <ul className="mt-6 grid gap-3 md:grid-cols-3 lg:mt-8 lg:gap-6">
          {copy.items.map((i) => (
            <li key={i.title}>
              <SmartLink href={i.href} className="group flex min-h-[88px] items-center gap-4 rounded-control bg-white px-5 py-4 transition-shadow hover:shadow-panel lg:px-6">
                <Icon name={i.icon} size={24} className="text-ink" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[15px] font-medium leading-[1.4] text-ink group-hover:underline">{i.title}</span>
                  <span className="text-[12px] leading-[1.5] text-muted">{i.meta}</span>
                </span>
                <Icon name={i.kind === "download" ? "download" : "arrow_forward"} size={20} className="text-ink" />
              </SmartLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

type EstateContactsCopy = {
  eyebrow: string;
  title: string;
  people: { name: string; role: string; phone: string; email: string }[];
  team: { title: string; body: string; phone: string; email: string; enquire: string };
};

/**
 * "Leasing contacts" (2013:21693): two outlined cards (radius 8) with a grey avatar, name, role, phone · email.
 * Prototype variants (?contacts=): "nophoto" drops the avatars and tightens the cards; "team" shows no individuals,
 * one block with the team phone and email and an Enquire button to the enquiry form (`enquiryId`).
 */
export function EstateContacts({ copy, variant = "people", enquiryId }: { copy: EstateContactsCopy; variant?: ContactsVariant; enquiryId: string }) {
  if (variant === "team") {
    const t = copy.team;
    return (
      <section aria-labelledby="estate-contacts" className="bg-white py-14 lg:py-[72px]">
        <Container>
          <Head id="estate-contacts" eyebrow={copy.eyebrow} title={t.title} />
          <div className="mt-6 flex flex-col gap-5 rounded-control border border-line bg-white p-5 md:flex-row md:items-center md:justify-between lg:mt-8 lg:px-6">
            <div className="flex min-w-0 flex-col gap-2">
              <p className="text-[15px] leading-[1.5] text-muted lg:text-[16px]">{t.body}</p>
              <p className="flex flex-col gap-1.5 text-[14px] text-ink md:flex-row md:gap-6">
                <span className="inline-flex items-center gap-2">
                  <Icon name="call" size={18} className="text-muted" />
                  {t.phone}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Icon name="mail" size={18} className="text-muted" />
                  {t.email}
                </span>
              </p>
            </div>
            <Button variant="dark" href={`#${enquiryId}`} className="w-full md:w-auto">
              {t.enquire}
            </Button>
          </div>
        </Container>
      </section>
    );
  }
  const photo = variant === "people";
  return (
    <section aria-labelledby="estate-contacts" className="bg-white py-14 lg:py-[72px]">
      <Container>
        <Head id="estate-contacts" eyebrow={copy.eyebrow} title={copy.title} />
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:mt-8 lg:gap-6">
          {copy.people.map((p, i) => (
            <li key={i} className={`flex items-center gap-4 rounded-control border border-line bg-white ${photo ? "p-5 lg:px-6" : "px-5 py-4"}`}>
              {photo && <span aria-hidden="true" className="size-14 shrink-0 rounded-full bg-line lg:size-16" />}
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[15px] font-medium text-ink lg:text-[16px]">{p.name}</span>
                <span className="text-[13px] text-muted">{p.role}</span>
                <span className="text-[13px] text-ink">
                  {p.phone}
                  <span aria-hidden="true">{"  ·  "}</span>
                  {p.email}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
