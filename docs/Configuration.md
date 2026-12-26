<!-- markdownlint-disable MD033 -->

# Configuration

Auto Connect Plus has almost nothing to configure: it reconnects with the connection you
already set up in OctoPrint. Set up and connect your printer once through OctoPrint's normal
**connection dialog** (serial, Moonraker, Bambu, ...); from then on Auto Connect Plus reuses
exactly that connection.

The plugin settings are under **OctoPrint Settings → Auto Connect Plus**, on the **Settings**
tab. The **Info** tab links to this wiki and names the original maintainers.

<img src="../assets/img/settings.png" width="640" alt="Auto Connect Plus settings with a detected Moonraker connection">

## Settings

| Setting                       | Key           | Default | Description                                                                                           |
| ----------------------------- | ------------- | ------- | ----------------------------------------------------------------------------------------------------- |
| Enable automatic (re)connect  | `enabled`     | on      | Master switch. When off, the plugin stays idle and never reconnects.                                  |
| Retry interval (seconds)      | `interval`    | `5`     | How often to try a reconnect while the printer is disconnected (minimum 0.1 s).                       |
| Forced serial port            | `forced_port` | empty   | Serial only, optional. Used only when OctoPrint's serial port is unset or `AUTO`, e.g. `/dev/ttyUSB0`. |

Saving restarts the retry timer: switching the plugin off stops it, switching it on or
changing the interval starts it again if the printer is disconnected.

## Detected connection

The **Detected connection** line shows what Auto Connect Plus will reconnect: the connection
type and its target (serial port, or host and port). It is read-only and reloaded every time
the dialog opens. It comes from OctoPrint's stored preferred connection
(`printerConnection.preferred`), so there is nothing to enter twice. Above, a Klipper printer
through the Moonraker Connector; below, a Bambu Lab printer through the Bambu Connector. A
serial printer shows its port, e.g. `Serial — /dev/ttyUSB0`.

<img src="../assets/img/settings-bambu.png" width="705" alt="Detected Bambu connection in the Auto Connect Plus settings">

A warning appears instead when the connection cannot be used yet:

| Warning                                      | What to do                                                                 |
| -------------------------------------------- | -------------------------------------------------------------------------- |
| No serial port detected yet                  | Pick a port in OctoPrint's connection dialog or set a forced serial port.  |
| No preferred connection stored               | Connect once through OctoPrint's connection dialog.                        |
| Connector '…' is not installed               | Install the matching connector plugin (Moonraker, Bambu, ...).             |

## Connection types

| Type                | OctoPrint | Target shown        | Reachability check before connecting               |
| ------------------- | --------- | ------------------- | -------------------------------------------------- |
| Serial              | 1.x, 2.x  | Serial port         | Port must exist (checked without opening it).      |
| Moonraker (Klipper) | 2.x       | Host and port 7125  | Connector preconditions, then a TCP probe.         |
| Bambu               | 2.x       | Host and port 8883  | Connector preconditions, then a TCP probe.         |
| Other connectors    | 2.x       | Host (and port)     | Connector preconditions; TCP probe if a port is known. |

Moonraker and Bambu need the matching connector plugin:
[OctoPrint-MoonrakerConnector](https://github.com/OctoPrint/OctoPrint-MoonrakerConnector)
and [OctoPrint-BambuConnector](https://github.com/OctoPrint/OctoPrint-BambuConnector). The
printer profile used is OctoPrint's default profile.

Next: the [User Guide](User-Guide.md) explains when and how the plugin reconnects.
