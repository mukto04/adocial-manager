import { Link } from "@/i18n/navigation";
import { CloudEdge } from "@/components/home/CloudEdge";
import { Container, SplitHeading } from "@/components/home/primitives";
import { Button, ArrowBadge } from "@/components/ui/button";
import { Reveal, softReveal } from "@/components/motion/MotionPrimitives";
import { ServicesStack } from "@/components/home/ServicesStack";
import { useSiteData } from "@/i18n/site-data";

/** Home: the three services as a horizontal scroll stack; the full detail lives on /services. */
export function ServicesPreview() {
  const { HOME_SERVICES } = useSiteData();
  return (
    <section className="relative overflow-x-clip bg-canvas py-20 md:py-28">
      <CloudEdge from="white" to="canvas" />
      <Container className="relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SplitHeading soft label={HOME_SERVICES.eyebrow} lead={HOME_SERVICES.heading} muted={HOME_SERVICES.headingMuted} />
          <Reveal {...softReveal} delay={0.1}>
            {/* Same primary pill as the hero CTA. */}
            <Button asChild variant="pill" badge="start">
              <Link href={HOME_SERVICES.cta.href}>
                <ArrowBadge />
                <span>{HOME_SERVICES.cta.label}</span>
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 md:mt-14">
          <ServicesStack />
        </div>
      </Container>
    </section>
  );
}
