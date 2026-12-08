import type { QuartzComponent, QuartzComponentConstructor } from "@quartz-community/types";
export interface MaintenanceBannerOptions {
  enabled?: boolean;
  title?: string;
  message?: string;
  /** Inclusive ISO 8601 timestamp. If omitted, the banner has no start limit. */
  start?: string;
  /** Exclusive ISO 8601 timestamp. If omitted, the banner has no end limit. */
  end?: string;
  /** IANA time zone used for the displayed schedule. */
  timeZone?: string;
}
declare const _default: QuartzComponentConstructor<MaintenanceBannerOptions>;
export default _default;
