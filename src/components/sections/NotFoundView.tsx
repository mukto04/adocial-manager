import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button, ArrowIcon } from "@/components/ui/button";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionLabel } from "@/components/home/primitives";

export function NotFoundView() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <section className="w-full bg-white py-24 md:py-32 px-5 md:px-[30px]">
          <Reveal className="mx-auto max-w-[640px] flex flex-col items-center text-center">
            <p className="font-display font-semibold leading-none tracking-[-0.06em] text-brand text-figure-xl">
              404
            </p>
            <SectionLabel className="mt-6">Error</SectionLabel>
            <h1 className="mt-4 type-h2 text-ink">Page Not Found</h1>
            <p className="mt-4 max-w-[440px] type-body text-ink-secondary">
              The page you are looking for does not exist or has been moved.
            </p>
            <div className="mt-8">
              <Button asChild variant="primary">
                <Link href="/">
                  <ArrowIcon direction="left" />
                  <span>Back to Homepage</span>
                </Link>
              </Button>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
