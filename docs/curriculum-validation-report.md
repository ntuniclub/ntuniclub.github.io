# InteractiveCurriculumIndex 開發與驗收報告 (`ntuni-interactive-curriculum-index`)

- **驗收日期**：2026-12-14
- **目標分支**：`feat/interactive-curriculum-index`
- **技術實作範圍**：將臺大社會創新社官網首頁原本的學期課程區塊取代為符合規格書之互動式課程索引元件 `#semester-curriculum`（`InteractiveCurriculumIndex`）。
- **自動化驗收狀態**：**PASS**（Chromium、Firefox、WebKit 三大引擎全數通過）
- **真人傳達力測試狀態**：`human_validation_pending`（依規格書 §19.2 與 §21，尚未進行目標受眾 10 秒鐘實測）

---

## 1. 元件檔案清單

- [curriculum.data.js](file:///home/antigravity/ntuniclub/ntuniclub.github.io/components/InteractiveCurriculumIndex/curriculum.data.js)：唯一資料來源（Exact JSON 群組、課程名稱、Lucide SVG 圖示、響應式圖片清單與 focal points）。
- [curriculum.styles.css](file:///home/antigravity/ntuniclub/ntuniclub.github.io/components/InteractiveCurriculumIndex/curriculum.styles.css)：完全隔離之區塊設計 Token 與 CSS Container Queries（`@container ntuni-curriculum`）、Manual Activation Tabs 狀態樣式、Focus-visible 外框與 `prefers-reduced-motion` / `forced-colors` 支援。
- [InteractiveCurriculumIndex.js](file:///home/antigravity/ntuniclub/ntuniclub.github.io/components/InteractiveCurriculumIndex/InteractiveCurriculumIndex.js)：Progressive-enhancement 產生器與 WAI-ARIA Manual Activation Tabs 控制器、圖片失敗 fallback 處理、不阻塞首屏 LCP 的接近視口閒置預載邏輯。
- [index.html](file:///home/antigravity/ntuniclub/ntuniclub.github.io/index.html)：首頁 `pageHome()` 整合、`<noscript>` 可讀性修正、`<main id="app">` 單一來源無 JavaScript 靜態備援。
- [curriculum.test.py](file:///home/antigravity/ntuniclub/ntuniclub.github.io/components/InteractiveCurriculumIndex/curriculum.test.py)：Playwright 跨引擎自動化驗收與截圖輸出腳本。
- [curriculum-photo-manifest.json](file:///home/antigravity/ntuniclub/ntuniclub.github.io/docs/curriculum-photo-manifest.json) 與 `assets/curriculum/{experience,innovation,skills}/` 共 27 個衍生檔。

---

## 2. 自動化驗收結果（Playwright）

執行指令：`python3 components/InteractiveCurriculumIndex/curriculum.test.py`

### 2.1 跨引擎測試總覽

| 測試引擎 | Viewport × 主題數 | `390px` 標題頂端→第三索引底端高度（目標 ≤ 330px） | Container Query（9 寬度） | 鍵盤 / Focus / Hover / 快速切換 / Resize | Reduced Motion | 無 JS 備援 | 圖片載入失敗 Fallback | Console / JS 錯誤 |
|---|---:|---:|---|---|---|---|---|---|
| **Chromium** | 19 × 3 = **57** | **304.39 px** | PASS | PASS | PASS | PASS | PASS | 0 |
| **Firefox** | 19 × 3 = **57** | **304.40 px** | PASS | PASS | PASS | PASS | PASS | 0 |
| **WebKit** | 19 × 3 = **57** | **304.39 px** | PASS | PASS | PASS | PASS | PASS | 0 |

涵蓋之 19 個 Viewport 寬度：`320, 360, 375, 390, 414, 430, 480, 600, 759, 760, 768, 820, 999, 1000, 1024, 1280, 1440, 1920, 2560`。  
每個寬度與狀態均通過：無水平溢位（`scrollWidth <= clientWidth`）、無文字截斷／省略號、所有 `.ntuni-ci__seg` 語意片段僅占 1 行（無詞中斷行）、`>= 760px` 兩欄對齊／`< 760px` 單欄堆疊、圖片 16:9 比例正常與載入成功、點擊按鈕不觸發頁面自動捲動。

### 2.2 Container Query 狹窄容器驗證（置於 1440×900 桌機視窗內）

| 容器寬度 `W` | 實際欄數 | 區塊大標題級距 | 主題標題級距 |
|---|---|---|---|
| `390, 479, 480, 600, 759px` | 單欄堆疊 | `28px` | `18px` |
| `760, 900, 999px` | 兩欄並排 | `34px` | `21px` |
| `1000px` | 兩欄並排 | `40px` | `23px` |

### 2.3 WCAG 2.2 AA 實測對比度（來自三瀏覽器計算後 RGB 值）

| 檢查項目 | 前景色 | 背景色 | 實測對比度 | WCAG 2.2 AA 標準 | 結果 |
|---|---|---|---:|---:|---|
| 區塊主標題（`115-2 學期課程`） | `#123A60` | `#FFFFFF` | **11.67 : 1** | ≥ 3.0 : 1（大字） | PASS |
| 未選取主題文字 | `#123A60` | `#F0F4F7` | **10.55 : 1** | ≥ 4.5 : 1 | PASS |
| Hover 未選取主題文字 | `#123A60` | `#E3EDF4` | **9.83 : 1** | ≥ 4.5 : 1 | PASS |
| 已選取主題文字 | `#FFFFFF` | `#123A60` | **11.67 : 1** | ≥ 4.5 : 1 | PASS |
| 未選取主題圖示 | `#194C7E` | `#F0F4F7` | **7.99 : 1** | ≥ 3.0 : 1 | PASS |
| 已選取主題圖示 | `#9ED9E5` | `#123A60` | **7.51 : 1** | ≥ 3.0 : 1 | PASS |
| 未選取方向指示符（Chevron，調整後） | `#5C768A` | `#F0F4F7` | **4.30 : 1** | ≥ 3.0 : 1 | PASS |
| 已選取方向指示符（Chevron） | `#FFFFFF` | `#123A60` | **11.67 : 1** | ≥ 3.0 : 1 | PASS |
| 課程名稱文字 | `#123A60` | `#F3F6F8` | **10.75 : 1** | ≥ 4.5 : 1 | PASS |
| Focus-visible 外框（`2px` solid, `3px` offset） | `#194C7E` | `#FFFFFF` | **8.84 : 1** | ≥ 3.0 : 1 | PASS |

---

## 3. AI 視覺驗收紀錄（§18 截圖檢視）

已針對以下 8 張實機渲染截圖逐張開檔檢視（`desktop_1440_experience.png`、`desktop_1440_innovation.png`、`desktop_1440_skills.png`、`tablet_768_experience.png`、`mobile_390_experience.png`、`mobile_390_innovation.png`、`mobile_390_skills.png`、`small_mobile_320_experience.png`），以及實機整合頁面（`1440×900` 與 `390×844`）：

- **視覺層級與焦點**：`115-2 學期課程` 深藍大標題 → 三個明確區分選取／未選取狀態的索引鈕 → 統一圓角面板內情境攝影與課程列表，層級清楚且無浮誇陰影或漸層干擾。
- **語意斷行**：
  - `1440px` 與 `390px` 下三個主題均以單行呈現，閱讀掃視極快。
  - `768px` 平板兩欄模式下，主題一與主題二自然兩行折行於「`企業參訪、` / `業師指導與創業實戰`」與「`社會創新、` / `設計思考與跨校交流`」，核心語意詞彙完全未遭拆字。
  - `320px` 極窄手機模式下，主題一換行為「`企業參訪、業師指導與` / `創業實戰`」、主題二換行為「`社會創新、設計思考與` / `跨校交流`」，無字元截斷、無溢位。
- **切換穩定度**：設定各寬度下合理的 `.ntuni-ci__course-list` 最小高度，在 3 門課（`experience`）與 4 門課（`innovation`、`skills`）間切換時外框高度一致，無頁面跳動。
- **手機視覺修正紀要**：初輪擷取 `390px` 截圖時發現因頁面目標高度超出 `844px` 視窗導致截圖工具裁切底部邊框；調整截圖取框高度後重新檢視確認所有 4 門課與圓角底框、40px 底部留白皆完整呈現。
- **全站整合檢查**：已透過瀏覽器確認首頁 `Hero → #mission → #semester-curriculum → #partners → #faqs` 順序與間距正常，且 `#/course` 頁面（`#highlights`、`#roadmap`、`.schedule-bar`、`.notice-box`）無回歸問題。

---

## 4. 必要規格偏離紀錄

| 項目 | 原規格定義 | 實際實作調整 | 原因與影響 |
|---|---|---|---|
| 前端模組架構（§15） | 元件目錄結構範例（常見於 bundler / React 等專案） | 原生零建置模組（`curriculum.data.js`、`curriculum.styles.css`、`InteractiveCurriculumIndex.js` + `index.html`） | 遵守 §0「優先沿用既有技術架構，不得為單一區塊任意更換框架或引入不必要套件」原則；不影響靜態 GitHub Pages 部署與 SEO / 無 JS 備援。 |
| 圖片響應寬度級距（§13） | `480, 768, 1200, 1600` | `480, 768, 1024`（搭配 AVIF / WebP / JPEG） | 團隊提供之三張原始 JPEG 皆為 `1024×576`（16:9）；不放大超過原始解析度以避免畫質糊化。桌機單欄面板最大渲染寬度約 `633px`（1024w 可涵蓋至 ~1.6x DPR）。 |
| 未選取 Chevron 對比色（§4.1） | `--curriculum-arrow-default: #7892A5` | `--curriculum-arrow-default: #5C768A` | 經計算 `#7892A5` 於 `#F0F4F7` 對比度僅 `2.94:1`、於 `#E3EDF4` 為 `2.74:1`，未達 §14.4 規範的 WCAG 2.2 AA 非文字 UI `≥ 3:1` 要求；調整為相近灰藍 `#5C768A` 後提升至 `4.30:1` / `4.01:1`。 |
| 官網其餘頁面與 FAQ 同步 | 未指定改動 `#/course` 或首頁 `FAQS` | 本次僅替換首頁課程索引區塊，保留 `#/course` 與首頁 `FAQS` 第 2 題原貌 | 避免超範圍修改；已列入待確認事項供幹部決定是否進一步對齊。 |

---

## 5. 待人工確認與未驗證項目（§19–§21）

1. **`human_validation_pending`（真人 10 秒鐘理解測試，§19）**：尚未徵集不了解社團之陌生訪客進行「10 秒瀏覽後自由回憶、價值辨識與切換發現度」測試。
2. **實機行動裝置未測（§17.2）**：本次已在無頭 `WebKit` 與 `Chromium` 驗證所有寬度與互動，但環境無實體 iPhone（iOS Safari）與 Android 手機（Android Chrome），實機觸控與字體縮放需於上線後人工補測。
3. **照片授權與高解析度備選（§11.1, §12.1, §13）**：三張上傳照片已於 [`curriculum-photo-manifest.json`](file:///home/antigravity/ntuniclub/ntuniclub.github.io/docs/curriculum-photo-manifest.json) 誠實標記 `permission_verified: false`；另第一張 `experience` 現為成員與校友合照，建議未來若取得 `≥ 1920px` 業師與學生檢視提案互動照片時再行升級替換。
4. **`#/course` 分頁與首頁 FAQ 同步確認**：可由社團評估是否將 `#/course` 頁面課表或首頁常見問題與「115-2 學期課程」三大分組進一步對齊。
