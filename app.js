const CARD = {
  width: 1200,
  height: 1200,
  blue: "#060E9F",
  yellow: "#FFCE00",
  green: "#24B90E",
  orange: "#FF4B00",
  text: "#3F3F42",
  muted: "#505054",
};

// 直接套用，不需要在介面填入
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx-Dx4vBFqLPdj7qqxavyK6POXCXUg7y0sJ95fXIIVmZWJbAwcZm40htxF4Gpdr-Clv/exec";

const SAMPLE_STATIONS = [
  ["sample-001", "新北/臺北/苗栗/台中地區", "新北市", "永和區", "中華電信永和服務中心站", "新北市永和區國光路8號", "瓶類+電池"],
  ["sample-002", "新北/臺北/苗栗/台中地區", "臺北市", "中山區", "全聯福利中心總部大樓站", "臺北市中山區敬業四路33號B1", "純瓶類"],
  ["sample-003", "新北/臺北/苗栗/台中地區", "苗栗縣", "頭屋鄉", "頭屋明德社區站", "苗栗縣頭屋鄉明德路81號", "瓶類+電池"],
  ["sample-004", "新北/臺北/苗栗/台中地區", "苗栗縣", "苑裡鎮", "全聯福利中心苑裡世界店站", "苗栗縣苑裡鎮世界路一段91之13號", "純瓶類"],
  ["sample-005", "新北/臺北/苗栗/台中地區", "臺中市", "北區", "全聯福利中心天津店站", "臺中市北區天津路二段171號", "純瓶類"],
  ["sample-006", "新北/臺北/苗栗/台中地區", "臺中市", "北屯區", "全聯福利中心台中軍太店站", "臺中市北屯區軍功路一段183號", "純瓶類"],
  ["sample-007", "臺中/彰化/臺南地區", "臺中市", "烏日區", "全聯福利中心烏日公園店站", "臺中市烏日區公園路52號", "純瓶類"],
  ["sample-008", "臺中/彰化/臺南地區", "彰化縣", "員林市", "員林基督教醫院站", "彰化縣員林市莒光路456號", "瓶類+電池"],
  ["sample-009", "臺中/彰化/臺南地區", "臺南市", "柳營區", "臺南市柳營區公所站", "臺南市柳營區柳營路二段59號", "瓶類+電池"],
].map(([id, regionTitle, city, district, name, address, type]) => ({
  id,
  regionTitle,
  city,
  district,
  name,
  address,
  type,
  generatedAt: "",
}));

const CITY_ORDER = [
  "基隆市", "臺北市", "新北市", "桃園市", "新竹市", "新竹縣", "苗栗縣", "臺中市", "彰化縣", "南投縣", "雲林縣", "嘉義市", "嘉義縣", "臺南市", "高雄市", "屏東縣", "宜蘭縣", "花蓮縣", "臺東縣", "澎湖縣", "金門縣", "連江縣",
];

const DISTRICT_ORDER = {
  "臺北市": ["中正區", "大同區", "中山區", "松山區", "大安區", "萬華區", "信義區", "士林區", "北投區", "內湖區", "南港區", "文山區"],
  "新北市": ["板橋區", "三重區", "中和區", "永和區", "新莊區", "新店區", "樹林區", "鶯歌區", "三峽區", "淡水區", "汐止區", "瑞芳區", "土城區", "蘆洲區", "五股區", "泰山區", "林口區", "深坑區", "石碇區", "坪林區", "三芝區", "石門區", "八里區", "平溪區", "雙溪區", "貢寮區", "金山區", "萬里區", "烏來區"],
  "苗栗縣": ["苗栗市", "苑裡鎮", "通霄鎮", "竹南鎮", "頭份市", "後龍鎮", "卓蘭鎮", "大湖鄉", "公館鄉", "銅鑼鄉", "南庄鄉", "頭屋鄉", "三義鄉", "西湖鄉", "造橋鄉", "三灣鄉", "獅潭鄉", "泰安鄉"],
  "臺中市": ["中區", "東區", "南區", "西區", "北區", "北屯區", "西屯區", "南屯區", "太平區", "大里區", "霧峰區", "烏日區", "豐原區", "后里區", "石岡區", "東勢區", "和平區", "新社區", "潭子區", "大雅區", "神岡區", "大肚區", "沙鹿區", "龍井區", "梧棲區", "清水區", "大甲區", "外埔區", "大安區"],
  "彰化縣": ["彰化市", "鹿港鎮", "和美鎮", "線西鄉", "伸港鄉", "福興鄉", "秀水鄉", "花壇鄉", "芬園鄉", "員林市", "溪湖鎮", "田中鎮", "大村鄉", "埔鹽鄉", "埔心鄉", "永靖鄉", "社頭鄉", "二水鄉", "北斗鎮", "二林鎮", "田尾鄉", "埤頭鄉", "芳苑鄉", "大城鄉", "竹塘鄉", "溪州鄉"],
  "臺南市": ["中西區", "東區", "南區", "北區", "安平區", "安南區", "永康區", "歸仁區", "新化區", "左鎮區", "玉井區", "楠西區", "南化區", "仁德區", "關廟區", "龍崎區", "官田區", "麻豆區", "佳里區", "西港區", "七股區", "將軍區", "學甲區", "北門區", "新營區", "後壁區", "白河區", "東山區", "六甲區", "下營區", "柳營區", "鹽水區", "善化區", "大內區", "山上區", "新市區", "安定區"],
};

