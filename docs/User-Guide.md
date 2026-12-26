# User Guide

OctoPrint can connect automatically once at startup, but it does not retry when that
attempt fails and does not reconnect after a disconnect. Auto Connect Plus fills that gap: it
keeps trying until the printer is connected, and starts again after every disconnect. It
works over serial on OctoPrint 1.x and 2.x, and through any OctoPrint 2.0 connector
(Moonraker, Bambu, ...). Settings are described on the [Configuration](Configuration.md) page.

The interface follows OctoPrint's language setting; English and German are included.

## How it works

```mermaid
stateDiagram-v2
    [*] --> Waiting: startup or Disconnected event
    Waiting --> Waiting: printer unreachable<br/>(wait quietly)
    Waiting --> Attempt: interval elapsed and<br/>printer reachable
    Attempt --> Connected: Connected event
    Attempt --> Backoff: connect failed
    Backoff --> Waiting: skip 1 more interval per failure<br/>(at most 15)
    Connected --> Waiting: Disconnected event
    Connected --> [*]: plugin disabled
```

- A retry timer runs while the printer is disconnected and fires every **retry interval**.
- Before each attempt the plugin checks that the printer can be reached: the serial port
  must exist (checked without opening it, so boards that reset on open are not reset
  twice), or the connector's preconditions must pass and its host must answer on the TCP
  port. An unreachable printer is skipped quietly; the timer keeps waiting, and after a
  minute the log says so once.
- Every failed connect attempt adds one more skipped interval before the next try, up to 15
  intervals (about 80 seconds with the default 5 s). A successful connect resets the
  backoff and stops the timer.
- The `Connected` event stops the timer, `Disconnected` starts it again.

## Serial printers

For serial connections the plugin behaves like the original PortRetryPlus: it uses
OctoPrint's serial port, or the **forced serial port** when OctoPrint's port is unset or
`AUTO`. Symlinked ports such as `/dev/serial/by-id/...` or udev aliases are resolved before
the port is matched.

## Network printers (OctoPrint 2.0)

For connectors such as Moonraker and Bambu the plugin reads connector and parameters from
OctoPrint's preferred connection, the one you last used in the connection dialog. Switching
printers in that dialog is all it takes to change what gets reconnected.

## Only one reconnect plugin

Auto Connect Plus detects the original **PortRetry** plugin (by vehystrix) and the
**PortRetryPlus** fork (by hprombex). If either is enabled at the same time, a permanent
error toast appears after login, because both plugins would compete to reconnect the same
printer. Installing them side by side is fine; running them side by side is not.

## Troubleshooting

All plugin activity is logged to `octoprint.log` under `octoprint.plugins.autoconnectplus`.

### A permanent error toast mentions PortRetry

Disable Auto Connect Plus, PortRetry or PortRetryPlus so that only one reconnect plugin is
active.

### The log says *still waiting*, but the printer is on

The printer does not answer on its port. A Bambu printer accepts only a few MQTT connections
at a time. Once they are taken, it does not answer the next one at all, although it still
answers a ping. Another program connected to the printer, or a lost connection that still
lingers in OctoPrint, can hold them. Close the other program's connection or restart
OctoPrint, and if that does not help the printer. A print goes on meanwhile, as the printer
runs it by itself.

### Nothing reconnects at all

Check that **Enable automatic (re)connect** is on and that the **Detected connection** is the
one you expect. If a warning is shown instead, fix that first: connect once through
OctoPrint's connection dialog and install the matching connector plugin.

### The printer is off and the log stays quiet

That is intentional. While the printer's host or serial port is unreachable, the plugin
waits silently (details only at `DEBUG` level) and connects as soon as it is back.

### Retries seem to slow down

Also intentional: each failed attempt backs off by one more interval, up to 15 intervals.
Persistent problems, such as a missing connector plugin, are logged once at error level and
then retried quietly.

### The serial port never resolves

If OctoPrint's serial port is `AUTO` and no port can be detected, set a **forced serial
port** in the plugin settings or a concrete port in OctoPrint's connection dialog.
