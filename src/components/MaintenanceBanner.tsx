import type {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "@quartz-community/types";
import style from "./styles/maintenance-banner.scss";
// @ts-expect-error - Inline script is loaded as text by the tsup text-loader.
import script from "./scripts/maintenance-banner.inline.ts";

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

const DEFAULT_TITLE = "Плановые сервисные работы";
const DEFAULT_MESSAGE =
  "В ближайшее время возможны временные перебои в работе портала.";

export default ((opts?: MaintenanceBannerOptions) => {
  const options = {
    enabled: opts?.enabled !== false,
    title: opts?.title?.trim() || DEFAULT_TITLE,
    message: opts?.message?.trim() || DEFAULT_MESSAGE,
    start: opts?.start?.trim() || "",
    end: opts?.end?.trim() || "",
    timeZone: opts?.timeZone?.trim() || "Europe/Moscow",
  };

  const MaintenanceBanner: QuartzComponent = (
    _props: QuartzComponentProps,
  ) => {
    if (!options.enabled) return null;

    return (
      <aside
        class="maintenance-banner"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        hidden
        data-maintenance-banner
        data-start={options.start}
        data-end={options.end}
        data-time-zone={options.timeZone}
      >
        <div class="maintenance-banner__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" focusable="false">
            <path
              d="M12 3.5 2.9 19.2a1 1 0 0 0 .87 1.5h16.46a1 1 0 0 0 .87-1.5L12 3.5Z"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linejoin="round"
            />
            <path
              d="M12 9v4.8m0 3.1v.1"
              stroke="currentColor"
              stroke-width="1.9"
              stroke-linecap="round"
            />
          </svg>
        </div>
        <div class="maintenance-banner__body">
          <strong class="maintenance-banner__title">{options.title}</strong>
          <span class="maintenance-banner__message">{options.message}</span>
          <span class="maintenance-banner__schedule" data-maintenance-schedule />
        </div>
        <button
          class="maintenance-banner__close"
          type="button"
          aria-label="Закрыть уведомление"
          title="Закрыть уведомление"
          data-maintenance-close
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m6 6 12 12M18 6 6 18"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </aside>
    );
  };

  MaintenanceBanner.css = style;
  MaintenanceBanner.afterDOMLoaded = script;
  return MaintenanceBanner;
}) satisfies QuartzComponentConstructor<MaintenanceBannerOptions>;
