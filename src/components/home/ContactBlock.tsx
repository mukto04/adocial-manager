"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { Clock, Globe2, Mail, MessageCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { Container, SplitHeading } from "@/components/home/primitives";
import { CONTACT, CONTACT_PAGE, HOME } from "@/data/siteData";

const EMPTY = { name: "", email: "", message: "" };

/** Contact card + short enquiry form with service chips. */
export function ContactBlock() {
  const [interests, setInterests] = useState<string[]>([]);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);

  const toggle = (value: string) =>
    setInterests((cur) => (cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Please add your name and email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    // TODO: connect to a real endpoint (form service / CRM). Client-side only, like /contact.
    setTimeout(() => {
      setLoading(false);
      setForm(EMPTY);
      setInterests([]);
      toast.success("Message received! We'll reply within 24 hours.");
    }, 700);
  };

  return (
    <section id="contact" className="bg-canvas py-20 md:py-28">
      <Container>
        <SplitHeading soft label={HOME.contact.eyebrow} lead={HOME.contact.heading} muted={HOME.contact.headingMuted} />

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-[minmax(0,420px)_1fr] gap-4">
          <Reveal {...softReveal}>
            <div className="flex h-full flex-col rounded-[28px] border border-white bg-white/80 p-7 md:p-8 shadow-[0_30px_60px_-44px_rgba(11,22,51,0.4)] backdrop-blur-sm">
              <Image
                src="/images/logo/logo.png"
                alt="Adocial"
                width={300}
                height={78}
                className="h-8 w-auto self-start object-contain"
              />
              <p className="mt-6 type-body text-ink-secondary">{CONTACT_PAGE.copy}</p>

              <ul className="mt-8 space-y-4">
                <li className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-surface text-brand-strong">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <a href={`mailto:${CONTACT.email}`} className="type-body-medium text-ink hover:text-brand-strong">
                    {CONTACT.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-surface text-brand-strong">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <a
                    href={CONTACT.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-body-medium text-ink hover:text-brand-strong"
                  >
                    WhatsApp chat
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-surface text-brand-strong">
                    <Globe2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="type-body text-ink-secondary">{CONTACT.officeTimezones}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-surface text-brand-strong">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="type-body text-ink-secondary">{CONTACT.responseTime}</span>
                </li>
              </ul>

              <Link
                href="/contact"
                className="mt-auto pt-8 type-body-medium text-brand-strong underline-offset-4 hover:underline"
              >
                Prefer the full strategy form? →
              </Link>
            </div>
          </Reveal>

          <Reveal {...softReveal} delay={0.2}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="h-full rounded-[28px] border border-white bg-white/80 p-7 md:p-8 shadow-[0_30px_60px_-44px_rgba(11,22,51,0.4)] backdrop-blur-sm"
            >
              <fieldset>
                <legend className="type-body-medium text-ink">{HOME.contact.interestLabel}</legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {CONTACT_PAGE.channels.map((c) => {
                    const on = interests.includes(c.value);
                    return (
                      <button
                        key={c.value}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(c.value)}
                        className={cn(
                          "rounded-full border px-4 py-2 type-label-medium transition-colors cursor-pointer",
                          on
                            ? "border-brand-strong bg-brand-strong text-white"
                            : "border-line-strong bg-white text-ink hover:border-brand-strong"
                        )}
                      >
                        {c.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="type-label-medium text-ink">Name*</span>
                  <Input
                    className="mt-2"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </label>
                <label className="block">
                  <span className="type-label-medium text-ink">Email*</span>
                  <Input
                    className="mt-2"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="type-label-medium text-ink">Message</span>
                <Textarea
                  className="mt-2"
                  placeholder={CONTACT_PAGE.messagePlaceholder}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </label>

              <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="type-label text-ink-secondary">
                  {HOME.contact.consent}{" "}
                  <Link href="/legal" className="text-ink underline underline-offset-4">
                    terms and privacy policy
                  </Link>
                  .
                </p>
                <Button type="submit" variant="primary" disabled={loading}>
                  <span>{loading ? "Sending…" : HOME.contact.submit}</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
