"""Expose the pantry ESPHome controller as a dehumidifier."""

DOMAIN = "osushitel"
POWER = "switch.kladovka_osushitel_power"


async def async_setup_entry(hass, entry):
    await hass.config_entries.async_forward_entry_setups(entry, ["humidifier"])
    return True


async def async_unload_entry(hass, entry):
    return await hass.config_entries.async_unload_platforms(entry, ["humidifier"])
