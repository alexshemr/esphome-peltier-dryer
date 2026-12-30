import esphome.codegen as cg
import esphome.config_validation as cv
from esphome import pins
from esphome.components import i2c, touchscreen
from esphome.const import CONF_ID, CONF_RESET_PIN

DEPENDENCIES = ["i2c"]

axs_ns = cg.esphome_ns.namespace("axs5106l")
AXS5106LTouchscreen = axs_ns.class_(
    "AXS5106LTouchscreen", touchscreen.Touchscreen, i2c.I2CDevice
)

CONFIG_SCHEMA = (
    touchscreen.TOUCHSCREEN_SCHEMA.extend(
        cv.Schema(
            {
                cv.GenerateID(): cv.declare_id(AXS5106LTouchscreen),
                cv.Optional(CONF_RESET_PIN): pins.gpio_output_pin_schema,
            }
        )
    ).extend(i2c.i2c_device_schema(0x63))
)


async def to_code(config):
    var = cg.new_Pvariable(config[CONF_ID])
    await touchscreen.register_touchscreen(var, config)
    await i2c.register_i2c_device(var, config)
    if reset := config.get(CONF_RESET_PIN):
        cg.add(var.set_reset_pin(await cg.gpio_pin_expression(reset)))
