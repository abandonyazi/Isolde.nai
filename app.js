const $ = (id) => document.getElementById(id);
const OFFICIAL_BASE = 'https://image.novelai.net';
const NAI_PROXY_BASE = 'https://isolde-nai-proxy.abandonyazi.workers.dev';
const SETTINGS_KEY = 'isolde_nai_settings_v2';
const TOKEN_KEY = 'isolde_nai_token_v1';
const THEME_KEY = 'isolde_nai_theme_v1';
const PRESETS_KEY = 'isolde_nai_presets_v1';
const DEFAULT_PROMPTS_KEY = 'isolde_nai_default_prompts_v1';
const ANCHORS_KEY = 'isolde_nai_anchors_v1';
const API_PRESETS_KEY = 'isolde_nai_api_presets_v1';
const QUICK_WORDS_KEY = 'isolde_nai_quick_words_v1';
const QUICK_WORD_CATEGORIES_KEY = 'isolde_nai_quick_word_categories_v1';
const PROMPT_CHUNKS_KEY = 'isolde_nai_prompt_chunks_v1';
const GALLERY_BROWSE_MODE_KEY = 'isolde_nai_gallery_browse_mode_v1';
const DB_NAME = 'isolde-nai-gallery';
const DB_VERSION = 4;

const els = {
  tabs: [...document.querySelectorAll('.tab')],
  views: [...document.querySelectorAll('.view')],
  miniStatus: $('miniStatus'), themeToggle: $('themeToggle'),
  connectionBanner: $('connectionBanner'), connectionText: $('connectionText'),
  presetSelect: $('presetSelect'), anchorPicker: $('anchorPicker'),
  scenePrompt: $('scenePrompt'), extraNegative: $('extraNegative'), ucPresetMode: $('ucPresetMode'), ucPresetHint: $('ucPresetHint'), transparentBg: $('transparentBg'), transparentBgHint: $('transparentBgHint'), datasetMode: $('datasetMode'), complexityMode: $('complexityMode'), complexityHint: $('complexityHint'), textRenderHint: $('textRenderHint'),
  qualityTags: $('qualityTags'), qualityPosition: $('qualityPosition'), officialQualityStandardBtn: $('officialQualityStandardBtn'), officialQualityLightBtn: $('officialQualityLightBtn'),
  assembledPrompt: $('assembledPrompt'), assembledNegative: $('assembledNegative'), actualPrompt: $('actualPrompt'), randomizePromptBtn: $('randomizePromptBtn'), promptChunksBtn: $('promptChunksBtn'),
  aspect: $('aspect'), customSizeFields: $('customSizeFields'), model: $('model'), sampler: $('sampler'), width: $('width'), height: $('height'), steps: $('steps'), cfg: $('cfg'), guidanceRescale: $('guidanceRescale'), guidanceRescaleValue: $('guidanceRescaleValue'), guidanceRescaleHint: $('guidanceRescaleHint'), seed: $('seed'),
  clearWorkbenchBtn: $('clearWorkbenchBtn'), randomSeedBtn: $('randomSeedBtn'), jumpAnchorsBtn: $('jumpAnchorsBtn'),
  quickWordsBtn: $('quickWordsBtn'), quickWordsMenu: $('quickWordsMenu'), quickWordsDialog: $('quickWordsDialog'),
  quickWordForm: $('quickWordForm'), quickWordId: $('quickWordId'), quickWordFormCategorySelect: $('quickWordFormCategorySelect'), quickWordName: $('quickWordName'), quickWordPrompt: $('quickWordPrompt'), quickWordList: $('quickWordList'), cancelQuickWordEditBtn: $('cancelQuickWordEditBtn'), saveQuickWordBtn: $('saveQuickWordBtn'),
  addQuickWordCategoryBtn: $('addQuickWordCategoryBtn'), manageQuickWordCategoriesBtn: $('manageQuickWordCategoriesBtn'),
  newQuickWordCategoryForm: $('newQuickWordCategoryForm'), newQuickWordCategoryName: $('newQuickWordCategoryName'),
  quickWordCategoryList: $('quickWordCategoryList'),
  promptChunksDialog: $('promptChunksDialog'), promptChunkForm: $('promptChunkForm'), promptChunkId: $('promptChunkId'), promptChunkName: $('promptChunkName'), promptChunkPrompt: $('promptChunkPrompt'), promptChunkList: $('promptChunkList'), cancelPromptChunkEditBtn: $('cancelPromptChunkEditBtn'), savePromptChunkBtn: $('savePromptChunkBtn'),
  insertAnchorPromptsBtn: $('insertAnchorPromptsBtn'), insertAnchorMenu: $('insertAnchorMenu'),
  generateBtn: $('generateBtn'), generateLabel: $('generateLabel'), generateSpinner: $('generateSpinner'),
  emptyResult: $('emptyResult'), resultWrap: $('resultWrap'), resultImage: $('resultImage'), deleteResultBtn: $('deleteResultBtn'), saveLink: $('saveLink'), saveWatermarkedBtn: $('saveWatermarkedBtn'), regenBtn: $('regenBtn'), newSeedBtn: $('newSeedBtn'),
  presetList: $('presetList'), presetTagBar: $('presetTagBar'), batchPresetTagsBtn: $('batchPresetTagsBtn'), selectAllPresetsBtn: $('selectAllPresetsBtn'), batchDeletePresetsBtn: $('batchDeletePresetsBtn'), presetTagManagerDialog: $('presetTagManagerDialog'), presetTagBatchInput: $('presetTagBatchInput'), addPresetTagsBatchBtn: $('addPresetTagsBatchBtn'), removePresetTagsBatchBtn: $('removePresetTagsBatchBtn'), presetTagSelectedCount: $('presetTagSelectedCount'), selectAllPresetTagsBtn: $('selectAllPresetTagsBtn'), clearPresetTagSelectionBtn: $('clearPresetTagSelectionBtn'), presetTagPresetList: $('presetTagPresetList'), presetTagManagerList: $('presetTagManagerList'), addPresetBtn: $('addPresetBtn'), sortPresetsBtn: $('sortPresetsBtn'), defaultPromptBtn: $('defaultPromptBtn'), inspectNaiBtn: $('inspectNaiBtn'), savePresetBtn: $('savePresetBtn'), presetDialog: $('presetDialog'), presetForm: $('presetForm'), presetDialogTitle: $('presetDialogTitle'), presetId: $('presetId'), presetName: $('presetName'), presetTags: $('presetTags'), presetArtist: $('presetArtist'), presetPositive: $('presetPositive'), presetNegative: $('presetNegative'), presetModel: $('presetModel'), presetSampler: $('presetSampler'), presetSteps: $('presetSteps'), presetCfg: $('presetCfg'), presetGuidanceRescale: $('presetGuidanceRescale'), presetCoverPreview: $('presetCoverPreview'), presetCoverPreviewImage: $('presetCoverPreviewImage'), presetCoverPlaceholder: $('presetCoverPlaceholder'), presetCoverFile: $('presetCoverFile'), choosePresetCoverBtn: $('choosePresetCoverBtn'), uploadPresetCoverBtn: $('uploadPresetCoverBtn'), removePresetCoverBtn: $('removePresetCoverBtn'), presetCoverPickerDialog: $('presetCoverPickerDialog'), presetCoverPickerGrid: $('presetCoverPickerGrid'),
  defaultPromptDialog: $('defaultPromptDialog'), defaultPromptPositive: $('defaultPromptPositive'), defaultPromptNegative: $('defaultPromptNegative'), saveDefaultPromptBtn: $('saveDefaultPromptBtn'),
  naiInspectDialog: $('naiInspectDialog'), naiInspectFile: $('naiInspectFile'), chooseNaiInspectBtn: $('chooseNaiInspectBtn'), replaceNaiInspectBtn: $('replaceNaiInspectBtn'), naiInspectEmpty: $('naiInspectEmpty'), naiInspectResult: $('naiInspectResult'), naiInspectPreview: $('naiInspectPreview'), naiInspectFileName: $('naiInspectFileName'), naiInspectSource: $('naiInspectSource'), naiInspectPresetName: $('naiInspectPresetName'), naiInspectArtist: $('naiInspectArtist'), naiInspectPositive: $('naiInspectPositive'), naiInspectNegative: $('naiInspectNegative'), naiInspectParams: $('naiInspectParams'), naiInspectUseAsCover: $('naiInspectUseAsCover'), addInspectedPresetBtn: $('addInspectedPresetBtn'),
  anchorList: $('anchorList'), addAnchorBtn: $('addAnchorBtn'), sortAnchorsBtn: $('sortAnchorsBtn'), addOutfitBtn: $('addOutfitBtn'), saveAnchorBtn: $('saveAnchorBtn'), anchorDialog: $('anchorDialog'), anchorForm: $('anchorForm'), anchorDialogTitle: $('anchorDialogTitle'), anchorId: $('anchorId'), anchorName: $('anchorName'), anchorPrompt: $('anchorPrompt'), anchorNegative: $('anchorNegative'), anchorOutfitList: $('anchorOutfitList'),
  outfitDialog: $('outfitDialog'), outfitForm: $('outfitForm'), outfitName: $('outfitName'), outfitPrompt: $('outfitPrompt'), outfitCharacterList: $('outfitCharacterList'), saveOutfitBtn: $('saveOutfitBtn'),
  workbenchOutfitPicker: $('workbenchOutfitPicker'),
  galleryGrid: $('galleryGrid'), galleryCount: $('galleryCount'), galleryPresetFilter: $('galleryPresetFilter'), galleryPagination: $('galleryPagination'), galleryPagedModeBtn: $('galleryPagedModeBtn'), galleryContinuousModeBtn: $('galleryContinuousModeBtn'), importGalleryBtn: $('importGalleryBtn'), importGalleryFile: $('importGalleryFile'), clearGalleryBtn: $('clearGalleryBtn'), selectAllGalleryBtn: $('selectAllGalleryBtn'), batchDeleteGalleryBtn: $('batchDeleteGalleryBtn'),
  galleryViewer: $('galleryViewer'), galleryViewerImage: $('galleryViewerImage'), galleryViewerDelete: $('galleryViewerDelete'), galleryViewerClose: $('galleryViewerClose'), galleryViewerPrev: $('galleryViewerPrev'), galleryViewerNext: $('galleryViewerNext'), galleryViewerCounter: $('galleryViewerCounter'), galleryViewerMeta: $('galleryViewerMeta'),
  galleryExportProgressWrap: $('galleryExportProgressWrap'), galleryExportProgressBar: $('galleryExportProgressBar'), galleryExportProgressText: $('galleryExportProgressText'), galleryExportProgressPercent: $('galleryExportProgressPercent'), downloadGalleryZipBtn: $('downloadGalleryZipBtn'),
  apiPresetSelect: $('apiPresetSelect'), renameApiPresetBtn: $('renameApiPresetBtn'), deleteApiPresetBtn: $('deleteApiPresetBtn'),
  renameApiPresetDialog: $('renameApiPresetDialog'), renameApiPresetForm: $('renameApiPresetForm'), renameApiPresetInput: $('renameApiPresetInput'), saveApiPresetNameBtn: $('saveApiPresetNameBtn'),
  apiFormat: $('apiFormat'), endpoint: $('endpoint'), apiKey: $('apiKey'), rememberKey: $('rememberKey'), keepNaiMetadata: $('keepNaiMetadata'), toggleKeyBtn: $('toggleKeyBtn'), testBtn: $('testBtn'), saveSettingsBtn: $('saveSettingsBtn'), exportGalleryZipBtn: $('exportGalleryZipBtn'), exportConfigBtn: $('exportConfigBtn'), importConfigBtn: $('importConfigBtn'), importConfigFile: $('importConfigFile'), settingsStatus: $('settingsStatus'),
  deleteConfirmDialog: $('deleteConfirmDialog'), deleteConfirmTitle: $('deleteConfirmTitle'), deleteConfirmText: $('deleteConfirmText'), cancelDeleteBtn: $('cancelDeleteBtn'), confirmDeleteBtn: $('confirmDeleteBtn'),
  watermarkFile: $('watermarkFile'), uploadWatermarkBtn: $('uploadWatermarkBtn'), removeWatermarkBtn: $('removeWatermarkBtn'), watermarkPresetSelect: $('watermarkPresetSelect'), renameWatermarkBtn: $('renameWatermarkBtn'), renameWatermarkDialog: $('renameWatermarkDialog'), renameWatermarkForm: $('renameWatermarkForm'), renameWatermarkInput: $('renameWatermarkInput'), watermarkMode: $('watermarkMode'), watermarkBlendMode: $('watermarkBlendMode'), watermarkLogoOptions: $('watermarkLogoOptions'), watermarkPositionBtn: $('watermarkPositionBtn'), watermarkPositionDialog: $('watermarkPositionDialog'), watermarkPositionStage: $('watermarkPositionStage'), watermarkPositionCanvas: $('watermarkPositionCanvas'), watermarkPositionLogo: $('watermarkPositionLogo'), saveWatermarkPositionBtn: $('saveWatermarkPositionBtn'), watermarkScale: $('watermarkScale'), watermarkScaleValue: $('watermarkScaleValue'), watermarkOpacity: $('watermarkOpacity'), watermarkOpacityValue: $('watermarkOpacityValue'), watermarkPreviewWrap: $('watermarkPreviewWrap'), watermarkPreview: $('watermarkPreview'), watermarkStatus: $('watermarkStatus'),
  referenceModelHint: $('referenceModelHint'), referenceFidelityRow: $('referenceFidelityRow'), referenceEnabled: $('referenceEnabled'), referenceFile: $('referenceFile'), uploadReferenceBtn: $('uploadReferenceBtn'), removeReferenceBtn: $('removeReferenceBtn'), referencePreviewWrap: $('referencePreviewWrap'), referencePreview: $('referencePreview'), referenceStatus: $('referenceStatus'), referenceMode: $('referenceMode'), referenceStrength: $('referenceStrength'), referenceStrengthValue: $('referenceStrengthValue'), referenceFidelity: $('referenceFidelity'), referenceFidelityValue: $('referenceFidelityValue'),
  vibeEnabled: $('vibeEnabled'), vibeFile: $('vibeFile'), uploadVibeBtn: $('uploadVibeBtn'), removeVibeBtn: $('removeVibeBtn'), vibePreviewWrap: $('vibePreviewWrap'), vibePreview: $('vibePreview'), vibeStatus: $('vibeStatus'), vibeStackSummary: $('vibeStackSummary'), vibeItemsEditor: $('vibeItemsEditor'), vibePresetSelect: $('vibePresetSelect'), loadVibePresetBtn: $('loadVibePresetBtn'), appendVibePresetBtn: $('appendVibePresetBtn'), saveVibePresetBtn: $('saveVibePresetBtn'), deleteVibePresetBtn: $('deleteVibePresetBtn'), vibeStrength: $('vibeStrength'), vibeStrengthValue: $('vibeStrengthValue'), vibeInformation: $('vibeInformation'), vibeInformationValue: $('vibeInformationValue'),
  toast: $('toast')
};

let settings = {};
let presets = [];
let defaultPrompts = { positive:'', negative:'' };
let anchors = [];
let apiPresets = [];
let quickWords = [];
let quickWordCategories = [];
let promptChunks = [];
let quickWordsActiveCategory = '';
let selectedAnchorIds = [];
let selectedOutfitIds = {};
const GALLERY_PAGE_SIZE = 30;
const VIBE_LIMIT = 16;
let galleryBatchMode = false;
let selectedGalleryIds = new Set();
let galleryPage = 1;
let galleryPresetFilter = '';
let presetTagFilters = new Set();
let selectedPresetTagIds = new Set();
let presetBatchMode = false;
let selectedPresetIds = new Set();
let presetVisibleIds = [];
let galleryFilteredIds = [];
let galleryBrowseMode = localStorage.getItem(GALLERY_BROWSE_MODE_KEY) === 'continuous' ? 'continuous' : 'paged';
let galleryViewerItems = [];
let galleryViewerIndex = -1;
let galleryViewerObjectUrl = null;
let galleryViewerPointerStartX = null;
let galleryViewerPointerStartY = null;
let pendingDeleteAction = null;
let currentObjectUrl = null;
let currentResultBlob = null;
let currentResultGalleryId = null;
let currentSeed = '';
let busy = false;
let toastTimer = null;
let sceneInsertSelection = null;
let pendingActualPrompt = null;
let currentWatermarkAsset = null;
let watermarkPreviewUrl = null;
let watermarkPositionDraft = null;
let watermarkPositionShape = 'portrait';
let watermarkScaleDraft = null;
let watermarkDragActive = false;
let watermarkDragPointerId = null;
let watermarkDragOffsetX = 0;
let watermarkDragOffsetY = 0;
const watermarkPointers = new Map();
let watermarkPinchStartDistance = 0;
let watermarkPinchStartScale = 24;
let currentReferenceAsset = null;
let currentVibeAsset = null;
let referencePreviewUrl = null;
let vibePreviewUrl = null;
let naiInspectPreviewUrl = null;
let currentNaiInspect = null;
let presetCoverPreviewUrl = null;
let presetCoverChange = { mode:'keep', blob:null };
let presetCoverPickerObserver = null;
const presetCoverPickerUrls = new Set();
let zipWorkerReady = false;
let zipWorkerInitPromise = null;
let preparedGalleryZip = null;
let sortMode = '';
let sortDragState = null;
let activeSortHost = null;
const pendingHostDownloads = new Map();



function pingZipWorker(){
  return new Promise((resolve)=>{
    const worker=navigator.serviceWorker?.controller;
    if(!worker){ resolve(false); return; }
    const channel=new MessageChannel();
    const timer=setTimeout(()=>resolve(false),900);
    channel.port1.onmessage=(event)=>{
      clearTimeout(timer);
      resolve(Boolean(event.data?.ok&&event.data?.feature==='isolde-zip-stream-v2'));
    };
    try{
      worker.postMessage({type:'ISOLDE_ZIP_PING'},[channel.port2]);
    }catch{
      clearTimeout(timer);
      resolve(false);
    }
  });
}
async function initZipWorker(){
  if(zipWorkerInitPromise) return zipWorkerInitPromise;
  zipWorkerInitPromise=(async()=>{
    if(!('serviceWorker' in navigator)||new URLSearchParams(location.search).has('embed')) return false;
    const btn=els.exportGalleryZipBtn;
    if(btn) btn.disabled=true;
    try{
      const reg=await navigator.serviceWorker.register('./sw.js?v=138',{updateViaCache:'none'});
      await reg.update().catch(()=>{});
      for(let i=0;i<24;i++){
        if(await pingZipWorker()){
          zipWorkerReady=true;
          return true;
        }
        await new Promise(r=>setTimeout(r,150));
      }
      return false;
    }finally{
      if(btn) btn.disabled=false;
    }
  })();
  return zipWorkerInitPromise;
}
function uid(prefix='id') {
  if (crypto?.randomUUID) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
function loadJson(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || '') || fallback; } catch { return fallback; }
}
function saveJson(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function loadSavedToken() {
  return String(localStorage.getItem(TOKEN_KEY) || '').trim();
}
function persistTokenIfRemembered() {
  const token = els.apiKey.value.trim();
  if (els.rememberKey.checked && token) localStorage.setItem(TOKEN_KEY, token);
}
function clearSavedToken() {
  localStorage.removeItem(TOKEN_KEY);
}
function rehydrateConnectionFields() {
  if (els.apiFormat.value === 'nai' && !els.endpoint.value.trim()) {
    els.endpoint.value = settings.endpoint || OFFICIAL_BASE;
  }
  if (els.rememberKey.checked && !els.apiKey.value.trim()) {
    const savedToken = loadSavedToken();
    if (savedToken) els.apiKey.value = savedToken;
  }
}
const themeMedia = window.matchMedia?.('(prefers-color-scheme: dark)');
let themeProbeTimer = null;

function isStandalonePwa() {
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function timeTheme(now = new Date()) {
  const hour = now.getHours();
  return hour >= 19 || hour < 7 ? 'dark' : 'light';
}

function systemTheme() {
  if (isStandalonePwa()) return timeTheme();
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readThemeOverride() {
  const raw = localStorage.getItem(THEME_KEY);
  if (!raw) return null;
  try {
    const saved = JSON.parse(raw);
    if ((saved?.theme === 'dark' || saved?.theme === 'light') &&
        (saved?.systemAtOverride === 'dark' || saved?.systemAtOverride === 'light')) {
      return saved;
    }
  } catch {
    if (raw === 'dark' || raw === 'light') {
      const saved = { theme: raw, systemAtOverride: systemTheme() };
      localStorage.setItem(THEME_KEY, JSON.stringify(saved));
      return saved;
    }
  }
  localStorage.removeItem(THEME_KEY);
  return null;
}

function saveThemeOverride(theme) {
  localStorage.setItem(THEME_KEY, JSON.stringify({
    theme: theme === 'dark' ? 'dark' : 'light',
    systemAtOverride: systemTheme()
  }));
}

function applyTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#111a23' : '#f3f7fb');
  if (els.themeToggle) {
    els.themeToggle.textContent = next === 'dark' ? '☀︎' : '☾';
    els.themeToggle.setAttribute('aria-label', next === 'dark' ? '临时切换到日间模式' : '临时切换到夜间模式');
    els.themeToggle.title = '临时切换主题，下次自动切换后恢复跟随';
  }
}

function syncThemeImmediately() {
  const saved = readThemeOverride();
  applyTheme(saved?.theme || systemTheme());
}

function followSystemTheme(theme = systemTheme()) {
  clearTimeout(themeProbeTimer);
  themeProbeTimer = null;
  localStorage.removeItem(THEME_KEY);
  applyTheme(theme);
}

function verifySystemThemeAfterResume() {
  clearTimeout(themeProbeTimer);
  const saved = readThemeOverride();

  if (!saved) {
    applyTheme(systemTheme());
    return;
  }

  // Keep manual choice while iOS/PWA settles after opening/foregrounding.
  applyTheme(saved.theme);

  const samples = [systemTheme()];
  setTimeout(() => samples.push(systemTheme()), 260);
  setTimeout(() => samples.push(systemTheme()), 760);
  themeProbeTimer = setTimeout(() => {
    samples.push(systemTheme());
    themeProbeTimer = null;

    const stable = samples.length === 4 && samples.every((value) => value === samples[0]);
    if (!stable) {
      verifySystemThemeAfterResume();
      return;
    }

    const confirmed = samples[0];
    if (confirmed !== saved.systemAtOverride) followSystemTheme(confirmed);
    else applyTheme(saved.theme);
  }, 1450);
}

function handleSystemThemeChange(event) {
  const next = isStandalonePwa()
    ? timeTheme()
    : (typeof event?.matches === 'boolean'
      ? (event.matches ? 'dark' : 'light')
      : systemTheme());
  followSystemTheme(next);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2300);
}
function setConnectionState(kind, text) {
  els.connectionBanner.classList.remove('ready','error');
  els.miniStatus.classList.remove('ready','error');
  if (kind) { els.connectionBanner.classList.add(kind); els.miniStatus.classList.add(kind); }
  els.connectionText.textContent = text;
  els.miniStatus.textContent = kind === 'ready' ? '已连接' : kind === 'error' ? '异常' : '未连接';
}
function clampNumber(v,min,max,fallback) {
  const n = Number(v); return Number.isFinite(n) ? Math.max(min,Math.min(max,n)) : fallback;
}
function updateGuidanceRescaleUi() {
  if (!els.guidanceRescale) return;
  const value = clampNumber(els.guidanceRescale.value,0,1,.32);
  els.guidanceRescale.value = String(value);
  if (els.guidanceRescaleValue) els.guidanceRescaleValue.textContent = value.toFixed(2);
  const unsupported = els.model?.value?.includes('full-medium');
  els.guidanceRescale.disabled = Boolean(unsupported);
  if (els.guidanceRescaleHint) {
    els.guidanceRescaleHint.textContent = unsupported
      ? 'V5 Full Medium 不支持 Prompt Guidance Rescale。'
      : '高 CFG 时缓和过饱和和过硬的颜色边缘。';
    els.guidanceRescaleHint.classList.toggle('warning',Boolean(unsupported));
  }
}
function randomSeed() {
  const a = new Uint32Array(1);
  if (crypto?.getRandomValues) { crypto.getRandomValues(a); return String(a[0]); }
  return String(Math.floor(Math.random()*4294967296));
}
function normalizeBase(raw) {
  let url = (raw || '').trim().replace(/\/+$/, '');
  if (!url) url = OFFICIAL_BASE;
  if (!/^https?:\/\//i.test(url)) throw new Error('接口地址需要以 http:// 或 https:// 开头');
  return url
    .replace(/\/v1\/images\/generations$/i,'')
    .replace(/\/v1\/chat\/completions$/i,'')
    .replace(/\/images\/generations$/i,'')
    .replace(/\/chat\/completions$/i,'')
    .replace(/\/ai\/generate-image$/i,'')
    .replace(/\/v1$/i,'')
    .replace(/\/+$/,'');
}
function apiFormatLabel() {
  return 'NovelAI / NAI 中转';
}
function resolvedApiFormat() {
  return 'nai';
}
function normalizedEndpoint(_format, raw) {
  return normalizeBase(raw);
}
function isOfficialBase(base) {
  try { return normalizeBase(base) === OFFICIAL_BASE; } catch { return false; }
}
function naiFetchBase(raw) {
  const base = normalizeBase(raw);
  return isOfficialBase(base) ? NAI_PROXY_BASE : base;
}
function naiFeatureBase(raw) {
  let base=normalizeBase(raw);
  if(isOfficialBase(base)) return NAI_PROXY_BASE;
  base=base
    .replace(/\/v1\/chat\/completions$/i,'')
    .replace(/\/v1\/images\/generations$/i,'')
    .replace(/\/chat\/completions$/i,'')
    .replace(/\/images\/generations$/i,'')
    .replace(/\/v1beta\/models\/[^/]+:generateContent$/i,'')
    .replace(/\/v1beta\/models\/[^/]+$/i,'')
    .replace(/\/v1$/i,'')
    .replace(/\/+$/,'');
  return base;
}
function updateEndpointUi() {
  if (els.apiFormat.value === 'nai' && !els.endpoint.value.trim()) els.endpoint.value = OFFICIAL_BASE;
}
function apiPresetDefaultLabel(item) {
  const label=apiFormatLabel(item?.apiFormat || 'nai');
  try {
    const host = new URL(item.endpoint).host || item.endpoint;
    return `${label} · ${host}`;
  } catch {
    return `${label} · ${item.endpoint || '未命名'}`;
  }
}
function apiPresetLabel(item) {
  return String(item?.name || '').trim() || apiPresetDefaultLabel(item);
}
function renderApiPresets() {
  if (!els.apiPresetSelect) return;
  const current = settings.apiPresetId || els.apiPresetSelect.value || '';
  els.apiPresetSelect.innerHTML = '<option value="">选择已保存的 API 预设</option>';
  for (const item of apiPresets) {
    const option = document.createElement('option');
    option.value = item.id;
    option.textContent = apiPresetLabel(item);
    els.apiPresetSelect.appendChild(option);
  }
  els.apiPresetSelect.value = apiPresets.some(item => item.id === current) ? current : '';
  const hasCurrent = Boolean(els.apiPresetSelect.value);
  if (els.renameApiPresetBtn) els.renameApiPresetBtn.disabled = !hasCurrent;
  if (els.deleteApiPresetBtn) els.deleteApiPresetBtn.disabled = !hasCurrent;
}
function saveCurrentApiPreset() {
  const endpoint = normalizeBase(els.endpoint.value);
  const apiFormat = 'nai';
  const token = els.rememberKey.checked ? (els.apiKey.value.trim() || loadSavedToken()) : '';
  let item = apiPresets.find(p => normalizeBase(p.endpoint||'') === endpoint);
  if (!item) {
    item = { id: uid('api'), apiFormat, endpoint, token, rememberKey: els.rememberKey.checked, updatedAt: Date.now() };
    apiPresets.unshift(item);
  } else {
    Object.assign(item, { token, rememberKey: els.rememberKey.checked, updatedAt: Date.now() });
  }
  saveJson(API_PRESETS_KEY, apiPresets);
  settings.apiPresetId = item.id;
  saveJson(SETTINGS_KEY, settings);
  renderApiPresets();
  els.apiPresetSelect.value = item.id;
  els.deleteApiPresetBtn.disabled = false;
  return item;
}
function applyApiPreset(id) {
  const item = apiPresets.find(p => p.id === id);
  if (!item) return;
  els.apiFormat.value = 'nai';
  els.endpoint.value = normalizeBase(item.endpoint || OFFICIAL_BASE);
  els.rememberKey.checked = item.rememberKey !== false;
  els.apiKey.value = item.token || '';
  if (els.rememberKey.checked && item.token) localStorage.setItem(TOKEN_KEY, item.token);
  else clearSavedToken();
  settings.apiPresetId = item.id;
  updateEndpointUi();
  saveSettings();
  els.settingsStatus.className = 'settings-status ok';
  els.settingsStatus.textContent = `已切换到 ${apiPresetLabel(item)}`;
  setConnectionState(item.token ? 'ready' : '', item.token ? 'API 预设已载入' : 'API 预设已载入 · 等待 Token');
  renderApiPresets();
}
function openRenameApiPreset() {
  const id = els.apiPresetSelect?.value;
  const item = apiPresets.find(p => p.id === id);
  if (!item) return;
  els.renameApiPresetInput.value = String(item.name || '').trim() || apiPresetDefaultLabel(item);
  els.renameApiPresetDialog.showModal();
  requestAnimationFrame(() => { els.renameApiPresetInput.focus(); els.renameApiPresetInput.select(); });
}
function saveRenamedApiPreset(event) {
  event?.preventDefault?.();
  const id = els.apiPresetSelect?.value;
  const item = apiPresets.find(p => p.id === id);
  if (!item) { els.renameApiPresetDialog.close(); return; }
  const name = els.renameApiPresetInput.value.trim();
  if (!name) { els.renameApiPresetInput.focus(); return; }
  item.name = name.slice(0,60);
  item.updatedAt = Date.now();
  saveJson(API_PRESETS_KEY, apiPresets);
  renderApiPresets();
  els.apiPresetSelect.value = id;
  settings.apiPresetId = id;
  saveJson(SETTINGS_KEY, settings);
  els.renameApiPresetDialog.close();
  showToast('API 预设名称已修改');
}
function deleteCurrentApiPreset() {
  const id = els.apiPresetSelect?.value;
  const item = apiPresets.find(p => p.id === id);
  if (!item) return;
  requestDeleteConfirmation({
    title:'删除这个 API 预设？',
    message:`将删除「${apiPresetLabel(item)}」预设，不会影响已生成的图片。`,
    confirmText:'删除预设',
    action:async()=>{
      apiPresets = apiPresets.filter(p => p.id !== id);
      saveJson(API_PRESETS_KEY, apiPresets);
      if (settings.apiPresetId === id) settings.apiPresetId = '';
      saveJson(SETTINGS_KEY, settings);
      renderApiPresets();
      showToast('API 预设已删除');
    }
  });
}
function requestDeleteConfirmation({title='确认删除？', message='', confirmText='确认删除', action}) {
  pendingDeleteAction = action;
  els.deleteConfirmTitle.textContent = title;
  els.deleteConfirmText.textContent = message;
  els.confirmDeleteBtn.textContent = confirmText;
  els.confirmDeleteBtn.disabled = false;
  els.cancelDeleteBtn.disabled = false;
  els.deleteConfirmDialog.showModal();
}
function normalizePresetTags(value) {
  const source = Array.isArray(value)
    ? value
    : typeof value === 'string'
      ? value.split(/[，,;；\n]+/)
      : value == null
        ? []
        : [value];
  const seen = new Set();
  const out = [];
  for (const part of source) {
    const tag = String(part || '').trim().replace(/^#+/, '').slice(0, 32);
    if (!tag || seen.has(tag)) continue;
    seen.add(tag);
    out.push(tag);
  }
  return out.slice(0, 24);
}
function clonePortableValue(value) {
  try { return JSON.parse(JSON.stringify(value)); }
  catch { return value && typeof value === 'object' ? { ...value } : value; }
}
function loadState() {
  settings = loadJson(SETTINGS_KEY, {});
  presets = loadJson(PRESETS_KEY, []).filter(item=>item&&typeof item==='object').map(item=>({
    ...item,
    tags: normalizePresetTags(item.tags)
  }));
  saveJson(PRESETS_KEY, presets);
  const savedDefaultPrompts = loadJson(DEFAULT_PROMPTS_KEY, {});
  defaultPrompts = {
    positive: String(savedDefaultPrompts?.positive || ''),
    negative: String(savedDefaultPrompts?.negative || '')
  };
  anchors = loadJson(ANCHORS_KEY, []).filter(item=>item&&typeof item==='object').map(item=>({
    ...item,
    negative: String(item.negative ?? item.negativePrompt ?? '')
  }));
  saveJson(ANCHORS_KEY, anchors);
  apiPresets = loadJson(API_PRESETS_KEY, []).map(item=>({
    ...item,
    apiFormat:'nai',
    endpoint:normalizeBase(item?.endpoint || OFFICIAL_BASE)
  }));
  saveJson(API_PRESETS_KEY, apiPresets);
  quickWords = loadJson(QUICK_WORDS_KEY, []);
  quickWordCategories = loadJson(QUICK_WORD_CATEGORIES_KEY, []);
  promptChunks = loadJson(PROMPT_CHUNKS_KEY, []).filter(item=>item&&typeof item==='object').map(item=>({
    id:String(item.id||uid('chunk')),
    name:String(item.name||'').trim().slice(0,80),
    prompt:String(item.prompt||''),
    updatedAt:Number(item.updatedAt)||Date.now()
  })).filter(item=>item.name&&item.prompt.trim());
  saveJson(PROMPT_CHUNKS_KEY,promptChunks);

  const oldSamples = new Map([
    ['特写','close-up, face focus'],
    ['全身','full body'],
    ['哭哭','crying, teary eyes'],
    ['仰拍','low angle'],
    ['回头','looking back over shoulder'],
    ['伸手','reaching toward camera']
  ]);
  quickWords = quickWords.filter(item => {
    const sample = oldSamples.get(String(item?.name||'').trim());
    return !(sample && String(item?.prompt||'').trim() === sample && !String(item?.categoryId||'').trim() && !String(item?.category||'').trim());
  });

  // Migrate old string categories into independent category objects.
  const categoryByName = new Map(quickWordCategories.map(item => [String(item?.name||'').trim(), item]).filter(([name])=>name));
  for (const item of quickWords) {
    if (item.categoryId && quickWordCategories.some(category=>category.id===item.categoryId)) continue;
    const oldName = String(item.category||'').trim();
    if (!oldName) continue;
    let category = categoryByName.get(oldName);
    if (!category) {
      category = {id:uid('qwc'),name:oldName,createdAt:Date.now()};
      quickWordCategories.push(category);
      categoryByName.set(oldName,category);
    }
    item.categoryId = category.id;
    delete item.category;
  }
  quickWords = quickWords.filter(item => item.categoryId && quickWordCategories.some(category=>category.id===item.categoryId));
  saveJson(QUICK_WORDS_KEY, quickWords);
  saveJson(QUICK_WORD_CATEGORIES_KEY, quickWordCategories);
  quickWordsActiveCategory = quickWordCategories[0]?.id || '';

  if (!presets.length) {
    presets = [{
      id: uid('preset'),
      name: '基础质量',
      positive: '',
      negative: '',
      createdAt: Date.now()
    }];
    saveJson(PRESETS_KEY, presets);
  }
  selectedAnchorIds = Array.isArray(settings.selectedAnchorIds) ? settings.selectedAnchorIds.filter(id=>anchors.some(anchor=>anchor.id===id)) : [];
  selectedOutfitIds = settings.selectedOutfitIds && typeof settings.selectedOutfitIds === 'object' && !Array.isArray(settings.selectedOutfitIds)
    ? {...settings.selectedOutfitIds}
    : {};
  for (const [anchorId,outfitId] of Object.entries(selectedOutfitIds)) {
    const anchor=anchors.find(item=>item.id===anchorId);
    const outfits=Array.isArray(anchor?.outfits)?anchor.outfits:[];
    if(!anchor||!outfits.some(item=>item?.id===outfitId)) delete selectedOutfitIds[anchorId];
  }
  settings.apiFormat = 'nai';
  els.apiFormat.value = 'nai';
  els.endpoint.value = normalizeBase(settings.endpoint || OFFICIAL_BASE);
  const legacyToken = settings.rememberKey === false ? '' : String(settings.apiKey || '').trim();
  const savedToken = loadSavedToken() || legacyToken;
  els.apiKey.value = savedToken;
  els.rememberKey.checked = settings.rememberKey !== false;
  if (!loadSavedToken() && legacyToken) localStorage.setItem(TOKEN_KEY, legacyToken);
  if (Object.prototype.hasOwnProperty.call(settings, 'apiKey')) {
    delete settings.apiKey;
    saveJson(SETTINGS_KEY, settings);
  }
  els.model.value = settings.model || 'nai-diffusion-5-full';
  els.sampler.value = settings.sampler || 'k_euler_ancestral';
  els.width.value = settings.width || 1024;
  els.height.value = settings.height || 1024;
  els.steps.value = settings.steps || 28;
  els.cfg.value = settings.cfg ?? 5;
  els.guidanceRescale.value = String(clampNumber(settings.guidanceRescale,0,1,.32));
  updateGuidanceRescaleUi();
  els.seed.value = '';
  els.qualityTags.value = settings.qualityTags || 'masterpiece, best quality, very aesthetic';
  els.qualityPosition.value = settings.qualityPosition || 'prefix';
  els.scenePrompt.value = settings.scenePrompt || '';
  els.extraNegative.value = settings.extraNegative || '';
  if(els.ucPresetMode)els.ucPresetMode.value=['off','heavy','light','human','furry'].includes(settings.ucPresetMode)?settings.ucPresetMode:'off';
  if(els.transparentBg)els.transparentBg.checked=settings.transparentBg===true;
  if(els.datasetMode)els.datasetMode.value=['anime','furry','background'].includes(settings.datasetMode)?settings.datasetMode:'anime';
  if(els.complexityMode)els.complexityMode.value=['off','low','medium','high','ultra'].includes(settings.complexityMode)?settings.complexityMode:'off';
  updateUcPresetUi();
  updateTransparentBgUi();
  updatePromptHelperUi();
  applyMediumEffortConstraints();
  els.watermarkOpacity.value = String(Number.isFinite(Number(settings.watermarkOpacity)) ? Math.max(0,Math.min(100,Number(settings.watermarkOpacity))) : 100);
  els.watermarkOpacityValue.textContent = `${els.watermarkOpacity.value}%`;
  if (els.watermarkMode) els.watermarkMode.value = 'auto';
  if (els.watermarkBlendMode) els.watermarkBlendMode.value = settings.watermarkBlendMode === 'multiply' ? 'multiply' : 'source-over';
  settings.watermarkLogoPositions = normalizeWatermarkLogoPositions(settings.watermarkLogoPositions);
  settings.watermarkLogoScales = normalizeWatermarkLogoScales(settings.watermarkLogoScales,settings.watermarkScale);
  if (els.watermarkScale) els.watermarkScale.value = String(settings.watermarkLogoScales.portrait);
  if (els.watermarkScaleValue) els.watermarkScaleValue.textContent = `${els.watermarkScale.value}%`;
  updateWatermarkModeUi();
  if (els.keepNaiMetadata) els.keepNaiMetadata.checked = settings.keepNaiMetadata === true;
  els.referenceEnabled.checked = settings.referenceEnabled === true;
  els.referenceMode.value = ['character','style','character&style'].includes(settings.referenceMode) ? settings.referenceMode : 'character';
  els.referenceStrength.value = String(clampNumber(settings.referenceStrength,0,5,.75));
  els.referenceFidelity.value = String(clampNumber(settings.referenceFidelity,0,1,1));
  els.referenceStrengthValue.textContent = Number(els.referenceStrength.value).toFixed(2);
  els.referenceFidelityValue.textContent = Number(els.referenceFidelity.value).toFixed(2);
  els.vibeEnabled.checked = settings.vibeEnabled === true;
  els.vibeStrength.value = String(clampNumber(settings.vibeStrength,0,1,.6));
  els.vibeInformation.value = String(clampNumber(settings.vibeInformation,.05,1,.7));
  els.vibeStrengthValue.textContent = Number(els.vibeStrength.value).toFixed(2);
  els.vibeInformationValue.textContent = Number(els.vibeInformation.value).toFixed(2);
  els.aspect.value = aspectFor(Number(els.width.value), Number(els.height.value));
  updateCustomSizeUi();
  updateEndpointUi();
  renderApiPresets();
  renderPresetSelect();
  renderPresetLibrary();
  renderAnchors();
  updateAssembly();
  if (els.apiKey.value) setConnectionState('ready', isOfficialBase(els.endpoint.value) ? 'NAI 官网 · Token 已保存' : '自定义接口 · Token 已保存');
  else setConnectionState('', 'NAI 官网 · 等待 Token');
}
function updateWatermarkModeUi(){
  const isLogo=(els.watermarkMode?.value||'auto')==='logo';
  els.watermarkLogoOptions?.classList.toggle('hidden',!isLogo);
}

function cloneWatermarkLogoPositions(value){
  const normalized=normalizeWatermarkLogoPositions(value);
  return {
    portrait:{...normalized.portrait},
    square:{...normalized.square},
    landscape:{...normalized.landscape},
  };
}
function normalizeWatermarkLogoScales(value,legacy){
  const fallback=clampNumber(legacy,8,80,24);
  const source=value&&typeof value==='object'?value:{};
  return {
    portrait:clampNumber(source.portrait,8,80,fallback),
    square:clampNumber(source.square,8,80,fallback),
    landscape:clampNumber(source.landscape,8,80,fallback),
  };
}
function cloneWatermarkLogoScales(value,legacy){
  return {...normalizeWatermarkLogoScales(value,legacy)};
}
function currentWatermarkDraftScale(){
  return clampNumber(watermarkScaleDraft?.[watermarkPositionShape],8,80,24);
}
function syncWatermarkScaleControl(){
  const value=currentWatermarkDraftScale();
  if(els.watermarkScale)els.watermarkScale.value=String(Math.round(value));
  if(els.watermarkScaleValue)els.watermarkScaleValue.textContent=Math.round(value)+'%';
}
function layoutWatermarkPositionCanvas(){
  const stage=els.watermarkPositionStage;
  const canvas=els.watermarkPositionCanvas;
  if(!stage||!canvas)return;
  const ratios={portrait:3/4,square:1,landscape:4/3};
  const ratio=ratios[watermarkPositionShape]||1;
  const style=getComputedStyle(stage);
  const padX=(parseFloat(style.paddingLeft)||0)+(parseFloat(style.paddingRight)||0);
  const padY=(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0);
  const availableWidth=Math.max(120,stage.clientWidth-padX);
  const availableHeight=Math.max(160,stage.clientHeight-padY);
  let width=Math.min(availableWidth,availableHeight*ratio);
  let height=width/ratio;
  if(height>availableHeight){
    height=availableHeight;
    width=height*ratio;
  }
  canvas.style.width=Math.floor(width)+'px';
  canvas.style.height=Math.floor(height)+'px';
}
function layoutWatermarkPositionLogo(){
  const canvas=els.watermarkPositionCanvas;
  const logo=els.watermarkPositionLogo;
  if(!canvas||!logo||!watermarkPositionDraft)return;
  const point=watermarkPositionDraft[watermarkPositionShape]||{x:.5,y:.5};
  const rect=canvas.getBoundingClientRect();
  if(rect.width<=0||rect.height<=0)return;
  const scale=currentWatermarkDraftScale()/100;
  const naturalWidth=Math.max(1,logo.naturalWidth||1);
  const naturalHeight=Math.max(1,logo.naturalHeight||1);
  const factor=Math.min(rect.width*scale/naturalWidth,rect.height*scale/naturalHeight);
  logo.style.width=Math.max(1,naturalWidth*factor)+'px';
  logo.style.height=Math.max(1,naturalHeight*factor)+'px';
  logo.style.left=(point.x*100)+'%';
  logo.style.top=(point.y*100)+'%';
}
function renderWatermarkPositionEditor(){
  if(!els.watermarkPositionStage||!watermarkPositionDraft)return;
  els.watermarkPositionStage.dataset.shape=watermarkPositionShape;
  document.querySelectorAll('[data-watermark-shape]').forEach(button=>{
    button.classList.toggle('active',button.dataset.watermarkShape===watermarkPositionShape);
  });
  syncWatermarkScaleControl();
  requestAnimationFrame(()=>{
    layoutWatermarkPositionCanvas();
    layoutWatermarkPositionLogo();
  });
}
function openWatermarkPositionEditor(){
  if(!currentWatermarkAsset?.blob){
    showToast('先选择水印');
    return;
  }
  watermarkPositionDraft=cloneWatermarkLogoPositions(settings.watermarkLogoPositions);
  watermarkScaleDraft=cloneWatermarkLogoScales(settings.watermarkLogoScales,settings.watermarkScale);
  syncWatermarkScaleControl();
  watermarkPositionShape=watermarkShapeForDimensions(Number(els.width?.value)||1,Number(els.height?.value)||1);
  if(els.watermarkPositionLogo){
    els.watermarkPositionLogo.src=els.watermarkPreview?.src||watermarkPreviewUrl||'';
  }
  els.watermarkPositionDialog?.showModal();
  renderWatermarkPositionEditor();
  requestAnimationFrame(()=>{
    layoutWatermarkPositionCanvas();
    layoutWatermarkPositionLogo();
  });
}
function moveWatermarkPositionFromPointer(event){
  const canvas=els.watermarkPositionCanvas;
  const logo=els.watermarkPositionLogo;
  if(!canvas||!logo||!watermarkPositionDraft)return;
  const rect=canvas.getBoundingClientRect();
  const logoRect=logo.getBoundingClientRect();
  if(rect.width<=0||rect.height<=0)return;
  const centerX=event.clientX-watermarkDragOffsetX;
  const centerY=event.clientY-watermarkDragOffsetY;
  const halfX=Math.min(.48,logoRect.width/(2*rect.width));
  const halfY=Math.min(.48,logoRect.height/(2*rect.height));
  const x=clampNumber((centerX-rect.left)/rect.width,halfX,1-halfX,.5);
  const y=clampNumber((centerY-rect.top)/rect.height,halfY,1-halfY,.5);
  watermarkPositionDraft[watermarkPositionShape]={x,y};
  logo.style.left=(x*100)+'%';
  logo.style.top=(y*100)+'%';
}
function watermarkPointerDistance(){
  const points=[...watermarkPointers.values()];
  if(points.length<2)return 0;
  return Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y);
}
function setWatermarkScaleDraft(value){
  if(!watermarkScaleDraft)watermarkScaleDraft=cloneWatermarkLogoScales(settings.watermarkLogoScales,settings.watermarkScale);
  watermarkScaleDraft[watermarkPositionShape]=clampNumber(value,8,80,24);
  syncWatermarkScaleControl();
  layoutWatermarkPositionLogo();
}
function watermarkCanvasPointerDown(event){
  const canvas=els.watermarkPositionCanvas;
  const logo=els.watermarkPositionLogo;
  if(!canvas||!logo||!watermarkPositionDraft)return;
  watermarkPointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  try{canvas.setPointerCapture?.(event.pointerId);}catch{}
  if(watermarkPointers.size===1&&event.target===logo){
    const logoRect=logo.getBoundingClientRect();
    watermarkDragActive=true;
    watermarkDragPointerId=event.pointerId;
    watermarkDragOffsetX=event.clientX-(logoRect.left+logoRect.width/2);
    watermarkDragOffsetY=event.clientY-(logoRect.top+logoRect.height/2);
  }else if(watermarkPointers.size>=2){
    watermarkDragActive=false;
    watermarkDragPointerId=null;
    watermarkPinchStartDistance=watermarkPointerDistance();
    watermarkPinchStartScale=currentWatermarkDraftScale();
  }
  event.preventDefault();
}
function watermarkCanvasPointerMove(event){
  if(!watermarkPointers.has(event.pointerId))return;
  watermarkPointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  if(watermarkPointers.size>=2){
    const distance=watermarkPointerDistance();
    if(watermarkPinchStartDistance>0&&distance>0){
      setWatermarkScaleDraft(watermarkPinchStartScale*(distance/watermarkPinchStartDistance));
    }
    event.preventDefault();
    return;
  }
  if(watermarkDragActive&&event.pointerId===watermarkDragPointerId){
    moveWatermarkPositionFromPointer(event);
    event.preventDefault();
  }
}
function watermarkCanvasPointerEnd(event){
  watermarkPointers.delete(event.pointerId);
  if(event.pointerId===watermarkDragPointerId){
    watermarkDragActive=false;
    watermarkDragPointerId=null;
  }
  if(watermarkPointers.size<2){
    watermarkPinchStartDistance=0;
  }else{
    watermarkPinchStartDistance=watermarkPointerDistance();
    watermarkPinchStartScale=currentWatermarkDraftScale();
  }
}

function saveSettings() {
  const { apiKey: _legacyApiKey, watermarkPosition: _legacyWatermarkPosition, watermarkScale: _legacyWatermarkScale, watermarkMode: _legacyWatermarkMode, ...safeSettings } = settings;
  settings = {
    ...safeSettings,
    apiFormat: 'nai',
    endpoint: normalizeBase(els.endpoint.value.trim() || OFFICIAL_BASE),
    rememberKey: els.rememberKey.checked,
    model: els.model.value, sampler: els.sampler.value,
    width: Number(els.width.value), height: Number(els.height.value),
    steps: Number(els.steps.value), cfg: Number(els.cfg.value), guidanceRescale: Number(els.guidanceRescale.value),
    qualityTags: els.qualityTags.value.trim(),
    qualityPosition: els.qualityPosition.value,
    scenePrompt: els.scenePrompt.value,
    extraNegative: els.extraNegative.value,
    ucPresetMode: els.ucPresetMode?.value || 'off',
    transparentBg: els.transparentBg?.checked === true,
    datasetMode: els.datasetMode?.value || 'anime',
    complexityMode: els.complexityMode?.value || 'off',
    watermarkOpacity: Number(els.watermarkOpacity.value),
    watermarkBlendMode: els.watermarkBlendMode?.value === 'multiply' ? 'multiply' : 'source-over',
    watermarkLogoPositions: normalizeWatermarkLogoPositions(settings.watermarkLogoPositions),
    watermarkLogoScales: normalizeWatermarkLogoScales(settings.watermarkLogoScales),
    watermarkAssetKey: String(settings.watermarkAssetKey || ''),
    keepNaiMetadata: els.keepNaiMetadata?.checked === true,
    referenceEnabled: els.referenceEnabled.checked,
    referenceMode: els.referenceMode.value,
    referenceStrength: Number(els.referenceStrength.value),
    referenceFidelity: Number(els.referenceFidelity.value),
    vibeEnabled: els.vibeEnabled.checked,
    vibeStrength: Number(els.vibeStrength.value),
    vibeInformation: Number(els.vibeInformation.value),
    presetId: els.presetSelect.value,
    selectedAnchorIds,
    selectedOutfitIds,
    apiPresetId: settings.apiPresetId || ''
  };
  saveJson(SETTINGS_KEY, settings);
}
function aspectFor(w,h) {
  const value = `${w}x${h}`;
  return [...els.aspect.options].some(o=>o.value===value) ? value : 'custom';
}
function updateCustomSizeUi() {
  const custom = els.aspect.value === 'custom';
  els.customSizeFields?.classList.toggle('hidden', !custom);
}
function setAspect(value) {
  if (value === 'custom') {
    updateCustomSizeUi();
    els.width?.focus();
    return;
  }
  const [w,h] = value.split('x').map(Number);
  els.width.value = w; els.height.value = h;
  updateCustomSizeUi();
  saveSettings();
}
function goView(name) {
  els.tabs.forEach(b => b.classList.toggle('active', b.dataset.view === name));
  els.views.forEach(v => v.classList.toggle('active', v.id === `view-${name}`));
  if (name === 'gallery') renderGallery();
  window.scrollTo({top:0,behavior:'smooth'});
}
function currentPreset() { return presets.find(p => p.id === els.presetSelect.value) || presets[0] || null; }
function selectedAnchors() { return anchors.filter(a => selectedAnchorIds.includes(a.id)); }
function cleanJoin(parts) {
  return parts.map(x=>(x||'').trim().replace(/^[,\s]+|[,\s]+$/g,'')).filter(Boolean).join(', ');
}
function anchorOutfits(anchor) {
  return Array.isArray(anchor?.outfits) ? anchor.outfits.filter(item=>item&&typeof item==='object') : [];
}
function selectedOutfit(anchor) {
  if(!anchor)return null;
  const id=selectedOutfitIds[anchor.id];
  return id ? anchorOutfits(anchor).find(item=>item.id===id) || null : null;
}
function outfitPromptForAnchor(anchor) {
  if(!anchor || !selectedAnchorIds.includes(anchor.id)) return '';
  return String(selectedOutfit(anchor)?.prompt||'').trim();
}
function anchorPromptWithOutfit(anchor) {
  return cleanJoin([String(anchor?.prompt||''), outfitPromptForAnchor(anchor)]);
}
function characterPlaceholderNames(text) {
  const names = new Set();
  String(text || '').replace(/\[([^\[\]\r\n]{1,100})\]/g, (match, rawName) => {
    const name = rawName.trim();
if (anchors.some(a => a.name === name)) names.add(name);
    return match;
  });
  return names;
}
function expandCharacterPlaceholders(text) {
  return String(text || '').replace(/\[([^\[\]\r\n]{1,100})\]/g, (match, rawName) => {
    const name = rawName.trim();
    const anchor = anchors.find(a => a.name === name);
    const prompt = anchorPromptWithOutfit(anchor).trim();
    return prompt || match;
  });
}


function datasetPromptTag() {
  const mode=String(els.datasetMode?.value||'anime');
  if(mode==='furry')return 'fur dataset';
  if(mode==='background'&&(String(els.model.value||'').startsWith('nai-diffusion-5')||String(els.model.value||'').startsWith('nai-diffusion-4-5')))return 'background dataset';
  return '';
}
function complexityPromptTag() {
  if(!String(els.model.value||'').startsWith('nai-diffusion-5'))return '';
  const mode=String(els.complexityMode?.value||'off');
  return ['low','medium','high','ultra'].includes(mode)?mode+' complexity':'';
}
function textRenderingLimit(model) {
  const name=String(model||'');
  if(name.includes('nai-diffusion-5-curated'))return 374;
  if(name.startsWith('nai-diffusion-5'))return 750;
  if(name.startsWith('nai-diffusion-4'))return 118;
  return 0;
}
function textBlockValue(prompt) {
  const text=String(prompt||'');
  const match=/\bTEXT\s*:/i.exec(text);
  return match?text.slice(match.index+match[0].length).replace(/^\s+/,''):'';
}
function updateTextRenderHint() {
  if(!els.textRenderHint)return;
  const body=textBlockValue(els.scenePrompt?.value||'');
  if(!body){
    els.textRenderHint.textContent='TEXT: 检测到时会显示当前模型的字符上限。';
    els.textRenderHint.classList.remove('warning');
    return;
  }
  const limit=textRenderingLimit(els.model.value);
  const count=[...body].length;
  els.textRenderHint.textContent=limit?'TEXT: '+count+' / '+limit+' 字符':'TEXT: '+count+' 字符';
  els.textRenderHint.classList.toggle('warning',Boolean(limit&&count>limit));
}
function updatePromptHelperUi() {
  const v5=String(els.model.value||'').startsWith('nai-diffusion-5');
  if(els.complexityMode)els.complexityMode.disabled=!v5;
  if(els.complexityHint)els.complexityHint.textContent=v5
    ? 'V5 官方 Complexity 标签：一般图可以从 high 开始试，特殊风格未必越高越好。'
    : 'Complexity 标签仅 V5 可用；当前模型不会注入。';
  updateTextRenderHint();
}
function applyMediumEffortConstraints() {
  const medium=String(els.model.value||'').includes('full-medium');
  if(els.steps){
    if(medium)els.steps.value='14';
    els.steps.disabled=medium;
  }
  if(els.sampler){
    if(medium)els.sampler.value='k_euler_ancestral';
    els.sampler.disabled=medium;
  }
}
function officialUcPresetText(model,mode='off') {
  const name=String(model||'');
  const choice=String(mode||'off');
  if(choice==='off'||name.includes('full-medium'))return '';
  const v5Heavy='lowres, artistic error, film grain, scan artifacts, worst quality, bad quality, jpeg artifacts, very displeasing, chromatic aberration, dithering, halftone, screentone, multiple views, logo, too many watermarks, negative space, blank page';
  const v5Light='lowres, bad hands, bad anatomy, artistic error, sepia, white haze, worst quality, very displeasing, jpeg artifacts, 0::ai-generated::';
  const v5Furry='{worst quality}, distracting watermark, unfinished, bad quality, {widescreen}, upscale, {sequence}, {{grandfathered content}}, blurred foreground, chromatic aberration, sketch, everyone, [sketch background], simple, [flat colors], ych (character), outline, multiple scenes, [[horror (theme)]], comic';
  const v5Human=v5Heavy+', @_@, mismatched pupils, glowing eyes, bad anatomy';
  if(name.startsWith('nai-diffusion-5')){
    if(choice==='heavy')return v5Heavy;
    if(choice==='light')return v5Light;
    if(choice==='human')return v5Human;
    if(choice==='furry')return v5Furry;
    return '';
  }
  if(name==='nai-diffusion-4-5-full'){
    if(choice==='heavy')return v5Heavy;
    if(choice==='light')return 'lowres, artistic error, scan artifacts, worst quality, bad quality, jpeg artifacts, multiple views, very displeasing, too many watermarks, negative space, blank page';
    if(choice==='human')return v5Human;
    if(choice==='furry')return v5Furry;
    return '';
  }
  if(name==='nai-diffusion-4-5-curated'){
    if(choice==='heavy')return 'blurry, lowres, upscaled, artistic error, film grain, scan artifacts, worst quality, bad quality, jpeg artifacts, very displeasing, chromatic aberration, halftone, multiple views, logo, too many watermarks, negative space, blank page';
    if(choice==='light')return 'blurry, lowres, upscaled, artistic error, scan artifacts, jpeg artifacts, logo, too many watermarks, negative space, blank page';
    if(choice==='human')return 'blurry, lowres, upscaled, artistic error, film grain, scan artifacts, bad anatomy, bad hands, worst quality, bad quality, jpeg artifacts, very displeasing, chromatic aberration, halftone, multiple views, logo, too many watermarks, @_@, mismatched pupils, glowing eyes, negative space, blank page';
    return '';
  }
  return '';
}
function updateUcPresetUi() {
  if(!els.ucPresetMode)return;
  const model=String(els.model.value||'');
  const medium=model.includes('full-medium');
  const furry=els.ucPresetMode.querySelector('option[value="furry"]');
  if(furry)furry.disabled=model==='nai-diffusion-4-5-curated'||medium;
  if(model==='nai-diffusion-4-5-curated'&&els.ucPresetMode.value==='furry')els.ucPresetMode.value='off';
  els.ucPresetMode.disabled=medium;
  if(els.ucPresetHint){
    if(medium)els.ucPresetHint.textContent='V5 Full Medium 官网不允许切换 UC 预设；这里会保持关闭。';
    else if(model==='nai-diffusion-4-5-curated')els.ucPresetHint.textContent='V4.5 Curated 官网没有 Furry Focus；其余预设可与自定义负面叠加。';
    else els.ucPresetHint.textContent='官网 UC 预设会放在你的预设负面与额外负面之前，可继续叠加自定义内容。';
  }
}
function transparentPromptTag() {
  return els.transparentBg?.checked && String(els.model.value||'').startsWith('nai-diffusion-5')
    ? 'transparent background'
    : '';
}
function updateTransparentBgUi() {
  if(!els.transparentBg)return;
  const supported=String(els.model.value||'').startsWith('nai-diffusion-5');
  els.transparentBg.disabled=!supported;
  if(els.transparentBgHint)els.transparentBgHint.textContent=supported
    ? 'V5 官网同款：生成时自动补 transparent background。'
    : '透明 Alpha 仅 V5 可用；切回 V5 后会恢复这个开关。';
}

function officialQualityTagsForModel(model,level='standard') {
  const name=String(model||'');
  if(name.startsWith('nai-diffusion-5')){
    return level==='light'
      ? 'very aesthetic, amazing quality, no text'
      : 'very aesthetic, masterpiece, no text';
  }
  if(name==='nai-diffusion-4-5-full') return 'location, very aesthetic, masterpiece, no text';
  if(name==='nai-diffusion-4-5-curated') return 'location, masterpiece, no text, -0.8::feet::, rating:general';
  return level==='light'
    ? 'very aesthetic, amazing quality, no text'
    : 'very aesthetic, masterpiece, no text';
}
function applyOfficialQualityPreset(level='standard') {
  const isV5=String(els.model.value||'').startsWith('nai-diffusion-5');
  els.qualityTags.value=officialQualityTagsForModel(els.model.value,level);
  els.qualityPosition.value='suffix';
  updateAssembly();
  if(level==='light'&&!isV5) showToast('当前模型官网只有一套质量词，已填入对应版本');
  else showToast(level==='light'?'已填入官网 Light Quality Tags':'已填入官网 Standard Quality Tags');
}
function promptChunkByName(name) {
  return promptChunks.find(item=>item.name===String(name||'').trim()) || null;
}
function expandPromptMacros(text,stack=[]) {
  const input=String(text||'');
  if(stack.length>16) throw new Error('Prompt Chunks 嵌套过深，请检查是否循环引用');
  return input.replace(/!macro:([^!\r\n]{1,100})!/g,(match,rawName)=>{
    const name=rawName.trim();
    const chunk=promptChunkByName(name);
    if(!chunk) throw new Error('找不到 Prompt Chunk「'+name+'」');
    if(stack.includes(name)) throw new Error('Prompt Chunk 循环引用：'+[...stack,name].join(' → '));
    return expandPromptMacros(chunk.prompt,[...stack,name]);
  });
}
function promptRandomIndex(length) {
  if(length<=1)return 0;
  try{
    if(crypto?.getRandomValues){
      const ceiling=Math.floor(0x100000000/length)*length;
      const value=new Uint32Array(1);
      do{crypto.getRandomValues(value);}while(value[0]>=ceiling);
      return value[0]%length;
    }
  }catch{}
  return Math.floor(Math.random()*length);
}
function expandLegacyBraceRandomizers(text) {
  let out=String(text||'');
  const braceBlock=/\{([^{}]+)\}/g;
  for(let pass=0;pass<32;pass++){
    let changed=false;
    out=out.replace(braceBlock,(match,body)=>{
      // Compatibility for pasted {A|B|C} choice pools.
      // Leave NovelAI emphasis / numeric emphasis / official ||...|| syntax alone.
      if(body.includes('::')||body.includes('||')) return match;
      const options=body.split('|').map(option=>option.trim());
      if(options.length<2||options.some(option=>!option)) return match;
      changed=true;
      return options[promptRandomIndex(options.length)];
    });
    if(!changed) break;
  }
  return out;
}
function expandPromptRandomizers(text) {
  const input=String(text||'');
  let out='',cursor=0;
  while(cursor<input.length){
    const start=input.indexOf('||',cursor);
    if(start<0){out+=input.slice(cursor);break;}
    const end=input.indexOf('||',start+2);
    if(end<0){
      // Common malformed close from pasted weighted blocks: ...||::
      // Drop only that dangling marker; preserve other stray || literally.
      if(/^\s*::/.test(input.slice(start+2))){
        out+=input.slice(cursor,start);
        cursor=start+2;
        continue;
      }
      out+=input.slice(cursor);
      break;
    }
    const body=input.slice(start+2,end);
    const options=body.split('|');
    if(options.length<2){
      out+=input.slice(cursor,start+2);
      cursor=start+2;
      continue;
    }
    out+=input.slice(cursor,start);
    out+=options[promptRandomIndex(options.length)];
    cursor=end+2;
  }
  return out;
}
function cleanupMaterializedPrompt(text) {
  const input=String(text||'');
  const match=/\bTEXT\s*:/i.exec(input);
  const visual=(match?input.slice(0,match.index):input)
    .replace(/(?:,\s*){2,}/g, ', ')
    .replace(/^[,\s]+|[,\s]+$/g, '');
  if(!match)return visual;
  const textBlock=input.slice(match.index).trim();
  return [visual,textBlock].filter(Boolean).join('\n');
}
function materializePromptText(text) {
  const expanded=expandPromptMacros(text);
  return cleanupMaterializedPrompt(expandPromptRandomizers(expandLegacyBraceRandomizers(expanded)));
}
function materializePromptSource(source) {
  const raw=source&&typeof source==='object'?source:{};
  const resolvedCharacters=resolveAutomaticCharacters(raw.characters).map(character=>({
    ...character,
    prompt:materializePromptText(character.prompt)
  }));
  return {
    ...raw,
    positive:materializePromptText(raw.positive??''),
    basePositive:materializePromptText(raw.basePositive??raw.positive??''),
    negative:materializePromptText(raw.negative??''),
    resolvedCharacters
  };
}
function promptSourceFingerprint(source) {
  const raw=source&&typeof source==='object'?source:{};
  return JSON.stringify({
    positive:String(raw.positive??''),
    basePositive:String(raw.basePositive??raw.positive??''),
    negative:String(raw.negative??''),
    characters:Array.isArray(raw.characters)?raw.characters:[],
    chunks:promptChunks.map(item=>[item.name,item.prompt])
  });
}
function formatActualPrompt(source) {
  const raw=source&&typeof source==='object'?source:{};
  const blocks=[];
  const base=String(raw.basePositive??raw.positive??'').trim();
  if(base)blocks.push(base);
  const characters=Array.isArray(raw.resolvedCharacters)?raw.resolvedCharacters:[];
  characters.forEach((character,index)=>{
    const prompt=String(character?.prompt||'').trim();
    if(prompt)blocks.push('[Character '+(index+1)+(character?.name?' · '+character.name:'')+']\n'+prompt);
  });
  const negative=String(raw.negative||'').trim();
  if(negative)blocks.push('[Negative]\n'+negative);
  return blocks.join('\n\n');
}
function invalidateActualPromptPreview() {
  pendingActualPrompt=null;
  if(els.actualPrompt)els.actualPrompt.value='';
}
function previewActualPrompt() {
  try{
    const raw=assemblePrompts();
    const source=materializePromptSource(raw);
    pendingActualPrompt={fingerprint:promptSourceFingerprint(raw),source};
    if(els.actualPrompt)els.actualPrompt.value=formatActualPrompt(source);
    showToast('已抽好这一版；下一次生成会使用这次 Actual Prompt');
  }catch(e){
    pendingActualPrompt=null;
    if(els.actualPrompt)els.actualPrompt.value='';
    showToast((e?.message||'Prompt Randomizer 解析失败').slice(0,180));
  }
}
function takeActualPromptSource(raw,{allowPreview=true}={}) {
  const fingerprint=promptSourceFingerprint(raw);
  if(allowPreview&&pendingActualPrompt?.fingerprint===fingerprint){
    const source=pendingActualPrompt.source;
    pendingActualPrompt=null;
    return source;
  }
  pendingActualPrompt=null;
  return materializePromptSource(raw);
}

function applyQualityTags(prompt) {
  const mode = els.qualityPosition.value;
  let q = els.qualityTags.value.trim().replace(/[\s,]+$/,'');
  if(/\bTEXT\s*:/i.test(els.scenePrompt?.value||'')){
    q=q.split(',').map(part=>part.trim()).filter(Boolean).filter(tag=>tag.toLowerCase()!=='no text').join(', ');
  }
  const p = prompt.trim();
  if (mode === 'off' || !q) return p;
  if (mode === 'prefix') return p ? `${q}, ${p}` : q;
  return p ? `${p.replace(/[\s,]+$/,'')}, ${q}` : q;
}
function stripCharacterPlaceholders(text) {
  return String(text || '')
    .replace(/\[([^\[\]\r\n]{1,100})\]/g, (match, rawName) => anchors.some(a => a.name === rawName.trim()) ? '' : match)
    .replace(/(?:,\s*){2,}/g, ', ')
    .replace(/^[,\s]+|[,\s]+$/g, '');
}
function characterSubjectTag(prompt) {
  return String(prompt || '').split(',').map(part => part.trim()).find(tag =>
    /^\d+\s*(?:girls?|boys?|women?|men|woman|man|others?|people|persons?)$/i.test(tag)
  ) || '';
}
function hasCharacterSubjectTag(prompt) {
  return String(prompt || '').split(',').some(part =>
    /^\d+\s*(?:girls?|boys?|women?|men|woman|man|others?|people|persons?)$/i.test(part.trim())
  );
}
function stripCharacterSubjectTags(prompt) {
  return String(prompt || '').split(',').map(part => part.trim()).filter(Boolean).filter(tag =>
    !/^\d+\s*(?:girls?|boys?|women?|men|woman|man|others?|people|persons?)$/i.test(tag)
  ).join(', ');
}
function characterSubjectTags(prompt) {
  return String(prompt || '').split(',').map(part => part.trim()).filter(tag =>
    /^\d+\s*(?:girls?|boys?|women?|men|woman|man|others?|people|persons?)$/i.test(tag)
  );
}
function subjectTagsFromAnchors(items) {
  return items.map(anchor => characterSubjectTag(anchor?.prompt || '')).filter(Boolean);
}
function orderedAnchorAppearance(items) {
  return items.map(anchor => cleanJoin([
    stripCharacterSubjectTags(anchor?.prompt || ''),
    stripCharacterSubjectTags(outfitPromptForAnchor(anchor))
  ])).filter(Boolean);
}
function assemblePrompts(includeSelectedAnchors = true) {
  const preset = currentPreset();
  const presetPositive = String(preset?.positive || '').trim() || defaultPrompts.positive;
  const presetNegative = String(preset?.negative || '').trim() || defaultPrompts.negative;
  const presetPrompt = cleanJoin([preset?.artist || '', presetPositive]);

  // Keep the user's scene prompt intact and place the whole block last.
  // TEXT:, if present, is ordinary scene-prompt content authored by the user.
  const scenePrompt = els.scenePrompt.value;

  const promptWithScene = cleanJoin([presetPrompt, scenePrompt]);
  const explicitPlaceholderNames = characterPlaceholderNames(promptWithScene);
  const chosenAnchors = [];
  const seenAnchors = new Set();
  const addAnchor = (anchor) => {
    if (!anchor || seenAnchors.has(anchor.id)) return;
    seenAnchors.add(anchor.id);
    chosenAnchors.push(anchor);
  };

  if (includeSelectedAnchors) {
    selectedAnchors().filter(a=>!explicitPlaceholderNames.has(a.name)).forEach(addAnchor);
  }
  explicitPlaceholderNames.forEach(name => addAnchor(anchors.find(a => a.name === name)));

  const selectedForBase = includeSelectedAnchors
    ? selectedAnchors().filter(a=>!explicitPlaceholderNames.has(a.name))
    : [];
  const orderedAnchors = [...selectedForBase];
  explicitPlaceholderNames.forEach(name => {
    const anchor = anchors.find(a=>a.name===name);
    if(anchor && !orderedAnchors.some(a=>a.id===anchor.id)) orderedAnchors.push(anchor);
  });

  // NAI-recommended broad order:
  // subject count/type -> character appearance -> style/artist/quality -> scene -> TEXT.
  // Preserve each saved anchor's internal appearance order rather than guessing tag semantics.
  const presetSubjectTags = characterSubjectTags(presetPrompt);
  const subjectTags = presetSubjectTags.length ? presetSubjectTags : subjectTagsFromAnchors(orderedAnchors);
  const appearanceParts = orderedAnchorAppearance(orderedAnchors);
  const presetWithoutPlaceholders = stripCharacterPlaceholders(presetPrompt);
  const presetWithoutSubjects = stripCharacterSubjectTags(presetWithoutPlaceholders);
  const styledPreset = applyQualityTags(presetWithoutSubjects);
  const sceneVisualWithoutPlaceholders = stripCharacterPlaceholders(scenePrompt);

  const positiveVisual = cleanJoin([
    datasetPromptTag(),
    ...subjectTags,
    ...appearanceParts,
    styledPreset,
    sceneVisualWithoutPlaceholders,
    complexityPromptTag(),
    transparentPromptTag()
  ]);
  const positive = positiveVisual;

  const characterNegative = supportsCharacterPrompts(els.model.value)
    ? ''
    : cleanJoin(orderedAnchors.map(anchor=>String(anchor?.negative||'').trim()));
  const negative = cleanJoin([officialUcPresetText(els.model.value,els.ucPresetMode?.value),presetNegative,characterNegative,els.extraNegative.value]);

  if (!supportsCharacterPrompts(els.model.value) || !chosenAnchors.length) {
    return { positive, basePositive: positive, negative, characters: [] };
  }

  // Character-capable models keep full appearance in char_captions.
  // The base prompt keeps only the subject count/type, then style, then scene.
  const baseSubjectTags = presetSubjectTags.length ? presetSubjectTags : subjectTagsFromAnchors(chosenAnchors);
  const baseVisual = cleanJoin([
    datasetPromptTag(),
    ...baseSubjectTags,
    styledPreset,
    sceneVisualWithoutPlaceholders,
    complexityPromptTag(),
    transparentPromptTag()
  ]);
  const basePositive = baseVisual;

  return {
    positive,
    basePositive,
    negative,
    characters: chosenAnchors.map(anchor => ({ name: anchor.name, anchor: anchor.name, prompt: '', negative: String(anchor?.negative||'').trim() })),
  };
}
function updateAssembly() {
  invalidateActualPromptPreview();
  const p = assemblePrompts();
  els.assembledPrompt.value = p.positive;
  els.assembledNegative.value = p.negative;
  updateTextRenderHint();
  saveSettings();
}
function allPresetTags() {
  const seen = new Set();
  const tags = [];
  for (const preset of presets) {
    for (const tag of normalizePresetTags(preset?.tags)) {
      if (seen.has(tag)) continue;
      seen.add(tag);
      tags.push(tag);
    }
  }
  return tags.sort((a,b)=>a.localeCompare(b,'zh-CN'));
}
function renderPresetTagBar() {
  const host = els.presetTagBar;
  if (!host) return;
  const tags = allPresetTags();
  presetTagFilters = new Set([...presetTagFilters].filter(tag=>tags.includes(tag)));
  host.replaceChildren();
  if (!tags.length) {
    host.classList.add('hidden');
    return;
  }
  host.classList.remove('hidden');
  const makeTagButton = (label, value) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'preset-tag-chip';
    button.textContent = label;
    const isAll = value === '';
    button.classList.toggle('active', isAll ? presetTagFilters.size === 0 : presetTagFilters.has(value));
    button.setAttribute('aria-pressed', String(isAll ? presetTagFilters.size === 0 : presetTagFilters.has(value)));
    button.addEventListener('click', () => {
      if (isAll) {
        presetTagFilters.clear();
      } else if (presetTagFilters.has(value)) {
        presetTagFilters.delete(value);
      } else {
        presetTagFilters.add(value);
      }
      renderPresetLibrary();
    });
    return button;
  };
  host.appendChild(makeTagButton('全部', ''));
  tags.forEach(tag=>host.appendChild(makeTagButton(tag,tag)));
}

function updatePresetTagSelectedCount() {
  if(els.presetTagSelectedCount) els.presetTagSelectedCount.textContent='已选 '+selectedPresetTagIds.size+' 个预设';
}
function renderPresetTagBatchList() {
  const host=els.presetTagPresetList;if(!host)return;
  selectedPresetTagIds=new Set([...selectedPresetTagIds].filter(id=>presets.some(p=>p.id===id)));
  host.replaceChildren();
  if(!presets.length){const n=document.createElement('div');n.className='empty-note';n.textContent='还没有预设';host.appendChild(n);updatePresetTagSelectedCount();return;}
  for(const preset of presets){
    const label=document.createElement('label');label.className='preset-tag-select-row';
    const input=document.createElement('input');input.type='checkbox';input.value=preset.id;input.checked=selectedPresetTagIds.has(preset.id);
    const copy=document.createElement('div');copy.className='preset-tag-select-copy';
    const name=document.createElement('strong'),tags=document.createElement('span');
    name.textContent=preset.name||'未命名预设';
    const current=normalizePresetTags(preset.tags);tags.textContent=current.length?current.join(' · '):'暂无 Tag';
    copy.append(name,tags);
    input.addEventListener('change',()=>{if(input.checked)selectedPresetTagIds.add(preset.id);else selectedPresetTagIds.delete(preset.id);label.classList.toggle('selected',input.checked);updatePresetTagSelectedCount();});
    label.classList.toggle('selected',input.checked);label.append(input,copy);host.appendChild(label);
  }
  updatePresetTagSelectedCount();
}
function presetTagUsageCount(tag){return presets.reduce((n,p)=>n+(normalizePresetTags(p.tags).includes(tag)?1:0),0);}
function persistPresetTagChanges(message='Tag 已更新'){
  saveJson(PRESETS_KEY,presets);renderPresetSelect();renderPresetLibrary();renderPresetTagBatchList();renderPresetTagManagerList();updateAssembly();if(message)showToast(message);
}
function renamePresetTagEverywhere(oldTag,newTag){
  const next=normalizePresetTags(newTag)[0]||'';if(!next){showToast('Tag 名称不能为空');return false;}if(next===oldTag)return true;
  for(const preset of presets){preset.tags=normalizePresetTags(normalizePresetTags(preset.tags).map(tag=>tag===oldTag?next:tag));preset.updatedAt=Date.now();}
  if(presetTagFilters.has(oldTag)){presetTagFilters.delete(oldTag);presetTagFilters.add(next);}
  persistPresetTagChanges('Tag 已改名');return true;
}
function deletePresetTagEverywhere(tag){
  const count=presetTagUsageCount(tag);if(!confirm('删除 Tag「'+tag+'」？\n会从 '+count+' 个预设中移除。'))return;
  for(const preset of presets){preset.tags=normalizePresetTags(preset.tags).filter(item=>item!==tag);preset.updatedAt=Date.now();}
  presetTagFilters.delete(tag);persistPresetTagChanges('Tag 已删除');
}
function renderPresetTagManagerList(){
  const host=els.presetTagManagerList;if(!host)return;host.replaceChildren();const tags=allPresetTags();
  if(!tags.length){const n=document.createElement('div');n.className='empty-note';n.textContent='还没有 Tag';host.appendChild(n);return;}
  for(const tag of tags){
    const row=document.createElement('div');row.className='preset-tag-manage-row';
    const main=document.createElement('div');main.className='preset-tag-manage-main';
    const input=document.createElement('input');input.value=tag;
    const count=document.createElement('span');count.className='preset-tag-use-count';count.textContent=presetTagUsageCount(tag)+' 个预设';
    main.append(input,count);
    const actions=document.createElement('div');actions.className='preset-tag-manage-actions';
    actions.append(makeButton('保存','small-btn',()=>{if(renamePresetTagEverywhere(tag,input.value.trim()))input.blur();}),makeButton('删除','small-btn danger',()=>deletePresetTagEverywhere(tag)));
    row.append(main,actions);
    host.appendChild(row);
  }
}
function openPresetTagManager(){selectedPresetTagIds.clear();if(els.presetTagBatchInput)els.presetTagBatchInput.value='';renderPresetTagBatchList();renderPresetTagManagerList();els.presetTagManagerDialog?.showModal();}
function applyBatchPresetTags(mode){
  const tags=normalizePresetTags(els.presetTagBatchInput?.value||'');if(!tags.length){showToast('先写 Tag');els.presetTagBatchInput?.focus();return;}if(!selectedPresetTagIds.size){showToast('先选择预设');return;}
  for(const preset of presets){if(!selectedPresetTagIds.has(preset.id))continue;const current=normalizePresetTags(preset.tags);preset.tags=mode==='remove'?current.filter(tag=>!tags.includes(tag)):normalizePresetTags([...current,...tags]);preset.updatedAt=Date.now();}
  persistPresetTagChanges(mode==='remove'?'已批量移除 Tag':'已批量添加 Tag');
}

function renderPresetSelect() {
  const current = settings.presetId && presets.some(p=>p.id===settings.presetId) ? settings.presetId : (els.presetSelect.value || presets[0]?.id || '');
  els.presetSelect.innerHTML = '';
  for (const p of presets) {
    const o = document.createElement('option');
    o.value = p.id; o.textContent = p.name; els.presetSelect.appendChild(o);
  }
  if (current) els.presetSelect.value = current;
}
function closeWorkbenchOutfitPicker() {
  if(!els.workbenchOutfitPicker)return;
  els.workbenchOutfitPicker.innerHTML='';
  els.workbenchOutfitPicker.classList.add('hidden');
}
function renderWorkbenchOutfitPicker(anchor) {
  const box=els.workbenchOutfitPicker;
  const outfits=anchorOutfits(anchor);
  if(!box||!anchor||!outfits.length){closeWorkbenchOutfitPicker();return;}
  box.innerHTML='';
  box.classList.remove('hidden');

  const head=document.createElement('div');
  head.className='workbench-outfit-head';
  const title=document.createElement('strong');
  title.textContent=`${anchor.name} · 服设`;
  const hint=document.createElement('span');
  hint.textContent='选一套，或保持不穿服设';
  head.append(title,hint);
  box.appendChild(head);

  const choices=document.createElement('div');
  choices.className='workbench-outfit-choices';
  const none=document.createElement('button');
  none.type='button'; none.className='outfit-choice';
  none.textContent='不使用服设';
  none.classList.toggle('selected',!selectedOutfit(anchor));
  none.addEventListener('click',()=>{
    delete selectedOutfitIds[anchor.id];
    closeWorkbenchOutfitPicker();
    renderAnchorPicker();
    updateAssembly();
  });
  choices.appendChild(none);

  for(const outfit of outfits){
    const button=document.createElement('button');
    button.type='button'; button.className='outfit-choice';
    button.textContent=outfit.name||'未命名服设';
    button.classList.toggle('selected',selectedOutfit(anchor)?.id===outfit.id);
    button.addEventListener('click',()=>{
      selectedOutfitIds[anchor.id]=outfit.id;
      closeWorkbenchOutfitPicker();
      renderAnchorPicker();
      updateAssembly();
    });
    choices.appendChild(button);
  }
  box.appendChild(choices);
}
function renderAnchorPicker() {
  els.anchorPicker.innerHTML = '';
  if (!anchors.length) {
    const note = document.createElement('div');
    note.className = 'empty-note'; note.textContent = '还没有角色锚点';
    els.anchorPicker.appendChild(note); closeWorkbenchOutfitPicker(); return;
  }
  for (const a of anchors) {
    const b = document.createElement('button');
    const active=selectedAnchorIds.includes(a.id);
    const outfit=active?selectedOutfit(a):null;
    b.type='button'; b.className='anchor-chip';
    b.textContent=outfit ? `${a.name} · ${outfit.name||'服设'}` : a.name;
    b.classList.toggle('selected',active);
    b.addEventListener('click',()=>{
      if(selectedAnchorIds.includes(a.id)){
        selectedAnchorIds=selectedAnchorIds.filter(id=>id!==a.id);
        delete selectedOutfitIds[a.id];
        closeWorkbenchOutfitPicker();
        renderAnchorPicker();
        updateAssembly();
        return;
      }
      selectedAnchorIds=[...selectedAnchorIds,a.id];
      renderAnchorPicker();
      updateAssembly();
      if(anchorOutfits(a).length) renderWorkbenchOutfitPicker(a);
      else closeWorkbenchOutfitPicker();
    });
    els.anchorPicker.appendChild(b);
  }
}
function selectedAnchorList() {
  return anchors.filter(anchor=>selectedAnchorIds.includes(anchor.id));
}
function rememberSceneInsertSelection() {
  const textarea=els.scenePrompt;
  const current=String(textarea.value||'');
  const start=Number.isInteger(textarea.selectionStart)?textarea.selectionStart:current.length;
  const end=Number.isInteger(textarea.selectionEnd)?textarea.selectionEnd:start;
  sceneInsertSelection={start,end};
}
function insertAnchorPrompts(items) {
  const selected=Array.isArray(items)?items.filter(Boolean):[];
  if(!selected.length){showToast('先选角色锚点');return;}
  const prompts=selected
    .map(anchor=>anchorPromptWithOutfit(anchor).trim().replace(/[,\s]+$/g,''))
    .filter(Boolean);
  if(!prompts.length){showToast('选中的角色还没有外观词');return;}

  const textarea=els.scenePrompt;
  const current=String(textarea.value||'');
  const saved=sceneInsertSelection||{};
  const start=Number.isInteger(saved.start)?Math.min(saved.start,current.length):(Number.isInteger(textarea.selectionStart)?textarea.selectionStart:current.length);
  const end=Number.isInteger(saved.end)?Math.min(saved.end,current.length):(Number.isInteger(textarea.selectionEnd)?textarea.selectionEnd:start);
  const before=current.slice(0,start);
  const after=current.slice(end);
  const anchorText=prompts.join(',\n');

  const leftNeedsSep=before&&!/[\s,]$/.test(before);
  const rightNeedsSep=after&&!/^[\s,]/.test(after);
  const inserted=`${leftNeedsSep?', ':''}${anchorText}${rightNeedsSep?', ':''}`;

  textarea.value=before+inserted+after;
  updateAssembly();
  textarea.focus();
  const caret=before.length+inserted.length;
  textarea.setSelectionRange(caret,caret);
  sceneInsertSelection={start:caret,end:caret};
  els.insertAnchorMenu?.classList.add('hidden');
  showToast(selected.length>1?`已插入 ${selected.length} 个角色词`:`已插入「${selected[0].name}」角色词`);
}
function renderInsertAnchorMenu() {
  const menu=els.insertAnchorMenu;
  if(!menu)return;
  const selected=selectedAnchorList();
  menu.innerHTML='';
  if(!selected.length){menu.classList.add('hidden');showToast('先选角色锚点');return;}
  if(selected.length===1){insertAnchorPrompts(selected);return;}

  for(const anchor of selected){
    const b=document.createElement('button');
    b.type='button';
    b.className='scene-insert-option';
    b.textContent=anchor.name;
    b.addEventListener('click',(event)=>{event.stopPropagation();insertAnchorPrompts([anchor]);});
    menu.appendChild(b);
  }
  const all=document.createElement('button');
  all.type='button';
  all.className='scene-insert-option scene-insert-all';
  all.textContent='全部';
  all.addEventListener('click',(event)=>{event.stopPropagation();insertAnchorPrompts(selected);});
  menu.appendChild(all);
  menu.classList.toggle('hidden',!menu.classList.contains('hidden'));
}


function resetPromptChunkEditor() {
  if(!els.promptChunkForm)return;
  els.promptChunkId.value='';
  els.promptChunkName.value='';
  els.promptChunkPrompt.value='';
  els.cancelPromptChunkEditBtn?.classList.add('hidden');
  if(els.savePromptChunkBtn)els.savePromptChunkBtn.textContent='保存 Chunk';
}
function renderPromptChunkList() {
  if(!els.promptChunkList)return;
  els.promptChunkList.innerHTML='';
  if(!promptChunks.length){
    const note=document.createElement('div');
    note.className='empty-note';
    note.textContent='还没有 Prompt Chunk。可以把常用画风、服装、Randomizer 池存进来。';
    els.promptChunkList.appendChild(note);
    return;
  }
  for(const item of promptChunks){
    const row=document.createElement('div');
    row.className='quick-word-row';
    const text=document.createElement('div');
    text.className='quick-word-row-text';
    const strong=document.createElement('strong');
    strong.textContent=item.name;
    const span=document.createElement('span');
    span.textContent=item.prompt;
    text.append(strong,span);
    const actions=document.createElement('div');
    actions.className='quick-word-row-actions';
    actions.appendChild(makeButton('插入','small-btn',()=>{
      insertTextAtSceneCaret('!macro:'+item.name+'!',item.name);
      els.promptChunksDialog?.close();
    }));
    actions.appendChild(makeButton('编辑','small-btn',()=>{
      els.promptChunkId.value=item.id;
      els.promptChunkName.value=item.name;
      els.promptChunkPrompt.value=item.prompt;
      els.cancelPromptChunkEditBtn?.classList.remove('hidden');
      if(els.savePromptChunkBtn)els.savePromptChunkBtn.textContent='保存修改';
      els.promptChunkName.focus();
    }));
    actions.appendChild(makeButton('删除','small-btn danger',()=>{
      requestDeleteConfirmation({
        title:'删除这个 Prompt Chunk？',
        message:'将删除「'+item.name+'」。已经写在提示词里的 !macro:'+item.name+'! 会变成找不到引用。',
        confirmText:'删除 Chunk',
        action:async()=>{
          promptChunks=promptChunks.filter(chunk=>chunk.id!==item.id);
          saveJson(PROMPT_CHUNKS_KEY,promptChunks);
          renderPromptChunkList();
          updateAssembly();
          showToast('Prompt Chunk 已删除');
        }
      });
    }));
    row.append(text,actions);
    els.promptChunkList.appendChild(row);
  }
}
function openPromptChunksManager() {
  resetPromptChunkEditor();
  renderPromptChunkList();
  els.promptChunksDialog?.showModal();
}
function savePromptChunk(event) {
  event?.preventDefault?.();
  const name=String(els.promptChunkName?.value||'').trim().slice(0,80);
  const prompt=String(els.promptChunkPrompt?.value||'').trim();
  if(!name){els.promptChunkName?.focus();return;}
  if(name.includes('!')||/[\r\n]/.test(name)){showToast('Chunk 名称不能包含 ! 或换行');return;}
  if(!prompt){els.promptChunkPrompt?.focus();return;}
  const editingId=String(els.promptChunkId?.value||'');
  const duplicate=promptChunks.find(item=>item.name===name&&item.id!==editingId);
  if(duplicate){showToast('已经有同名 Prompt Chunk；名称区分大小写');return;}
  const id=editingId||uid('chunk');
  const item={id,name,prompt,updatedAt:Date.now()};
  const index=promptChunks.findIndex(chunk=>chunk.id===id);
  if(index>=0)promptChunks[index]={...promptChunks[index],...item};
  else promptChunks.unshift(item);
  saveJson(PROMPT_CHUNKS_KEY,promptChunks);
  resetPromptChunkEditor();
  renderPromptChunkList();
  updateAssembly();
  showToast('Prompt Chunk 已保存');
}

function currentQuickWordCategory() {
  return quickWordCategories.find(item=>item.id===quickWordsActiveCategory) || null;
}
function ensureQuickWordActiveCategory() {
  if(!quickWordCategories.some(item=>item.id===quickWordsActiveCategory)) {
    quickWordsActiveCategory = quickWordCategories[0]?.id || '';
  }
  return quickWordsActiveCategory;
}
function quickWordCategoryName(id) {
  return quickWordCategories.find(item=>item.id===id)?.name || '未分类';
}
function renderQuickWordCategorySelect() {
  ensureQuickWordActiveCategory();
  const select=els.quickWordFormCategorySelect;
  if(select){
    select.innerHTML='';
    if(!quickWordCategories.length){
      const option=document.createElement('option');option.value='';option.textContent='先新建分类';select.appendChild(option);select.disabled=true;
    }else{
      select.disabled=false;
      for(const category of quickWordCategories){
        const option=document.createElement('option');option.value=category.id;option.textContent=category.name;select.appendChild(option);
      }
      select.value=quickWordsActiveCategory;
    }
  }
  if(els.saveQuickWordBtn)els.saveQuickWordBtn.disabled=!quickWordCategories.length;
}
function insertTextAtSceneCaret(text,label='快捷词') {
  const value=String(text||'').trim().replace(/^[,\s]+|[,\s]+$/g,'');
  if(!value)return;
  const textarea=els.scenePrompt;
  const current=String(textarea.value||'');
  const saved=sceneInsertSelection||{};
  const start=Number.isInteger(saved.start)?Math.min(saved.start,current.length):(Number.isInteger(textarea.selectionStart)?textarea.selectionStart:current.length);
  const end=Number.isInteger(saved.end)?Math.min(saved.end,current.length):(Number.isInteger(textarea.selectionEnd)?textarea.selectionEnd:start);
  const rawBefore=current.slice(0,start);
  const before=rawBefore.replace(/\s*$/,'');
  const after=current.slice(end).replace(/^[,\s]+/,'');
  const prefix=before?(before.endsWith(',')?' ':', '):'';
  const inserted=`${prefix}${value}, `;
  textarea.value=before+inserted+after;
  const caret=(before+inserted).length;
  textarea.focus();textarea.setSelectionRange(caret,caret);
  sceneInsertSelection={start:caret,end:caret};
  els.quickWordsMenu?.classList.add('hidden');
  updateAssembly();
  showToast(`已插入「${label}」`);
}
function resetQuickWordEditor() {
  if(!els.quickWordForm)return;
  els.quickWordId.value='';
  if(els.quickWordFormCategorySelect)els.quickWordFormCategorySelect.value=quickWordsActiveCategory||'';
  els.quickWordName.value='';
  els.quickWordPrompt.value='';
  els.cancelQuickWordEditBtn?.classList.add('hidden');
}
function renderQuickWordList() {
  if(!els.quickWordList)return;
  ensureQuickWordActiveCategory();
  els.quickWordList.innerHTML='';
  if(!quickWordCategories.length){
    const note=document.createElement('div');note.className='empty-note';note.textContent='先新建一个分类，再往里面添加快捷词';els.quickWordList.appendChild(note);return;
  }
  const visible=quickWords.filter(item=>item.categoryId===quickWordsActiveCategory);
  if(!visible.length){
    const note=document.createElement('div');note.className='empty-note';note.textContent='这个分类还没有快捷词';els.quickWordList.appendChild(note);return;
  }
  for(const item of visible){
    const row=document.createElement('div');row.className='quick-word-row';
    const text=document.createElement('div');text.className='quick-word-row-text';
    const strong=document.createElement('strong');strong.textContent=item.name;
    const span=document.createElement('span');span.textContent=item.prompt;
    text.append(strong,span);
    const actions=document.createElement('div');actions.className='quick-word-row-actions';
    actions.appendChild(makeButton('编辑','small-btn',()=>{
      els.quickWordId.value=item.id;
      if(els.quickWordFormCategorySelect)els.quickWordFormCategorySelect.value=item.categoryId||quickWordsActiveCategory;
      els.quickWordName.value=item.name;els.quickWordPrompt.value=item.prompt;
      els.cancelQuickWordEditBtn.classList.remove('hidden');els.quickWordName.focus();
    }));
    actions.appendChild(makeButton('删除','small-btn danger',()=>{
      quickWords=quickWords.filter(q=>q.id!==item.id);
      saveJson(QUICK_WORDS_KEY,quickWords);
      renderQuickWordList();renderQuickWordsMenu();showToast('快捷词已删除');
    }));
    row.append(text,actions);els.quickWordList.appendChild(row);
  }
}
function openQuickWordsManager() {
  ensureQuickWordActiveCategory();
  resetQuickWordEditor();
  renderQuickWordCategorySelect();
  renderQuickWordCategoryManager();
  renderQuickWordList();
  els.newQuickWordCategoryForm?.classList.add('hidden');
  els.quickWordCategoryList?.classList.add('hidden');
  els.quickWordsMenu?.classList.add('hidden');
  els.quickWordsDialog?.showModal();
}
function renderQuickWordsMenuBody(body) {
  if(!body)return;
  body.innerHTML='';
  const chips=document.createElement('div');chips.className='quick-word-chips';
  const visible=quickWords.filter(item=>item.categoryId===quickWordsActiveCategory);
  if(visible.length){
    for(const item of visible){
      const b=document.createElement('button');b.type='button';b.className='quick-word-chip';b.textContent=item.name;
      b.addEventListener('click',(event)=>{event.stopPropagation();insertTextAtSceneCaret(item.prompt,item.name);});
      chips.appendChild(b);
    }
  }else{
    const note=document.createElement('span');note.className='quick-word-empty';
    note.textContent=quickWordCategories.length?'这个分类还没有快捷词':'还没有分类';
    chips.appendChild(note);
  }
  body.appendChild(chips);
}
function renderQuickWordsMenu() {
  const menu=els.quickWordsMenu;if(!menu)return;
  ensureQuickWordActiveCategory();
  menu.innerHTML='';

  const selectWrap=document.createElement('div');selectWrap.className='quick-word-popup-category';
  const select=document.createElement('select');select.className='quick-word-popup-select';
  const body=document.createElement('div');body.className='quick-word-menu-body';
  if(!quickWordCategories.length){
    const option=document.createElement('option');option.value='';option.textContent='还没有分类';select.appendChild(option);select.disabled=true;
  }else{
    for(const category of quickWordCategories){
      const option=document.createElement('option');option.value=category.id;option.textContent=category.name;select.appendChild(option);
    }
    select.value=quickWordsActiveCategory;
    select.addEventListener('pointerdown',(event)=>event.stopPropagation());
    select.addEventListener('click',(event)=>event.stopPropagation());
    select.addEventListener('change',(event)=>{
      event.stopPropagation();
      quickWordsActiveCategory=select.value;
      renderQuickWordsMenuBody(body);
    });
  }
  selectWrap.appendChild(select);

  renderQuickWordsMenuBody(body);

  const manage=document.createElement('button');manage.type='button';manage.className='quick-word-manage';manage.textContent='＋ 管理快捷词';
  manage.addEventListener('click',(event)=>{event.stopPropagation();openQuickWordsManager();});

  menu.append(selectWrap,body,manage);
}
function toggleQuickWordsMenu() {
  renderQuickWordsMenu();
  els.insertAnchorMenu?.classList.add('hidden');
  els.quickWordsMenu?.classList.toggle('hidden');
}
function saveQuickWord(event) {
  event?.preventDefault?.();
  ensureQuickWordActiveCategory();
  const categoryId=els.quickWordFormCategorySelect?.value||'';
  if(!categoryId){showToast('先新建一个分类');return;}
  const name=els.quickWordName.value.trim();
  const prompt=els.quickWordPrompt.value.trim().replace(/[,\s]+$/g,'');
  if(!name){els.quickWordName.focus();return;}
  if(!prompt){els.quickWordPrompt.focus();return;}
  const id=els.quickWordId.value||uid('qw');
  const item={id,categoryId,name:name.slice(0,24),prompt,updatedAt:Date.now()};
  const existing=quickWords.findIndex(q=>q.id===id);
  if(existing>=0)quickWords[existing]={...quickWords[existing],...item};else quickWords.unshift(item);
  quickWordsActiveCategory=categoryId;
  saveJson(QUICK_WORDS_KEY,quickWords);
  renderQuickWordCategorySelect();
  resetQuickWordEditor();renderQuickWordList();renderQuickWordsMenu();showToast('快捷词已保存');
}
function openNewQuickWordCategory() {
  els.newQuickWordCategoryName.value='';
  requestAnimationFrame(()=>els.newQuickWordCategoryName?.focus());
}
function saveNewQuickWordCategory(event) {
  event?.preventDefault?.();
  const name=els.newQuickWordCategoryName.value.trim().slice(0,20);
  if(!name){els.newQuickWordCategoryName.focus();return;}
  const existing=quickWordCategories.find(item=>item.name===name);
  if(existing){
    quickWordsActiveCategory=existing.id;
    renderQuickWordCategorySelect();renderQuickWordCategoryManager();renderQuickWordList();renderQuickWordsMenu();
    els.newQuickWordCategoryName.value='';
    els.newQuickWordCategoryForm?.classList.add('hidden');
    showToast('这个分类已经存在');
    return;
  }
  const item={id:uid('qwc'),name,createdAt:Date.now()};
  quickWordCategories.push(item);
  quickWordsActiveCategory=item.id;
  saveJson(QUICK_WORD_CATEGORIES_KEY,quickWordCategories);
  els.newQuickWordCategoryName.value='';
  els.newQuickWordCategoryForm?.classList.add('hidden');
  els.quickWordCategoryList?.classList.add('hidden');
  renderQuickWordCategorySelect();renderQuickWordCategoryManager();renderQuickWordList();renderQuickWordsMenu();
  showToast('分类已新建');
}
function renderQuickWordCategoryManager() {
  if(!els.quickWordCategoryList)return;
  els.quickWordCategoryList.innerHTML='';
  if(!quickWordCategories.length){
    const note=document.createElement('div');note.className='empty-note';note.textContent='还没有分类';els.quickWordCategoryList.appendChild(note);return;
  }
  for(const category of quickWordCategories){
    const row=document.createElement('div');row.className='quick-category-manage-row';
    const info=document.createElement('div');info.className='quick-category-manage-info';
    const strong=document.createElement('strong');strong.textContent=category.name;
    const count=quickWords.filter(item=>item.categoryId===category.id).length;
    const span=document.createElement('span');span.textContent=`${count} 个快捷词`;
    info.append(strong,span);
    const del=makeButton('删除分类','small-btn danger',()=>{
      requestDeleteConfirmation({
        title:`删除分类「${category.name}」？`,
        message:count?`这个分类里的 ${count} 个快捷词也会一起删除，无法撤销。`:'这个分类会被删除，无法撤销。',
        confirmText:'确认删除分类',
        action:async()=>{
          quickWords=quickWords.filter(item=>item.categoryId!==category.id);
          quickWordCategories=quickWordCategories.filter(item=>item.id!==category.id);
          if(quickWordsActiveCategory===category.id)quickWordsActiveCategory=quickWordCategories[0]?.id||'';
          saveJson(QUICK_WORDS_KEY,quickWords);
          saveJson(QUICK_WORD_CATEGORIES_KEY,quickWordCategories);
          renderQuickWordCategoryManager();renderQuickWordCategorySelect();resetQuickWordEditor();renderQuickWordList();renderQuickWordsMenu();
          showToast('分类已删除');
        }
      });
    });
    row.append(info,del);els.quickWordCategoryList.appendChild(row);
  }
}
function makeButton(text, cls, fn) {
  const b = document.createElement('button');
  b.type='button'; b.textContent=text; b.className=cls; b.addEventListener('click',fn); return b;
}

function sortItems(mode=sortMode) {
  return mode === 'anchors' ? anchors : presets;
}
function exitSortMode() {
  const previous = sortMode;
  sortMode = '';
  activeSortHost = null;
  sortDragState = null;
  if (previous === 'anchors') renderAnchors();
  else renderPresetLibrary();
  showToast('排序已保存');
}
function enterSortMode(mode) {
  sortMode = mode === 'anchors' ? 'anchors' : 'presets';
  try { navigator.vibrate?.(12); } catch {}
  if (sortMode === 'anchors') renderAnchors();
  else renderPresetLibrary();
}
function bindLongPressSort(card, mode) {
  if (!card) return;
  card.classList.add('sortable-library-card');
  let timer = 0;
  let startX = 0;
  let startY = 0;
  let triggered = false;
  const clear = () => {
    if (timer) {
      clearTimeout(timer);
      timer = 0;
    }
  };
  card.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target.closest('button,a,input,select,textarea,label')) return;
    clear();
    triggered = false;
    startX = event.clientX;
    startY = event.clientY;
    timer = window.setTimeout(() => {
      timer = 0;
      triggered = true;
      card.classList.add('long-press-active');
      window.setTimeout(() => card.classList.remove('long-press-active'), 180);
      enterSortMode(mode);
    }, 460);
  });
  card.addEventListener('pointermove', (event) => {
    if (!timer) return;
    if (Math.hypot(event.clientX - startX, event.clientY - startY) > 10) clear();
  });
  card.addEventListener('pointerup', clear);
  card.addEventListener('pointercancel', clear);
  card.addEventListener('contextmenu', (event) => {
    if (timer || triggered) {
      event.preventDefault();
      clear();
    }
  });
}
function updateSortIndexes() {
  activeSortHost?.querySelectorAll('.sort-item').forEach((row, index) => {
    const badge = row.querySelector('.sort-index');
    if (badge) badge.textContent = String(index + 1);
  });
}
function persistSortFromDom() {
  if (!activeSortHost || !sortMode) return;
  const ids = [...activeSortHost.querySelectorAll('.sort-item')].map(row => row.dataset.id).filter(Boolean);
  const source = sortItems();
  const byId = new Map(source.map(item => [item.id, item]));
  const seen = new Set(ids);
  const next = ids.map(id => byId.get(id)).filter(Boolean);
  source.forEach(item => { if (!seen.has(item.id)) next.push(item); });

  if (sortMode === 'anchors') {
    anchors = next;
    saveJson(ANCHORS_KEY, anchors);
    renderAnchorPicker();
    updateAssembly();
  } else {
    presets = next;
    saveJson(PRESETS_KEY, presets);
    renderPresetSelect();
    updateAssembly();
  }
}
function moveSortDrag(event) {
  const state = sortDragState;
  if (!state || state.pointerId !== event.pointerId || !activeSortHost) return;
  event.preventDefault();
  const oldPointerEvents = state.row.style.pointerEvents;
  state.row.style.pointerEvents = 'none';
  const hit = document.elementFromPoint(event.clientX, event.clientY);
  state.row.style.pointerEvents = oldPointerEvents;
  const target = hit?.closest?.('.sort-item');
  if (!target || target === state.row || target.parentElement !== activeSortHost) return;
  const rect = target.getBoundingClientRect();
  if (event.clientY < rect.top + rect.height / 2) {
    activeSortHost.insertBefore(state.row, target);
  } else {
    activeSortHost.insertBefore(state.row, target.nextSibling);
  }
  updateSortIndexes();
}
function finishSortDrag(event) {
  const state = sortDragState;
  if (!state || state.pointerId !== event.pointerId) return;
  try {
    if (state.handle.hasPointerCapture?.(event.pointerId)) state.handle.releasePointerCapture(event.pointerId);
  } catch {}
  state.row.classList.remove('dragging');
  sortDragState = null;
  persistSortFromDom();
}
function renderInlineSort(host, mode) {
  if (!host) return;
  activeSortHost = host;
  host.replaceChildren();

  const toolbar = document.createElement('div');
  toolbar.className = 'inline-sort-toolbar';

  const done = makeButton('完成', 'primary-btn inline-sort-done', exitSortMode);
  toolbar.append(done);

  const hint = document.createElement('p');
  hint.className = 'subtle inline-sort-hint';
  hint.textContent = '按住右侧把手，上下拖动。松手立即保存顺序。';

  host.append(toolbar, hint);

  const items = sortItems(mode);
  if (!items.length) {
    const note = document.createElement('div');
    note.className = 'empty-note';
    note.textContent = mode === 'anchors' ? '还没有角色可以排序。' : '还没有预设可以排序。';
    host.appendChild(note);
    return;
  }

  items.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'sort-item';
    row.dataset.id = item.id;

    const number = document.createElement('span');
    number.className = 'sort-index';
    number.textContent = String(index + 1);

    const name = document.createElement('strong');
    name.className = 'sort-item-name';
    name.textContent = item.name || (mode === 'anchors' ? '未命名角色' : '未命名预设');

    const handle = document.createElement('button');
    handle.type = 'button';
    handle.className = 'sort-drag-handle';
    handle.setAttribute('aria-label', '拖动排序');
    handle.title = '按住拖动';
    handle.textContent = '≡';

    handle.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      event.preventDefault();
      sortDragState = { row, handle, pointerId: event.pointerId };
      row.classList.add('dragging');
      try { handle.setPointerCapture(event.pointerId); } catch {}
    });
    handle.addEventListener('pointermove', moveSortDrag);
    handle.addEventListener('pointerup', finishSortDrag);
    handle.addEventListener('pointercancel', finishSortDrag);

    host.appendChild(row);
    row.append(number, name, handle);
  });
}



function chatu8PlainObject(value){return Boolean(value&&typeof value==='object'&&!Array.isArray(value));}
function chatu8RecordName(value,index,fallback=''){
  if(chatu8PlainObject(value)){
    for(const key of ['name','presetName','title','label','key','id']){
      const text=String(value[key]??'').trim();
      if(text)return text.slice(0,120);
    }
  }
  return String(fallback||('预设 '+(index+1))).trim().slice(0,120);
}
function chatu8NestedPayload(value){
  if(!chatu8PlainObject(value))return value;
  for(const key of ['preset','value','config','payload','content']){
    if(chatu8PlainObject(value[key])||typeof value[key]==='string')return value[key];
  }
  if(chatu8PlainObject(value.data)){
    const own=Object.keys(value).filter(k=>k!=='data');
    if(own.every(k=>['name','presetName','title','label','key','id'].includes(k)))return value.data;
  }
  return value;
}
function chatu8StringField(source,keys){
  if(!chatu8PlainObject(source))return '';
  for(const key of keys){const value=source[key];if(typeof value==='string'&&value.trim())return value.trim();}
  return '';
}
function chatu8AnyUsefulText(source){
  if(typeof source==='string')return source.trim();
  if(!chatu8PlainObject(source))return '';
  const ignored=new Set(['name','presetName','title','label','key','id','description','note','notes','previewImageId','imageId','coverImageId']);
  for(const [key,value] of Object.entries(source)){if(ignored.has(key))continue;if(typeof value==='string'&&value.trim())return value.trim();}
  return '';
}
function mapChatu8PresetSource(name,value){
  const original=value,payload=chatu8NestedPayload(value),raw=chatu8PlainObject(payload)?clonePortableValue(payload):{},sourceData=clonePortableValue(original);
  const artist=typeof payload==='string'?payload.trim():chatu8StringField(raw,['fixedPrompt','artist','artists','artistPrompt','artist_prompt','prefixPrompt','promptPrefix','prefix','prePrompt','fixed']);
  const positive=chatu8StringField(raw,['fixedPrompt_end','positive','positivePrompt','positive_prompt','postfixPrompt','promptSuffix','suffixPrompt','postPrompt','suffix']);
  const negative=chatu8StringField(raw,['negativePrompt','negative','negative_prompt','uc','undesired','undesiredContent']);
  const fallbackText=!artist&&!positive&&!negative?chatu8AnyUsefulText(raw):'';
  const tagSource=raw.tags??raw.tag??raw.categories??raw.category;
  const read=(...keys)=>{for(const key of keys){if(raw[key]!==undefined&&raw[key]!==null&&raw[key]!=='')return raw[key];}return undefined;};
  const generationInput={model:read('model','novelaiModel','naiModel','modelName'),sampler:read('sampler','sampler_name','samplerName'),steps:read('steps','step'),cfg:read('cfg','scale','cfgScale','cfg_scale','guidanceScale','guidance_scale'),cfgRescale:read('cfgRescale','cfg_rescale','guidanceRescale','guidance_rescale')};
  const hasGeneration=Object.values(generationInput).some(v=>v!==undefined);
  return {name:String(name||'').trim(),artist:artist||fallbackText,positive,negative,previewImageId:String(read('previewImageId','imageId','coverImageId')||'').trim(),hasTags:tagSource!==undefined,tags:normalizePresetTags(tagSource),hasGeneration,generation:hasGeneration?normalizedPresetGeneration(generationInput):null,sourceData};
}

function samePortableValue(a,b) {
  try { return JSON.stringify(a) === JSON.stringify(b); }
  catch { return false; }
}
function mergeChatu8Preset(existing,item) {
  const next = {
    ...(existing || {}),
    id: existing?.id || uid('preset'),
    name: item.name,
    artist: item.artist,
    positive: item.positive,
    negative: item.negative,
    importedFrom: 'st-chatu8',
    sourceData: clonePortableValue(item.sourceData),
    updatedAt: Date.now()
  };
  if (item.hasTags) next.tags = item.tags;
  else next.tags = normalizePresetTags(next.tags);
  if (item.hasGeneration) next.generation = item.generation;
  return next;
}
function chatu8PresetSame(existing,item) {
  if (!existing) return false;
  if (String(existing.artist || '').trim() !== item.artist) return false;
  if (String(existing.positive || '').trim() !== item.positive) return false;
  if (String(existing.negative || '').trim() !== item.negative) return false;
  if (item.hasTags && !samePortableValue(normalizePresetTags(existing.tags),item.tags)) return false;
  if (item.hasGeneration && !samePortableValue(normalizedPresetGeneration(existing.generation),item.generation)) return false;
  return samePortableValue(existing.sourceData || {}, item.sourceData || {});
}
function chatu8ImageBlob(value) {
  if (value instanceof Blob) return value;
  const text = String(value || '').trim();
  if (!text.startsWith('data:')) return null;
  const comma = text.indexOf(',');
  if (comma < 0) return null;
  const header = text.slice(0,comma);
  const payload = text.slice(comma+1);
  const mime = (header.match(/^data:([^;,]+)/i)?.[1] || 'image/png').toLowerCase();
  try {
    if (header.includes(';base64')) {
      const binary = atob(payload);
      const bytes = new Uint8Array(binary.length);
      for (let i=0;i<binary.length;i++) bytes[i] = binary.charCodeAt(i);
      return new Blob([bytes],{type:mime});
    }
    return new Blob([decodeURIComponent(payload)],{type:mime});
  } catch {
    return null;
  }
}
async function importChatu8Cover(item,presetId,images) {
  if (!item?.previewImageId || !images || typeof images !== 'object') return false;
  const source = images[item.previewImageId];
  const blob = chatu8ImageBlob(source);
  if (!(blob instanceof Blob) || !String(blob.type||'').startsWith('image/')) return false;
  try {
    const cover = await compressPresetCover(blob);
    await putLocalAsset(presetCoverAssetKey(presetId),cover,{
      name:(item.name||'preset')+'-chatu8-cover.jpg',
      type:'image/jpeg'
    });
    return true;
  } catch (error) {
    console.warn('[Isolde.nai] 智绘姬预设封面导入失败',error);
    return false;
  }
}
async function applyChatu8PresetItems(source,{images={}}={}) {
  const items = Array.isArray(source?.items) ? source.items.filter(item=>item?.name) : [];
  if (!items.length) {
    showToast('没有找到可导入的智绘姬提示词预设');
    return {added:0,overwritten:0,skipped:0,covers:0};
  }

  let added=0, overwritten=0, skipped=0;
  const plan = items.map((item) => {
    const existing = presets.find((preset) => preset.name === item.name);
    if (!existing) return { state:'add', item, existing:null };
    return { state:chatu8PresetSame(existing,item)?'skip':'overwrite', item, existing };
  });
  for (const entry of plan) {
    if (entry.state === 'add') added++;
    else if (entry.state === 'overwrite') overwritten++;
    else skipped++;
  }

  const message = [
    '导入智绘姬提示词预设？',
    added ? '新增 ' + added + ' 个' : '',
    overwritten ? '同名覆盖 ' + overwritten + ' 个' : '',
    skipped ? '相同跳过 ' + skipped + ' 个' : '',
    '会完整保留原始预设字段；能映射到 Isolde.nai 的字段会直接生效。',
    Object.keys(images||{}).length ? '文件中的预览图会同步转成预设封面。' : ''
  ].filter(Boolean).join('\n');
  if (!confirm(message)) return {added:0,overwritten:0,skipped:0,covers:0,cancelled:true};

  const importedIds = new Map();
  for (const entry of plan) {
    if (entry.state === 'skip') {
      importedIds.set(entry.item.name,entry.existing.id);
      continue;
    }
    const merged = mergeChatu8Preset(entry.existing,entry.item);
    if (entry.existing) {
      const index = presets.findIndex(preset=>preset.id===entry.existing.id);
      if (index >= 0) presets[index] = merged;
    } else {
      presets.unshift(merged);
    }
    importedIds.set(entry.item.name,merged.id);
  }

  saveJson(PRESETS_KEY,presets);
  let covers=0;
  for (const entry of plan) {
    const id = importedIds.get(entry.item.name);
    if (id && await importChatu8Cover(entry.item,id,images)) covers++;
  }

  const activeId = source.activeName ? importedIds.get(source.activeName) : '';
  if (activeId) settings.presetId = activeId;
  renderPresetSelect();
  if (activeId) els.presetSelect.value = activeId;
  await renderPresetLibrary();
  updateAssembly();

  const parts=[];
  if(added)parts.push('新增 '+added);
  if(overwritten)parts.push('覆盖 '+overwritten);
  if(skipped)parts.push('跳过 '+skipped);
  if(covers)parts.push('封面 '+covers);
  if(activeId)parts.push('已切到智绘姬当前预设');
  showToast('智绘姬导入完成：'+parts.join('，'));
  return {added,overwritten,skipped,covers};
}
function chatu8PayloadLooksUsable(value){
  if(typeof value==='string')return Boolean(value.trim());
  const payload=chatu8NestedPayload(value);
  if(typeof payload==='string')return Boolean(payload.trim());
  if(!chatu8PlainObject(payload))return false;
  const mapped=mapChatu8PresetSource('probe',value);
  return Boolean(mapped.artist||mapped.positive||mapped.negative||mapped.previewImageId||mapped.hasGeneration||mapped.hasTags);
}
function chatu8EntriesFromContainer(container){
  if(Array.isArray(container))return container.map((value,index)=>[chatu8RecordName(value,index),value]).filter(([,value])=>chatu8PayloadLooksUsable(value));
  if(!chatu8PlainObject(container))return [];
  const meta=new Set(['images','image','assets','settings','version','kind','exportedAt','activeName','yusheid_novelai','metadata','meta']);
  return Object.entries(container).filter(([name])=>!meta.has(name)).filter(([name,value])=>String(name||'').trim()&&chatu8PayloadLooksUsable(value));
}
function chatu8CandidateContainers(raw){
  const out=[],seen=new Set();
  const add=(value,label)=>{if((!Array.isArray(value)&&!chatu8PlainObject(value))||seen.has(value))return;seen.add(value);out.push({value,label});};
  add(raw?.presets,'presets');add(raw?.yushe,'yushe');add(raw?.data?.presets,'data.presets');add(raw?.data?.yushe,'data.yushe');add(raw?.settings?.presets,'settings.presets');add(raw?.settings?.yushe,'settings.yushe');add(raw?.extensionSettings?.['st-chatu8']?.yushe,'extensionSettings.st-chatu8.yushe');add(raw?.['st-chatu8']?.yushe,'st-chatu8.yushe');add(raw?.data,'data');add(raw,'root');
  return out;
}
function chatu8ImageMap(raw){return [raw?.images,raw?.data?.images,raw?.assets?.images,raw?.settings?.images].find(value=>chatu8PlainObject(value))||{};}
function chatu8BundleSource(raw){
  if((!chatu8PlainObject(raw)&&!Array.isArray(raw)))return null;
  const candidates=chatu8CandidateContainers(raw).map(candidate=>({...candidate,entries:chatu8EntriesFromContainer(candidate.value)})).filter(candidate=>candidate.entries.length);
  if(!candidates.length)return null;
  candidates.sort((a,b)=>b.entries.length-a.entries.length);
  const chosen=candidates[0];
  const items=chosen.entries.map(([name,value],index)=>mapChatu8PresetSource(chatu8RecordName(value,index,name),value)).filter(item=>item.name&&(item.artist||item.positive||item.negative||item.hasGeneration||item.hasTags||item.previewImageId));
  if(!items.length)return null;
  const activeName=String(raw?.activeName||raw?.yusheid_novelai||raw?.data?.activeName||raw?.settings?.yusheid_novelai||'').trim();
  return {found:true,activeName,items,images:chatu8ImageMap(raw),sourceShape:chosen.label};
}

async function importChatu8PresetBundle(raw) {
  const source = chatu8BundleSource(raw);
  if (!source) throw new Error('没有识别到智绘姬提示词预设');
  return await applyChatu8PresetItems(source,{images:source.images});
}
function currentGenerationSettings() {
  return {
    model: els.model.value,
    sampler: els.sampler.value,
    steps: Number(els.steps.value),
    cfg: Number(els.cfg.value),
    cfgRescale: Number(els.guidanceRescale.value)
  };
}
function normalizedPresetGeneration(value,fallback=currentGenerationSettings()) {
  const source=value&&typeof value==='object'?value:{};
  return {
    model:String(source.model||fallback.model||''),
    sampler:String(source.sampler||fallback.sampler||''),
    steps:Math.round(clampNumber(source.steps,1,50,fallback.steps||28)),
    cfg:clampNumber(source.cfg,0,20,fallback.cfg||5),
    cfgRescale:clampNumber(source.cfgRescale,0,1,fallback.cfgRescale??.32)
  };
}
function selectHasValue(select,value){
  return Boolean(select&&[...select.options].some(option=>option.value===value));
}
function applyPresetGenerationSettings(preset) {
  if(!preset?.generation||typeof preset.generation!=='object')return false;
  const generation=normalizedPresetGeneration(preset.generation);
  if(selectHasValue(els.model,generation.model))els.model.value=generation.model;
  if(selectHasValue(els.sampler,generation.sampler))els.sampler.value=generation.sampler;
  els.steps.value=String(generation.steps);
  els.cfg.value=String(generation.cfg);
  els.guidanceRescale.value=String(generation.cfgRescale);
  updateGuidanceRescaleUi();
  updateReferenceModelHint();
  return true;
}
function selectPromptPreset(id,{goWorkbench=false}={}) {
  const preset=presets.find(item=>item.id===id);
  if(!preset)return;
  els.presetSelect.value=preset.id;
  settings.presetId=preset.id;
  applyPresetGenerationSettings(preset);
  updateAssembly();
  if(goWorkbench)goView('workbench');
}
function presetGenerationFromEditor() {
  return normalizedPresetGeneration({
    model:els.presetModel.value,
    sampler:els.presetSampler.value,
    steps:Number(els.presetSteps.value),
    cfg:Number(els.presetCfg.value),
    cfgRescale:Number(els.presetGuidanceRescale.value)
  });
}
function fillPresetGenerationEditor(preset=null) {
  const generation=normalizedPresetGeneration(preset?.generation);
  if(selectHasValue(els.presetModel,generation.model))els.presetModel.value=generation.model;
  if(selectHasValue(els.presetSampler,generation.sampler))els.presetSampler.value=generation.sampler;
  els.presetSteps.value=String(generation.steps);
  els.presetCfg.value=String(generation.cfg);
  els.presetGuidanceRescale.value=String(generation.cfgRescale);
}
function inspectPresetGeneration(params){
  if(!params||typeof params!=='object')return currentGenerationSettings();
  return normalizedPresetGeneration({
    model:params.model,
    sampler:params.sampler,
    steps:params.steps,
    cfg:params.cfg,
    cfgRescale:params.cfgRescale
  });
}
function presetCoverAssetKey(id){ return 'preset-cover:'+String(id||''); }
function setPresetCoverPreview(blob){
  if(presetCoverPreviewUrl){URL.revokeObjectURL(presetCoverPreviewUrl);presetCoverPreviewUrl=null;}
  const has=blob instanceof Blob;
  els.presetCoverPreview?.classList.toggle('is-empty',!has);
  if(els.removePresetCoverBtn)els.removePresetCoverBtn.disabled=!has&&presetCoverChange.mode!=='remove';
  if(has&&els.presetCoverPreviewImage){
    presetCoverPreviewUrl=URL.createObjectURL(blob);
    els.presetCoverPreviewImage.src=presetCoverPreviewUrl;
  }else if(els.presetCoverPreviewImage){
    els.presetCoverPreviewImage.removeAttribute('src');
  }
}
async function loadPresetCoverForEditor(id){
  const asset=id?await getLocalAsset(presetCoverAssetKey(id)):null;
  setPresetCoverPreview(asset?.blob||null);
}
async function rasterizePresetCoverJpeg(blob,{maxSide=900,quality=.86}={}){
  if(!(blob instanceof Blob))throw new Error('封面图片无效');
  const safeBlob=blob.type&&blob.type.startsWith('image/')
    ? blob
    : new Blob([blob],{type:'image/png'});
  const url=URL.createObjectURL(safeBlob);
  try{
    const image=await loadCanvasImage(url);
    const scale=Math.min(1,maxSide/Math.max(image.naturalWidth||1,image.naturalHeight||1));
    const width=Math.max(1,Math.round(image.naturalWidth*scale));
    const height=Math.max(1,Math.round(image.naturalHeight*scale));
    const canvas=document.createElement('canvas');
    canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d');
    if(!ctx)throw new Error('浏览器无法处理封面');
    ctx.fillStyle='#fff';
    ctx.fillRect(0,0,width,height);
    ctx.drawImage(image,0,0,width,height);
    return await new Promise((resolve,reject)=>canvas.toBlob(
      result=>result?resolve(result):reject(new Error('封面压缩失败')),
      'image/jpeg',
      quality
    ));
  }finally{
    URL.revokeObjectURL(url);
  }
}
async function compressPresetCover(blob){
  return await rasterizePresetCoverJpeg(blob,{maxSide:900,quality:.86});
}
function galleryBlobMime(bytes,fallback=''){
  if(bytes.length>=8&&bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47&&bytes[4]===0x0d&&bytes[5]===0x0a&&bytes[6]===0x1a&&bytes[7]===0x0a)return 'image/png';
  if(bytes.length>=3&&bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)return 'image/jpeg';
  if(bytes.length>=12&&String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP')return 'image/webp';
  if(bytes.length>=6){
    const gif=String.fromCharCode(...bytes.slice(0,6));
    if(gif==='GIF87a'||gif==='GIF89a')return 'image/gif';
  }
  return String(fallback||'').startsWith('image/')?fallback:'image/png';
}
async function rewrapGalleryPreviewBlob(blob){
  if(!(blob instanceof Blob))throw new Error('图库图片无效');
  const buffer=await blob.arrayBuffer();
  const bytes=new Uint8Array(buffer);
  return new Blob([buffer],{type:galleryBlobMime(bytes,blob.type)});
}
function cleanupPresetCoverPickerPreviews(){
  if(presetCoverPickerObserver){
    presetCoverPickerObserver.disconnect();
    presetCoverPickerObserver=null;
  }
  for(const url of presetCoverPickerUrls)URL.revokeObjectURL(url);
  presetCoverPickerUrls.clear();
  els.presetCoverPickerGrid?.querySelectorAll('img').forEach(img=>img.removeAttribute('src'));
}
async function loadPresetCoverPickerImage(img,button,blob){
  if(img.dataset.coverLoaded==='1'||img.dataset.coverLoading==='1')return;
  img.dataset.coverLoading='1';
  try{
    const normalized=await rewrapGalleryPreviewBlob(blob);
    const url=URL.createObjectURL(normalized);
    presetCoverPickerUrls.add(url);
    img.dataset.coverLoaded='1';
    img.src=url;
    img.onerror=async()=>{
      if(img.dataset.coverFallback==='1')return;
      img.dataset.coverFallback='1';
      try{
        img.src=await blobAsDataUrl(normalized);
      }catch(error){
        console.warn('[Isolde.nai] preset cover preview fallback failed',error);
        button.classList.add('preset-cover-picker-broken');
      }
    };
  }catch(error){
    console.warn('[Isolde.nai] preset cover preview failed',error);
    button.classList.add('preset-cover-picker-broken');
    const label=document.createElement('span');
    label.textContent='无法预览';
    button.appendChild(label);
  }finally{
    delete img.dataset.coverLoading;
  }
}
async function openPresetCoverPicker(){
  cleanupPresetCoverPickerPreviews();
  const items=await getGallery();
  els.presetCoverPickerGrid.innerHTML='';
  if(!items.length){
    const note=document.createElement('div');
    note.className='empty-note';
    note.textContent='图库还是空的，先生成一张图再来选封面。';
    els.presetCoverPickerGrid.appendChild(note);
    els.presetCoverPickerDialog.showModal();
    return;
  }

  const usable=items.filter(item=>item?.blob instanceof Blob);
  if(!usable.length){
    const note=document.createElement('div');
    note.className='empty-note';
    note.textContent='图库里暂时没有可用的图片。';
    els.presetCoverPickerGrid.appendChild(note);
    els.presetCoverPickerDialog.showModal();
    return;
  }

  const fragment=document.createDocumentFragment();
  const pending=[];
  for(const item of usable){
    const button=document.createElement('button');
    button.type='button';
    button.className='preset-cover-picker-item';
    const img=document.createElement('img');
    img.alt='图库封面候选';
    img.loading='lazy';
    button.appendChild(img);
    button.addEventListener('click',()=>{
      presetCoverChange={mode:'set',blob:item.blob};
      setPresetCoverPreview(item.blob);
      els.presetCoverPickerDialog.close();
    });
    fragment.appendChild(button);
    pending.push({button,img,blob:item.blob});
  }
  els.presetCoverPickerGrid.appendChild(fragment);
  els.presetCoverPickerDialog.showModal();

  if('IntersectionObserver' in window){
    presetCoverPickerObserver=new IntersectionObserver((entries)=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        const row=pending.find(item=>item.button===entry.target);
        if(!row)continue;
        presetCoverPickerObserver?.unobserve(row.button);
        loadPresetCoverPickerImage(row.img,row.button,row.blob);
      }
    },{root:els.presetCoverPickerDialog,rootMargin:'180px 0px',threshold:.01});
    pending.forEach(item=>presetCoverPickerObserver.observe(item.button));
  }else{
    pending.slice(0,12).forEach(item=>loadPresetCoverPickerImage(item.img,item.button,item.blob));
  }
}
function setPresetBatchMode(enabled){
  presetBatchMode=Boolean(enabled);
  if(presetBatchMode&&sortMode==='presets')sortMode='';
  if(!presetBatchMode)selectedPresetIds.clear();
  els.selectAllPresetsBtn?.classList.toggle('hidden',!presetBatchMode);
  els.presetList?.classList.toggle('preset-batch-mode',presetBatchMode);
  updateBatchDeletePresetsButton();
}
function updateBatchDeletePresetsButton(){
  if(!els.batchDeletePresetsBtn)return;
  if(!presetBatchMode)els.batchDeletePresetsBtn.textContent='批量';
  else if(!selectedPresetIds.size)els.batchDeletePresetsBtn.textContent='退出批量';
  else els.batchDeletePresetsBtn.textContent=`删除已选（${selectedPresetIds.size}）`;
  els.batchDeletePresetsBtn.classList.toggle('danger',presetBatchMode&&selectedPresetIds.size>0);
  updateSelectAllPresetsButton();
}
function updateSelectAllPresetsButton(){
  if(!els.selectAllPresetsBtn)return;
  const allSelected=presetBatchMode
    && presetVisibleIds.length>0
    && presetVisibleIds.every(id=>selectedPresetIds.has(id));
  els.selectAllPresetsBtn.textContent=allSelected?'取消全选':'全选';
  els.selectAllPresetsBtn.classList.toggle('is-all-selected',allSelected);
  els.selectAllPresetsBtn.setAttribute('aria-pressed',allSelected?'true':'false');
}
function setPresetSelected(card,id,selected){
  if(selected)selectedPresetIds.add(id);
  else selectedPresetIds.delete(id);
  card.classList.toggle('preset-selected',selected);
  card.querySelector('.preset-selection-cancel')?.classList.toggle('hidden',!selected);
  updateBatchDeletePresetsButton();
}
async function deleteSelectedPresets(){
  const ids=[...selectedPresetIds];
  if(!ids.length)return;
  if(ids.length>=presets.length){showToast('至少保留一个预设');return;}
  const deleting=new Set(ids);
  presets=presets.filter(item=>!deleting.has(item.id));
  saveJson(PRESETS_KEY,presets);
  await Promise.all(ids.map(id=>removeLocalAsset(presetCoverAssetKey(id)).catch(()=>{})));
  selectedPresetTagIds=new Set([...selectedPresetTagIds].filter(id=>!deleting.has(id)));
  if(settings.presetId&&deleting.has(settings.presetId))settings.presetId=presets[0]?.id||'';
  setPresetBatchMode(false);
  renderPresetSelect();
  await renderPresetLibrary();
  updateAssembly();
  showToast(`已删除 ${ids.length} 个预设`);
}
function pinPresetToTop(id){
  const index=presets.findIndex(item=>item.id===id);
  if(index<0)return;
  if(index===0){showToast('已经在最前面了');return;}
  const [item]=presets.splice(index,1);
  presets.unshift(item);
  saveJson(PRESETS_KEY,presets);
  renderPresetSelect();
  renderPresetLibrary();
  updateAssembly();
  showToast('已置顶「'+(item.name||'预设')+'」');
}
async function renderPresetLibrary() {
  renderPresetTagBar();
  els.presetList.innerHTML = '';
  els.presetList.classList.toggle('preset-sort-mode',sortMode==='presets');
  if (sortMode === 'presets') { renderInlineSort(els.presetList,'presets'); return; }

  const coverAssets=await listLocalAssets('preset-cover:').catch(()=>[]);
  const coverMap=new Map(coverAssets.map(item=>[String(item.key||''),item]));
  const activeTagFilters=[...presetTagFilters];
  const visiblePresets=activeTagFilters.length
    ? presets.filter(preset=>{
        const tags=normalizePresetTags(preset.tags);
        return activeTagFilters.every(tag=>tags.includes(tag));
      })
    : presets;
  presetVisibleIds=visiblePresets.map(preset=>preset.id);
  selectedPresetIds=new Set([...selectedPresetIds].filter(id=>presetVisibleIds.includes(id)));
  if(presetBatchMode&&!presetVisibleIds.length)setPresetBatchMode(false);
  els.presetList.classList.toggle('preset-batch-mode',presetBatchMode);
  updateBatchDeletePresetsButton();

  for (const p of visiblePresets) {
    const card=document.createElement('article');
    card.className='library-card preset-cover-card';
    const selected=selectedPresetIds.has(p.id);
    card.classList.toggle('preset-selected',selected);
    card.addEventListener('click',event=>{
      if(!presetBatchMode)return;
      if(event.target.closest('.preset-selection-cancel'))return;
      setPresetSelected(card,p.id,!selectedPresetIds.has(p.id));
    });

    const media=document.createElement('div');
    media.className='preset-cover-media';

    const cover=coverMap.get(presetCoverAssetKey(p.id));
    if(cover?.blob instanceof Blob){
      const img=document.createElement('img');
      const url=URL.createObjectURL(cover.blob);
      img.src=url;
      img.onload=()=>URL.revokeObjectURL(url);
      img.onerror=()=>URL.revokeObjectURL(url);
      img.alt=p.name+' 封面';
      media.appendChild(img);
    }else{
      const placeholder=document.createElement('div');
      placeholder.className='preset-cover-placeholder';
      placeholder.textContent='暂无封面';
      media.appendChild(placeholder);
    }

    const name=document.createElement('h3');
    name.className='preset-cover-name';
    name.textContent=p.name;
    media.appendChild(name);

    const pin=document.createElement('button');
    pin.type='button';
    pin.className='preset-cover-pin';
    pin.title='置顶预设';
    pin.setAttribute('aria-label','置顶预设 '+p.name);
    pin.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M7 10l5-5 5 5M5 3h14"/></svg>';
    pin.addEventListener('pointerdown',event=>event.stopPropagation());
    pin.addEventListener('click',event=>{event.stopPropagation();pinPresetToTop(p.id);});
    media.appendChild(pin);

    const trash=document.createElement('button');
    trash.type='button';
    trash.className='preset-cover-trash';
    trash.title='删除预设';
    trash.setAttribute('aria-label','删除预设 '+p.name);
    trash.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/></svg>';
    trash.disabled=presets.length<=1;
    trash.addEventListener('pointerdown',event=>event.stopPropagation());
    trash.addEventListener('click',event=>{event.stopPropagation();deletePreset(p.id);});
    media.appendChild(trash);

    card.appendChild(media);

    const cancel=document.createElement('button');
    cancel.type='button';
    cancel.className='preset-selection-cancel'+(selected?'':' hidden');
    cancel.textContent='取消';
    cancel.addEventListener('click',event=>{event.stopPropagation();setPresetSelected(card,p.id,false);});
    card.appendChild(cancel);

    const tags=normalizePresetTags(p.tags);
    if(tags.length){
      const tagBox=document.createElement('div');
      tagBox.className='preset-card-tags';
      for(const tag of tags){
        const tagButton=document.createElement('button');
        tagButton.type='button';
        tagButton.className='preset-card-tag';
        tagButton.textContent=tag;
        tagButton.addEventListener('pointerdown',event=>event.stopPropagation());
        tagButton.addEventListener('click',event=>{
          event.stopPropagation();
          presetTagFilters.add(tag);
          renderPresetLibrary();
        });
        tagBox.appendChild(tagButton);
      }
      card.appendChild(tagBox);
    }

    const actions=document.createElement('div');
    actions.className='card-actions preset-card-actions';
    actions.addEventListener('pointerdown',event=>event.stopPropagation());
    actions.appendChild(makeButton('编辑','small-btn',()=>openPresetEditor(p)));
    actions.appendChild(makeButton('设为当前','small-btn',()=>selectPromptPreset(p.id,{goWorkbench:true})));

    card.append(actions);
    if(!presetBatchMode)bindLongPressSort(card,'presets');
    els.presetList.appendChild(card);
  }

  if(!visiblePresets.length){
    const note=document.createElement('div');
    note.className='empty-note';
    note.textContent=presetTagFilters.size?'没有同时满足这些标签的预设。':'还没有预设。';
    els.presetList.appendChild(note);
  }
}

async function openPresetEditor(p=null) {
  els.presetDialogTitle.textContent = p ? '编辑预设' : '新增预设';
  els.presetId.value = p?.id || '';
  els.presetName.value = p?.name || '';
  els.presetTags.value = normalizePresetTags(p?.tags).join(', ');
  els.presetArtist.value = p?.artist || '';
  els.presetPositive.value = p?.positive || '';
  els.presetNegative.value = p?.negative || '';
  fillPresetGenerationEditor(p);
  presetCoverChange={mode:'keep',blob:null};
  setPresetCoverPreview(null);
  els.presetDialog.showModal();
  if(p?.id)await loadPresetCoverForEditor(p.id);
}
async function deletePreset(id) {
  const p=presets.find(x=>x.id===id);
  if (!p || !confirm(`删除预设「${p.name}」？`)) return;
  presets=presets.filter(x=>x.id!==id); saveJson(PRESETS_KEY,presets);
  await removeLocalAsset(presetCoverAssetKey(id)).catch(()=>{});
  if (settings.presetId===id) settings.presetId=presets[0]?.id || '';
  renderPresetSelect(); renderPresetLibrary(); updateAssembly();
}
function openDefaultPromptEditor() {
  els.defaultPromptPositive.value = defaultPrompts.positive || '';
  els.defaultPromptNegative.value = defaultPrompts.negative || '';
  els.defaultPromptDialog.showModal();
}
function saveDefaultPromptEditor() {
  defaultPrompts = {
    positive: els.defaultPromptPositive.value.trim(),
    negative: els.defaultPromptNegative.value.trim(),
    updatedAt: Date.now()
  };
  saveJson(DEFAULT_PROMPTS_KEY, defaultPrompts);
  els.defaultPromptDialog.close();
  updateAssembly();
  showToast('默认正负面已保存');
}
function renderAnchors() {
  els.anchorList.innerHTML='';
  if (sortMode === 'anchors') { renderInlineSort(els.anchorList,'anchors'); return; }
  for (const a of anchors) {
    const card=document.createElement('article'); card.className='library-card';
    const title=document.createElement('div'); title.className='library-title';
    const h=document.createElement('h3'); h.textContent=a.name; title.appendChild(h);
    const outfitCount=anchorOutfits(a).length;
    if(outfitCount){
      const badge=document.createElement('span');
      badge.className='anchor-outfit-count';
      badge.textContent=`${outfitCount} 套服设`;
      title.appendChild(badge);
    }
    card.appendChild(title);
    const actions=document.createElement('div'); actions.className='card-actions anchor-card-actions';
    actions.appendChild(makeButton('编辑','small-btn',()=>openAnchorEditor(a)));
    actions.appendChild(makeButton(selectedAnchorIds.includes(a.id)?'取消选中':'加入工作台','small-btn',()=>{
      const active=selectedAnchorIds.includes(a.id);
      selectedAnchorIds = active ? selectedAnchorIds.filter(id=>id!==a.id) : [...selectedAnchorIds,a.id];
      if(active) delete selectedOutfitIds[a.id];
      renderAnchors(); renderAnchorPicker(); updateAssembly();
    }));
    actions.appendChild(makeButton('删除','small-btn danger',()=>deleteAnchor(a.id)));
    card.appendChild(actions); bindLongPressSort(card,'anchors'); els.anchorList.appendChild(card);
  }
  if (!anchors.length) {
    const note=document.createElement('div'); note.className='empty-note'; note.textContent='还没有角色。点右上角「新增角色」开始存锚点。'; els.anchorList.appendChild(note);
  }
  renderAnchorPicker();
}
function renderAnchorOutfitEditor(anchor) {
  const host=els.anchorOutfitList;
  if(!host)return;
  host.innerHTML='';
  if(!anchor){
    const note=document.createElement('div');
    note.className='empty-note';
    note.textContent='保存角色后，可以从角色页的「+ 服设」给它添加衣服。';
    host.appendChild(note);
    return;
  }
  const outfits=anchorOutfits(anchor);
  if(!outfits.length){
    const note=document.createElement('div');
    note.className='empty-note';
    note.textContent='这个角色还没有服设。';
    host.appendChild(note);
    return;
  }
  for(const outfit of outfits){
    const details=document.createElement('details');
    details.className='outfit-edit-card';
    const summary=document.createElement('summary');
    summary.textContent=outfit.name||'未命名服设';
    details.appendChild(summary);

    const body=document.createElement('div');
    body.className='outfit-edit-body';
    const nameLabel=document.createElement('label');
    nameLabel.className='field compact-field';
    nameLabel.innerHTML='<span>服设名称</span>';
    const nameInput=document.createElement('input');
    nameInput.value=outfit.name||'';
    nameInput.placeholder='例如：白衬衫 / 冬季校服';
    nameLabel.appendChild(nameInput);

    const promptLabel=document.createElement('label');
    promptLabel.className='field compact-field';
    promptLabel.innerHTML='<span>服装词</span>';
    const promptInput=document.createElement('textarea');
    promptInput.rows=4;
    promptInput.value=outfit.prompt||'';
    promptInput.placeholder='只写可见服装，例如：white shirt, black trousers, ...';
    promptLabel.appendChild(promptInput);

    const actions=document.createElement('div');
    actions.className='outfit-edit-actions';
    actions.appendChild(makeButton('保存修改','small-btn',()=>{
      const nextName=nameInput.value.trim();
      if(!nextName){nameInput.focus();return;}
      outfit.name=nextName;
      outfit.prompt=promptInput.value.trim();
      outfit.updatedAt=Date.now();
      saveJson(ANCHORS_KEY,anchors);
      renderAnchorOutfitEditor(anchor);
      renderAnchors();
      updateAssembly();
      showToast('服设已修改');
    }));
    actions.appendChild(makeButton('删除','small-btn danger',()=>{
      if(!confirm(`删除「${outfit.name||'这套服设'}」？`))return;
      anchor.outfits=anchorOutfits(anchor).filter(item=>item.id!==outfit.id);
      if(selectedOutfitIds[anchor.id]===outfit.id)delete selectedOutfitIds[anchor.id];
      saveJson(ANCHORS_KEY,anchors);
      renderAnchorOutfitEditor(anchor);
      renderAnchors();
      updateAssembly();
      showToast('服设已删除');
    }));
    body.append(nameLabel,promptLabel,actions);
    details.appendChild(body);
    host.appendChild(details);
  }
}
function openAnchorEditor(a=null) {
  els.anchorDialogTitle.textContent=a?'编辑角色':'新增角色';
  els.anchorId.value=a?.id||''; els.anchorName.value=a?.name||''; els.anchorPrompt.value=a?.prompt||''; els.anchorNegative.value=a?.negative||'';
  renderAnchorOutfitEditor(a);
  els.anchorDialog.showModal();
}
function renderOutfitCharacterOptions() {
  if(!els.outfitCharacterList)return;
  els.outfitCharacterList.innerHTML='';
  if(!anchors.length){
    const note=document.createElement('div');
    note.className='empty-note';
    note.textContent='先添加角色，才能给角色加服设。';
    els.outfitCharacterList.appendChild(note);
    return;
  }
  const preselected=new Set(selectedAnchorIds);
  for(const anchor of anchors){
    const label=document.createElement('label');
    label.className='outfit-character-option';
    const input=document.createElement('input');
    input.type='checkbox';
    input.value=anchor.id;
    input.checked=preselected.has(anchor.id);
    const span=document.createElement('span');
    span.textContent=anchor.name;
    label.append(input,span);
    els.outfitCharacterList.appendChild(label);
  }
}
function openOutfitCreator() {
  if(!anchors.length){showToast('先添加角色');return;}
  els.outfitName.value='';
  els.outfitPrompt.value='';
  renderOutfitCharacterOptions();
  els.outfitDialog.showModal();
}
function saveSharedOutfit() {
  const name=els.outfitName.value.trim();
  const prompt=els.outfitPrompt.value.trim();
  if(!name){els.outfitName.focus();return;}
  const ids=[...els.outfitCharacterList.querySelectorAll('input[type="checkbox"]:checked')].map(input=>input.value);
  if(!ids.length){showToast('至少选一个角色');return;}
  const now=Date.now();
  let added=0;
  for(const id of ids){
    const anchor=anchors.find(item=>item.id===id);
    if(!anchor)continue;
    const outfits=anchorOutfits(anchor);
    outfits.push({id:uid('outfit'),name,prompt,updatedAt:now});
    anchor.outfits=outfits;
    anchor.updatedAt=now;
    added++;
  }
  saveJson(ANCHORS_KEY,anchors);
  els.outfitDialog.close();
  renderAnchors();
  updateAssembly();
  showToast(`服设已加入 ${added} 个角色`);
}
function deleteAnchor(id) {
  const a=anchors.find(x=>x.id===id);
  if (!a || !confirm(`删除角色「${a.name}」？`)) return;
  anchors=anchors.filter(x=>x.id!==id); selectedAnchorIds=selectedAnchorIds.filter(x=>x!==id);
  delete selectedOutfitIds[id];
  saveJson(ANCHORS_KEY,anchors); renderAnchors(); updateAssembly();
}
const NAI_PNG_SIGNATURE=[137,80,78,71,13,10,26,10];
const NAI_META_MAX=4*1024*1024;
function bytesEqualAt(bytes,values,offset=0){return values.every((value,index)=>bytes[offset+index]===value);}
function decodeUtf8OrLatin1(bytes){try{return new TextDecoder('utf-8',{fatal:true}).decode(bytes);}catch{return new TextDecoder('iso-8859-1').decode(bytes);}}
async function inflateNaiMetadata(bytes){
  if(typeof DecompressionStream==='function'){
    const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
    const reader=stream.getReader(),chunks=[];let total=0;
    try{while(true){const part=await reader.read();if(part.done)break;total+=part.value.byteLength;if(total>NAI_META_MAX)throw new Error('压缩 metadata 过大');chunks.push(part.value);}}finally{reader.releaseLock();}
    const out=new Uint8Array(total);let offset=0;for(const chunk of chunks){out.set(chunk,offset);offset+=chunk.byteLength;}return out;
  }
  const mod=await import('https://cdn.jsdelivr.net/npm/fflate@0.8.2/+esm');
  const out=mod.unzlibSync(bytes);if(out.byteLength>NAI_META_MAX)throw new Error('压缩 metadata 过大');return out;
}
async function decodeNaiTextChunk(type,data){
  const zero=data.indexOf(0);if(zero<=0)return null;
  const keyword=new TextDecoder('iso-8859-1').decode(data.subarray(0,zero));
  if(type==='tEXt')return {keyword,text:decodeUtf8OrLatin1(data.subarray(zero+1))};
  if(type==='zTXt'){if(data[zero+1]!==0)return null;return {keyword,text:decodeUtf8OrLatin1(await inflateNaiMetadata(data.subarray(zero+2)))}}
  if(type==='iTXt'){
    if(zero+3>data.length)return null;const compressed=data[zero+1]===1;if(data[zero+2]!==0)return null;
    const languageEnd=data.indexOf(0,zero+3);if(languageEnd<0)return null;const translatedEnd=data.indexOf(0,languageEnd+1);if(translatedEnd<0)return null;
    let textBytes=data.subarray(translatedEnd+1);if(compressed)textBytes=await inflateNaiMetadata(textBytes);return {keyword,text:new TextDecoder('utf-8').decode(textBytes)};
  }
  return null;
}
async function gunzipBytes(bytes){
  if(typeof DecompressionStream==='function'){
    const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const out=await new Response(stream).arrayBuffer();
    return new Uint8Array(out);
  }
  const mod=await import('https://cdn.jsdelivr.net/npm/fflate@0.8.2/+esm');
  return mod.gunzipSync(bytes);
}
function stealthByteReader(imageData,width,height,mode='alpha'){
  const data=imageData.data;
  const pixelCount=width*height;
  const bitsPerPixel=mode==='rgb'?3:1;
  const capacity=pixelCount*bitsPerPixel;
  const bitAt=(bitIndex)=>{
    const pixelIndex=Math.floor(bitIndex/bitsPerPixel);
    if(pixelIndex<0||pixelIndex>=pixelCount)return 0;
    const x=Math.floor(pixelIndex/height),y=pixelIndex%height;
    const base=(y*width+x)*4;
    if(mode==='rgb')return data[base+(bitIndex%3)]&1;
    return data[base+3]&1;
  };
  const bytesAt=(startBit,count)=>{
    const out=new Uint8Array(count);
    for(let i=0;i<count;i++){
      let value=0;
      for(let b=0;b<8;b++)value=(value<<1)|bitAt(startBit+i*8+b);
      out[i]=value;
    }
    return out;
  };
  return {capacity,bitAt,bytesAt};
}
async function readStealthPngMetadata(file){
  const url=URL.createObjectURL(file);
  try{
    const image=await loadCanvasImage(url);
    const width=image.naturalWidth,height=image.naturalHeight;
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)return null;
    ctx.drawImage(image,0,0);
    const imageData=ctx.getImageData(0,0,width,height);
    const sigBytes=new TextEncoder().encode('stealth_pnginfo').length;
    for(const mode of ['alpha','rgb']){
      const reader=stealthByteReader(imageData,width,height,mode);
      if(reader.capacity<(sigBytes*8+32))continue;
      let signature='';
      try{signature=new TextDecoder().decode(reader.bytesAt(0,sigBytes));}catch{continue;}
      const allowed=mode==='alpha'
        ? new Set(['stealth_pnginfo','stealth_pngcomp'])
        : new Set(['stealth_rgbinfo','stealth_rgbcomp']);
      if(!allowed.has(signature))continue;
      let lengthBits=0;
      for(let i=0;i<32;i++)lengthBits=lengthBits*2+reader.bitAt(sigBytes*8+i);
      if(!Number.isFinite(lengthBits)||lengthBits<=0||lengthBits>NAI_META_MAX*8)continue;
      const payloadStart=sigBytes*8+32;
      if(payloadStart+lengthBits>reader.capacity)continue;
      const payload=reader.bytesAt(payloadStart,Math.floor(lengthBits/8));
      const raw=signature.endsWith('comp')?await gunzipBytes(payload):payload;
      const text=new TextDecoder('utf-8').decode(raw).trim();
      if(text)return {text,signature,mode};
    }
  }catch(e){console.warn('Stealth PNG metadata 解析失败',e);}
  finally{URL.revokeObjectURL(url);}
  return null;
}
async function destroyStealthAlphaMetadata(blob){
  if(!(blob instanceof Blob)||blob.type&&blob.type!=='image/png')return blob;
  const url=URL.createObjectURL(blob);
  try{
    const image=await loadCanvasImage(url);
    const width=image.naturalWidth,height=image.naturalHeight;
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)return blob;
    ctx.drawImage(image,0,0);
    const imageData=ctx.getImageData(0,0,width,height);
    const data=imageData.data;
    let effectivelyOpaque=true;
    for(let i=3;i<data.length;i+=4){if(data[i]<254){effectivelyOpaque=false;break;}}
    for(let i=3;i<data.length;i+=4){
      data[i]=effectivelyOpaque?255:(data[i]&0xFE);
    }
    ctx.putImageData(imageData,0,0);
    return await new Promise((resolve,reject)=>canvas.toBlob(result=>result?resolve(result):reject(new Error('PNG 清理失败')),'image/png'));
  }finally{URL.revokeObjectURL(url);}
}
async function sanitizeNaiPngMetadata(blob){
  const stealthClean=await destroyStealthAlphaMetadata(blob);
  return await stripPngMetadata(stealthClean);
}

async function readNaiPngText(file){
  if(file.size>40*1024*1024)throw new Error('图片太大，请控制在 40MB 以内');
  const buffer=await file.arrayBuffer(),bytes=new Uint8Array(buffer);
  if(bytes.length<33||!bytesEqualAt(bytes,NAI_PNG_SIGNATURE))throw new Error('请选择 PNG 图片');
  const view=new DataView(buffer),width=view.getUint32(16,false),height=view.getUint32(20,false),entries=[];let offset=8,count=0,totalText=0;
  while(offset+12<=bytes.length&&count++<4096){
    const length=view.getUint32(offset,false),type=new TextDecoder('iso-8859-1').decode(bytes.subarray(offset+4,offset+8)),start=offset+8,end=start+length,next=end+4;
    if(end<start||next>bytes.length)break;
    if(['tEXt','zTXt','iTXt'].includes(type)){try{const entry=await decodeNaiTextChunk(type,bytes.subarray(start,end));if(entry){totalText+=entry.text.length;if(totalText<=NAI_META_MAX)entries.push(entry);}}catch{}}
    offset=next;if(type==='IEND')break;
  }
  const stealth=await readStealthPngMetadata(file);
  return {entries,width,height,stealth};
}
function nestedNaiMetadata(value,source=''){
  if(!value)return null;
  if(typeof value==='object'&&!Array.isArray(value)){
    const comment=value.Comment??value.comment;
    if(comment&&typeof comment==='object')return {...comment,Source:comment.Source||comment.source||value.Source||value.source||source};
    if(typeof comment==='string'){const nested=nestedNaiMetadata(comment,value.Source||value.source||source);if(nested)return nested;}
    if(value.prompt||value.v4_prompt||value.steps||value.sampler||value.uc)return {...value,Source:value.Source||value.source||source};
    return null;
  }
  const text=String(value).trim();if(!text)return null;if(text.startsWith('{')){try{return nestedNaiMetadata(JSON.parse(text),source);}catch{}}return null;
}
function naiModelFromMeta(raw){
  const explicit=String(raw.model||'').trim();if(explicit)return explicit;const source=String(raw.Source||raw.source||'').toLowerCase();
  if(source.includes('v5')||source.includes('diffusion 5'))return 'nai-diffusion-5-full';
  if(source.includes('4.5')&&source.includes('curated'))return 'nai-diffusion-4-5-curated';
  if(source.includes('4.5'))return 'nai-diffusion-4-5-full';
  if(source.includes('v4')&&source.includes('curated'))return 'nai-diffusion-4-curated-preview';
  if(source.includes('v4')||source.includes('diffusion 4'))return 'nai-diffusion-4-full';
  if(source.includes('v3')||source.includes('diffusion 3'))return 'nai-diffusion-3';
  return raw.Source||raw.source||'';
}
function naiPromptText(raw,description=''){return String(raw.prompt||raw.v4_prompt?.caption?.base_caption||description||'').trim();}
function naiNegativeText(raw){return String(raw.uc||raw.negative_prompt||raw.v4_negative_prompt?.caption?.base_caption||'').trim();}
function splitPromptTokens(text){
  const out=[];let buf='',depth=0,quote='';
  for(const ch of String(text||'')){
    if(quote){buf+=ch;if(ch===quote)quote='';continue;}
    if(ch==='"'||ch==="'"){quote=ch;buf+=ch;continue;}
    if('([{'.includes(ch))depth++;else if(')]}'.includes(ch))depth=Math.max(0,depth-1);
    if(ch===','&&depth===0){if(buf.trim())out.push(buf.trim());buf='';}else buf+=ch;
  }
  if(buf.trim())out.push(buf.trim());return out;
}
function splitArtistPrompt(text){
  const artist=[],positive=[];
  for(const token of splitPromptTokens(text)){const isArtist=/\bartist\s*:/i.test(token);const isYear=/^(?:\s*[\d.]+\s*::\s*)?year\s+(?:19|20)\d{2}(?:\s*::\s*)?\s*$/i.test(token);(isArtist||isYear?artist:positive).push(token);}
  return {artist:artist.join(', '),positive:positive.join(', ')};
}

function naiCharacterCaptions(raw){
  const positive=raw?.v4_prompt?.caption?.char_captions
    || raw?.v4_prompt?.char_captions
    || [];
  const negative=raw?.v4_negative_prompt?.caption?.char_captions
    || raw?.v4_negative_prompt?.char_captions
    || [];
  const out=[];
  if(Array.isArray(positive)&&positive.length){
    positive.forEach((entry,index)=>{
      const prompt=String(entry?.char_caption??entry?.caption??entry?.prompt??'').trim();
      if(!prompt)return;
      const neg=negative[index];
      out.push({
        prompt,
        negative:String(neg?.char_caption??neg?.caption??neg?.prompt??'').trim(),
        centers:Array.isArray(entry?.centers)?entry.centers:[]
      });
    });
    return out;
  }
  const legacy=Array.isArray(raw?.characterPrompts)?raw.characterPrompts:[];
  legacy.forEach(entry=>{
    const prompt=String(entry?.prompt??entry?.caption??entry?.char_caption??'').trim();
    if(!prompt)return;
    out.push({
      prompt,
      negative:String(entry?.uc??entry?.negative??entry?.negative_prompt??'').trim(),
      centers:Array.isArray(entry?.centers)?entry.centers:[]
    });
  });
  return out;
}

function boolLabel(value){return value===true?'开':value===false?'关':'';}
function normalizedInspectParams(raw,width,height){
  const vibeCount=Array.isArray(raw.reference_image_multiple)?raw.reference_image_multiple.length:0;
  const refCount=Array.isArray(raw.director_reference_images)?raw.director_reference_images.length:0;
  return {model:naiModelFromMeta(raw),width:Number(raw.width)||width||null,height:Number(raw.height)||height||null,seed:raw.seed??null,steps:raw.steps??null,cfg:raw.scale??raw.cfg_scale??null,sampler:raw.sampler??null,noiseSchedule:raw.noise_schedule??null,cfgRescale:raw.cfg_rescale??null,smea:raw.autoSmea??raw.smea??null,dynamicThresholding:raw.dynamic_thresholding??null,qualityToggle:raw.qualityToggle??null,ucPreset:raw.ucPreset??null,vibeCount,referenceCount:refCount,source:String(raw.Source||raw.source||'')};
}
function renderInspectParams(params){
  const entries=[['Model',params.model],['尺寸',params.width&&params.height?String(params.width)+' × '+String(params.height):''],['Seed',params.seed],['Steps',params.steps],['CFG',params.cfg],['Sampler',params.sampler],['Noise',params.noiseSchedule],['CFG Rescale',params.cfgRescale],['SMEA',boolLabel(params.smea)],['Dynamic',boolLabel(params.dynamicThresholding)],['Quality',boolLabel(params.qualityToggle)],['UC Preset',params.ucPreset],['Vibe',params.vibeCount?String(params.vibeCount)+' 个':''],['Reference',params.referenceCount?String(params.referenceCount)+' 个':'']].filter((pair)=>pair[1]!==null&&pair[1]!==undefined&&String(pair[1])!=='');
  els.naiInspectParams.innerHTML='';
  for(const pair of entries){const row=document.createElement('div');row.className='inspect-param';const key=document.createElement('span');key.textContent=pair[0];const val=document.createElement('strong');val.textContent=String(pair[1]);row.append(key,val);els.naiInspectParams.appendChild(row);}
}
async function inspectNaiImage(file){
  const data=await readNaiPngText(file),entries=data.entries,sourceEntry=entries.find((entry)=>entry.keyword.toLowerCase()==='source')?.text?.trim()||'',description=entries.find((entry)=>entry.keyword.toLowerCase()==='description')?.text?.trim()||'';
  let raw=null;
  for(const key of ['comment','description']){for(const candidate of entries.filter((entry)=>entry.keyword.toLowerCase()===key)){raw=nestedNaiMetadata(candidate.text,sourceEntry);if(raw)break;}if(raw)break;}
  if(!raw&&data.stealth?.text)raw=nestedNaiMetadata(data.stealth.text,sourceEntry);
  if(!raw)throw new Error('没有检测到可解析的 NovelAI metadata');
  const prompt=naiPromptText(raw,description);if(!prompt&&!raw.steps&&!raw.sampler)throw new Error('这张 PNG 没有完整的 NovelAI 生成参数');
  const split=splitArtistPrompt(prompt);return {file,artist:split.artist,positive:split.positive,negative:naiNegativeText(raw),characters:naiCharacterCaptions(raw),params:normalizedInspectParams(raw,data.width,data.height)};
}
function resetNaiInspector(){
  currentNaiInspect=null;if(naiInspectPreviewUrl){URL.revokeObjectURL(naiInspectPreviewUrl);naiInspectPreviewUrl=null;}els.naiInspectFile.value='';els.naiInspectPreview.removeAttribute('src');if(els.naiInspectUseAsCover)els.naiInspectUseAsCover.checked=false;els.naiInspectEmpty.classList.remove('hidden');els.naiInspectResult.classList.add('hidden');els.naiInspectParams.innerHTML='';
}
async function handleNaiInspectFile(file){
  const result=await inspectNaiImage(file);currentNaiInspect=result;if(naiInspectPreviewUrl)URL.revokeObjectURL(naiInspectPreviewUrl);naiInspectPreviewUrl=URL.createObjectURL(file);els.naiInspectPreview.src=naiInspectPreviewUrl;els.naiInspectFileName.textContent=file.name||'NAI 图片';els.naiInspectSource.textContent=result.params.source||result.params.model||'NovelAI';els.naiInspectPresetName.value=(file.name||'NAI 预设').replace(/\.[^.]+$/,'');els.naiInspectArtist.value=result.artist;els.naiInspectPositive.value=result.positive;els.naiInspectNegative.value=result.negative;renderInspectParams(result.params);els.naiInspectEmpty.classList.add('hidden');els.naiInspectResult.classList.remove('hidden');
}
async function addInspectedPreset(){
  if(!currentNaiInspect)return;
  const name=els.naiInspectPresetName.value.trim();
  if(!name){els.naiInspectPresetName.focus();return;}
  const id=uid('preset');
  try{
    if(els.naiInspectUseAsCover?.checked&&currentNaiInspect.file instanceof Blob){
      const coverBlob=await compressPresetCover(currentNaiInspect.file);
      await putLocalAsset(presetCoverAssetKey(id),coverBlob,{name:name+'-cover.jpg',type:'image/jpeg'});
    }
    const item={id,name,artist:els.naiInspectArtist.value.trim(),positive:els.naiInspectPositive.value.trim(),negative:els.naiInspectNegative.value.trim(),generation:inspectPresetGeneration(currentNaiInspect.params),naiParams:{...currentNaiInspect.params},importedFrom:'nai-png',updatedAt:Date.now()};
    presets.unshift(item);
    saveJson(PRESETS_KEY,presets);
    settings.presetId=id;
    renderPresetSelect();
    selectPromptPreset(id);
    renderPresetLibrary();
    els.naiInspectDialog.close();
    showToast('预设「'+name+'」已加入');
  }catch(e){
    console.error(e);
    showToast((e?.message||'预设加入失败').slice(0,160));
  }
}
function ucPresetNoneIndex(model) {
  if (model==='nai-diffusion-4-5-curated') return 3;
  if (model.startsWith('nai-diffusion-4')) return 2;
  return 4;
}
function normalizeCharacterCaption(value) {
  const normalized = String(value || '').split(',').map((part)=>{
    const tag=part.trim();
    const counted = tag.match(/^\d+\s*(girls?|boys?|women?|men|woman|man|others?|people|persons?)$/i);
    if (!counted) return tag;
    const kind = counted[1].toLowerCase();
    if (kind.startsWith('girl')) return 'girl';
    if (kind.startsWith('boy')) return 'boy';
    if (kind === 'women' || kind === 'woman') return 'woman';
    if (kind === 'men' || kind === 'man') return 'man';
    if (kind.startsWith('other')) return 'other';
    return 'person';
  }).filter(Boolean);
  const subject = normalized.filter(tag => /^(?:girl|boy|woman|man|other|person)$/i.test(tag));
  const rest = normalized.filter(tag => !/^(?:girl|boy|woman|man|other|person)$/i.test(tag));
  return [...subject, ...rest].join(', ');
}
function supportsCharacterPrompts(model) {
  return model.startsWith('nai-diffusion-5') || model.includes('nai-diffusion-4-5');
}
function sceneCharactersForGallery(value) {
  if(!Array.isArray(value))return[];
  return value.map((character)=>{
    if(!character||typeof character!=='object')return null;
    const prompt=String(character.prompt||character.appearance||'').trim();
    if(!prompt)return null;
    return {
      name:String(character.name||'').trim(),
      anchor:String(character.anchor||'').trim(),
      prompt
    };
  }).filter(Boolean);
}
function mergeGalleryScenePrompt(scenePrompt,sceneCharacters){
  const base=String(scenePrompt||'').trim();
  const extras=sceneCharactersForGallery(sceneCharacters).map(item=>item.prompt).filter(Boolean);
  if(!extras.length)return base;
  const extraText=cleanJoin(extras);
  const textMatch=/\bTEXT\s*:/i.exec(base);
  if(!textMatch)return cleanJoin([base,extraText]);
  const before=base.slice(0,textMatch.index).trim().replace(/[,\s]+$/g,'');
  const textBlock=base.slice(textMatch.index).trim();
  const visual=cleanJoin([before,extraText]);
  return [visual,textBlock].filter(Boolean).join('\n');
}
function normalizedCharacterTagForDedupe(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)::\s*/, '')
    .replace(/\s*::$/, '')
    .replace(/\s+/g, ' ');
}
function dedupeCharacterPromptTags(prompt, blockedPrompt='') {
  const blocked=new Set(String(blockedPrompt||'').split(',').map(normalizedCharacterTagForDedupe).filter(Boolean));
  const seen=new Set();
  return String(prompt||'').split(',').map((part)=>part.trim()).filter(Boolean).filter((tag)=>{
    const key=normalizedCharacterTagForDedupe(tag);
    if(!key||blocked.has(key)||seen.has(key))return false;
    seen.add(key);
    return true;
  }).join(', ');
}
function normalizeAnchorIdentity(value){
  return String(value||'').normalize('NFKC').toLowerCase().replace(/[\s._·•・\-—–\/\\()[\]{}'"“”‘’]+/g,'');
}
function findSavedAnchor(...values){
  const wanted=values.map(normalizeAnchorIdentity).filter(Boolean);
  if(!wanted.length)return null;
  for(const item of anchors){
    const names=[item?.name].map(normalizeAnchorIdentity).filter(Boolean);
    if(wanted.some(value=>names.includes(value)))return item;
  }
  return null;
}
function upsertAutomaticAnchors(value){
  const requested=Array.isArray(value)?value:[];
  const saved=[];
  let changed=false;
  for(const candidate of requested){
    if(!candidate||typeof candidate!=='object')continue;
    const requestedName=String(candidate.name||'').trim().slice(0,100);
    const prompt=String(candidate.prompt||candidate.appearance||'').trim();
    if(!requestedName||!prompt)continue;
    const existing=findSavedAnchor(requestedName);
    if(existing){
      saved.push({id:existing.id,name:existing.name,requestedName,created:false});
      continue;
    }
    const now=Date.now();
    const item={
      id:uid('anchor'),
      name:requestedName,
      prompt,
      source:'tavern-auto',
      createdAt:now,
      updatedAt:now
    };
    anchors.unshift(item);
    saved.push({id:item.id,name:item.name,requestedName,created:true});
    changed=true;
  }
  return {saved,changed};
}
function resolveAutomaticCharacters(value) {
  if(!Array.isArray(value))return[];
  return value.map((character)=>{
    if(!character||typeof character!=='object')return null;
    const anchorName=String(character.anchor||'').trim();
    const characterName=String(character.name||'').trim();
    const saved=findSavedAnchor(anchorName,characterName);
    const savedPrompt=dedupeCharacterPromptTags(String(saved?.prompt||'').trim());
    const discoveredAppearance=saved?'':dedupeCharacterPromptTags(String(character.appearance||character.fixed_appearance||character.fixedAppearance||'').trim());
    const rawCurrentPrompt=String(character.prompt||character.appearance||'').trim();
    // Anchored characters get permanent appearance from the saved anchor exactly once.
    // Director output may repeat appearance copied from the character card/persona;
    // remove tags already covered by the anchor while preserving scene-only tags.
    const currentPrompt=saved
      ? dedupeCharacterPromptTags(rawCurrentPrompt,savedPrompt)
      : dedupeCharacterPromptTags(rawCurrentPrompt,discoveredAppearance);
    const prompt=cleanJoin([savedPrompt,discoveredAppearance,currentPrompt]);
    if(!prompt)return null;
    const negative=String(saved?.negative||character.negative||'').trim();
    return {name:String(character.name||anchorName||'').trim(),anchor:saved?saved.name:'',prompt,negative};
  }).filter(Boolean);
}
function buildNaiPayload(seed=null,promptOverride=null,sizeOverride=null) {
  const source=promptOverride&&typeof promptOverride==='object'?promptOverride:assemblePrompts();
  const positive=String(source.basePositive ?? source.positive ?? '');
  const negative=String(source.negative||'');
  const model=String(els.model.value||'').trim();
  if(!model) throw new Error('先选择或填写模型');
  const isV5=model.startsWith('nai-diffusion-5');
  const characters=Array.isArray(source.resolvedCharacters)?source.resolvedCharacters:resolveAutomaticCharacters(source.characters);
  const charCaptions=supportsCharacterPrompts(model)
    ? characters.map((character)=>({char_caption:normalizeCharacterCaption(character.prompt),centers:[{x:0.5,y:0.5}]}))
    : [];
  const charNegativeCaptions=supportsCharacterPrompts(model)
    ? characters.map((character)=>({char_caption:normalizeCharacterCaption(character.negative||''),centers:[{x:0.5,y:0.5}]}))
    : [];
  const widthSource=sizeOverride&&Number.isFinite(Number(sizeOverride.width))?sizeOverride.width:els.width.value;
  const heightSource=sizeOverride&&Number.isFinite(Number(sizeOverride.height))?sizeOverride.height:els.height.value;
  const width=Math.round(clampNumber(widthSource,256,2048,1024)/64)*64;
  const height=Math.round(clampNumber(heightSource,256,2048,1024)/64)*64;
  const params={
    params_version:isV5?4:3,
    width,height,scale:clampNumber(els.cfg.value,0,20,5),
    sampler:els.sampler.value,
    steps:Math.round(clampNumber(els.steps.value,1,50,28)),
    n_samples:1,ucPreset:ucPresetNoneIndex(model),qualityToggle:false,autoSmea:false,
    dynamic_thresholding:false,controlnet_strength:1,legacy:false,add_original_image:true,
    noise_schedule:'karras',legacy_v3_extend:false,skip_cfg_above_sigma:null,use_coords:false,
    normalize_reference_strength_multiple:true,inpaintImg2ImgStrength:1,
    legacy_uc:false,negative_prompt:negative,deliberate_euler_ancestral_bug:false,prefer_brownian:true,
    image_format:'png',
    v4_prompt:{caption:{base_caption:positive,char_captions:charCaptions},use_coords:false,use_order:true},
    v4_negative_prompt:{
      caption:{base_caption:negative,char_captions:charNegativeCaptions},
      legacy_uc:false
    },
    characterPrompts:[]
  };
  if (seed !== null && seed !== undefined && String(seed).trim() !== '') {
    params.seed = Number(seed);
  }
  if (!model.includes('full-medium')) params.cfg_rescale=clampNumber(els.guidanceRescale.value,0,1,.32);
  return {input:positive,model,action:'generate',use_new_shared_trial:true,parameters:params};
}
function isPng(bytes){return bytes.length>8&&bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47;}
async function pngFromMaybeZip(bytes) {
  if (isPng(bytes)) return new Blob([bytes],{type:'image/png'});
  if (!(bytes[0]===0x50&&bytes[1]===0x4b)) {
    const txt=new TextDecoder().decode(bytes.slice(0,900)).trim(); throw new Error(txt||'接口没有返回 PNG/ZIP');
  }
  const {unzipSync}=await import('https://cdn.jsdelivr.net/npm/fflate@0.8.2/+esm');
  const files=unzipSync(bytes); const key=Object.keys(files).find(n=>n.toLowerCase().endsWith('.png'));
if(!key) throw new Error('ZIP 中没有找到 PNG');
  return new Blob([files[key]],{type:'image/png'});
}
function base64ImageBlob(value,mime='image/png'){
  const raw=String(value||'').trim();
  const match=raw.match(/^data:(image\/[a-z0-9.+-]+);base64,(.*)$/is);
  const type=match?.[1]||mime||'image/png';
  const body=(match?match[2]:raw).replace(/\s+/g,'');
  if(body.length<64) throw new Error('图片 Base64 数据为空');
  const binary=atob(body);
  const bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  return new Blob([bytes],{type});
}
function imageCandidates(value,path='',out=[]){
  if(value===null||value===undefined)return out;
  if(typeof value==='string'){
    const text=value.trim();
    if(!text)return out;
    const dataUrl=text.match(/data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=\s]+/i);
    if(dataUrl)out.push({kind:'base64',value:dataUrl[0],score:100,path});
    else if(/^https?:\/\//i.test(text)&&/(?:url|image|img|output|result|data)/i.test(path))out.push({kind:'url',value:text,score:80,path});
    else if(/^(?:iVBOR|\/9j\/|R0lGOD|UklGR)[A-Za-z0-9+/=\s]+$/.test(text.replace(/\s+/g,''))&&text.length>256)out.push({kind:'base64',value:text,score:70,path});
    return out;
  }
  if(Array.isArray(value)){
    value.forEach((item,index)=>imageCandidates(item,path+'.'+index,out));
    return out;
  }
  if(typeof value==='object'){
    for(const [key,item] of Object.entries(value)){
      const next=path?path+'.'+key:key;
      const lower=key.toLowerCase();
      if(typeof item==='string'){
        if(['b64_json','base64','image_base64','imagebase64','result'].includes(lower)&&item.trim().length>128){
          out.push({kind:'base64',value:item,mime:String(value.mimeType||value.mime_type||'image/png'),score:lower==='b64_json'?120:105,path:next});
          continue;
        }
        if(['url','image_url','imageurl'].includes(lower)&&/^https?:\/\//i.test(item.trim())){
          out.push({kind:'url',value:item.trim(),score:115,path:next});
          continue;
        }
        if(lower==='data'&&/(?:inlineData|inline_data)/i.test(path)&&item.trim().length>128){
          out.push({kind:'base64',value:item,mime:String(value.mimeType||value.mime_type||'image/png'),score:125,path:next});
          continue;
        }
      }
      imageCandidates(item,next,out);
    }
  }
  return out;
}
async function blobFromCandidate(candidate){
  if(candidate.kind==='base64')return base64ImageBlob(candidate.value,candidate.mime);
  const response=await fetch(candidate.value,{cache:'no-store'});
  if(!response.ok)throw new Error(`图片 URL 读取失败 ${response.status}`);
  const blob=await response.blob();
  if(!blob.type.startsWith('image/'))throw new Error('图片 URL 返回的不是图片');
  return blob;
}
async function parseUniversalImageResponse(resp){
  const contentType=String(resp.headers.get('content-type')||'').toLowerCase();
  const bytes=new Uint8Array(await resp.arrayBuffer());
  if(!resp.ok){
    const message=new TextDecoder().decode(bytes.slice(0,1200)).trim();
    throw new Error(message||`接口错误 ${resp.status}`);
  }
  if(contentType.startsWith('image/'))return new Blob([bytes],{type:contentType.split(';')[0]||'image/png'});
  if(isPng(bytes)||(bytes[0]===0x50&&bytes[1]===0x4b))return pngFromMaybeZip(bytes);
  if(bytes.length>3&&bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)return new Blob([bytes],{type:'image/jpeg'});
  if(bytes.length>12&&String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP')return new Blob([bytes],{type:'image/webp'});
  const text=new TextDecoder().decode(bytes).trim();
  let data;
  try{data=JSON.parse(text);}catch{
    const candidates=imageCandidates(text,'text').sort((a,b)=>b.score-a.score);
    if(candidates[0])return blobFromCandidate(candidates[0]);
    throw new Error(text.slice(0,600)||'接口没有返回可识别的图片');
  }
  const candidates=imageCandidates(data).sort((a,b)=>b.score-a.score);
  if(candidates[0])return blobFromCandidate(candidates[0]);
  const message=data?.error?.message||data?.message||data?.error||data?.choices?.[0]?.message?.content;
  throw new Error(typeof message==='string'&&message.trim()?message.trim().slice(0,700):'接口没有返回可识别的图片数据');
}
function requestHeaders(_format,key){
  return {Authorization:`Bearer ${key}`,'Content-Type':'application/json'};
}

async function generate({forceSeed=null,throwOnError=false,promptOverride=null,sizeOverride=null}={}) {
  if(busy){if(throwOnError)throw new Error('上一张图片还在生成');return;}
  rehydrateConnectionFields();
  const key=els.apiKey.value.trim() || loadSavedToken();
  if(!key){ goView('settings'); showToast('先填 Token'); if(throwOnError)throw new Error('先在完整工作台填写 NAI Token'); return; }
  if(!els.apiKey.value.trim()) els.apiKey.value=key;
  persistTokenIfRemembered();
  const promptSource=promptOverride&&typeof promptOverride==='object'?promptOverride:assemblePrompts();
  if(!String(promptSource.positive||'').trim()){ showToast('画面词和预设都是空的'); els.scenePrompt.focus(); if(throwOnError)throw new Error('画面词和预设都是空的'); return; }
  const format='nai';
  let endpoint; try{endpoint=normalizedEndpoint(format,els.endpoint.value);}catch(e){showToast(e.message);if(throwOnError)throw e;return;}
  const seed = forceSeed !== null ? String(forceSeed).trim() : els.seed.value.trim();
  currentSeed = seed;
  let actualPromptSource;
  try{
    actualPromptSource=takeActualPromptSource(promptSource,{allowPreview:!promptOverride});
  }catch(e){
    showToast((e?.message||'提示词预处理失败').slice(0,200));
    if(throwOnError)throw e;
    return;
  }
  const naiBody=buildNaiPayload(seed || null,actualPromptSource,sizeOverride);
  if(els.actualPrompt)els.actualPrompt.value=formatActualPrompt(actualPromptSource);
  busy=true; els.generateBtn.disabled=true; els.generateLabel.textContent='生成中'; els.generateSpinner.classList.remove('hidden'); setConnectionState('ready','正在生成…');
  try{
    await applyReferenceFeatures(naiBody,els.endpoint.value,key,format);
    const base=naiFetchBase(endpoint);
    const resp=await fetch(`${base}/ai/generate-image`,{
      method:'POST',
      headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json',Accept:'application/zip,image/png'},
      body:JSON.stringify(naiBody)
    });
    const blob=await parseUniversalImageResponse(resp);
    showResult(blob,seed);
    const p=currentPreset();
    const galleryBlob=blob;
    const galleryId=await addGallery(galleryBlob,{
      seed,scenePrompt:els.scenePrompt.value,extraNegative:els.extraNegative.value,
      originalAssembledPrompt:String(promptSource.basePositive??promptSource.positive??''),
      assembledPrompt:naiBody.input,actualPrompt:naiBody.input,actualNegative:naiBody.parameters.negative_prompt,
      actualCharacters:Array.isArray(actualPromptSource.resolvedCharacters)?actualPromptSource.resolvedCharacters:[],assembledNegative:naiBody.parameters.negative_prompt,
      sceneCharacters:sceneCharactersForGallery(promptSource.characters),
      presetId:p?.id||'',presetName:p?.name||'',anchorIds:[...selectedAnchorIds],
      qualityTags:els.qualityTags.value,qualityPosition:els.qualityPosition.value,
      ucPresetMode:els.ucPresetMode?.value||'off',transparentBg:els.transparentBg?.checked===true,
      datasetMode:els.datasetMode?.value||'anime',complexityMode:els.complexityMode?.value||'off',
      model:els.model.value,sampler:els.sampler.value,width:naiBody.parameters.width,height:naiBody.parameters.height,
      steps:Number(els.steps.value),cfg:Number(els.cfg.value),cfgRescale:Number(els.guidanceRescale.value),
      referenceEnabled:els.referenceEnabled.checked,referenceMode:els.referenceMode.value,referenceStrength:Number(els.referenceStrength.value),referenceFidelity:Number(els.referenceFidelity.value),referenceName:currentReferenceAsset?.name||'',
      vibeEnabled:els.vibeEnabled.checked,vibeStrength:Number(els.vibeStrength.value),vibeInformation:Number(els.vibeInformation.value),vibeName:currentVibeAsset?.name||'',
      createdAt:Date.now()
    });
    currentResultGalleryId=galleryId;
    saveSettings(); setConnectionState('ready','生成完成'); showToast('已生成并保存到图库');
    return {
      blob,seed,prompt:naiBody.input,negative:naiBody.parameters.negative_prompt,
      width:naiBody.parameters.width,height:naiBody.parameters.height,galleryId,
      characters:Array.isArray(actualPromptSource.resolvedCharacters)?actualPromptSource.resolvedCharacters:resolveAutomaticCharacters(promptSource.characters)
    };
  }catch(e){
    console.error(e); setConnectionState('error','生成失败');
    const msg=e?.message||String(e); showToast(msg.slice(0,200));
    if(throwOnError) throw e;
  }finally{
    busy=false; els.generateBtn.disabled=false; els.generateLabel.textContent='生成'; els.generateSpinner.classList.add('hidden');
  }
}
function showResult(blob,seed,galleryId=null){
  if(currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
  currentResultBlob=blob;
  currentResultGalleryId=galleryId;
  currentObjectUrl=URL.createObjectURL(blob);
  els.resultImage.src=currentObjectUrl;
  els.saveLink.dataset.filename=seed ? `nai-${seed}.png` : `nai-${Date.now()}.png`;
  els.emptyResult.classList.add('hidden'); els.resultWrap.classList.remove('hidden');
}
function clearCurrentResult(){
  if(currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
  currentObjectUrl=null;
  currentResultBlob=null;
  currentResultGalleryId=null;
  els.resultImage.removeAttribute('src');
  els.resultWrap.classList.add('hidden');
  els.emptyResult.classList.remove('hidden');
}
async function deleteCurrentWorkbenchResult(){
  const galleryId=currentResultGalleryId;
  if(galleryId!==null&&galleryId!==undefined&&galleryId!==''){
    await deleteGalleryRecord(galleryId);
    selectedGalleryIds.delete(galleryId);
  }
  clearCurrentResult();
  showToast(galleryId!==null&&galleryId!==undefined&&galleryId!==''?'图片已删除':'工作台图片已移除');
}
function isTauriTavernHost(){
  try{
    return Boolean(window.__TAURITAVERN__ || window.parent?.__TAURITAVERN__);
  }catch{
    return false;
  }
}
function isIOSLike(){
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
}
function isAndroidLike(){
  return /Android/i.test(navigator.userAgent);
}
function prefersNativeFileShare(){
  return isIOSLike();
}
async function tryNativeFileShare(blob,name){
  if(!prefersNativeFileShare()||!navigator.share||typeof File==='undefined')return 'unsupported';
  try{
    const file=new File([blob],name,{type:blob.type||'application/octet-stream'});
    const shareData={files:[file]};
    if(navigator.canShare&&!navigator.canShare(shareData))return 'unsupported';
    await navigator.share(shareData);
    return 'shared';
  }catch(e){
    if(e?.name==='AbortError')return 'cancelled';
    console.warn('系统文件分享失败，回退浏览器下载',e);
    return 'failed';
  }
}
function pngChunkType(bytes,offset){
  return String.fromCharCode(bytes[offset+4],bytes[offset+5],bytes[offset+6],bytes[offset+7]);
}
async function stripPngMetadata(blob){
  if(!(blob instanceof Blob) || blob.type && blob.type!=='image/png') return blob;
  const bytes=new Uint8Array(await blob.arrayBuffer());
  if(bytes.length<8 || bytes[0]!==0x89 || bytes[1]!==0x50 || bytes[2]!==0x4e || bytes[3]!==0x47) return blob;

  const parts=[bytes.slice(0,8)];
  const removable=new Set(['tEXt','zTXt','iTXt','eXIf','tIME']);
  let offset=8;
  while(offset+12<=bytes.length){
    const length=((bytes[offset]<<24)>>>0)+(bytes[offset+1]<<16)+(bytes[offset+2]<<8)+bytes[offset+3];
    const end=offset+12+length;
    if(end>bytes.length) return blob;
    const type=pngChunkType(bytes,offset);
    if(!removable.has(type)) parts.push(bytes.slice(offset,end));
    offset=end;
    if(type==='IEND') break;
  }
  return new Blob(parts,{type:'image/png'});
}
function withExtension(name,ext){
  return String(name||'image').replace(/\.[a-z0-9]+$/i,'')+'.'+ext;
}
async function encodeHighQualityJpeg(blob,quality=.98){
  const url=URL.createObjectURL(blob);
  try{
    const image=await loadCanvasImage(url);
    const canvas=document.createElement('canvas');
    canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
    const ctx=canvas.getContext('2d');
    if(!ctx)throw new Error('浏览器无法生成 JPEG');
    ctx.fillStyle='#fff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(image,0,0);
    return await new Promise((resolve,reject)=>canvas.toBlob(
      result=>result?resolve(result):reject(new Error('JPEG 导出失败')),
      'image/jpeg',
      quality
    ));
  }finally{
    URL.revokeObjectURL(url);
  }
}
async function encodePng(blob){
  const url=URL.createObjectURL(blob);
  try{
    const image=await loadCanvasImage(url);
    const canvas=document.createElement('canvas');
    canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
    const ctx=canvas.getContext('2d');
    if(!ctx)throw new Error('浏览器无法生成 PNG');
    ctx.drawImage(image,0,0);
    return await new Promise((resolve,reject)=>canvas.toBlob(
      result=>result?resolve(result):reject(new Error('PNG 导出失败')),
      'image/png'
    ));
  }finally{
    URL.revokeObjectURL(url);
  }
}
async function saveImageBlob(blob,name){
  if(blob?.type==='image/jpeg'){
    return saveBlob(blob,withExtension(name,'jpg'));
  }
  if(els.keepNaiMetadata?.checked){
    return saveBlob(blob,withExtension(name,'png'));
  }
  const output=await encodeHighQualityJpeg(blob,.98);
  return saveBlob(output,withExtension(name,'jpg'));
}
async function requestHostDownload(blob,name){
  if(window.parent===window)throw new Error('酒馆宿主不可用');
  const requestId='isolde-download-'+Date.now()+'-'+Math.random().toString(36).slice(2);
  const bytes=await blob.arrayBuffer();
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>{
      pendingHostDownloads.delete(requestId);
      reject(new Error('酒馆下载响应超时'));
    },300000);
    pendingHostDownloads.set(requestId,{
      resolve:(value)=>{clearTimeout(timer);resolve(value);},
      reject:(error)=>{clearTimeout(timer);reject(error);}
    });
    window.parent.postMessage({
      source:'isolde-nai-web',
      type:'hostDownload',
      requestId,
      fileName:String(name||'isolde-download'),
      mimeType:String(blob.type||'application/octet-stream'),
      bytes
    },window.location.origin);
  });
}
function fallbackDownload(blob,name){
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download=name;
  if(!isTauriTavernHost()){
    a.target='_blank';
    a.rel='noopener';
  }
  a.style.position='fixed';
  a.style.left='-10000px';
  a.style.top='0';
  a.style.width='1px';
  a.style.height='1px';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),300000);
}
async function saveBlob(blob,name){
  // The workbench iframe lives inside Isolde.nai's Shadow DOM. TauriTavern's
  // iframe scanner cannot see through that boundary on Android, so hand the
  // prepared bytes back to the Tavern parent and let its native download()
  // implementation perform the actual delivery.
  if(isTauriTavernHost()&&window.parent!==window){
    return requestHostDownload(blob,name);
  }
  const shareResult=await tryNativeFileShare(blob,name);
  if(shareResult==='shared')return true;
  if(shareResult==='cancelled')return false;
  fallbackDownload(blob,name);
  return true;
}
function loadCanvasImage(src){
  return new Promise((resolve,reject)=>{
    const image=new Image();
    image.onload=()=>resolve(image);
    image.onerror=()=>reject(new Error('水印素材读取失败'));
    image.src=src;
  });
}
function inspectWatermarkPixels(image){
  const max=128;
  const ratio=Math.min(1,max/Math.max(image.naturalWidth||1,image.naturalHeight||1));
  const width=Math.max(1,Math.round((image.naturalWidth||1)*ratio));
  const height=Math.max(1,Math.round((image.naturalHeight||1)*ratio));
  const canvas=document.createElement('canvas');
  canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  if(!ctx)return null;
  ctx.clearRect(0,0,width,height);
  ctx.drawImage(image,0,0,width,height);
  try{
    const data=ctx.getImageData(0,0,width,height).data;
    let visible=0;
    let translucent=0;
    let hasTransparency=false;
    let minX=width,minY=height,maxX=-1,maxY=-1;
    for(let y=0;y<height;y++){
      for(let x=0;x<width;x++){
        const alpha=data[(y*width+x)*4+3];
        if(alpha<255)hasTransparency=true;
        if(alpha<245)translucent++;
        if(alpha>12){
          visible++;
          if(x<minX)minX=x;if(x>maxX)maxX=x;
          if(y<minY)minY=y;if(y>maxY)maxY=y;
        }
      }
    }
    const total=Math.max(1,width*height);
    if(!visible)return {hasTransparency,transparentRatio:translucent/total,spanX:0,spanY:0,touchesEdges:0};
    const spanX=(maxX-minX+1)/width;
    const spanY=(maxY-minY+1)/height;
    const edge=.08;
    let touchesEdges=0;
    if(minX/width<=edge)touchesEdges++;
    if((width-1-maxX)/width<=edge)touchesEdges++;
    if(minY/height<=edge)touchesEdges++;
    if((height-1-maxY)/height<=edge)touchesEdges++;
    return {hasTransparency,transparentRatio:translucent/total,spanX,spanY,touchesEdges};
  }catch{return null;}
}
function classifyWatermarkAsset(asset,image){
  const mime=String(asset?.type||asset?.blob?.type||'').toLowerCase();
  if(mime==='image/jpeg'||mime==='image/jpg')return 'logo';
  const info=inspectWatermarkPixels(image);
  if(!info)return 'logo';
  const spreadsAcrossCanvas=info.spanX>=.78&&info.spanY>=.78&&info.touchesEdges>=3;
  return spreadsAcrossCanvas?'overlay':'logo';
}
async function inspectWatermarkTransparency(file){
  const mime=String(file?.type||'').toLowerCase();
  if(mime==='image/jpeg'||mime==='image/jpg')return false;
  if(!(file instanceof Blob))return null;
  const url=URL.createObjectURL(file);
  try{
    const image=await loadCanvasImage(url);
    const width=Math.max(1,image.naturalWidth||1);
    const height=Math.max(1,image.naturalHeight||1);
    const tileSize=512;
    const canvas=document.createElement('canvas');
    canvas.width=Math.min(tileSize,width);
    canvas.height=Math.min(tileSize,height);
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    if(!ctx)return null;
    for(let y=0;y<height;y+=tileSize){
      for(let x=0;x<width;x+=tileSize){
        const tileWidth=Math.min(tileSize,width-x);
        const tileHeight=Math.min(tileSize,height-y);
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(image,x,y,tileWidth,tileHeight,0,0,tileWidth,tileHeight);
        const data=ctx.getImageData(0,0,tileWidth,tileHeight).data;
        for(let i=3;i<data.length;i+=4){
          if(data[i]<255)return true;
        }
      }
    }
    return false;
  }catch(error){
    console.warn('[Isolde.nai] watermark transparency check failed',error);
    return null;
  }finally{
    URL.revokeObjectURL(url);
  }
}
async function commitWatermarkUpload(file){
  await saveWatermarkAsset(file);
  await refreshWatermarkUi();
  saveSettings();
  showToast('已新增水印方案');
}

async function detectWatermarkAssetMode(asset){
  if(!asset?.blob)return 'logo';
  const mime=String(asset.type||asset.blob.type||'').toLowerCase();
  if(mime==='image/jpeg'||mime==='image/jpg')return 'logo';
  const url=URL.createObjectURL(asset.blob);
  try{
    const image=await loadCanvasImage(url);
    return classifyWatermarkAsset(asset,image);
  }catch{
    return 'logo';
  }finally{
    URL.revokeObjectURL(url);
  }
}
async function ensureWatermarkAssetMode(asset){
  if(!asset?.blob)return asset;
  const stored=String(asset.watermarkMode||'').trim();
  if(['auto','overlay','logo'].includes(stored))return asset;
  const mode=await detectWatermarkAssetMode(asset);
  const next={...asset,watermarkMode:mode,updatedAt:Date.now()};
  await putAssetRecord(next);
  return next;
}
function resolveWatermarkMode(asset,sourceImage,markImage){
  const explicit=String(asset?.watermarkMode||'auto');
  if(explicit==='overlay'||explicit==='logo')return explicit;
  const mime=String(asset?.type||asset?.blob?.type||'').toLowerCase();
  if(mime==='image/jpeg'||mime==='image/jpg')return 'logo';
  const info=inspectWatermarkPixels(markImage);
  if(info&&info.spanX>=.78&&info.spanY>=.78&&info.touchesEdges>=3)return 'overlay';
  const sourceRatio=(sourceImage.naturalWidth||1)/(sourceImage.naturalHeight||1);
  const markRatio=(markImage.naturalWidth||1)/(markImage.naturalHeight||1);
  const ratioDelta=Math.abs(Math.log(Math.max(.001,sourceRatio)/Math.max(.001,markRatio)));
  return info?.transparentRatio>.01&&ratioDelta<.18?'overlay':'logo';
}
function normalizeWatermarkPoint(value){
  const source=value&&typeof value==='object'?value:{x:.5,y:.5};
  return {
    x:clampNumber(source.x,.02,.98,.5),
    y:clampNumber(source.y,.02,.98,.5),
  };
}
function normalizeWatermarkLogoPositions(value){
  const source=value&&typeof value==='object'?value:{};
  return {
    portrait:normalizeWatermarkPoint(source.portrait),
    square:normalizeWatermarkPoint(source.square),
    landscape:normalizeWatermarkPoint(source.landscape),
  };
}
function watermarkShapeForDimensions(width,height){
  const ratio=Number(width||1)/Math.max(1,Number(height||1));
  if(ratio<.88)return 'portrait';
  if(ratio>1.14)return 'landscape';
  return 'square';
}
function watermarkLogoRect(canvas,mark){
  const shape=watermarkShapeForDimensions(canvas.width,canvas.height);
  const scales=normalizeWatermarkLogoScales(settings.watermarkLogoScales,settings.watermarkScale);
  const scale=scales[shape]/100;
  const maxWidth=canvas.width*scale;
  const maxHeight=canvas.height*scale;
  const factor=Math.min(maxWidth/Math.max(1,mark.naturalWidth),maxHeight/Math.max(1,mark.naturalHeight));
  const width=Math.max(1,mark.naturalWidth*factor);
  const height=Math.max(1,mark.naturalHeight*factor);
  const margin=Math.max(8,Math.round(Math.min(canvas.width,canvas.height)*.03));
  const positions=normalizeWatermarkLogoPositions(settings.watermarkLogoPositions);
  const point=positions[shape];
  const x=Math.min(canvas.width-width-margin,Math.max(margin,canvas.width*point.x-width/2));
  const y=Math.min(canvas.height-height-margin,Math.max(margin,canvas.height*point.y-height/2));
  return {x,y,width,height};
}

async function addCustomWatermark(source){
  const asset=currentWatermarkAsset||await getWatermarkAsset();
  if(!asset?.blob) throw new Error('先在设置里选择水印');
  const sourceUrl=URL.createObjectURL(source);
  const watermarkUrl=URL.createObjectURL(asset.blob);
  try{
    const [image,mark]=await Promise.all([loadCanvasImage(sourceUrl),loadCanvasImage(watermarkUrl)]);
    const canvas=document.createElement('canvas');
    canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
    const ctx=canvas.getContext('2d');
    if(!ctx) throw new Error('浏览器无法生成水印版');
    ctx.drawImage(image,0,0);

    ctx.save();
    ctx.globalAlpha=Math.max(0,Math.min(1,Number(els.watermarkOpacity?.value ?? settings.watermarkOpacity ?? 100)/100));
    ctx.globalCompositeOperation=(asset?.watermarkBlendMode||els.watermarkBlendMode?.value||settings.watermarkBlendMode)==='multiply'?'multiply':'source-over';
    const mode=resolveWatermarkMode(asset,image,mark);
    if(mode==='overlay'){
      ctx.drawImage(mark,0,0,canvas.width,canvas.height);
    }else{
      const rect=watermarkLogoRect(canvas,mark);
      ctx.drawImage(mark,rect.x,rect.y,rect.width,rect.height);
    }
    ctx.restore();

    return await new Promise((resolve,reject)=>canvas.toBlob(
      result=>result?resolve(result):reject(new Error('水印版生成失败')),
      'image/png'
    ));
  }finally{
    URL.revokeObjectURL(sourceUrl);
    URL.revokeObjectURL(watermarkUrl);
  }
}
async function saveWatermarkedBlob(blob,name){
  const watermarked=await addCustomWatermark(blob);
  const output=await encodeHighQualityJpeg(watermarked,.98);
  return saveBlob(output,withExtension(name,'jpg'));
}
async function testConnection(){
  els.settingsStatus.className='settings-status'; els.settingsStatus.textContent='测试中…';
  try{
    rehydrateConnectionFields();
    const key=els.apiKey.value.trim() || loadSavedToken(); if(!key) throw new Error('先填写 Token');
    if(!els.apiKey.value.trim()) els.apiKey.value=key;
    persistTokenIfRemembered();
    normalizedEndpoint('nai',els.endpoint.value);
    if(isOfficialBase(els.endpoint.value)){
      const base=naiFetchBase(els.endpoint.value);
      const r=await fetch(`${base}/user/subscription`,{headers:{Authorization:`Bearer ${key}`}});
      const txt=await r.text(); if(!r.ok) throw new Error(txt.slice(0,500)||`接口返回 ${r.status}`);
      const j=JSON.parse(txt); const tier=Number(j?.tier??0); const anlas=Number(j?.trainingStepsLeft?.fixedTrainingStepsLeft??0)+Number(j?.trainingStepsLeft?.purchasedTrainingSteps??0);
      els.settingsStatus.className='settings-status ok'; els.settingsStatus.textContent=`连通成功 · tier ${tier} · Anlas ${anlas}`; setConnectionState('ready','NAI 官网 · 已连接');
    }else{
      els.settingsStatus.className='settings-status ok';
      els.settingsStatus.textContent='NAI 中转地址与 Token 已保存 · 生图时验证接口';
      setConnectionState('ready','NAI 中转 · 设置已保存');
    }
  }catch(e){els.settingsStatus.className='settings-status bad';els.settingsStatus.textContent=e?.message||String(e);setConnectionState('error','连接测试失败');}
}
function openDb(){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB_NAME,DB_VERSION);
    req.onupgradeneeded=()=>{
      const db=req.result;
      if(!db.objectStoreNames.contains('history')) db.createObjectStore('history',{keyPath:'id',autoIncrement:true});
      if(!db.objectStoreNames.contains('assets')) db.createObjectStore('assets',{keyPath:'key'});
      if(!db.objectStoreNames.contains('exportChunks')) db.createObjectStore('exportChunks',{keyPath:'key'});
    };
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
  });
}
async function legacyWatermarkAsset(){
  const db=await openDb();
  const item=await new Promise((resolve,reject)=>{
    const tx=db.transaction('assets','readonly');
    const req=tx.objectStore('assets').get('watermark');
    req.onsuccess=()=>resolve(req.result||null);
    req.onerror=()=>reject(req.error);
  });
  db.close();
  return item;
}
async function migrateLegacyWatermark(){
  const legacy=await legacyWatermarkAsset();
  if(!legacy?.blob)return false;
  const key='watermark:'+uid('wm');
  await putLocalAsset(key,legacy.blob,{
    name:legacy.name||legacy.blob?.name||'旧水印',
    type:legacy.type||legacy.blob?.type||'',
    migratedFrom:'watermark'
  });
  await removeLocalAsset('watermark');
  settings.watermarkAssetKey=key;
  saveJson(SETTINGS_KEY,settings);
  return true;
}
async function listWatermarkAssets(){
  let items=await listLocalAssets('watermark:');
  if(!items.length&&await migrateLegacyWatermark())items=await listLocalAssets('watermark:');
  return items;
}
async function renameWatermarkAsset(key,name){
  const item=await getLocalAsset(key);
  if(!item?.blob)throw new Error('这个水印方案已经不存在');
  const nextName=String(name||'').trim();
  if(!nextName)throw new Error('名称不能为空');
  await putAssetRecord({...item,name:nextName,updatedAt:Date.now()});
}
function openRenameWatermark(){
  const asset=currentWatermarkAsset;
  if(!asset?.key){
    showToast('先选择水印');
    return;
  }
  els.renameWatermarkInput.value=String(asset.name||'').trim();
  els.renameWatermarkDialog?.showModal();
  requestAnimationFrame(()=>els.renameWatermarkInput?.select());
}
async function saveRenamedWatermark(event){
  event?.preventDefault();
  const asset=currentWatermarkAsset;
  if(!asset?.key)return;
  const name=String(els.renameWatermarkInput?.value||'').trim();
  if(!name){
    els.renameWatermarkInput?.focus();
    return;
  }
  try{
    await renameWatermarkAsset(asset.key,name);
    await refreshWatermarkUi();
    els.renameWatermarkDialog?.close();
    showToast('水印名称已修改');
  }catch(error){
    console.error(error);
    showToast(error?.message||'修改名称失败');
  }
}
async function getWatermarkAsset(){
  const items=await listWatermarkAssets();
  if(!items.length){
    settings.watermarkAssetKey='';
    return null;
  }
  const key=String(settings.watermarkAssetKey||'');
  const selected=items.find(item=>item.key===key)||items[0];
  if(settings.watermarkAssetKey!==selected.key){
    settings.watermarkAssetKey=selected.key;
    saveJson(SETTINGS_KEY,settings);
  }
  return selected;
}
async function saveWatermarkAsset(file){
  const key='watermark:'+uid('wm');
  const draft={
    key,
    blob:file,
    name:file.name||'watermark',
    type:file.type||'',
    createdAt:Date.now()
  };
  const watermarkMode=await detectWatermarkAssetMode(draft);
  await putLocalAsset(key,file,{
    name:draft.name,
    type:draft.type,
    watermarkMode,
    watermarkBlendMode:'source-over',
    createdAt:draft.createdAt
  });
  settings.watermarkAssetKey=key;
  saveJson(SETTINGS_KEY,settings);
  return key;
}
async function deleteWatermarkAsset(key=String(settings.watermarkAssetKey||'')){
  if(key)await removeLocalAsset(key);
  const items=await listWatermarkAssets();
  settings.watermarkAssetKey=items[0]?.key||'';
  saveJson(SETTINGS_KEY,settings);
}
async function refreshWatermarkUi(){
  const items=await listWatermarkAssets();
  if(els.watermarkPresetSelect){
    els.watermarkPresetSelect.innerHTML='<option value="">未选择水印</option>';
    for(const item of items){
      const option=document.createElement('option');
      option.value=item.key;
      option.textContent=item.name||'未命名水印';
      els.watermarkPresetSelect.appendChild(option);
    }
  }
  currentWatermarkAsset=await getWatermarkAsset();
  if(currentWatermarkAsset?.blob)currentWatermarkAsset=await ensureWatermarkAssetMode(currentWatermarkAsset);
  if(els.watermarkPresetSelect)els.watermarkPresetSelect.value=currentWatermarkAsset?.key||'';
  if(els.watermarkMode){
    els.watermarkMode.value=currentWatermarkAsset?.watermarkMode||'auto';
    updateWatermarkModeUi();
  }
  if(els.watermarkBlendMode){
    const blend=currentWatermarkAsset?.watermarkBlendMode||settings.watermarkBlendMode||'source-over';
    els.watermarkBlendMode.value=blend==='multiply'?'multiply':'source-over';
  }
  if(watermarkPreviewUrl){URL.revokeObjectURL(watermarkPreviewUrl);watermarkPreviewUrl=null;}
  const has=Boolean(currentWatermarkAsset?.blob);
  els.removeWatermarkBtn.disabled=!has;
  if(els.renameWatermarkBtn)els.renameWatermarkBtn.disabled=!has;
  if(els.watermarkPositionBtn)els.watermarkPositionBtn.disabled=!has;
  if(has){
    watermarkPreviewUrl=URL.createObjectURL(currentWatermarkAsset.blob);
    els.watermarkPreview.src=watermarkPreviewUrl;
    const type=String(currentWatermarkAsset.type||currentWatermarkAsset.blob.type||'').replace('image/','').toUpperCase();
    els.watermarkStatus.textContent=[currentWatermarkAsset.name||'已设置自定义水印',type].filter(Boolean).join(' · ');
    els.watermarkPreviewWrap.classList.remove('hidden');
  }else{
    els.watermarkPreview.removeAttribute('src');
    els.watermarkStatus.textContent='';
    els.watermarkPreviewWrap.classList.add('hidden');
  }
}
async function getLocalAsset(key){
  const db=await openDb();
  const item=await new Promise((resolve,reject)=>{
    const tx=db.transaction('assets','readonly');
    const req=tx.objectStore('assets').get(key);
    req.onsuccess=()=>resolve(req.result||null);
    req.onerror=()=>reject(req.error);
  });
  db.close();
  return item;
}
async function putLocalAsset(key,file,extra={}){
  const db=await openDb();
  await new Promise((resolve,reject)=>{
    const tx=db.transaction('assets','readwrite');
    tx.objectStore('assets').put({key,blob:file,name:file?.name||key,type:file?.type||'',updatedAt:Date.now(),...extra});
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
  });
  db.close();
}
async function putAssetRecord(record){
  const db=await openDb();
  await new Promise((resolve,reject)=>{
    const tx=db.transaction('assets','readwrite');
    tx.objectStore('assets').put(record);
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
  });
  db.close();
}
async function removeLocalAsset(key){
  const db=await openDb();
  await new Promise((resolve,reject)=>{
    const tx=db.transaction('assets','readwrite');
    tx.objectStore('assets').delete(key);
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
  });
  db.close();
}
async function listLocalAssets(prefix){
  const db=await openDb();
  const items=await new Promise((resolve,reject)=>{
    const tx=db.transaction('assets','readonly');
    const req=tx.objectStore('assets').getAll();
    req.onsuccess=()=>resolve((req.result||[]).filter(item=>String(item?.key||'').startsWith(prefix)));
    req.onerror=()=>reject(req.error);
  });
  db.close();
  return items.sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
}
async function getAllLocalAssets(){
  const db=await openDb();
  const items=await new Promise((resolve,reject)=>{
    const tx=db.transaction('assets','readonly');
    const req=tx.objectStore('assets').getAll();
    req.onsuccess=()=>resolve(req.result||[]);
    req.onerror=()=>reject(req.error);
  });
  db.close();
  return items;
}
function blobAsDataUrl(blob){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(String(reader.result||''));
    reader.onerror=()=>reject(reader.error||new Error('文件读取失败'));
    reader.readAsDataURL(blob);
  });
}
async function portableEncode(value){
  if(value instanceof Blob){
    return {__isoldeType:'blob',type:value.type||'',name:value.name||'',data:await blobAsDataUrl(value)};
  }
  if(Array.isArray(value))return await Promise.all(value.map(portableEncode));
  if(value&&typeof value==='object'){
    const out={};
    for(const [key,item] of Object.entries(value))out[key]=await portableEncode(item);
    return out;
  }
  return value;
}
function blobFromDataUrl(dataUrl,type='',name=''){
  const match=String(dataUrl||'').match(/^data:([^;,]*)(;base64)?,(.*)$/s);
  if(!match)throw new Error('配置中的图片数据损坏');
  const mime=type||match[1]||'application/octet-stream';
  const binary=match[2]?atob(match[3]):decodeURIComponent(match[3]);
  const bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  if(name&&typeof File!=='undefined')return new File([bytes],name,{type:mime});
  return new Blob([bytes],{type:mime});
}
async function portableDecode(value){
  if(Array.isArray(value))return await Promise.all(value.map(portableDecode));
  if(value&&typeof value==='object'){
    if(value.__isoldeType==='blob')return blobFromDataUrl(value.data,value.type,value.name);
    const out={};
    for(const [key,item] of Object.entries(value))out[key]=await portableDecode(item);
    return out;
  }
  return value;
}
async function exportPortableConfig(){
  try{
    saveSettings();
    const assets=await portableEncode(await getAllLocalAssets());
    const bundle={
      kind:'isolde-nai-config',
      version:1,
      exportedAt:new Date().toISOString(),
      settings:loadJson(SETTINGS_KEY,{}),
      presets:loadJson(PRESETS_KEY,[]),
      defaultPrompts:loadJson(DEFAULT_PROMPTS_KEY,{}),
      anchors:loadJson(ANCHORS_KEY,[]),
      promptChunks:loadJson(PROMPT_CHUNKS_KEY,[]),
      theme:localStorage.getItem(THEME_KEY)||'',
      assets
    };
    const blob=new Blob([JSON.stringify(bundle,null,2)],{type:'application/json'});
    await saveBlob(blob,'isolde-nai-config-'+new Date().toISOString().slice(0,10)+'.json');
    showToast('配置已导出');
  }catch(e){
    console.error(e);
    showToast((e?.message||'配置导出失败').slice(0,180));
  }
}
async function importPortableConfig(file){
  if(!file)return;
  try{
    const raw=JSON.parse(await file.text());
    if(raw?.kind!=='isolde-nai-config'){
      const chatu8=chatu8BundleSource(raw);
      if(chatu8){
        await importChatu8PresetBundle(raw);
        return;
      }
      throw new Error('这不是 Isolde.nai 配置或智绘姬预设文件');
    }
    if(raw.settings&&typeof raw.settings==='object')saveJson(SETTINGS_KEY,raw.settings);
    if(Array.isArray(raw.presets))saveJson(PRESETS_KEY,raw.presets);
    if(raw.defaultPrompts&&typeof raw.defaultPrompts==='object')saveJson(DEFAULT_PROMPTS_KEY,raw.defaultPrompts);
    if(Array.isArray(raw.anchors))saveJson(ANCHORS_KEY,raw.anchors);
    if(Array.isArray(raw.promptChunks))saveJson(PROMPT_CHUNKS_KEY,raw.promptChunks);
    if(typeof raw.theme==='string'&&raw.theme)localStorage.setItem(THEME_KEY,raw.theme);
    if(Array.isArray(raw.assets)){
      const assets=await portableDecode(raw.assets);
      const db=await openDb();
      await new Promise((resolve,reject)=>{
        const tx=db.transaction('assets','readwrite');
        const store=tx.objectStore('assets');
        store.clear();
        for(const item of assets)if(item?.key)store.put(item);
        tx.oncomplete=resolve;
        tx.onerror=()=>reject(tx.error);
      });
      db.close();
    }
    showToast('配置已导入，正在刷新');
    setTimeout(()=>location.reload(),500);
  }catch(e){
    console.error(e);
    showToast((e?.message||'配置导入失败').slice(0,180));
  }finally{
    if(els.importConfigFile)els.importConfigFile.value='';
  }
}

async function renderVibePresets(selectedKey=''){
  const items=await listLocalAssets('vibe-preset:');
  const previous=selectedKey||els.vibePresetSelect.value||'';
  els.vibePresetSelect.innerHTML='<option value="">未选择预设</option>';
  for(const item of items){
    const option=document.createElement('option');
    option.value=item.key;
    option.textContent=item.name||'未命名 Vibe';
    els.vibePresetSelect.appendChild(option);
  }
  if(previous&&items.some(item=>item.key===previous))els.vibePresetSelect.value=previous;
  const hasSelected=Boolean(els.vibePresetSelect.value);
  els.loadVibePresetBtn.disabled=!hasSelected;
  els.appendVibePresetBtn.disabled=!hasSelected;
  els.deleteVibePresetBtn.disabled=!hasSelected;
}
function vibeAssetUsable(asset){
  if(!asset)return false;
  if(Array.isArray(asset.vibeItems)&&asset.vibeItems.some(vibeAssetUsable))return true;
  if(asset.blob instanceof Blob)return true;
  const buckets=asset.encodings&&typeof asset.encodings==='object'?Object.values(asset.encodings):[];
  return buckets.some(list=>Array.isArray(list)&&list.some(item=>typeof item?.encoding==='string'&&item.encoding.length>64));
}
function vibeLeafItems(asset,out=[]){
  if(!asset||out.length>=VIBE_LIMIT)return out;
  if(Array.isArray(asset.vibeItems)&&asset.vibeItems.length){
    for(const item of asset.vibeItems){
      vibeLeafItems(item,out);
      if(out.length>=VIBE_LIMIT)break;
    }
    return out;
  }
  if(vibeAssetUsable(asset))out.push(asset);
  return out;
}
function normalizeVibeLeaf(item,index=0,{useGlobalForSingle=false}={}){
  const source=item&&typeof item==='object'?item:{};
  const strength=useGlobalForSingle
    ? clampNumber(els.vibeStrength.value,0,1,.6)
    : clampNumber(source.strength,0,1,.6);
  const information=useGlobalForSingle
    ? clampNumber(els.vibeInformation.value,.05,1,.7)
    : clampNumber(source.information,.05,1,.7);
  return {
    ...source,
    id:String(source.id||uid('vibeitem')),
    name:String(source.name||source.fileName||`Vibe ${index+1}`),
    enabled:source.enabled!==false,
    strength,
    information
  };
}
function currentVibeStackItems(asset=currentVibeAsset){
  const leaves=vibeLeafItems(asset,[]);
  const single=leaves.length===1&&!Array.isArray(asset?.vibeItems);
  return leaves.slice(0,VIBE_LIMIT).map((item,index)=>normalizeVibeLeaf(item,index,{useGlobalForSingle:single}));
}
function vibeStackStrength(items=currentVibeStackItems()){
  return items.filter(item=>item.enabled!==false).reduce((sum,item)=>sum+clampNumber(item.strength,0,1,.6),0);
}
async function persistVibeStack(items,name='Multivibe'){
  const clean=(Array.isArray(items)?items:[])
    .filter(vibeAssetUsable)
    .slice(0,VIBE_LIMIT)
    .map((item,index)=>normalizeVibeLeaf(item,index));
  if(!clean.length){
    await removeLocalAsset('vibe');
    currentVibeAsset=null;
    els.vibeEnabled.checked=false;
    await refreshReferenceUi();
    saveSettings();
    return;
  }
  if(clean.length===1){
    const one=clean[0];
    await putAssetRecord({
      ...one,
      key:'vibe',
      name:one.name||name||'Vibe',
      vibeItems:null,
      isGroup:false,
      updatedAt:Date.now()
    });
    els.vibeStrength.value=String(clampNumber(one.strength,0,1,.6));
    els.vibeInformation.value=String(clampNumber(one.information,.05,1,.7));
    els.vibeStrengthValue.textContent=Number(els.vibeStrength.value).toFixed(2);
    els.vibeInformationValue.textContent=Number(els.vibeInformation.value).toFixed(2);
  }else{
    await putAssetRecord({
      key:'vibe',
      name:String(name||currentVibeAsset?.name||'Multivibe'),
      vibeItems:clean,
      isGroup:true,
      updatedAt:Date.now()
    });
  }
  await refreshReferenceUi();
  saveSettings();
}
async function appendVibeAssets(assets,name='Multivibe'){
  const current=currentVibeStackItems();
  const incoming=[];
  for(const asset of Array.isArray(assets)?assets:[]){
    for(const leaf of vibeLeafItems(asset,[])){
      if(incoming.length>=VIBE_LIMIT)break;
      incoming.push(normalizeVibeLeaf(leaf,incoming.length));
    }
    if(incoming.length>=VIBE_LIMIT)break;
  }
  const room=Math.max(0,VIBE_LIMIT-current.length);
  if(!room){showToast('最多同时叠加 16 个 Vibe');return 0;}
  const added=incoming.slice(0,room).map(item=>({...item,id:uid('vibeitem')}));
  if(!added.length)return 0;
  await persistVibeStack([...current,...added],currentVibeAsset?.name||name);
  return added.length;
}
function renderVibeStackUi(){
  if(!els.vibeStackSummary||!els.vibeItemsEditor)return;
  const items=currentVibeStackItems();
  const grouped=items.length>1;
  els.vibeStackSummary.classList.toggle('hidden',!grouped);
  els.vibeItemsEditor.classList.toggle('hidden',!grouped);
  els.vibeItemsEditor.replaceChildren();
  if(!grouped)return;

  const updateSummary=()=>{
    const enabled=items.filter(item=>item.enabled!==false).length;
    const total=vibeStackStrength(items);
    els.vibeStackSummary.textContent=`Multivibe · 已启用 ${enabled}/${items.length} · 总 Strength ${total.toFixed(2)}`;
    els.vibeStackSummary.classList.toggle('warning',total>1.0001);
  };
  updateSummary();

  items.forEach((item,index)=>{
    const card=document.createElement('div');
    card.className='vibe-stack-item';
    card.classList.toggle('disabled',item.enabled===false);

    const head=document.createElement('div');
    head.className='vibe-stack-item-head';
    const title=document.createElement('strong');
    title.textContent=item.name||`Vibe ${index+1}`;
    const controls=document.createElement('div');
    controls.className='vibe-stack-item-actions';

    const toggle=document.createElement('label');
    toggle.className='mini-switch';
    const checkbox=document.createElement('input');
    checkbox.type='checkbox';
    checkbox.checked=item.enabled!==false;
    const toggleText=document.createElement('span');
    toggleText.textContent='启用';
    toggle.append(checkbox,toggleText);

    const remove=document.createElement('button');
    remove.type='button';
    remove.className='text-btn danger';
    remove.textContent='删除';
    controls.append(toggle,remove);
    head.append(title,controls);
    card.appendChild(head);

    const makeSlider=(labelText,min,max,step,value,locked,onValue)=>{
      const label=document.createElement('label');
      label.className='vibe-stack-slider';
      const span=document.createElement('span');
      span.textContent=labelText;
      const input=document.createElement('input');
      input.type='range';
      input.min=String(min);
      input.max=String(max);
      input.step=String(step);
      input.value=String(value);
      input.disabled=locked;
      const out=document.createElement('strong');
      out.textContent=Number(value).toFixed(2);
      input.addEventListener('input',()=>{
        const next=Number(input.value);
        out.textContent=next.toFixed(2);
        onValue(next);
        updateSummary();
      });
      input.addEventListener('change',()=>persistVibeStack(items,currentVibeAsset?.name||'Multivibe').catch(e=>{console.error(e);showToast('Vibe 参数保存失败');}));
      if(locked)label.title='这个 Vibe 只有预编码，Information 固定';
      label.append(span,input,out);
      return label;
    };

    card.appendChild(makeSlider('Strength',0,1,.05,item.strength,false,value=>{item.strength=value;}));
    const infoLocked=!(item.blob instanceof Blob);
    card.appendChild(makeSlider('Information',.05,1,.05,item.information,infoLocked,value=>{item.information=value;}));

    checkbox.addEventListener('change',()=>{
      item.enabled=checkbox.checked;
      card.classList.toggle('disabled',!item.enabled);
      updateSummary();
      persistVibeStack(items,currentVibeAsset?.name||'Multivibe').catch(e=>{console.error(e);showToast('Vibe 状态保存失败');});
    });
    remove.addEventListener('click',()=>{
      const next=items.filter(entry=>entry.id!==item.id);
      persistVibeStack(next,currentVibeAsset?.name||'Multivibe').then(()=>showToast('Vibe 已移除')).catch(e=>{console.error(e);showToast('Vibe 移除失败');});
    });

    els.vibeItemsEditor.appendChild(card);
  });
}
async function appendSelectedVibePreset(){
  const key=els.vibePresetSelect.value;
  if(!key){showToast('先选择一个 Vibe 预设');return;}
  const preset=await getLocalAsset(key);
  if(!vibeAssetUsable(preset)){showToast('这个 Vibe 预设已不存在');await renderVibePresets();return;}
  const added=await appendVibeAssets([preset],preset.name||'Multivibe');
  if(added)showToast(`已追加 ${added} 个 Vibe`);
}
function base64Payload(value){
  const text=String(value||'').trim();
  if(!text)return '';
  return text.startsWith('data:')&&text.includes(',')?text.slice(text.indexOf(',')+1):text;
}
function base64ToBlob(value){
  try{
    const raw=atob(base64Payload(value));
    if(raw.length<4)return null;
    const bytes=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    let type='application/octet-stream';
    if(bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47)type='image/png';
    else if(bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)type='image/jpeg';
    else if(bytes[0]===0x52&&bytes[1]===0x49&&bytes[2]===0x46&&bytes[3]===0x46)type='image/webp';
    else return null;
    return new Blob([bytes],{type});
  }catch{return null;}
}
function modelFromVibeKey(key){
  const map={
    'v4-5full':'nai-diffusion-4-5-full',
    'v4-5curated':'nai-diffusion-4-5-curated',
    'v4full':'nai-diffusion-4-full',
    'v4curated':'nai-diffusion-4-curated-preview',
    'nai-diffusion-4-5-full':'nai-diffusion-4-5-full',
    'nai-diffusion-4-5-curated':'nai-diffusion-4-5-curated',
    'nai-diffusion-4-full':'nai-diffusion-4-full',
    'nai-diffusion-4-curated-preview':'nai-diffusion-4-curated-preview'
  };
  return map[String(key||'').trim()]||String(key||'').trim();
}
function normalizeEncodingBuckets(encodings){
  const out={};
  if(!encodings||typeof encodings!=='object')return out;
  for(const [rawKey,bucket] of Object.entries(encodings)){
    const model=modelFromVibeKey(rawKey);
    const list=[];
    if(typeof bucket==='string'){
      if(bucket.length>64)list.push({encoding:base64Payload(bucket),information:null});
    }else if(Array.isArray(bucket)){
      for(const item of bucket){
        if(typeof item==='string'&&item.length>64)list.push({encoding:base64Payload(item),information:null});
        else if(item&&typeof item==='object'){
          const encoding=base64Payload(item.encoding||item.data||item.reference_image||'');
          const information=Number(item.information_extracted??item.information??item.info);
          if(encoding.length>64)list.push({encoding,information:Number.isFinite(information)?information:null});
        }
      }
    }else if(bucket&&typeof bucket==='object'){
      for(const value of Object.values(bucket)){
        if(typeof value==='string'&&value.length>64)list.push({encoding:base64Payload(value),information:null});
        else if(value&&typeof value==='object'){
          const encoding=base64Payload(value.encoding||value.data||value.reference_image||'');
          const information=Number((value.params||{}).information_extracted??value.information_extracted??value.information??value.info);
          if(encoding.length>64)list.push({encoding,information:Number.isFinite(information)?information:null});
        }
      }
    }
    if(list.length)out[model]=list;
  }
  return out;
}
function pushDirectArrayEntries(out,obj,nameBase){
  if(!obj||typeof obj!=='object')return;
  const refs=Array.isArray(obj.reference_image_multiple)?obj.reference_image_multiple:[];
  if(!refs.length)return;
  const strengths=Array.isArray(obj.reference_strength_multiple)?obj.reference_strength_multiple:[];
  const infos=Array.isArray(obj.reference_information_extracted_multiple)?obj.reference_information_extracted_multiple:[];
  refs.forEach((raw,i)=>{
    const encoding=base64Payload(raw);
    if(encoding.length<=64)return;
    const strength=clampNumber(strengths[i],0,1,.6);
    const information=clampNumber(infos[i],.05,1,.7);
    out.push({
      name:refs.length>1?`${nameBase} ${i+1}`:nameBase,
      strength,information,
      encodings:{
        'nai-diffusion-4-5-full':[{encoding,information}],
        'nai-diffusion-4-5-curated':[{encoding,information}]
      }
    });
  });
}
function indexedVibeItem(raw,overrides={}){
  if(!raw||typeof raw!=='object')return null;
  const importInfo=raw.importInfo&&typeof raw.importInfo==='object'?raw.importInfo:{};
  const encodings=normalizeEncodingBuckets(raw.encodings);
  const blob=base64ToBlob(raw.image||'');
  const previewBlob=blob||base64ToBlob(raw.thumbnail||'');
  const strength=clampNumber(overrides.strength??importInfo.strength??raw.strength,0,1,.6);
  const information=clampNumber(overrides.information??importInfo.information_extracted??raw.information_extracted??raw.information,.05,1,.7);
  if(!blob&&!Object.keys(encodings).length)return null;
  return {
    name:String(raw.name||overrides.name||'Vibe'),
    strength,
    information,
    encodings,
    blob,
    previewBlob
  };
}
function parseIndexedVibeLibrary(doc,fileName='Vibe'){
  if(!doc||typeof doc!=='object'||Array.isArray(doc))return [];
  const vibeData=doc.vibeData&&typeof doc.vibeData==='object'?doc.vibeData:null;
  const groups=doc.groups&&typeof doc.groups==='object'?doc.groups:null;
  const vibePresets=doc.vibePresets&&typeof doc.vibePresets==='object'?doc.vibePresets:null;
  if(!vibeData||(!groups&&!vibePresets))return [];

  const out=[];
  const groupedNames=new Set();

  if(groups){
    for(const [groupName,group] of Object.entries(groups)){
      const refs=Array.isArray(group?.vibes)?group.vibes:[];
      const items=[];
      for(const ref of refs){
        const raw=vibeData?.[ref?.vibeDataId];
        const item=indexedVibeItem(raw,{strength:ref?.strength});
        if(item)items.push(item);
      }
      if(!items.length)continue;
      groupedNames.add(groupName);
      const first=items[0];
      out.push({
        name:String(groupName||'Vibe 组合'),
        strength:first.strength,
        information:first.information,
        encodings:null,
        blob:first.blob||null,
        previewBlob:first.previewBlob||null,
        vibeItems:items,
        isGroup:true,
        fileName
      });
    }
  }

  if(vibePresets){
    for(const [presetName,preset] of Object.entries(vibePresets)){
      if(groupedNames.has(presetName))continue;
      const raw=vibeData?.[preset?.vibeDataId];
      const item=indexedVibeItem(raw,{
        strength:preset?.strength,
        information:preset?.infoExtract,
        name:presetName
      });
      if(!item)continue;
      out.push({
        ...item,
        name:String(presetName||item.name),
        fileName
      });
    }
  }
  return out;
}
function parseVibeDocument(doc,fileName='Vibe'){
  const indexed=parseIndexedVibeLibrary(doc,fileName);
  if(indexed.length)return indexed;
  const base=fileName.replace(/\.(?:json|naiv4vibe|naiv4vibebundle)$/i,'')||'Vibe';
  const out=[];
  const documents=Array.isArray(doc)?doc:(Array.isArray(doc?.vibes)?doc.vibes:[doc]);
  for(let idx=0;idx<documents.length;idx++){
    const one=documents[idx];
    if(!one||typeof one!=='object')continue;
    const importInfo=one.importInfo&&typeof one.importInfo==='object'?one.importInfo:{};
    const strength=clampNumber(importInfo.strength??one.strength,0,1,.6);
    const information=clampNumber(importInfo.information_extracted??one.information_extracted??one.information,.05,1,.7);
    const encodings=normalizeEncodingBuckets(one.encodings);
    const imageBlob=base64ToBlob(one.image||'');
    const previewBlob=imageBlob||base64ToBlob(one.thumbnail||'');
    if(Object.keys(encodings).length){
      out.push({
        name:String(one.name||(`${base}${documents.length>1?` ${idx+1}`:''}`)),
        strength,information,encodings,
        blob:imageBlob,previewBlob,
        fileName:fileName
      });
      continue;
    }
    const direct=one.parameters&&typeof one.parameters==='object'?one.parameters:one;
    const before=out.length;
    pushDirectArrayEntries(out,direct,String(one.name||base));
    if(out.length>before)continue;
    const single=base64Payload(one.encoding||one.vibe_encoding||one.reference_image||one.data||'');
    if(single.length>64){
      const model=modelFromVibeKey(importInfo.model||one.model||'nai-diffusion-4-5-full');
      out.push({
        name:String(one.name||base),
        strength,information,
        encodings:{[model]:[{encoding:single,information}]},
        blob:imageBlob,previewBlob,fileName
      });
    }
  }
  if(!out.length&&doc?.parameters&&typeof doc.parameters==='object')pushDirectArrayEntries(out,doc.parameters,base);
  return out;
}
function vibeEncodingFor(asset,model,information){
  const list=asset?.encodings?.[model];
  if(!Array.isArray(list)||!list.length)return null;
  const want=Number(information);
  let exact=list.find(item=>item.information==null||Math.abs(Number(item.information)-want)<0.001);
  if(!exact&&list.length===1&&list[0].information==null)exact=list[0];
  return exact?.encoding||null;
}
async function importVibeDocumentFile(file){
  const text=(await file.text()).replace(/^\uFEFF/,'');
  let doc;
  try{doc=JSON.parse(text);}catch{throw new Error('这个 Vibe / JSON 文件不是有效 JSON');}
  const entries=parseVibeDocument(doc,file.name||'Vibe');
  if(!entries.length)throw new Error('没识别到可用的 Vibe 编码');
  const keys=[];
  for(const entry of entries){
    const key=`vibe-preset:${uid('vibe')}`;
    await putAssetRecord({
      key,
      name:entry.name,
      blob:entry.blob||null,
      previewBlob:entry.previewBlob||null,
      fileName:entry.fileName||file.name||'vibe',
      type:file.type||'application/json',
      strength:entry.strength,
      information:entry.information,
      encodings:entry.encodings,
      vibeItems:entry.vibeItems||null,
      isGroup:Boolean(entry.isGroup),
      imported:true,
      updatedAt:Date.now()
    });
    keys.push(key);
  }
  await renderVibePresets(keys[0]);
  await applyVibePreset(keys[0]);
  if(entries.length>1)showToast(`已导入 ${entries.length} 个 Vibe 预设`);
  else if(entries[0]?.isGroup)showToast(`组合 Vibe「${entries[0].name}」已导入 · ${entries[0].vibeItems?.length||0} 个子 Vibe`);
  else showToast('Vibe 文件已导入');
}
async function saveCurrentVibePreset(){
  const asset=currentVibeAsset||await getLocalAsset('vibe');
  if(!vibeAssetUsable(asset)){showToast('先添加或导入一个 Vibe');return;}
  const fallback=(asset.name||'Vibe').replace(/\.[^.]+$/,'');
  const name=prompt('给这个 Vibe 预设起个名字',fallback);
  if(name===null)return;
  const clean=name.trim();
  if(!clean){showToast('预设名称不能为空');return;}
  const key=`vibe-preset:${uid('vibe')}`;
  await putAssetRecord({
    key,
    name:clean,
    blob:asset.blob||null,
    previewBlob:asset.previewBlob||null,
    encodings:asset.encodings||null,
    vibeItems:asset.vibeItems||null,
    isGroup:Boolean(asset.isGroup),
    fileName:asset.name||asset.fileName||'vibe',
    type:asset.type||asset.blob?.type||'',
    strength:clampNumber(els.vibeStrength.value,0,1,.6),
    information:clampNumber(els.vibeInformation.value,.05,1,.7),
    updatedAt:Date.now()
  });
  await renderVibePresets(key);
  showToast(`Vibe 预设「${clean}」已保存`);
}
async function applyVibePreset(key){
  if(!key){els.deleteVibePresetBtn.disabled=true;return;}
  const preset=await getLocalAsset(key);
  if(!vibeAssetUsable(preset)){showToast('这个 Vibe 预设已不存在');await renderVibePresets();return;}
  await putAssetRecord({
    key:'vibe',
    blob:preset.blob||null,
    previewBlob:preset.previewBlob||null,
    encodings:preset.encodings||null,
    vibeItems:preset.vibeItems||null,
    isGroup:Boolean(preset.isGroup),
    name:preset.name||preset.fileName||'vibe',
    type:preset.type||preset.blob?.type||'',
    updatedAt:Date.now()
  });
  els.vibeStrength.value=String(clampNumber(preset.strength,0,1,.6));
  els.vibeInformation.value=String(clampNumber(preset.information,.05,1,.7));
  els.vibeStrengthValue.textContent=Number(els.vibeStrength.value).toFixed(2);
  els.vibeInformationValue.textContent=Number(els.vibeInformation.value).toFixed(2);
  els.vibeEnabled.checked=true;
  els.referenceEnabled.checked=false;
  await refreshReferenceUi();
  els.vibePresetSelect.value=key;
  els.deleteVibePresetBtn.disabled=false;
  saveSettings();
  showToast(`已载入 Vibe 预设「${preset.name||'未命名'}」`);
}
async function deleteSelectedVibePreset(){
  const key=els.vibePresetSelect.value;
  if(!key)return;
  const preset=await getLocalAsset(key);
  const name=preset?.name||'这个 Vibe 预设';
  if(!confirm(`删除 Vibe 预设「${name}」？`))return;
  await removeLocalAsset(key);
  await renderVibePresets();
  showToast('Vibe 预设已删除');
}
async function refreshReferenceUi(){
  [currentReferenceAsset,currentVibeAsset]=await Promise.all([getLocalAsset('reference'),getLocalAsset('vibe')]);
  if(referencePreviewUrl){URL.revokeObjectURL(referencePreviewUrl);referencePreviewUrl=null;}
  if(vibePreviewUrl){URL.revokeObjectURL(vibePreviewUrl);vibePreviewUrl=null;}

  const hasReference=Boolean(currentReferenceAsset?.blob);
  els.removeReferenceBtn.disabled=!hasReference;
  if(hasReference){
    referencePreviewUrl=URL.createObjectURL(currentReferenceAsset.blob);
    els.referencePreview.src=referencePreviewUrl;
    els.referenceStatus.textContent=currentReferenceAsset.name||'Reference';
    els.referencePreviewWrap.classList.remove('hidden');
  }else{
    els.referencePreview.removeAttribute('src');
    els.referenceStatus.textContent='';
    els.referencePreviewWrap.classList.add('hidden');
    els.referenceEnabled.checked=false;
  }

  const hasVibe=vibeAssetUsable(currentVibeAsset);
  els.removeVibeBtn.disabled=!hasVibe;
  if(hasVibe){
    const firstItem=Array.isArray(currentVibeAsset.vibeItems)?currentVibeAsset.vibeItems[0]:null;
    const preview=currentVibeAsset.blob||currentVibeAsset.previewBlob||firstItem?.blob||firstItem?.previewBlob||null;
    if(preview){
      vibePreviewUrl=URL.createObjectURL(preview);
      els.vibePreview.src=vibePreviewUrl;
    }else{
      els.vibePreview.removeAttribute('src');
    }
    els.vibePreview.style.display=preview?'block':'none';
    const count=Array.isArray(currentVibeAsset.vibeItems)?currentVibeAsset.vibeItems.length:0;
    els.vibeStatus.textContent=count>1
      ? `${currentVibeAsset.name||'组合 Vibe'} · ${count} 个 Vibe · 使用各自参数`
      : (currentVibeAsset.name||'已导入 Vibe 编码');
    els.vibePreviewWrap.classList.remove('hidden');
  }else{
    els.vibePreview.removeAttribute('src');
    els.vibePreview.style.display='block';
    els.vibeStatus.textContent='';
    els.vibePreviewWrap.classList.add('hidden');
    els.vibeEnabled.checked=false;
  }
  const grouped=Boolean(hasVibe&&Array.isArray(currentVibeAsset?.vibeItems)&&currentVibeAsset.vibeItems.length>1);
  els.vibeStrength.disabled=grouped;
  els.vibeInformation.disabled=grouped;
  els.vibeStrength.title=grouped?'组合预设使用每个 Vibe 自己的 Strength':'';
  els.vibeInformation.title=grouped?'组合预设使用每个 Vibe 自己的 Information':'';
  renderVibeStackUi();
  updateReferenceModelHint();
}
function referenceCapabilities(model=els.model.value){
  const isV45=model.startsWith('nai-diffusion-4-5');
  const isV5=model.startsWith('nai-diffusion-5');
  const isV5Medium=model.includes('full-medium');
  return {
    isV45,
    isV5,
    referenceSupported:isV45||(isV5&&!isV5Medium),
    vibeSupported:isV45
  };
}
function updateReferenceModelHint(){
  const caps=referenceCapabilities();
  if(els.referenceModelHint){
    if(caps.isV45){
      els.referenceModelHint.textContent='V4.5 可用';
      els.referenceModelHint.classList.remove('warning');
    }else if(caps.isV5&&!els.model.value.includes('full-medium')){
      els.referenceModelHint.textContent='V5 可用';
      els.referenceModelHint.classList.remove('warning');
    }else if(caps.isV5){
      els.referenceModelHint.textContent='V5 Medium 暂不支持';
      els.referenceModelHint.classList.add('warning');
    }else{
      els.referenceModelHint.textContent='当前模型不支持';
      els.referenceModelHint.classList.add('warning');
    }
  }

  const maxStrength=caps.isV5&&!els.model.value.includes('full-medium')?5:1;
  els.referenceStrength.max=String(maxStrength);
  if(Number(els.referenceStrength.value)>maxStrength)els.referenceStrength.value=String(maxStrength);
  els.referenceStrengthValue.textContent=Number(els.referenceStrength.value).toFixed(2);
  els.referenceFidelityRow?.classList.toggle('hidden',caps.isV5);
}
function blobToBase64(blob){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>{
      const value=String(reader.result||'');
      const comma=value.indexOf(',');
      resolve(comma>=0?value.slice(comma+1):value);
    };
    reader.onerror=()=>reject(reader.error||new Error('图片读取失败'));
    reader.readAsDataURL(blob);
  });
}
function canvasToBlob(canvas){
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('参考图处理失败')),'image/png'));
}
async function preparePreciseReference(blob){
  const url=URL.createObjectURL(blob);
  try{
    const image=await loadCanvasImage(url);
    const square=Math.abs(image.naturalWidth-image.naturalHeight)<=Math.max(image.naturalWidth,image.naturalHeight)*.04;
    const target=square?[1472,1472]:(image.naturalWidth>image.naturalHeight?[1536,1024]:[1024,1536]);
    const scale=Math.min(target[0]/image.naturalWidth,target[1]/image.naturalHeight);
    const drawW=Math.max(1,Math.round(image.naturalWidth*scale));
    const drawH=Math.max(1,Math.round(image.naturalHeight*scale));
    const canvas=document.createElement('canvas');
    canvas.width=target[0];canvas.height=target[1];
    const ctx=canvas.getContext('2d');
    if(!ctx) throw new Error('浏览器无法处理 Reference');
    ctx.fillStyle='#000';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(image,Math.floor((canvas.width-drawW)/2),Math.floor((canvas.height-drawH)/2),drawW,drawH);
    return await canvasToBlob(canvas);
  }finally{
    URL.revokeObjectURL(url);
  }
}
async function sha256Hex(blob){
  const digest=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
  return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
function bytesToBase64(bytes){
  let binary='';
  const chunk=0x8000;
  for(let i=0;i<bytes.length;i+=chunk) binary+=String.fromCharCode(...bytes.subarray(i,i+chunk));
  return btoa(binary);
}
async function encodedVibeFor(blob,model,information,base,key,format){
  const hash=await sha256Hex(blob);
  const info=Number(information).toFixed(2);
  const cacheKey=`vibe-cache:${hash}:${model}:${info}`;
  const cached=await getLocalAsset(cacheKey);
  if(cached?.encoding)return cached.encoding;

  const image=await blobToBase64(blob);
  const resp=await fetch(`${base}/ai/encode-vibe`,{
    method:'POST',
    headers:{...requestHeaders(format,key),Accept:'application/octet-stream'},
    body:JSON.stringify({
      image,
      model,
      information_extracted:Number(information),
      crop_to_mask:false,
      mask:'',
      focus_seed:1,
      info_extract_seed:1
    })
  });
  const raw=new Uint8Array(await resp.arrayBuffer());
  if(!resp.ok){
    const message=new TextDecoder().decode(raw).slice(0,700).trim();
    throw new Error(message||`Vibe 编码失败 ${resp.status}`);
  }
  const encoding=bytesToBase64(raw);
  await putAssetRecord({key:cacheKey,encoding,updatedAt:Date.now(),model,information:Number(information)});
  return encoding;
}
async function applyReferenceFeatures(naiBody,endpointRaw,key,format=els.apiFormat.value){
  const caps=referenceCapabilities(naiBody.model);
  const useReference=els.referenceEnabled.checked&&caps.referenceSupported;
  const useVibe=els.vibeEnabled.checked&&caps.vibeSupported;
  if(!useReference&&!useVibe)return naiBody;
  if(useReference&&useVibe)throw new Error('Precise Reference 和 Vibe 不能同时启用');

  if(useReference){
    const asset=currentReferenceAsset||await getLocalAsset('reference');
    if(!asset?.blob)throw new Error('先添加 Reference 图片');
    const prepared=await preparePreciseReference(asset.blob);
    const image=await blobToBase64(prepared);
    const fidelity=clampNumber(els.referenceFidelity.value,0,1,1);
    const isV5=caps.isV5;
    naiBody.parameters.director_reference_images=[image];
    naiBody.parameters.director_reference_descriptions=[{
      caption:{base_caption:els.referenceMode.value,char_captions:[]},
      legacy_uc:false
    }];
    naiBody.parameters.director_reference_information_extracted=[1];
    naiBody.parameters.director_reference_strength_values=[
      clampNumber(els.referenceStrength.value,0,isV5?5:1,isV5?1:.75)
    ];
    naiBody.parameters.director_reference_secondary_strength_values=[isV5?0:1-fidelity];
  }

  if(useVibe){
    const asset=currentVibeAsset||await getLocalAsset('vibe');
    if(!vibeAssetUsable(asset))throw new Error('先添加或导入一个 Vibe');
    const base=naiFeatureBase(endpointRaw);
    const items=currentVibeStackItems(asset).filter(item=>item.enabled!==false).slice(0,VIBE_LIMIT);
    if(!items.length)throw new Error('当前没有启用的 Vibe');
    const encodings=[];
    const strengths=[];
    const informations=[];

    for(const item of items){
      const info=clampNumber(item.information,.05,1,.7);
      const strength=clampNumber(item.strength,0,1,.6);
      let encoded=vibeEncodingFor(item,naiBody.model,info);
      if(!encoded){
        if(!item.blob)throw new Error(`Vibe「${item.name||'未命名'}」没有当前模型 / Information 的编码，也没有原图可重新编码`);
        encoded=await encodedVibeFor(item.blob,naiBody.model,info,base,key,format);
      }
      encodings.push(encoded);
      strengths.push(strength);
      informations.push(info);
    }

    naiBody.parameters.reference_image_multiple=encodings;
    naiBody.parameters.reference_strength_multiple=strengths;
    naiBody.parameters.reference_information_extracted_multiple=informations;
    naiBody.parameters.normalize_reference_strength_multiple=true;
  }
  return naiBody;
}
async function addGallery(blob,meta){
  const db=await openDb();
  let id=null;
  await new Promise((resolve,reject)=>{
    const tx=db.transaction('history','readwrite');
    const req=tx.objectStore('history').add({blob,...meta});
    req.onsuccess=()=>{id=req.result;};
    tx.oncomplete=resolve;
    tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error||new Error('图库写入失败'));
  });
  db.close();
  return id;
}
function galleryImportMime(name,type=''){
  const lower=String(name||'').toLowerCase();
  const explicit=String(type||'').toLowerCase();
  if(explicit==='image/png'||lower.endsWith('.png'))return'image/png';
  if(explicit==='image/jpeg'||lower.endsWith('.jpg')||lower.endsWith('.jpeg'))return'image/jpeg';
  if(explicit==='image/webp'||lower.endsWith('.webp'))return'image/webp';
  return'';
}
function safeGalleryExportName(value){
  return String(value||'').replace(/[\\/:*?"<>|]+/g,'-').replace(/\s+/g,'_').slice(0,60);
}
function galleryExportFilenameInfo(name){
  const leaf=String(name||'').split('/').pop()||'';
  const match=leaf.match(/^(\d{4})-(\d{2})-(\d{2})_(\d{2})-(\d{2})-(\d{2})_(.+)_seed-([^_]+?)(?:_\d+)?\.(?:png|jpe?g|webp)$/i);
  if(!match)return{presetId:'',presetName:'',seed:'',createdAt:0};
  const presetKey=match[7];
  const preset=presets.find(item=>safeGalleryExportName(item?.name||'nai')===presetKey)||null;
  const createdAt=new Date(Number(match[1]),Number(match[2])-1,Number(match[3]),Number(match[4]),Number(match[5]),Number(match[6])).getTime();
  return{
    presetId:preset?.id||'',
    presetName:preset?.name||presetKey.replace(/_/g,' '),
    seed:match[8]==='noseed'?'':match[8],
    createdAt:Number.isFinite(createdAt)?createdAt:0
  };
}
async function galleryImageDimensions(blob){
  const url=URL.createObjectURL(blob);
  try{
    const image=await loadCanvasImage(url);
    return{width:image.naturalWidth||0,height:image.naturalHeight||0};
  }finally{
    URL.revokeObjectURL(url);
  }
}
function galleryBackupMeta(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
  const meta={...raw};
  delete meta.id;delete meta.blob;
  if(meta.presetId&&!presets.some(item=>item.id===meta.presetId)){
    const matched=presets.find(item=>
      String(item.name||'')===String(meta.presetName||'') ||
      safeGalleryExportName(item.name||'')===safeGalleryExportName(meta.presetName||'')
    );
    if(matched){
      meta.presetId=matched.id;
      meta.presetName=matched.name||meta.presetName||'';
    }else if(meta.presetSnapshot&&typeof meta.presetSnapshot==='object'){
      const neutral=neutralGalleryPreset();
      if(neutral){
        const snap=meta.presetSnapshot;
        meta.scenePrompt=cleanJoin([snap.artist||'',snap.positive||'',meta.scenePrompt||'']);
        meta.extraNegative=cleanJoin([snap.negative||'',meta.extraNegative||'']);
        meta.presetId=neutral.id;
        meta.presetName=neutral.name||'';
      }else{
        meta.presetId='';
      }
    }else{
      meta.presetId='';
    }
  }
  meta.anchorIds=restoreBackupAnchorIds(meta);
  meta.importedFrom='gallery-backup';
  return meta;
}

function promptTokenKey(value){
  return String(value||'').trim().replace(/\s+/g,' ').toLowerCase();
}
function subtractPromptTokens(full,remove){
  const source=splitPromptTokens(full);
  const wanted=new Map();
  for(const token of splitPromptTokens(remove)){
    const key=promptTokenKey(token);
    if(!key)continue;
    wanted.set(key,(wanted.get(key)||0)+1);
  }
  const kept=[];
  for(const token of source){
    const key=promptTokenKey(token);
    const count=wanted.get(key)||0;
    if(count>0){wanted.set(key,count-1);continue;}
    kept.push(token);
  }
  return kept.join(', ');
}
function promptContainsTokens(full,needle){
  const wanted=splitPromptTokens(needle).map(promptTokenKey).filter(Boolean);
  if(!wanted.length)return false;
  const counts=new Map();
  for(const token of splitPromptTokens(full)){
    const key=promptTokenKey(token);
    counts.set(key,(counts.get(key)||0)+1);
  }
  for(const key of wanted){
    const count=counts.get(key)||0;
    if(count<=0)return false;
    counts.set(key,count-1);
  }
  return true;
}

function characterMatchKeys(value){
  const ignored=/^(?:\d+\s*)?(?:girls?|boys?|women?|men|woman|man|others?|people|persons?|girl|boy|other|person|solo)$/i;
  const seen=new Set();
  const out=[];
  for(const token of splitPromptTokens(value)){
    const key=normalizedCharacterTagForDedupe(token);
    if(!key||ignored.test(key)||seen.has(key))continue;
    seen.add(key);
    out.push(key);
  }
  return out;
}
function subtractCharacterPromptTags(full,remove){
  const wanted=new Map();
  for(const token of splitPromptTokens(remove)){
    const key=normalizedCharacterTagForDedupe(token);
    if(!key)continue;
    wanted.set(key,(wanted.get(key)||0)+1);
  }
  const kept=[];
  for(const token of splitPromptTokens(full)){
    const key=normalizedCharacterTagForDedupe(token);
    const count=key?(wanted.get(key)||0):0;
    if(count>0){wanted.set(key,count-1);continue;}
    kept.push(token.trim());
  }
  return kept.filter(Boolean).join(', ');
}
function importedCharacterAnchor(candidate,usedIds=new Set()){
  if(!candidate||typeof candidate!=='object')return null;
  const byName=findSavedAnchor(candidate.anchor,candidate.name);
  if(byName&&!usedIds.has(byName.id))return byName;
  const sourceKeys=new Set(characterMatchKeys(candidate.prompt||candidate.appearance||''));
  if(!sourceKeys.size)return null;
  let best=null,bestScore=0;
  for(const anchor of anchors){
    if(usedIds.has(anchor.id))continue;
    const anchorKeys=characterMatchKeys(anchor.prompt||'');
    if(!anchorKeys.length)continue;
    let overlap=0;
    for(const key of anchorKeys)if(sourceKeys.has(key))overlap++;
    const ratio=overlap/anchorKeys.length;
    const precision=overlap/sourceKeys.size;
    const minimum=anchorKeys.length<=5?Math.min(3,anchorKeys.length):4;
    if(overlap<minimum||ratio<0.45)continue;
    const score=ratio*10+precision*3+overlap*.25;
    if(score>bestScore){best=anchor;bestScore=score;}
  }
  return best;
}
function matchImportedCharacters(candidates){
  const source=Array.isArray(candidates)?candidates:[];
  const used=new Set();
  const matched=[];
  const unmatched=[];
  for(const candidate of source){
    const anchor=importedCharacterAnchor(candidate,used);
    if(!anchor){unmatched.push(candidate);continue;}
    used.add(anchor.id);
    matched.push({
      anchor,
      candidate,
      remainder:subtractCharacterPromptTags(candidate.prompt||candidate.appearance||'',anchor.prompt||'')
    });
  }
  return{matched,unmatched};
}
function restoreBackupAnchorIds(meta){
  const valid=new Set((Array.isArray(meta?.anchorIds)?meta.anchorIds:[]).filter(id=>anchors.some(anchor=>anchor.id===id)));
  const candidates=[
    ...(Array.isArray(meta?.actualCharacters)?meta.actualCharacters:[]),
    ...(Array.isArray(meta?.sceneCharacters)?meta.sceneCharacters:[])
  ];
  const used=new Set(valid);
  for(const candidate of candidates){
    const anchor=importedCharacterAnchor(candidate,used);
    if(!anchor)continue;
    valid.add(anchor.id);
    used.add(anchor.id);
  }
  return[...valid];
}

function neutralGalleryPreset(){
  return presets.find(item=>
    !String(item?.artist||'').trim() &&
    !String(item?.positive||'').trim() &&
    !String(item?.negative||'').trim()
  )||null;
}
function matchImportedGalleryPreset(inspected,fileInfo){
  const byId=fileInfo?.presetId&&presets.find(item=>item.id===fileInfo.presetId);
  if(byId)return byId;
  const presetName=String(fileInfo?.presetName||'').trim();
  if(presetName){
    const byName=presets.find(item=>
      String(item?.name||'').trim()===presetName ||
      safeGalleryExportName(item?.name||'')===safeGalleryExportName(presetName)
    );
    if(byName)return byName;
  }
  if(!inspected)return null;
  const fullPositive=cleanJoin([inspected.artist,inspected.positive]);
  const fullNegative=String(inspected.negative||'');
  let best=null,bestScore=0;
  for(const preset of presets){
    const artist=String(preset?.artist||'').trim();
    const positive=String(preset?.positive||'').trim()||defaultPrompts.positive;
    const negative=String(preset?.negative||'').trim()||defaultPrompts.negative;
    let score=0;
    if(artist&&promptContainsTokens(fullPositive,artist))score+=6;
    if(positive&&promptContainsTokens(fullPositive,positive))score+=5;
    if(negative&&promptContainsTokens(fullNegative,negative))score+=2;
    if(score>bestScore){best=preset;bestScore=score;}
  }
  return bestScore>=5?best:null;
}

function importedScenePrompt(fullPrompt,presetId){
  const full=String(fullPrompt||'').trim();
  if(!full)return'';
  const preset=presets.find(item=>item.id===presetId);
  if(!preset)return'';
  const fixed=cleanJoin([preset.artist||'',preset.positive||'']).trim();
  if(!fixed)return full;
  const index=full.indexOf(fixed);
  if(index<0)return'';
  return cleanJoin([full.slice(0,index),full.slice(index+fixed.length)]);
}
async function galleryMetaFromImportedImage(blob,name,lastModified=0,backupMeta=null){
  const restored=galleryBackupMeta(backupMeta);
  if(restored){
    if(!restored.createdAt)restored.createdAt=Number(lastModified)||Date.now();
    restored.importFileName=name;
    return restored;
  }
  const fileInfo=galleryExportFilenameInfo(name);
  let dimensions={width:0,height:0};
  try{dimensions=await galleryImageDimensions(blob);}catch{throw new Error('图片无法读取');}
  let inspected=null;
  if(galleryImportMime(name,blob.type)==='image/png'){
    try{inspected=await inspectNaiImage(blob);}catch{}
  }
  const params=inspected?.params||{};
  const actualPrompt=inspected?cleanJoin([inspected.artist,inspected.positive]):'';
  const actualNegative=String(inspected?.negative||'');
  const importedCharacters=Array.isArray(inspected?.characters)?inspected.characters:[];
  const characterMatches=matchImportedCharacters(importedCharacters);
  const matchedPreset=matchImportedGalleryPreset(inspected,fileInfo);
  const neutral=!matchedPreset?neutralGalleryPreset():null;
  const preset=matchedPreset||neutral;
  const presetPositive=matchedPreset?cleanJoin([matchedPreset.artist||'',String(matchedPreset.positive||'').trim()||defaultPrompts.positive]):'';
  const presetNegative=matchedPreset?(String(matchedPreset.negative||'').trim()||defaultPrompts.negative):'';
  const baseScenePrompt=matchedPreset
    ? subtractPromptTokens(actualPrompt,presetPositive)
    : actualPrompt;
  const matchedCharacterRemainders=characterMatches.matched.map(item=>item.remainder).filter(Boolean);
  const unmatchedCharacterPrompts=characterMatches.unmatched.map(item=>String(item?.prompt||'').trim()).filter(Boolean);
  const scenePrompt=cleanJoin([baseScenePrompt,...matchedCharacterRemainders,...unmatchedCharacterPrompts]);
  const extraNegative=matchedPreset
    ? subtractPromptTokens(actualNegative,presetNegative)
    : actualNegative;
  return{
    seed:String(params.seed??fileInfo.seed??''),
    scenePrompt,
    extraNegative,
    originalAssembledPrompt:actualPrompt,
    assembledPrompt:actualPrompt,
    actualPrompt,
    actualNegative,
    assembledNegative:actualNegative,
    actualCharacters:importedCharacters.map((character,index)=>{
      const match=characterMatches.matched.find(item=>item.candidate===character);
      return{
        name:match?.anchor?.name||'',
        anchor:match?.anchor?.name||'',
        prompt:String(character?.prompt||''),
        negative:String(character?.negative||''),
        index
      };
    }),
    sceneCharacters:characterMatches.matched.map(item=>({
      name:item.anchor.name,
      anchor:item.anchor.name,
      prompt:item.remainder
    })).filter(item=>item.prompt),
    presetId:preset?.id||'',
    presetName:preset?.name||fileInfo.presetName||'',
    anchorIds:characterMatches.matched.map(item=>item.anchor.id),
    qualityTags:'',
    qualityPosition:'off',
    ucPresetMode:'off',
    transparentBg:false,
    datasetMode:'anime',
    complexityMode:'off',
    model:String(params.model||''),
    sampler:String(params.sampler||''),
    width:Number(params.width)||dimensions.width||0,
    height:Number(params.height)||dimensions.height||0,
    steps:Number(params.steps)||0,
    cfg:params.cfg==null?null:Number(params.cfg),
    cfgRescale:params.cfgRescale==null?null:Number(params.cfgRescale),
    referenceEnabled:false,
    vibeEnabled:false,
    createdAt:fileInfo.createdAt||Number(lastModified)||Date.now(),
    importedFrom:inspected?'nai-png':'image-import',
    importFileName:name
  };
}
async function addGalleryRecords(records){
  if(!records.length)return 0;
  const db=await openDb();
  try{
    await new Promise((resolve,reject)=>{
      const tx=db.transaction('history','readwrite');
      const store=tx.objectStore('history');
      for(const record of records)store.add({blob:record.blob,...record.meta});
      tx.oncomplete=resolve;
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error||new Error('图库导入失败'));
    });
  }finally{
    db.close();
  }
  return records.length;
}
async function galleryRecordsFromZip(file){
  const bytes=new Uint8Array(await file.arrayBuffer());
  const {unzipSync}=await import('https://cdn.jsdelivr.net/npm/fflate@0.8.2/+esm');
  const entries=unzipSync(bytes);
  let manifest=null;
  for(const [name,data] of Object.entries(entries)){
    const leaf=String(name).split('/').pop()?.toLowerCase()||'';
    if(leaf==='isolde-gallery-manifest.json'){
      try{
        const parsed=JSON.parse(new TextDecoder().decode(data));
        if(parsed?.kind==='isolde-nai-gallery-backup'&&Array.isArray(parsed.items))manifest=parsed;
      }catch{}
    }
  }
  const manifestMap=new Map((manifest?.items||[]).map(item=>[String(item?.fileName||''),item?.meta]));
  const records=[];
  let skipped=0;
  for(const [name,data] of Object.entries(entries)){
    const mime=galleryImportMime(name);
    if(!mime)continue;
    try{
      const blob=new Blob([data],{type:mime});
      const leaf=String(name).split('/').pop()||'';
      const backupMeta=manifestMap.get(name)||manifestMap.get(leaf)||null;
      const meta=await galleryMetaFromImportedImage(blob,name,file.lastModified||0,backupMeta);
      records.push({blob,meta});
    }catch(error){
      console.warn('[Isolde.nai] 跳过无法导入的 ZIP 图片',name,error);
      skipped++;
    }
  }
  return{records,skipped,hadManifest:Boolean(manifest)};
}
async function importGalleryFiles(fileList){
  const files=[...(fileList||[])];
  if(!files.length)return;
  const button=els.importGalleryBtn;
  const original=button?.textContent||'导入图片';
  if(button){button.disabled=true;button.textContent='导入中…';}
  let imported=0,skipped=0,zipCount=0,restoredBackup=false;
  try{
    const records=[];
    for(const file of files){
      const isZip=/\.zip$/i.test(file.name||'')||/^(?:application\/zip|application\/x-zip-compressed)$/i.test(file.type||'');
      if(isZip){
        zipCount++;
        const result=await galleryRecordsFromZip(file);
        records.push(...result.records);
        skipped+=result.skipped;
        restoredBackup=restoredBackup||result.hadManifest;
        continue;
      }
      const mime=galleryImportMime(file.name,file.type);
      if(!mime){skipped++;continue;}
      try{
        const blob=file.type===mime?file:new Blob([await file.arrayBuffer()],{type:mime});
        const meta=await galleryMetaFromImportedImage(blob,file.name,file.lastModified||0,null);
        records.push({blob,meta});
      }catch(error){
        console.warn('[Isolde.nai] 跳过无法导入的图片',file.name,error);
        skipped++;
      }
    }
    if(!records.length)throw new Error(zipCount?'压缩包里没有找到可导入的 PNG / JPG / WebP':'没有找到可导入的图片');
    imported=await addGalleryRecords(records);
    galleryPage=1;
    galleryPresetFilter='';
    setGalleryBatchMode(false);
    await renderGallery();
    const parts=['已导入 '+imported+' 张'];
    if(restoredBackup)parts.push('图库记录已恢复');
    if(skipped)parts.push('跳过 '+skipped+' 个');
    showToast(parts.join(' · '));
  }catch(error){
    console.error(error);
    showToast((error?.message||'图库导入失败').slice(0,180));
  }finally{
    if(button){button.disabled=false;button.textContent=original;}
    if(els.importGalleryFile)els.importGalleryFile.value='';
  }
}
async function deleteGalleryRecord(id){
  if(id===null||id===undefined||String(id).trim()==='')return false;
  const db=await openDb();
  await new Promise((resolve,reject)=>{
    const tx=db.transaction('history','readwrite');
    tx.objectStore('history').delete(Number(id));
    tx.oncomplete=resolve;
    tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error||new Error('图库删除失败'));
  });
  db.close();
  return true;
}
async function deleteGalleryBridgeItem({galleryId=null,seed='',scenePrompt=''}={}){
  let id=galleryId;
  if(id===null||id===undefined||String(id).trim()===''){
    const items=await getGallery();
    const wantedSeed=String(seed??'').trim();
    const wantedScene=String(scenePrompt??'').trim();
    const match=items.find(item=>{
      const sameSeed=wantedSeed&&String(item.seed??'').trim()===wantedSeed;
      const sameScene=wantedScene&&String(item.scenePrompt??item.prompt??'').trim()===wantedScene;
      return sameSeed&&sameScene;
    });
    id=match?.id??null;
  }
  if(id===null||id===undefined)return false;
  return await deleteGalleryRecord(id);
}
async function getGallery(){
  const db=await openDb();const items=await new Promise((resolve,reject)=>{const tx=db.transaction('history','readonly');const req=tx.objectStore('history').getAll();req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error);});db.close();return items.sort((a,b)=>(b.id||0)-(a.id||0));
}
function restoreGalleryScroll(scrollLeft,scrollTop){
  requestAnimationFrame(()=>requestAnimationFrame(()=>window.scrollTo(scrollLeft,scrollTop)));
}
function syncGalleryGridState(){
  const remaining=els.galleryGrid.querySelectorAll('.gallery-card').length;
  els.galleryCount.textContent=`${remaining} 张 · 保存在此设备`;
  if(!remaining&&!els.galleryGrid.querySelector('.empty-note')){
    const note=document.createElement('div');
    note.className='empty-note';
    note.textContent='图库还是空的。生成第一张图后会自动保存在这里。';
    els.galleryGrid.appendChild(note);
  }
  return remaining;
}
function setGalleryBatchMode(enabled){
  galleryBatchMode=Boolean(enabled);
  if(!galleryBatchMode) selectedGalleryIds.clear();
  els.selectAllGalleryBtn?.classList.toggle('hidden',!galleryBatchMode);
  els.galleryGrid.querySelectorAll('.gallery-card').forEach(card=>{
    card.classList.toggle('gallery-batch-mode',galleryBatchMode);
    if(!galleryBatchMode){
      card.classList.remove('gallery-selected');
      card.querySelector('.gallery-selection-cancel')?.classList.add('hidden');
    }
  });
  updateBatchDeleteButton();
}
async function deleteGalleryItem(id){
  const scrollTop=window.scrollY;
  const scrollLeft=window.scrollX;
  await deleteGalleryRecord(id);
  selectedGalleryIds.delete(id);
  await renderGallery();
  restoreGalleryScroll(scrollLeft,scrollTop);
}
function updateBatchDeleteButton(){
  if(!els.batchDeleteGalleryBtn) return;
  if(!galleryBatchMode) els.batchDeleteGalleryBtn.textContent='批量删除';
  else if(!selectedGalleryIds.size) els.batchDeleteGalleryBtn.textContent='退出批量';
  else els.batchDeleteGalleryBtn.textContent=`删除已选（${selectedGalleryIds.size}）`;
  updateSelectAllGalleryButton();
}
function updateSelectAllGalleryButton(){
  if(!els.selectAllGalleryBtn) return;
  const allSelected=galleryBatchMode
    && galleryFilteredIds.length>0
    && galleryFilteredIds.every(id=>selectedGalleryIds.has(id));
  els.selectAllGalleryBtn.textContent=allSelected?'取消全选':'全选';
  els.selectAllGalleryBtn.classList.toggle('is-all-selected',allSelected);
  els.selectAllGalleryBtn.setAttribute('aria-pressed',allSelected?'true':'false');
}
function updateGalleryBrowseModeUi(){
  const paged=galleryBrowseMode==='paged';
  els.galleryPagedModeBtn?.classList.toggle('active',paged);
  els.galleryContinuousModeBtn?.classList.toggle('active',!paged);
  els.galleryPagedModeBtn?.setAttribute('aria-pressed',paged?'true':'false');
  els.galleryContinuousModeBtn?.setAttribute('aria-pressed',paged?'false':'true');
}
async function setGalleryBrowseMode(mode){
  const next=mode==='continuous'?'continuous':'paged';
  if(next===galleryBrowseMode){updateGalleryBrowseModeUi();return;}
  galleryBrowseMode=next;
  galleryPage=1;
  localStorage.setItem(GALLERY_BROWSE_MODE_KEY,galleryBrowseMode);
  updateGalleryBrowseModeUi();
  await renderGallery();
}
function setGallerySelected(card,id,selected){
  if(selected) selectedGalleryIds.add(id);
  else selectedGalleryIds.delete(id);
  card.classList.toggle('gallery-selected',selected);
  card.querySelector('.gallery-selection-cancel')?.classList.toggle('hidden',!selected);
  updateBatchDeleteButton();
}
async function deleteSelectedGalleryItems(){
  const ids=[...selectedGalleryIds];
  if(!ids.length)return;
  const scrollTop=window.scrollY;
  const scrollLeft=window.scrollX;
  const db=await openDb();
  await new Promise((resolve,reject)=>{
    const tx=db.transaction('history','readwrite');
    const store=tx.objectStore('history');
    ids.forEach(id=>store.delete(Number(id)));
    tx.oncomplete=resolve;
    tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error||new Error('批量删除失败'));
  });
  db.close();
  setGalleryBatchMode(false);
  await renderGallery();
  restoreGalleryScroll(scrollLeft,scrollTop);
  showToast(`已删除 ${ids.length} 张图片`);
}
function applyGalleryMeta(item){
  let presetId=item.presetId&&presets.some(p=>p.id===item.presetId)?item.presetId:'';
  if(!presetId&&item.importedFrom){
    const neutral=neutralGalleryPreset();
    if(neutral)presetId=neutral.id;
  }
  if(presetId)els.presetSelect.value=presetId;
  els.scenePrompt.value=mergeGalleryScenePrompt(item.scenePrompt??item.prompt??item.actualPrompt??item.assembledPrompt??'',item.sceneCharacters);
  els.extraNegative.value=item.extraNegative??item.negative??item.actualNegative??item.assembledNegative??'';
  if(typeof item.qualityTags==='string')els.qualityTags.value=item.qualityTags;
  if(['prefix','suffix','off'].includes(item.qualityPosition))els.qualityPosition.value=item.qualityPosition;
  if(els.ucPresetMode&&['off','heavy','light','human','furry'].includes(item.ucPresetMode))els.ucPresetMode.value=item.ucPresetMode;
  if(els.transparentBg&&typeof item.transparentBg==='boolean')els.transparentBg.checked=item.transparentBg;
  if(els.datasetMode&&['anime','furry','background'].includes(item.datasetMode))els.datasetMode.value=item.datasetMode;
  if(els.complexityMode&&['off','low','medium','high','ultra'].includes(item.complexityMode))els.complexityMode.value=item.complexityMode;
  selectedAnchorIds=(item.anchorIds||[]).filter(id=>anchors.some(a=>a.id===id));
  if(item.model) els.model.value=item.model;if(item.sampler)els.sampler.value=item.sampler;
  updateUcPresetUi();updateTransparentBgUi();updatePromptHelperUi();
  if(item.width)els.width.value=item.width;if(item.height)els.height.value=item.height;
  if(item.steps)els.steps.value=item.steps;if(item.cfg!=null)els.cfg.value=item.cfg;
  applyMediumEffortConstraints();
  if(item.cfgRescale!=null)els.guidanceRescale.value=String(clampNumber(item.cfgRescale,0,1,.32));
  updateGuidanceRescaleUi();
  if(item.referenceMode)els.referenceMode.value=item.referenceMode;
  if(item.referenceStrength!=null)els.referenceStrength.value=String(item.referenceStrength);
  if(item.referenceFidelity!=null)els.referenceFidelity.value=String(item.referenceFidelity);
  if(item.vibeStrength!=null)els.vibeStrength.value=String(item.vibeStrength);
  if(item.vibeInformation!=null)els.vibeInformation.value=String(item.vibeInformation);
  els.referenceStrengthValue.textContent=Number(els.referenceStrength.value).toFixed(2);
  els.referenceFidelityValue.textContent=Number(els.referenceFidelity.value).toFixed(2);
  els.vibeStrengthValue.textContent=Number(els.vibeStrength.value).toFixed(2);
  els.vibeInformationValue.textContent=Number(els.vibeInformation.value).toFixed(2);
  els.referenceEnabled.checked=Boolean(item.referenceEnabled&&currentReferenceAsset?.blob);
  els.vibeEnabled.checked=Boolean(item.vibeEnabled&&vibeAssetUsable(currentVibeAsset));
  if(item.referenceEnabled&&!currentReferenceAsset?.blob)showToast('这张图当时用了 Reference，但当前设备没有对应参考图');
  if(item.vibeEnabled&&!vibeAssetUsable(currentVibeAsset))showToast('这张图当时用了 Vibe，但当前设备没有对应 Vibe 图');
  els.seed.value=item.seed||'';currentSeed=item.seed||'';els.aspect.value=aspectFor(Number(els.width.value),Number(els.height.value));updateCustomSizeUi();
renderAnchorPicker();updateAssembly();
  if(els.actualPrompt){
    els.actualPrompt.value=formatActualPrompt({
      basePositive:item.actualPrompt??item.assembledPrompt??'',
      negative:item.actualNegative??item.assembledNegative??'',
      resolvedCharacters:Array.isArray(item.actualCharacters)?item.actualCharacters:[]
    });
  }
  saveSettings();showResult(item.blob,item.seed||'gallery',item.id);goView('workbench');
}

function closeGalleryViewer(){
  if(!els.galleryViewer) return;
  els.galleryViewer.classList.remove('open');
  els.galleryViewer.setAttribute('aria-hidden','true');
  document.documentElement.classList.remove('gallery-viewer-open');
  document.body.classList.remove('gallery-viewer-open');
  if(galleryViewerObjectUrl){
    URL.revokeObjectURL(galleryViewerObjectUrl);
    galleryViewerObjectUrl=null;
  }
  if(els.galleryViewerImage) els.galleryViewerImage.removeAttribute('src');
  galleryViewerIndex=-1;
}

function galleryViewerMove(delta){
  if(!galleryViewerItems.length) return;
  const next=(galleryViewerIndex+delta+galleryViewerItems.length)%galleryViewerItems.length;
  showGalleryViewerItem(next);
}
function updateGalleryViewerDeletePosition(){
  if(!els.galleryViewerDelete||!els.galleryViewerImage||!els.galleryViewer?.classList.contains('open'))return;
  const rect=els.galleryViewerImage.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  const top=Math.max(8,rect.top+10);
  const left=Math.max(8,rect.right-els.galleryViewerDelete.offsetWidth-10);
  els.galleryViewerDelete.style.top=`${top}px`;
  els.galleryViewerDelete.style.left=`${left}px`;
}
async function deleteCurrentGalleryViewerItem(){
  if(galleryViewerIndex<0||galleryViewerIndex>=galleryViewerItems.length)return;
  const item=galleryViewerItems[galleryViewerIndex];
  const id=item?.id;
  if(id===null||id===undefined)return;
  await deleteGalleryRecord(id);
  selectedGalleryIds.delete(id);
  if(currentResultGalleryId===id) clearCurrentResult();

  galleryViewerItems.splice(galleryViewerIndex,1);
  await renderGallery();

  if(!galleryViewerItems.length){
    closeGalleryViewer();
    showToast('图片已删除');
    return;
  }
  galleryViewerIndex=Math.min(galleryViewerIndex,galleryViewerItems.length-1);
  showGalleryViewerItem(galleryViewerIndex);
  showToast('图片已删除');
}

function showGalleryViewerItem(index){
  if(!els.galleryViewer||!galleryViewerItems.length) return;
  const count=galleryViewerItems.length;
  galleryViewerIndex=((Number(index)||0)%count+count)%count;
  const item=galleryViewerItems[galleryViewerIndex];

  if(galleryViewerObjectUrl) URL.revokeObjectURL(galleryViewerObjectUrl);
  galleryViewerObjectUrl=URL.createObjectURL(item.blob);
  els.galleryViewerImage.src=galleryViewerObjectUrl;
  els.galleryViewerImage.alt=`图库图片 ${galleryViewerIndex+1}/${count}`;
  els.galleryViewerImage.onload=()=>requestAnimationFrame(updateGalleryViewerDeletePosition);
  els.galleryViewerCounter.textContent=`${galleryViewerIndex+1} / ${count}`;
  els.galleryViewerMeta.textContent=`${item.width||'?'}×${item.height||'?'} · seed ${item.seed||'?'}`;
  const multiple=count>1;
  els.galleryViewerPrev.classList.toggle('hidden',!multiple);
  els.galleryViewerNext.classList.toggle('hidden',!multiple);
}

function openGalleryViewer(items,index){
  if(!els.galleryViewer||!Array.isArray(items)||!items.length) return;
  galleryViewerItems=items;
  els.galleryViewer.classList.add('open');
  els.galleryViewer.setAttribute('aria-hidden','false');
  document.documentElement.classList.add('gallery-viewer-open');
  document.body.classList.add('gallery-viewer-open');
  showGalleryViewerItem(index);
}

function initGalleryViewer(){
  if(!els.galleryViewer) return;
  els.galleryViewerClose?.addEventListener('click',closeGalleryViewer);
  els.galleryViewerDelete?.addEventListener('click',()=>{
    if(galleryViewerIndex<0||galleryViewerIndex>=galleryViewerItems.length)return;
    requestDeleteConfirmation({
      title:'删除这张图片？',
      message:'这张图片会从当前设备的图库中删除。',
      confirmText:'确认删除',
      action:deleteCurrentGalleryViewerItem
    });
  });
  els.galleryViewerPrev?.addEventListener('click',()=>galleryViewerMove(-1));
  els.galleryViewerNext?.addEventListener('click',()=>galleryViewerMove(1));
  window.addEventListener('resize',()=>requestAnimationFrame(updateGalleryViewerDeletePosition));
  els.galleryViewer.addEventListener('click',(event)=>{
    if(event.target===els.galleryViewer) closeGalleryViewer();
  });
  els.galleryViewer.addEventListener('pointerdown',(event)=>{
    if(event.pointerType==='mouse') return;
    galleryViewerPointerStartX=event.clientX;
    galleryViewerPointerStartY=event.clientY;
  },{passive:true});
  els.galleryViewer.addEventListener('pointerup',(event)=>{
    if(galleryViewerPointerStartX===null||galleryViewerPointerStartY===null) return;
    const dx=event.clientX-galleryViewerPointerStartX;
    const dy=event.clientY-galleryViewerPointerStartY;
    galleryViewerPointerStartX=null;
    galleryViewerPointerStartY=null;
    if(Math.abs(dx)<54||Math.abs(dx)<=Math.abs(dy)*1.15) return;
    galleryViewerMove(dx<0?1:-1);
  },{passive:true});
  window.addEventListener('keydown',(event)=>{
    if(!els.galleryViewer.classList.contains('open')) return;
    if(event.key==='Escape') closeGalleryViewer();
    else if(event.key==='ArrowLeft') galleryViewerMove(-1);
    else if(event.key==='ArrowRight') galleryViewerMove(1);
  });
}

function galleryItemPresetKey(item){
  if(item?.presetId) return `id:${item.presetId}`;
  if(item?.presetName) return `name:${item.presetName}`;
  return 'none';
}
function galleryItemPresetLabel(item){
  if(item?.presetId){
    const current=presets.find(p=>p.id===item.presetId);
    if(current?.name) return current.name;
  }
  return item?.presetName || '无预设';
}
function renderGalleryPresetFilter(items){
  if(!els.galleryPresetFilter) return;
  const groups=new Map();
  for(const item of items){
    const key=galleryItemPresetKey(item);
    const group=groups.get(key)||{key,label:galleryItemPresetLabel(item),count:0};
    group.count++;
    groups.set(key,group);
  }
  const current=galleryPresetFilter;
  els.galleryPresetFilter.replaceChildren();
  const all=document.createElement('option');
  all.value='';
  all.textContent=`全部预设 · ${items.length} 张`;
  els.galleryPresetFilter.appendChild(all);
  [...groups.values()]
    .sort((a,b)=>a.label.localeCompare(b.label,'zh-CN'))
    .forEach(group=>{
      const option=document.createElement('option');
      option.value=group.key;
      option.textContent=`${group.label} · ${group.count} 张`;
      els.galleryPresetFilter.appendChild(option);
    });
  galleryPresetFilter=groups.has(current)?current:'';
  els.galleryPresetFilter.value=galleryPresetFilter;
}
function galleryPageTokens(current,total){
  if(total<=7) return Array.from({length:total},(_,i)=>i+1);
  const values=new Set([1,total,current,current-1,current+1]);
  const pages=[...values].filter(page=>page>=1&&page<=total).sort((a,b)=>a-b);
  const tokens=[];
  for(let i=0;i<pages.length;i++){
    if(i&&pages[i]-pages[i-1]>1) tokens.push('…');
    tokens.push(pages[i]);
  }
  return tokens;
}
function renderGalleryPagination(totalItems){
  if(!els.galleryPagination) return;
  if(galleryBrowseMode!=='paged'){
    els.galleryPagination.replaceChildren();
    els.galleryPagination.classList.add('hidden');
    return;
  }
  const totalPages=Math.max(1,Math.ceil(totalItems/GALLERY_PAGE_SIZE));
  galleryPage=Math.min(Math.max(1,galleryPage),totalPages);
  els.galleryPagination.replaceChildren();
  if(totalPages<=1){
    els.galleryPagination.classList.add('hidden');
    return;
  }
  els.galleryPagination.classList.remove('hidden');
  const makeNav=(label,page,disabled=false)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='gallery-page-btn';
    button.textContent=label;
    button.disabled=disabled;
    if(!disabled) button.addEventListener('click',()=>goGalleryPage(page));
    return button;
  };
  els.galleryPagination.appendChild(makeNav('‹',galleryPage-1,galleryPage<=1));
  const numbers=document.createElement('div');
  numbers.className='gallery-page-numbers';
  for(const token of galleryPageTokens(galleryPage,totalPages)){
    if(token==='…'){
      const dots=document.createElement('span');
      dots.className='gallery-page-dots';
      dots.textContent='…';
      numbers.appendChild(dots);
      continue;
    }
    const button=makeNav(String(token),token,false);
    button.classList.toggle('active',token===galleryPage);
    button.setAttribute('aria-current',token===galleryPage?'page':'false');
    numbers.appendChild(button);
  }
  els.galleryPagination.appendChild(numbers);
  els.galleryPagination.appendChild(makeNav('›',galleryPage+1,galleryPage>=totalPages));
}
async function goGalleryPage(page){
  const next=Math.max(1,Number(page)||1);
  if(next===galleryPage) return;
  galleryPage=next;
  await renderGallery();
  const top=document.querySelector('.gallery-toolbar')?.getBoundingClientRect().top??0;
  if(top<0) window.scrollTo({top:window.scrollY+top-12,behavior:'smooth'});
}
async function renderGallery(){
  try{
    const items=await getGallery();
    const validIds=new Set(items.map(item=>item.id));
    selectedGalleryIds=new Set([...selectedGalleryIds].filter(id=>validIds.has(id)));
    renderGalleryPresetFilter(items);

    const filteredItems=galleryPresetFilter
      ? items.filter(item=>galleryItemPresetKey(item)===galleryPresetFilter)
      : items;
    galleryFilteredIds=filteredItems.map(item=>item.id);
    const totalPages=Math.max(1,Math.ceil(filteredItems.length/GALLERY_PAGE_SIZE));
    galleryPage=Math.min(Math.max(1,galleryPage),totalPages);
    const start=(galleryPage-1)*GALLERY_PAGE_SIZE;
    const pageItems=galleryBrowseMode==='continuous'
      ? filteredItems
      : filteredItems.slice(start,start+GALLERY_PAGE_SIZE);

    updateGalleryBrowseModeUi();
    if(galleryPresetFilter) els.galleryCount.textContent=`${filteredItems.length} / ${items.length} 张 · 保存在此设备`;
    else els.galleryCount.textContent=`${items.length} 张 · 保存在此设备`;
    updateBatchDeleteButton();
    renderGalleryPagination(filteredItems.length);

    const fragment=document.createDocumentFragment();
    if(!items.length){
      galleryBatchMode=false;selectedGalleryIds.clear();updateBatchDeleteButton();
      const note=document.createElement('div');
      note.className='empty-note gallery-empty-note';
      note.textContent='图库还是空的。生成第一张图后会自动保存在这里。';
      fragment.appendChild(note);
      els.galleryGrid.replaceChildren(fragment);
      return;
    }
    if(!filteredItems.length){
      galleryBatchMode=false;selectedGalleryIds.clear();updateBatchDeleteButton();
      const note=document.createElement('div');
      note.className='empty-note gallery-empty-note';
      note.textContent='这个预设还没有生成记录。';
      fragment.appendChild(note);
      els.galleryGrid.replaceChildren(fragment);
      return;
    }

    for(const item of pageItems){
      const card=document.createElement('article');
      card.className='gallery-card';
      card.dataset.galleryId=String(item.id);
      if(galleryBatchMode) card.classList.add('gallery-batch-mode');
      const selected=selectedGalleryIds.has(item.id);
      if(selected) card.classList.add('gallery-selected');

      const ib=document.createElement('button');
      ib.type='button';
      ib.className='gallery-image-btn';
      const img=document.createElement('img');
      const url=URL.createObjectURL(item.blob);
      img.src=url;
      img.onload=()=>URL.revokeObjectURL(url);
      img.onerror=()=>URL.revokeObjectURL(url);
      img.alt='图库图片';
      ib.appendChild(img);
      ib.addEventListener('click',()=>{
        if(galleryBatchMode) setGallerySelected(card,item.id,!selectedGalleryIds.has(item.id));
        else openGalleryViewer(filteredItems,filteredItems.findIndex(entry=>entry.id===item.id));
      });
      card.appendChild(ib);

      const cancel=document.createElement('button');
      cancel.type='button';
      cancel.className='gallery-selection-cancel'+(selected?'':' hidden');
      cancel.textContent='取消';
      cancel.addEventListener('click',(event)=>{event.stopPropagation();setGallerySelected(card,item.id,false);});
      card.appendChild(cancel);

      const meta=document.createElement('div');
      meta.className='gallery-meta';
      const strong=document.createElement('strong');
      strong.textContent=galleryItemPresetLabel(item)||item.model||'NAI';
      meta.appendChild(strong);
      const span=document.createElement('span');
      span.textContent=`${item.width||'?'}×${item.height||'?'} · seed ${item.seed||'?'}`;
      meta.appendChild(span);
      const actions=document.createElement('div');
      actions.className='gallery-actions';
      actions.appendChild(makeButton('保存图片','',()=>saveImageBlob(item.blob,item.seed?`nai-${item.seed}.png`:`nai-${item.id}.png`)));
      actions.appendChild(makeButton('水印版','',()=>saveWatermarkedBlob(item.blob,item.seed?`nai-${item.seed}-watermarked.png`:`nai-${item.id}-watermarked.png`).catch(e=>showToast(e?.message||'水印版生成失败'))));
      actions.appendChild(makeButton('载入','',()=>applyGalleryMeta(item)));
      actions.appendChild(makeButton('删除','danger',()=>requestDeleteConfirmation({
        title:'删除这张图片？',
        message:'这张图片会从当前设备的图库中删除。',
        confirmText:'确认删除',
        action:async()=>{await deleteGalleryItem(item.id);showToast('图片已删除');}
      })));
      meta.appendChild(actions);
      card.appendChild(meta);
      fragment.appendChild(card);
    }
    els.galleryGrid.replaceChildren(fragment);
  }catch(e){
    console.warn(e);
    showToast('图库读取失败');
  }
}
const ZIP_CRC_TABLE=(()=>{
  const table=new Uint32Array(256);
  for(let n=0;n<256;n++){
    let c=n;
    for(let k=0;k<8;k++) c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);
    table[n]=c>>>0;
  }
  return table;
})();
function zipCrcUpdate(crc,bytes){
  let c=crc>>>0;
  for(let i=0;i<bytes.length;i++) c=ZIP_CRC_TABLE[(c^bytes[i])&0xff]^(c>>>8);
  return c>>>0;
}
function zipU16(value){
  const out=new Uint8Array(2);
  new DataView(out.buffer).setUint16(0,value&0xffff,true);
  return out;
}
function zipU32(value){
  const out=new Uint8Array(4);
  new DataView(out.buffer).setUint32(0,value>>>0,true);
  return out;
}
function zipJoin(parts){
  let size=0;
  for(const part of parts) size+=part.length;
  const out=new Uint8Array(size);
  let offset=0;
  for(const part of parts){out.set(part,offset);offset+=part.length;}
  return out;
}
function zipDosDateTime(value){
  const d=value instanceof Date?value:new Date(value||Date.now());
  const year=Math.max(1980,d.getFullYear());
  const date=((year-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  const time=(d.getHours()<<11)|(d.getMinutes()<<5)|Math.floor(d.getSeconds()/2);
  return {date:date&0xffff,time:time&0xffff};
}
function zipLocalHeader(nameBytes,stamp){
  return zipJoin([
    zipU32(0x04034b50),zipU16(20),zipU16(0x0808),zipU16(0),
    zipU16(stamp.time),zipU16(stamp.date),zipU32(0),zipU32(0),zipU32(0),
    zipU16(nameBytes.length),zipU16(0),nameBytes
  ]);
}
function zipDataDescriptor(crc,size){
  return zipJoin([zipU32(0x08074b50),zipU32(crc),zipU32(size),zipU32(size)]);
}
function zipCentralHeader(entry){
  return zipJoin([
    zipU32(0x02014b50),zipU16(20),zipU16(20),zipU16(0x0808),zipU16(0),
    zipU16(entry.stamp.time),zipU16(entry.stamp.date),zipU32(entry.crc),
    zipU32(entry.size),zipU32(entry.size),zipU16(entry.nameBytes.length),
    zipU16(0),zipU16(0),zipU16(0),zipU16(0),zipU32(0),zipU32(entry.offset),
    entry.nameBytes
  ]);
}
function zipEndOfCentralDirectory(count,centralSize,centralOffset){
  return zipJoin([
    zipU32(0x06054b50),zipU16(0),zipU16(0),zipU16(count),zipU16(count),
    zipU32(centralSize),zipU32(centralOffset),zipU16(0)
  ]);
}
async function streamStoredZipEntry({name,blob,createdAt,onChunk,offset}){
  const enc=new TextEncoder();
  const nameBytes=enc.encode(name);
  const stamp=zipDosDateTime(createdAt);
  const local=zipLocalHeader(nameBytes,stamp);
  await onChunk(local);

  let crc=0xffffffff;
  let size=0;
  if(typeof blob.stream==='function'){
    const reader=blob.stream().getReader();
    try{
      while(true){
        const part=await reader.read();
        if(part.done) break;
        const bytes=part.value instanceof Uint8Array?part.value:new Uint8Array(part.value);
        if(!bytes.length) continue;
        crc=zipCrcUpdate(crc,bytes);
        size+=bytes.length;
        await onChunk(bytes);
      }
    }finally{
      reader.releaseLock?.();
    }
  }else{
    const bytes=new Uint8Array(await blob.arrayBuffer());
    crc=zipCrcUpdate(crc,bytes);
    size=bytes.length;
    await onChunk(bytes);
  }
  crc=(crc^0xffffffff)>>>0;
  const descriptor=zipDataDescriptor(crc,size);
  await onChunk(descriptor);
  return {
    nameBytes,stamp,crc,size,offset,
    written:local.length+size+descriptor.length
  };
}

function setGalleryExportProgress(value,text){
  const pct=Math.max(0,Math.min(100,Math.round(Number(value)||0)));
  if(els.galleryExportProgressBar) els.galleryExportProgressBar.value=pct;
  if(els.galleryExportProgressPercent) els.galleryExportProgressPercent.textContent=`${pct}%`;
  if(els.galleryExportProgressText) els.galleryExportProgressText.textContent=text||'';
}
function resetPreparedGalleryZip(){
  preparedGalleryZip=null;
  if(els.downloadGalleryZipBtn) els.downloadGalleryZipBtn.disabled=true;
}
async function buildPreparedGalleryZipBlob(exportId,chunkCount){
  const db=await openDb();
  try{
    const parts=[];
    for(let i=0;i<chunkCount;i++){
      const part=await new Promise((resolve,reject)=>{
        const tx=db.transaction('exportChunks','readonly');
        const req=tx.objectStore('exportChunks').get(`${exportId}:${i}`);
        req.onsuccess=()=>resolve(req.result?.blob||null);
        req.onerror=()=>reject(req.error);
      });
      if(!part) throw new Error(`ZIP 临时块缺失：${i+1}/${chunkCount}`);
      parts.push(part);
      if(i%64===0) await new Promise(r=>setTimeout(r,0));
    }
    return new Blob(parts,{type:'application/zip'});
  }finally{
    db.close();
  }
}
async function clearGalleryExportChunks(){
  const db=await openDb();
  try{
    await new Promise((resolve,reject)=>{
      const tx=db.transaction('exportChunks','readwrite');
      tx.objectStore('exportChunks').clear();
      tx.oncomplete=resolve;
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error||new Error('临时 ZIP 清理失败'));
    });
  }finally{
    db.close();
  }
}
async function exportGalleryZip(){
  const btn=els.exportGalleryZipBtn;
  if(!btn) return;
  if(!zipWorkerReady){
    showToast('下载服务还在准备，请重新打开网页后再试');
    initZipWorker().catch(()=>{});
    return;
  }

  resetPreparedGalleryZip();
  setGalleryExportProgress(0,'正在准备图库…');

  const originalLabel=btn.textContent;
  btn.disabled=true;
  btn.textContent='正在打包…';
  let db=null;
  let jobStarted=false;
  let exportId='';

  try{
    await clearGalleryExportChunks();
    db=await openDb();

    const keys=await new Promise((resolve,reject)=>{
      const tx=db.transaction('history','readonly');
      const req=tx.objectStore('history').getAllKeys();
      req.onsuccess=()=>resolve(req.result||[]);
      req.onerror=()=>reject(req.error);
    });
    if(!keys.length){
      setGalleryExportProgress(0,'图库还是空的');
      showToast('图库还是空的');
      return;
    }
    keys.sort((a,b)=>Number(b)-Number(a));

    const pad=(n)=>String(n).padStart(2,'0');
    const now=new Date();
    const day=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
    const filename=`isolde-nai-gallery-${day}.zip`;
    exportId=uid('zip');

    const writeJob=(patch)=>new Promise((resolve,reject)=>{
      const tx=db.transaction('exportChunks','readwrite');
      tx.objectStore('exportChunks').put({
        key:`${exportId}:job`,
        exportId,
        kind:'job',
        filename,
        createdAt:Date.now(),
        ...patch
      });
      tx.oncomplete=resolve;
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error||new Error('ZIP 状态写入失败'));
    });

    await writeJob({status:'building',chunkCount:0,totalBytes:0});
    jobStarted=true;

    const readRecord=(key)=>new Promise((resolve,reject)=>{
      const tx=db.transaction('history','readonly');
      const req=tx.objectStore('history').get(key);
      req.onsuccess=()=>resolve(req.result||null);
      req.onerror=()=>reject(req.error);
    });

    let chunkIndex=0;
    let totalBytes=0;
    let writeChain=Promise.resolve();
    const storeZipChunk=async(data)=>{
      if(!data?.length) return;
      const index=chunkIndex++;
      totalBytes+=data.length;
      const blob=new Blob([data],{type:'application/octet-stream'});
      writeChain=writeChain.then(()=>new Promise((resolve,reject)=>{
        const tx=db.transaction('exportChunks','readwrite');
        tx.objectStore('exportChunks').put({
          key:`${exportId}:${index}`,
          exportId,
          kind:'chunk',
          index,
          createdAt:Date.now(),
          blob
        });
        tx.oncomplete=resolve;
        tx.onerror=()=>reject(tx.error);
        tx.onabort=()=>reject(tx.error||new Error('ZIP 临时块写入失败'));
      }));
      await writeChain;
    };

    const centralEntries=[];
    const manifestItems=[];
    let zipOffset=0;
    const used=new Map();
    const safe=(value)=>String(value||'').replace(/[\\/:*?"<>|]+/g,'-').replace(/\s+/g,'_').slice(0,60);
    let packed=0;

    for(let i=0;i<keys.length;i++){
      const item=await readRecord(keys[i]);
      if(!item?.blob) continue;

      const d=new Date(item.createdAt||Date.now());
      const stamp=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}`;
      const seed=safe(item.seed||'noseed');
      const preset=safe(item.presetName||'nai');
      const base=`${stamp}_${preset}_seed-${seed}`;
      const duplicateCount=used.get(base)||0;
      used.set(base,duplicateCount+1);
      const name=`${base}${duplicateCount?`_${duplicateCount+1}`:''}.png`;
      const {blob:_blob,id:_id,...meta}=item;
      const sourcePreset=presets.find(p=>p.id===item.presetId)||null;
      const presetSnapshot=sourcePreset?{
        name:sourcePreset.name||'',
        artist:sourcePreset.artist||'',
        positive:sourcePreset.positive||'',
        negative:sourcePreset.negative||''
      }:null;
      manifestItems.push({fileName:name,meta:{...meta,presetSnapshot}});

      const pngBlob=item.blob?.type==='image/png' ? item.blob : await encodePng(item.blob);
      const zipEntry=await streamStoredZipEntry({
        name,
        blob:pngBlob,
        createdAt:item.createdAt||Date.now(),
        onChunk:storeZipChunk,
        offset:zipOffset
      });
      centralEntries.push(zipEntry);
      zipOffset+=zipEntry.written;

      packed++;
      const pct=Math.min(98,Math.round(((i+1)/keys.length)*98));
      setGalleryExportProgress(pct,`正在打包 ${i+1} / ${keys.length}`);
      if(i%3===0) await new Promise(r=>setTimeout(r,0));
    }
    setGalleryExportProgress(99,'正在整理 ZIP…');
    const manifestBlob=new Blob([JSON.stringify({
      kind:'isolde-nai-gallery-backup',
      version:1,
      exportedAt:Date.now(),
      items:manifestItems
    })],{type:'application/json'});
    const manifestEntry=await streamStoredZipEntry({
      name:'isolde-gallery-manifest.json',
      blob:manifestBlob,
      createdAt:Date.now(),
      onChunk:storeZipChunk,
      offset:zipOffset
    });
    centralEntries.push(manifestEntry);
    zipOffset+=manifestEntry.written;

    const centralOffset=zipOffset;
    let centralSize=0;
    for(const entry of centralEntries){
      const header=zipCentralHeader(entry);
      centralSize+=header.length;
      zipOffset+=header.length;
      await storeZipChunk(header);
    }
    const eocd=zipEndOfCentralDirectory(centralEntries.length,centralSize,centralOffset);
    await storeZipChunk(eocd);
    await writeChain;

    await writeJob({status:'done',chunkCount:chunkIndex,totalBytes,packed,finishedAt:Date.now()});

    setGalleryExportProgress(99,'正在准备下载文件…');
    const preparedBlob=await buildPreparedGalleryZipBlob(exportId,chunkIndex);
    preparedGalleryZip={blob:preparedBlob,filename,packed,exportId};

    if(els.downloadGalleryZipBtn) els.downloadGalleryZipBtn.disabled=false;
    setGalleryExportProgress(100,`打包完成 · ${packed} 张图片`);
    showToast('图库 ZIP 已准备好');
    jobStarted=false;
  }catch(e){
    console.error(e);
    resetPreparedGalleryZip();
    setGalleryExportProgress(0,'打包失败');
    if(db&&jobStarted&&exportId){
      try{
        const tx=db.transaction('exportChunks','readwrite');
        tx.objectStore('exportChunks').put({
          key:`${exportId}:job`,
          exportId,
          kind:'job',
          status:'error',
          message:e?.message||String(e),
          createdAt:Date.now(),
          finishedAt:Date.now()
        });
      }catch{}
    }
    showToast((e?.message||String(e)).slice(0,180));
  }finally{
    if(db) db.close();
    btn.disabled=false;
    btn.textContent=originalLabel;
  }
}
async function downloadPreparedGalleryZip(){
  if(!preparedGalleryZip?.blob){
    showToast('先完成图库打包');
    return;
  }
  const btn=els.downloadGalleryZipBtn;
  const ready=preparedGalleryZip;
  if(btn) btn.disabled=true;
  try{
    const saved=await saveBlob(ready.blob,ready.filename);
    if(saved){
      setGalleryExportProgress(100,'文件已交给系统保存');
      preparedGalleryZip=null;
      clearGalleryExportChunks().catch(()=>{});
    }else{
      if(btn) btn.disabled=false;
      setGalleryExportProgress(100,`打包完成 · ${ready.packed} 张图片`);
    }
  }catch(e){
    console.error(e);
    if(btn) btn.disabled=false;
    showToast((e?.message||'ZIP 保存失败').slice(0,180));
  }
}

async function clearGallery(){
  const items=await getGallery();
  if(!items.length){showToast('图库已经是空的');return;}
  requestDeleteConfirmation({
    title:`清空图库里的 ${items.length} 张图片？`,
    message:'这会永久删除当前设备图库里的全部图片，无法撤销。请确认你确实要清空整个图库。',
    confirmText:`清空 ${items.length} 张`,
    action:async()=>{
      const db=await openDb();
      await new Promise((resolve,reject)=>{const tx=db.transaction('history','readwrite');tx.objectStore('history').clear();tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error('图库清空失败'));});
      db.close();galleryBatchMode=false;selectedGalleryIds.clear();await renderGallery();showToast('图库已清空');
    }
  });
}

syncThemeImmediately();
verifySystemThemeAfterResume();

els.themeToggle?.addEventListener('click',()=>{
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  saveThemeOverride(next);
  clearTimeout(themeProbeTimer);
  themeProbeTimer=null;
  applyTheme(next);
  showToast('已临时切换，下次 07:00 / 19:00 自动恢复');
});

if (themeMedia?.addEventListener) themeMedia.addEventListener('change',handleSystemThemeChange);
else if (themeMedia?.addListener) themeMedia.addListener(handleSystemThemeChange);

window.addEventListener('pageshow',verifySystemThemeAfterResume);
window.addEventListener('focus',verifySystemThemeAfterResume);
document.addEventListener('visibilitychange',()=>{
  if (!document.hidden) verifySystemThemeAfterResume();
});

setInterval(()=>{
  if (document.hidden) return;
  const saved=readThemeOverride();
  if (!saved) {
    const current=systemTheme();
    if (document.documentElement.dataset.theme !== current) applyTheme(current);
    return;
  }
  if (systemTheme() !== saved.systemAtOverride && !themeProbeTimer) {
    verifySystemThemeAfterResume();
  }
},2000);

els.tabs.forEach(b=>b.addEventListener('click',()=>goView(b.dataset.view)));
els.presetSelect.addEventListener('change',()=>selectPromptPreset(els.presetSelect.value));
els.scenePrompt.addEventListener('input',updateAssembly);
els.extraNegative.addEventListener('input',updateAssembly);
els.ucPresetMode?.addEventListener('change',()=>{updateUcPresetUi();updateAssembly();});
els.transparentBg?.addEventListener('change',updateAssembly);
els.datasetMode?.addEventListener('change',updateAssembly);
els.complexityMode?.addEventListener('change',updateAssembly);
els.qualityTags.addEventListener('input',updateAssembly);
els.qualityPosition.addEventListener('change',updateAssembly);
els.officialQualityStandardBtn?.addEventListener('click',()=>applyOfficialQualityPreset('standard'));
els.officialQualityLightBtn?.addEventListener('click',()=>applyOfficialQualityPreset('light'));
els.randomizePromptBtn?.addEventListener('click',previewActualPrompt);
els.aspect.addEventListener('change',()=>setAspect(els.aspect.value));
for(const id of ['sampler','steps','cfg']) els[id].addEventListener('change',saveSettings);
els.guidanceRescale?.addEventListener('input',()=>{updateGuidanceRescaleUi();});
els.guidanceRescale?.addEventListener('change',saveSettings);
els.model.addEventListener('change',()=>{updateReferenceModelHint();updateGuidanceRescaleUi();updateUcPresetUi();updateTransparentBgUi();updatePromptHelperUi();applyMediumEffortConstraints();updateAssembly();});
for(const id of ['width','height']) els[id].addEventListener('change',()=>{
  if (els.aspect.value !== 'custom') els.aspect.value=aspectFor(Number(els.width.value),Number(els.height.value));
  updateCustomSizeUi();
  saveSettings();
});
els.seed.addEventListener('change',saveSettings);
els.clearWorkbenchBtn.addEventListener('click',()=>{els.scenePrompt.value='';els.extraNegative.value='';updateAssembly();els.scenePrompt.focus();});
els.randomSeedBtn.addEventListener('click',()=>{els.seed.value=randomSeed();saveSettings();});
els.jumpAnchorsBtn.addEventListener('click',()=>goView('anchors'));
els.quickWordsBtn?.addEventListener('pointerdown',rememberSceneInsertSelection);
els.quickWordsBtn?.addEventListener('click',(event)=>{event.stopPropagation();toggleQuickWordsMenu();});
els.quickWordsMenu?.addEventListener('pointerdown',(event)=>event.stopPropagation());
els.quickWordsMenu?.addEventListener('click',(event)=>event.stopPropagation());
els.quickWordForm?.addEventListener('submit',saveQuickWord);
els.cancelQuickWordEditBtn?.addEventListener('click',()=>resetQuickWordEditor());
els.quickWordFormCategorySelect?.addEventListener('change',()=>{
  quickWordsActiveCategory=els.quickWordFormCategorySelect.value;
  renderQuickWordList();
  renderQuickWordsMenu();
});
els.addQuickWordCategoryBtn?.addEventListener('click',()=>{
  const opening=els.newQuickWordCategoryForm?.classList.contains('hidden');
  els.quickWordCategoryList?.classList.add('hidden');
  els.newQuickWordCategoryForm?.classList.toggle('hidden',!opening);
  if(opening){
    els.newQuickWordCategoryName.value='';
    requestAnimationFrame(()=>els.newQuickWordCategoryName.focus());
  }
});
els.manageQuickWordCategoriesBtn?.addEventListener('click',()=>{
  const opening=els.quickWordCategoryList?.classList.contains('hidden');
  els.newQuickWordCategoryForm?.classList.add('hidden');
  renderQuickWordCategoryManager();
  els.quickWordCategoryList?.classList.toggle('hidden',!opening);
});
els.newQuickWordCategoryForm?.addEventListener('submit',saveNewQuickWordCategory);
els.promptChunksBtn?.addEventListener('pointerdown',rememberSceneInsertSelection);
els.promptChunksBtn?.addEventListener('click',openPromptChunksManager);
els.promptChunkForm?.addEventListener('submit',savePromptChunk);
els.cancelPromptChunkEditBtn?.addEventListener('click',resetPromptChunkEditor);
els.insertAnchorPromptsBtn?.addEventListener('pointerdown',rememberSceneInsertSelection);
els.insertAnchorPromptsBtn?.addEventListener('click',(event)=>{event.stopPropagation();els.quickWordsMenu?.classList.add('hidden');renderInsertAnchorMenu();});
els.insertAnchorMenu?.addEventListener('pointerdown',(event)=>event.stopPropagation());
document.addEventListener('click',(event)=>{
  const target=event.target;
  if(!els.insertAnchorMenu?.contains(target)&&!els.insertAnchorPromptsBtn?.contains(target))els.insertAnchorMenu?.classList.add('hidden');
  if(!els.quickWordsMenu?.contains(target)&&!els.quickWordsBtn?.contains(target))els.quickWordsMenu?.classList.add('hidden');
});
document.addEventListener('keydown',(event)=>{if(event.key==='Escape'){els.insertAnchorMenu?.classList.add('hidden');els.quickWordsMenu?.classList.add('hidden');}});
els.generateBtn.addEventListener('click',()=>generate());
els.deleteResultBtn?.addEventListener('click',()=>{
  if(!currentResultBlob)return;
  const linked=currentResultGalleryId!==null&&currentResultGalleryId!==undefined&&currentResultGalleryId!=='';
  requestDeleteConfirmation({
    title:'删除这张图片？',
    message:linked?'这张图片会同时从工作台和图库中删除。':'这张图片会从工作台移除。',
    confirmText:'确认删除',
    action:deleteCurrentWorkbenchResult
  });
});
els.saveLink?.addEventListener('click',async()=>{
  if(!currentResultBlob){showToast('还没有可保存的图片');return;}
  const name=els.saveLink.dataset.filename || (currentSeed ? `nai-${currentSeed}.png` : `nai-${Date.now()}.png`);
  try{
    const saved=await saveImageBlob(currentResultBlob,name);
    if(saved!==false)showToast('图片已保存');
  }
  catch(e){console.error(e);showToast(e?.message||'原图保存失败');}
});
els.saveWatermarkedBtn?.addEventListener('click',async()=>{
  if(!currentResultBlob){showToast('还没有可保存的图片');return;}
  if(!currentWatermarkAsset?.blob){showToast('先在设置里上传水印');return;}
  const old=els.saveWatermarkedBtn.textContent;
  els.saveWatermarkedBtn.disabled=true;
  els.saveWatermarkedBtn.textContent='加水印中…';
  try{
    const saved=await saveWatermarkedBlob(currentResultBlob,currentSeed?`nai-${currentSeed}-watermarked.png`:`nai-${Date.now()}-watermarked.png`);
    if(saved!==false)showToast('水印版已保存');
  }
  catch(e){showToast(e?.message||'水印版生成失败');}
  finally{els.saveWatermarkedBtn.disabled=false;els.saveWatermarkedBtn.textContent=old;}
});
els.regenBtn.addEventListener('click',()=>{
  const seed = currentSeed || els.seed.value.trim();
  if(!seed){ showToast('当前没有固定 Seed'); return; }
  generate({forceSeed:seed});
});
els.newSeedBtn.addEventListener('click',()=>{els.seed.value=randomSeed();generate({forceSeed:els.seed.value});});

els.inspectNaiBtn?.addEventListener('click',()=>{resetNaiInspector();els.naiInspectDialog.showModal();});
els.chooseNaiInspectBtn?.addEventListener('click',()=>els.naiInspectFile?.click());
els.replaceNaiInspectBtn?.addEventListener('click',()=>els.naiInspectFile?.click());
els.naiInspectFile?.addEventListener('change',async()=>{
  const file=els.naiInspectFile.files?.[0];if(!file)return;const old=els.chooseNaiInspectBtn.textContent;els.chooseNaiInspectBtn.disabled=true;els.chooseNaiInspectBtn.textContent='解析中…';
  try{await handleNaiInspectFile(file);}catch(e){console.error(e);showToast((e?.message||'图片解析失败').slice(0,180));}finally{els.chooseNaiInspectBtn.disabled=false;els.chooseNaiInspectBtn.textContent=old;}
});
els.addInspectedPresetBtn?.addEventListener('click',()=>addInspectedPreset());
els.addPresetBtn.addEventListener('click',()=>openPresetEditor());
els.choosePresetCoverBtn?.addEventListener('click',()=>openPresetCoverPicker().catch(e=>{console.error(e);showToast('封面图库读取失败');}));
els.presetCoverPickerDialog?.addEventListener('close',cleanupPresetCoverPickerPreviews);
els.uploadPresetCoverBtn?.addEventListener('click',()=>els.presetCoverFile?.click());
els.presetCoverFile?.addEventListener('change',()=>{
  const file=els.presetCoverFile.files?.[0];
  if(!file)return;
  if(!String(file.type||'').startsWith('image/')){
    showToast('请选择图片作为封面');
    els.presetCoverFile.value='';
    return;
  }
  presetCoverChange={mode:'set',blob:file};
  setPresetCoverPreview(file);
  els.presetCoverFile.value='';
});
els.removePresetCoverBtn?.addEventListener('click',()=>{
  presetCoverChange={mode:'remove',blob:null};
  setPresetCoverPreview(null);
});
els.sortPresetsBtn?.addEventListener('click',()=>enterSortMode('presets'));
els.batchPresetTagsBtn?.addEventListener('click',openPresetTagManager);
els.selectAllPresetsBtn?.addEventListener('click',async()=>{
  if(!presetBatchMode)return;
  const allSelected=presetVisibleIds.length>0&&presetVisibleIds.every(id=>selectedPresetIds.has(id));
  if(allSelected)presetVisibleIds.forEach(id=>selectedPresetIds.delete(id));
  else presetVisibleIds.forEach(id=>selectedPresetIds.add(id));
  await renderPresetLibrary();
});
els.batchDeletePresetsBtn?.addEventListener('click',()=>{
  if(!presetBatchMode){
    selectedPresetIds.clear();
    setPresetBatchMode(true);
    void renderPresetLibrary();
    return;
  }
  if(!selectedPresetIds.size){
    setPresetBatchMode(false);
    void renderPresetLibrary();
    return;
  }
  if(selectedPresetIds.size>=presets.length){
    showToast('至少保留一个预设');
    return;
  }
  const count=selectedPresetIds.size;
  requestDeleteConfirmation({
    title:`删除已选的 ${count} 个预设？`,
    message:'这些预设会从当前设备删除，预设封面也会一起移除；图库里的图片不会受影响。',
    confirmText:`删除 ${count} 个`,
    action:deleteSelectedPresets
  });
});
els.addPresetTagsBatchBtn?.addEventListener('click',()=>applyBatchPresetTags('add'));
els.removePresetTagsBatchBtn?.addEventListener('click',()=>applyBatchPresetTags('remove'));
els.selectAllPresetTagsBtn?.addEventListener('click',()=>{selectedPresetTagIds=new Set(presets.map(p=>p.id));renderPresetTagBatchList();});
els.clearPresetTagSelectionBtn?.addEventListener('click',()=>{selectedPresetTagIds.clear();renderPresetTagBatchList();});
els.defaultPromptBtn?.addEventListener('click',openDefaultPromptEditor);
els.saveDefaultPromptBtn?.addEventListener('click',saveDefaultPromptEditor);
els.savePresetBtn.addEventListener('click',async()=>{
  const name=els.presetName.value.trim();if(!name){els.presetName.focus();return;}
  try{
    const id=els.presetId.value||uid('preset');
    if(presetCoverChange.mode==='set'&&presetCoverChange.blob){
      const coverBlob=await compressPresetCover(presetCoverChange.blob);
      await putLocalAsset(presetCoverAssetKey(id),coverBlob,{name:name+'-cover.jpg',type:'image/jpeg'});
    }else if(presetCoverChange.mode==='remove'){
      await removeLocalAsset(presetCoverAssetKey(id)).catch(()=>{});
    }
    const item={id,name,tags:normalizePresetTags(els.presetTags.value),artist:els.presetArtist.value.trim(),positive:els.presetPositive.value.trim(),negative:els.presetNegative.value.trim(),generation:presetGenerationFromEditor(),updatedAt:Date.now()};
    const idx=presets.findIndex(p=>p.id===id);if(idx>=0)presets[idx]={...presets[idx],...item};else presets.unshift(item);
    saveJson(PRESETS_KEY,presets);settings.presetId=id;els.presetDialog.close();
    presetCoverChange={mode:'keep',blob:null};
    renderPresetSelect();selectPromptPreset(id);renderPresetLibrary();showToast('预设已保存');
  }catch(e){console.error(e);showToast('预设保存失败');}
});
els.addAnchorBtn.addEventListener('click',()=>openAnchorEditor());
els.sortAnchorsBtn?.addEventListener('click',()=>enterSortMode('anchors'));
els.addOutfitBtn?.addEventListener('click',openOutfitCreator);
els.saveOutfitBtn?.addEventListener('click',saveSharedOutfit);
els.saveAnchorBtn.addEventListener('click',()=>{
  const name=els.anchorName.value.trim();if(!name){els.anchorName.focus();return;}
  try{
    const id=els.anchorId.value||uid('anchor');
    const item={id,name,prompt:els.anchorPrompt.value.trim(),negative:els.anchorNegative.value.trim(),updatedAt:Date.now()};
    const idx=anchors.findIndex(a=>a.id===id);if(idx>=0)anchors[idx]={...anchors[idx],...item};else anchors.unshift(item);
    saveJson(ANCHORS_KEY,anchors);els.anchorDialog.close();
    renderAnchors();updateAssembly();showToast('角色锚点已保存');
  }catch(e){console.error(e);showToast('角色保存失败');}
});
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.close)?.close()));

els.apiPresetSelect?.addEventListener('change',()=>{
  const id=els.apiPresetSelect.value;
  if(id) applyApiPreset(id);
  else {
    if(els.renameApiPresetBtn) els.renameApiPresetBtn.disabled=true;
    if(els.deleteApiPresetBtn) els.deleteApiPresetBtn.disabled=true;
  }
});
els.renameApiPresetBtn?.addEventListener('click',openRenameApiPreset);
els.renameApiPresetForm?.addEventListener('submit',saveRenamedApiPreset);
els.deleteApiPresetBtn?.addEventListener('click',deleteCurrentApiPreset);
els.apiFormat.addEventListener('change',()=>{updateEndpointUi();saveSettings();});
els.toggleKeyBtn.addEventListener('click',()=>{const hidden=els.apiKey.type==='password';els.apiKey.type=hidden?'text':'password';els.toggleKeyBtn.textContent=hidden?'隐藏':'显示';});
let tokenSaveTimer=null;
els.apiKey.addEventListener('input',()=>{
  clearTimeout(tokenSaveTimer);
  tokenSaveTimer=setTimeout(persistTokenIfRemembered,250);
});
els.apiKey.addEventListener('change',persistTokenIfRemembered);
els.rememberKey.addEventListener('change',()=>{
  if(els.rememberKey.checked) persistTokenIfRemembered();
  else clearSavedToken();
  saveSettings();
});
els.testBtn.addEventListener('click',testConnection);
els.saveSettingsBtn.addEventListener('click',()=>{
  try{rehydrateConnectionFields();normalizedEndpoint(els.apiFormat.value,els.endpoint.value);const key=els.apiKey.value.trim()||loadSavedToken();if(!key)throw new Error('Token 还是空的');if(!els.apiKey.value.trim())els.apiKey.value=key;persistTokenIfRemembered();saveSettings();const preset=saveCurrentApiPreset();els.settingsStatus.className='settings-status ok';els.settingsStatus.textContent=`设置已保存 · ${apiPresetLabel(preset)}`;setConnectionState('ready',isOfficialBase(els.endpoint.value)?'NAI 官网 · Token 已保存':'接口设置已保存');showToast('接口设置与 API 预设已保存');}
  catch(e){els.settingsStatus.className='settings-status bad';els.settingsStatus.textContent=e.message;}
});
els.galleryPresetFilter?.addEventListener('change',async()=>{
  galleryPresetFilter=els.galleryPresetFilter.value||'';
  galleryPage=1;
  setGalleryBatchMode(false);
  await renderGallery();
});
els.galleryPagedModeBtn?.addEventListener('click',()=>setGalleryBrowseMode('paged'));
els.galleryContinuousModeBtn?.addEventListener('click',()=>setGalleryBrowseMode('continuous'));
els.importGalleryBtn?.addEventListener('click',()=>els.importGalleryFile?.click());
els.importGalleryFile?.addEventListener('change',()=>importGalleryFiles(els.importGalleryFile.files));
els.selectAllGalleryBtn?.addEventListener('click',async()=>{
  if(!galleryBatchMode)return;
  try{
    const allSelected=galleryFilteredIds.length>0
      && galleryFilteredIds.every(id=>selectedGalleryIds.has(id));
    if(allSelected){
      galleryFilteredIds.forEach(id=>selectedGalleryIds.delete(id));
    }else{
      galleryFilteredIds.forEach(id=>selectedGalleryIds.add(id));
    }
    await renderGallery();
  }catch(e){
    console.error(e);
    showToast((e?.message||'切换全选失败').slice(0,160));
  }
});
els.batchDeleteGalleryBtn?.addEventListener('click',()=>{
  if(!galleryBatchMode){
    selectedGalleryIds.clear();
    setGalleryBatchMode(true);
    return;
  }
  if(!selectedGalleryIds.size){
    setGalleryBatchMode(false);return;
  }
  const count=selectedGalleryIds.size;
  requestDeleteConfirmation({
    title:`删除已选的 ${count} 张图片？`,
    message:'这些图片会从当前设备的图库中删除。',
    confirmText:`删除 ${count} 张`,
    action:deleteSelectedGalleryItems
  });
});
els.clearGalleryBtn.addEventListener('click',clearGallery);
els.cancelDeleteBtn?.addEventListener('click',()=>{if(!els.confirmDeleteBtn.disabled){pendingDeleteAction=null;els.deleteConfirmDialog.close();}});
els.confirmDeleteBtn?.addEventListener('click',async()=>{
  if(!pendingDeleteAction)return;
  const action=pendingDeleteAction;
  els.confirmDeleteBtn.disabled=true;els.cancelDeleteBtn.disabled=true;
  try{await action();pendingDeleteAction=null;els.deleteConfirmDialog.close();}
  catch(e){console.error(e);els.confirmDeleteBtn.disabled=false;els.cancelDeleteBtn.disabled=false;showToast((e?.message||'删除失败').slice(0,160));}
});
els.deleteConfirmDialog?.addEventListener('cancel',(event)=>{event.preventDefault();if(!els.confirmDeleteBtn.disabled){pendingDeleteAction=null;els.deleteConfirmDialog.close();}});

els.exportGalleryZipBtn?.addEventListener('click',exportGalleryZip);
els.downloadGalleryZipBtn?.addEventListener('click',downloadPreparedGalleryZip);
els.exportConfigBtn?.addEventListener('click',exportPortableConfig);
els.importConfigBtn?.addEventListener('click',()=>els.importConfigFile?.click());
els.importConfigFile?.addEventListener('change',()=>importPortableConfig(els.importConfigFile.files?.[0]));
els.uploadWatermarkBtn?.addEventListener('click',()=>els.watermarkFile?.click());
els.watermarkFile?.addEventListener('change',async()=>{
  const file=els.watermarkFile.files?.[0];
  if(!file)return;
  const allowed=new Set(['image/png','image/jpeg','image/webp','image/svg+xml']);
  if(!allowed.has(file.type)){showToast('请选择 PNG、JPG、WebP 或 SVG 水印');els.watermarkFile.value='';return;}
  if(file.size>10*1024*1024){showToast('水印文件请控制在 10MB 以内');els.watermarkFile.value='';return;}
  try{
    const transparency=await inspectWatermarkTransparency(file);
    if(transparency===true){
      await commitWatermarkUpload(file);
      return;
    }
    const uncertain=transparency===null;
    requestDeleteConfirmation({
      title:uncertain?'无法确认透明背景':'这张水印不是透明底',
      message:uncertain
        ? '没有成功读取这张图片的透明信息。仍然上传的话，水印可能会遮住原图。'
        : '这张图片没有检测到透明区域，作为水印可能会遮住原图。仍然上传吗？',
      confirmText:'仍然上传',
      action:async()=>{await commitWatermarkUpload(file);}
    });
  }catch(e){
    console.error(e);
    showToast('水印保存失败');
  }finally{
    els.watermarkFile.value='';
  }
});
els.watermarkPresetSelect?.addEventListener('change',async()=>{
  settings.watermarkAssetKey=els.watermarkPresetSelect.value||'';
  saveJson(SETTINGS_KEY,settings);
  await refreshWatermarkUi();
});
els.renameWatermarkBtn?.addEventListener('click',openRenameWatermark);
els.renameWatermarkForm?.addEventListener('submit',saveRenamedWatermark);
els.removeWatermarkBtn?.addEventListener('click',async()=>{
  try{
    await deleteWatermarkAsset();
    await refreshWatermarkUi();
    saveSettings();
    showToast('当前水印已删除');
  }catch(e){
    console.error(e);
    showToast('删除水印失败');
  }
});
els.uploadReferenceBtn?.addEventListener('click',()=>els.referenceFile?.click());
els.referenceFile?.addEventListener('change',async()=>{
  const file=els.referenceFile.files?.[0];
  if(!file)return;
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)){showToast('Reference 请选择 PNG、JPG 或 WebP');els.referenceFile.value='';return;}
  if(file.size>10*1024*1024){showToast('Reference 请控制在 10MB 以内');els.referenceFile.value='';return;}
  try{
    await putLocalAsset('reference',file);
    await refreshReferenceUi();
    els.referenceEnabled.checked=true;
    els.vibeEnabled.checked=false;
    saveSettings();
    showToast('Reference 已添加');
  }catch(e){console.error(e);showToast('Reference 保存失败');}
  finally{els.referenceFile.value='';}
});
els.removeReferenceBtn?.addEventListener('click',async()=>{
  try{
    await removeLocalAsset('reference');
    els.referenceEnabled.checked=false;
    await refreshReferenceUi();
    saveSettings();
    showToast('Reference 已移除');
  }catch(e){console.error(e);showToast('Reference 移除失败');}
});
els.uploadVibeBtn?.addEventListener('click',()=>els.vibeFile?.click());
els.vibeFile?.addEventListener('change',async()=>{
  const files=[...(els.vibeFile.files||[])];
  if(!files.length)return;
  try{
    const documents=files.filter(file=>/\.(json|naiv4vibe|naiv4vibebundle)$/i.test(String(file.name||'')));
    const images=files.filter(file=>['image/png','image/jpeg','image/webp'].includes(file.type)||/\.(png|jpe?g|webp)$/i.test(String(file.name||'')));
    const unsupported=files.length-documents.length-images.length;
    if(unsupported)showToast('有文件未识别，仅支持 PNG、JPG、WebP、JSON、.naiv4vibe、.naiv4vibeBundle');

    for(const file of images){
      if(file.size>10*1024*1024){showToast(`${file.name} 超过 10MB，已跳过`);continue;}
    }
    const validImages=images.filter(file=>file.size<=10*1024*1024);
    if(validImages.length){
      const added=await appendVibeAssets(validImages.map(file=>({
        name:file.name||'Vibe',
        fileName:file.name||'Vibe',
        type:file.type,
        blob:file,
        previewBlob:file,
        strength:.6,
        information:.7,
        enabled:true
      })),'Multivibe');
      if(added){
        els.vibeEnabled.checked=true;
        els.referenceEnabled.checked=false;
        saveSettings();
        showToast(added<validImages.length?`已添加 ${added} 个，达到 16 个上限`:`已添加 ${added} 个 Vibe`);
      }
    }

    for(const file of documents){
      if(file.size>32*1024*1024){showToast(`${file.name} 超过 32MB，已跳过`);continue;}
      await importVibeDocumentFile(file);
    }
  }catch(e){console.error(e);showToast((e?.message||'Vibe 导入失败').slice(0,180));}
  finally{els.vibeFile.value='';}
});
els.removeVibeBtn?.addEventListener('click',async()=>{
  try{
    await removeLocalAsset('vibe');
    els.vibeEnabled.checked=false;
    await refreshReferenceUi();
    saveSettings();
    showToast('Vibe 已移除');
  }catch(e){console.error(e);showToast('Vibe 移除失败');}
});
els.vibePresetSelect?.addEventListener('change',()=>{
  const has=Boolean(els.vibePresetSelect.value);
  els.loadVibePresetBtn.disabled=!has;
  els.appendVibePresetBtn.disabled=!has;
  els.deleteVibePresetBtn.disabled=!has;
});
els.loadVibePresetBtn?.addEventListener('click',()=>{
  applyVibePreset(els.vibePresetSelect.value).catch(e=>{console.error(e);showToast('Vibe 预设载入失败');});
});
els.appendVibePresetBtn?.addEventListener('click',()=>{
  appendSelectedVibePreset().catch(e=>{console.error(e);showToast('Vibe 预设追加失败');});
});
els.saveVibePresetBtn?.addEventListener('click',()=>{
  saveCurrentVibePreset().catch(e=>{console.error(e);showToast('Vibe 预设保存失败');});
});
els.deleteVibePresetBtn?.addEventListener('click',()=>{
  deleteSelectedVibePreset().catch(e=>{console.error(e);showToast('Vibe 预设删除失败');});
});
els.referenceEnabled?.addEventListener('change',()=>{
  if(els.referenceEnabled.checked){
    if(!currentReferenceAsset?.blob){els.referenceEnabled.checked=false;showToast('先添加 Reference 图片');return;}
    if(els.vibeEnabled.checked){els.vibeEnabled.checked=false;showToast('已关闭 Vibe：两者不能同时启用');}
  }
  saveSettings();
});
els.vibeEnabled?.addEventListener('change',()=>{
  if(els.vibeEnabled.checked){
    if(!vibeAssetUsable(currentVibeAsset)){els.vibeEnabled.checked=false;showToast('先添加或导入一个 Vibe');return;}
    if(els.referenceEnabled.checked){els.referenceEnabled.checked=false;showToast('已关闭 Reference：两者不能同时启用');}
  }
  saveSettings();
});
els.referenceMode?.addEventListener('change',saveSettings);
for(const [input,value] of [[els.referenceStrength,els.referenceStrengthValue],[els.referenceFidelity,els.referenceFidelityValue],[els.vibeStrength,els.vibeStrengthValue],[els.vibeInformation,els.vibeInformationValue]]){
  input?.addEventListener('input',()=>{value.textContent=Number(input.value).toFixed(2);if(input===els.vibeStrength||input===els.vibeInformation)renderVibeStackUi();});
  input?.addEventListener('change',saveSettings);
}
els.watermarkOpacity?.addEventListener('input',()=>{
  els.watermarkOpacityValue.textContent=`${els.watermarkOpacity.value}%`;
});
els.watermarkOpacity?.addEventListener('change',saveSettings);
els.watermarkBlendMode?.addEventListener('change',async()=>{
  const watermarkBlendMode=els.watermarkBlendMode.value==='multiply'?'multiply':'source-over';
  settings.watermarkBlendMode=watermarkBlendMode;
  saveJson(SETTINGS_KEY,settings);
  if(!currentWatermarkAsset?.key)return;
  currentWatermarkAsset={...currentWatermarkAsset,watermarkBlendMode,updatedAt:Date.now()};
  await putAssetRecord(currentWatermarkAsset);
});
els.watermarkScale?.addEventListener('input',()=>{
  setWatermarkScaleDraft(Number(els.watermarkScale.value));
});
els.watermarkMode?.addEventListener('change',async()=>{
  updateWatermarkModeUi();
  if(!currentWatermarkAsset?.key)return;
  const watermarkMode=['auto','overlay','logo'].includes(els.watermarkMode.value)?els.watermarkMode.value:'auto';
  currentWatermarkAsset={...currentWatermarkAsset,watermarkMode,updatedAt:Date.now()};
  await putAssetRecord(currentWatermarkAsset);
});
els.watermarkPositionBtn?.addEventListener('click',openWatermarkPositionEditor);
document.querySelectorAll('[data-watermark-shape]').forEach(button=>{
  button.addEventListener('click',()=>{
    if(!watermarkPositionDraft)return;
    watermarkPositionShape=button.dataset.watermarkShape||'portrait';
    renderWatermarkPositionEditor();
  });
});
els.watermarkPositionLogo?.addEventListener('load',layoutWatermarkPositionLogo);
els.watermarkPositionCanvas?.addEventListener('pointerdown',watermarkCanvasPointerDown);
els.watermarkPositionCanvas?.addEventListener('pointermove',watermarkCanvasPointerMove);
els.watermarkPositionCanvas?.addEventListener('pointerup',watermarkCanvasPointerEnd);
els.watermarkPositionCanvas?.addEventListener('pointercancel',watermarkCanvasPointerEnd);
window.addEventListener('resize',()=>{
  if(els.watermarkPositionDialog?.open){
    layoutWatermarkPositionCanvas();
    layoutWatermarkPositionLogo();
  }
});
els.saveWatermarkPositionBtn?.addEventListener('click',()=>{
  if(!watermarkPositionDraft)return;
  settings.watermarkLogoPositions=cloneWatermarkLogoPositions(watermarkPositionDraft);
  settings.watermarkLogoScales=cloneWatermarkLogoScales(watermarkScaleDraft,settings.watermarkScale);
  saveSettings();
  els.watermarkPositionDialog?.close();
});
els.watermarkPositionDialog?.addEventListener('close',()=>{
  watermarkPositionDraft=null;
  watermarkScaleDraft=null;
  watermarkPointers.clear();
  watermarkDragActive=false;
  watermarkDragPointerId=null;
  watermarkPinchStartDistance=0;
});
els.keepNaiMetadata?.addEventListener('change',()=>{
  saveSettings();
  showToast(els.keepNaiMetadata.checked ? '保存图片时将保留 NAI 元数据' : '保存图片时将移除 NAI 元数据');
});

window.addEventListener('message',async(event)=>{
  const data=event.data;
  if(event.origin!==window.location.origin||!data||data.source!=='isolde-nai-st'||!data.requestId)return;
  if(data.type==='hostDownloadResult'){
    const pending=pendingHostDownloads.get(data.requestId);
    if(!pending)return;
    pendingHostDownloads.delete(data.requestId);
    if(data.ok===false)pending.reject(new Error(data.error||'酒馆下载失败'));
    else pending.resolve(data.delivered!==false);
    return;
  }
  if(data.type==='getAnchors'){
    event.source?.postMessage({
      source:'isolde-nai-web',
      requestId:data.requestId,
      ok:true,
      anchors:anchors.map((item)=>({
        id:item.id,
        name:String(item.name||'').trim()
      })).filter((item)=>item.name)
    },event.origin);
    return;
  }
  if(data.type==='upsertAnchors'){
    try{
      const {saved,changed}=upsertAutomaticAnchors(data.anchors);
      if(changed){
        saveJson(ANCHORS_KEY,anchors);
        renderAnchors();
        renderAnchorPicker();
        updateAssembly();
      }
      event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:true,anchors:saved},event.origin);
    }catch(e){
      event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:false,error:e?.message||String(e)},event.origin);
    }
    return;
  }
  if(data.type==='getQuickSelections'){
    try{
      const watermarkItems=await listWatermarkAssets();
      event.source?.postMessage({
        source:'isolde-nai-web',
        requestId:data.requestId,
        ok:true,
        presets:presets.map(item=>({id:String(item.id||''),name:String(item.name||'未命名预设')})).filter(item=>item.id),
        presetId:String(settings.presetId||''),
        watermarks:watermarkItems.map(item=>({key:String(item.key||''),name:String(item.name||'未命名水印')})).filter(item=>item.key),
        watermarkKey:String(settings.watermarkAssetKey||'')
      },event.origin);
    }catch(e){
      event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:false,error:e?.message||String(e)},event.origin);
    }
    return;
  }
  if(data.type==='setQuickPreset'){
    try{
      const id=String(data.presetId||'');
      const preset=presets.find(item=>String(item.id||'')===id);
      if(!preset)throw new Error('预设已经不存在');
      selectPromptPreset(preset.id);
      saveSettings();
      event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:true,presetId:preset.id,name:preset.name||''},event.origin);
    }catch(e){
      event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:false,error:e?.message||String(e)},event.origin);
    }
    return;
  }
  if(data.type==='setQuickWatermark'){
    try{
      const key=String(data.watermarkKey||'');
      const items=await listWatermarkAssets();
      const selected=items.find(item=>String(item.key||'')===key);
      if(!selected)throw new Error('水印方案已经不存在');
      settings.watermarkAssetKey=selected.key;
      saveJson(SETTINGS_KEY,settings);
      await refreshWatermarkUi();
      saveSettings();
      event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:true,watermarkKey:selected.key,name:selected.name||''},event.origin);
    }catch(e){
      event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:false,error:e?.message||String(e)},event.origin);
    }
    return;
  }
  if(data.type==='deleteGallery'){
    try{
      const deleted=await deleteGalleryBridgeItem(data);
      event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:true,deleted},event.origin);
    }catch(e){
      event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:false,error:e?.message||String(e)},event.origin);
    }
    return;
  }
  if(data.type==='prepareDownload'){
    try{
      if(!(data.blob instanceof Blob))throw new Error('没有收到可下载的图片');
      const keepMetadata=els.keepNaiMetadata?.checked===true;
      let output;
      let extension;
      if(data.watermarked){
        const watermarked=await addCustomWatermark(data.blob);
        output=await encodeHighQualityJpeg(watermarked,.98);
        extension='jpg';
      }else if(keepMetadata){
        output=data.blob.type==='image/png' ? data.blob : await encodePng(data.blob);
        extension='png';
      }else{
        output=await encodeHighQualityJpeg(data.blob,.98);
        extension='jpg';
      }
      event.source?.postMessage({
        source:'isolde-nai-web',
        requestId:data.requestId,
        ok:true,
        blob:output,
        extension,
        mimeType:output.type|| (extension==='jpg'?'image/jpeg':'image/png'),
        keepNaiMetadata:keepMetadata,
        watermarked:data.watermarked===true
      },event.origin);
    }catch(e){
      event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:false,error:e?.message||String(e)},event.origin);
    }
    return;
  }
  if(data.type!=='generate')return;
  const scenePlans=Array.isArray(data.scenePlans)&&data.scenePlans.length
    ? data.scenePlans.map((item)=>({
        prompt:String((item&&item.prompt)||'').trim(),
        characters:Array.isArray(item&&item.characters)?item.characters:[],
        width:Number(item&&item.width)||undefined,
        height:Number(item&&item.height)||undefined,
      })).filter((item)=>item.prompt)
    : (Array.isArray(data.scenes)?data.scenes.map((value)=>({prompt:String(value||'').trim(),characters:[]})).filter((item)=>item.prompt):[]);
  const seeds=Array.isArray(data.seeds)?data.seeds:[];
  const promptOverrides=Array.isArray(data.promptOverrides)?data.promptOverrides:[];
  const sizeOverrides=Array.isArray(data.sizeOverrides)?data.sizeOverrides:[];
  if(!scenePlans.length){
    event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:false,error:'没有收到画面词'},event.origin);
    return;
  }
  const previousScene=els.scenePrompt.value;
  const results=[];
  try{
    for(let i=0;i<scenePlans.length;i++){
      const scenePlan=scenePlans[i];
      const scene=scenePlan.prompt;
      els.scenePrompt.value=scene;
      updateAssembly();
      const requestedSeed=String(seeds[i]??'').trim();
      const seed=requestedSeed||String(Math.floor(Math.random()*4294967295));
      const override=promptOverrides[i]&&String(promptOverrides[i].positive||'').trim()?promptOverrides[i]:null;
      const automaticPrompt={...(override||assemblePrompts(false)),characters:scenePlan.characters};
      const externalSize=sizeOverrides[i]&&typeof sizeOverrides[i]==='object'?sizeOverrides[i]:null;
      const sizeOverride={
        width:Number(scenePlan.width)||Number(externalSize?.width)||undefined,
        height:Number(scenePlan.height)||Number(externalSize?.height)||undefined,
      };
      const result=await generate({
        forceSeed:seed,
        throwOnError:true,
        promptOverride:automaticPrompt,
        sizeOverride:sizeOverride.width&&sizeOverride.height?sizeOverride:null,
      });
      if(!result?.blob)throw new Error('图片生成没有返回结果');
      results.push({...result,scenePrompt:scene,characters:result.characters||resolveAutomaticCharacters(scenePlan.characters)});
    }
    event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:true,results},event.origin);
  }catch(e){
    event.source?.postMessage({source:'isolde-nai-web',requestId:data.requestId,ok:false,error:e?.message||String(e)},event.origin);
  }finally{
    els.scenePrompt.value=previousScene;
    updateAssembly();
  }
});

initGalleryViewer();
loadState();
window.addEventListener('pageshow',()=>{
  requestAnimationFrame(()=>{
    rehydrateConnectionFields();
    setTimeout(rehydrateConnectionFields,250);
  });
});
window.addEventListener('focus',()=>setTimeout(rehydrateConnectionFields,0));
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden) setTimeout(rehydrateConnectionFields,0);
});
refreshWatermarkUi().catch(e=>console.warn('水印读取失败',e));
refreshReferenceUi().then(()=>saveSettings()).catch(e=>console.warn('Reference / Vibe 读取失败',e));
renderVibePresets().catch(e=>console.warn('Vibe 预设读取失败',e));
initZipWorker().catch(e=>console.warn('ZIP 下载服务初始化失败',e));