const state = {
  stations: [],
  selectedIds: new Set(),
  pages: [],
  currentPage: 0,
  images: {},
};

const els = {
  fileDate: document.querySelector("#fileDate"),
  regionFilter: document.querySelector("#regionFilter"),
  status: document.querySelector("#status"),
  warning: document.querySelector("#warning"),
  stationList: document.querySelector("#stationList"),
  selectionSummary: document.querySelector("#selectionSummary"),
  pageSummary: document.querySelector("#pageSummary"),
  canvas: document.querySelector("#cardCanvas"),
  selectPending: document.querySelector("#selectPending"),
  clearSelection: document.querySelector("#clearSelection"),
  downloadPng: document.querySelector("#downloadPng"),
  prevPage: document.querySelector("#prevPage"),
  nextPage: document.querySelector("#nextPage"),
};

init();

async function init() {
  els.fileDate.value = formatDate(new Date());
  wireEvents();
  await loadDistrictOrder();
  await loadImages();
  await loadRemoteStations();
}

async function loadDistrictOrder() {
  try {
    const response = await fetch("district-order.json");
    if (!response.ok) return;
    const fullOrder = await response.json();
    Object.assign(DISTRICT_ORDER, fullOrder);
  } catch {
    // Direct file opening may block local JSON fetch; embedded fallback keeps the tool usable.
  }
}

function wireEvents() {
  els.selectPending.addEventListener("click", selectPendingStations);
  els.clearSelection.addEventListener("click", () => {
    state.selectedIds.clear();
    renderAll();
  });
  els.downloadPng.addEventListener("click", downloadPngs);
  els.prevPage.addEventListener("click", () => setPage(state.currentPage - 1));
  els.nextPage.addEventListener("click", () => setPage(state.currentPage + 1));
  els.regionFilter.addEventListener("change", renderStationList);
}

