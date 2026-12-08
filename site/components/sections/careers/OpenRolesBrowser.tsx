"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { InertLink } from "@/components/ui/InertLink";
import { FilterDropdown } from "@/components/ui/FilterDropdown";
import { COUNTRIES, DEPARTMENTS, OPEN_ROLES_COPY as C, ROLES, type Department, type Market, type Role } from "@/data/site/openRoles";

/**
 * Open roles page body (Figma "OpenRoles local" 2339:628, mobile 2339:989; the primary layout for Group and local).
 * The market comes from the visitor's location (IP address) on the live site; here each site passes its default.
 * Country dropdown (2341:2): All countries, the market as a whole (multi-country markets), then every country with
 * its role count; countries with no roles are greyed out and show the empty state. Bottom sheet on mobile.
 * "Search all countries" is a text link under the field. Department chips (dropdown on mobile) keep their value
 * across countries unless the department has no roles there. Each department shows up to 4 roles, then "View all".
 * Few roles (client feedback round): when the results are FLAT_MAX or fewer they are one flat list, each row naming
 * its department, with no department headings. Department chips and the mobile dropdown are left out too when
 * the country itself has FLAT_MAX or fewer roles (with more, they stay so a department filter can be cleared).
 */
type Scope = "market" | "all" | string;
const PER_GROUP = 4;
/** At or below this many results the list is flat (no department groups) */
const FLAT_MAX = 5;

