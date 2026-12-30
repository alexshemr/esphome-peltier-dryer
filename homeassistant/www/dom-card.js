/* Dom cards: S1E-panel-style Lovelace cards for the "Дом" dashboard.
 * custom:dom-card  — one entity; the layout follows the entity's domain and features
 */
const VERSION = '1.1.1';

const CSS = `
:host{display:block;height:100%;--ac:#dfb98a;-webkit-tap-highlight-color:transparent;
  font-family:var(--ha-font-family-body,Roboto,"Noto Sans",sans-serif)}
*{box-sizing:border-box}
.card{height:100%;background:#20242a;border-radius:20px;padding:7px;display:flex;flex-direction:column;gap:8px;
  color:#f3f0e9;overflow:hidden;position:relative;border:1px solid rgba(255,255,255,.05);container-type:inline-size;
  transition:background .24s}
.card.on{background:linear-gradient(135deg,color-mix(in srgb,var(--ac) 15%,#20242a),#20242a 72%)}
.card.na{opacity:.55}
.card.tile{cursor:pointer}
.hd{display:flex;align-items:center;gap:10px;min-height:40px;min-width:0;flex:none}
.ic{flex:none;width:40px;height:40px;border-radius:12px;border:0;background:#2c3037;color:#b3b5b9;display:grid;
  place-items:center;cursor:pointer;padding:0;transition:background .18s,color .18s,transform .12s}
.on .ic,.ic.lit{background:color-mix(in srgb,var(--ac) 26%,#20242a);color:var(--ac)}
.ic:active,.bt:active{transform:scale(.94)}
ha-icon{--mdc-icon-size:22px;pointer-events:none;display:flex}
.tx{flex:1;min-width:0;cursor:pointer}
.nm{font-size:15px;font-weight:500;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.st{font-size:12.5px;line-height:17px;color:#b3b5b9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.on .st b{color:var(--ac);font-weight:500}
.st b{font-weight:500}
.bt{flex:none;height:40px;min-width:40px;border-radius:12px;border:0;background:#2c3037;color:#f3f0e9;
  display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;padding:0 8px;
  font:inherit;font-size:13.5px;white-space:nowrap;transition:background .18s,color .18s,transform .12s}
.bt.act{background:color-mix(in srgb,var(--ac) 26%,#20242a);color:var(--ac);
  box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--ac) 70%,transparent)}
.on .bt.pw{background:color-mix(in srgb,var(--ac) 22%,#20242a);color:var(--ac)}
.bt[disabled]{opacity:.4;pointer-events:none}
.row{display:flex;gap:8px;align-items:stretch;min-height:44px;flex:1 1 48px;min-width:0}
.row>.bt{height:auto;flex:1 1 0;min-width:44px;border-radius:14px}
.row>.bt.sq{flex:0 0 52px}
.sl{position:relative;flex:1;min-height:44px;border-radius:16px;background:#2c3037;overflow:hidden;cursor:pointer;
  touch-action:pan-y;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 14px;
  font-size:14px;user-select:none;-webkit-user-select:none}
.sl::before{content:"";position:absolute;inset:0 auto 0 0;width:var(--p,0%);border-radius:16px;
  background:color-mix(in srgb,var(--ac) 46%,#2c3037);transition:width .18s}
.sl.drag::before{transition:none}
.card:not(.on) .sl::before{background:#3d424a}
.sl>*{position:relative;pointer-events:none}
.sn{opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sv{font-size:17px;font-variant-numeric:tabular-nums;white-space:nowrap}
.card .sl.grad{background:var(--g)}
.card .sl.grad::before{inset:8px auto 8px calc(var(--p,0%)*.92 + 3%);width:5px;border-radius:3px;background:#fff;
  box-shadow:0 0 0 1px rgba(0,0,0,.3)}
.card:not(.on) .sl.grad{filter:saturate(.45) brightness(.7)}
.big{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;font-size:26px;font-weight:400;
  font-variant-numeric:tabular-nums;min-width:0;white-space:nowrap}
.big small{font-size:13px;color:#b3b5b9}
.pills{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;flex:1 1 48px;min-height:44px}
.pills::-webkit-scrollbar{display:none}
.pills .bt{height:auto;min-height:44px;padding:0 14px;border-radius:14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}
.m{display:flex;align-items:center;gap:8px;background:#2c3037;border-radius:14px;padding:6px 10px;min-height:52px;
  cursor:pointer;min-width:0;--mc:#b3b5b9}
.m ha-icon{color:var(--mc);--mdc-icon-size:22px;flex:none}
.m .v{font-size:17px;line-height:21px;font-variant-numeric:tabular-nums;white-space:nowrap}
.m .v small{font-size:11.5px;color:#b3b5b9;margin-left:2px}
.m .l{font-size:11.5px;line-height:15px;color:#818792;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.m>div{min-width:0}
.m.l1{--mc:#e8bf7a}.m.l2{--mc:#ff9991}.m.l0{--mc:#9bcba8}.m.act{--mc:#dfb98a}
.chev{transition:transform .24s;color:#818792}
.open .chev{transform:rotate(180deg)}
.li{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 4px 0 6px;border-radius:12px}
.li .ln{flex:1;min-width:0;font-size:14px;line-height:18px;cursor:pointer;overflow:hidden;display:-webkit-box;
  -webkit-line-clamp:2;-webkit-box-orient:vertical}
.li.off .ln{color:#818792}
.sw{flex:none;width:44px;height:26px;border-radius:13px;border:0;background:#3a3f47;position:relative;cursor:pointer;
  padding:0;transition:background .18s}
.sw::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#b3b5b9;
  transition:transform .18s,background .18s}
.sw.on{background:color-mix(in srgb,var(--ac) 55%,#20242a)}
.sw.on::after{transform:translateX(18px);background:#f3f0e9}
.items{display:flex;flex-direction:column;gap:2px}
@container (max-width:215px){.pw{display:none}.nm{font-size:14px}.hd{gap:8px}}
@container (max-width:300px){.hide-s{display:none}}
.card.wx{cursor:pointer;padding:14px 14px 12px;gap:12px;border:0;color:#fff}
.wxm{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.wxt{font-size:44px;line-height:46px;font-weight:300;font-variant-numeric:tabular-nums}
.wxc{font-size:16px;line-height:22px;font-weight:500;margin-top:2px}
.wxs{font-size:12.5px;line-height:17px;opacity:.8;margin-top:2px}
.wxi{--mdc-icon-size:64px;opacity:.95;flex:none}
.wxf{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px}
.wxf>div{display:flex;flex-direction:column;align-items:center;gap:3px;background:rgba(16,19,23,.28);border-radius:14px;
  padding:7px 2px;font-size:12px;min-width:0}
.wxf ha-icon{--mdc-icon-size:22px}
.wxf b{font-size:14px;font-weight:500;font-variant-numeric:tabular-nums}
.wxf i{font-style:normal;opacity:.7;font-variant-numeric:tabular-nums}
.wxf span{opacity:.85;text-transform:capitalize}
`;

