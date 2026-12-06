import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { EnquiryRoutes } from "@/components/sections/forms/EnquiryRoutes";
import { ContactEnquiryForm } from "@/components/sections/forms/ContactEnquiryForm";
import { ContactCtaBand } from "@/components/sections/forms/ContactCtaBand";
import { OfficeCards } from "@/components/sections/contact/OfficeCards";
import { CONTACT_ENQUIRY_FORM } from "@/data/site/offices";
import { JP_CONTACT_FORM_BODY, JP_CONTACT_INTRO, JP_ENQUIRY_ROUTES, JP_GROUP_CONTACT, JP_OFFICES } from "@/data/site/pages/contact";

export const metadata: Metadata = { title: "Contact us | ESR Japan — website prototype" };

/**
 * /jp/contact: Local_ContactUs (1340:84466; mobile 1340:84467). The header "Contact us" button carries
 * aria-current="page". Intro, four Japan enquiry routes (2 x 2), the Japan and nearby offices, the enquiry
 * form (no market field: the market comes from the site), then the band to the group contact page.
 */
export default function JapanContactPage() {
  return (
    <LocalPageShell
      breadcrumb={[
        { label: "Home", href: "/jp" },
        { label: "Contact us", href: null },
      ]}
    >
      <PageIntro variant="display" subSize={19} title={JP_CONTACT_INTRO.title} body={JP_CONTACT_INTRO.body} />
      <div className="bg-white pt-8 md:pt-10 lg:pt-12">
        <EnquiryRoutes routes={JP_ENQUIRY_ROUTES} cols={2} />
      </div>
      <OfficeCards {...JP_OFFICES} id="office-locations" />
      <ContactEnquiryForm {...CONTACT_ENQUIRY_FORM} body={JP_CONTACT_FORM_BODY} id="send-us-a-message" />
      <ContactCtaBand {...JP_GROUP_CONTACT} bg="white" />
    </LocalPageShell>
  );
}