export function OpenRolesBrowser({ market, enquiryHref, initialScope = "market" }: { market: Market; enquiryHref: string; initialScope?: Scope }) {
  const [scope, setScope] = useState<Scope>(initialScope);
  const [dept, setDept] = useState<Department | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const topRef = useRef<HTMLDivElement>(null);

  const countryName = (id: string) => COUNTRIES.find((c) => c.id === id)?.name ?? id;
  const inScope = (s: Scope) =>
    s === "all" ? ROLES : s === "market" ? ROLES.filter((r) => market.countries.includes(r.country)) : ROLES.filter((r) => r.country === s);
  const where = (s: Scope) => (s === "all" ? "all" : s === "market" ? market.name : countryName(s));

  const scoped = useMemo(() => inScope(scope), [scope]); // eslint-disable-line react-hooks/exhaustive-deps
  // A country with only a few roles has no department filter, so a department kept from another country is ignored
  const filterable = scoped.length > FLAT_MAX;
  const shown = dept && filterable ? scoped.filter((r) => r.department === dept) : scoped;
  const flat = shown.length <= FLAT_MAX;
  const deptCounts = filterable ? DEPARTMENTS.map((d) => ({ d, n: scoped.filter((r) => r.department === d).length })).filter((x) => x.n > 0) : [];

  const choose = (s: Scope) => {
    setScope(s);
    setExpanded({});
    if (dept && !inScope(s).some((r) => r.department === dept)) setDept(null);
  };
  const searchAll = () => {
    choose("all");
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const label = scope === "all" ? C.allCountries : where(scope);
  const w = where(scope);

  return (
    <>
      {/* Filters band */}
      <div ref={topRef} className="scroll-mt-24 bg-surface py-5 md:py-6">
        <Container className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <CountryPicker scope={scope} label={label} market={market} onChoose={choose} />
            {filterable && (
              <div className="md:hidden [&>div]:w-full [&>div>button]:w-full [&>div>button]:justify-between">
                <span className="mb-1.5 block text-[13px] font-medium text-muted">{C.departmentLabel}</span>
                <FilterDropdown
                  label={C.departmentLabel}
                  allLabel={C.allDepartments}
                  options={deptCounts.map((x) => ({ id: x.d, label: `${x.d} (${x.n})` }))}
                  value={dept}
                  onChange={(v) => setDept(v as Department | null)}
                />
              </div>
            )}
          </div>
          <p className="flex items-start gap-2 text-[13px] leading-5 text-muted md:text-[14px]">
            <Icon name="info" size={18} className="shrink-0" />
            <span>
              {scope === "all" ? `Showing roles in all ${COUNTRIES.length} countries.` : C.showing(w)}{" "}
              {scope === "all" ? (
                <button type="button" onClick={() => choose("market")} className="font-medium text-ink underline underline-offset-2">
                  {C.backTo(market.name)}
                </button>
              ) : (
                <button type="button" onClick={searchAll} className="font-medium text-ink underline underline-offset-2">
                  {C.searchAll}
                </button>
              )}
            </span>
          </p>
        </Container>
      </div>

      {/* Results */}
      <section aria-labelledby="open-roles-count" className="bg-white pb-16 pt-8 md:pb-20 md:pt-10">
        <Container className="flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-5">
            <h2 id="open-roles-count" aria-live="polite" className="text-[22px] font-medium leading-[1.25] text-ink md:text-[28px]">
              {C.count(shown.length, w)}
            </h2>
            {deptCounts.length > 0 && (
              <div role="group" aria-label={C.departmentLabel} className="hidden flex-wrap gap-2 md:flex">
                <Chip selected={dept === null} onClick={() => setDept(null)}>{`All (${scoped.length})`}</Chip>
                {deptCounts.map((x) => (
                  <Chip key={x.d} selected={dept === x.d} onClick={() => setDept(dept === x.d ? null : x.d)}>{`${x.d} (${x.n})`}</Chip>
                ))}
              </div>
            )}
          </div>

          {shown.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-control border border-line px-6 py-12 text-center">
              <Icon name="work_history" size={40} className="text-muted" />
              <h3 className="text-[20px] font-medium text-ink md:text-[22px]">{C.empty.title(w === "all" ? "any country" : w)}</h3>
              <p className="max-w-[520px] text-[16px] leading-[1.5] text-muted">{C.empty.body}</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button variant="dark" icon="public" iconLeading onClick={searchAll}>
                  {C.searchAll}
                </Button>
                <Button variant="outlineDark" href={enquiryHref}>
                  {C.empty.enquiry}
                </Button>
              </div>
            </div>
          ) : flat ? (
            // Few roles: one list, the department in each row's meta line
            <ul role="list">
              {shown.map((r) => (
                <RoleRow key={r.id} role={r} showDepartment />
              ))}
            </ul>
          ) : (
            DEPARTMENTS.map((d) => {
              const list = shown.filter((r) => r.department === d);
              if (!list.length) return null;
              const open = expanded[d];
              const visible = open ? list : list.slice(0, PER_GROUP);
              return (
                <div key={d} className="flex flex-col gap-3 md:gap-4">
                  <h3 className="flex items-baseline gap-2 text-[18px] font-medium text-ink md:text-[22px]">
                    {d} <span className="text-[16px] font-normal text-muted md:text-[18px]">({list.length})</span>
                  </h3>
                  <ul role="list">
                    {visible.map((r) => (
                      <RoleRow key={r.id} role={r} />
                    ))}
                  </ul>
                  {list.length > PER_GROUP && (
                    <button
                      type="button"
                      onClick={() => setExpanded((e) => ({ ...e, [d]: !open }))}
                      className="inline-flex w-fit items-center gap-1.5 text-[15px] font-medium text-ink underline underline-offset-4"
                    >
                      {open ? C.showFewer : C.viewAll(list.length)}
                      <Icon name={open ? "expand_less" : "arrow_forward"} size={18} />
                    </button>
                  )}
                </div>
              );
            })
          )}
        </Container>
      </section>

      {/* Help band */}
      <section className="bg-surface py-10 md:py-12">
        <Container className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2.5">
            <h2 className="text-[24px] font-medium leading-[1.2] text-ink md:text-[28px]">{C.band.title}</h2>
            <p className="text-[15px] text-muted md:text-[16px]">{C.band.body}</p>
          </div>
          <Button variant="dark" icon="public" iconLeading onClick={searchAll} className="w-full md:w-auto">
            {C.band.cta}
          </Button>
        </Container>
      </section>
    </>
  );
}

function RoleRow({ role: r, showDepartment = false }: { role: Role; showDepartment?: boolean }) {
  return (
    <li className="flex items-center gap-3 border-t border-line py-4 md:py-5">
      <div className="flex min-w-0 flex-1 flex-col gap-1 md:gap-1.5">
        <span className="text-[16px] font-medium text-ink md:text-[18px]">{r.title}</span>
        <span className="text-[13px] text-muted md:text-[14px]">
          {showDepartment && <>{r.department}  ·  </>}
          {r.location}  ·  Full-time  ·  Posted {r.posted} day{r.posted === 1 ? "" : "s"} ago
        </span>
      </div>
      <InertLink className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-medium text-ink hover:underline hover:underline-offset-4">
        <span className="hidden md:inline">{C.viewRole}</span>
        <span className="sr-only md:hidden">
          {C.viewRole}: {r.title}
        </span>
        <span className="sr-only">(opens Workable)</span>
        <Icon name="open_in_new" size={18} />
      </InertLink>
    </li>
  );
}

