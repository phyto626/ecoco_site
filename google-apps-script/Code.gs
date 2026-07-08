const SHEET_NAME = '站點資料';
const HEADERS = ['id', '地區標題', '縣市', '區', '站點名稱', '地址', '站點類型', '產出日期'];

function doGet() {
  try {
    const sheet = ensureSheet_();
    const rows = readStations_(sheet);
    return json_({
      ok: true,
      stations: rows,
    });
  } catch (error) {
    return json_({
      ok: false,
      error: String(error && error.message ? error.message : error),
    });
  }
}

function doPost(event) {
  try {
    const payload = parsePayload_(event);
    if (payload.action !== 'markGenerated') {
      throw new Error('Unsupported action: ' + payload.action);
    }

    const ids = Array.isArray(payload.ids) ? payload.ids.map(String) : [];
    if (!ids.length) {
      throw new Error('ids is required.');
    }

    const generatedAt = payload.generatedAt || formatDate_(new Date());
    const updated = markGenerated_(ids, generatedAt);

    return json_({
      ok: true,
      updated: updated,
      generatedAt: generatedAt,
    });
  } catch (error) {
    return json_({
      ok: false,
      error: String(error && error.message ? error.message : error),
    });
  }
}

function setupSheet() {
  const sheet = ensureSheet_();
  if (sheet.getLastRow() <= 1) {
    seedSampleRows_(sheet);
  }
  return 'Sheet setup complete.';
}

function ensureSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  const currentHeaders = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const needsHeader = HEADERS.some((header, index) => currentHeaders[index] !== header);
  if (needsHeader) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function readStations_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return [];
  }

  const values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  return values
    .map(function(row, index) {
      const station = {};
      HEADERS.forEach(function(header, columnIndex) {
        station[header] = normalizeCell_(row[columnIndex]);
      });

      if (!station.id) {
        station.id = 'row-' + (index + 2);
      }

      return {
        id: station.id,
        regionTitle: station['地區標題'],
        city: station['縣市'],
        district: station['區'],
        name: station['站點名稱'],
        address: station['地址'],
        type: station['站點類型'],
        generatedAt: station['產出日期'],
        rowNumber: index + 2,
      };
    })
    .filter(function(station) {
      return station.name || station.address || station.city || station.district;
    });
}

function markGenerated_(ids, generatedAt) {
  const sheet = ensureSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return 0;
  }

  const idColumn = 1;
  const generatedAtColumn = HEADERS.indexOf('產出日期') + 1;
  const idValues = sheet.getRange(2, idColumn, lastRow - 1, 1).getValues();
  const idSet = {};
  ids.forEach(function(id) {
    idSet[String(id)] = true;
  });

  let updated = 0;
  idValues.forEach(function(row, index) {
    const id = String(row[0] || '');
    if (idSet[id]) {
      sheet.getRange(index + 2, generatedAtColumn).setValue(generatedAt);
      updated += 1;
    }
  });

  return updated;
}

function parsePayload_(event) {
  if (!event || !event.postData || !event.postData.contents) {
    return {};
  }
  return JSON.parse(event.postData.contents);
}

function json_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function normalizeCell_(value) {
  if (value instanceof Date) {
    return formatDate_(value);
  }
  return value == null ? '' : String(value).trim();
}

function formatDate_(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + month + day;
}

function seedSampleRows_(sheet) {
  const rows = [
    ['sample-001', '新北/臺北/苗栗/台中地區', '新北市', '永和區', '中華電信永和服務中心站', '新北市永和區國光路8號', '瓶類+電池', ''],
    ['sample-002', '新北/臺北/苗栗/台中地區', '臺北市', '中山區', '全聯福利中心總部大樓站', '臺北市中山區敬業四路33號B1', '純瓶類', ''],
    ['sample-003', '新北/臺北/苗栗/台中地區', '苗栗縣', '頭屋鄉', '頭屋明德社區站', '苗栗縣頭屋鄉明德路81號', '瓶類+電池', ''],
    ['sample-004', '新北/臺北/苗栗/台中地區', '苗栗縣', '苑裡鎮', '全聯福利中心苑裡世界店站', '苗栗縣苑裡鎮世界路一段91之13號', '純瓶類', ''],
    ['sample-005', '新北/臺北/苗栗/台中地區', '臺中市', '北區', '全聯福利中心天津店站', '臺中市北區天津路二段171號', '純瓶類', ''],
    ['sample-006', '新北/臺北/苗栗/台中地區', '臺中市', '北屯區', '全聯福利中心台中軍太店站', '臺中市北屯區軍功路一段183號', '純瓶類', ''],
  ];
  sheet.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);
}
