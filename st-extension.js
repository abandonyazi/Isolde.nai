import {
  appendMediaToMessage,
  eventSource,
  event_types,
  generateQuietPrompt,
  getRequestHeaders,
  saveSettingsDebounced,
} from '../../../../script.js';
import { extension_settings } from '../../../extensions.js';
import { getContext } from '../../../st-context.js';
import { download, saveBase64AsFile } from '../../../utils.js';
import { deleteMediaFromServer } from '../../../chats.js';
import { MEDIA_DISPLAY, MEDIA_TYPE, SCROLL_BEHAVIOR } from '../../../constants.js';

const EXTENSION_KEY = 'isoldeNai';
const EXTENSION_ASSET_VERSION = '0.10.21';
const UI_HOST_ID = 'isolde-nai-ui-host';
const ORB_POS_KEY = 'isolde.nai.orb.pos.v1';
const ORB_SIZE = 48;
const ORB_SNAP_ZONE = 56;
const ORB_CLICK_SLOP = 6;

function ensureUiShadowRoot() {
  let host = document.getElementById(UI_HOST_ID);
  if (!host) {
    host = document.createElement('div');
    host.id = UI_HOST_ID;
    document.body.appendChild(host);
  }
  host.style.setProperty('display', 'contents', 'important');

  const shadow = host.shadowRoot || host.attachShadow({ mode: 'open' });
  if (!shadow.querySelector('link[data-isolde-ui-style]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.dataset.isoldeUiStyle = '1';
    link.href = new URL('./st-extension.css?ver=' + EXTENSION_ASSET_VERSION, import.meta.url).href;
    shadow.appendChild(link);
  }

  if (!shadow.querySelector('style[data-isolde-orb-critical]')) {
    const style = document.createElement('style');
    style.dataset.isoldeOrbCritical = '1';
    style.textContent = `
      #isolde-nai-orb{
        position:fixed !important;
        z-index:2147482000 !important;
        width:48px !important;
        height:48px !important;
        min-width:48px !important;
        min-height:48px !important;
        padding:0 !important;
        margin:0 !important;
        display:grid !important;
        place-items:center !important;
        border:2px solid rgba(202,229,230,.92) !important;
        border-radius:50% !important;
        background:#dff3ef !important;
        box-shadow:0 10px 30px rgba(22,42,62,.28),0 0 0 1px rgba(104,155,166,.20) !important;
        overflow:hidden !important;
        cursor:grab !important;
        touch-action:none !important;
        user-select:none !important;
        -webkit-user-select:none !important;
        opacity:1 !important;
        visibility:visible !important;
        pointer-events:auto !important;
        box-sizing:border-box !important;
      }
      #isolde-nai-orb:active{cursor:grabbing !important}
      #isolde-nai-orb .isolde-orb-image{
        width:100% !important;
        height:100% !important;
        display:block !important;
        object-fit:cover !important;
        border-radius:50% !important;
        pointer-events:none !important;
      }
      #isolde-nai-popover{
        position:fixed !important;
        left:50% !important;
        top:50% !important;
        right:auto !important;
        bottom:auto !important;
        z-index:2147482001 !important;
        width:min(430px,calc(100vw - 28px)) !important;
        max-height:min(88dvh,760px) !important;
        overflow-y:auto !important;
        overscroll-behavior:contain !important;
        -webkit-overflow-scrolling:touch !important;
        padding:14px !important;
        border-radius:20px !important;
        border:1px solid rgba(154,183,207,.35) !important;
        background:rgba(234,242,248,.97) !important;
        color:#263746 !important;
        box-shadow:0 22px 60px rgba(14,34,52,.28) !important;
        box-sizing:border-box !important;
        opacity:1 !important;
        visibility:visible !important;
        pointer-events:auto !important;
        transform:translate(-50%,-50%) !important;
      }
      #isolde-nai-popover:not(.open){
        opacity:0 !important;
        visibility:hidden !important;
        pointer-events:none !important;
      }
    `;
    shadow.appendChild(style);
  }
  return shadow;
}

function openWorkbenchUi() {
  if (!workbench) return;
  closeQuickSettingsUi();
  workbench.classList.add('open');
}

function closeWorkbenchUi() {
  if (workbench) workbench.classList.remove('open');
}

function positionQuickSettingsUi() {
  if (!popover) return;
  const viewport = window.visualViewport;
  const viewportW = viewport?.width || window.innerWidth || document.documentElement.clientWidth || 0;
  const viewportH = viewport?.height || window.innerHeight || document.documentElement.clientHeight || 0;
  const offsetLeft = viewport?.offsetLeft || 0;
  const offsetTop = viewport?.offsetTop || 0;
  const width = Math.min(430, Math.max(280, viewportW - 28));

  popover.style.setProperty('width', width + 'px', 'important');
  popover.style.setProperty('left', (offsetLeft + viewportW / 2) + 'px', 'important');
  popover.style.setProperty('top', (offsetTop + viewportH / 2) + 'px', 'important');
  popover.style.setProperty('right', 'auto', 'important');
  popover.style.setProperty('bottom', 'auto', 'important');
  popover.style.setProperty('max-height', Math.max(280, viewportH - 28) + 'px', 'important');
  popover.style.setProperty('transform', 'translate(-50%, -50%)', 'important');
}

function openQuickSettingsUi() {
  if (!popover) return;
  renderControls();
  void refreshQuickSelections();
  positionQuickSettingsUi();
  popover.classList.add('open');
  popover.style.setProperty('display', 'block', 'important');
  popover.style.setProperty('opacity', '1', 'important');
  popover.style.setProperty('visibility', 'visible', 'important');
  popover.style.setProperty('pointer-events', 'auto', 'important');
}

function closeQuickSettingsUi() {
  if (!popover) return;
  popover.classList.remove('open');
  popover.style.setProperty('display', 'none', 'important');
  popover.style.setProperty('opacity', '0', 'important');
  popover.style.setProperty('visibility', 'hidden', 'important');
  popover.style.setProperty('pointer-events', 'none', 'important');
}

function recenterQuickSettingsUi() {
  if (popover?.classList.contains('open')) positionQuickSettingsUi();
}
window.addEventListener('resize', recenterQuickSettingsUi, { passive: true });
window.visualViewport?.addEventListener('resize', recenterQuickSettingsUi, { passive: true });
window.visualViewport?.addEventListener('scroll', recenterQuickSettingsUi, { passive: true });

function loadOrbPosition() {
  try {
    const raw = localStorage.getItem(ORB_POS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && ['left', 'right', 'none'].includes(parsed.dock)) {
        return {
          dock: parsed.dock,
          x: Number(parsed.x) || 0,
          y: Number(parsed.y) || Math.round(window.innerHeight * 0.6),
        };
      }
    }
  } catch {}
  return { dock: 'right', x: 0, y: Math.round(window.innerHeight * 0.6) };
}

let orbPosition = loadOrbPosition();

function clampOrbPosition() {
  const maxY = Math.max(0, window.innerHeight - ORB_SIZE);
  orbPosition.y = Math.min(Math.max(0, orbPosition.y), maxY);
  if (orbPosition.dock === 'none') {
    const maxX = Math.max(0, window.innerWidth - ORB_SIZE);
    orbPosition.x = Math.min(Math.max(0, orbPosition.x), maxX);
  }
}

function saveOrbPosition() {
  try {
    localStorage.setItem(ORB_POS_KEY, JSON.stringify(orbPosition));
  } catch {}
}

function applyOrbPosition() {
  if (!orb) return;
  clampOrbPosition();
  orb.style.top = orbPosition.y + 'px';
  orb.style.bottom = 'auto';
  orb.style.left = 'auto';
  orb.style.right = 'auto';
  orb.style.transform = 'none';
  if (orbPosition.dock === 'left') orb.style.left = '0px';
  else if (orbPosition.dock === 'right') orb.style.right = '0px';
  else orb.style.left = orbPosition.x + 'px';
}

function installOrbDragging() {
  if (!orb) return;

  let dragging = false;
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let grabDX = 0;
  let grabDY = 0;
  let moved = 0;
  let lastActivationAt = 0;
  let pointerSequenceActive = false;

  const currentLeft = () => {
    if (orbPosition.dock === 'right') return window.innerWidth - ORB_SIZE;
    if (orbPosition.dock === 'left') return 0;
    return orbPosition.x;
  };

  const activate = () => {
    const now = performance.now();
    if (now - lastActivationAt < 350) return;
    lastActivationAt = now;
    if (popover?.classList.contains('open')) closeQuickSettingsUi();
    else openQuickSettingsUi();
  };

  orb.addEventListener('pointerdown', (event) => {
    pointerId = event.pointerId;
    pointerSequenceActive = true;
    dragging = true;
    moved = 0;
    startX = event.clientX;
    startY = event.clientY;
    grabDX = event.clientX - currentLeft();
    grabDY = event.clientY - orbPosition.y;
    try { orb.setPointerCapture?.(event.pointerId); } catch {}
  });

  orb.addEventListener('pointermove', (event) => {
    if (!dragging || event.pointerId !== pointerId) return;
    moved = Math.max(moved, Math.abs(event.clientX - startX) + Math.abs(event.clientY - startY));
    if (moved < ORB_CLICK_SLOP) return;
    orbPosition.dock = 'none';
    orbPosition.x = event.clientX - grabDX;
    orbPosition.y = event.clientY - grabDY;
    applyOrbPosition();
  });

  const finishPointer = (event) => {
    if (!dragging || event.pointerId !== pointerId) return;
    dragging = false;
    pointerId = null;
    pointerSequenceActive = false;

    if (moved < ORB_CLICK_SLOP) {
      activate();
      return;
    }

    const leftGap = orbPosition.x;
    const rightGap = window.innerWidth - (orbPosition.x + ORB_SIZE);
    if (leftGap <= ORB_SNAP_ZONE) orbPosition.dock = 'left';
    else if (rightGap <= ORB_SNAP_ZONE) orbPosition.dock = 'right';
    else orbPosition.dock = 'none';

    applyOrbPosition();
    saveOrbPosition();
  };

  orb.addEventListener('pointerup', finishPointer);
  orb.addEventListener('pointercancel', (event) => {
    if (event.pointerId === pointerId) {
      dragging = false;
      pointerId = null;
      pointerSequenceActive = false;
    }
  });

  // iOS/WebView fallbacks. They are de-duplicated by activate().
  orb.addEventListener('touchend', () => {
    if (!dragging && !pointerSequenceActive && moved < ORB_CLICK_SLOP) activate();
  }, { passive: true });

  orb.addEventListener('click', () => {
    if (!dragging && moved < ORB_CLICK_SLOP) activate();
  });

  orb.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activate();
    }
  });

  window.addEventListener('resize', () => {
    applyOrbPosition();
    saveOrbPosition();
    if (popover?.classList.contains('open')) positionQuickSettingsUi();
  }, { passive: true });

  window.visualViewport?.addEventListener('resize', () => {
    if (popover?.classList.contains('open')) positionQuickSettingsUi();
  }, { passive: true });

  applyOrbPosition();
}
const DEFAULTS = { enabled: true, orbVisible: true, mode: 'smart', interval: 3, count: 2, contextMessages: 12, cycleSlotsUsed: 0, smartSize: 'normal', fixedSize: '832x1216', tagUseSecondaryApi: false, tagSecondaryUrl: '', tagSecondaryModel: '', tagSecondarySecretId: '', tagSecondaryStream: true };

let roundCounter = 0;
let running = false;
let lastMessageKey = '';
let orb = null;
let popover = null;
let workbench = null;
let iframe = null;
let iframeLoaded = null;
let resolveIframeLoaded = null;
const pendingBridge = new Map();
let secondaryTagModels = [];

