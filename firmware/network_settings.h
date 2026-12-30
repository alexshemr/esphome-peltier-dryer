#pragma once
#include <nvs.h>
#include "esphome/components/wifi/wifi_component.h"

namespace osh {

// ESPHome 2026.3 uses this fixed preference when no station is configured.
// The portal then saves the replacement network under the same key across builds.
inline constexpr const char *PORTAL_KEY = "88491487";

inline void prepare_network() {
  nvs_handle_t handle;
  if (nvs_open("esphome", NVS_READONLY, &handle) != ESP_OK) return;
  uint8_t portal = 0;
  if (nvs_get_u8(handle, "osh_portal", &portal) == ESP_OK && portal)
    esphome::wifi::global_wifi_component->clear_sta();
  nvs_close(handle);
}

inline bool forget_network() {
  if (!esphome::global_preferences->sync()) return false;
  nvs_handle_t handle;
  if (nvs_open("esphome", NVS_READWRITE, &handle) != ESP_OK) return false;
  char configured_key[12];
  snprintf(configured_key, sizeof(configured_key), "%lu",
           (unsigned long) esphome::App.get_config_version_hash());
  esp_err_t result = ESP_OK;
  for (const char *key : {PORTAL_KEY, static_cast<const char *>(configured_key)}) {
    result = nvs_erase_key(handle, key);
    if (result != ESP_OK && result != ESP_ERR_NVS_NOT_FOUND) break;
    result = ESP_OK;
  }
  if (result == ESP_OK) result = nvs_set_u8(handle, "osh_portal", 1);
  if (result == ESP_OK) result = nvs_commit(handle);
  nvs_close(handle);
  return result == ESP_OK;
}

}  // namespace osh