let SHEET = null;
try { SHEET = new CSSStyleSheet(); SHEET.replaceSync(CSS); } catch (e) { SHEET = null; }

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = (v, d = null) => { const n = parseFloat(v); return Number.isFinite(n) ? n : d; };
const fmt = (v, dec = 0) => Number(v).toLocaleString('ru-RU', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const dom = (id) => id.split('.')[0];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const icon = (i) => `<ha-icon icon="${esc(i)}"></ha-icon>`;
const DEAD = ['unavailable', 'unknown'];

const COLORS = { light: '#dfb98a', cover: '#b5a0e8', fan: '#82bdf5', humidifier: '#75cfc7', climate: '#f0a377',
  media_player: '#b5a0e8', switch: '#dfb98a', input_boolean: '#dfb98a', automation: '#9bcba8', script: '#82bdf5',
  scene: '#82bdf5', input_select: '#b5a0e8', select: '#b5a0e8', input_number: '#dfb98a', number: '#dfb98a' };

const PRESET = { auto: ['Авто', 'mdi:fan-auto'], sleep: ['Сон', 'mdi:weather-night'], favorite: ['Избранное', 'mdi:star'],
  level1: ['Тихо', 'mdi:fan-speed-1'], level2: ['Средне', 'mdi:fan-speed-2'], level3: ['Сильно', 'mdi:fan-speed-3'],
  humidity: ['Авто', 'mdi:water-percent'], 'constant humidity': ['Авто', 'mdi:water-percent'] };
const HVAC = { heat: ['Обогрев', 'mdi:fire'], cool: ['Холод', 'mdi:snowflake'], auto: ['Авто', 'mdi:thermostat-auto'],
  heat_cool: ['Авто', 'mdi:thermostat-auto'], dry: ['Осушение', 'mdi:water-percent'], fan_only: ['Обдув', 'mdi:fan'] };
const ACTION = { heating: 'Греет', cooling: 'Охлаждает', idle: 'Поддерживает', off: 'Выключен', drying: 'Осушает',
  fan: 'Обдув', preheating: 'Прогрев' };
const FANMODE = { off: 'Выкл', low: 'Слабо', medium: 'Средне', high: 'Сильно', auto: 'Авто' };

function isOn(s) {
  if (!s || DEAD.includes(s.state)) return false;
  const d = dom(s.entity_id);
  if (d === 'cover') return s.state !== 'closed';
  if (d === 'climate') return s.state !== 'off';
  if (d === 'media_player') return !['off', 'standby'].includes(s.state);
  if (d === 'input_select' || d === 'select' || d === 'input_number' || d === 'number') return true;
  return s.state === 'on';
}

function defIcon(s) {
  const d = dom(s.entity_id), a = s.attributes, dc = a.device_class, on = isOn(s);
  if (a.icon) return a.icon;
  switch (d) {
    case 'light': return on ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline';
    case 'cover': return dc === 'shade' || dc === 'blind'
      ? (on ? 'mdi:roller-shade' : 'mdi:roller-shade-closed') : (on ? 'mdi:curtains' : 'mdi:curtains-closed');
    case 'fan': return 'mdi:fan';
    case 'humidifier': return 'mdi:air-humidifier';
    case 'climate': return (a.hvac_modes || []).includes('cool') ? 'mdi:air-conditioner'
      : (a.hvac_action === 'heating' ? 'mdi:fire' : 'mdi:thermostat');
    case 'media_player': return dc === 'speaker' ? 'mdi:speaker' : 'mdi:television';
    case 'switch': return dc === 'outlet' ? 'mdi:power-socket-de' : 'mdi:power-socket-de';
    case 'input_boolean': return 'mdi:toggle-switch-variant';
    case 'automation': return 'mdi:robot-outline';
    case 'script': return 'mdi:play-circle-outline';
    case 'scene': return 'mdi:palette-outline';
    case 'input_select': case 'select': return 'mdi:format-list-bulleted';
    case 'input_number': case 'number': return 'mdi:tune-variant';
    case 'binary_sensor': return binIcon(dc, s.state === 'on');
    case 'sensor': return sensIcon(dc);
    default: return 'mdi:circle-outline';
  }
}
function sensIcon(dc) {
  return { temperature: 'mdi:thermometer', humidity: 'mdi:water-percent', carbon_dioxide: 'mdi:molecule-co2',
    pm25: 'mdi:blur', pm10: 'mdi:blur', volatile_organic_compounds_parts: 'mdi:air-filter',
    volatile_organic_compounds: 'mdi:air-filter', illuminance: 'mdi:brightness-5', power: 'mdi:flash',
    energy: 'mdi:lightning-bolt' }[dc] || 'mdi:gauge';
}
function binIcon(dc, on) {
  if (dc === 'door' || dc === 'opening') return on ? 'mdi:door-open' : 'mdi:door-closed';
  if (dc === 'window') return on ? 'mdi:window-open-variant' : 'mdi:window-closed-variant';
  if (dc === 'motion') return on ? 'mdi:motion-sensor' : 'mdi:motion-sensor-off';
  if (dc === 'occupancy' || dc === 'presence') return on ? 'mdi:account' : 'mdi:account-off-outline';
  return on ? 'mdi:check-circle' : 'mdi:circle-outline';
}
function binText(dc, on) {
  if (dc === 'door' || dc === 'opening' || dc === 'window') return on ? 'Открыто' : 'Закрыто';
  if (dc === 'motion') return on ? 'Движение' : 'Тихо';
  if (dc === 'occupancy' || dc === 'presence') return on ? 'Кто-то есть' : 'Никого';
  return on ? 'Да' : 'Нет';
}

class DomBase extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    if (SHEET) this.shadowRoot.adoptedStyleSheets = [SHEET];
    this._sig = null; this._frozen = 0; this._drag = false;
    const r = this.shadowRoot;
    r.addEventListener('click', (e) => this._onClick(e));
    r.addEventListener('pointerdown', (e) => this._onDown(e));
    r.addEventListener('contextmenu', (e) => { if (this._held) e.preventDefault(); });
  }
  setConfig(c) { this._config = c; this._sig = null; this._update(); }
  set hass(h) { this._hass = h; this._update(); }
  get hass() { return this._hass; }
  getCardSize() { return 2; }
  _watch() { return []; }
  _local() { return ''; }
  _update() {
    if (!this._config || !this._hass) return;
    if (this._drag || Date.now() < this._frozen) return;
    const sig = this._watch().map((id) => { const s = this._hass.states[id]; return s ? s.state + s.last_updated : '-'; })
      .join('|') + '#' + this._local();
    if (sig === this._sig) return;
    this._sig = sig;
    this.shadowRoot.innerHTML = (SHEET ? '' : `<style>${CSS}</style>`) + this._render();
  }
  _freeze(ms) {
    this._frozen = Date.now() + ms;
    clearTimeout(this._ft);
    this._ft = setTimeout(() => { this._frozen = 0; this._tgt = undefined; this._sig = null; this._update(); }, ms + 30);
  }
  _info(id) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
  _haptic() { this.dispatchEvent(new CustomEvent('haptic', { detail: 'light', bubbles: true, composed: true })); }
  _call(domain, service, data) { this._haptic(); return this._hass.callService(domain, service, data); }
  _onClick(e) {
    if (this._held) { this._held = false; return; }
    const el = e.target.closest('[data-act]');
    if (!el || el.hasAttribute('disabled')) return;
    e.stopPropagation();
    this._act(el.dataset.act, el.dataset, el);
  }
  _onDown(e) {
    const sl = e.target.closest('.sl');
    if (sl) { if (!sl.hasAttribute('disabled')) this._slide(e, sl); return; }
    // hold anywhere on the card opens the entity dialog
    const holdEl = e.target.closest('[data-info]') || this.shadowRoot.querySelector('[data-info]');
    if (!holdEl) return;
    const x = e.clientX, y = e.clientY; this._held = false;
    const t = setTimeout(() => { this._held = true; this._haptic(); this._info(holdEl.dataset.info); done(); }, 520);
    const mv = (ev) => { if (Math.abs(ev.clientX - x) > 8 || Math.abs(ev.clientY - y) > 8) done(); };
    const done = () => { clearTimeout(t); window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', done); window.removeEventListener('pointercancel', done); };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', done); window.addEventListener('pointercancel', done);
  }
  _slide(e, sl) {
    const rect = sl.getBoundingClientRect();
    const min = +sl.dataset.min, max = +sl.dataset.max, step = +sl.dataset.step || 1;
    const x0 = e.clientX; let moved = false, val = null;
    const calc = (ev) => {
      const r = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
      const v = Math.round((min + r * (max - min)) / step) * step;
      return clamp(+v.toFixed(4), min, max);
    };
    const apply = (v) => {
      val = v; sl.style.setProperty('--p', ((v - min) / (max - min)) * 100 + '%');
      const o = sl.querySelector('.sv'); if (o) o.innerHTML = this._slText(sl.dataset.k, v);
    };
    const move = (ev) => {
      if (!moved && Math.abs(ev.clientX - x0) < 5) return;
      moved = true; this._drag = true; sl.classList.add('drag'); apply(calc(ev));
    };
    const end = (ev, ok) => {
      sl.removeEventListener('pointermove', move); sl.removeEventListener('pointerup', up); sl.removeEventListener('pointercancel', cancel);
      this._drag = false; sl.classList.remove('drag');
      if (ok) { if (!moved) apply(calc(ev)); this._freeze(1600); this._commit(sl.dataset.k, val); }
      else { this._sig = null; this._update(); }
    };
    const up = (ev) => end(ev, true), cancel = (ev) => end(ev, false);
    try { sl.setPointerCapture(e.pointerId); } catch (err) { /* synthetic event */ }
    sl.addEventListener('pointermove', move); sl.addEventListener('pointerup', up); sl.addEventListener('pointercancel', cancel);
  }
  _slText(k, v) { return fmt(v) + ' %'; }
  _commit() {}
  _act() {}
}