function clampInt(value, min, max, fallback) {
  const number = Math.trunc(Number(value));
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

const SIZE_PRESETS = {
  small: {
    portrait: [512, 768],
    square: [640, 640],
    landscape: [768, 512],
  },
  normal: {
    portrait: [832, 1216],
    square: [1024, 1024],
    landscape: [1216, 832],
  },
  large: {
    portrait: [1024, 1536],
    square: [1472, 1472],
    landscape: [1536, 1024],
  },
  wallpaper: {
    portrait: [1088, 1920],
    landscape: [1920, 1088],
  },
};

const SMART_SIZE_OPTIONS = [
  ['small', 'Small · 小图'],
  ['normal', 'Normal · 中图'],
  ['large', 'Large · 大图'],
  ['wallpaper', 'Wallpaper · 壁纸'],
];

const FIXED_SIZE_GROUPS = [
  ['Small', [['512x768','竖图 · 512 × 768'],['640x640','方图 · 640 × 640'],['768x512','横图 · 768 × 512']]],
  ['Normal', [['832x1216','竖图 · 832 × 1216'],['1024x1024','方图 · 1024 × 1024'],['1216x832','横图 · 1216 × 832']]],
  ['Large', [['1024x1536','竖图 · 1024 × 1536'],['1472x1472','方图 · 1472 × 1472'],['1536x1024','横图 · 1536 × 1024']]],
  ['Wallpaper', [['1088x1920','竖图 · 1088 × 1920'],['1920x1088','横图 · 1920 × 1088']]],
];

function sizeTierLabel(value) {
  return ({ small:'Small', normal:'Normal', large:'Large', wallpaper:'Wallpaper' })[value] || 'Normal';
}

function orientationLabel(value) {
  return ({ portrait:'竖图', square:'方图', landscape:'横图' })[value] || '竖图';
}

function resolveSmartSize(tier, orientation) {
  const group = SIZE_PRESETS[tier] || SIZE_PRESETS.normal;
  const safeOrientation = group[orientation] ? orientation : (orientation === 'square' ? 'portrait' : 'portrait');
  const pair = group[safeOrientation] || group.portrait || Object.values(group)[0];
  return { width: pair[0], height: pair[1], orientation: safeOrientation, tier };
}

function resolveFixedSize(value) {
  const match = String(value || '').match(/^(\d+)x(\d+)$/);
  const width = match ? Number(match[1]) : 832;
  const height = match ? Number(match[2]) : 1216;
  const orientation = width === height ? 'square' : (width > height ? 'landscape' : 'portrait');
  return { width, height, orientation, tier: '' };
}

function settings() {
  if (!extension_settings[EXTENSION_KEY] || typeof extension_settings[EXTENSION_KEY] !== 'object') {
    extension_settings[EXTENSION_KEY] = { ...DEFAULTS };
  }
  const value = extension_settings[EXTENSION_KEY];
  if (value.cycleSlotsUsed === undefined && value.cycleSlotsUsed !== undefined) {
    value.cycleSlotsUsed = value.cycleSlotsUsed;
  }
  for (const [key, fallback] of Object.entries(DEFAULTS)) {
    if (value[key] === undefined) value[key] = fallback;
  }
  delete value.cycleSlotsUsed;
  value.interval = clampInt(value.interval, 1, 999, DEFAULTS.interval);
  value.count = clampInt(value.count, 1, 12, DEFAULTS.count);
  value.contextMessages = clampInt(value.contextMessages, 4, 40, DEFAULTS.contextMessages);
  value.cycleSlotsUsed = clampInt(value.cycleSlotsUsed, 0, value.count, 0);
  if (!['smart', 'fixed'].includes(value.mode)) value.mode = DEFAULTS.mode;
  if (!SIZE_PRESETS[value.smartSize]) value.smartSize = DEFAULTS.smartSize;
  if (!/^\d+x\d+$/.test(String(value.fixedSize || ''))) value.fixedSize = DEFAULTS.fixedSize;
  value.enabled = Boolean(value.enabled);
  value.orbVisible = value.orbVisible !== false;
  value.tagUseSecondaryApi = Boolean(value.tagUseSecondaryApi);
  value.tagSecondaryUrl = String(value.tagSecondaryUrl || '').trim();
  value.tagSecondaryModel = String(value.tagSecondaryModel || '').trim();
  value.tagSecondarySecretId = String(value.tagSecondarySecretId || '').trim();
  value.tagSecondaryStream = value.tagSecondaryStream !== false;
  delete value.tagSecondaryProfileId;
  return value;
}

function save() {
  saveSettingsDebounced();
  renderControls();
}

function applyOrbVisibility() {
  if (!orb) return;
  const visible = settings().orbVisible !== false;
  orb.style.setProperty('display', visible ? 'grid' : 'none', 'important');
  orb.setAttribute('aria-hidden', visible ? 'false' : 'true');
  orb.tabIndex = visible ? 0 : -1;
  if (!visible) closeQuickSettingsUi();
}

function setOrbVisible(visible) {
  settings().orbVisible = Boolean(visible);
  applyOrbVisibility();
  save();
  return settings().orbVisible;
}

function setState(state, text) {
  if (orb) orb.dataset.state = state || 'idle';
  const status = popover && popover.querySelector('[data-isolde-status]');
  if (status) status.textContent = text || '待机';
}

function toast(message, type = 'info') {
  const toaster = globalThis.toastr;
  const api = toaster && (toaster[type] || toaster.info);
  if (api) api.call(toaster, message, 'Isolde.nai');
}

function quickChoiceOption(value,label) {
  const escapedValue=String(value||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const escapedLabel=String(label||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return '<option value="'+escapedValue+'">'+escapedLabel+'</option>';
}

async function refreshQuickSelections() {
  if (!popover) return;
  const presetSelect=popover.querySelector('[data-isolde-quick-preset]');
  const watermarkSelect=popover.querySelector('[data-isolde-quick-watermark]');
  if(!presetSelect||!watermarkSelect)return;
  presetSelect.disabled=true;
  watermarkSelect.disabled=true;
  try{
    const data=await bridgeRequest('getQuickSelections',{},60000);
    const presets=Array.isArray(data?.presets)?data.presets:[];
    const watermarks=Array.isArray(data?.watermarks)?data.watermarks:[];
    presetSelect.innerHTML=presets.length
      ? presets.map(item=>quickChoiceOption(item.id,item.name)).join('')
      : '<option value="">暂无预设</option>';
    watermarkSelect.innerHTML=watermarks.length
      ? watermarks.map(item=>quickChoiceOption(item.key,item.name)).join('')
      : '<option value="">暂无水印</option>';
    if(presets.some(item=>String(item.id)===String(data?.presetId||'')))presetSelect.value=String(data.presetId);
    if(watermarks.some(item=>String(item.key)===String(data?.watermarkKey||'')))watermarkSelect.value=String(data.watermarkKey);
  }catch(error){
    console.warn('[Isolde.nai] quick selections unavailable',error);
    presetSelect.innerHTML='<option value="">读取失败</option>';
    watermarkSelect.innerHTML='<option value="">读取失败</option>';
  }finally{
    presetSelect.disabled=false;
    watermarkSelect.disabled=false;
  }
}

function renderControls() {
  if (!popover) return;
  const s = settings();
  const enabled = popover.querySelector('[data-isolde-enabled]');
  const mode = popover.querySelector('[data-isolde-mode]');
  const interval = popover.querySelector('[data-isolde-interval]');
  const count = popover.querySelector('[data-isolde-count]');
  const size = popover.querySelector('[data-isolde-size]');
  const tagSecondary = popover.querySelector('[data-isolde-tag-secondary]');
  const tagFields = popover.querySelector('[data-isolde-tag-secondary-fields]');
  const tagUrl = popover.querySelector('[data-isolde-tag-url]');
  const tagModel = popover.querySelector('[data-isolde-tag-model]');
  const tagStream = popover.querySelector('[data-isolde-tag-stream]');
  const tagKeyStatus = popover.querySelector('[data-isolde-tag-key-status]');
  if (enabled) enabled.checked = s.enabled;
  if (tagSecondary) tagSecondary.checked = s.tagUseSecondaryApi;
  if (tagFields) tagFields.hidden = false;
  if (tagUrl && document.activeElement !== tagUrl) tagUrl.value = s.tagSecondaryUrl;
  if (tagModel && document.activeElement !== tagModel) tagModel.value = s.tagSecondaryModel;
  if (tagStream) tagStream.checked = s.tagSecondaryStream !== false;
  const tagModelList = popover.querySelector('[data-isolde-tag-model-list]');
  if (tagModelList) {
    tagModelList.innerHTML = secondaryTagModels
      .map((model) => '<option value="' + String(model).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '"></option>')
      .join('');
  }
  if (tagKeyStatus) tagKeyStatus.textContent = s.tagSecondarySecretId ? 'Key 已保存' : 'Key 未保存';
  if (mode) mode.value = s.mode;
  if (interval) interval.value = String(s.interval);
  if (count) count.value = String(s.count);
  if (size) {
    if (s.mode === 'smart') {
      size.innerHTML = SMART_SIZE_OPTIONS.map(([value, label]) => '<option value="' + value + '">' + label + '</option>').join('');
      size.value = s.smartSize;
    } else {
      size.innerHTML = FIXED_SIZE_GROUPS.map(([group, options]) =>
        '<optgroup label="' + group + '">' + options.map(([value, label]) => '<option value="' + value + '">' + label + '</option>').join('') + '</optgroup>'
      ).join('');
      size.value = s.fixedSize;
    }
  }
  popover.querySelectorAll('[data-isolde-auto-field]').forEach((el) => {
    el.disabled = !s.enabled;
  });
  if (mode) mode.disabled = !s.enabled;
  if (count) count.disabled = !s.enabled;
  const progress = popover.querySelector('[data-isolde-progress]');
  if (progress) {
    progress.textContent = s.enabled
      ? '当前周期：' + Math.min(roundCounter + 1, s.interval) + ' / ' + s.interval + ' 轮 · 候选 ' + s.cycleSlotsUsed + ' / ' + s.count
      : '酒馆配图已关闭';
  }
}


function createUi() {
  const uiRoot = ensureUiShadowRoot();

  orb = document.createElement('div');
  orb.id = 'isolde-nai-orb';
  orb.setAttribute('role', 'button');
  orb.tabIndex = 0;
  orb.title = 'Isolde.nai';
  orb.setAttribute('aria-label', '打开 Isolde.nai');
  orb.dataset.state = 'idle';
  const orbImage = document.createElement('img');
  orbImage.className = 'isolde-orb-image';
  orbImage.alt = '';
  orbImage.setAttribute('aria-hidden', 'true');
  orbImage.src = new URL('./assets/isolde-orb.webp?ver=' + EXTENSION_ASSET_VERSION, import.meta.url).href;
  orb.appendChild(orbImage);

  popover = document.createElement('section');
  popover.id = 'isolde-nai-popover';
  popover.setAttribute('aria-label', 'Isolde.nai 自动绘图');
  popover.style.setProperty('display', 'none', 'important');
  popover.innerHTML = [
    '<div class="isolde-head">',
      '<div><strong>Isolde.nai</strong><div class="isolde-status" data-isolde-status>待机</div></div>',
      '<div class="isolde-head-actions">',
        '<span class="isolde-status" data-isolde-progress></span>',
        '<button type="button" class="isolde-close-btn" data-isolde-close-popover aria-label="关闭">×</button>',
      '</div>',
    '</div>',

    '<section class="isolde-setting-card">',
      '<div class="isolde-setting-card-main">',
        '<div><strong>酒馆配图</strong><span>自动为聊天生成配图</span></div>',
        '<input data-isolde-enabled type="checkbox" aria-label="启用酒馆配图">',
      '</div>',
      '<div class="isolde-quick-selects">',
        '<label>预设<select data-isolde-quick-preset><option value="">读取中…</option></select></label>',
        '<label>水印<select data-isolde-quick-watermark><option value="">读取中…</option></select></label>',
      '</div>',
    '</section>',

    '<section class="isolde-setting-card">',
      '<div class="isolde-setting-card-main">',
        '<div><strong>TAG 副 API</strong><span data-isolde-summary-tag>独立生成画面 TAG</span></div>',
        '<input data-isolde-tag-secondary type="checkbox" aria-label="TAG 使用副 API">',
      '</div>',
      '<div class="isolde-grid isolde-card-fields" data-isolde-tag-secondary-fields hidden>',
        '<label style="grid-column:1 / -1">副 API URL<input data-isolde-tag-url type="url" inputmode="url" autocomplete="off" placeholder="https://example.com/v1"></label>',
        '<label style="grid-column:1 / -1">模型<div class="isolde-inline-field"><input data-isolde-tag-model list="isolde-tag-model-list" type="text" autocomplete="off" placeholder="选择或手填模型"><button type="button" class="isolde-btn" data-isolde-tag-fetch-models>拉取</button></div><datalist id="isolde-tag-model-list" data-isolde-tag-model-list></datalist></label>',
        '<label style="grid-column:1 / -1">API Key<div class="isolde-inline-field"><input data-isolde-tag-key type="password" autocomplete="new-password" placeholder="输入后保存"><button type="button" class="isolde-btn" data-isolde-tag-save-key>保存</button></div><small class="isolde-status" data-isolde-tag-key-status>Key 未保存</small></label>',
        '<div class="isolde-toggle isolde-toggle-compact" style="grid-column:1 / -1"><span>流式 TAG</span><input data-isolde-tag-stream type="checkbox" aria-label="副 API 流式生成 TAG"></div>',
      '</div>',
    '</section>',

    '<section class="isolde-setting-card">',
      '<div class="isolde-setting-card-title"><strong>生成设置</strong></div>',
      '<div class="isolde-grid isolde-card-fields">',
        '<label>模式<select data-isolde-mode><option value="smart">智能判断</option><option value="fixed">固定触发</option></select></label>',
        '<label>张数 · 必达<input data-isolde-count type="number" inputmode="numeric" min="1" max="12" step="1"></label>',
        '<label style="grid-column:1 / -1">画幅<select data-isolde-size aria-label="画幅"></select></label>',
        '<label style="grid-column:1 / -1">轮次<input data-isolde-interval data-isolde-auto-field type="number" inputmode="numeric" min="1" max="999" step="1"></label>',
      '</div>',
    '</section>',

    '<div class="isolde-actions">',
      '<button class="isolde-btn primary" data-isolde-workbench type="button">打开 Isolde.nai</button>',
    '</div>',
  ].join('');

  workbench = document.createElement('section');
  workbench.id = 'isolde-nai-workbench';
  workbench.setAttribute('aria-label', 'Isolde.nai 完整工作台');
  workbench.innerHTML = [
    '<div class="isolde-workbench-bar">',
      '<strong>Isolde.nai · 酒馆版</strong>',
      '<button type="button" data-isolde-close-workbench>收起</button>',
    '</div>',
  ].join('');

  iframe = document.createElement('iframe');
  iframe.title = 'Isolde.nai 工作台';
  iframe.loading = 'eager';
  iframe.src = new URL('./index.html?embed=1&ver=' + EXTENSION_ASSET_VERSION, import.meta.url).href;
  workbench.appendChild(iframe);

  iframeLoaded = new Promise((resolve) => { resolveIframeLoaded = resolve; });
  iframe.addEventListener('load', () => {
    if (resolveIframeLoaded) resolveIframeLoaded();
  });

  uiRoot.append(orb, popover, workbench);
  installOrbDragging();

  const quickPresetControl=popover.querySelector('[data-isolde-quick-preset]');
  if(quickPresetControl)quickPresetControl.addEventListener('change',async(event)=>{
    const value=String(event.target.value||'');
    if(!value)return;
    quickPresetControl.disabled=true;
    try{
      await bridgeRequest('setQuickPreset',{presetId:value},60000);
      toast('已切换预设。','success');
    }catch(error){
      console.error('[Isolde.nai] quick preset switch failed',error);
      toast(error?.message||'预设切换失败','error');
      await refreshQuickSelections();
    }finally{
      quickPresetControl.disabled=false;
    }
  });

  const quickWatermarkControl=popover.querySelector('[data-isolde-quick-watermark]');
  if(quickWatermarkControl)quickWatermarkControl.addEventListener('change',async(event)=>{
    const value=String(event.target.value||'');
    if(!value)return;
    quickWatermarkControl.disabled=true;
    try{
      await bridgeRequest('setQuickWatermark',{watermarkKey:value},60000);
      toast('已切换水印。','success');
    }catch(error){
      console.error('[Isolde.nai] quick watermark switch failed',error);
      toast(error?.message||'水印切换失败','error');
      await refreshQuickSelections();
    }finally{
      quickWatermarkControl.disabled=false;
    }
  });

  const enabledControl = popover.querySelector('[data-isolde-enabled]');
  if (enabledControl) enabledControl.addEventListener('change', (event) => {
    settings().enabled = Boolean(event.target.checked);
    save();
  });
  const tagSecondaryControl = popover.querySelector('[data-isolde-tag-secondary]');
  if (tagSecondaryControl) tagSecondaryControl.addEventListener('change', (event) => {
    settings().tagUseSecondaryApi = Boolean(event.target.checked);
    save();
  });

  const tagUrlControl = popover.querySelector('[data-isolde-tag-url]');
  if (tagUrlControl) tagUrlControl.addEventListener('change', (event) => {
    settings().tagSecondaryUrl = normalizeSecondaryApiBase(event.target.value);
    event.target.value = settings().tagSecondaryUrl;
    save();
  });

  const tagModelControl = popover.querySelector('[data-isolde-tag-model]');
  if (tagModelControl) tagModelControl.addEventListener('change', (event) => {
    settings().tagSecondaryModel = String(event.target.value || '').trim();
    save();
  });

  const tagStreamControl = popover.querySelector('[data-isolde-tag-stream]');
  if (tagStreamControl) tagStreamControl.addEventListener('change', (event) => {
    settings().tagSecondaryStream = Boolean(event.target.checked);
    save();
  });

  const tagFetchModelsControl = popover.querySelector('[data-isolde-tag-fetch-models]');
  if (tagFetchModelsControl) tagFetchModelsControl.addEventListener('click', async () => {
    tagFetchModelsControl.disabled = true;
    const oldText = tagFetchModelsControl.textContent;
    tagFetchModelsControl.textContent = '拉取中…';
    try {
      secondaryTagModels = await fetchSecondaryApiModels();
      renderControls();
      toast('已拉取 ' + secondaryTagModels.length + ' 个模型。', 'success');
    } catch (error) {
      console.error('[Isolde.nai] fetch secondary API models failed', error);
      toast(error?.message || '模型列表拉取失败，可直接手填模型', 'error');
    } finally {
      tagFetchModelsControl.disabled = false;
      tagFetchModelsControl.textContent = oldText;
    }
  });

  const tagSaveKeyControl = popover.querySelector('[data-isolde-tag-save-key]');
  const tagKeyControl = popover.querySelector('[data-isolde-tag-key]');
  if (tagSaveKeyControl) tagSaveKeyControl.addEventListener('click', async () => {
    const key = String(tagKeyControl?.value || '').trim();
    if (!key) {
      toast('先输入副 API Key。', 'warning');
      return;
    }
    tagSaveKeyControl.disabled = true;
    const oldText = tagSaveKeyControl.textContent;
    tagSaveKeyControl.textContent = '保存中…';
    try {
      await saveSecondaryApiKey(key);
      if (tagKeyControl) tagKeyControl.value = '';
      toast('副 API Key 已安全保存。', 'success');
    } catch (error) {
      console.error('[Isolde.nai] save secondary API key failed', error);
      toast(error?.message || '副 API Key 保存失败', 'error');
    } finally {
      tagSaveKeyControl.disabled = false;
      tagSaveKeyControl.textContent = oldText;
      renderControls();
    }
  });


  const modeControl = popover.querySelector('[data-isolde-mode]');
  if (modeControl) modeControl.addEventListener('change', (event) => {
    settings().mode = event.target.value;
    roundCounter = 0;
    settings().cycleSlotsUsed = 0;
    save();
  });

  const intervalControl = popover.querySelector('[data-isolde-interval]');
  if (intervalControl) intervalControl.addEventListener('change', (event) => {
    settings().interval = clampInt(event.target.value, 1, 999, DEFAULTS.interval);
    roundCounter = 0;
    settings().cycleSlotsUsed = 0;
    save();
  });

  const countControl = popover.querySelector('[data-isolde-count]');
  if (countControl) countControl.addEventListener('change', (event) => {
    settings().count = clampInt(event.target.value, 1, 12, DEFAULTS.count);
    settings().cycleSlotsUsed = 0;
    save();
  });

  const sizeControl = popover.querySelector('[data-isolde-size]');
  if (sizeControl) sizeControl.addEventListener('change', (event) => {
    const s = settings();
    if (s.mode === 'smart') s.smartSize = event.target.value;
    else s.fixedSize = event.target.value;
    save();
  });

  const closePopoverControl = popover.querySelector('[data-isolde-close-popover]');
  if (closePopoverControl) closePopoverControl.addEventListener('click', closeQuickSettingsUi);

  const workbenchControl = popover.querySelector('[data-isolde-workbench]');
  if (workbenchControl) workbenchControl.addEventListener('click', openWorkbenchUi);

  const closeControl = workbench.querySelector('[data-isolde-close-workbench]');
  if (closeControl) closeControl.addEventListener('click', closeWorkbenchUi);

  document.addEventListener('pointerdown', (event) => {
    if (!popover.classList.contains('open')) return;
    const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
    if (path.includes(popover) || path.includes(orb)) return;
    closeQuickSettingsUi();
  }, true);

  globalThis.IsoldeNaiOpenWorkbench = openWorkbenchUi;
  globalThis.IsoldeNaiCloseWorkbench = closeWorkbenchUi;
  globalThis.IsoldeNaiOpenQuickSettings = openQuickSettingsUi;
  globalThis.IsoldeNaiCloseQuickSettings = closeQuickSettingsUi;
  globalThis.IsoldeNaiSetOrbVisible = setOrbVisible;
  globalThis.IsoldeNaiGetOrbVisible = () => settings().orbVisible !== false;
  applyOrbVisibility();
  renderControls();
}

function conversationFor(messageId) {
  const context = getContext();
  const chat = (context && context.chat) || [];
  const s = settings();
  const start = Math.max(0, Number(messageId) - s.contextMessages + 1);
  return chat.slice(start, Number(messageId) + 1)
    .filter((message) => message && !message.is_system)
    .map((message) => {
      const speaker = message.name || (message.is_user ? (context && context.name1) || 'User' : (context && context.name2) || 'Character');
      return speaker + ': ' + String(message.mes || '').trim();
    })
    .join('\n\n');
}

function latestParagraphs(messageId) {
  const context = getContext();
  const message = context && context.chat && context.chat[Number(messageId)];
  const raw = String((message && message.mes) || '').trim();
  const parts = raw.split(/\n\s*\n+/).map((part) => part.trim()).filter(Boolean);
  return parts.length ? parts : [raw || ''];
}

function substituteContextText(context, value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  try {
    return typeof context?.substituteParams === 'function' ? String(context.substituteParams(raw) || '').trim() : raw;
  } catch {
    return raw;
  }
}

function collectTextLeaves(value, context, path = [], seen = new WeakSet()) {
  const rows = [];
  const visit = (node, nodePath) => {
    if (typeof node === 'string') {
      const text = substituteContextText(context, node);
      if (text) rows.push((nodePath.length ? nodePath.join('.') + ': ' : '') + text);
      return;
    }
    if (!node || typeof node !== 'object') return;
    if (seen.has(node)) return;
    seen.add(node);

    if (Array.isArray(node)) {
      node.forEach((item, index) => visit(item, [...nodePath, String(index)]));
      return;
    }

    for (const [key, item] of Object.entries(node)) {
      visit(item, [...nodePath, key]);
    }
  };
  visit(value, path);
  return rows;
}

function currentCharacterCards(messageId) {
  const context = getContext();
  if (!context) return '';
  const chat = Array.isArray(context.chat) ? context.chat : [];
  const characters = Array.isArray(context.characters) ? context.characters : [];
  const s = settings();
  const start = Math.max(0, Number(messageId) - s.contextMessages + 1);
  const wantedNames = new Set();

  for (const message of chat.slice(start, Number(messageId) + 1)) {
    if (!message || message.is_user || message.is_system) continue;
    const name = String(message.name || '').trim();
    if (name) wantedNames.add(name);
  }

  const currentId = context.characterId;
  if (currentId !== undefined && currentId !== null && currentId !== '') {
    const current = characters[Number(currentId)];
    const name = String((current && current.name) || '').trim();
    if (name) wantedNames.add(name);
  }
  if (!wantedNames.size && context.name2) wantedNames.add(String(context.name2).trim());

  const blocks = [];
  characters.forEach((character, index) => {
    if (!character || typeof character !== 'object') return;
    const name = String(character.name || '').trim();
    const isCurrent = currentId !== undefined && currentId !== null && currentId !== '' && String(index) === String(currentId);
    if (!isCurrent && (!name || !wantedNames.has(name))) return;

    const rows = collectTextLeaves(character, context);
    if (rows.length) blocks.push('Character card — ' + (name || ('#' + index)) + '\n' + rows.join('\n'));
  });

  return blocks.join('\n\n');
}

function currentPersona() {
  const context = getContext();
  if (!context || typeof context.substituteParams !== 'function') return '';
  try {
    return String(context.substituteParams('{{persona}}') || '').trim();
  } catch {
    return '';
  }
}

function worldInfoScanText(messageId) {
  const context = getContext();
  const chat = (context && context.chat) || [];
  const s = settings();
  const start = Math.max(0, Number(messageId) - s.contextMessages + 1);
  return chat.slice(start, Number(messageId) + 1)
    .filter((message) => message && !message.is_system)
    .map((message) => {
      const speaker = message.name || (message.is_user ? context?.name1 || 'User' : context?.name2 || 'Character');
      return speaker + ': ' + String(message.mes || '').trim();
    })
    .filter(Boolean);
}

function collectWorldInfoChunks(result, context) {
  if (!result || typeof result !== 'object') return [];
  const chunks = collectTextLeaves(result, context)
    .map((row) => String(row || '').replace(/^[^:]+:\s*/, '').trim())
    .filter(Boolean);
  return [...new Set(chunks)];
}

async function currentWorldInfo(messageId) {
  const context = getContext();
  if (!context || typeof context.getWorldInfoPrompt !== 'function') return '';
  try {
    const result = await context.getWorldInfoPrompt(worldInfoScanText(messageId), 1000000000, true);
    return collectWorldInfoChunks(result, context)
      .filter(Boolean)
      .join('\n\n');
  } catch (error) {
    console.warn('[Isolde.nai] world info unavailable', error);
    return '';
  }
}

function chatu8PresetSnapshot() {
  const context = getContext();
  const root = context && context.extensionSettings && context.extensionSettings['st-chatu8'];
  if (!root || typeof root !== 'object' || !root.yushe || typeof root.yushe !== 'object') {
    return { found: false, activeName: '', items: [] };
  }
  const activeName = typeof root.yusheid_novelai === 'string' ? root.yusheid_novelai.trim() : '';
  const items = [];
  for (const [name, value] of Object.entries(root.yushe)) {
    if (!String(name || '').trim() || !value || typeof value !== 'object') continue;
    let sourceData = {};
    try { sourceData = JSON.parse(JSON.stringify(value)); }
    catch { sourceData = { ...value }; }
    items.push({
      name: String(name).trim(),
      artist: typeof value.fixedPrompt === 'string' ? value.fixedPrompt.trim() : '',
      positive: typeof value.fixedPrompt_end === 'string' ? value.fixedPrompt_end.trim() : '',
      negative: typeof value.negativePrompt === 'string' ? value.negativePrompt.trim() : '',
      sourceData,
    });
  }
  return { found: true, activeName, items };
}

globalThis.IsoldeNaiHost = {
  ...(globalThis.IsoldeNaiHost && typeof globalThis.IsoldeNaiHost === 'object' ? globalThis.IsoldeNaiHost : {}),
  getChatu8Presets: chatu8PresetSnapshot,
};

function formatAnchorLibrary(anchorEntries) {
  const entries = Array.isArray(anchorEntries) ? anchorEntries : [];
  const names = entries
    .map((item) => String((item && item.name) || '').trim())
    .filter(Boolean);
  return names.length ? names.map((name) => '- ' + name).join('\n') : '(empty)';
}

function cleanSceneCharacters(value) {
  if (!Array.isArray(value)) return [];
  return value.map((character) => {
    if (!character || typeof character !== 'object') return null;
    return {
      name: String(character.name || '').trim(),
      anchor: String(character.anchor || '').trim(),
      appearance: String(character.appearance || character.fixed_appearance || character.fixedAppearance || '').trim(),
      prompt: String(character.prompt || character.scene_prompt || character.scenePrompt || '').trim(),
      isMainCharacter: character.is_main_character === true || character.isMainCharacter === true,
    };
  }).filter((character) => character && (character.anchor || character.appearance || character.prompt));
}

function normalizeAnchorIdentity(value) {
  return String(value || '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s._·•・\-—–\/\\()[\]{}'"“”‘’]+/g, '');
}

function isNamedMainCharacter(character) {
  if (!character || character.isMainCharacter !== true) return false;
  const name = String(character.name || '').trim();
  const appearance = String(character.appearance || '').trim();
  if (!name || !appearance) return false;
  return Boolean(name && appearance);
}

async function persistNewNamedMainAnchors(scenes, anchorEntries) {
  const known = new Set((Array.isArray(anchorEntries) ? anchorEntries : [])
    .map((item) => normalizeAnchorIdentity(item && item.name))
    .filter(Boolean));
  const candidates = [];

  for (const scene of Array.isArray(scenes) ? scenes : []) {
    for (const character of Array.isArray(scene && scene.characters) ? scene.characters : []) {
      const key = normalizeAnchorIdentity(character && character.name);
      if (!key || known.has(key) || !isNamedMainCharacter(character)) continue;
      known.add(key);
      candidates.push({
        name: String(character.name || '').trim(),
        prompt: String(character.appearance || '').trim(),
      });
    }
  }

  if (!candidates.length) return;

  try {
    const response = await bridgeRequest('upsertAnchors', { anchors: candidates }, 60000);
    const saved = Array.isArray(response && response.anchors) ? response.anchors : [];
    const savedByIdentity = new Map(saved
      .map((item) => [normalizeAnchorIdentity(item && (item.requestedName || item.name)), item])
      .filter(([key]) => key));

    for (const scene of Array.isArray(scenes) ? scenes : []) {
      for (const character of Array.isArray(scene && scene.characters) ? scene.characters : []) {
        const savedItem = savedByIdentity.get(normalizeAnchorIdentity(character && character.name));
        if (!savedItem) continue;
        character.anchor = String(savedItem.name || character.name || '').trim();
        character.appearance = '';
        character.isMainCharacter = true;
      }
    }

    for (const item of saved) {
      const name = String((item && item.name) || '').trim();
      if (name && !anchorEntries.some((entry) => normalizeAnchorIdentity(entry && entry.name) === normalizeAnchorIdentity(name))) {
        anchorEntries.push({ id: item.id || '', name });
      }
    }

    const createdNames = saved.filter((item) => item && item.created).map((item) => item.name).filter(Boolean);
    if (createdNames.length) toast('已自动加入角色库：' + createdNames.join('、'), 'success');
  } catch (error) {
    console.warn('[Isolde.nai] automatic character anchor save failed; keeping temporary appearance', error);
  }
}

function directorPrompt(messageId, force, anchorEntries = [], sourceContext = {}, maxScenes = 1) {
  const s = settings();
  const conversation = conversationFor(messageId);
  const paragraphs = latestParagraphs(messageId);
  const numbered = paragraphs.map((paragraph, index) => 'P' + (index + 1) + ': ' + paragraph).join('\n\n');
  const triggerRule = force
    ? 'This trigger is mandatory. generate must be true. The image quota is due now: return exactly ' + maxScenes + ' distinct scene object' + (maxScenes === 1 ? '' : 's') + ', no fewer.'
    : 'Judge only the current latest reply. Set generate=true only when this reply itself contains a visually distinct moment worth illustrating now. Pure small talk or a reply with no meaningful visual change may be skipped because the plugin will enforce the configured quota by the cycle deadline.';
  const anchorLibrary = formatAnchorLibrary(anchorEntries);
  const charCard = String(sourceContext.charCard || '').trim() || '(unavailable)';
  const persona = String(sourceContext.persona || '').trim() || '(unavailable)';
  const worldInfo = String(sourceContext.worldInfo || '').trim() || '(none activated)';
  return [
    'You are the visual director for an ongoing roleplay. This is an immersive live illustration pass. Read the current latest reply as numbered paragraphs and choose whether an image should appear inside this reply right now.',
    '',
    triggerRule,
    '',
    force
      ? 'This is a quota-fill request. Return exactly ' + maxScenes + ' scene object' + (maxScenes === 1 ? '' : 's') + '. Make them visually distinct and place each at the best paragraph in the current latest reply.'
      : 'When generate=true, return between 1 and ' + maxScenes + ' scene objects, never more. Choose only genuinely useful illustrations; the plugin, not you, owns the final quota.',
    '',
    'Return JSON only with this exact structure:',
    '{"generate":true,"reason":"short reason","scenes":[{"prompt":"base NovelAI scene tags","after_paragraph":1,"orientation":"portrait","characters":[{"name":"stable story name","anchor":"exact library name or empty","appearance":"fixed appearance tags only when anchor is empty","prompt":"scene-specific NovelAI tags","is_main_character":true}]}]}',
    '',
    'Rules:',
    '- after_paragraph is 1-based and must point to the paragraph whose scene the image depicts.',
    s.mode === 'smart'
      ? '- Choose orientation for each scene from portrait, square, landscape. The user fixed the size tier to ' + sizeTierLabel(s.smartSize) + '. ' + (s.smartSize === 'wallpaper' ? 'Wallpaper supports portrait or landscape only; never choose square.' : 'Choose whichever orientation best fits the composition.')
      : '- The user fixed the exact image size. orientation may be omitted or ignored.',
    '- Put a scene immediately after the paragraph where that visual moment occurs.',
    '- Write concise NovelAI-style comma-separated English visual tags.',
    '- Prefer an expressive decisive instant over neutral documentary coverage. Build each image around its strongest reaction, gaze, contact point, body detail, or staging moment.',
    '- If a single-character reaction or body-detail shot is visually stronger, frame only that visible subject and omit fully off-frame characters from characters[]. Another participant may be implied by gaze direction or a visible fragment when useful.',
    '- For multi-image batches, vary focal scale and visual emphasis. When the story supports it, include a single-character reaction or detail shot instead of making every image a full shared two-person scene.',
    '- prompt is the Base Prompt only: global character counts, environment, composition, camera, lighting, atmosphere, and shared relations.',
    '- Put every visible individual in characters[]. For a character with a matching anchor, characters[].prompt contains only scene-specific tags: current clothing state, expression, gaze, pose, action, body response, and props. Do not write permanent appearance traits; the plugin injects them after your response.',
    '- Narrative continuity outranks generic outfit inference. Preserve explicitly established clothing, nudity, partial undress, displaced garments, and exposed body parts from the current scene. Never invent underwear, trousers, shirts, or other garments that would cover anatomy or contact required by the active action.',
    '- Do not describe a physical or sexual interaction only with an abstract label such as "rear-entry staging", "oral sex", or "intimate pose". Translate it into visible body geometry: who is where, exact contact point, relevant exposed anatomy, movement direction, and visible body response.',
    '- If penetration is currently happening, make the visual state explicit in the tags: the relevant genitals are exposed, the penis is visibly inserted/penetrating, the pelvises are joined at the contact point, and clothing is removed or displaced where required by the action.',
    '- Match expression intensity to the current moment. During strong physical or emotional action, prefer concrete eye, brow, mouth, jaw, breathing, tears, sweat, gripping, tension, arching, or trembling cues over generic calm, stern, focused, or flushed expressions alone.',
    '- Decide who is visibly present from all supplied sources and story continuity. A visible character does not need to exist in the fixed appearance library.',
    '- If a visible character matches an available anchor name, set anchor to that exact name. The plugin injects the saved fixed appearance after your response; you do not receive or rewrite that appearance prompt.',
    '- For a visible character with no matching library entry, leave anchor empty. Put stable physical traits only in appearance, and put current clothing, expression, pose, action, body response, and props only in prompt.',
    '- Set is_main_character=true only for a named principal or recurring story character whose stable identity and appearance are supported by the supplied character card, persona, activated world info, or story context. The plugin will save that appearance into the character library automatically.',
    '- Set is_main_character=false for one-off, background, generic-role, unnamed, or passerby NPCs. They remain temporary even when enough visible detail exists to draw them.',
    '- Resolve names, nicknames, titles, pronouns, and indirect references from context instead of requiring literal name matches.',
    '- If two possible identities remain genuinely ambiguous, prefer the interpretation best supported by the immediate scene and earlier context; do not merge two characters into one.',
    '- Preserve explicit visual details from the conversation. Fixed anchor appearance is injected later by the plugin and should not be duplicated in your output.',
    '- If generate=false, scenes must be [].',
    '',
    'Available fixed-anchor names:',
    anchorLibrary,
    '',
    'Current character card:',
    charCard,
    '',
    'User persona:',
    persona,
    '',
    'Activated world info:',
    worldInfo,
    '',
    'Latest reply paragraphs:',
    numbered,
    '',
    'Earlier context for continuity:',
    conversation,
  ].join('\n');
}

function parseDirectorReply(raw, count, force, paragraphCount) {
  const tickFence = String.fromCharCode(96, 96, 96);
  let text = String(raw || '').trim();
  if (text.toLowerCase().startsWith(tickFence + 'json')) text = text.slice(7);
  else if (text.startsWith(tickFence)) text = text.slice(3);
  if (text.endsWith(tickFence)) text = text.slice(0, -3);
  text = text.trim();

  const match = text.match(/\{[\s\S]*\}/);
  let data;
  try {
    data = JSON.parse(match ? match[0] : text);
  } catch {
    if (!force) return { generate: false, reason: '导演判断无法解析', scenes: [] };
    data = { generate: true, reason: 'manual', scenes: [{ prompt: text, after_paragraph: paragraphCount }] };
  }

  const generate = force ? true : Boolean(data && data.generate);
  let scenes = Array.isArray(data && data.scenes) ? data.scenes : [];
  scenes = scenes.map((scene) => {
    if (typeof scene === 'string') {
      return { prompt: scene.trim(), afterParagraph: paragraphCount, characters: [] };
    }
    const prompt = String((scene && (scene.prompt || scene.scene)) || '').trim();
    const afterParagraph = clampInt(scene && (scene.after_paragraph ?? scene.afterParagraph), 1, Math.max(1, paragraphCount), paragraphCount);
    const orientationRaw = String((scene && scene.orientation) || '').trim().toLowerCase();
    const orientation = ['portrait','square','landscape'].includes(orientationRaw) ? orientationRaw : 'portrait';
    return { prompt, afterParagraph, orientation, characters: cleanSceneCharacters(scene && scene.characters) };
  }).filter((scene) => scene.prompt);

  if (generate && !scenes.length && data && typeof data.prompt === 'string') {
    scenes = [{ prompt: data.prompt.trim(), afterParagraph: paragraphCount, characters: cleanSceneCharacters(data.characters) }];
  }

  if (generate && scenes.length) scenes = scenes.slice(0, Math.max(1, count));

  return { generate: generate && scenes.length > 0, reason: String((data && data.reason) || ''), scenes };
}

const VISUAL_TAG_STOPWORDS = new Set([
  'masterpiece','best quality','very aesthetic','highres','ultra detailed','detailed',
  'newest','year 2025','year 2026','amazing quality','absurdres','safe','sfw','nsfw'
]);

const VISUAL_CANONICAL_RULES = [
  [/\b(?:embracing|embrace|cuddling|cuddle|hug|hugs)\b/g, 'hugging'],
  [/\b(?:kisses|kissed|deep kiss|french kiss|tongue kiss)\b/g, 'kissing'],
  [/\b(?:holding hands|hand holding|interlocked fingers)\b/g, 'holding hands'],
  [/\b(?:touching (?:her |his |their )?face|cupping (?:her |his |their )?face|caressing (?:her |his |their )?face)\b/g, 'touching face'],
  [/\b(?:looking at each other|eye contact|mutual gaze)\b/g, 'looking at each other'],
  [/\b(?:lying down|laying down|on bed|lying on bed)\b/g, 'lying'],
  [/\b(?:seated|sitting down)\b/g, 'sitting'],
  [/\b(?:standing up)\b/g, 'standing'],
  [/\b(?:close up|face focus|facial closeup)\b/g, 'close-up'],
  [/\b(?:upper-body|upper body shot|bust shot|half body)\b/g, 'upper body'],
  [/\b(?:wide angle|wide view|long shot)\b/g, 'wide shot'],
  [/\b(?:bed room|bed chamber)\b/g, 'bedroom'],
];

function canonicalVisualText(value) {
  let text = String(value || '')
    .toLowerCase()
    .replace(/\d+(?:\.\d+)?::/g, ' ')
    .replace(/::/g, ' ')
    .replace(/[_-]+/g, ' ')
    .replace(/[^a-z0-9,\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  for (const [pattern, replacement] of VISUAL_CANONICAL_RULES) {
    text = text.replace(pattern, replacement);
  }
  return text.replace(/\s+/g, ' ').trim();
}

function visualTagSet(scene) {
  const tags = canonicalVisualText(scene && scene.prompt)
    .split(',')
    .map((tag) => tag.trim())
    .filter((tag) => tag && tag.length > 1 && !VISUAL_TAG_STOPWORDS.has(tag));
  return new Set(tags);
}

function sceneCharacterSet(scene) {
  const characters = Array.isArray(scene && scene.characters) ? scene.characters : [];
  return new Set(characters
    .map((character) => canonicalVisualText((character && (character.anchor || character.name)) || ''))
    .filter(Boolean));
}

const VISUAL_FEATURES = {
  actions: [
    ['kissing', /\b(?:kiss|kissing)\b/],
    ['hugging', /\b(?:hugging|cuddle)\b/],
    ['holding hands', /\bholding hands\b/],
    ['touching face', /\btouching face\b/],
    ['looking at each other', /\blooking at each other\b/],
    ['sex', /\b(?:sex|penetration|penetrating|intercourse|vaginal|anal)\b/],
    ['oral', /\b(?:oral|fellatio|blowjob|cunnilingus)\b/],
    ['masturbation', /\b(?:masturbation|masturbating|handjob|fingering)\b/],
    ['sleeping', /\b(?:sleeping|asleep)\b/],
    ['eating', /\b(?:eating|feeding|drinking)\b/],
    ['fighting', /\b(?:fighting|punching|kicking|sword fight|combat)\b/],
    ['walking', /\bwalking\b/],
    ['running', /\brunning\b/],
    ['sitting', /\bsitting\b/],
    ['standing', /\bstanding\b/],
    ['lying', /\blying\b/],
  ],
  framing: [
    ['close-up', /\bclose-up\b/],
    ['upper body', /\bupper body\b/],
    ['cowboy shot', /\bcowboy shot\b/],
    ['full body', /\bfull body\b/],
    ['wide shot', /\bwide shot\b/],
    ['pov', /\bpov\b/],
    ['from behind', /\b(?:from behind|rear view)\b/],
    ['low angle', /\b(?:low angle|worm'?s eye)\b/],
    ['high angle', /\b(?:high angle|bird'?s eye)\b/],
    ['side view', /\b(?:side view|side angle|profile)\b/],
  ],
  setting: [
    ['bedroom', /\b(?:bedroom|bed|bedsheets)\b/],
    ['bathroom', /\b(?:bathroom|shower|bathtub)\b/],
    ['living room', /\b(?:living room|sofa|couch)\b/],
    ['kitchen', /\bkitchen\b/],
    ['classroom', /\bclassroom\b/],
    ['office', /\b(?:office|desk|workplace)\b/],
    ['cafe', /\b(?:cafe|coffee shop)\b/],
    ['restaurant', /\brestaurant\b/],
    ['street', /\b(?:street|sidewalk|alley|road)\b/],
    ['train', /\b(?:train|subway|railway|platform)\b/],
    ['car', /\b(?:car interior|inside car|vehicle interior)\b/],
    ['forest', /\b(?:forest|woods)\b/],
    ['beach', /\b(?:beach|seaside|shore)\b/],
    ['field', /\b(?:field|grassland|meadow)\b/],
    ['rooftop', /\brooftop\b/],
  ],
};

function sceneFeatureSet(scene, type) {
  const characterPrompts = Array.isArray(scene && scene.characters)
    ? scene.characters.map((character) => character && character.prompt).filter(Boolean).join(', ')
    : '';
  const text = canonicalVisualText(
    type === 'setting' || type === 'framing'
      ? (scene && scene.prompt)
      : [scene && scene.prompt, characterPrompts].filter(Boolean).join(', ')
  );
  const features = VISUAL_FEATURES[type] || [];
  return new Set(features.filter(([, pattern]) => pattern.test(text)).map(([name]) => name));
}

function setJaccard(left, right) {
  if (!left.size && !right.size) return 0;
  let intersection = 0;
  for (const value of left) if (right.has(value)) intersection += 1;
  return intersection / (left.size + right.size - intersection);
}

function setsOverlap(left, right) {
  if (!left.size || !right.size) return false;
  for (const value of left) if (right.has(value)) return true;
  return false;
}

function compareVisualScenes(leftScene, rightScene, sameMessage = false) {
  const leftCharacters = sceneCharacterSet(leftScene);
  const rightCharacters = sceneCharacterSet(rightScene);
  const characterScore = setJaccard(leftCharacters, rightCharacters);
  const sameCharacters = leftCharacters.size && rightCharacters.size
    ? characterScore >= 0.8
    : true;

  const leftActions = sceneFeatureSet(leftScene, 'actions');
  const rightActions = sceneFeatureSet(rightScene, 'actions');
  const leftFraming = sceneFeatureSet(leftScene, 'framing');
  const rightFraming = sceneFeatureSet(rightScene, 'framing');
  const leftSetting = sceneFeatureSet(leftScene, 'setting');
  const rightSetting = sceneFeatureSet(rightScene, 'setting');

  const actionOverlap = setsOverlap(leftActions, rightActions);
  const framingOverlap = setsOverlap(leftFraming, rightFraming);
  const settingOverlap = setsOverlap(leftSetting, rightSetting);
  const lexicalScore = setJaccard(visualTagSet(leftScene), visualTagSet(rightScene));
  const sameParagraph = sameMessage
    && Number(leftScene && leftScene.afterParagraph) === Number(rightScene && rightScene.afterParagraph);

  let duplicate = false;
  const reasons = [];

  if (sameCharacters && lexicalScore >= 0.62) {
    duplicate = true;
    reasons.push('scene tags overlap ' + lexicalScore.toFixed(2));
  }
  if (sameCharacters && actionOverlap && framingOverlap && settingOverlap) {
    duplicate = true;
    reasons.push('same characters/action/framing/setting');
  }
  if (sameCharacters && actionOverlap && lexicalScore >= 0.42 && sameParagraph) {
    duplicate = true;
    reasons.push('same paragraph/action with similar tags');
  }
  if (sameCharacters && actionOverlap && framingOverlap && lexicalScore >= 0.36) {
    duplicate = true;
    reasons.push('same action/framing with similar tags');
  }

  return { duplicate, reasons, lexicalScore };
}

function recentCycleAcceptedScenes(messageId) {
  const context = getContext();
  const chat = (context && context.chat) || [];
  const needed = clampInt(settings().cycleSlotsUsed, 0, 12, 0);
  if (!needed) return [];

  const found = [];
  for (let id = Number(messageId) - 1; id >= 0 && found.length < needed; id--) {
    const message = chat[id];
    if (!message || message.is_user || message.is_system || !message.extra) continue;

    const slots = Array.isArray(message.extra.isolde_pending_scenes)
      ? message.extra.isolde_pending_scenes
      : [];
    for (let index = slots.length - 1; index >= 0 && found.length < needed; index--) {
      const item = slots[index];
      if (!item || !item.prompt) continue;
      found.push({
        messageId: id,
        scene: {
          prompt: String(item.prompt || ''),
          afterParagraph: Number(item.afterParagraph) || 0,
          characters: cleanSceneCharacters(item.characters),
        },
      });
    }

    const media = Array.isArray(message.extra.media) ? message.extra.media : [];
    for (let index = media.length - 1; index >= 0 && found.length < needed; index--) {
      const item = media[index];
      if (!item || item.source !== 'Isolde.nai' || !item.isolde_scene_prompt) continue;
      found.push({
        messageId: id,
        scene: {
          prompt: String(item.isolde_scene_prompt || ''),
          afterParagraph: Number(item.isolde_after_paragraph) || 0,
          characters: cleanSceneCharacters(item.isolde_characters),
        },
      });
    }
  }
  return found;
}

function acceptDistinctScenes(candidates, acceptedRefs, messageId) {
  const accepted = [];
  const rejected = [];
  for (const scene of Array.isArray(candidates) ? candidates : []) {
    let duplicateOf = null;
    for (const ref of [...acceptedRefs, ...accepted.map((item) => ({ messageId, scene: item }))]) {
      const result = compareVisualScenes(scene, ref.scene, Number(ref.messageId) === Number(messageId));
      if (result.duplicate) {
        duplicateOf = { ref, result };
        break;
      }
    }
    if (duplicateOf) rejected.push({ scene, duplicateOf });
    else accepted.push(scene);
  }
  return { accepted, rejected };
}

function directorSceneSummary(ref, index) {
  const scene = ref && ref.scene ? ref.scene : ref;
  const names = [...sceneCharacterSet(scene)].join(' + ');
  const prompt = String((scene && scene.prompt) || '').replace(/\s+/g, ' ').trim().slice(0, 320);
  return (index + 1) + '. ' + (names ? '[' + names + '] ' : '') + prompt;
}

function repairDirectorPrompt(messageId, count, anchorEntries, acceptedRefs, rejectedScenes, paragraphCount, extraInstruction = '') {
  const paragraphs = latestParagraphs(messageId);
  const compactReply = paragraphs
    .map((paragraph, index) => 'P' + (index + 1) + ': ' + String(paragraph || '').replace(/\s+/g, ' ').trim().slice(0, 220))
    .join('\n')
    .slice(0, 9000);
  const accepted = acceptedRefs.map(directorSceneSummary).join('\n');
  const rejected = (Array.isArray(rejectedScenes) ? rejectedScenes : [])
    .map((scene, index) => directorSceneSummary(scene, index))
    .join('\n');

  return [
    'You are repairing missing visual scene slots for an ongoing roleplay illustration pass.',
    'The full director pass already ran. Do not re-read or reconstruct the entire conversation. Use only the compact latest reply and scene summaries below.',
    '',
    'Return JSON only with this exact structure:',
    '{"generate":true,"reason":"repair","scenes":[{"prompt":"base NovelAI scene tags","after_paragraph":1,"orientation":"portrait","characters":[{"name":"stable story name","anchor":"exact library name or empty","appearance":"fixed appearance tags only when anchor is empty","prompt":"scene-specific NovelAI tags","is_main_character":true}]}]}',
    '',
    'Return exactly ' + count + ' replacement scene object' + (count === 1 ? '' : 's') + '.',
    '- after_paragraph is 1-based and must point to the paragraph depicted.',
    '- Write concise comma-separated English NovelAI visual tags.',
    '- Keep scene prompt focused on environment, composition, camera, lighting, atmosphere, and shared relations.',
    '- Keep character prompt focused on current clothing, expression, pose, action, and props.',
    '- Reuse exact anchor names when a matching fixed-anchor name is available.',
    '- For a missing named principal character, keep fixed physical traits in appearance and set is_main_character=true only when the compact reply clearly supports both identity and appearance. One-off or generic NPCs must use is_main_character=false.',
    '- Every replacement must differ materially from accepted scenes in at least two of: main action, framing/camera, staging/body position, setting.',
    '- Do not merely swap synonyms.',
    '',
    'Available fixed-anchor names:',
    formatAnchorLibrary(anchorEntries),
    '',
    'Rejected or missing source candidates:',
    rejected || '(none)',
    '',
    'Already accepted scenes to avoid:',
    accepted || '(none)',
    '',
    'Compact latest reply:',
    compactReply || '(empty)',
    '',
    extraInstruction || '',
  ].join('\n');
}

function normalizeSecondaryApiBase(value) {
  let url = String(value || '').trim().replace(/\/+$/, '');
  url = url.replace(/\/chat\/completions$/i, '');
  return url;
}

async function secretStateSnapshot() {
  const response = await fetch('/api/secrets/read', {
    method: 'POST',
    headers: getRequestHeaders({ omitContentType: true }),
  });
  if (!response.ok) throw new Error('无法读取酒馆密钥状态');
  return await response.json();
}

async function secretMutation(path, body) {
  const response = await fetch('/api/secrets/' + path, {
    method: 'POST',
    headers: getRequestHeaders(),
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error('酒馆密钥保存失败');
  if (response.status === 204) return null;
  return await response.json().catch(() => null);
}

async function saveSecondaryApiKey(value) {
  const s = settings();
  const keyType = 'api_key_custom';
  const oldSecondaryId = String(s.tagSecondarySecretId || '');
  const before = await secretStateSnapshot();
  const customSecrets = Array.isArray(before?.[keyType]) ? before[keyType] : [];
  const activeBefore = customSecrets.find((item) => item?.active)?.id || '';

  const created = await secretMutation('write', {
    key: keyType,
    value,
    label: 'Isolde.nai TAG 副 API',
  });
  const newId = String(created?.id || '');
  if (!newId) throw new Error('副 API Key 没有保存成功');

  try {
    if (activeBefore && activeBefore !== oldSecondaryId && activeBefore !== newId) {
      await secretMutation('rotate', { key: keyType, id: activeBefore });
    }
    if (oldSecondaryId && oldSecondaryId !== newId) {
      await secretMutation('delete', { key: keyType, id: oldSecondaryId });
    }
  } catch (error) {
    console.warn('[Isolde.nai] secondary secret cleanup failed', error);
  }

  s.tagSecondarySecretId = newId;
  save();
  return newId;
}

async function fetchSecondaryApiModels() {
  const s = settings();
  const customUrl = normalizeSecondaryApiBase(s.tagSecondaryUrl);
  const secretId = String(s.tagSecondarySecretId || '').trim();
  if (!customUrl) throw new Error('先填写副 API URL');
  if (!secretId) throw new Error('先保存副 API Key');

  let parsedUrl;
  try {
    parsedUrl = new URL(customUrl);
  } catch {
    throw new Error('副 API URL 格式不正确');
  }
  if (!/^https?:$/.test(parsedUrl.protocol)) throw new Error('副 API URL 只支持 http / https');

  const response = await fetch('/api/backends/chat-completions/status', {
    method: 'POST',
    headers: getRequestHeaders(),
    body: JSON.stringify({
      chat_completion_source: 'custom',
      custom_url: customUrl,
      secret_id: secretId,
    }),
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok || payload?.error === true) {
    throw new Error('这个副 API 没有返回可用的模型列表');
  }

  const rows = Array.isArray(payload?.data)
    ? payload.data
    : Array.isArray(payload?.models)
      ? payload.models
      : Array.isArray(payload)
        ? payload
        : [];
  const models = [...new Set(rows
    .map((item) => typeof item === 'string' ? item : (item?.id || item?.name || ''))
    .map((item) => String(item || '').trim())
    .filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));

  if (!models.length) throw new Error('没有拉到模型，可直接手填模型 ID');
  return models;
}

function textFromSecondaryContent(value) {
  if (typeof value === 'string') return value.trim();
  if (Array.isArray(value)) {
    return value
      .map((part) => textFromSecondaryContent(part))
      .filter(Boolean)
      .join('\n')
      .trim();
  }
  if (!value || typeof value !== 'object') return '';

  for (const field of ['text', 'output_text', 'value']) {
    const text = textFromSecondaryContent(value[field]);
    if (text) return text;
  }
  if ('content' in value) {
    const text = textFromSecondaryContent(value.content);
    if (text) return text;
  }
  return '';
}

function extractSecondaryApiText(response) {
  if (!response) return { text: '', source: '' };

  const choice = Array.isArray(response.choices)
    ? (response.choices.find((item) => item && (item.index === 0 || item.index === undefined)) || response.choices[0])
    : null;

  // Final answer always wins. Keep the list deliberately small: standard
  // OpenAI-compatible shapes plus the common Responses-style output_text.
  const finalCandidates = [
    ['choices[0].message.content', choice?.message?.content],
    ['choices[0].message.text', choice?.message?.text],
    ['choices[0].text', choice?.text],
    ['output_text', response.output_text],
    ['message.content', response.message?.content],
    ['message.text', response.message?.text],
    ['content', response.content],
    ['text', response.text],
  ];
  for (const [source, value] of finalCandidates) {
    const text = textFromSecondaryContent(value);
    if (text) return { text, source };
  }

  const outputs = Array.isArray(response.output) ? response.output : [];
  for (let index = 0; index < outputs.length; index++) {
    const text = textFromSecondaryContent(outputs[index]?.content ?? outputs[index]?.output_text ?? outputs[index]?.text);
    if (text) return { text, source: 'output[' + index + ']' };
  }

  // Some reasoning models / relays return an empty final answer but put the
  // usable JSON in reasoning fields. Only touch these after every final-answer
  // shape above is empty.
  const reasoningCandidates = [
    ['choices[0].message.reasoning_content', choice?.message?.reasoning_content],
    ['choices[0].message.reasoning', choice?.message?.reasoning],
    ['choices[0].message.thinking', choice?.message?.thinking],
    ['message.reasoning_content', response.message?.reasoning_content],
    ['message.reasoning', response.message?.reasoning],
    ['reasoning_content', response.reasoning_content],
    ['reasoning', response.reasoning],
    ['thinking', response.thinking],
  ];
  for (const [source, value] of reasoningCandidates) {
    const text = textFromSecondaryContent(value);
    if (text) return { text, source };
  }

  return { text: '', source: '' };
}

function describeSecondaryApiResponse(response) {
  if (!response || typeof response !== 'object') return String(typeof response || 'unknown');
  const topKeys = Object.keys(response).slice(0, 8);
  const choice = Array.isArray(response.choices) ? response.choices[0] : null;
  const choiceKeys = choice && typeof choice === 'object' ? Object.keys(choice).slice(0, 6) : [];
  const parts = [];
  if (topKeys.length) parts.push('字段: ' + topKeys.join(','));
  if (choiceKeys.length) parts.push('choice: ' + choiceKeys.join(','));
  return parts.join('；');
}

async function generateDirectorText(quietPrompt, sceneCount = 1) {
  const s = settings();
  if (!s.tagUseSecondaryApi) {
    return await generateQuietPrompt({ quietPrompt });
  }

  const customUrl = normalizeSecondaryApiBase(s.tagSecondaryUrl);
  const model = String(s.tagSecondaryModel || '').trim();
  const secretId = String(s.tagSecondarySecretId || '').trim();
  if (!customUrl) throw new Error('已启用 TAG 副 API，但还没有填写 URL');
  if (!model) throw new Error('已启用 TAG 副 API，但还没有填写模型');
  if (!secretId) throw new Error('已启用 TAG 副 API，但还没有保存 API Key');

  let parsedUrl;
  try {
    parsedUrl = new URL(customUrl);
  } catch {
    throw new Error('TAG 副 API URL 格式不正确');
  }
  if (!/^https?:$/.test(parsedUrl.protocol)) throw new Error('TAG 副 API URL 只支持 http / https');

  const context = getContext();
  if (!context?.ChatCompletionService?.processRequest) {
    throw new Error('当前酒馆版本不支持独立 TAG API 请求');
  }

  const useStream = s.tagSecondaryStream !== false;
  const response = await context.ChatCompletionService.processRequest({
    stream: useStream,
    messages: [{ role: 'user', content: quietPrompt }],
    model,
    chat_completion_source: 'custom',
    custom_url: customUrl,
    secret_id: secretId,
    tool_choice: 'none',
    presence_penalty: 0,
    frequency_penalty: 0
  }, {}, false);

  if (useStream) {
    if (typeof response !== 'function') {
      throw new Error('TAG 副 API 流式响应格式异常');
    }
    let streamedText = '';
    let streamedReasoning = '';
    for await (const chunk of response()) {
      const text = String(chunk?.text || '').trim();
      if (text) streamedText = text;
      const reasoning = String(chunk?.state?.reasoning || '').trim();
      if (reasoning) streamedReasoning = reasoning;
    }
    const finalText = streamedText.trim() || streamedReasoning.trim();
    if (!finalText) throw new Error('TAG 副 API 流式返回了空内容');
    if (!streamedText && streamedReasoning) {
      console.warn('[Isolde.nai] secondary TAG stream used reasoning fallback');
    }
    return finalText;
  }

  const extracted = extractSecondaryApiText(response);
  if (!extracted.text) {
    const finishReason = String(response?.choices?.[0]?.finish_reason || response?.finish_reason || '').trim();
    const details = [];
    if (finishReason) details.push('finish_reason: ' + finishReason);
    const shape = describeSecondaryApiResponse(response);
    if (shape) details.push(shape);
    throw new Error('TAG 副 API 返回了空内容' + (details.length ? '（' + details.join('；') + '）' : ''));
  }
  if (/reasoning|thinking/.test(extracted.source)) {
    console.warn('[Isolde.nai] secondary TAG API used reasoning fallback:', extracted.source);
  }
  return extracted.text;
}

async function planScenes(messageId, force, maxScenes = 1, onAccepted = null) {
  setState('judging', force ? '正在补齐本周期配额…' : '正在判断这一幕…');
  let anchorEntries = [];
  try {
    const catalog = await bridgeRequest('getAnchors', {}, 60000);
    anchorEntries = Array.isArray(catalog && catalog.anchors) ? catalog.anchors : [];
  } catch (error) {
    console.warn('[Isolde.nai] character anchor catalog unavailable', error);
  }

  const [worldInfo] = await Promise.all([currentWorldInfo(messageId)]);
  const sourceContext = {
    charCard: currentCharacterCards(messageId),
    persona: currentPersona(),
    worldInfo,
  };
  const paragraphCount = latestParagraphs(messageId).length;
  const priorScenes = recentCycleAcceptedScenes(messageId);

  const ask = async (count, mustFill) => {
    const quietPrompt = directorPrompt(messageId, mustFill, anchorEntries, sourceContext, count);
    const raw = await generateDirectorText(quietPrompt, count);
    return parseDirectorReply(raw, count, mustFill, paragraphCount);
  };

  const askRepair = async (count, acceptedRefs, rejectedScenes, extraInstruction = '') => {
    const quietPrompt = repairDirectorPrompt(
      messageId,
      count,
      anchorEntries,
      acceptedRefs,
      rejectedScenes,
      paragraphCount,
      extraInstruction,
    );
    const raw = await generateDirectorText(quietPrompt, count);
    return parseDirectorReply(raw, count, true, paragraphCount);
  };

  const commitAccepted = async (batch) => {
    const clean = Array.isArray(batch) ? batch.filter((scene) => scene && scene.prompt) : [];
    if (!clean.length) return;
    await persistNewNamedMainAnchors(clean, anchorEntries);
    if (typeof onAccepted !== 'function') return;
    await onAccepted(clean);
  };

  const first = await ask(maxScenes, force);
  if (!first.generate) return first;

  const targetCount = force
    ? maxScenes
    : Math.min(maxScenes, Math.max(1, first.scenes.length));

  let check = acceptDistinctScenes(first.scenes.slice(0, targetCount), priorScenes, messageId);
  const scenes = [...check.accepted];
  let rejectedScenes = check.rejected.map((item) => item.scene);
  let repairError = '';

  if (check.rejected.length) {
    console.info('[Isolde.nai] duplicate scene candidates rejected', check.rejected.map((item) => ({
      prompt: item.scene.prompt,
      reasons: item.duplicateOf.result.reasons,
    })));
  }

  // Persist valid first-pass slots immediately. Slow repair calls must never
  // erase already accepted placeholders.
  await commitAccepted(check.accepted);

  // Use a compact repair prompt instead of resending the full director context.
  for (let attempt = 0; attempt < 2 && scenes.length < targetCount; attempt++) {
    const missing = targetCount - scenes.length;
    const acceptedRefs = [
      ...priorScenes,
      ...scenes.map((scene) => ({ messageId, scene })),
    ];

    let repair;
    try {
      repair = await askRepair(
        missing,
        acceptedRefs,
        rejectedScenes,
        'Fill only the missing slots. Keep the response compact.',
      );
    } catch (error) {
      repairError = (error && error.message) || 'replacement request failed';
      console.warn('[Isolde.nai] compact scene repair failed; keeping accepted slots', error);
      break;
    }

    check = acceptDistinctScenes(repair.scenes.slice(0, missing), acceptedRefs, messageId);
    rejectedScenes = check.rejected.map((item) => item.scene);
    if (check.accepted.length) {
      scenes.push(...check.accepted);
      await commitAccepted(check.accepted);
    }
    if (check.rejected.length) {
      console.info('[Isolde.nai] duplicate replacement scenes rejected', check.rejected.map((item) => ({
        prompt: item.scene.prompt,
        reasons: item.duplicateOf.result.reasons,
      })));
    }
  }

  // Hard quota still tries a couple of one-slot repairs, but a failed repair
  // leaves quota debt for the next assistant turn instead of rolling back slots.
  if (force) {
    for (let attempt = 0; attempt < 2 && scenes.length < targetCount; attempt++) {
      const acceptedRefs = [
        ...priorScenes,
        ...scenes.map((scene) => ({ messageId, scene })),
      ];

      let one;
      try {
        one = await askRepair(
          1,
          acceptedRefs,
          rejectedScenes,
          'Return one clearly different replacement scene for one remaining hard-quota slot.',
        );
      } catch (error) {
        repairError = (error && error.message) || 'single-slot repair failed';
        console.warn('[Isolde.nai] single-slot repair failed; quota debt retained', error);
        break;
      }

      const oneCheck = acceptDistinctScenes(one.scenes.slice(0, 1), acceptedRefs, messageId);
      rejectedScenes = oneCheck.rejected.map((item) => item.scene);
      if (oneCheck.accepted[0]) {
        scenes.push(oneCheck.accepted[0]);
        await commitAccepted(oneCheck.accepted);
      } else {
        repairError = '导演反复给出重复场景';
        break;
      }
    }
  }

  if (!scenes.length) {
    return {
      generate: false,
      reason: repairError || '候选场景与本周期已有画面重复，已过滤',
      scenes: [],
      partial: false,
      targetCount,
      missingCount: targetCount,
    };
  }

  const missingCount = Math.max(0, targetCount - scenes.length);
  return {
    generate: true,
    reason: first.reason || (missingCount ? 'partial' : (check.rejected.length ? 'deduplicated' : '')),
    scenes: scenes.slice(0, targetCount),
    partial: missingCount > 0,
    targetCount,
    missingCount,
    repairError,
  };
}

function bridgeRequest(type, payload = {}, timeout = 600000) {
  return new Promise(async (resolve, reject) => {
    await iframeLoaded;
    const requestId = 'isolde-' + Date.now() + '-' + Math.random().toString(36).slice(2);
    const timer = setTimeout(() => {
      pendingBridge.delete(requestId);
      reject(new Error('Isolde.nai 工作台响应超时'));
    }, timeout);

    pendingBridge.set(requestId, {
      resolve: (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      reject: (error) => {
        clearTimeout(timer);
        reject(error);
      },
    });

    if (!iframe.contentWindow) {
      pendingBridge.delete(requestId);
      clearTimeout(timer);
      reject(new Error('Isolde.nai 工作台没有加载'));
      return;
    }

    iframe.contentWindow.postMessage({
      source: 'isolde-nai-st',
      type,
      requestId,
      ...payload,
    }, window.location.origin);
  });
}

window.addEventListener('message', (event) => {
  if (!iframe || event.source !== iframe.contentWindow || event.origin !== window.location.origin) return;
  const data = event.data;
  if (!data || data.source !== 'isolde-nai-web' || !data.requestId) return;

  if (data.type === 'hostDownload') {
    void (async () => {
      try {
        const bytes = data.bytes;
        if (!(bytes instanceof ArrayBuffer)) throw new Error('没有收到可下载的文件数据');
        const mimeType = String(data.mimeType || 'application/octet-stream');
        const fileName = String(data.fileName || 'isolde-download').trim() || 'isolde-download';
        const blob = new Blob([bytes], { type: mimeType });
        const result = await Promise.resolve(download(blob, fileName, mimeType));
        event.source?.postMessage({
          source: 'isolde-nai-st',
          type: 'hostDownloadResult',
          requestId: data.requestId,
          ok: true,
          delivered: result?.delivered !== false,
        }, event.origin);
      } catch (error) {
        console.error('[Isolde.nai] host download failed', error);
        event.source?.postMessage({
          source: 'isolde-nai-st',
          type: 'hostDownloadResult',
          requestId: data.requestId,
          ok: false,
          error: error?.message || String(error),
        }, event.origin);
      }
    })();
    return;
  }

  const pending = pendingBridge.get(data.requestId);
  if (!pending) return;
  pendingBridge.delete(data.requestId);
  if (data.ok === false) pending.reject(new Error(data.error || 'Isolde.nai 生成失败'));
  else pending.resolve(data);
});

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error || new Error('图片读取失败'));
    reader.onload = () => {
      const value = String(reader.result || '');
      resolve(value.includes(',') ? value.slice(value.indexOf(',') + 1) : value);
    };
    reader.readAsDataURL(blob);
  });
}

async function attachResults(results, messageId, scenePlans = []) {
  const context = getContext();
  const message = context && context.chat && context.chat[Number(messageId)];
  if (!message) throw new Error('找不到触发绘图的聊天消息');

  if (!message.extra || typeof message.extra !== 'object') message.extra = {};
  if (!Array.isArray(message.extra.media)) message.extra.media = [];
  message.extra.media_display = MEDIA_DISPLAY.LIST;
  message.extra.inline_image = true;

  const paragraphs = latestParagraphs(messageId);

  for (let index = 0; index < results.length; index++) {
    const result = results[index];
    if (!result || !(result.blob instanceof Blob)) continue;

    const plan = scenePlans[index] || {};
    const afterParagraph = clampInt(plan.afterParagraph, 1, Math.max(1, paragraphs.length), paragraphs.length || 1);
    const anchorText = String(paragraphs[afterParagraph - 1] || '').replace(/\s+/g, ' ').trim().slice(0, 120);

    const base64 = await blobToBase64(result.blob);
    const fileName = 'isolde_' + Date.now() + '_' + (index + 1);
    const imagePath = await saveBase64AsFile(base64, 'Isolde.nai', fileName, 'png');

    message.extra.media.push({
      url: imagePath,
      title: result.scenePrompt || plan.prompt || result.prompt || 'Isolde.nai',
      type: MEDIA_TYPE.IMAGE,
      source: 'Isolde.nai',
      width: Number(result.width) || undefined,
      height: Number(result.height) || undefined,
      isolde_scene_prompt: result.scenePrompt || plan.prompt || '',
      isolde_prompt: result.prompt || '',
      isolde_negative: result.negative || '',
      isolde_seed: result.seed === undefined || result.seed === null ? '' : String(result.seed),
      isolde_gallery_id: result.galleryId === undefined || result.galleryId === null ? '' : String(result.galleryId),
      isolde_characters: cleanSceneCharacters(result.characters || plan.characters),
      isolde_after_paragraph: afterParagraph,
      isolde_anchor_text: anchorText,
    });
  }

  if (!message.extra.media.length) throw new Error('没有收到可插入聊天的图片');

  const jq = globalThis.jQuery || globalThis.$;
  const element = jq ? jq('#chat .mes[mesid="' + messageId + '"]') : null;
  if (element && element.length) {
    appendMediaToMessage(message, element, SCROLL_BEHAVIOR.KEEP);
    queueDecorate(messageId);
  }
  if (context.saveChat) await context.saveChat();
}


const decorateRetryTimers = new Map();

function queueDecorate(messageId) {
  const key = String(messageId);
  const previous = decorateRetryTimers.get(key);
  if (previous) previous.forEach((timer) => clearTimeout(timer));

  const timers = [];
  const run = () => {
    try {
      decorateMessageMedia(messageId);
    } catch (error) {
      console.warn('[Isolde.nai] inline media decoration retry failed', error);
    }
  };

  requestAnimationFrame(run);
  [80, 180, 360, 700, 1200].forEach((delay, index, all) => {
    const timer = setTimeout(() => {
      run();
      if (index === all.length - 1) decorateRetryTimers.delete(key);
    }, delay);
    timers.push(timer);
  });
  decorateRetryTimers.set(key, timers);
}

function normalizeAnchorText(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function findParagraphTarget(textRoot, media) {
  const blocks = Array.from(textRoot.children).filter((element) =>
    !element.classList.contains('isolde-inline-media-slot')
    && !element.classList.contains('isolde-pending-slot')
  );
  if (!blocks.length) return textRoot;

  const anchor = normalizeAnchorText(media.isolde_anchor_text);
  if (anchor) {
    const shortAnchor = anchor.slice(0, 72);
    const match = blocks.find((element) => normalizeAnchorText(element.textContent).includes(shortAnchor));
    if (match) return match;
  }

  const paragraph = clampInt(media.isolde_after_paragraph, 1, blocks.length, blocks.length);
  return blocks[Math.max(0, paragraph - 1)] || blocks[blocks.length - 1];
}


function pendingScenesFor(message) {
  return message && message.extra && Array.isArray(message.extra.isolde_pending_scenes)
    ? message.extra.isolde_pending_scenes
    : [];
}

async function addPendingScenes(messageId, scenes) {
  const context = getContext();
  const message = context && context.chat && context.chat[Number(messageId)];
  if (!message) throw new Error('找不到触发绘图的聊天消息');
  if (!message.extra || typeof message.extra !== 'object') message.extra = {};
  if (!Array.isArray(message.extra.isolde_pending_scenes)) message.extra.isolde_pending_scenes = [];

  const paragraphs = latestParagraphs(messageId);
  const stamp = Date.now();
  const added = [];

  scenes.forEach((scene, index) => {
    const afterParagraph = clampInt(scene.afterParagraph, 1, Math.max(1, paragraphs.length), paragraphs.length || 1);
    const anchorText = String(paragraphs[afterParagraph - 1] || '').replace(/\s+/g, ' ').trim().slice(0, 120);
    const s = settings();
    const resolvedSize = s.mode === 'smart'
      ? resolveSmartSize(s.smartSize, scene.orientation)
      : resolveFixedSize(s.fixedSize);
    const pending = {
      id: 'isolde-pending-' + stamp + '-' + index + '-' + Math.random().toString(36).slice(2, 7),
      prompt: String(scene.prompt || '').trim(),
      characters: cleanSceneCharacters(scene.characters),
      afterParagraph,
      anchorText,
      width: resolvedSize.width,
      height: resolvedSize.height,
      orientation: resolvedSize.orientation,
      sizeTier: s.mode === 'smart' ? s.smartSize : '',
      image: null,
      history: [],
    };
    if (pending.prompt) {
      message.extra.isolde_pending_scenes.push(pending);
      added.push(pending);
    }
  });

  if (context.saveChat) await context.saveChat();
  queueDecorate(messageId);
  return added;
}

async function skipPendingScene(messageId, pendingId) {
  const context = getContext();
  const message = context && context.chat && context.chat[Number(messageId)];
  const pending = pendingScenesFor(message);
  const index = pending.findIndex((item) => item && item.id === pendingId);
  if (index < 0) return;
  if (pending[index]?.image?.url) return;

  pending.splice(index, 1);
  if (!pending.length && message && message.extra) delete message.extra.isolde_pending_scenes;
  if (context.saveChat) await context.saveChat();
  queueDecorate(messageId);
}

function sceneImageRecord(result, imagePath, item) {
  return {
    url: imagePath,
    title: result.scenePrompt || item.prompt || result.prompt || 'Isolde.nai',
    width: Number(result.width) || Number(item.width) || undefined,
    height: Number(result.height) || Number(item.height) || undefined,
    isolde_scene_prompt: result.scenePrompt || item.prompt || '',
    isolde_prompt: result.prompt || '',
    isolde_negative: result.negative || '',
    isolde_seed: result.seed === undefined || result.seed === null ? '' : String(result.seed),
    isolde_gallery_id: result.galleryId === undefined || result.galleryId === null ? '' : String(result.galleryId),
    isolde_characters: cleanSceneCharacters(result.characters || item.characters),
  };
}

async function persistSceneSlot(messageId, message) {
  const context = getContext();
  if (context?.saveChat) await context.saveChat();
  queueDecorate(messageId);
}

async function generatePendingScene(messageId, pendingId, ...buttons) {
  if (running) {
    toast('上一张还在生成。', 'warning');
    return;
  }

  const context = getContext();
  const message = context && context.chat && context.chat[Number(messageId)];
  const pending = pendingScenesFor(message);
  const item = pending.find((scene) => scene && scene.id === pendingId);
  if (!item) {
    toast('这个生图点已经不在这里了。', 'warning');
    queueDecorate(messageId);
    return;
  }

  if (item.image?.url) {
    await rerollPendingScene(messageId, pendingId, false, ...buttons);
    return;
  }

  running = true;
  buttons.forEach((button) => { if (button) button.disabled = true; });
  setState('generating', '正在生成这一个生图点…');

  try {
    const response = await bridgeRequest('generate', {
      scenePlans: [{
        prompt: item.prompt,
        characters: cleanSceneCharacters(item.characters),
        width: Number(item.width) || undefined,
        height: Number(item.height) || undefined,
      }],
    });
    const result = response && Array.isArray(response.results) ? response.results[0] : null;
    if (!result || !(result.blob instanceof Blob)) throw new Error('没有收到图片');

    const base64 = await blobToBase64(result.blob);
    const imagePath = await saveBase64AsFile(base64, 'Isolde.nai', 'isolde_' + Date.now(), 'png');
    item.image = sceneImageRecord(result, imagePath, item);
    if (!Array.isArray(item.history)) item.history = [];
    await persistSceneSlot(messageId, message);

    setState('success', '图片已放进这个生图框');
    setTimeout(() => setState('idle', '待机'), 1600);
  } catch (error) {
    console.error('[Isolde.nai] scene slot generation failed', error);
    setState('error', (error && error.message) || '生成失败');
    toast((error && error.message) || '生成失败，这个生图框会保留。', 'error');
  } finally {
    running = false;
    buttons.forEach((button) => { if (button) button.disabled = false; });
  }
}

function beginTemporaryRerollPreview(buttons,blob){
  if(!(blob instanceof Blob))return null;
  const button=(Array.isArray(buttons)?buttons:[]).find(Boolean);
  const container=button?.closest?.('.isolde-slot-image-wrap,.isolde-inline-image,.mes_img_container');
  const image=container?.querySelector?.('img');
  if(!image)return null;
  const link=image.closest?.('a');
  const previousSrc=image.getAttribute('src')||image.src||'';
  const previousHref=link?.getAttribute?.('href')||'';
  const objectUrl=URL.createObjectURL(blob);
  image.src=objectUrl;
  if(link)link.href=objectUrl;
  let finished=false;
  const releaseNow=()=>{
    if(finished)return;
    finished=true;
    URL.revokeObjectURL(objectUrl);
  };
  return {
    commit(){
      if(finished)return;
      finished=true;
      setTimeout(()=>URL.revokeObjectURL(objectUrl),3000);
    },
    rollback(){
      if(previousSrc)image.src=previousSrc;
      if(link){
        if(previousHref)link.href=previousHref;
        else link.removeAttribute('href');
      }
      releaseNow();
    }
  };
}

function randomSeedDifferentFrom(currentSeed='') {
  const maxExclusive = 4294967296;
  const current = Number(String(currentSeed ?? '').trim());
  let next = Math.floor(Math.random() * maxExclusive);
  if (Number.isFinite(current) && next === current) next = (next + 1) % maxExclusive;
  return String(next);
}

async function rerollPendingScene(messageId, pendingId, keepSeed, ...buttons) {
  if (running) {
    toast('上一张还在生成。', 'warning');
    return;
  }

  const context = getContext();
  const message = context && context.chat && context.chat[Number(messageId)];
  const item = pendingScenesFor(message).find((scene) => scene && scene.id === pendingId);
  const currentImage = item?.image;
  if (!item || !currentImage?.url) {
    toast('这个生图框里还没有图片。', 'warning');
    return;
  }

  running = true;
  buttons.forEach((button) => { if (button) button.disabled = true; });
  setState('generating', keepSeed ? '正在同 seed 重绘…' : '正在重 Roll…');

  let temporaryPreview=null;
  try {
    const seeds = keepSeed && currentImage.isolde_seed
      ? [String(currentImage.isolde_seed)]
      : [randomSeedDifferentFrom(currentImage.isolde_seed)];
    const response = await bridgeRequest('generate', {
      scenePlans: [{
        prompt: item.prompt,
        characters: cleanSceneCharacters(currentImage.isolde_characters || item.characters),
        width: Number(item.width) || Number(currentImage.width) || undefined,
        height: Number(item.height) || Number(currentImage.height) || undefined,
      }],
      seeds,
      sizeOverrides: [{
        width: Number(item.width) || Number(currentImage.width) || undefined,
        height: Number(item.height) || Number(currentImage.height) || undefined,
      }],
    });
    const result = response && Array.isArray(response.results) ? response.results[0] : null;
    if (!result || !(result.blob instanceof Blob)) throw new Error('重绘没有返回图片');

    temporaryPreview=beginTemporaryRerollPreview(buttons,result.blob);
    setState('generating','图片已返回 · 正在保存到酒馆…');

    const base64 = await blobToBase64(result.blob);
    const imagePath = await saveBase64AsFile(base64, 'Isolde.nai', 'isolde_reroll_' + Date.now(), 'png');
    if (!Array.isArray(item.history)) item.history = [];
    item.history.push({ ...currentImage });
    item.image = sceneImageRecord(result, imagePath, item);
    await persistSceneSlot(messageId, message);
    temporaryPreview?.commit();
    temporaryPreview=null;

    setState('success', keepSeed ? '同 seed 已在原框替换' : '重 Roll 已在原框替换');
    setTimeout(() => setState('idle', '待机'), 1600);
  } catch (error) {
    temporaryPreview?.rollback();
    temporaryPreview=null;
    console.error('[Isolde.nai] scene slot reroll failed', error);
    setState('error', (error && error.message) || '重绘失败');
    toast((error && error.message) || '重绘失败', 'error');
  } finally {
    running = false;
    buttons.forEach((button) => { if (button) button.disabled = false; });
  }
}

async function deleteStoredImageVersion(version, fallbackScene='', label='image version') {
  if(!version)return;
  if(version.url){
    try{await deleteMediaFromServer(version.url,true);}catch(error){
      console.warn('[Isolde.nai] '+label+' file deletion failed',error);
    }
  }
  try{
    await bridgeRequest('deleteGallery',{
      galleryId:version.isolde_gallery_id||'',
      seed:version.isolde_seed||'',
      scenePrompt:version.isolde_scene_prompt||version.title||fallbackScene||'',
    },60000);
  }catch(error){
    console.warn('[Isolde.nai] '+label+' gallery deletion failed',error);
  }
}

async function deletePendingSceneImage(messageId, pendingId, targetUrl='', ...buttons) {
  if(running)return;
  const context=getContext();
  const message=context&&context.chat&&context.chat[Number(messageId)];
  const item=pendingScenesFor(message).find(scene=>scene&&scene.id===pendingId);
  const currentImage=item?.image;
  if(!item||!currentImage?.url)return;

  const history=Array.isArray(item.history)?[...item.history]:[];
  const requested=String(targetUrl||currentImage.url);
  const deletingLatest=requested===String(currentImage.url);
  const historyIndex=deletingLatest?-1:history.findIndex(version=>String(version?.url||'')===requested);
  const target=deletingLatest?currentImage:(historyIndex>=0?history[historyIndex]:null);
  if(!target?.url){
    toast('这张历史图已经不在这里了。','warning');
    return;
  }
  if(!globalThis.confirm('删除当前正在看的这张图？\n只会删除这一版，并同步清理对应的酒馆图片文件和 Isolde.nai 图库记录。'))return;

  running=true;
  buttons.forEach(button=>{if(button)button.disabled=true;});
  setState('generating','正在删除这一个版本…');
  try{
    if(deletingLatest){
      item.image=history.length?{...history.pop()}:null;
      item.history=history;
    }else{
      history.splice(historyIndex,1);
      item.history=history;
    }
    await persistSceneSlot(messageId,message);
    await deleteStoredImageVersion(target,item.prompt,'scene slot version');
    setState('success',deletingLatest&&item.image?'已删除，切到上一张':'这个版本已删除');
    setTimeout(()=>setState('idle','待机'),1200);
  }catch(error){
    console.error('[Isolde.nai] scene slot version deletion failed',error);
    setState('error',error?.message||'删除失败');
    toast(error?.message||'删除失败','error');
  }finally{
    running=false;
    buttons.forEach(button=>{if(button)button.disabled=false;});
  }
}

function isoldeImageVersions(current, history=[]) {
  const items=(Array.isArray(history)?history:[]).filter(item=>item&&item.url).map(item=>({...item}));
  if(current?.url){
    const latest={...current};
    delete latest.isolde_history;
    items.push(latest);
  }
  return items;
}

function closeAllMediaTools(except=null) {
  document.querySelectorAll('.isolde-tools-open').forEach((element)=>{
    if(element!==except)element.classList.remove('isolde-tools-open');
  });
}

function bindMediaToolsToggle(container,imageElement) {
  if(!container||!imageElement||container.dataset.isoldeToolsToggleBound==='1')return;
  container.dataset.isoldeToolsToggleBound='1';
  imageElement.addEventListener('click',(event)=>{
    event.preventDefault();
    event.stopPropagation();
    const opening=!container.classList.contains('isolde-tools-open');
    closeAllMediaTools(container);
    container.classList.toggle('isolde-tools-open',opening);
  });
}

if(!document.documentElement.dataset.isoldeMediaToolsDismissBound){
  document.documentElement.dataset.isoldeMediaToolsDismissBound='1';
  document.addEventListener('click',(event)=>{
    if(event.target?.closest?.('.isolde-media-tools'))return;
    if(event.target?.closest?.('.isolde-tools-open'))return;
    closeAllMediaTools();
  });
}

function createVersionViewer(imageElement, versions) {
  const list=Array.isArray(versions)?versions.filter(item=>item?.url):[];
  let index=Math.max(0,list.length-1);
  const prev=document.createElement('button');
  const next=document.createElement('button');
  const counter=document.createElement('span');
  prev.type='button';next.type='button';
  prev.className='isolde-version-nav';
  next.className='isolde-version-nav';
  counter.className='isolde-version-counter';
  prev.textContent='‹';
  next.textContent='›';

  const update=()=>{
    if(!list.length)return;
    index=Math.min(list.length-1,Math.max(0,index));
    const active=list[index];
    if(imageElement){
      imageElement.src=active.url;
      const anchor=imageElement.closest?.('a');
      if(anchor)anchor.href=active.url;
    }
    counter.textContent=(index+1)+' / '+list.length;
    prev.disabled=index<=0;
    next.disabled=index>=list.length-1;
  };
  prev.addEventListener('click',(event)=>{event.preventDefault();event.stopPropagation();index--;update();});
  next.addEventListener('click',(event)=>{event.preventDefault();event.stopPropagation();index++;update();});
  update();
  return {
    elements:list.length>1?[prev,counter,next]:[],
    getActive:()=>list[index]||list[list.length-1]||null,
  };
}

function createPendingPlaceholder(messageId, item) {
  const card = document.createElement('div');
  card.className = 'isolde-generation-placeholder';
  card.dataset.pendingId = item.id;
  card.title = item.prompt || 'Isolde.nai 生图点';

  const image = item.image;
  if (image?.url) {
    card.classList.add('is-ready');

    const wrap = document.createElement('div');
    wrap.className = 'isolde-slot-image-wrap';

    const img = document.createElement('img');
    img.className = 'isolde-slot-image';
    img.src = image.url;
    img.alt = item.prompt || 'Isolde.nai';
    img.loading = 'lazy';

    const tools = document.createElement('div');
    tools.className = 'isolde-media-tools';
    const viewer=createVersionViewer(img,isoldeImageVersions(image,item.history));

    const reroll = document.createElement('button');
    reroll.type = 'button';
    reroll.textContent = '重Roll';

    const sameSeed = document.createElement('button');
    sameSeed.type = 'button';
    sameSeed.textContent = '同seed';

    const download = document.createElement('button');
    download.type = 'button';
    download.textContent = '下载';

    const watermarked = document.createElement('button');
    watermarked.type = 'button';
    watermarked.textContent = '水印版';

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'isolde-delete';
    remove.textContent = '删除';

    reroll.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      void rerollPendingScene(messageId, item.id, false, reroll, sameSeed, download, watermarked, remove);
    });
    sameSeed.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      void rerollPendingScene(messageId, item.id, true, reroll, sameSeed, download, watermarked, remove);
    });
    download.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      void downloadIsoldeMedia(viewer.getActive()||image, download, false);
    });
    watermarked.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      void downloadIsoldeMedia(viewer.getActive()||image, watermarked, true);
    });
    remove.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      void deletePendingSceneImage(messageId,item.id,viewer.getActive()?.url||image.url,reroll,sameSeed,download,watermarked,remove);
    });

    tools.append(...viewer.elements, reroll, sameSeed, download, watermarked, remove);
    wrap.append(img, tools);
    bindMediaToolsToggle(wrap,img);
    card.appendChild(wrap);
    return card;
  }

  const body = document.createElement('div');
  body.className = 'isolde-placeholder-body';

  const mark = document.createElement('span');
  mark.className = 'isolde-placeholder-mark';
  mark.textContent = '✦';

  const text = document.createElement('div');
  text.className = 'isolde-placeholder-text';
  const sizeText = item.width && item.height
    ? orientationLabel(item.orientation) + ' · ' + item.width + ' × ' + item.height
    : '';
  text.innerHTML = '<strong>这里适合配图</strong><span>' + (sizeText ? sizeText + ' · ' : '') + '你决定要不要画</span>';

  const actions = document.createElement('div');
  actions.className = 'isolde-placeholder-actions';

  const generate = document.createElement('button');
  generate.type = 'button';
  generate.className = 'isolde-placeholder-generate';
  generate.textContent = '生成';

  const skip = document.createElement('button');
  skip.type = 'button';
  skip.textContent = '跳过';

  generate.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    void generatePendingScene(messageId, item.id, generate, skip);
  });

  skip.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    void skipPendingScene(messageId, item.id);
  });

  actions.append(generate, skip);
  body.append(mark, text);
  card.append(body, actions);
  return card;
}

