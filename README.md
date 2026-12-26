<!-- markdownlint-disable MD033 MD041 -->
<p align="center">
  <img src="assets/img/autoconnectplus.svg" alt="OctoPrint‑AutoConnectPlus icon" width="96" />
</p>
<h1 align="center">OctoPrint‑AutoConnectPlus</h1>
<!-- markdownlint-enable MD033 MD041 -->

[![License](https://img.shields.io/github/license/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=gnu&logoColor=white)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.9--3.15-blue?style=flat-square&logo=python&logoColor=white)](https://www.python.org)
[![OctoPrint](https://img.shields.io/badge/OctoPrint-1.10.0%2B-blue?style=flat-square&logo=octoprint&logoColor=white)](https://octoprint.org)
[![Release](https://img.shields.io/github/v/release/Ajimaru/OctoPrint-AutoConnectPlus?sort=semver&style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/releases/latest)
[![Pre-release](https://img.shields.io/github/v/release/Ajimaru/OctoPrint-AutoConnectPlus?include_prereleases&sort=semver&label=pre-release&style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/releases)
[![Downloads](https://img.shields.io/github/downloads/Ajimaru/OctoPrint-AutoConnectPlus/total?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/releases)
[![Made with Love](https://img.shields.io/badge/made_with-%E2%9D%A4%EF%B8%8F-ff69b4?style=flat-square)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus)

**Keeps your printer connected: retries until it connects and reconnects after every disconnect.**\
**Works over serial and through OctoPrint 2.0 connectors such as Moonraker and Bambu.**

<!-- markdownlint-disable MD033 -->
<p align="center">
  <img src="assets/img/settings.png" width="640" alt="Auto Connect Plus settings with the detected connection">
  <br>
  <em>Settings – the connection to keep alive comes straight from OctoPrint</em>
</p>

<!-- markdownlint-enable MD033 -->

## Highlights

- 🔁 **Retry until connected** – keeps trying on a configurable interval while the printer is offline
- 🔌 **Reconnect after disconnects** – starts again automatically on every `Disconnected` event
- 🌐 **Serial and connectors** – serial on OctoPrint 1.x and 2.x, Moonraker, Bambu and any other 2.0 connector
- 🧭 **Nothing to configure twice** – reuses OctoPrint's preferred connection
- 🤫 **Quiet when offline** – checks reachability first and backs off after failed attempts
- ⚠️ **Conflict warning** – detects PortRetry and PortRetryPlus running at the same time

## About this fork

Forked from [hprombex/OctoPrint-PortRetryPlus](https://github.com/hprombex/OctoPrint-PortRetryPlus) by **hprombex**,\
based on the original [OctoPrint-PortRetry](https://github.com/vehystrix/OctoPrint-PortRetry) by **vehystrix**.

> [!NOTE]
> I maintain this fork for my own printer setup with the help of
> AI, and if it helps others, even better. I have tested my changes to the best of my
> knowledge and ability; every change runs through an automated test suite, CI and security scanning
> (CodeQL, secret scanning). Disclosed here per the OctoPrint plugin guidelines. Issues
> and discussions are welcome.

## Installation

In OctoPrint, open **Settings → Plugin Manager → Get More…**, paste this URL
under **… from URL**, click **Install** and restart OctoPrint:

```text
https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/releases/latest/download/OctoPrint-AutoConnectPlus-latest.zip
```

The link always installs the newest stable release; updates then arrive through
OctoPrint's Software Update. Pre-releases and older versions are on the
[releases page](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/releases).

## Documentation

Configuration, usage and development notes live in the **[wiki](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/wiki)**:

- [Configuration](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/wiki/Configuration) – settings, detected connection and supported connection types
- [User Guide](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/wiki/User-Guide) – when and how the plugin reconnects, troubleshooting
- [Development Guide](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/wiki/Development-Guide) – setup, architecture, simple API and code reference

## Code of Conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md).

## License

AGPL-3.0-or-later, matching the original project – see [LICENSE](LICENSE).

## Support

- 🐛 [Issues](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/issues) – bug reports and feature requests
- 💬 [Discussions](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/discussions) – questions, ideas and show-and-tell

## 100% Badge Coverage

Every status and quality badge of this project, grouped by topic.

<!-- markdownlint-disable MD033 -->
<details>
<summary>Show all badges</summary>

### 🏗️ Build & Test

[![CI](https://img.shields.io/github/actions/workflow/status/Ajimaru/OctoPrint-AutoConnectPlus/ci.yml?branch=main&style=flat-square&label=CI&logo=githubactions&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/actions/workflows/ci.yml?query=branch%3Amain)
[![CodeQL](https://img.shields.io/github/actions/workflow/status/Ajimaru/OctoPrint-AutoConnectPlus/codeql.yml?branch=main&style=flat-square&label=CodeQL&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/actions/workflows/codeql.yml?query=branch%3Amain)
[![Release](https://img.shields.io/github/actions/workflow/status/Ajimaru/OctoPrint-AutoConnectPlus/release.yaml?style=flat-square&label=release&logo=githubactions&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/actions/workflows/release.yaml)
[![Wiki sync](https://img.shields.io/github/actions/workflow/status/Ajimaru/OctoPrint-AutoConnectPlus/wiki-sync.yml?branch=main&style=flat-square&label=wiki&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/actions/workflows/wiki-sync.yml?query=branch%3Amain)

### 🧪 Code Quality

[![Code style: Ruff](https://img.shields.io/badge/code%20style-ruff-261230?style=flat-square&logo=ruff&logoColor=D7FF64)](https://github.com/astral-sh/ruff)
[![Imports: isort](https://img.shields.io/badge/%20imports-isort-%231674b1?style=flat-square&labelColor=ef8336&logo=python&logoColor=white)](https://pycqa.github.io/isort/)
[![Code style: prettier](https://img.shields.io/badge/code_style-prettier-ff69b4?style=flat-square&logo=prettier&logoColor=white)](https://github.com/prettier/prettier)
[![pre-commit](https://img.shields.io/badge/pre--commit-enabled-brightgreen?style=flat-square&logo=pre-commit&logoColor=white)](https://pre-commit.com/)
[![Codacy](https://img.shields.io/codacy/grade/2e92427e47744f4aaa8d2867b470840f/main?style=flat-square&logo=codacy&logoColor=white)](https://app.codacy.com/gh/Ajimaru/OctoPrint-AutoConnectPlus/dashboard?branch=main)
[![Coverage](https://img.shields.io/codecov/c/github/Ajimaru/OctoPrint-AutoConnectPlus/main?style=flat-square&logo=codecov&logoColor=white)](https://app.codecov.io/gh/Ajimaru/OctoPrint-AutoConnectPlus/tree/main)

### 🔄 Release

[![Versioning: PEP 440](https://img.shields.io/badge/versioning-PEP%20440-blue?style=flat-square&logo=python&logoColor=white)](https://peps.python.org/pep-0440/)
[![Release date](https://img.shields.io/github/release-date/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/releases)
[![Maintenance](https://img.shields.io/maintenance/yes/2026?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/graphs/commit-activity)

### 📊 Activity

[![Open issues](https://img.shields.io/github/issues/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/issues?q=is%3Aissue%20state%3Aopen)
[![Closed issues](https://img.shields.io/github/issues-closed-raw/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/issues?q=is%3Aissue%20state%3Aclosed)
[![Open PRs](https://img.shields.io/github/issues-pr/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/pulls?q=is%3Apr%20is%3Aopen)
[![Closed PRs](https://img.shields.io/github/issues-pr-closed/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/pulls?q=is%3Apr%20is%3Aclosed)
[![Last commit](https://img.shields.io/github/last-commit/Ajimaru/OctoPrint-AutoConnectPlus/main?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/commits/main)
[![Commit activity](https://img.shields.io/github/commit-activity/y/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/graphs/commit-activity)
[![Contributors](https://img.shields.io/github/contributors/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=github&logoColor=white)](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/graphs/contributors)

### 🧾 Metadata

![Code size](https://img.shields.io/github/languages/code-size/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=github&logoColor=white)
[![Security policy](https://img.shields.io/badge/security-policy-blue?style=flat-square&logo=github&logoColor=white)](SECURITY.md)
![Languages](https://img.shields.io/github/languages/count/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=github&logoColor=white)
![Top language](https://img.shields.io/github/languages/top/Ajimaru/OctoPrint-AutoConnectPlus?style=flat-square&logo=github&logoColor=white)

</details>
<!-- markdownlint-enable MD033 -->

---

![Stars](https://img.shields.io/github/stars/Ajimaru/OctoPrint-AutoConnectPlus?style=social&logo=github)
![Forks](https://img.shields.io/github/forks/Ajimaru/OctoPrint-AutoConnectPlus?style=social&logo=github)
![Watchers](https://img.shields.io/github/watchers/Ajimaru/OctoPrint-AutoConnectPlus?style=social&logo=github)

**Like this plugin?** ⭐ Star the repo and share it with the OctoPrint community!