function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-[14px] font-medium transition-colors ${
        selected ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}

/** Country field + menu (desktop) / bottom sheet (mobile) */
function CountryPicker({ scope, label, market, onChoose }: { scope: Scope; label: string; market: Market; onChoose: (s: Scope) => void }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !wrapRef.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const count = (ids: string[]) => ROLES.filter((r) => ids.includes(r.country)).length;
  const pick = (s: Scope) => {
    onChoose(s);
    setOpen(false);
    setQ("");
    btnRef.current?.focus();
  };
  const items: { s: Scope; name: string; n: number }[] = [
    { s: "all", name: C.allCountries, n: ROLES.length },
    ...(market.countries.length > 1 ? [{ s: "market" as Scope, name: market.name, n: count(market.countries) }] : []),
    ...COUNTRIES.map((c) => ({ s: (market.countries.length === 1 && c.id === market.countries[0] ? "market" : c.id) as Scope, name: c.name, n: count([c.id]) })),
  ].filter((it) => !q || it.name.toLowerCase().includes(q.toLowerCase()));

  const list = (
    <ul role="listbox" aria-labelledby={`${id}-label`} className="flex flex-col">
      {items.map((it, i) => {
        const sel = it.s === scope;
        const divider = i > 0 && items[i - 1].s === "all" ? "border-t border-line" : market.countries.length > 1 && items[i - 1]?.s === "market" ? "border-t border-line" : "";
        return (
          <li key={`${it.s}-${it.name}`} className={divider}>
            <button
              type="button"
              role="option"
              aria-selected={sel}
              onClick={() => pick(it.s)}
              className={`flex w-full items-center gap-2 px-5 py-3 text-left text-[16px] md:px-4 md:py-2.5 ${sel ? "bg-surface font-medium" : "hover:bg-surface"} ${
                it.n === 0 ? "text-[#9CA3AF]" : "text-ink"
              }`}
            >
              <span className="flex-1">{it.name}</span>
              <span className={`text-[14px] ${it.n === 0 ? "text-[#9CA3AF]" : "text-muted"}`}>
                {it.n} {it.n === 1 ? "role" : "roles"}
              </span>
              <Icon name="check" size={20} className={sel ? "" : "invisible"} />
            </button>
          </li>
        );
      })}
    </ul>
  );

  const search = (
    <label className="flex items-center gap-2 rounded-control border border-line px-3 py-2.5">
      <Icon name="search" size={20} className="text-muted" />
      <span className="sr-only">{C.searchCountries}</span>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={C.searchCountries} className="w-full bg-transparent text-[15px] outline-none placeholder:text-muted" />
    </label>
  );

  return (
    <div ref={wrapRef} className="relative w-full md:w-[360px]">
      <span id={`${id}-label`} className="mb-1.5 block text-[13px] font-medium text-muted">
        {C.countryLabel}
      </span>
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex h-[50px] w-full items-center gap-2 rounded-control border bg-white px-4 text-left text-[16px] text-ink ${open ? "border-2 border-ink" : "border-line"}`}
      >
        <Icon name="location_on" size={20} className="text-muted" />
        <span className="flex-1 truncate">
          <span className="sr-only">{C.countryLabel}: </span>
          {label}
        </span>
        <Icon name={open ? "expand_less" : "expand_more"} size={20} />
      </button>
      {open && (
        <>
          {/* Mobile: bottom sheet */}
          <div className="fixed inset-0 z-50 bg-ink/50 md:hidden" aria-hidden onClick={() => setOpen(false)} />
          <div className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col rounded-t-2xl bg-white pb-6 pt-2 md:hidden">
            <div className="mx-auto mb-2 h-1 w-10 rounded bg-line" />
            <div className="flex items-center px-5 pb-2">
              <span className="flex-1 text-[18px] font-medium text-ink">{C.countryLabel}</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close">
                <Icon name="close" size={24} />
              </button>
            </div>
            <div className="px-5 pb-2">{search}</div>
            <div className="overflow-y-auto">{list}</div>
          </div>
          {/* Desktop: menu */}
          <div className="absolute left-0 top-full z-40 mt-1.5 hidden w-[360px] rounded-control border border-line bg-white pb-2 pt-3 shadow-[0_8px_24px_rgba(0,0,0,0.12)] md:block">
            <div className="px-3 pb-2">{search}</div>
            <div className="max-h-[480px] overflow-y-auto">{list}</div>
          </div>
        </>
      )}
    </div>
  );
}
