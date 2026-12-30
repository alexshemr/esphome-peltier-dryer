from homeassistant.config_entries import ConfigFlow
from homeassistant.helpers import entity_registry as er

from . import DOMAIN, POWER


class DryerFlow(ConfigFlow, domain=DOMAIN):
    async def async_step_user(self, user_input=None):
        source = er.async_get(self.hass).async_get(POWER)
        if not source or not source.device_id:
            return self.async_abort(reason="not_found")
        await self.async_set_unique_id(source.device_id)
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title="Осушитель кладовки", data={})
