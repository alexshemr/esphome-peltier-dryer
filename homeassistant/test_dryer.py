import unittest
from unittest.mock import AsyncMock, Mock, patch
from custom_components.osushitel.humidifier import Dryer, POWER, TARGET, MODE, CURRENT, RUNNING, async_setup_entry


class TestDryer(unittest.IsolatedAsyncioTestCase):
    async def test_device_with_mac_only(self):
        devices = []
        with patch("custom_components.osushitel.humidifier.dr.async_get") as registry:
            connections = {("mac", "aa:bb:cc:dd:ee:ff")}
            registry.return_value.async_get.return_value = Mock(identifiers=set(), connections=connections)
            await async_setup_entry(Mock(), Mock(unique_id="dryer"), devices.extend)
        self.assertEqual(devices[0].device_info.connections, connections)

    async def test_states_and_commands(self):
        dryer = Dryer()
        dryer.hass = Mock()
        states = {POWER:"on", TARGET:"50", MODE:"Авто", CURRENT:"58.4", RUNNING:"on"}
        dryer.hass.states.get.side_effect = lambda key: Mock(state=states[key])
        dryer.refresh()
        self.assertTrue(dryer.available)
        self.assertEqual(dryer.action, "drying")
        self.assertEqual(dryer.current_humidity, 58.4)
        self.assertEqual(dryer.target_humidity, 50)
        states[RUNNING] = "off"
        dryer.refresh()
        self.assertEqual(dryer.action, "idle")
        states[POWER] = "off"
        dryer.refresh()
        self.assertEqual(dryer.action, "off")
        states[CURRENT] = "unknown"
        dryer.refresh()
        self.assertIsNone(dryer.current_humidity)
        states[POWER] = "unavailable"
        dryer.refresh()
        self.assertFalse(dryer.available)
        call = dryer.hass.services.async_call = AsyncMock()
        await dryer.async_set_humidity(46)
        await dryer.async_set_mode("Непрерывно")
        await dryer.async_turn_on()
        await dryer.async_turn_off()
        self.assertEqual([x.args for x in call.await_args_list], [
            ("number", "set_value", {"entity_id": TARGET, "value": 46}),
            ("select", "select_option", {"entity_id": MODE, "option": "Непрерывно"}),
            ("switch", "turn_on", {"entity_id": POWER}),
            ("switch", "turn_off", {"entity_id": POWER}),
        ])