/* ---------- one entity ---------- */
class DomCard extends DomBase {
  setConfig(c) { if (!c) throw new Error('dom-card: пустая конфигурация'); super.setConfig(c); }
  static getConfigElement() { const e = document.createElement('dom-card-editor'); e._domains = this.DOMAINS; return e; }
  static getStubConfig(hass) { return { entity: pickEntity(hass, this.DOMAINS || ['light']) }; }
  _watch() { const c = this._config; return [c.entity, c.heater, c.co2, c.pm25].filter(Boolean); }
  get _s() { return this._hass.states[this._config.entity || '']; }
  _kind(s) {
    const d = dom(s.entity_id), a = s.attributes, f = a.supported_features || 0;
    if (d === 'light') return (a.supported_color_modes || []).some((m) => m !== 'onoff') ? 'light' : 'toggle';
    if (d === 'cover') return 'cover';
    if (d === 'fan') return (f & 1) ? 'fan' : 'toggle';
    if (d === 'humidifier') return 'humidifier';
    if (d === 'climate') return 'climate';
    if (d === 'media_player') return 'media';
    if (d === 'input_select' || d === 'select') return 'select';
    if (d === 'input_number' || d === 'number') return 'number';
    if (['switch', 'input_boolean', 'automation', 'script', 'scene', 'button'].includes(d)) return 'toggle';
    return 'info';
  }
  getGridOptions() {
    const s = this._hass && this._config && this._s;
    const k = s ? this._kind(s) : 'toggle';
    const map = { light: [6, 2], toggle: [6, 1], info: [6, 1], cover: [12, 2], fan: [12, 3], humidifier: [12, 3],
      climate: [6, 2], media: [12, null], select: [12, 2], number: [12, 2] };
    let [columns, rows] = map[k];
    if (k === 'light' && this._config.temp) { columns = 12; rows = 3; }
    if (k === 'climate' && s && (s.attributes.hvac_modes || []).length > 2) { columns = 12; rows = 3; }
    return rows ? { columns, rows, min_columns: 6, min_rows: rows } : { columns, min_columns: 6 };
  }
  _name(s) { return this._config.name || s.attributes.friendly_name || s.entity_id; }
  _pre(s) {
    const a = this._config.area;
    return a && !['light', 'cover'].includes(dom(s.entity_id)) && this._kind(s) !== 'fan' ? esc(a) + ' · ' : '';
  }
  _head(s, o) {
    const id = s.entity_id;
    return `<div class="hd">
      <button class="ic" ${o.noToggle ? `data-act="info"` : `data-act="toggle"`}>${icon(this._config.icon || o.icon || defIcon(s))}</button>
      <div class="tx" data-act="${o.txAct || 'info'}" data-info="${esc(id)}"><div class="nm">${esc(this._name(s))}</div><div class="st">${this._pre(s)}${o.sub || ''}</div></div>
      ${o.right || ''}</div>`;
  }
  _wrap(s, k, on, body, ac, extra = '') {
    const dead = DEAD.includes(s.state);
    return `<div class="card k-${k}${on ? ' on' : ''}${dead ? ' na' : ''}" style="--ac:${ac || COLORS[dom(s.entity_id)] || '#dfb98a'}" ${extra}>${body}</div>`;
  }
  _render() {
    const c = this._config, s = this._s;
    if (!s) return `<div class="card na"><div class="hd"><div class="ic">${icon('mdi:help-circle-outline')}</div><div class="tx"><div class="nm">${esc(c.name || c.entity || 'Новая карточка')}</div><div class="st">${c.entity ? 'Нет такой сущности' : 'Выберите устройство'}</div></div></div></div>`;
    const k = this._kind(s);
    return this['_r_' + k](s, s.attributes, isOn(s), DEAD.includes(s.state));
  }
  _pw(dead) { return `<button class="bt pw" data-act="toggle" ${dead ? 'disabled' : ''}>${icon('mdi:power')}</button>`; }

