"""Tests for the plugin's header (icon, name, version) in the settings dialog."""

from pathlib import Path

import octoprint_autoconnectplus as plugin_module

PACKAGE_DIR = Path(plugin_module.__file__).parent
TEMPLATE = PACKAGE_DIR / "templates" / "autoconnectplus_settings.jinja2"
ICON = "img/autoconnectplus.svg"


def read_header():
    html = TEMPLATE.read_text(encoding="utf-8")
    assert html.count("<h2 ") == 1
    return html[html.index("<h2 ") : html.index("</h2>")]


def test_header_shows_icon_name_and_version():
    header = read_header()

    icon = header.index(f"url_for('plugin.autoconnectplus.static', filename='{ICON}')")
    name = header.index("\n    Auto Connect Plus\n")
    version = header.index("{{ plugin_autoconnectplus_version }}")
    assert icon < name < version


def test_header_icon_is_shipped_with_the_plugin():
    assert "<svg" in (PACKAGE_DIR / "static" / ICON).read_text(encoding="utf-8")


def test_template_vars_expose_the_plugin_version():
    plugin = plugin_module.AutoConnectPlusPlugin.__new__(
        plugin_module.AutoConnectPlusPlugin
    )
    plugin._plugin_version = "1.2.3"

    assert plugin.get_template_vars()["version"] == "1.2.3"
