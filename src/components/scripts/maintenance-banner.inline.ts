(() => {
  const selector = "[data-maintenance-banner]";
  const storagePrefix = "quartz-maintenance-banner-dismissed:";

  const formatDate = (value: string, timeZone: string): string => {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "";
    try {
      return new Intl.DateTimeFormat("ru-RU", {
        timeZone,
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
    } catch {
      return new Intl.DateTimeFormat("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
    }
  };

  const updateBanner = (banner: HTMLElement): void => {
    const startValue = banner.dataset.start ?? "";
    const endValue = banner.dataset.end ?? "";
    const start = startValue ? new Date(startValue).getTime() : Number.NEGATIVE_INFINITY;
    const end = endValue ? new Date(endValue).getTime() : Number.POSITIVE_INFINITY;
    const now = Date.now();
    const valid = (!startValue || Number.isFinite(start)) &&
      (!endValue || Number.isFinite(end)) &&
      start < end;
    const key = storagePrefix + (startValue || "always") + ":" + (endValue || "never");

    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(key) === "1";
    } catch {
      // Storage may be unavailable in restricted browser contexts.
    }

    // Show the notice in advance; hide it only after the maintenance window ends.
    const active = valid && now < end && !dismissed;
    banner.hidden = !active;

    const schedule = banner.querySelector<HTMLElement>("[data-maintenance-schedule]");
    if (schedule) {
      const zone = banner.dataset.timeZone || "Europe/Moscow";
      const from = startValue ? formatDate(startValue, zone) : "";
      const to = endValue ? formatDate(endValue, zone) : "";
      schedule.textContent = from && to
        ? `Период работ: ${from} — ${to} (${zone})`
        : from
          ? `Начало работ: ${from} (${zone})`
          : to
            ? `Окончание работ: ${to} (${zone})`
            : "";
    }

    const close = banner.querySelector<HTMLButtonElement>("[data-maintenance-close]");
    if (close && close.dataset.bound !== "true") {
      close.dataset.bound = "true";
      close.addEventListener("click", () => {
        try {
          sessionStorage.setItem(key, "1");
        } catch {
          // The banner still closes for the current rendered page.
        }
        banner.hidden = true;
      });
    }
  };

  const updateAll = (): void => {
    document.querySelectorAll<HTMLElement>(selector).forEach(updateBanner);
  };

  updateAll();
  document.addEventListener("nav", updateAll);
  window.setInterval(updateAll, 30_000);
})();
