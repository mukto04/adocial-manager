import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Free Strategy Call",
  description:
    "Tell us about your business and goals. Free 15-minute strategy review for Meta Ads, Google Ads, and conversion tracking.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