async function loadImages() {
  const entries = {
    logo: "reference/ECOCO 品牌標誌.png",
    bottle: "reference/純瓶類.png",
    battery: "reference/純電池.png",
    both: "reference/" + encodeURIComponent("瓶類+電池.png"),
  };

  await Promise.all(Object.entries(entries).map(([key, src]) => loadImage(src).then((img) => {
    state.images[key] = img;
  }).catch(() => {
    state.images[key] = null;
  })));
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous"; // 讓 canvas toBlob() 不因跨域汙染而失敗
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function loadRemoteStations() {
  try {
    setStatus("正在讀取 Sheet...");
    const response = await fetch(APPS_SCRIPT_URL, { method: "GET" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    const rows = Array.isArray(payload) ? payload : payload.stations || payload.data || [];
    setStations(rows.map(normalizeStation));
    setStatus(`已讀取 ${rows.length} 筆站點資料。`);
  } catch (error) {
    setStatus(`讀取失敗：${error.message}`, true);
  }
}

function setStations(stations) {
  state.stations = stations.map(normalizeStation);
  const invalid = validateStations(state.stations);
  if (invalid.length) {
    setStatus(invalid[0], true);
  }
  state.selectedIds = new Set(state.stations.filter((station) => !station.generatedAt).map((station) => station.id));
  renderRegionFilter();
  renderAll();
}

function normalizeStation(raw, index = 0) {
  return {
    id: stringValue(raw.id || raw.ID || raw.rowId || raw["列ID"] || raw.name || raw["站點名稱"] || `row-${index}`),
    regionTitle: stringValue(raw.regionTitle || raw["地區標題"] || raw.region || raw["地區"] || ""),
    city: normalizeCity(stringValue(raw.city || raw["縣市"] || "")),
    district: stringValue(raw.district || raw["區"] || raw["行政區"] || ""),
    name: stringValue(raw.name || raw["站點名稱"] || raw["站名"] || ""),
    address: stringValue(raw.address || raw["地址"] || ""),
    type: normalizeType(raw.type || raw["站點類型"] || raw["類型"] || ""),
    generatedAt: stringValue(raw.generatedAt || raw["產出日期"] || raw["已產出日期"] || ""),
  };
}

function normalizeCity(city) {
  return city.replace("台", "臺");
}

function normalizeType(type) {
  const value = stringValue(type);
  if (value.includes("電池") && value.includes("瓶")) return "瓶類+電池";
  if (value.includes("電池")) return "純電池";
  return "純瓶類";
}

function stringValue(value) {
  return value == null ? "" : String(value).trim();
}

function validateStations(stations) {
  const errors = [];
  stations.forEach((station, index) => {
    if (!station.name) errors.push(`第 ${index + 1} 列缺少站點名稱。`);
    if (!station.regionTitle) errors.push(`第 ${index + 1} 列缺少地區標題。`);
    if (!station.city || !CITY_ORDER.includes(station.city)) errors.push(`${station.name || `第 ${index + 1} 列`} 的縣市無效：${station.city || "空白"}`);
    const districts = DISTRICT_ORDER[station.city];
    if (!station.district || (districts && !districts.includes(station.district))) {
      errors.push(`${station.name || `第 ${index + 1} 列`} 的區無效：${station.district || "空白"}`);
    }
  });
  return errors;
}

function selectPendingStations() {
  state.selectedIds = new Set(state.stations.filter((station) => !station.generatedAt).map((station) => station.id));
  renderAll();
}

function renderAll() {
  buildPages();
  renderStationList();
  setPage(Math.min(state.currentPage, Math.max(state.pages.length - 1, 0)));
  renderWarnings();
}

function renderRegionFilter() {
  const current = els.regionFilter.value;
  const titles = [...new Set(state.stations.map((station) => station.regionTitle).filter(Boolean))];
  els.regionFilter.innerHTML = `<option value="">全部地區</option>${titles.map((title) => `<option value="${escapeHtml(title)}">${escapeHtml(title)}</option>`).join("")}`;
  els.regionFilter.value = titles.includes(current) ? current : "";
}

function renderStationList() {
  const filter = els.regionFilter.value;
  const stations = state.stations.filter((station) => !filter || station.regionTitle === filter);
  els.stationList.innerHTML = stations.map((station) => {
    const checked = state.selectedIds.has(station.id) ? "checked" : "";
    const status = station.generatedAt ? `已產出 ${station.generatedAt}` : "未產出";
    return `
      <label class="station-item">
        <input type="checkbox" data-id="${escapeHtml(station.id)}" ${checked} />
        <span>
          <span class="station-name">${escapeHtml(station.name)}</span>
          <span class="station-address">${escapeHtml(station.address)}</span>
          <span class="station-meta">${escapeHtml(station.regionTitle)} · ${escapeHtml(station.city)}${escapeHtml(station.district)} · ${escapeHtml(station.type)} · ${escapeHtml(status)}</span>
        </span>
      </label>
    `;
  }).join("");

  els.stationList.querySelectorAll("input[type='checkbox']").forEach((checkbox) => {
    checkbox.addEventListener("change", (event) => {
      const id = event.currentTarget.dataset.id;
      if (event.currentTarget.checked) state.selectedIds.add(id);
      else state.selectedIds.delete(id);
      buildPages();
      setPage(Math.min(state.currentPage, Math.max(state.pages.length - 1, 0)));
      renderWarnings();
    });
  });

  els.selectionSummary.textContent = `${state.selectedIds.size} 筆已勾選`;
}

function buildPages() {
  const selected = sortStations(state.stations.filter((station) => state.selectedIds.has(station.id)));
  state.pages = [];
  for (let index = 0; index < selected.length; index += 6) {
    state.pages.push(selected.slice(index, index + 6));
  }
  els.selectionSummary.textContent = `${state.selectedIds.size} 筆已勾選`;
}

function sortStations(stations) {
  return [...stations].sort((a, b) => {
    const cityDiff = orderIndex(CITY_ORDER, a.city) - orderIndex(CITY_ORDER, b.city);
    if (cityDiff) return cityDiff;
    const districtDiff = orderIndex(DISTRICT_ORDER[a.city] || [], a.district) - orderIndex(DISTRICT_ORDER[b.city] || [], b.district);
    if (districtDiff) return districtDiff;
    return state.stations.indexOf(a) - state.stations.indexOf(b);
  });
}

function orderIndex(list, value) {
  const index = list.indexOf(value);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

function setPage(index) {
  state.currentPage = Math.max(0, Math.min(index, Math.max(state.pages.length - 1, 0)));
  els.prevPage.disabled = state.currentPage <= 0;
  els.nextPage.disabled = state.currentPage >= state.pages.length - 1;
  els.pageSummary.textContent = `第 ${state.pages.length ? state.currentPage + 1 : 0} / ${state.pages.length} 頁`;
  drawCurrentPage();
}

function renderWarnings() {
  const page = state.pages[state.currentPage] || [];
  const titles = [...new Set(page.map((station) => station.regionTitle).filter(Boolean))];
  const cities = [...new Set(page.map((station) => station.city).filter(Boolean))];
  const titleText = normalizePlaceText(titles.join("/"));
  const mismatched = titleText && cities.some((city) => !titleText.includes(normalizePlaceText(city)));
  els.warning.hidden = !mismatched;
  els.warning.textContent = mismatched ? "提醒：本頁地區標題與實際縣市可能不一致，PRD 指定只提醒、不阻擋產出。" : "";
}

function normalizePlaceText(value) {
  return String(value).replace(/臺/g, "台").replace(/[市縣]/g, "");
}

function drawCurrentPage() {
  const page = state.pages[state.currentPage] || [];
  const ctx = els.canvas.getContext("2d");
  drawCard(ctx, page);
}

function drawCard(ctx, stations) {
  ctx.clearRect(0, 0, CARD.width, CARD.height);
  ctx.fillStyle = CARD.blue;
  ctx.fillRect(0, 0, CARD.width, CARD.height);

  drawLogo(ctx);
  roundRect(ctx, 92, 129, 1016, 994, 26, "#FFFFFF");
  roundRect(ctx, 92, 129, 1016, 114, 26, CARD.yellow, { bottomLeft: 0, bottomRight: 0 });

  const title = stations[0]?.regionTitle || "地區標題";
  fitText(ctx, title, 600, 186, 58, 760, {
    align: "center",
    weight: 900,
    color: CARD.blue,
    letterSpacing: "20px",
  });

  const startY = 278;
  const rowHeight = 140;
  stations.forEach((station, index) => {
    const y = startY + index * rowHeight;
    drawTypeIcon(ctx, station.type, 256, y + 59);
    fitText(ctx, station.name, 328, y + 39, 46, 700, {
      weight: 900,
      color: CARD.text,
    });
    fitText(ctx, station.address, 328, y + 87, 31, 700, {
      weight: 500,
      color: CARD.muted,
    });
  });
}

function drawLogo(ctx) {
  if (state.images.logo) {
    ctx.drawImage(state.images.logo, 500, 40, 200, 67);
    return;
  }
  ctx.fillStyle = "#fff";
  ctx.font = "900 54px 'Noto Sans TC', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ecoco", 600, 80);
  ctx.font = "700 16px 'Noto Sans TC', sans-serif";
  ctx.fillText("宜 可 可 循 環 經 濟", 600, 102);
}

function drawTypeIcon(ctx, type, cx, cy) {
  const img = type === "純電池" ? state.images.battery : type === "瓶類+電池" ? state.images.both : state.images.bottle;
  if (img) {
    ctx.drawImage(img, cx - 52, cy - 52, 104, 104);
    return;
  }

  // Fallback：圖片未載入時手繪近似圖示
  ctx.lineWidth = 10;
  if (type === "瓶類+電池") {
    const gap = 0.22; // 弧端留小缺口
    // 橘色弧（逆時針：從 12 點過左側到 6 點）
    ctx.strokeStyle = CARD.orange;
    ctx.beginPath();
    ctx.arc(cx, cy, 46, Math.PI * 1.5 + gap, Math.PI * 0.5 - gap, true);
    ctx.stroke();
    // 綠色弧（逆時針：從 6 點過右側到 12 點）
    ctx.strokeStyle = CARD.green;
    ctx.beginPath();
    ctx.arc(cx, cy, 46, Math.PI * 0.5 + gap, Math.PI * 1.5 - gap, true);
    ctx.stroke();
    // 瓶身（左半）
    ctx.fillStyle = CARD.orange;
    ctx.fillRect(cx - 30, cy - 22, 18, 40);
    ctx.fillRect(cx - 26, cy - 30, 10, 10);
    // 電池（右半）
    ctx.fillStyle = CARD.green;
    ctx.fillRect(cx + 10, cy - 22, 18, 40);
    ctx.fillRect(cx + 15, cy - 28, 8, 8);
    // 加號（中央白色）
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(cx - 2, cy - 11, 4, 22);
    ctx.fillRect(cx - 11, cy - 2, 22, 4);
  } else {
    // 純瓶類 或 純電池
    ctx.strokeStyle = type === "純電池" ? CARD.green : CARD.orange;
    ctx.beginPath();
    ctx.arc(cx, cy, 46, 0, Math.PI * 2);
    ctx.stroke();
    if (type === "純電池") {
      ctx.fillStyle = CARD.green;
      ctx.fillRect(cx - 12, cy - 22, 24, 44);
      ctx.fillRect(cx - 8, cy - 28, 16, 8);
    } else {
      ctx.fillStyle = CARD.orange;
      ctx.fillRect(cx - 12, cy - 24, 22, 44);
      ctx.fillRect(cx - 8, cy - 32, 14, 10);
    }
  }
}

function roundRect(ctx, x, y, width, height, radius, fill, corners = {}) {
  const tl = corners.topLeft ?? radius;
  const tr = corners.topRight ?? radius;
  const br = corners.bottomRight ?? radius;
  const bl = corners.bottomLeft ?? radius;
  ctx.beginPath();
  ctx.moveTo(x + tl, y);
  ctx.lineTo(x + width - tr, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + tr);
  ctx.lineTo(x + width, y + height - br);
  ctx.quadraticCurveTo(x + width, y + height, x + width - br, y + height);
  ctx.lineTo(x + bl, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - bl);
  ctx.lineTo(x, y + tl);
  ctx.quadraticCurveTo(x, y, x + tl, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function fitText(ctx, text, x, y, size, maxWidth, options = {}) {
  const weight = options.weight || 700;
  let fontSize = size;
  ctx.textAlign = options.align || "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = options.color || CARD.text;
  if (options.letterSpacing) {
    ctx.letterSpacing = options.letterSpacing;
  } else {
    ctx.letterSpacing = "0px";
  }
  
  do {
    ctx.font = `${weight} ${fontSize}px 'Noto Sans TC', 'Microsoft JhengHei', sans-serif`;
    if (ctx.measureText(text).width <= maxWidth) break;
    fontSize -= 2;
  } while (fontSize > 22);
  
  ctx.fillText(text, x, y);
  ctx.letterSpacing = "0px"; // 畫完後重設為預設值
}

async function downloadPngs() {
  if (!state.pages.length) {
    setStatus("請先勾選至少 1 筆站點。", true);
    return;
  }
  let successCount = 0;
  try {
    setStatus("正在產出 PNG，請稍候...");
    for (let index = 0; index < state.pages.length; index += 1) {
      const page = state.pages[index];
      const canvas = renderPageToCanvas(page);
      const blob = await canvasToBlob(canvas);
      await downloadBlob(blob, fileName(index + 1));
      // 每頁成功後立即以該頁 ids 寫回，避免中途失敗漏寫
      const pageIds = page.map((station) => station.id);
      await markGenerated(pageIds);
      successCount += 1;
    }
    setStatus(`已下載 ${successCount} 張 PNG。`);
  } catch (error) {
    const msg = successCount > 0
      ? `已下載 ${successCount} 張，第 ${successCount + 1} 頁失敗：${error.message}`
      : `下載 PNG 失敗：${error.message}`;
    setStatus(msg, true);
  }
}

async function downloadZip() {
  if (!state.pages.length) {
    setStatus("請先勾選至少 1 筆站點。", true);
    return;
  }
  try {
    setStatus("正在產出 ZIP，請稍候...");
    const files = [];
    for (let index = 0; index < state.pages.length; index += 1) {
      const page = state.pages[index];
      const canvas = renderPageToCanvas(page);
      files.push({
        name: fileName(index + 1),
        blob: await canvasToBlob(canvas),
        ids: page.map((station) => station.id),
      });
    }
    const blob = await createZipBlob(files);
    await downloadBlob(blob, `${els.fileDate.value}_ECOCO站點公告.zip`);
    // ZIP 打包下載後，逐頁寫回（ZIP 是整包，所以 render 全成功才會到這裡）
    for (const file of files) {
      await markGenerated(file.ids);
    }
    setStatus(`已下載 ZIP，內含 ${state.pages.length} 張 PNG。`);
  } catch (error) {
    setStatus(`下載 ZIP 失敗：${error.message}`, true);
  }
}

async function createZipBlob(files) {
  const encoder = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;
  const now = new Date();
  const modTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((Math.floor(now.getSeconds() / 2)) & 31);
  const modDate = (((now.getFullYear() - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);

  for (const file of files) {
    const nameBytes = encoder.encode(file.name);
    const data = new Uint8Array(await file.blob.arrayBuffer());
    const crc = crc32(data);
    const local = new Uint8Array(30 + nameBytes.length);
    const view = new DataView(local.buffer);
    view.setUint32(0, 0x04034b50, true);
    view.setUint16(4, 20, true);
    view.setUint16(6, 0, true);
    view.setUint16(8, 0, true);
    view.setUint16(10, modTime, true);
    view.setUint16(12, modDate, true);
    view.setUint32(14, crc, true);
    view.setUint32(18, data.length, true);
    view.setUint32(22, data.length, true);
    view.setUint16(26, nameBytes.length, true);
    view.setUint16(28, 0, true);
    local.set(nameBytes, 30);
    chunks.push(local, data);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const centralView = new DataView(centralHeader.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, modTime, true);
    centralView.setUint16(14, modDate, true);
    centralView.setUint32(16, crc, true);
    centralView.setUint32(20, data.length, true);
    centralView.setUint32(24, data.length, true);
    centralView.setUint16(28, nameBytes.length, true);
    centralView.setUint16(30, 0, true);
    centralView.setUint16(32, 0, true);
    centralView.setUint16(34, 0, true);
    centralView.setUint16(36, 0, true);
    centralView.setUint32(38, 0, true);
    centralView.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);
    central.push(centralHeader);
    offset += local.length + data.length;
  }

  const centralOffset = offset;
  const centralSize = central.reduce((sum, chunk) => sum + chunk.length, 0);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, files.length, true);
  endView.setUint16(10, files.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, centralOffset, true);
  chunks.push(...central, end);
  return new Blob(chunks, { type: "application/zip" });
}

function crc32(bytes) {
  let crc = -1;
  for (let index = 0; index < bytes.length; index += 1) {
    crc = (crc >>> 8) ^ CRC_TABLE[(crc ^ bytes[index]) & 0xff];
  }
  return (crc ^ -1) >>> 0;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let index = 0; index < 256; index += 1) {
    let value = index;
    for (let bit = 0; bit < 8; bit += 1) {
      value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    }
    table[index] = value >>> 0;
  }
  return table;
})();

function renderPageToCanvas(page) {
  const canvas = document.createElement("canvas");
  canvas.width = CARD.width;
  canvas.height = CARD.height;
  drawCard(canvas.getContext("2d"), page);
  return canvas;
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Canvas 輸出失敗（可能因圖片跨域被鎖定，請改用伺服器開啟而非直接開檔）"));
        }
      }, "image/png");
    } catch (error) {
      reject(new Error(`Canvas 存取被封鎖：${error.message}`));
    }
  });
}

async function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  await new Promise((resolve) => setTimeout(resolve, 200));
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ids: 本次已成功產出的 station id 陣列（逐筆寫回，而非整批）
async function markGenerated(ids) {
  if (!ids || !ids.length) return;
  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "markGenerated",
        generatedAt: formatDate(new Date()),
        ids: ids,
      }),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
  } catch (error) {
    setStatus(`圖片已產出，但寫回 Sheet 失敗（ids: ${ids.join(",")}）：${error.message}`, true);
  }
}

function fileName(pageNumber) {
  const date = els.fileDate.value.trim() || formatDate(new Date());
  return `${date}_ECOCO站點公告${pageNumber}.png`;
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

function setStatus(message, isError = false) {
  els.status.textContent = message;
  els.status.style.color = isError ? "#b3261e" : "";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char]);
}
