import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";

const style = ".maintenance-banner{box-sizing:border-box;width:min(100% - 2rem,1200px);margin:.75rem auto 1rem;padding:.9rem 1rem;display:grid;grid-template-columns:2rem minmax(0,1fr) 2rem;align-items:start;gap:.85rem;color:var(--dark);background:color-mix(in srgb,var(--secondary) 9%,var(--light));border:1px solid color-mix(in srgb,var(--secondary) 35%,var(--lightgray));border-left:4px solid var(--secondary);border-radius:.65rem;box-shadow:0 2px 8px rgb(0 0 0 / 5%);font-family:inherit}.maintenance-banner[hidden]{display:none!important}.maintenance-banner .maintenance-banner__icon{display:flex;align-items:center;justify-content:center;width:2rem;height:2rem;color:var(--secondary)}.maintenance-banner .maintenance-banner__icon svg{width:1.55rem;height:1.55rem}.maintenance-banner .maintenance-banner__body{min-width:0;display:flex;flex-direction:column;gap:.2rem;line-height:1.45}.maintenance-banner .maintenance-banner__title{color:var(--dark);font-size:.98rem;font-weight:650}.maintenance-banner .maintenance-banner__message{color:var(--darkgray);font-size:.9rem}.maintenance-banner .maintenance-banner__schedule{color:var(--gray);font-size:.8rem;font-variant-numeric:tabular-nums}.maintenance-banner .maintenance-banner__schedule:empty{display:none}.maintenance-banner .maintenance-banner__close{display:inline-flex;align-items:center;justify-content:center;width:2rem;height:2rem;padding:0;color:var(--darkgray);background:transparent;border:0;border-radius:.4rem;cursor:pointer;transition:color .15s ease,background-color .15s ease}.maintenance-banner .maintenance-banner__close svg{width:1.15rem;height:1.15rem}.maintenance-banner .maintenance-banner__close:hover{color:var(--dark);background:color-mix(in srgb,var(--secondary) 12%,transparent)}.maintenance-banner .maintenance-banner__close:focus-visible{outline:2px solid var(--secondary);outline-offset:2px}@media(max-width:800px){.maintenance-banner{width:calc(100% - 1rem);margin:.5rem auto .75rem;padding:.75rem;grid-template-columns:1.65rem minmax(0,1fr) 1.75rem;gap:.55rem;border-radius:.5rem}.maintenance-banner .maintenance-banner__icon{width:1.65rem;height:1.65rem}.maintenance-banner .maintenance-banner__icon svg{width:1.35rem;height:1.35rem}.maintenance-banner .maintenance-banner__title{font-size:.92rem}.maintenance-banner .maintenance-banner__message{font-size:.84rem}}@media(prefers-reduced-motion:reduce){.maintenance-banner__close{transition:none}}";
const script = "(() => {\n  const selector = \"[data-maintenance-banner]\";\n  const storagePrefix = \"quartz-maintenance-banner-dismissed:\";\n  const formatDate = (value, timeZone) => {\n    const date = new Date(value);\n    if (!Number.isFinite(date.getTime())) return \"\";\n    try {\n      return new Intl.DateTimeFormat(\"ru-RU\", {\n        timeZone, day: \"2-digit\", month: \"2-digit\", year: \"numeric\",\n        hour: \"2-digit\", minute: \"2-digit\",\n      }).format(date);\n    } catch {\n      return new Intl.DateTimeFormat(\"ru-RU\", {\n        day: \"2-digit\", month: \"2-digit\", year: \"numeric\",\n        hour: \"2-digit\", minute: \"2-digit\",\n      }).format(date);\n    }\n  };\n  const updateBanner = (banner) => {\n    const startValue = banner.dataset.start ?? \"\";\n    const endValue = banner.dataset.end ?? \"\";\n    const start = startValue ? new Date(startValue).getTime() : Number.NEGATIVE_INFINITY;\n    const end = endValue ? new Date(endValue).getTime() : Number.POSITIVE_INFINITY;\n    const valid = (!startValue || Number.isFinite(start)) &&\n      (!endValue || Number.isFinite(end)) && start < end;\n    const key = storagePrefix + (startValue || \"always\") + \":\" + (endValue || \"never\");\n    let dismissed = false;\n    try { dismissed = sessionStorage.getItem(key) === \"1\"; } catch {}\n    banner.hidden = !(valid && Date.now() >= start && Date.now() < end && !dismissed);\n    const schedule = banner.querySelector(\"[data-maintenance-schedule]\");\n    if (schedule) {\n      const zone = banner.dataset.timeZone || \"Europe/Moscow\";\n      const from = startValue ? formatDate(startValue, zone) : \"\";\n      const to = endValue ? formatDate(endValue, zone) : \"\";\n      schedule.textContent = from && to ? `Период работ: ${from} — ${to} (${zone})`\n        : from ? `Начало работ: ${from} (${zone})`\n        : to ? `Окончание работ: ${to} (${zone})` : \"\";\n    }\n    const close = banner.querySelector(\"[data-maintenance-close]\");\n    if (close && close.dataset.bound !== \"true\") {\n      close.dataset.bound = \"true\";\n      close.addEventListener(\"click\", () => {\n        try { sessionStorage.setItem(key, \"1\"); } catch {}\n        banner.hidden = true;\n      });\n    }\n  };\n  const updateAll = () => document.querySelectorAll(selector).forEach(updateBanner);\n  updateAll();\n  document.addEventListener(\"nav\", updateAll);\n  window.setInterval(updateAll, 30000);\n})();";
const DEFAULT_TITLE = "Плановые сервисные работы";
const DEFAULT_MESSAGE = "В ближайшее время возможны временные перебои в работе портала.";

