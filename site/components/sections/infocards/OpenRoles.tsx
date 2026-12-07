import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { PAD } from "@/components/ui/type";

/**
 * "Open roles in [Market]" (OurPeople local OpenRoles 1924:22033). White band: Medium 40 heading, muted sub, three
 * outlined role cards (title, location and contract type with icons, "View role" with open_in_new), then the dark
 * "See all open roles" button. The roles and the jobs board are external, so the links are inert.
 */
export type OpenRole = { title: string; location: string; contract: string; href: string | null };

export function OpenRoles({
  title,
  sub,
  roles,
  viewLabel,
  cta,
  id = "open-roles",
}: {
  title: string;
  sub?: string;
  roles: OpenRole[];
  viewLabel: string;
  cta: { label: string; href: string | null };
  id?: string;
}) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} aria-labelledby={headingId} className={`${PAD.data} lg:pt-0`} containerClassName="flex flex-col gap-6 md:gap-8">
      <div className="flex max-w-[760px] flex-col gap-2.5">
        <h2 id={headingId} className="text-[28px] font-medium leading-[1.2] text-ink md:text-[34px] lg:text-[40px]">
          {title}
        </h2>
        {sub && <p className="text-[16px] leading-[1.48] text-muted lg:text-[18px]">{sub}</p>}
      </div>
      <ul role="list" className="grid gap-4 md:grid-cols-3 lg:gap-5">
        {roles.map((r, i) => (
          <li key={i} className="flex flex-col gap-3 rounded-control border border-line bg-white p-6">
            <h3 className="text-[18px] font-medium leading-[1.3] text-ink">{r.title}</h3>
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted">
              <span className="inline-flex items-center gap-1">
                <Icon name="location_on" size={16} />
                {r.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Icon name="schedule" size={16} />
                {r.contract}
              </span>
            </p>
            <SmartLink href={r.href} className="mt-2 inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-ink hover:underline hover:underline-offset-4">
              {viewLabel}
              <span className="sr-only">: {r.title} (external site)</span>
              <Icon name="open_in_new" size={16} />
            </SmartLink>
          </li>
        ))}
      </ul>
      <Button variant="dark" href={cta.href} icon={cta.href?.startsWith("/") ? "arrow_forward" : "open_in_new"} iconSize={18} className="self-start pr-6">
        {cta.label}
        {!cta.href?.startsWith("/") && <span className="sr-only">(external site)</span>}
      </Button>
    </Section>
  );
}