  _r_light(s, a, on, dead) {
    const pct = on && a.brightness != null ? Math.max(1, Math.round(a.brightness / 2.55)) : 0;
    const modes = a.supported_color_modes || [];
    let ac = COLORS.light;
    if (on && a.rgb_color && !['color_temp', 'brightness', 'white'].includes(a.color_mode)) {
      ac = `color-mix(in srgb,rgb(${a.rgb_color.join(',')}) 72%,#fff)`;
    }
    let sub = dead ? 'Недоступно' : on ? `<b>${pct} %</b>` + (a.color_mode === 'color_temp' && a.color_temp_kelvin ? ` · ${a.color_temp_kelvin} K` : '')
      + (a.effect && !/^(none|solid|нет)$/i.test(a.effect) ? ` · ${esc(a.effect)}` : '') : (this._config.area ? 'выкл' : 'Выключено');
    if (this._config.area) sub = esc(this._config.area) + ' · ' + sub;
    let body = this._head(s, { sub, right: this._pw(dead) });
    body += `<div class="row"><div class="sl" data-k="brightness" data-min="0" data-max="100" ${dead ? 'disabled' : ''} style="--p:${pct}%"><span class="sn">Яркость</span><span class="sv">${pct} %</span></div></div>`;
    if (this._config.temp && modes.includes('color_temp')) {
      const lo = a.min_color_temp_kelvin || 2700, hi = a.max_color_temp_kelvin || 6500;
      const kv = a.color_temp_kelvin || Math.round((lo + hi) / 2);
      body += `<div class="row"><div class="sl grad" data-k="kelvin" data-min="${lo}" data-max="${hi}" data-step="50" ${dead ? 'disabled' : ''} style="--g:linear-gradient(90deg,#f0a04c,#ffd9ae 45%,#e6ecf7 78%,#bcd2f5);--p:${((kv - lo) / (hi - lo)) * 100}%"></div></div>`;
    }
    return this._wrap(s, 'light', on, body, ac);
  }
  _r_toggle(s, a, on, dead) {
    const d = dom(s.entity_id);
    let sub = dead ? 'Недоступно' : on ? '<b>Включено</b>' : 'Выключено';
    if (d === 'script') sub = on ? '<b>Выполняется</b>' : 'Запустить';
    if (d === 'scene' || d === 'button') sub = 'Запустить';
    if (d === 'automation') sub = on ? '<b>Работает</b>' : 'Отключена';
    const body = `<div class="hd"><div class="ic">${icon(this._config.icon || defIcon(s))}</div>
      <div class="tx"><div class="nm">${esc(this._name(s))}</div><div class="st">${this._pre(s)}${sub}</div></div></div>`;
    return this._wrap(s, 'toggle tile', on, body, null, `data-act="${dead ? 'info' : 'toggle'}" data-info="${esc(s.entity_id)}"`);
  }
  _r_info(s, a) {
    const d = dom(s.entity_id); let val;
    if (d === 'binary_sensor') val = binText(a.device_class, s.state === 'on');
    else if (DEAD.includes(s.state)) val = 'Недоступно';
    else val = (num(s.state) != null ? fmt(num(s.state), 1).replace(/,0$/, '') : esc(s.state)) + (a.unit_of_measurement ? ' ' + esc(a.unit_of_measurement) : '');
    const body = `<div class="hd"><div class="ic">${icon(this._config.icon || defIcon(s))}</div>
      <div class="tx"><div class="nm">${esc(this._name(s))}</div><div class="st">${this._pre(s)}${val}</div></div></div>`;
    return this._wrap(s, 'info tile', d === 'binary_sensor' && s.state === 'on', body, null, `data-act="info" data-info="${esc(s.entity_id)}"`);
  }
  _r_cover(s, a, on, dead) {
    const pos = a.current_position != null ? a.current_position : (s.state === 'closed' ? 0 : 100);
    const f = a.supported_features || 0, shade = a.device_class === 'shade' || a.device_class === 'blind';
    const txt = dead ? 'Недоступно' : s.state === 'opening' ? '<b>Открывается</b>' : s.state === 'closing' ? '<b>Закрывается</b>'
      : pos >= 99 ? '<b>Открыто</b>' : pos <= 1 ? 'Закрыто' : `<b>Приоткрыто</b> · ${pos} %`;
    const area = this._config.area ? esc(this._config.area) + ' · ' : '';
    const b = (act, ic, dis) => `<button class="bt" data-act="${act}" ${dead || dis ? 'disabled' : ''}>${icon(ic)}</button>`;
    const right = b('open', shade ? 'mdi:arrow-up' : 'mdi:arrow-expand-horizontal', pos >= 100 && s.state !== 'closing')
      + ((f & 8) ? b('stop', 'mdi:stop') : '')
      + b('close', shade ? 'mdi:arrow-down' : 'mdi:arrow-collapse-horizontal', pos <= 0 && s.state !== 'opening');
    let body = this._head(s, { sub: area + txt, right });
    if (f & 4) body += `<div class="row"><div class="sl" data-k="position" data-min="0" data-max="100" ${dead ? 'disabled' : ''} style="--p:${pos}%"><span class="sn">Открыто на</span><span class="sv">${pos} %</span></div></div>`;
    return this._wrap(s, 'cover', on, body);
  }
  _r_fan(s, a, on, dead) {
    const c = this._config, st = this._hass.states, pct = on ? Math.round(a.percentage || 0) : 0;
    const bits = [];
    if (c.area) bits.push(esc(c.area));
    if (dead) bits.push('Недоступно'); else bits.push(on ? `<b>${pct} %</b>` : 'Выключен');
    const co2 = c.co2 && st[c.co2] && num(st[c.co2].state), pm = c.pm25 && st[c.pm25] && num(st[c.pm25].state);
    if (co2 != null && co2 !== false && co2 !== undefined && c.co2) bits.push(`CO₂ ${fmt(co2)}`);
    if (pm != null && pm !== false && pm !== undefined && c.pm25) bits.push(`PM2.5 ${fmt(pm)}`);
    const heat = c.heater && st[c.heater];
    let right = '';
    if (heat) right += `<button class="bt${heat.state === 'on' ? ' act' : ''}" style="--ac:#f0a377" data-act="heater" ${DEAD.includes(heat.state) ? 'disabled' : ''}>${icon('mdi:radiator')}</button>`;
    right += this._pw(dead);
    let body = this._head(s, { sub: bits.join(' · '), right });
    const auto = on && /auto/i.test(a.preset_mode || '');
    body += `<div class="row"><div class="sl" data-k="percentage" data-min="0" data-max="100" data-step="${Math.max(1, Math.round(a.percentage_step || 1))}" ${dead ? 'disabled' : ''} style="--p:${pct}%"><span class="sn">Подача${auto ? ' · авто' : ''}</span><span class="sv">${pct} %</span></div></div>`;
    const presets = a.preset_modes || [];
    if (presets.length) {
      body += `<div class="row">` + presets.map((p) => {
        const [label, ic] = PRESET[p.toLowerCase()] || [p, 'mdi:fan'];
        return `<button class="bt${on && a.preset_mode === p ? ' act' : ''}" data-act="preset" data-v="${esc(p)}" ${dead ? 'disabled' : ''}>${icon(ic)}<span class="hide-s">${esc(label)}</span></button>`;
      }).join('') + `</div>`;
    }
    return this._wrap(s, 'fan', on, body);
  }
  _r_humidifier(s, a, on, dead) {
    const cur = a.current_humidity, tgt = this._tgt ?? a.humidity;
    const modes = (a.available_modes || []).filter((m) => !/^(off|none)$/i.test(m));
    const mlabel = on && a.mode && PRESET[String(a.mode).toLowerCase()] ? ' · ' + PRESET[String(a.mode).toLowerCase()][0] : '';
    const sub = dead ? 'Недоступно' : (cur != null ? `<b>${fmt(cur)} %</b>` : (on ? '<b>Работает</b>' : '')) + (on ? mlabel : (cur != null ? ' · выключен' : 'Выключен'));
    let body = this._head(s, { sub, right: this._pw(dead) });
    body += `<div class="row"><button class="bt sq" data-act="bump" data-v="-1" ${dead ? 'disabled' : ''}>${icon('mdi:minus')}</button>
      <div class="big"><small>Цель</small><span id="tgt">${tgt != null ? fmt(tgt) : '—'}</span><small>%</small></div>
      <button class="bt sq" data-act="bump" data-v="1" ${dead ? 'disabled' : ''}>${icon('mdi:plus')}</button></div>`;
    if (modes.length) {
      body += `<div class="row">` + modes.map((m) => {
        const [label, ic] = PRESET[m.toLowerCase()] || [m, 'mdi:air-humidifier'];
        return `<button class="bt${on && a.mode === m ? ' act' : ''}" data-act="hmode" data-v="${esc(m)}" ${dead ? 'disabled' : ''}>${icon(ic)}<span class="hide-s">${esc(label)}</span></button>`;
      }).join('') + `</div>`;
    }
    return this._wrap(s, 'humidifier', on, body);
  }
  _r_climate(s, a, on, dead) {
    const modes = (a.hvac_modes || []).filter((m) => m !== 'off'), rich = modes.length > 1;
    const act = a.hvac_action || (on ? s.state : 'off');
    const cool = s.state === 'cool' || act === 'cooling';
    const ac = cool ? '#82bdf5' : '#f0a377';
    const active = act === 'heating' || act === 'cooling' || act === 'drying';
    const cur = a.current_temperature;
    const sub = dead ? 'Недоступно' : (on ? (active ? `<b>${ACTION[act] || act}</b>` : (ACTION[act] || 'Включён')) : 'Выключен')
      + (cur != null ? ` · сейчас ${fmt(cur, 1)}°` : '');
    const step = a.target_temp_step || 0.5, tgt = this._tgt ?? a.temperature;
    let body = this._head(s, { sub, right: this._pw(dead), icon: rich ? 'mdi:air-conditioner' : (active ? 'mdi:fire' : 'mdi:thermostat') });
    body += `<div class="row"><button class="bt sq" data-act="bump" data-v="-1" ${dead ? 'disabled' : ''}>${icon('mdi:minus')}</button>
      <div class="big"><span><span id="tgt">${tgt != null ? fmt(tgt, step < 1 ? 1 : 0) : '—'}</span>°</span></div>
      <button class="bt sq" data-act="bump" data-v="1" ${dead ? 'disabled' : ''}>${icon('mdi:plus')}</button></div>`;
    if (rich) {
      body += `<div class="row">` + modes.map((m) => {
        const [label, ic] = HVAC[m] || [m, 'mdi:thermostat'];
        return `<button class="bt${s.state === m ? ' act' : ''}" style="--ac:${m === 'cool' ? '#82bdf5' : m === 'heat' ? '#f0a377' : '#9bcba8'}" data-act="hvac" data-v="${esc(m)}" ${dead ? 'disabled' : ''}>${icon(ic)}<span class="hide-s">${esc(label)}</span></button>`;
      }).join('');
      if ((a.fan_modes || []).length) body += `<button class="bt" data-act="fanmode" ${dead ? 'disabled' : ''}>${icon('mdi:fan')}<span>${esc(FANMODE[a.fan_mode] || a.fan_mode || '')}</span></button>`;
      if ((a.swing_modes || []).length) body += `<button class="bt sq${a.swing_mode && a.swing_mode !== 'off' ? ' act' : ''}" style="--ac:#9bcba8" data-act="swing" ${dead ? 'disabled' : ''}>${icon('mdi:arrow-up-down')}</button>`;
      body += `</div>`;
    }
    return this._wrap(s, 'climate', on && (rich || active || true), body, ac);
  }
  _r_media(s, a, on, dead) {
    const f = a.supported_features || 0;
    const T = { off: 'Выключен', standby: 'Ожидание', idle: 'Включён', on: 'Включён', paused: 'Пауза', playing: 'Играет', buffering: 'Загрузка' };
    let sub = dead ? 'Недоступно' : (T[s.state] || s.state);
    if (on && !dead) {
      const what = [a.media_title, a.media_artist || a.app_name || a.source].filter(Boolean).join(' · ');
      sub = `<b>${sub}</b>` + (what ? ' · ' + esc(what) : '');
    }
    const canPw = f & (128 | 256);
    let body = this._head(s, { sub, right: canPw ? this._pw(dead) : '', noToggle: !canPw });
    const b = (act, ic, extra = '') => `<button class="bt ${extra}" data-act="${act}" ${dead || !on ? 'disabled' : ''}>${icon(ic)}</button>`;
    let row = '';
    if (f & 16) row += b('prev', 'mdi:skip-previous');
    if (f & (1 | 16384)) row += b('playpause', s.state === 'playing' ? 'mdi:pause' : 'mdi:play', s.state === 'playing' ? 'act' : '');
    if (f & 32) row += b('next', 'mdi:skip-next');
    if (f & (1024 | 4)) row += b('voldown', 'mdi:volume-minus') + b('volup', 'mdi:volume-plus');
    if (f & 8) row += b('mute', a.is_volume_muted ? 'mdi:volume-off' : 'mdi:volume-high', a.is_volume_muted ? 'act' : '');
    if (row && !dead) body += `<div class="row">${row}</div>`;
    return this._wrap(s, 'media', on, body);
  }
  _r_select(s, a, on, dead) {
    let body = this._head(s, { sub: dead ? 'Недоступно' : `<b>${esc(s.state)}</b>`, noToggle: true });
    body += `<div class="pills">` + (a.options || []).map((o) =>
      `<button class="bt${o === s.state ? ' act' : ''}" data-act="option" data-v="${esc(o)}" ${dead ? 'disabled' : ''}>${esc(o)}</button>`).join('') + `</div>`;
    return this._wrap(s, 'select', !dead, body);
  }
  _r_number(s, a, on, dead) {
    const v = num(s.state, a.min || 0), min = a.min ?? 0, max = a.max ?? 100, unit = this._config.unit ?? a.unit_of_measurement ?? '';
    let body = this._head(s, { sub: dead ? 'Недоступно' : `<b>${fmt(v)}${unit ? ' ' + esc(unit) : ''}</b>`, noToggle: true });
    body += `<div class="row"><div class="sl" data-k="number" data-min="${min}" data-max="${max}" data-step="${a.step || 1}" ${dead ? 'disabled' : ''} style="--p:${((v - min) / (max - min)) * 100}%"><span class="sn">${esc(this._config.label || 'Значение')}</span><span class="sv">${fmt(v)}${unit ? ' ' + esc(unit) : ''}</span></div></div>`;
    return this._wrap(s, 'number', !dead, body);
  }

