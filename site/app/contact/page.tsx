import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { EnquiryRoutes } from "@/components/sections/forms/EnquiryRoutes";
import { ContactEnquiryForm } from "@/components/sections/forms/ContactEnquiryForm";
import { OfficeCards } from "@/components/sections/contact/OfficeCards";
import { CONTACT_ENQUIRY_FORM, ENQUIRY_ROUTES } from "@/data/site/offices";
import { CONTACT_HQS, CONTACT_INTRO } from "@/data/site/pages/contact";

export const metadata: Metadata = { title: "Contact us | ESR — website prototype" };

/**
 * /contact (CONTACT): Group_ContactUs (1340:84464; mobile 1340:84465). Header active item: none; the header
 * "Contact us" button carries aria-current="page". Intro, the five enquiry routes, the three HQ office
 * cards, then "Send us a message".
 */
export default function ContactPage() {
  return (
    <PageShell
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Contact us", href: null },
      ]}
    >
      {/* Display intro: Bold 48 H1 + 19px muted sub (max 760) */}
      <PageIntro variant="display" subSize={19} title={CONTACT_INTRO.title} body={CONTACT_INTRO.body} />
      {/* Five enquiry route cards (emails and jobs.esr.com are inert). The routes band has no top padding,
          so the hero's 48px bottom padding (32 at 390) sits here. Both bands are white. */}
      <div className="bg-white pt-8 md:pt-10 lg:pt-12">
        <EnquiryRoutes routes={ENQUIRY_ROUTES} />
      </div>
      {/* Office locations: the three HQs (phones and directions inert) */}
      <OfficeCards {...CONTACT_HQS} id="office-locations" />
      {/* Send us a message: prototype-only submit, validates, inline confirmation */}
      <ContactEnquiryForm {...CONTACT_ENQUIRY_FORM} id="send-us-a-message" />
    </PageShell>
  );
}