function decoratePendingScenes(messageId, message, root, textRoot) {
  root.querySelectorAll('.isolde-pending-slot').forEach((slot) => slot.remove());
  const pending = pendingScenesFor(message);
  if (!pending.length) return;

  pending.forEach((item) => {
    if (!item || !item.prompt) return;
    const target = findParagraphTarget(textRoot, {
      isolde_after_paragraph: item.afterParagraph,
      isolde_anchor_text: item.anchorText,
    });
    const slot = document.createElement('div');
    slot.className = 'isolde-pending-slot';
    slot.dataset.pendingId = item.id;
    slot.appendChild(createPendingPlaceholder(messageId, item));
    if (target === textRoot) textRoot.appendChild(slot);
    else target.insertAdjacentElement('afterend', slot);
  });
}

function createMediaTools(messageId, mediaIndex, media, container=null) {
  const tools = document.createElement('div');
  tools.className = 'isolde-media-tools';
  const imageElement=container?.querySelector?.('img')||null;
  const viewer=createVersionViewer(imageElement,isoldeImageVersions(media,media?.isolde_history));

  const reroll = document.createElement('button');
  reroll.type = 'button';
  reroll.textContent = '重Roll';
  reroll.title = '保留场景与角色状态，使用当前工作台预设换一个新 seed';

  const sameSeed = document.createElement('button');
  sameSeed.type = 'button';
  sameSeed.textContent = '同seed';
  sameSeed.title = '保留场景与当前 seed，使用当前工作台预设再生成一张';

  const download = document.createElement('button');
  download.type = 'button';
  download.textContent = '下载';
  download.title = '按网页「下载设置」保存图片';

  const watermarked = document.createElement('button');
  watermarked.type = 'button';
  watermarked.textContent = '水印版';
  watermarked.title = '使用网页设置中的水印保存';

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'isolde-delete';
  remove.textContent = '删除';
  remove.title = '从楼层、服务器和 Isolde.nai 图库删除这张图';

  reroll.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    void rerollMedia(messageId, mediaIndex, false, reroll, sameSeed, download, watermarked, remove);
  });

  sameSeed.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    void rerollMedia(messageId, mediaIndex, true, reroll, sameSeed, download, watermarked, remove);
  });

  download.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    void downloadIsoldeMedia(viewer.getActive()||media, download, false);
  });

  watermarked.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    void downloadIsoldeMedia(viewer.getActive()||media, watermarked, true);
  });

  remove.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    void deleteIsoldeMedia(messageId,mediaIndex,viewer.getActive()?.url||media.url,reroll,sameSeed,download,watermarked,remove);
  });

  tools.append(...viewer.elements, reroll, sameSeed, download, watermarked, remove);
  bindMediaToolsToggle(container,imageElement);
  return tools;
}