const MaintenanceBanner = (opts = {}) => {
  const options = {
    enabled: opts.enabled !== false,
    title: opts.title?.trim() || DEFAULT_TITLE,
    message: opts.message?.trim() || DEFAULT_MESSAGE,
    start: opts.start?.trim() || "",
    end: opts.end?.trim() || "",
    timeZone: opts.timeZone?.trim() || "Europe/Moscow",
  };
  const Component = () => {
    if (!options.enabled) return null;
    return _jsxs("aside", {
      class: "maintenance-banner",
      role: "status",
      "aria-live": "polite",
      "aria-atomic": "true",
      hidden: true,
      "data-maintenance-banner": true,
      "data-start": options.start,
      "data-end": options.end,
      "data-time-zone": options.timeZone,
      children: [
        _jsx("div", {
          class: "maintenance-banner__icon",
          "aria-hidden": "true",
          children: _jsx("svg", {
            viewBox: "0 0 24 24", fill: "none", focusable: "false",
            children: _jsxs("g", {
              children: [
                _jsx("path", { d: "M12 3.5 2.9 19.2a1 1 0 0 0 .87 1.5h16.46a1 1 0 0 0 .87-1.5L12 3.5Z", stroke: "currentColor", "stroke-width": "1.7", "stroke-linejoin": "round" }),
                _jsx("path", { d: "M12 9v4.8m0 3.1v.1", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round" })
              ]
            })
          })
        }),
        _jsxs("div", {
          class: "maintenance-banner__body",
          children: [
            _jsx("strong", { class: "maintenance-banner__title", children: options.title }),
            _jsx("span", { class: "maintenance-banner__message", children: options.message }),
            _jsx("span", { class: "maintenance-banner__schedule", "data-maintenance-schedule": true })
          ]
        }),
        _jsx("button", {
          class: "maintenance-banner__close",
          type: "button",
          "aria-label": "Закрыть уведомление",
          title: "Закрыть уведомление",
          "data-maintenance-close": true,
          children: _jsx("svg", {
            viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true",
            children: _jsx("path", { d: "m6 6 12 12M18 6 6 18", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round" })
          })
        })
      ]
    });
  };
  Component.css = style;
  Component.afterDOMLoaded = script;
  return Component;
};

export { MaintenanceBanner as default };
