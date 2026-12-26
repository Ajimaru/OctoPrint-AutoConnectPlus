/**
 * View model for OctoPrint-AutoConnectPlus
 *
 * The settings template uses custom_bindings=True and is bound to this view
 * model, which exposes the shared settingsViewModel as `settings` (so inputs
 * bind to settings.settings.plugins.autoconnectplus.*) plus observables for
 * the detected connection. The latter are refreshed from the plugin's simple
 * API every time the settings dialog is shown, so the display never goes
 * stale after the preferred connection changes.
 */
$(function () {
    var portRetryWarningShown = false;

    /**
     * Show a permanent error toast about competing reconnect plugins, once per page load.
     *
     * @param {string[]} plugins - Names of the enabled PortRetry plugins.
     */
    function showPortRetryWarning(plugins) {
        if (portRetryWarningShown || typeof PNotify === "undefined") {
            return;
        }

        new PNotify({
            title: gettext("Auto Connect Plus error"),
            text: _.sprintf(
                gettext(
                    "%(plugins)s is also enabled. Disable one of the reconnect " +
                        "plugins to prevent competing reconnect attempts."
                ),
                {plugins: plugins.join(" / ")}
            ),
            type: "error",
            hide: false
        });
        portRetryWarningShown = true;
    }

    /** Ask the plugin API whether PortRetry or PortRetryPlus is enabled and warn if so. */
    function checkPortRetryConflict() {
        OctoPrint.simpleApiGet("autoconnectplus").done(function (data) {
            if (data.portretry_plugins && data.portretry_plugins.length) {
                showPortRetryWarning(data.portretry_plugins);
            }
        });
    }

    /**
     * View model behind the settings dialog: shows the detected connection.
     *
     * @param {Array} parameters - Injected settingsViewModel.
     */
    function AutoConnectPlusViewModel(parameters) {
        var self = this;

        self.settings = parameters[0];

        self.detectedLabel = ko.observable("");
        self.detectedTarget = ko.observable("");
        self.detectedWarning = ko.observable("");
        /** Reload the detected connection (label, target, warning) from the plugin API. */
        self.refreshDetected = function () {
            OctoPrint.simpleApiGet("autoconnectplus").done(function (data) {
                self.detectedLabel(data.label || "");
                self.detectedTarget(data.target || "");
                self.detectedWarning(data.warning || "");
                if (data.portretry_plugins && data.portretry_plugins.length) {
                    showPortRetryWarning(data.portretry_plugins);
                }
            });
        };

        /** OctoPrint callback: refresh the detected connection whenever the dialog opens. */
        self.onSettingsShown = function () {
            self.refreshDetected();
        };

        // Check on login, not only when the user opens the settings dialog.
        // Not at DOM-ready: the client's base URL is not set yet then
        // (requests go to /undefined/api/...) and the API needs a session.
        /** OctoPrint callback: check for competing reconnect plugins after login. */
        self.onUserLoggedIn = function () {
            checkPortRetryConflict();
        };
    }

    OCTOPRINT_VIEWMODELS.push({
        construct: AutoConnectPlusViewModel,
        dependencies: ["settingsViewModel"],
        elements: ["#settings_plugin_autoconnectplus"]
    });
});