function applyInlineMediaGeometry(container, media) {
  if (!container) return;
  const width = Number(media && media.width);
  const height = Number(media && media.height);
  const hasSize = Number.isFinite(width) && width > 0 && Number.isFinite(height) && height > 0;

  container.style.setProperty('width', '100%', 'important');
  container.style.setProperty('max-width', '100%', 'important');
  container.style.setProperty('height', 'auto', 'important');
  container.style.setProperty('max-height', 'none', 'important');
  container.style.setProperty('min-height', '0', 'important');
  container.style.setProperty('aspect-ratio', hasSize ? width + ' / ' + height : 'auto', 'important');
  container.style.setProperty('overflow', 'visible', 'important');

  const image = container.querySelector('img.mes_img, .mes_img');
  if (image) {
    image.style.setProperty('display', 'block', 'important');
    image.style.setProperty('width', '100%', 'important');
    image.style.setProperty('max-width', '100%', 'important');
    image.style.setProperty('height', 'auto', 'important');
    image.style.setProperty('max-height', 'none', 'important');
    image.style.setProperty('min-height', '0', 'important');
    image.style.setProperty('aspect-ratio', hasSize ? width + ' / ' + height : 'auto', 'important');
    image.style.setProperty('object-fit', 'contain', 'important');
  }

  const link = container.querySelector('a');
  if (link) {
    link.style.setProperty('display', 'block', 'important');
    link.style.setProperty('width', '100%', 'important');
    link.style.setProperty('height', 'auto', 'important');
    link.style.setProperty('max-height', 'none', 'important');
  }
}

