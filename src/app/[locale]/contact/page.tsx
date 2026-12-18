"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, CheckCircle2, Clock3, Globe2, Mail, MessageCircle, type LucideIcon } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button, ArrowBadge } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { Container, SplitHeading } from "@/components/home/primitives";
import { useSiteData } from "@/i18n/site-data";

const INITIAL = {
  name: "",
  email: "",
  website: "",
  spend: "$5,000 - $15,000/mo",
  message: "",
};

const REACH_ICONS: Record<string, LucideIcon> = {
  chat: MessageCircle,
  email: Mail,
  hours: Globe2,
};

/** Boxed field on the white form card: soft fill, brand focus ring. */
const FIELD =
  "mt-2 h-12 w-full rounded-[12px] border border-line bg-canvas px-4 type-body text-ink placeholder:text-ink-muted transition-colors duration-200 hover:border-line-strong focus:border-brand focus:bg-paper focus:outline-none focus:ring-4 focus:ring-brand/15";

/** Visible field label (never placeholder-only). */
function FieldLabel({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="type-label-medium text-ink">
      {children}
      {required && <span className="text-brand-ink"> *</span>}
    </label>
  );
}

export default function ContactPage() {
  const t = useTranslations("ui.ContactPage");
  const { CONTACT, CONTACT_PAGE } = useSiteData();
  const [form, setForm] = useState(INITIAL);
  const [interests, setInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [submittedAs, setSubmittedAs] = useState<{ name: string; email: string } | null>(null);

  // The footer's audit pill sends visitors here with ?email= filled in.
  useEffect(() => {
    const email = new URLSearchParams(window.location.search).get("email");
    if (email) setForm((f) => (f.email ? f : { ...f, email }));
  }, []);

  const set = (key: keyof typeof INITIAL) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const toggle = (value: string) =>
    setInterests((cur) => (cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error(t("errorMissing"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast.error(t("errorInvalidEmail"));
      return;
    }
    setLoading(true);
    // TODO: connect to a real endpoint (form service / CRM). Currently client-side only.
    setTimeout(() => {
      setLoading(false);
      setSubmittedAs({ name: form.name, email: form.email });
      setForm(INITIAL);
      setInterests([]);
      toast.success(t("successToast"));
    }, 700);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader />

      <main>
        <section className="bg-canvas pt-16 pb-20 md:pt-24 md:pb-28">
          <Container>
            {/* Section title, same split heading as the landing sections */}
            <SplitHeading as="h1" soft label={CONTACT_PAGE.eyebrow} lead={CONTACT_PAGE.heading} muted={CONTACT_PAGE.headingMuted} />

            <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start lg:gap-6">
              {/* Left: ways to reach us, compact rows on desktop, 2-col grid on tablet */}
              <Reveal {...softReveal} className="order-2 grid grid-cols-1 gap-3 md:grid-cols-2 lg:sticky lg:top-28 lg:order-1 lg:grid-cols-1">
                {CONTACT_PAGE.reach.map((r) => {
                  const Icon = REACH_ICONS[r.id];
                  const link =
                    r.id === "chat"
                      ? { href: CONTACT.whatsappLink, label: `WhatsApp ${CONTACT.whatsappDisplay}`, external: true }
                      : r.id === "email"
                        ? { href: `mailto:${CONTACT.email}`, label: CONTACT.email, external: false }
                        : null;

                  const body = (
                    <>
                      <div className="flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-ink ring-1 ring-inset ring-brand/20 transition-colors duration-300 dark:bg-[#1b2e5e] dark:text-[#a8c2ff] dark:ring-brand/40 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1 pe-12">
                          <h2 className="type-body-medium text-ink">{r.title}</h2>
                          <p className="mt-0.5 type-label leading-snug text-ink-secondary">{r.note}</p>
                        </div>
                      </div>

                      {/* Corner notch: a canvas-coloured cut-out in the top-right corner, with two small
                          inverse-radius pieces so the card's edges curve into it, holding a round badge. */}
                      <span aria-hidden="true" className="pointer-events-none absolute top-0 end-0 h-[60px] w-[60px] rounded-es-[20px] bg-canvas" />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 end-[60px] h-5 w-5 rtl:-scale-x-100 bg-[radial-gradient(circle_at_0_100%,transparent_19.5px,var(--bg-canvas)_20px)]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[60px] end-0 h-5 w-5 rtl:-scale-x-100 bg-[radial-gradient(circle_at_0_100%,transparent_19.5px,var(--bg-canvas)_20px)]"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-1 end-1 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-paper text-ink shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-line/80 transition-colors duration-300",
                          link && "group-hover:bg-brand group-hover:text-white group-hover:ring-brand",
                        )}
                      >
                        {link ? (
                          <ArrowUpRight
                            className="h-5 w-5 rtl:-scale-x-100 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                          />
                        ) : (
                          <Clock3 className="h-5 w-5" />
                        )}
                      </span>
                      {link ? (
                        <p className="mt-auto pt-4">
                          <span className="block border-t border-line pt-4 type-label-medium text-ink transition-colors group-hover:text-brand-ink">
                            {link.label}
                          </span>
                        </p>
                      ) : (
                        <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                          {CONTACT.officeTimezones.split(" • ").map((tz) => (
                            <li key={tz} className="rounded-full bg-canvas px-2.5 py-1 type-label-medium text-ink">
                              {tz}
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  );

                  const card = "group relative flex h-full flex-col rounded-[20px] bg-paper p-5 md:p-6";
                  return link ? (
                    <a
                      key={r.id}
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={cn(card, "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand")}
                    >
                      {body}
                    </a>
                  ) : (
                    <div key={r.id} className={card}>
                      {body}
                    </div>
                  );
                })}
              </Reveal>

              {/* Right: white form card */}
              <Reveal
                {...softReveal}
                delay={0.1}
                className="order-1 rounded-[28px] border border-line bg-paper p-6 sm:p-10 lg:order-2 lg:p-12"
              >
                {submittedAs ? (
                  <div className="flex min-h-[420px] flex-col items-start justify-center" role="status">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-tint-soft text-brand-ink">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h2 className="mt-6 type-h3-compact text-ink">{CONTACT_PAGE.successTitle}</h2>
                    <p className="mt-3 max-w-[480px] type-body text-ink-secondary">
                      {t.rich("successBody", {
                        name: submittedAs.name,
                        email: submittedAs.email,
                        strong: (chunks) => <strong className="text-ink">{chunks}</strong>,
                      })}
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Button asChild variant="pill" badge="start">
                        <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer">
                          <ArrowBadge />
                          <span>{t("chatWhatsApp")}</span>
                        </a>
                      </Button>
                      <Button type="button" variant="secondary" onClick={() => setSubmittedAs(null)}>
                        {t("sendAnother")}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="type-h3-compact text-balance text-ink">{CONTACT_PAGE.panelHeading}</h2>
                    <p className="mt-3 max-w-[520px] type-body text-ink-secondary">{CONTACT_PAGE.panelCopy}</p>

                    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6 border-t border-line pt-8">
                      <div>
                        <FieldLabel htmlFor="c-name" required>{t("nameLabel")}</FieldLabel>
                        <input id="c-name" className={FIELD} required autoComplete="name" placeholder={t("namePlaceholder")} value={form.name} onChange={(e) => set("name")(e.target.value)} />
                      </div>
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <FieldLabel htmlFor="c-email" required>{t("emailLabel")}</FieldLabel>
                          <input id="c-email" className={FIELD} type="email" required autoComplete="email" placeholder={t("emailPlaceholder")} value={form.email} onChange={(e) => set("email")(e.target.value)} />
                        </div>
                        <div>
                          <FieldLabel htmlFor="c-site">{t("websiteLabel")}</FieldLabel>
                          <input id="c-site" className={FIELD} type="url" inputMode="url" autoComplete="url" placeholder={t("websitePlaceholder")} value={form.website} onChange={(e) => set("website")(e.target.value)} />
                        </div>
                      </div>

                      <fieldset>
                        <legend className="type-label-medium text-ink">{CONTACT_PAGE.helpLabel}</legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {CONTACT_PAGE.channels.map((c) => {
                            const on = interests.includes(c.value);
                            return (
                              <label
                                key={c.value}
                                className={cn(
                                  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 type-label-medium transition-colors duration-200 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/20",
                                  on
                                    ? "border-brand bg-brand-tint-soft text-brand-ink"
                                    : "border-line bg-paper text-ink hover:border-line-strong"
                                )}
                              >
                                <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(c.value)} />
                                <span
                                  className={cn(
                                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                                    on ? "border-brand bg-brand text-white" : "border-line-strong"
                                  )}
                                  aria-hidden="true"
                                >
                                  {on && <Check className="h-3 w-3" strokeWidth={3} />}
                                </span>
                                {c.label}
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div>
                        <FieldLabel htmlFor="c-budget">{t("budgetLabel")}</FieldLabel>
                        <Select value={form.spend} onValueChange={set("spend")}>
                          <SelectTrigger
                            id="c-budget"
                            className="mt-2 h-12 rounded-[12px] border border-line bg-canvas px-4 type-body text-ink shadow-none hover:border-line-strong focus:border-brand focus:bg-paper focus:ring-4 focus:ring-brand/15 [&>svg]:text-ink-muted"
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {CONTACT_PAGE.budgets.map((o) => (
                              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <FieldLabel htmlFor="c-msg">{t("goalsLabel")}</FieldLabel>
                        <textarea
                          id="c-msg"
                          rows={4}
                          className={cn(FIELD, "h-auto resize-none py-3")}
                          placeholder={t("goalsPlaceholder")}
                          value={form.message}
                          onChange={(e) => set("message")(e.target.value)}
                        />
                      </div>

                      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                        <p className="type-label text-ink-secondary">
                          <span className="text-brand-ink">*</span> {t("required")}
                        </p>
                        <Button type="submit" variant="pill" badge="start" disabled={loading}>
                          <ArrowBadge />
                          <span>{loading ? t("sending") : CONTACT_PAGE.submit}</span>
                        </Button>
                      </div>
                    </form>
                  </>
                )}
              </Reveal>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooter cta={false} />
    </div>
  );
}
