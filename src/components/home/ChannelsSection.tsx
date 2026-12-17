import { ChannelsOrbit } from "@/components/home/ChannelsOrbit";
import { CloudEdge } from "@/components/home/CloudEdge";

/** Channels band: orbit visual only. Negative bottom margin lets the next
 * section slide over the orbit's faded release tail instead of leaving a blank screen. */
export function ChannelsSection() {
  return (
    <section className="relative bg-canvas -mb-[45vh] motion-reduce:mb-0">
      <CloudEdge from="white" to="canvas" className="z-10" />
      <ChannelsOrbit />
    </section>
  );
}