function decorateMessageMedia(messageId) {
  const context = getContext();
  const message = context && context.chat && context.chat[Number(messageId)];
  if (!message || !message.extra) return;

  const root = document.querySelector('#chat .mes[mesid="' + messageId + '"]');
  const textRoot = root && root.querySelector('.mes_text');
  if (!root || !textRoot) return;

  decoratePendingScenes(messageId, message, root, textRoot);

  if (!Array.isArray(message.extra.media)) return;
  const mediaWrapper = root.querySelector('.mes_media_wrapper');
  if (!mediaWrapper) return;

  const fresh = Array.from(mediaWrapper.querySelectorAll('.mes_img_container[data-index]'))
    .filter((container) => {
      const index = Number(container.getAttribute('data-index'));
      const media = message.extra.media[index];
      return media && media.source === 'Isolde.nai';
    });

  if (!fresh.length) {
    root.querySelectorAll('.isolde-inline-image').forEach((container) => {
      const index = Number(container.getAttribute('data-index'));
      const media = message.extra.media[index];
      if (!media || media.source !== 'Isolde.nai') return;
      applyInlineMediaGeometry(container, media);
      container.querySelector('.isolde-media-tools')?.remove();
      container.appendChild(createMediaTools(messageId, index, media, container));
    });
    return;
  }

  root.querySelectorAll('.isolde-inline-media-slot').forEach((slot) => slot.remove());

  const slots = new Map();
  fresh.sort((a, b) => Number(a.getAttribute('data-index')) - Number(b.getAttribute('data-index')));

  for (const container of fresh) {
    const mediaIndex = Number(container.getAttribute('data-index'));
    const media = message.extra.media[mediaIndex];
    if (!media || media.source !== 'Isolde.nai') continue;

    const target = findParagraphTarget(textRoot, media);
    const paragraphKey = String(clampInt(media.isolde_after_paragraph, 1, 9999, 9999)) + ':' + normalizeAnchorText(media.isolde_anchor_text).slice(0, 72);

    let slot = slots.get(paragraphKey);
    if (!slot) {
      slot = document.createElement('div');
      slot.className = 'isolde-inline-media-slot';
      slot.dataset.paragraph = String(media.isolde_after_paragraph || '');
      if (target === textRoot) textRoot.appendChild(slot);
      else target.insertAdjacentElement('afterend', slot);
      slots.set(paragraphKey, slot);
    }

    container.classList.add('isolde-inline-image');
    applyInlineMediaGeometry(container, media);
    const nativeControls = container.querySelector('.mes_img_controls');
    if (nativeControls) nativeControls.style.display = 'none';
    container.querySelector('.isolde-media-tools')?.remove();
    container.appendChild(createMediaTools(messageId, mediaIndex, media, container));
    slot.appendChild(container);
  }
}

