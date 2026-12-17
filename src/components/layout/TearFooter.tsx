"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import PushpinTearFooter from "@/components/ui/pushpin-tear-footer";
import { CONTACT, FOOTER } from "@/data/siteData";

/**
 * Adocial's footer panel: the pushpin tear poster on brand-blue stock.
 * The email pill hands the address to the contact form instead of a
 * newsletter (there is no list to subscribe to).
 */
export function TearFooter() {
  const router = useRouter();
  const year = new Date().getFullYear();
  const [services, company] = FOOTER.columns;

  return (
    <PushpinTearFooter
      className="adocial-tear"
      brand="Adocial."
      name="Adocial"
      eyebrow="meta & google ads"
      logoHref="/"
      logo={
        <span className="adocial-tear-logo">
          <Image src="/images/logo/favicon.png" alt="" width={100} height={84} />
        </span>
      }
      sheet="#275feb"
      paper="#f6f7f9"
      paperInk="#0b1633"
      seed={11}
      fontSans="var(--font-sans)"
      email={CONTACT.email}
      socials={[
        { icon: "chat", label: "WhatsApp", href: CONTACT.whatsappLink },
        { icon: "mail", label: "Email", href: `mailto:${CONTACT.email}` },
      ]}
      newsletter={{
        label: "Free ad account audit. Leave your email.",
        placeholder: "you@company.com",
        sentLabel: "opening the form…",
      }}
      onSubscribe={(email) => router.push(`/contact?email=${encodeURIComponent(email)}`)}
      status={{ label: CONTACT.responseTime, href: "/contact" }}
      mark="From $300/mo · No lock-in"
      aside="Serving US · UK · AU"
      columns={[
        {
          title: services.title.toLowerCase(),
          links: services.links,
          cta: { label: "audit.", href: "/contact" },
        },
        {
          title: company.title.toLowerCase(),
          links: company.links.filter((l) => l.label !== "Contact").slice(0, 4),
          cta: { label: "talk.", href: "/contact" },
        },
      ]}
      chat={{ label: "whatsapp", href: CONTACT.whatsappLink }}
      sideLinks={[
        { icon: "shield", label: "privacy", href: "/legal", image: "/images/footer/privacy.webp" },
        { icon: "doc", label: "terms", href: "/legal", image: "/images/footer/terms.webp" },
      ]}
      copyright={`© ${year} Adocial`}
      credit={FOOTER.tagline}
      handle={{ label: "Book a call", href: "/contact" }}
    />
  );
}
