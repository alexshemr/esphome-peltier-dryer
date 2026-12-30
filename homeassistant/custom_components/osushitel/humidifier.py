from math import isfinite

from homeassistant.components.humidifier import (
    HumidifierAction, HumidifierDeviceClass, HumidifierEntity, HumidifierEntityFeature,
)
from homeassistant.core import callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.event import async_track_state_change_event

from . import POWER

TARGET = "number.kladovka_osushitel_target_humidity"
CURRENT = "sensor.kladovka_osushitel_humidity"
MODE = "select.kladovka_osushitel_mode"
RUNNING = "binary_sensor.kladovka_osushitel_peltier_running"
SOURCES = (POWER, TARGET, CURRENT, MODE, RUNNING)


async def async_setup_entry(hass, entry, async_add_entities):
    dryer = Dryer()
    dryer._attr_unique_id = entry.unique_id
    device = dr.async_get(hass).async_get(entry.unique_id)
    if device and (device.identifiers or device.connections):
        dryer._attr_device_info = dr.DeviceInfo(
            identifiers=set(device.identifiers), connections=set(device.connections)
        )
    async_add_entities([dryer])


def numeric(value):
    try:
        result = float(value)
    except (TypeError, ValueError):
        return None
    return result if isfinite(result) else None


class Dryer(HumidifierEntity):
    entity_id = "humidifier.osushitel"
    _attr_name = "Осушитель"
    _attr_should_poll = False
    _attr_device_class = HumidifierDeviceClass.DEHUMIDIFIER
    _attr_supported_features = HumidifierEntityFeature.MODES
    _attr_available_modes = ["Авто", "Непрерывно"]
    _attr_min_humidity = 30
    _attr_max_humidity = 80
    _attr_target_humidity_step = 1

    async def async_added_to_hass(self):
        await super().async_added_to_hass()
        self.async_on_remove(async_track_state_change_event(self.hass, SOURCES, self._changed))
        self.refresh()

    @callback
    def _changed(self, event):
        self.refresh()
        self.async_write_ha_state()

    def refresh(self):
        def read(key):
            state = self.hass.states.get(key)
            return state.state if state else None

        power, running, mode = read(POWER), read(RUNNING), read(MODE)
        self._attr_available = power in ("on", "off")
        self._attr_is_on = power == "on"
        self._attr_mode = mode if mode in self.available_modes else None
        self._attr_current_humidity = numeric(read(CURRENT))
        self._attr_target_humidity = numeric(read(TARGET))
        if power == "off":
            self._attr_action = HumidifierAction.OFF
        else:
            self._attr_action = {"on": HumidifierAction.DRYING,
                                 "off": HumidifierAction.IDLE}.get(running)

    async def _send(self, entity, service, **data):
        await self.hass.services.async_call(
            entity.split(".")[0], service, {"entity_id": entity, **data},
            blocking=True, context=self._context,
        )

    async def async_turn_on(self, **kwargs):
        await self._send(POWER, "turn_on")

    async def async_turn_off(self, **kwargs):
        await self._send(POWER, "turn_off")

    async def async_set_humidity(self, humidity):
        await self._send(TARGET, "set_value", value=humidity)

    async def async_set_mode(self, mode):
        await self._send(MODE, "select_option", option=mode)
