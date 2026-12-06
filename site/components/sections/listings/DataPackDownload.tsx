import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

/**
 * "Sustainability data" (SGOV Disclosures — 2025 ESG data pack 947:29811).
 * Centred Medium 24 title and muted sub, then a surface panel (r12, 28/32): a 32px icon, Medium 20 file name
 * with a muted 14 description, and a dark "Download" button on the right. Mobile: the button drops below, full width.
 */
export type DataPackDownloadProps = {
  title: string;
  sub: string;
  /** Material Symbols ligature */
  icon: string;
  name: string;
  description: string;
  /** href null = inert (no file in the prototype) */
  action: { label: string; href: string | null };
  id?: string;
};

export function DataPackDownload({ title, sub, icon, name, description, action, id = "sustainability-data" }: DataPackDownloadProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} aria-labelledby={headingId} className="py-12 md:py-14 lg:py-16">
      <div className="mx-auto flex max-w-[1246px] flex-col items-center gap-5 md:gap-[30px] lg:py-8">
        <h2 id={headingId} className="text-center text-[22px] font-medium tracking-[-0.02em] text-ink lg:text-[24px]">
          {title}
        </h2>
        <p className="text-center text-[14px] font-medium tracking-[-0.02em] text-muted md:text-[16px]">{sub}</p>
        <div className="flex w-full flex-col gap-4 rounded-card bg-surface p-5 md:flex-row md:items-center md:gap-6 md:px-8 md:py-7">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <Icon name={icon} size={32} className="text-ink" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <h3 className="text-[18px] font-medium text-ink lg:text-[20px]">{name}</h3>
              <p className="text-[13px] text-muted-surface lg:text-[14px]">{description}</p>
            </div>
          </div>
          <Button
            variant="dark"
            href={action.href}
            icon="download"
            iconLeading
            className="w-full min-h-0! px-5! py-3! md:w-auto"
            aria-label={`${action.label}, ${name}`}
          >
            {action.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}
