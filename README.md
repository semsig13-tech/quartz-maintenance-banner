# Quartz Maintenance Banner

A responsive, dismissible service-maintenance banner for [Quartz 5](https://quartz.jzhao.xyz/). The banner can be scheduled with ISO 8601 start and end timestamps, follows the active Quartz theme, and remembers dismissal for the current browser tab session.

## Features

- Rendered in the page header, above the main portal content.
- Configurable title, message, start time, end time, and time zone.
- Appears automatically when the configured maintenance window starts and disappears when it ends.
- If start and end are omitted, the banner is displayed continuously.
- Close button with dismissal remembered in `sessionStorage` for the current tab.
- Responsive layout and light/dark theme support using Quartz CSS variables.
- Compatible with Quartz community plugin manifests and component conventions.

## Installation

In a Quartz project that supports GitHub community plugins, add the plugin to the `plugins` section of `quartz.config.yaml`:

```yaml
plugins:
  - source: github:semsig13-tech/quartz-maintenance-banner
    enabled: true
    options:
      enabled: true
      title: "Плановые сервисные работы"
      message: "В указанный период портал может быть временно недоступен."
      start: "2026-12-10T22:00:00+03:00"
      end: "2026-12-11T02:00:00+03:00"
      timeZone: "Europe/Moscow"
    layout:
      position: header
      priority: 1
```

Keep the plugin entry under the existing top-level `plugins:` key; do not create a second plugins section. Rebuild the Quartz site after changing the configuration.

## Configuration

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Enables or disables the banner. |
| `title` | `string` | `Плановые сервисные работы` | Banner heading. |
| `message` | `string` | `В указанный период портал может быть временно недоступен.` | Explanatory text. |
| `start` | `string` | — | Inclusive start timestamp in ISO 8601 format. |
| `end` | `string` | — | Exclusive end timestamp in ISO 8601 format. |
| `timeZone` | `string` | `Europe/Moscow` | IANA time zone used to format displayed dates and times. |

### Scheduling rules

- Use ISO 8601 timestamps with an explicit UTC offset, for example `2026-12-10T22:00:00+03:00`.
- The banner is visible from `start` (inclusive) until `end` (exclusive).
- If only `start` is set, the banner appears from that moment onward.
- If only `end` is set, the banner remains visible until that moment.
- If neither is set, the banner is visible whenever `enabled: true`.
- The browser checks the schedule on page load and periodically while the page remains open.

### Dismissal

Closing the banner hides it for the current tab session. It can appear again in a new tab or browser session, and it will never be shown outside its configured time window.

## Styling

The component uses Quartz theme variables such as `--light`, `--lightgray`, `--dark`, `--darkgray`, and `--secondary`. It adapts automatically to light and dark themes and has a compact mobile layout.

## Development

```bash
npm install
npm run typecheck
npm run build
```

The build produces the ESM entry points and type declarations in `dist/`.

## License

MIT. See [LICENSE](LICENSE).
