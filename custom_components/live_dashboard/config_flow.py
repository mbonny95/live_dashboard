"""Config flow for Live Dashboard.

Adding the integration: where the panel goes in the sidebar.

One step, four fields (title, icon, URL path, admin only), all with working
defaults, so adding the integration is one click. The same fields are the
options flow, so they can be changed later without reinstalling.
"""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.const import MAJOR_VERSION, MINOR_VERSION
from homeassistant.core import callback
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import selector

from . import panel_url_in_use
from .const import (
    CONF_REQUIRE_ADMIN,
    CONF_SIDEBAR_ICON,
    CONF_SIDEBAR_TITLE,
    CONF_URL_PATH,
    DEFAULT_OPTIONS,
    DOMAIN,
    URL_PATH_RE,
)


def _schema(values: dict[str, Any]) -> vol.Schema:
    return vol.Schema(
        {
            vol.Required(CONF_SIDEBAR_TITLE, default=values[CONF_SIDEBAR_TITLE]): selector.TextSelector(),
            vol.Required(CONF_SIDEBAR_ICON, default=values[CONF_SIDEBAR_ICON]): selector.IconSelector(),
            vol.Required(CONF_URL_PATH, default=values[CONF_URL_PATH]): selector.TextSelector(),
            vol.Required(CONF_REQUIRE_ADMIN, default=values[CONF_REQUIRE_ADMIN]): selector.BooleanSelector(),
        }
    )


def _clean(user_input: dict[str, Any]) -> dict[str, Any]:
    out = dict(user_input)
    out[CONF_SIDEBAR_TITLE] = str(out[CONF_SIDEBAR_TITLE]).strip() or DEFAULT_OPTIONS[CONF_SIDEBAR_TITLE]
    out[CONF_URL_PATH] = str(out[CONF_URL_PATH]).strip().strip("/").lower()
    return out


def _validate(hass, values: dict[str, Any], current_url_path: str | None) -> dict[str, str]:
    """Errors keyed by field. A path is "in use" only if someone else owns it:
    the panel this entry registered itself is fine to keep."""
    url_path = values[CONF_URL_PATH]
    if not URL_PATH_RE.match(url_path):
        return {CONF_URL_PATH: "invalid_url_path"}
    if url_path != current_url_path and panel_url_in_use(hass, url_path):
        return {CONF_URL_PATH: "url_path_in_use"}
    return {}


