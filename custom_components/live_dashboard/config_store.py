"""Shared dashboard configuration stored inside Home Assistant (v2).

Until 1.x the dashboard's configuration lived only in
config/www/live_dashboard_config.js, edited by hand. With the integration it
can live here instead: one object, the same for every user and device,
written from the integration's Configure form or from the dashboard's
Settings -> Configuration by an administrator. Since 2.4 it wins over the
file key by key (see effective_config): what it doesn't set still comes from
the file.

The form can't read the file itself (it is JavaScript, evaluated by the
browser), so the dashboard reports what it loaded from it: `file_seen`
keeps the last copy, used only to show the form's current values.

The stored object has exactly the shape of window.CASA_CONFIG (see
public/live_dashboard_config.example.js): this module doesn't interpret it,
it only checks that it is a JSON object of a sane size.
"""

from __future__ import annotations

import json
from datetime import datetime, timezone
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store

from .const import DOMAIN

STORAGE_KEY = f"{DOMAIN}.config"
STORAGE_VERSION = 1
MAX_CONFIG_BYTES = 256 * 1024

WS_GET = f"{DOMAIN}/config/get"
WS_SET = f"{DOMAIN}/config/set"
WS_FILE_SEEN = f"{DOMAIN}/config/file_seen"


class SharedConfig:
    """The stored config plus who saved it and when."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.data: dict[str, Any] = {"config": None, "updated_at": None, "updated_by": None}

    async def async_load(self) -> None:
        stored = await self._store.async_load()
        if isinstance(stored, dict):
            self.data.update(stored)

    async def async_set(self, config: dict[str, Any] | None, user_name: str | None) -> None:
        self.data = {
            **self.data,
            "config": config,
            "updated_at": datetime.now(timezone.utc).isoformat(),
            "updated_by": user_name,
        }
        await self._store.async_save(self.data)

    async def async_file_seen(self, config: dict[str, Any] | None) -> None:
        """Remember the file config a dashboard loaded (only when it changed)."""
        if self.data.get("file_config") == config:
            return
        self.data = {**self.data, "file_config": config}
        await self._store.async_save(self.data)

    @property
    def stored(self) -> dict[str, Any]:
        config = self.data.get("config")
        return dict(config) if isinstance(config, dict) else {}

    @property
    def effective(self) -> dict[str, Any]:
        return effective_config(self.data.get("file_config"), self.data.get("config"))


def effective_config(file_cfg: Any, stored: Any) -> dict[str, Any]:
    """What the dashboard ends up using: the stored config over the file, key
    by key, one level deep for objects (rooms, energy, cameras, ...). Same
    rule as mergeLayers() in public/casa-core.js."""
    base = dict(file_cfg) if isinstance(file_cfg, dict) else {}
    for key, value in (stored if isinstance(stored, dict) else {}).items():
        if isinstance(value, dict) and isinstance(base.get(key), dict):
            base[key] = {**base[key], **value}
        else:
            base[key] = value
    return base


def validate_config(config: Any) -> str | None:
    """Error code, or None when the config can be stored."""
    if config is None:
        return None
    if not isinstance(config, dict):
        return "not_an_object"
    try:
        size = len(json.dumps(config))
    except (TypeError, ValueError):
        return "not_json"
    if size > MAX_CONFIG_BYTES:
        return "too_large"
    return None


@callback
def async_register_websocket(hass: HomeAssistant, shared: SharedConfig) -> None:
    """Register the two commands (once per Home Assistant run)."""

    @websocket_api.websocket_command({vol.Required("type"): WS_GET})
    @callback
    def ws_get(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        connection.send_result(msg["id"], shared.data)

    @websocket_api.require_admin
    @websocket_api.websocket_command({vol.Required("type"): WS_SET, vol.Required("config"): vol.Any(None, dict)})
    @websocket_api.async_response
    async def ws_set(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        error = validate_config(msg["config"])
        if error:
            connection.send_error(msg["id"], error, f"Invalid configuration: {error}")
            return
        user = connection.user
        await shared.async_set(msg["config"], user.name if user else None)
        connection.send_result(msg["id"], shared.data)

    @websocket_api.require_admin
    @websocket_api.websocket_command({vol.Required("type"): WS_FILE_SEEN, vol.Required("config"): vol.Any(None, dict)})
    @websocket_api.async_response
    async def ws_file_seen(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        if validate_config(msg["config"]):
            connection.send_result(msg["id"], False)
            return
        await shared.async_file_seen(msg["config"])
        connection.send_result(msg["id"], True)

    websocket_api.async_register_command(hass, ws_get)
    websocket_api.async_register_command(hass, ws_set)
    websocket_api.async_register_command(hass, ws_file_seen)