function decorateAllIsoldeMedia() {
  const context = getContext();
  const chat = (context && context.chat) || [];
  chat.forEach((message, index) => {
    const hasMedia = message && message.extra && Array.isArray(message.extra.media)
      && message.extra.media.some((media) => media && media.source === 'Isolde.nai');
    const hasPending = message && message.extra && Array.isArray(message.extra.isolde_pending_scenes)
      && message.extra.isolde_pending_scenes.length > 0;
    if (hasMedia || hasPending) queueDecorate(index);
  });
  return chat.length;
}

let decorateAllRetryTimers = [];

function scheduleDecorateAllIsoldeMedia() {
  decorateAllRetryTimers.forEach((timer) => clearTimeout(timer));
  decorateAllRetryTimers = [];

  const run = () => {
    try {
      decorateAllIsoldeMedia();
    } catch (error) {
      console.warn('[Isolde.nai] restore inline media failed', error);
    }
  };

  requestAnimationFrame(run);
  [100, 250, 500, 900, 1500, 2500, 4000].forEach((delay) => {
    decorateAllRetryTimers.push(setTimeout(run, delay));
  });
}

function isTauriTavernHost() {
  try {
    return Boolean(window.__TAURITAVERN__);
  } catch {
    return false;
  }
}

function isIOSLike() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function isAndroidLike() {
  return /Android/i.test(navigator.userAgent);
}