class LiveDashboardConfigFlow(ConfigFlow, domain=DOMAIN):
    """Add Live Dashboard from Settings -> Devices & services."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        values = dict(DEFAULT_OPTIONS)
        if user_input is not None:
            values = _clean(user_input)
            errors = _validate(self.hass, values, None)
            if not errors:
                return self.async_create_entry(title="Live Dashboard", data={}, options=values)
        return self.async_show_form(step_id="user", data_schema=_schema(values), errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return LiveDashboardOptionsFlow()


class LiveDashboardOptionsFlow(OptionsFlow):
    """Configure (v2.4): a menu, one short form per topic.

    "Panel" is the sidebar entry (stored in the entry's options; changing it
    reloads the entry). Every other step edits the dashboard configuration
    stored in Home Assistant (config_store.SharedConfig), the same object the
    dashboard's JSON editor writes: the form shows the values really in use
    (stored config over the file, see effective_config) and stores only the
    fields the user changed, so nothing set in live_dashboard_config.js is
    copied or lost. An empty field means "automatic".
    """

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return self.async_show_menu(step_id="init", menu_options=[*DASHBOARD_STEPS, "panel"])

    async def async_step_panel(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        current = {**DEFAULT_OPTIONS, **self.config_entry.options}
        errors: dict[str, str] = {}
        values = current
        if user_input is not None:
            values = _clean(user_input)
            errors = _validate(self.hass, values, current[CONF_URL_PATH])
            if not errors:
                return self.async_create_entry(data=values)
        return self.async_show_form(step_id="panel", data_schema=_schema(values), errors=errors)

    async def async_step_appearance(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return await self._dashboard_step("appearance", user_input)

    async def async_step_rooms(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return await self._dashboard_step("rooms", user_input)

    async def async_step_home(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return await self._dashboard_step("home", user_input)

    async def async_step_energy(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return await self._dashboard_step("energy", user_input)

    async def async_step_cameras(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return await self._dashboard_step("cameras", user_input)

    async def async_step_weather_station(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return await self._dashboard_step("weather_station", user_input)

    async def async_step_advanced(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return await self._dashboard_step("advanced", user_input)

    # --- shared machinery -------------------------------------------------

    def _shared(self):
        return self.hass.data[DOMAIN]["shared_config"]

    def _current(self, field: Field, effective: dict[str, Any]) -> Any:
        value = _get(effective, field.path)
        if field.kind == "areas":
            value = _area_ids(self.hass, value)
        if field.kind == "language":
            value = value or "auto"
        if field.kind == "modules":
            value = [MODULE_OPTION[v] for v in value if v in MODULE_OPTION] if isinstance(value, list) else None
        if value in (None, "", []) and field.default is not None:
            value = field.default
        return value

    async def _dashboard_step(self, step: str, user_input: dict[str, Any] | None) -> ConfigFlowResult:
        fields = DASHBOARD_STEPS[step]
        shared = self._shared()
        effective = shared.effective
        if user_input is not None:
            flat = _flatten(user_input)
            stored = shared.stored
            changed = False
            for field in fields:
                new = _norm(flat.get(field.key))
                if field.kind == "language" and new == "auto":
                    new = None
                old = _norm(self._current(field, effective))
                if field.kind == "language" and old == "auto":
                    old = None
                if new == old:
                    continue
                if field.kind == "modules" and new:
                    new = [MODULE_KEY[v] for v in new if v in MODULE_KEY]
                _set(stored, field.path, new)
                changed = True
            if changed:
                user = await self.hass.auth.async_get_user(self.context["user_id"]) if self.context.get("user_id") else None
                await shared.async_set(stored, user.name if user else None)
            return self.async_create_entry(data=dict(self.config_entry.options))

        schema: dict[Any, Any] = {}
        sections: dict[str, dict[Any, Any]] = {}
        for field in fields:
            current = self._current(field, effective)
            key = vol.Optional(field.key, description={"suggested_value": current} if current not in (None, "", []) else None)
            target = sections.setdefault(field.section, {}) if field.section and section else schema
            target[key] = field.selector()
        for name, inner in sections.items():
            schema[vol.Required(name)] = section(vol.Schema(inner), {"collapsed": False})
        return self.async_show_form(step_id=step, data_schema=vol.Schema(schema))


# --- dashboard fields ------------------------------------------------------

HA_VERSION = (MAJOR_VERSION, MINOR_VERSION)

try:  # collapsible groups in a form (Home Assistant 2024.8+)
    from homeassistant.data_entry_flow import section
except ImportError:  # pragma: no cover - older cores: one flat form
    section = None


def _entity(domain: str | list[str], device_class: str | None = None, multiple: bool = False):
    def build():
        config: dict[str, Any] = {"multiple": multiple}
        if domain:
            config["domain"] = domain
        if device_class:
            config["device_class"] = device_class
        if multiple and HA_VERSION >= (2025, 8):  # drag to reorder
            config["reorder"] = True
        return selector.EntitySelector(config)
    return build


def _areas():
    config: dict[str, Any] = {"multiple": True}
    if HA_VERSION >= (2026, 4):
        config["reorder"] = True
    return selector.AreaSelector(config)


def _choice(key: str, options: list[str]):
    return lambda: selector.SelectSelector(
        {"options": options, "translation_key": key, "mode": "dropdown"}
    )


def _choices(key: str, options: list[str]):
    return lambda: selector.SelectSelector(
        {"options": options, "translation_key": key, "multiple": True, "mode": "list"}
    )


def _number(low: int, high: int, unit: str | None = None):
    def build():
        config: dict[str, Any] = {"min": low, "max": high, "step": 1, "mode": "box"}
        if unit:
            config["unit_of_measurement"] = unit
        return selector.NumberSelector(config)
    return build


class Field:
    def __init__(self, key: str, path: tuple[str, ...], build, section: str | None = None,
                 kind: str = "", default: Any = None) -> None:
        self.key, self.path, self.selector, self.section = key, path, build, section
        self.kind, self.default = kind, default


# Config keys (public/discovery.js MODULE_KEYS) -> selector options: Home
# Assistant only accepts [a-z0-9-_] as translation keys, so the two camelCase
# keys are snake_case in the form and mapped back when saving.
MODULE_OPTION = {
    "energy": "energy", "irrigation": "irrigation", "cameras": "cameras", "vacuum": "vacuum",
    "appliances": "appliances", "vehicle": "vehicle", "onNow": "on_now", "quickActions": "quick_actions",
}
MODULE_KEY = {v: k for k, v in MODULE_OPTION.items()}
MODULES = list(MODULE_OPTION.values())

DASHBOARD_STEPS: dict[str, list[Field]] = {
    "appearance": [
        Field("style", ("style",), _choice("style", ["classic", "swiss", "glass"]), default="classic"),
        Field("language", ("language",), _choice("language", ["auto", "it", "en"]), kind="language"),
    ],
    "rooms": [
        Field("order", ("rooms", "order"), _areas, kind="areas"),
        Field("hide", ("rooms", "hide"), _areas, kind="areas"),
        Field("max", ("rooms", "max"), _number(1, 40), default=12),
    ],
    "home": [
        Field("alarm", ("alarm",), _entity("alarm_control_panel")),
        Field("weather", ("weather",), _entity("weather")),
        Field("people", ("people",), _entity("person", multiple=True)),
        Field("modes_select", ("modes", "select"), _entity(["input_select", "select"]), "modes"),
        Field("modes_script", ("modes", "script"), _entity("script"), "modes"),
        Field("hidden_modules", ("modules", "hide"), _choices("module", MODULES), kind="modules"),
    ],
    "energy": [
        Field("production", ("energy", "production"), _entity("sensor", "power"), "now"),
        Field("consumption", ("energy", "consumption"), _entity("sensor", "power"), "now"),
        Field("grid_import", ("energy", "gridImport"), _entity("sensor", "power"), "now"),
        Field("grid_export", ("energy", "gridExport"), _entity("sensor", "power"), "now"),
        Field("production_today", ("energy", "productionToday"), _entity("sensor", "energy"), "today"),
        Field("grid_today", ("energy", "gridToday"), _entity("sensor", "energy"), "today"),
        Field("grid_export_today", ("energy", "gridExportToday"), _entity("sensor", "energy"), "today"),
        Field("consumption_today", ("energy", "consumptionToday"), _entity("sensor", "energy"), "today"),
        Field("battery_soc", ("energy", "battery", "soc"), _entity("sensor", "battery"), "battery"),
        Field("battery_power", ("energy", "battery", "power"), _entity("sensor", "power"), "battery"),
        Field("price", ("energy", "price"), _entity("sensor"), "other"),
        Field("inverter_status", ("energy", "inverterStatus"), _entity("sensor"), "other"),
    ],
    "cameras": [
        Field("primary", ("cameras", "primary"), _entity("camera")),
        Field("hide", ("cameras", "hide"), _entity("camera", multiple=True)),
        Field("hide_until_tap", ("cameras", "hideUntilTap"), _entity("camera", multiple=True)),
        Field("snapshot_interval", ("cameras", "snapshotInterval"), _number(2, 300, "s"), default=10),
        Field("grid_tab", ("cameras", "gridTab"), _number(2, 30), default=6),
    ],
    "weather_station": [
        Field("temp", ("weatherStation", "temp"), _entity("sensor", "temperature")),
        Field("humidity", ("weatherStation", "humidity"), _entity("sensor", "humidity")),
        Field("feels_like", ("weatherStation", "feelsLike"), _entity("sensor", "temperature")),
        Field("dew_point", ("weatherStation", "dewPoint"), _entity("sensor", "temperature")),
        Field("wind", ("weatherStation", "wind"), _entity("sensor")),
        Field("rain", ("weatherStation", "rain"), _entity("sensor")),
        Field("irradiance", ("weatherStation", "irradiance"), _entity("sensor")),
        Field("et0", ("weatherStation", "et0"), _entity("sensor")),
    ],
    "advanced": [
        Field("hidden_entities", ("entities", "hide"), _entity([], multiple=True)),
    ],
}


def _flatten(user_input: dict[str, Any]) -> dict[str, Any]:
    """Section values arrive nested under the section's name."""
    out: dict[str, Any] = {}
    for key, value in user_input.items():
        if isinstance(value, dict):
            out.update(value)
        else:
            out[key] = value
    return out


def _norm(value: Any) -> Any:
    if value in ("", [], {}):
        return None
    if isinstance(value, float) and value.is_integer():
        return int(value)
    return value


def _get(config: dict[str, Any], path: tuple[str, ...]) -> Any:
    node: Any = config
    for key in path:
        if not isinstance(node, dict):
            return None
        node = node.get(key)
    return node


def _set(config: dict[str, Any], path: tuple[str, ...], value: Any) -> None:
    node = config
    for key in path[:-1]:
        if not isinstance(node.get(key), dict):
            node[key] = {}
        node = node[key]
    node[path[-1]] = value


def _area_ids(hass, values: Any) -> list[str] | None:
    """The config accepts area ids or names; the area picker needs ids."""
    if not isinstance(values, list):
        return None
    registry = ar.async_get(hass)
    out = []
    for value in values:
        area = registry.async_get_area(str(value)) or registry.async_get_area_by_name(str(value))
        if area and area.id not in out:
            out.append(area.id)
    return out
