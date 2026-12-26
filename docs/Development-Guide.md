# Development Guide

How Auto Connect Plus is built and how to work on it. Function-level documentation generated
from the docstrings and JSDoc comments is on the [Code Reference][code-reference] page.

## Setup

```bash
git clone https://github.com/Ajimaru/OctoPrint-AutoConnectPlus.git
cd OctoPrint-AutoConnectPlus
python -m venv .venv && source .venv/bin/activate
pip install "OctoPrint>=1.11" -e ".[dev]"
pre-commit install               # lint and format hooks, the same ones CI runs

pytest                           # unit tests
pre-commit run --all-files
```

`pre-commit run --all-files` reports `don't commit to branch` as **Failed** while `main`,
`master`, `dev` or `testing` is checked out: the `no-commit-to-branch` hook blocks direct
commits to those branches on purpose. Work on a feature branch, or skip that hook for a
one-off check: `SKIP=no-commit-to-branch pre-commit run --all-files`.

Python lines are limited to 90 characters, comments, docstrings and strings included
(`ruff.toml`, `.flake8` and `.editorconfig` agree). The `ruff-check` hook and CI reject
longer lines, and `ruff format` does not wrap comments or strings, so break those by hand:
long strings by implicit concatenation, long dict values in parentheses. `# noqa: E501` is
only for what cannot be broken, such as URLs, long regexes or hex test data.

Every module, public class, function and method needs a docstring, and every named
JavaScript function, class and method a JSDoc block: they are what the
[Code Reference][code-reference] shows. The `check-code-docs` hook and CI reject code
without them; anonymous callbacks passed as object properties (`success:`, `read:`, ...)
are exempt. Check the whole plugin with `python .github/scripts/check_code_docs.py`.

The tests mock OctoPrint's printer and the connector framework, so they run against both
OctoPrint 1.x and 2.x installs; CI covers both generations and every supported Python
version (3.9–3.15).

## Project layout

| Path                                                                  | Responsibility                                                         |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `octoprint_autoconnectplus/__init__.py`                               | The whole plugin: retry timer, backoff, serial and connector connect paths, settings, simple API. |
| `octoprint_autoconnectplus/templates/autoconnectplus_settings.jinja2` | Settings dialog, bound by the plugin's own view model (`custom_bindings=True`). |
| `octoprint_autoconnectplus/static/js/autoconnectplus.js`              | View model; fetches the detected connection each time the settings open and warns about PortRetry. |
| `octoprint_autoconnectplus/static/js/settings_help.js`                | The "?" icons with help texts in the settings (`help()` macro in the template).                    |
| `tests/test_plugin.py`                                                | Unit tests with OctoPrint's printer and connector framework mocked.    |
| `tests/test_import_guard.py`                                          | Watches the OctoPrint import cycle the plugin works around (see below). |
| `translations/`                                                       | Babel catalogs (see `translations/README.txt`).                        |

## Architecture

```mermaid
flowchart TB
    events["OctoPrint events<br/>Connected / Disconnected"] --> timer["RepeatedTimer<br/>(retry interval)"]
    timer --> cond{"printer closed?<br/>backoff ticks left?"}
    cond -- "skip" --> timer
    cond -- "attempt" --> pref["Preferred connection<br/>printerConnection.preferred"]
    pref --> serial["Serial path<br/>port present? (no open)"]
    pref --> conn["Connector path<br/>preconditions + TCP probe"]
    serial --> connect["printer.connect()"]
    conn --> connect
    connect -- "failed" --> backoff["Backoff +1 tick<br/>(max 15)"]
    backoff --> timer
    settings["Settings dialog"] -- "GET /api/plugin/autoconnectplus" --> detected["Detected connection<br/>label · target · warning"]
```

- **Event-driven timer:** `on_event` starts the timer on `Disconnected` and stops it on
  `Connected`; `on_after_startup` starts it once. A `RepeatedTimer` can only start once, so
  `_start_timer` never re-arms a running timer.
