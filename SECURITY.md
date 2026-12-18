# Security Policy

## Supported versions

Security fixes are provided for the latest released version. Please make sure
you are running the most recent release before reporting an issue.

## Security model

How AutoConnectPlus handles printer connections:

- **No credentials of its own.** The plugin stores only `enabled`, `interval`
  and `forced_port`. The connection it restores comes from OctoPrint's
  `printerConnection.preferred` settings; its parameters (which may include
  secrets such as a Bambu access code) are passed unchanged to OctoPrint's
  `connect()` and are never logged or returned by the plugin's API.
- **Settings API.** The plugin's API only returns the detected connection
  (label, serial port or `host:port`, warnings) for the settings dialog and
  requires a logged-in user.
- **Reconnect only while disconnected.** Connection attempts run only while the
  printer is closed or in an error state, so the plugin never touches an active
  connection or a running print.
- **Reachability probe.** Before a network connect, the plugin opens and closes
  a TCP connection to the stored host and port (by default 7125 for Moonraker,
  8883 for Bambu) with a 1.5-second timeout; no data is sent.

## Reporting a vulnerability

**Please do not open a public GitHub issue for security vulnerabilities.**

Report it privately through GitHub's
[private vulnerability reporting](https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/security/advisories/new)
or by email to **ajimaru_gdr [at] pm [dot] me**. Include:

- A description of the vulnerability and its potential impact.
- Steps to reproduce or a proof-of-concept (if safe to share).
- Any suggested mitigations you are aware of.

You will receive an acknowledgement of your report, followed by a status update
once it has been reviewed. If the issue is confirmed, a patch and coordinated
disclosure will follow as quickly as possible.

## Scope

Issues in scope for this project:

- Disclosure of connection parameters (such as access codes) through the
  plugin's API, logs or settings.
- Authentication bypasses in the plugin's API endpoint.
- Connection attempts that interfere with an active connection or a running
  print.
- Denial of service caused by the retry timer or the reachability probe.

Out of scope:

- Vulnerabilities in OctoPrint itself — please report those to the
  [OctoPrint project](https://github.com/OctoPrint/OctoPrint/security).
- Vulnerabilities in connector plugins (Moonraker, Bambu, ...) — please report
  those to the respective project.
- Issues that require physical access to the OctoPrint host.
