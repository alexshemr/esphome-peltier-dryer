#pragma once
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>

namespace osh {

using esphome::Color;
using esphome::display::BaseFont;
using esphome::display::Display;
using esphome::display::TextAlign;

static constexpr int W = 320;  // ширина после поворота
static constexpr int H = 172;  // высота после поворота
static constexpr int NATIVE_W = 172;
static constexpr int NATIVE_H = 320;

enum Zone : int { Z_NONE = -1, Z_MINUS, Z_POWER, Z_PLUS, Z_BACK, Z_RESET, Z_CANCEL, Z_CONFIRM };
enum Page { HOME, SETTINGS, CONFIRM, RESET_ERROR };
inline Page page = HOME;
inline int start_x, start_y;
inline int ha_clients = 0;
inline bool redraw = false;
constexpr uint32_t RESET_MS = 1800;


struct Fonts {
  BaseFont *big;   // крупные цифры влажности
  BaseFont *mid;   // знак % и средние цифры
  BaseFont *txt;   // подписи
};

struct State {
  float hum;    // NAN если нет данных
  float temp;   // NAN если нет данных
  int target;
  bool power, drying, peltier, fan, sensor_ok, tank_full, cold, continuous;
  uint32_t now;
  int held_zone;      // зона, которую сейчас держат (Z_NONE если нет)
  uint32_t held_ms;   // сколько держат
  bool adjusting;
};

// ---------- утилиты ----------
inline Color hexc(uint32_t v) { return Color((v >> 16) & 0xFF, (v >> 8) & 0xFF, v & 0xFF); }

// ---------- поворот и зоны касания ----------
// Тач отдаёт координаты в «родной» портретной ориентации 172x320.
inline void map_touch(int rotation, int nx, int ny, bool mirror_x, bool mirror_y, int &x, int &y) {
  switch (rotation) {
    case 90:
      x = ny;
      y = NATIVE_W - 1 - nx;
      break;
    case 270:
      x = NATIVE_H - 1 - ny;
      y = nx;
      break;
    case 180:
      x = NATIVE_W - 1 - nx;
      y = NATIVE_H - 1 - ny;
      break;
    default:
      x = nx;
      y = ny;
  }
  if (mirror_x) x = W - 1 - x;
  if (mirror_y) y = H - 1 - y;
}

// Между соседними кнопками оставляем свободное место для пальца.
inline int zone_at(int x, int y) {
  if (x < 0 || x >= W || y < 0 || y >= H) return Z_NONE;
  if (page == CONFIRM) {
    if (y < 94) return Z_NONE;
    if (x < 138) return Z_CANCEL;
    return x >= 152 ? Z_CONFIRM : Z_NONE;
  }
  if (page != HOME) {
    if (x >= 249 && y < 48) return Z_BACK;
    if (y >= 106 && y < 154 && x >= 18 && x < 302) return Z_RESET;
    return Z_NONE;
  }
  if (y < 90) return x >= 236 ? Z_POWER : Z_NONE;
  if (x < 102) return Z_MINUS;
  if (x >= W - 102) return Z_PLUS;
  return Z_NONE;
}

inline bool swipe(int x, int y) {
  const int dy = y - start_y;
  if (std::abs(dy) < 38 || std::abs(dy) <= std::abs(x - start_x)) return false;
  if (page == HOME && start_y <= 42 && dy > 0) page = SETTINGS;
  else if (page != HOME && dy < 0) page = HOME;
  else return false;
  redraw = true;
  return true;
}

inline void release_button(int zone) {
  if (zone == Z_BACK) page = HOME;
  if (zone == Z_RESET) page = CONFIRM;
  if (zone == Z_CANCEL) page = SETTINGS;
  redraw = true;
}

inline void tile(Display &it, int x, int y, int w, int h, Color color) {
  constexpr int r = 13;
  it.filled_rectangle(x + r, y, w - 2 * r, h, color);
  it.filled_rectangle(x, y + r, w, h - 2 * r, color);
  for (int cx : {x + r, x + w - r - 1})
    for (int cy : {y + r, y + h - r - 1})
      it.filled_circle(cx, cy, r, color);
}

inline const char *status_text(const State &s) {
  if (s.tank_full) return "Бак полон";
  if (!s.sensor_ok) return "Нет датчика";
  if (!s.power) return s.fan ? "Остывает" : "Ожидание";
  if (s.cold) return "Холодно";
  if (s.peltier) return "Сушка";
  if (s.drying) return "Пауза";
  if (s.fan) return "Остывает";
  return s.hum <= s.target ? "Готово" : "Ожидание";
}

inline void adjust_button(Display &it, int cx, bool plus, bool pressed, bool limit) {
  const Color bg = hexc(pressed ? 0x75CFC7 : 0x2C3037);
  const Color ink = hexc(pressed ? 0x101317 : limit ? 0x818792 : 0xF3F0E9);
  const int inset = pressed ? 2 : 0;
  tile(it, cx - 40 + inset, 99 + inset, 81 - 2 * inset, 63 - 2 * inset, bg);
  it.filled_rectangle(cx - 13, 129, 27, 4, ink);
  if (plus) it.filled_rectangle(cx - 2, 118, 4, 27, ink);
}

inline void power_toggle(Display &it, const State &s, const Fonts &f, Color bg) {
  const bool pressed = s.held_zone == Z_POWER;
  const Color track = hexc(s.power ? 0x75CFC7 : 0x545B66);
  const Color knob = hexc(s.power ? 0x102C2C : 0xF3F0E9);
  it.filled_circle(257, 32, 17, track);
  it.filled_circle(291, 32, 17, track);
  it.filled_rectangle(257, 15, 34, 35, track);
  it.filled_circle(s.power ? 291 : 257, 32, pressed ? 11 : 13, knob);
  it.print(274, 65, f.txt, s.power ? track : knob, TextAlign::CENTER,
           s.power ? "Вкл" : "Выкл", bg);
}

inline void draw_settings(Display &it, const State &s, const Fonts &f, bool wifi_ok, bool portal) {
  const Color bg = hexc(0x20242A), ink = hexc(0xF3F0E9), aqua = hexc(0x75CFC7);
  const Color red = hexc(0xFF9991), muted = hexc(0xB3B5B9);
  it.fill(bg);
  if (page == CONFIRM) {
    it.print(160, 20, f.txt, ink, TextAlign::CENTER, "Забыть сеть Wi-Fi?", bg);
    it.print(160, 49, f.txt, muted, TextAlign::CENTER, "После перезапуска подключитесь", bg);
    it.print(160, 72, f.txt, aqua, TextAlign::CENTER, "к osushitel setup", bg);
    const Color cancel = hexc(s.held_zone == Z_CANCEL ? 0x3A3F47 : 0x2C3037);
    const Color danger = hexc(0x493033);
    tile(it, 10, 98, 126, 62, cancel);
    tile(it, 152, 98, 158, 62, danger);
    it.print(73, 129, f.txt, ink, TextAlign::CENTER, "Отмена", cancel);
    it.print(231, 119, f.txt, red, TextAlign::CENTER, "Сбросить", danger);
    it.print(231, 141, f.txt, ink, TextAlign::CENTER, "держать 1,8 с", danger);
    if (s.held_zone == Z_CONFIRM)
      it.filled_rectangle(166, 154, 130 * std::min(s.held_ms, RESET_MS) / RESET_MS, 3, red);
    return;
  }
  it.print(17, 20, f.txt, ink, TextAlign::CENTER_LEFT, "Настройки", bg);
  it.print(302, 20, f.txt, aqua, TextAlign::CENTER_RIGHT, "Назад", bg);
  it.horizontal_line(16, 40, 288, hexc(0x3A3F47));
  it.print(17, 56, f.txt, muted, TextAlign::CENTER_LEFT, "Wi-Fi", bg);
  it.print(303, 56, f.txt, wifi_ok || portal ? aqua : red, TextAlign::CENTER_RIGHT,
           wifi_ok ? "Подключён" : portal ? "osushitel setup" : "Нет сети", bg);
  it.print(17, 85, f.txt, muted, TextAlign::CENTER_LEFT, "Home Assistant", bg);
  const bool online = wifi_ok && ha_clients > 0;
  it.print(303, 85, f.txt, online ? aqua : red, TextAlign::CENTER_RIGHT,
           online ? "На связи" : "Нет связи", bg);
  const Color button = hexc(s.held_zone == Z_RESET ? 0x493033 : 0x2C3037);
  tile(it, 18, 106, 284, 47, button);
  it.print(160, 129, f.txt, red, TextAlign::CENTER,
           page == RESET_ERROR ? "Ошибка · повторить" : "Сбросить Wi-Fi", button);
  it.filled_rectangle(137, 161, 46, 3, muted);
}

// Влага стягивается в капли, падает и расходится по линии сбора.
inline void condensation(Display &it, uint32_t now) {
  for (int i = 0; i < 9; ++i) {
    const int x = 14 + i * 27;
    const int period = 2100 + (i % 4) * 260;
    const float t = ((now + i * 947U) % period) / float(period);
    if (t < 0.4f) {
      const int spread = int(11 * (1 - t / 0.4f));
      it.filled_circle(x - spread, 14, 2, hexc(0x304548));
      it.filled_circle(x + spread, 16, 2, hexc(0x304548));
    } else if (t < 0.85f) {
      const float fall = (t - 0.4f) / 0.45f;
      const int y = 16 + int(68 * fall * fall);
      it.filled_triangle(x, y - 7, x - 3, y, x + 3, y, hexc(0x304C50));
      it.filled_circle(x, y, 3, hexc(0x35585B));
    } else {
      const int r = int((t - 0.85f) * 65);
      it.horizontal_line(x - r, 85, 2 * r + 1, hexc(0x426B6C));
    }
  }
}

inline void draw(Display &it, const State &s, const Fonts &f) {
  const Color bg = hexc(0x20242A);
  const Color white = hexc(0xF3F0E9);
  const Color muted = hexc(0xB3B5B9);
  const Color aqua = hexc(0x75CFC7);
  const bool alert = s.tank_full || !s.sensor_ok || (s.power && s.cold);
  const Color status = alert ? hexc(0xFF9991) : s.power ? aqua : muted;
  it.fill(bg);
  if (s.peltier) condensation(it, s.now);
  it.filled_rectangle(137, 4, 46, 3, hexc(0x818792));

  // Текущее значение остаётся на месте во время настройки.
  it.filled_triangle(23, 9, 17, 19, 29, 19, aqua);
  it.filled_circle(23, 20, 6, aqua);
  it.print(37, 17, f.txt, muted, TextAlign::CENTER_LEFT, "Сейчас", bg);
  char value[8] = "--";
  if (s.sensor_ok && std::isfinite(s.hum))
    snprintf(value, sizeof(value), "%d", (int) std::lround(s.hum));
  int x, y, width, height;
  it.get_text_bounds(12, 55, value, f.big, TextAlign::CENTER_LEFT, &x, &y, &width, &height);
  it.print(12, 55, f.big, white, TextAlign::CENTER_LEFT, value, bg);
  it.print(13 + width, 64, f.mid, white, TextAlign::CENTER_LEFT, "%", bg);

  it.print(187, 29, f.txt, status, TextAlign::CENTER, status_text(s), bg);
  if (s.fan)
    it.print(187, 57, f.txt, aqua, TextAlign::CENTER, "Вент. + UV", bg);
  else if (s.sensor_ok && std::isfinite(s.temp))
    it.printf(187, 57, f.txt, muted, bg, TextAlign::CENTER, "%.1f °C", s.temp);
  power_toggle(it, s, f, bg);

  it.horizontal_line(13, 88, W - 26, hexc(0x3A3F47));
  adjust_button(it, 51, false, s.held_zone == Z_MINUS, s.target <= 30);
  adjust_button(it, W - 52, true, s.held_zone == Z_PLUS, s.target >= 80);
  it.print(160, 109, f.txt, muted, TextAlign::CENTER, s.continuous ? "Цель авто" : "Цель", bg);
  it.printf(160, 140, f.mid, s.adjusting ? white : aqua, bg, TextAlign::CENTER, "%d %%", s.target);
}

}  // namespace osh
