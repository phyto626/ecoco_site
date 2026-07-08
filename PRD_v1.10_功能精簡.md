**PRD｜ECOCO 站點公告公版生成器**

文件版本：v1.10（本次更新：功能精簡 — 移除產出狀態追蹤機制，待確認事項已拍板）

撰寫人：Yu（社群編輯／數位工具管理）

最後更新：2026-07-08

上一版本：v1.9

# **1\. 本次異動摘要**

v1.9 對「產出狀態追蹤機制」進行整體簡化（方案 B）：不再追蹤站點的已產出／未產出狀態，也不再於產出後寫回 Google Sheet。相關的勾選邏輯、狀態顯示、Apps Script 寫回分支一併移除，操作介面回歸到最單純的「勾選要出圖的站點 → 產出」流程。

異動原因：目前僅 Yu 本人操作，實務上「已產出/未產出」的追蹤價值有限，反而增加操作與程式碼複雜度；精簡後可降低維護成本，也讓「全部勾選」的操作邏輯更直覺。

# **2\. 功能異動對照**

| 項目 | v1.8（舊） | v1.9（新） |
| :---- | :---- | :---- |
| 站點清單勾選按鈕 | 「勾選未產出」：僅勾選尚未產出過的站點 | 「全部勾選」：一鍵勾選目前清單中的全部站點 |
| 清除勾選 | 清空目前勾選 | 維持不變，功能對應「全部勾選」 |
| 站點清單狀態顯示 | 每筆站點顯示「已產出 日期」或「未產出」 | 移除狀態顯示，站點清單僅列出站點基本資料 |
| 載入資料時預設勾選 | 自動勾選「未產出」站點 | 已確認：預設全部勾選 |
| 下載後寫回 Sheet | PNG／ZIP 下載成功後，自動呼叫 Apps Script 寫回「產出日期」欄位 | 移除：下載後不再有任何寫回動作 |
| Google Sheet 欄位 | 需維護「產出日期」欄位 | 已確認：直接從表頭移除「產出日期」欄位 |

# **3\. 移除項目清單**

## **3.1 前端（app.js / index.html）**

- 移除函式 selectPendingStations()，改為新函式 selectAllStations()，邏輯改為「全選」：state.selectedIds \= new Set(state.stations.map(s \=\> s.id))

- index.html 按鈕：id 由 selectPending 改為 selectAll，文字由「勾選未產出」改為「全部勾選」

- 移除 markGenerated() 函式（app.js 原第 618-634 行）

- 移除 downloadPngs() 內對 markGenerated(pageIds) 的呼叫（原第 453 行）

- 移除 downloadZip() 內對 markGenerated(file.ids) 的呼叫與相關註解（原第 486-489 行）

- 移除站點資料模型中 generatedAt 欄位的讀取與顯示：normalizeStation()、renderStationList() 內「已產出/未產出」狀態文字（原第 33、165、222 行）

- setStations() 內原本「預設勾選未產出站點」的邏輯（原第 151、199 行）改為預設全選：state.selectedIds \= new Set(state.stations.map(s \=\> s.id))

## **3.2 後端（google-apps-script/Code.gs）**

- 移除 action \=== 'markGenerated' 分支與 markGenerated\_() 函式

- HEADERS 常數中「產出日期」欄位：已確認直接從表頭移除（含 Google Sheet 實際欄位一併刪除）

# **4\. 影響評估**

- 風險：移除追蹤後，若同一批站點被重複勾選並重複產出，系統不會有任何提示，需由 Yu 自行留意是否重複出圖。

- 相容性：Google Sheet 現有的「產出日期」欄位將直接從表頭移除，欄位內的舊資料會一併消失，若日後想恢復追蹤機制需重新設計欄位與邏輯。

- 部署：Code.gs 異動需重新於 Apps Script「管理部署作業 \> 新版本」發布才會生效，否則前端呼叫到的仍是舊版本。

# **5\. 已確認決策**

- 載入資料時的預設勾選狀態：確認採「預設全部勾選」。

- Google Sheet 的「產出日期」欄位：確認直接從表頭移除，欄位資料不保留。

- 按鈕的 DOM id／函式名稱：確認採方案 B，改名為 selectAll／selectAllStations，命名與功能一致，利於未來維護。