  _slText(k, v) {
    if (k === 'kelvin') return fmt(v) + ' K';
    if (k === 'number') { const u = this._config.unit ?? this._s.attributes.unit_of_measurement ?? ''; return fmt(v) + (u ? ' ' + esc(u) : ''); }
    return fmt(v) + ' %';
  }
  _commit(k, v) {
    const id = this._config.entity, d = dom(id);
    if (k === 'brightness') return v <= 0 ? this._call('light', 'turn_off', { entity_id: id }) : this._call('light', 'turn_on', { entity_id: id, brightness_pct: v });
    if (k === 'kelvin') return this._call('light', 'turn_on', { entity_id: id, color_temp_kelvin: v });
    if (k === 'position') return this._call('cover', 'set_cover_position', { entity_id: id, position: v });
    if (k === 'percentage') return v <= 0 ? this._call('fan', 'turn_off', { entity_id: id }) : this._call('fan', 'set_percentage', { entity_id: id, percentage: v });
    if (k === 'number') return this._call(d, 'set_value', { entity_id: id, value: v });
  }
  _act(act, ds) {
    const c = this._config, id = c.entity, s = this._s, d = dom(id), a = s ? s.attributes : {};
    const call = (dm, sv, data = {}) => this._call(dm, sv, { entity_id: id, ...data });
    switch (act) {
      case 'info': return this._info(id);
      case 'toggle':
        if (d === 'script' || d === 'scene') return call(d, 'turn_on');
        if (d === 'button') return call('button', 'press');
        if (d === 'climate') return call('climate', isOn(s) ? 'turn_off' : 'turn_on');
        if (d === 'media_player') return call('media_player', isOn(s) ? 'turn_off' : 'turn_on');
        return call('homeassistant', 'toggle');
      case 'open': return call('cover', 'open_cover');
      case 'close': return call('cover', 'close_cover');
      case 'stop': return call('cover', 'stop_cover');
      case 'heater': return this._call('homeassistant', 'toggle', { entity_id: c.heater });
      case 'preset': return call('fan', 'set_preset_mode', { preset_mode: ds.v });
      case 'hmode': return (isOn(s) ? Promise.resolve() : call('humidifier', 'turn_on')).then(() => call('humidifier', 'set_mode', { mode: ds.v }));
      case 'hvac': return call('climate', 'set_hvac_mode', { hvac_mode: ds.v });
      case 'fanmode': { const l = (a.fan_modes || []).filter((m) => m !== 'off'); const i = l.indexOf(a.fan_mode);
        return call('climate', 'set_fan_mode', { fan_mode: l[(i + 1) % l.length] }); }
      case 'swing': { const l = a.swing_modes || []; const i = l.indexOf(a.swing_mode);
        return call('climate', 'set_swing_mode', { swing_mode: l[(i + 1) % l.length] }); }
      case 'option': return call(d, 'select_option', { option: ds.v });
      case 'prev': return call('media_player', 'media_previous_track');
      case 'next': return call('media_player', 'media_next_track');
      case 'playpause': return call('media_player', 'media_play_pause');
      case 'voldown': return call('media_player', 'volume_down');
      case 'volup': return call('media_player', 'volume_up');
      case 'mute': return call('media_player', 'volume_mute', { is_volume_muted: !a.is_volume_muted });
      case 'bump': return this._bump(+ds.v);
    }
  }
  _bump(dir) {
    const id = this._config.entity, s = this._s, a = s.attributes, cl = dom(id) === 'climate';
    const step = cl ? (a.target_temp_step || 0.5) : (this._config.step || 5);
    const min = cl ? a.min_temp : a.min_humidity, max = cl ? a.max_temp : a.max_humidity;
    const cur = this._tgt ?? num(cl ? a.temperature : a.humidity, cl ? num(a.current_temperature, 22) : 50);
    const v = clamp(Math.round((cur + dir * step) / step) * step, min ?? -1e9, max ?? 1e9);
    this._tgt = v;
    const el = this.shadowRoot.getElementById('tgt'); if (el) el.textContent = fmt(v, cl && step < 1 ? 1 : 0);
    this._haptic();
    clearTimeout(this._bt);
    this._bt = setTimeout(() => {
      this._hass.callService(cl ? 'climate' : 'humidifier', cl ? 'set_temperature' : 'set_humidity',
        cl ? { entity_id: id, temperature: v } : { entity_id: id, humidity: v });
    }, 650);
    this._freeze(2400);
    this._tgt = v; // _freeze's timer clears it once the new state has arrived
  }
}