- **Condition and backoff:** `_timer_condition` skips ticks while backoff is pending and,
  for serial, while no port resolves. `_register_failure` grows the skip count by one per
  failed attempt, capped at `MAX_BACKOFF_TICKS` (15).
- **No own connection settings:** connector and parameters are read from OctoPrint's
  `printerConnection.preferred`. Only `enabled`, `interval` and `forced_port` are plugin
  settings; changing that schema needs a `get_settings_version` bump and a migration in
  `on_settings_migrate`.
- **Reachability:** the connector path calls `connection_preconditions_met` and then probes
  the host's TCP port (`CONNECTOR_DEFAULT_PORTS`: Moonraker 7125, Bambu 8883) with a 1.5 s
  timeout, so an offline printer does not flood the log. `_note_waiting` logs one line per
  wait once it lasts longer than `WAIT_NOTICE_SECONDS`.

## OctoPrint 1.x and 2.x

`ConnectedPrinter` is imported in a `try`/`except` and is `None` on OctoPrint 1.x; every
connector code path handles that. The `import octoprint.filemanager` before it works around
a circular import between `octoprint.printer` and `octoprint.filemanager` that is still
present in OctoPrint 2.0. Without it the `ImportError` would be swallowed as "1.x" and
connector support would silently disappear. `tests/test_import_guard.py` reports when the
cycle is fixed upstream; only then can the workaround go.

## Simple API

`GET /api/plugin/autoconnectplus` (logged-in users only) returns the connection the plugin
will reconnect:

```json
{
  "label": "Moonraker (Klipper)",
  "target": "192.0.2.50:7125",
  "warning": "",
  "portretry_plugins": []
}
```

`warning` explains why the connection cannot be used yet; `portretry_plugins` lists enabled
PortRetry plugins that would compete with Auto Connect Plus.

## Translations

English and German are included; the interface follows OctoPrint's language setting.

- Templates mark text with `{{ _("…") }}`, the JavaScript with `gettext()`. Sentences with
  values use placeholders, `_.sprintf(gettext("… %(name)s …"), {name: …})`, never concatenated
  pieces. In templates a literal `%` is written `%%`.
- `gettext` only exists once OctoPrint has started: call it inside functions or getters, never
  while a script loads.
- Strings OctoPrint itself translates (Save, Cancel, …) take OctoPrint's German wording. All
  catalogs are merged at runtime, so a different translation would also change OctoPrint's own
  interface.
- The catalogs are `translations/messages.pot` and
  `translations/<locale>/LC_MESSAGES/messages.po` with its compiled `.mo`. Both files are copied
  to `octoprint_autoconnectplus/translations/`: templates read the `.mo`, the JavaScript strings
  come from the `.po`. `translations/README.txt` has the pybabel commands.
- The Translations job of the CI workflow fails when `messages.pot` or a catalog no longer
  matches the sources.

## Releases

The version lives only in `pyproject.toml`; the plugin reads it from the package metadata.
Pushing a tag `vX.Y.Z` that matches it runs `release.yaml`, which builds wheel, sdist and
the plugin zip and creates a draft release; publish it by hand. Tags with `a`, `b`, `rc` or
`dev` become pre-releases.

## Documentation and wiki sync

`docs/` is the source of this wiki: every `docs/*.md` file is a wiki page and the filename is
the page name. The `wiki-sync` workflow copies them to the wiki on every push to the release
or the development branch that touches the docs, the screenshots or the code, and regenerates
the [Code Reference][code-reference] from the docstrings and JSDoc comments,
leaving out the `test/` and `tests/` folders. Edits made directly in the wiki are
overwritten by the next sync; change the file under `docs/` instead, and link another page as
`Page.md`: the sync turns that into a wiki link. `Home`, `_Sidebar` and `_Footer` live only
in the wiki. Preview the generated pages locally with:

```bash
python .github/scripts/build_wiki.py /tmp/wiki-preview
```

[code-reference]: https://github.com/Ajimaru/OctoPrint-AutoConnectPlus/wiki/Code-Reference
