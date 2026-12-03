<!-- markdownlint-disable MD033 MD041 -->
<p align="center">
  <img
    src="assets/img/autoconnectplus.svg"
    alt="AutoConnectPlus logo"
    width="64"
    height="64"
  />
</p>
<h1 align="center">OctoPrint-AutoConnectPlus</h1>
<!-- markdownlint-enable MD033 MD041 -->

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg?style=flat-square&logo=gnu&logoColor=white)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.9--3.15-blue?style=flat-square&logo=python&logoColor=white)](https://python.org)
[![OctoPrint](https://img.shields.io/badge/OctoPrint-1.10.0%2B-blue?style=flat-square&logo=octoprint&logoColor=white)](https://octoprint.org)
[![Latest Release](https://img.shields.io/github/v/release/Ajimaru/OctoPrint-AutoConnectPlus?sort=semver&style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/Ajimaru/OctoPrint-AutoConnectPlus/total?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/releases)
[![Made with Love](https://img.shields.io/badge/made_with-%E2%9D%A4%EF%B8%8F-ff69b4?style=flat-square)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus)
[![CI](https://img.shields.io/github/actions/workflow/status/Ajimaru/OctoPrint-AutoConnectPlus/ci.yml?branch=main&label=CI&style=flat-square&logo=githubactions&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/actions/workflows/ci.yml)

Automatically (re)connect your printer in OctoPrint — not only over **serial**, but
also through the OctoPrint 2.0 **connector framework** for **Moonraker (Klipper)**,
**Bambu** and any other registered connector.

> [!NOTE]
> **About this project.** I built this for my own printer setup with AI, and if
> it helps others, even better. I have tested it to the best of my knowledge and
> ability, and every change is backed by an automated test suite, CI, and
> security scans (Bandit, CodeQL). Disclosed here per the OctoPrint plugin guidelines.
> Issues and PRs are welcome.

AutoConnectPlus is a fork of
[OctoPrint-PortRetryPlus](https://github.com/hprombex/OctoPrint-PortRetryPlus) that
keeps its proven retry/timer logic and extends it to the modern connector API.

## How it works

OctoPrint can auto-connect **once** on startup, but it does **not** retry if that
attempt fails, and it does **not** reconnect after a disconnect. On **OctoPrint 2.0+**
this applies to your *preferred* connection (the connector and its parameters); on
**OctoPrint 1.x** it applies to the classic serial connection.

AutoConnectPlus fills exactly that gap on both — keeping a printer connected by
retrying until it succeeds, and reconnecting automatically after any disconnect:

- A `RepeatedTimer` runs while the printer is disconnected and retries on a
  configurable interval.
- It reuses **OctoPrint's own preferred connection** — connector and parameters are
  read from `printerConnection.preferred`, so whatever you set up in OctoPrint's
  connection dialog (serial, Moonraker, Bambu, ...) is what gets reconnected. **There
  is nothing to configure twice.**
- For connector types it checks `connection_preconditions_met` and probes the host's
  TCP port before each attempt, so an offline printer is skipped quietly (the timer
  just keeps waiting) instead of flooding the log.
- When a connect is actually attempted but keeps failing, the retry rate backs off
  progressively, so a misconfigured connection doesn't hammer the log every interval.
- For serial it keeps the original PortRetryPlus behaviour, including the optional
  forced port when OctoPrint's serial port is unset or `AUTO`. Whether the port is
  present is checked **without opening it** — no DTR toggle, so boards that reset on
  serial open (Arduino-style) are not reset twice per attempt. Symlinked ports
  (`/dev/serial/by-id/...`, udev aliases) are resolved before matching.
- Event-driven: the retry timer starts on `Disconnected` and stops on `Connected`.

OctoPrint stores a single preferred connection, so there is never any ambiguity. If
it is missing or incomplete (or the matching connector plugin is not installed), the
plugin simply keeps waiting and logs the reason once instead of every interval.

**Only one reconnect plugin should be active.** AutoConnectPlus detects the original
`PortRetry` plugin (`portretry`, by vehystrix) and the `PortRetryPlus` fork
(`portretryplus`, by hprombex). If either one is enabled at the same time, AutoConnectPlus
shows a permanent error toast as soon as the OctoPrint interface loads, because both
plugins can compete to reconnect the same printer.

## Requirements

- **Serial** mode works on any reasonably recent OctoPrint (1.x included), where it
  behaves like classic PortRetryPlus.
- **Moonraker / Bambu** (and other connectors) require **OctoPrint 2.0+** (the
  connector framework) and the matching connector plugin installed:
  - [OctoPrint-MoonrakerConnector](https://github.com/OctoPrint/OctoPrint-MoonrakerConnector)
  - [OctoPrint-BambuConnector](https://github.com/OctoPrint/OctoPrint-BambuConnector)
    (which provides the `bpm` / bambu-printer-manager dependency — AutoConnectPlus does
    **not** install it itself).

## Installation

In OctoPrint, open **Settings → Plugin Manager → Get More…**, paste this URL
under **… from URL**, click **Install** and restart OctoPrint:

```text
https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/releases/latest/download/OctoPrint-AutoConnectPlus-latest.zip
```

The link always installs the newest stable release; updates then arrive through
OctoPrint's Software Update. Pre-releases and older versions are on the
[releases page](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/releases).

## Configuration

First set up and connect your printer once via OctoPrint's normal **connection
dialog** (serial / Moonraker / Bambu / ...). AutoConnectPlus will then reconnect using
exactly that connection.

Open **Settings → AutoConnectPlus**. It shows the **detected connection** (type and
target, refreshed every time the dialog opens) and these options:

- **Enable automatic (re)connect** — master switch, on by default. When off, the plugin
  stays idle and never reconnects.
- **Retry interval (seconds)** — how often to attempt a reconnect while disconnected.
- **Forced serial port** — *serial only, optional*. Used only when OctoPrint's serial
  port is unset or `AUTO`.

The printer profile used is OctoPrint's default profile.

## Troubleshooting

All plugin activity is logged to `octoprint.log`, prefixed with
`octoprint.plugins.autoconnectplus`.

- **A permanent error toast mentions PortRetry** — disable either AutoConnectPlus,
  PortRetry, or PortRetryPlus. Only one automatic reconnect plugin should be active;
  installing both is supported, running both is not.
- **Nothing reconnects at all** — check that the plugin is enabled in its settings
  and that the *detected connection* shown there is the one you expect. If a warning
  is shown instead (no port detected, no preferred connection stored, connector
  plugin missing), fix that first: connect once via OctoPrint's connection dialog
  and/or install the matching connector plugin.
- **The printer is off and the log stays quiet** — that is intentional. While the
  printer's host or serial port is unreachable, the plugin waits silently (details
  only appear at `DEBUG` log level) and connects as soon as it comes back.
- **Retries seem to slow down** — also intentional. Every *failed* connect attempt
  backs the retry off by one more interval, capped at 15 intervals (~80 s with the
  default 5 s interval). A successful connect resets the backoff. Persistent
  problems (e.g. a missing connector plugin) are logged **once** at error level,
  then silently retried.
- **Serial port never resolves** — if OctoPrint's serial port is `AUTO` and the
  port cannot be detected, set a **forced serial port** in the plugin settings or a
  concrete port in OctoPrint's connection dialog.

## Development

```bash
git clone https://github.com/ajimaru/OctoPrint-AutoConnectPlus.git
cd OctoPrint-AutoConnectPlus
python -m venv .venv && source .venv/bin/activate
pip install "OctoPrint>=1.11" -e ".[dev]"
pre-commit install   # lint and format hooks, the same ones CI runs

pytest               # run the unit tests
```

The tests mock OctoPrint's printer and the connector framework, so they run against
both OctoPrint 1.x and 2.x installs; CI covers both generations.

Translations use the standard OctoPrint babel workflow (see
[`translations/README.txt`](translations/README.txt)). UI strings live in the
settings template; if you change them, update `translations/messages.pot` and the
existing languages.

**Releases:** bump `version` in [`pyproject.toml`](pyproject.toml) (single source of
truth — the plugin reads it from package metadata at runtime), then push a matching
tag such as `v0.2.0`. The release workflow checks that tag and version match and
creates a draft release with the wheel, sdist and plugin zip; publish it by hand.

## Credits

- Original [OctoPrint-PortRetryPlus](https://github.com/hprombex/OctoPrint-PortRetryPlus)
  by **hprombex**.
- Earlier work and inspiration from [OctoPrint-PortRetry](https://github.com/vehystrix/OctoPrint-PortRetry) credited to **vehystrix**.

## Code of Conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md).

## License

Licensed under the **GNU Affero General Public License v3 or later
(AGPL-3.0-or-later)**, matching the original project. See [LICENSE](LICENSE).
