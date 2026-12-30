#pragma once

#include "esphome/components/i2c/i2c.h"
#include "esphome/components/touchscreen/touchscreen.h"
#include "esphome/core/hal.h"

namespace esphome {
namespace axs5106l {

// Polling driver for the AXS5106L touch controller (Waveshare ESP32-C6-Touch-LCD-1.47).
// Protocol taken from the Monitor-Buddy firmware: read 14 bytes from register 0x01,
// byte 1 = point count, bytes 2..5 = first point (12-bit X, 12-bit Y in panel pixels).
class AXS5106LTouchscreen : public touchscreen::Touchscreen, public i2c::I2CDevice {
 public:
  void setup() override;
  void update_touches() override;
  void dump_config() override;
  void set_reset_pin(GPIOPin *pin) { this->reset_pin_ = pin; }

 protected:
  GPIOPin *reset_pin_{nullptr};
};

}  // namespace axs5106l
}  // namespace esphome
