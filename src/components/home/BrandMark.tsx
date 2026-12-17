import type { CSSProperties } from "react";
import {
  SiFacebook,
  SiFacebookHex,
  SiGmail,
  SiGmailHex,
  SiGoogle,
  SiGoogleHex,
  SiGoogleads,
  SiGoogleadsHex,
  SiGoogleanalytics,
  SiGoogleanalyticsHex,
  SiGooglemaps,
  SiGooglemapsHex,
  SiGoogletagmanager,
  SiGoogletagmanagerHex,
  SiInstagram,
  SiInstagramHex,
  SiMessenger,
  SiMessengerHex,
  SiMeta,
  SiMetaHex,
  SiShopify,
  SiShopifyHex,
  SiTiktok,
  SiTiktokHex,
  SiWhatsapp,
  SiWhatsappHex,
  SiYoutube,
  SiYoutubeHex,
} from "@icons-pack/react-simple-icons";

type Mark = { Icon: typeof SiMeta; hex: string };

/* Official marks from Simple Icons, with each brand's own colour. */
const MARKS: Record<string, Mark> = {
  meta: { Icon: SiMeta, hex: SiMetaHex },
  googleads: { Icon: SiGoogleads, hex: SiGoogleadsHex },
  facebook: { Icon: SiFacebook, hex: SiFacebookHex },
  google: { Icon: SiGoogle, hex: SiGoogleHex },
  instagram: { Icon: SiInstagram, hex: SiInstagramHex },
  youtube: { Icon: SiYoutube, hex: SiYoutubeHex },
  messenger: { Icon: SiMessenger, hex: SiMessengerHex },
  gmail: { Icon: SiGmail, hex: SiGmailHex },
  whatsapp: { Icon: SiWhatsapp, hex: SiWhatsappHex },
  maps: { Icon: SiGooglemaps, hex: SiGooglemapsHex },
  tiktok: { Icon: SiTiktok, hex: SiTiktokHex },
  analytics: { Icon: SiGoogleanalytics, hex: SiGoogleanalyticsHex },
  shopify: { Icon: SiShopify, hex: SiShopifyHex },
  tagmanager: { Icon: SiGoogletagmanager, hex: SiGoogletagmanagerHex },
};

/**
 * Platform mark in currentColor. Exposes the brand colour as `--brand-c` so a
 * parent hover state can switch to it (`group-hover:text-(--brand-c)`).
 */
export function BrandMark({ id, className }: { id: string; className?: string }) {
  const mark = MARKS[id];
  if (!mark) return null;
  const { Icon, hex } = mark;
  return (
    <Icon
      className={className}
      color="currentColor"
      aria-hidden="true"
      style={{ "--brand-c": hex } as CSSProperties}
    />
  );
}