/* ---------- visual editors (the card dialog in the HA interface) ---------- */
function pickEntity(hass, domains) {
  // first domain of the template wins; a fan with speed control is a better sample than a plain exhaust
  const rank = (id) => domains.indexOf(dom(id)) * 4 + (DEAD.includes(hass.states[id].state) ? 2 : 0)
    + (dom(id) === 'fan' && !((hass.states[id].attributes.supported_features || 0) & 1) ? 1 : 0);
  const ids = Object.keys(hass.states).filter((id) => domains.includes(dom(id))).sort((x, y) => rank(x) - rank(y));
  return ids[0] || '';
}
const LBL = { entity: 'Устройство', name: 'Название (пусто — как в Home Assistant)', icon: 'Иконка', area: 'Комната в подписи, например «Спальня»',
  temp: 'Слайдер цветовой температуры', heater: 'Выключатель обогрева', co2: 'Датчик CO₂ в подписи', pm25: 'Датчик PM2.5 в подписи',
  unit: 'Единица измерения', label: 'Подпись слайдера', step: 'Шаг цели влажности, %', title: 'Заголовок',
  verdict: 'Показывать оценку («Всё в норме»)', plain: 'Не оценивать значения (кладовка, ванная)', entities: 'Сущности',
  open: 'Раскрыт по умолчанию', forecast: 'Прогноз', count: 'Сколько шагов прогноза' };