function isAndroidWebView() {
  const ua = navigator.userAgent || '';
  return /Android/i.test(ua) && (/\bwv\b/i.test(ua) || /Version\/\d+(?:\.\d+)*\s+Chrome\//i.test(ua));
}

function prefersNativeFileShare() {
  return isIOSLike();
}

async function tryNativeFileShare(blob, fileName, mimeType) {
  if (!prefersNativeFileShare() || !navigator.share || typeof File === 'undefined') return 'unsupported';
  try {
    const file = new File([blob], fileName, { type: mimeType || blob.type || 'application/octet-stream' });
    const shareData = { files: [file] };
    if (navigator.canShare && !navigator.canShare(shareData)) return 'unsupported';
    await navigator.share(shareData);
    return 'shared';
  } catch (error) {
    if (error?.name === 'AbortError') return 'cancelled';
    console.warn('[Isolde.nai] native file share failed, falling back to browser download', error);
    return 'failed';
  }
}

function triggerDownloadLink(url, fileName) {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  // TauriTavern owns same-origin a[download] and routes it through its native
  // file-delivery bridge. Keep the anchor browser-standard so its capture
  // listener can intercept it without window.open/new-window semantics.
  if (!isTauriTavernHost()) {
    anchor.target = '_blank';
    anchor.rel = 'noopener';
  }
  anchor.style.position = 'fixed';
  anchor.style.left = '-10000px';
  anchor.style.top = '0';
  anchor.style.width = '1px';
  anchor.style.height = '1px';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

function fallbackBlobDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  triggerDownloadLink(url, fileName);
  // Some WebViews finish handling blob URLs after the click task has returned.
  setTimeout(() => URL.revokeObjectURL(url), 300000);
}

function fallbackDirectMediaDownload(url, fileName) {
  triggerDownloadLink(url, fileName);
}

async function downloadIsoldeMedia(media, button, watermarked = false) {
  if (!media || !media.url) return;
  if (button) button.disabled = true;
  try {
    const response = await fetch(media.url, { cache: 'no-store' });
    if (!response.ok) throw new Error('图片读取失败');
    const original = await response.blob();
    const prepared = await bridgeRequest('prepareDownload', { blob: original, watermarked }, 60000);
    const blob = prepared?.blob instanceof Blob ? prepared.blob : original;
    const extension = String(prepared?.extension || (blob.type === 'image/jpeg' ? 'jpg' : 'png')).toLowerCase();
    const mimeType = String(prepared?.mimeType || blob.type || (extension === 'jpg' ? 'image/jpeg' : 'image/png'));
    const seed = String(media.isolde_seed || '').trim();
    const suffix = watermarked ? '-watermarked' : '';
    const fileName = 'isolde-' + (seed || Date.now()) + suffix + '.' + extension;

    // TauriTavern exposes SillyTavern's download() as a native file delivery
    // operation. Await it so we only show success after the host reports that
    // the file was actually delivered.
    if (isTauriTavernHost()) {
      const result = await Promise.resolve(download(blob, fileName, mimeType));
      if (result?.delivered !== false) {
        toast(watermarked ? '水印版已保存' : '图片已保存', 'success');
      }
      return;
    }

    const shareResult = await tryNativeFileShare(blob, fileName, mimeType);
    if (shareResult === 'shared') {
      toast(watermarked ? '水印版已保存' : '图片已保存', 'success');
      return;
    }
    if (shareResult === 'cancelled') return;

    // Android WebViews often ignore programmatic downloads for blob: URLs.
    // For the normal download button, prefer the already saved same-origin media URL.
    // Browsers that honor download save it directly; browsers that do not will at least
    // open the image in a real tab so it can be saved from the native UI.
    if (!watermarked && isAndroidWebView()) {
      fallbackDirectMediaDownload(media.url, fileName);
      toast('图片已保存', 'success');
      return;
    }

    fallbackBlobDownload(blob, fileName);
    toast(watermarked ? '水印版已保存' : '图片已保存', 'success');
  } catch (error) {
    console.error('[Isolde.nai] download failed', error);
    toast((error && error.message) || (watermarked ? '水印版下载失败' : '下载失败'), 'error');
  } finally {
    if (button) button.disabled = false;
  }
}

async function deleteIsoldeMedia(messageId,mediaIndex,targetUrl='',...buttons){
  if(running){
    toast('上一批图片还在生成。','warning');
    return;
  }

  const context=getContext();
  const message=context&&context.chat&&context.chat[Number(messageId)];
  const media=message&&message.extra&&Array.isArray(message.extra.media)
    ?message.extra.media[Number(mediaIndex)]
    :null;
  if(!media||media.source!=='Isolde.nai'){
    toast('这张图已经不在这里了。','warning');
    return;
  }

  const history=Array.isArray(media.isolde_history)?[...media.isolde_history]:[];
  const requested=String(targetUrl||media.url);
  const deletingLatest=requested===String(media.url);
  const historyIndex=deletingLatest?-1:history.findIndex(version=>String(version?.url||'')===requested);
  const target=deletingLatest?media:(historyIndex>=0?history[historyIndex]:null);
  if(!target?.url){
    toast('这张历史图已经不在这里了。','warning');
    return;
  }
  if(!globalThis.confirm('删除当前正在看的这张图？\n只会删除这一版，并同步清理对应的酒馆图片文件和 Isolde.nai 图库记录。'))return;

  running=true;
  buttons.forEach(button=>{if(button)button.disabled=true;});
  setState('generating','正在删除这一个版本…');

  try{
    let removedWholeSlot=false;
    let restoredPrevious=false;

    if(deletingLatest){
      if(history.length){
        const previous={...history.pop()};
        if(history.length)previous.isolde_history=history;
        else delete previous.isolde_history;
        message.extra.media.splice(Number(mediaIndex),1,previous);
        message.extra.media_index=Number(mediaIndex);
        restoredPrevious=true;
      }else{
        message.extra.media.splice(Number(mediaIndex),1);
        removedWholeSlot=true;
      }
    }else{
      history.splice(historyIndex,1);
      const updated={...media};
      if(history.length)updated.isolde_history=history;
      else delete updated.isolde_history;
      message.extra.media.splice(Number(mediaIndex),1,updated);
      message.extra.media_index=Number(mediaIndex);
    }

    if(removedWholeSlot){
      if(message.extra.media.length){
        const current=Number(message.extra.media_index);
        if(!Number.isFinite(current)||current>=message.extra.media.length){
          message.extra.media_index=Math.max(0,message.extra.media.length-1);
        }else if(current>Number(mediaIndex)){
          message.extra.media_index=current-1;
        }else if(current===Number(mediaIndex)){
          message.extra.media_index=Math.min(Number(mediaIndex),message.extra.media.length-1);
        }
      }else{
        delete message.extra.media;
        delete message.extra.media_index;
        delete message.extra.media_display;
        delete message.extra.inline_image;
      }
    }

    const jq=globalThis.jQuery||globalThis.$;
    const element=jq?jq('#chat .mes[mesid="'+messageId+'"]'):null;
    if(element&&element.length){
      appendMediaToMessage(message,element,SCROLL_BEHAVIOR.KEEP);
      queueDecorate(messageId);
    }
    if(context.saveChat)await context.saveChat();

    await deleteStoredImageVersion(target,media.isolde_scene_prompt||media.title||'','inline media version');

    setState('success',restoredPrevious?'已删除，切到上一张':'这个版本已删除');
    setTimeout(()=>setState('idle','待机'),1200);
  }catch(error){
    console.error('[Isolde.nai] version deletion failed',error);
    setState('error',error?.message||'删除失败');
    toast(error?.message||'删除失败','error');
  }finally{
    running=false;
    buttons.forEach(button=>{if(button)button.disabled=false;});
  }
}

async function rerollMedia(messageId, mediaIndex, keepSeed, ...buttons) {
  if (running) {
    toast('上一批图片还在生成。', 'warning');
    return;
  }

  const context = getContext();
  const message = context && context.chat && context.chat[Number(messageId)];
  const media = message && message.extra && Array.isArray(message.extra.media)
    ? message.extra.media[Number(mediaIndex)]
    : null;
  if (!media || media.source !== 'Isolde.nai') {
    toast('这张图没有 Isolde.nai 的重绘信息。', 'warning');
    return;
  }

  const scenePrompt = String(media.isolde_scene_prompt || media.title || '').trim();
  if (!scenePrompt) {
    toast('这张图没有保存画面词，没法重 Roll。', 'warning');
    return;
  }

  running = true;
  buttons.forEach((button) => { if (button) button.disabled = true; });
  setState('generating', keepSeed ? '正在同 seed 重绘…' : '正在重 Roll…');

  let temporaryPreview=null;
  try {
    const seeds = keepSeed && media.isolde_seed
      ? [String(media.isolde_seed)]
      : [randomSeedDifferentFrom(media.isolde_seed)];
    const response = await bridgeRequest('generate', {
      scenePlans: [{
        prompt: scenePrompt,
        characters: cleanSceneCharacters(media.isolde_characters),
      }],
      seeds,
      sizeOverrides: [{
        width: Number(media.width) || undefined,
        height: Number(media.height) || undefined,
      }],
    });
    const result = response && Array.isArray(response.results) ? response.results[0] : null;
    if (!result || !(result.blob instanceof Blob)) throw new Error('重绘没有返回图片');

    temporaryPreview=beginTemporaryRerollPreview(buttons,result.blob);
    setState('generating','图片已返回 · 正在保存到酒馆…');

    const base64 = await blobToBase64(result.blob);
    const fileName = 'isolde_reroll_' + Date.now();
    const imagePath = await saveBase64AsFile(base64, 'Isolde.nai', fileName, 'png');

    const history = Array.isArray(media.isolde_history) ? [...media.isolde_history] : [];
    const previousVersion = { ...media };
    delete previousVersion.isolde_history;

    const originalAfterParagraph = media.isolde_after_paragraph;
    const originalAnchorText = media.isolde_anchor_text;
    const newMedia = {
      ...media,
      url: imagePath,
      title: result.scenePrompt || scenePrompt,
      width: Number(result.width) || media.width,
      height: Number(result.height) || media.height,
      isolde_scene_prompt: result.scenePrompt || scenePrompt,
      isolde_prompt: result.prompt || media.isolde_prompt || '',
      isolde_negative: result.negative || media.isolde_negative || '',
      isolde_seed: result.seed === undefined || result.seed === null ? '' : String(result.seed),
      isolde_gallery_id: result.galleryId === undefined || result.galleryId === null ? '' : String(result.galleryId),
      isolde_characters: cleanSceneCharacters(result.characters || media.isolde_characters),
      isolde_after_paragraph: originalAfterParagraph,
      isolde_anchor_text: originalAnchorText,
      isolde_history: [...history, previousVersion],
    };
    message.extra.media.splice(Number(mediaIndex), 1, newMedia);
    message.extra.media_index = Number(mediaIndex);

    const jq = globalThis.jQuery || globalThis.$;
    const element = jq ? jq('#chat .mes[mesid="' + messageId + '"]') : null;
    if (element && element.length) {
      appendMediaToMessage(message, element, SCROLL_BEHAVIOR.KEEP);
      queueDecorate(messageId);
    }
    if (context.saveChat) await context.saveChat();
    temporaryPreview?.commit();
    temporaryPreview=null;

    setState('success', keepSeed ? '同 seed 已替换当前图' : '重 Roll 已替换当前图');
    setTimeout(() => setState('idle', '待机'), 1800);
  } catch (error) {
    temporaryPreview?.rollback();
    temporaryPreview=null;
    console.error('[Isolde.nai] reroll failed', error);
    setState('error', (error && error.message) || '重绘失败');
    toast((error && error.message) || '重绘失败', 'error');
  } finally {
    running = false;
    buttons.forEach((button) => { if (button) button.disabled = false; });
  }
}

async function runIllustration(messageId, force = false) {
  if (running) return 0;

  const s = settings();
  const remaining = Math.max(0, s.count - s.cycleSlotsUsed);
  if (!remaining) return 0;

  running = true;
  const addedTotal = [];

  const commitBatch = async (batch) => {
    const capacity = Math.max(0, remaining - addedTotal.length);
    if (!capacity) return 0;
    const added = await addPendingScenes(Number(messageId), batch.slice(0, capacity));
    if (!added.length) return 0;

    addedTotal.push(...added);
    s.cycleSlotsUsed = clampInt(s.cycleSlotsUsed + added.length, 0, s.count, s.count);
    save();
    renderControls();

    const stillMissing = Math.max(0, remaining - addedTotal.length);
    setState(
      'success',
      stillMissing
        ? '已标记 ' + addedTotal.length + ' 个候选 · 正在补剩余 ' + stillMissing + ' 个'
        : '已标记 ' + addedTotal.length + ' 个生图候选',
    );
    return added.length;
  };

  try {
    const plan = await planScenes(messageId, force, remaining, commitBatch);

    if (!plan.generate && !addedTotal.length) {
      setState('idle', plan.reason ? '这轮跳过 · ' + plan.reason : '这轮不需要出图');
      return 0;
    }

    if (plan.partial) {
      setState(
        'success',
        '已保留 ' + addedTotal.length + ' 个候选 · 还欠 ' + plan.missingCount + ' 个，下轮继续补',
      );
      setTimeout(() => setState('idle', '待机'), 2200);
    } else {
      setState('success', '已标记 ' + addedTotal.length + ' 个生图候选');
      setTimeout(() => setState('idle', '待机'), 1400);
    }
    return addedTotal.length;
  } catch (error) {
    console.error('[Isolde.nai]', error);
    if (addedTotal.length) {
      setState('success', '已保留 ' + addedTotal.length + ' 个候选 · 补位失败，下轮继续');
      toast('补位请求失败，已经拿到的图框已保留。', 'warning');
      return addedTotal.length;
    }
    setState('error', (error && error.message) || '场景判断失败');
    toast((error && error.message) || '场景判断失败，请打开完整工作台检查设置。', 'error');
    return 0;
  } finally {
    running = false;
  }
}

async function onCharacterRendered(messageId, source) {
  queueDecorate(messageId);
  const s = settings();
  if (!s.enabled) return;
  if (source === 'extension') return;

  const context = getContext();
  const message = context && context.chat && context.chat[Number(messageId)];
  if (!message || message.is_user || message.is_system) return;

  const key = String(messageId) + ':' + String(message.mes || '');
  if (key === lastMessageKey) return;
  lastMessageKey = key;

  roundCounter = Math.min(roundCounter + 1, s.interval);
  renderControls();

  const deadline = roundCounter >= s.interval;
  if (s.cycleSlotsUsed < s.count) {
    if (s.mode === 'fixed') {
      // Fixed mode means exactly count images when the configured round arrives.
      if (deadline) await runIllustration(Number(messageId), true);
    } else {
      // Smart mode may choose good moments early, but the final round must pay
      // any remaining quota in full.
      await runIllustration(Number(messageId), deadline);
    }
  }

  if (deadline && settings().cycleSlotsUsed >= s.count) {
    roundCounter = 0;
    settings().cycleSlotsUsed = 0;
    save();
  } else {
    // If quota fill failed, keep the cycle overdue instead of erasing the debt.
    if (deadline) roundCounter = s.interval;
    save();
    renderControls();
  }
}
function resetForChat() {
  roundCounter = 0;
  settings().cycleSlotsUsed = 0;
  lastMessageKey = '';
  renderControls();
  setState('idle', '待机');
  scheduleDecorateAllIsoldeMedia();
}

let initialized = false;

function initializeIsoldeExtension() {
  if (initialized || !document.body) return;
  initialized = true;

  settings();
  createUi();
  eventSource.on(event_types.CHARACTER_MESSAGE_RENDERED, onCharacterRendered);
  eventSource.on(event_types.CHAT_CHANGED, resetForChat);
  if (event_types.MESSAGE_UPDATED) eventSource.on(event_types.MESSAGE_UPDATED, (messageId) => queueDecorate(messageId));
  if (event_types.MESSAGE_SWIPED) eventSource.on(event_types.MESSAGE_SWIPED, (messageId) => queueDecorate(messageId));
  scheduleDecorateAllIsoldeMedia();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeIsoldeExtension, { once: true });
} else {
  queueMicrotask(initializeIsoldeExtension);
}