const clean = (o) => { const r = {}; for (const [k, v] of Object.entries(o)) if (v !== '' && v != null) r[k] = v; return r; };

async function loadForm() {
  if (customElements.get('ha-form') && customElements.get('ha-selector')) return;
  try {
    const h = await window.loadCardHelpers();
    const c = await h.createCardElement({ type: 'entities', entities: [] });
    await c.constructor.getConfigElement();
  } catch (e) { /* the form shows up once HA has loaded it */ }
}

class DomEditor extends HTMLElement {
  setConfig(c) { this._config = c; this._draw(); }
  set hass(h) { this._hass = h; if (this._form) this._form.hass = h; else this._draw(); }
  _schema() { return []; }
  _data() { return this._config; }
  _out(v) { return clean(v); }
  async _draw() {
    if (!this._config || !this._hass) return;
    if (!this._form) {
      if (this._loading) return;
      this._loading = true;
      await loadForm();
      const f = document.createElement('ha-form');
      f.computeLabel = (s) => LBL[s.name] || s.name;
      f.addEventListener('value-changed', (e) => {
        e.stopPropagation();
        this._config = this._out(e.detail.value);
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._config }, bubbles: true, composed: true }));
        this._draw();
      });
      this.appendChild(f); this._form = f;
    }
    this._form.hass = this._hass; this._form.data = this._data(); this._form.schema = this._schema();
  }
}
const TXT = { text: {} }, BOOL = { boolean: {} };
class DomCardEditor extends DomEditor {
  _schema() {
    const c = this._config, d = c.entity ? dom(c.entity) : '';
    const sch = [{ name: 'entity', required: true, selector: { entity: this._domains ? { domain: this._domains } : {} } },
      { name: 'name', selector: TXT }, { name: 'icon', selector: { icon: {} }, context: { icon_entity: 'entity' } },
      { name: 'area', selector: TXT }];
    if (d === 'light') sch.push({ name: 'temp', selector: BOOL });
    if (d === 'fan') sch.push({ name: 'heater', selector: { entity: { domain: ['switch', 'input_boolean'] } } },
      { name: 'co2', selector: { entity: { domain: 'sensor', device_class: 'carbon_dioxide' } } },
      { name: 'pm25', selector: { entity: { domain: 'sensor', device_class: 'pm25' } } });
    if (d === 'humidifier') sch.push({ name: 'step', selector: { number: { min: 1, max: 10, mode: 'box' } } });
    if (d === 'input_number' || d === 'number') sch.push({ name: 'label', selector: TXT }, { name: 'unit', selector: TXT });
    return sch;
  }
  _out(v) { const r = clean(v); if (r.temp === false) delete r.temp; return r; }
}
if (!customElements.get('dom-card-editor')) customElements.define('dom-card-editor', DomCardEditor);
if (!customElements.get('dom-card')) customElements.define('dom-card', DomCard);
