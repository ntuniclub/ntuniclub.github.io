# NTUNI 115-2 學期課程｜互動式課程索引開發規格

```yaml
spec_id: ntuni-interactive-curriculum-index
version: 1.0.0
language: zh-TW
target: production-website
component: InteractiveCurriculumIndex
design_strategy:
  - semantic_chunking
  - overview_first
  - progressive_disclosure
  - contextual_photography
  - responsive_information_design
  - productive_motion
implementation_priority:
  - communication_clarity
  - factual_accuracy
  - cognitive_load_reduction
  - interaction_usability
  - emotional_engagement
  - visual_quality
```

## 0. AI 開發者執行指令

你是一位具有專業 UI/UX 設計、資訊架構、前端工程及人本設計能力的網站開發者。

請依據本規格實作臺大社會創新社（NTUNI）官網的「115-2 學期課程」區塊。

本規格不是靈感參考，而是開發與驗收契約。

開發前應先檢查現有網站的技術架構、共用元件、品牌色彩、字體、全域樣式、圖片資源及測試工具。

優先沿用既有技術架構，不得為單一區塊任意更換框架、重寫整個網站或引入不必要的第三方套件。

除非與既有網站架構發生實質衝突，否則應依本文件執行。任何必要偏離均須記錄原因及影響。

不得擅自新增 Slogan、英文裝飾標題、課程數量統計、學習階段、課程日期或未經確認的活動承諾。

---

## 1. 第一性原理

本區塊的唯一核心目的：

讓完全不了解社會創新社的陌生訪客，在極短時間內理解加入社團後可以獲得哪些知識、能力、資源與實際經驗。

假設訪客只有十秒鐘，且沒有時間閱讀個別課程名稱。

因此：

1. 三個中階標題必須始終完整可見。
2. 不得要求訪客操作後才能取得其他中階標題。
3. 優先凸顯無法透過 AI 或一般自學輕易取得的價值。
4. 圖像應輔助理解、情緒連結及參與想像。
5. 詳細課程屬於第二層閱讀需求，可透過互動取得。
6. 美感、動畫與互動均為資訊傳達工具，不是獨立目的。

不得以動畫數量、美術複雜程度或 AI 主觀審美作為成功標準。

---

## 2. 固定內容與資料結構

以下內容及排列順序已確定。

不得擅自修改課程名稱、重新分類或改寫標題。

所有內容必須由單一資料來源生成，不得分別硬編碼桌機版及手機版。

```json
{
  "sectionId": "semester-curriculum",
  "title": "115-2 學期課程",
  "defaultActiveId": "experience",
  "groups": [
    {
      "id": "experience",
      "title": "企業參訪、業師指導與創業實戰",
      "titleSegments": [
        "企業參訪、",
        "業師指導與",
        "創業實戰"
      ],
      "icon": "briefcase-business",
      "imageKey": "experience",
      "courses": [
        "社會企業實地參訪",
        "業師專題指導｜創業競賽技巧",
        "一日社會創新創業戰鬥營"
      ]
    },
    {
      "id": "innovation",
      "title": "社會創新、設計思考與跨校交流",
      "titleSegments": [
        "社會創新、",
        "設計思考與",
        "跨校交流"
      ],
      "icon": "network",
      "imageKey": "innovation",
      "courses": [
        "社會創新創業入門",
        "社會企業專題演講",
        "設計思考工作坊｜找痛點與發想",
        "跨校社團創業發想交流日"
      ]
    },
    {
      "id": "skills",
      "title": "AI、簡報與品牌行銷",
      "titleSegments": [
        "AI、",
        "簡報與",
        "品牌行銷"
      ],
      "icon": "presentation",
      "imageKey": "skills",
      "courses": [
        "AI 融入創業實戰教學",
        "迎新活動｜創意故事力",
        "簡報與說故事技巧",
        "社群行銷與個人品牌"
      ]
    }
  ]
}
```

三個群組並非時間順序，也不代表必須循序修課。

第一組預設選取，是因為企業參訪、業師指導及創業實戰具有較高的自學不可替代性，而不是因為它是第一階段課程。

---

## 3. 整體視覺風格

### 3.1 Design direction

- Modern editorial educational website。
- 清楚、專業、親切、具有活力。
- 保留大學社團與教育品牌的氣質。
- 避免行政系統、企業後台、制式課表及過度商管顧問風格。
- 使用真實情境攝影提供視覺吸引力。
- 使用深藍色選取狀態建立明確的視覺焦點。
- 其他區域維持白色、淺灰藍及充足留白。
- 三個索引項目應具有一致的構圖及尺寸規則。

### 3.2 Visual hierarchy

視覺優先順序：

```text
Level 1：115-2 學期課程
Level 2：三個課程主題
Level 3：目前選取狀態
Level 4：情境攝影
Level 5：個別課程名稱
```

Level 2 是最重要的資訊傳達區域。

Level 4 不應透過過度飽和、巨大尺寸、持續動畫或其他效果壓過 Level 2。

### 3.3 禁止的視覺元素

- 大面積無語意漸層。
- 玻璃擬態。
- 過度陰影。
- 霓虹光效。
- 無關背景紋理。
- 3D 漂浮物件。
- 重複嵌套卡片。
- 裝飾性數字。
- 裝飾性英文。
- 過多顏色及圖示。
- 持續循環的動畫。

---

## 4. Design tokens

所有數值均為 CSS logical pixels。

應建立區塊專用 CSS variables，避免將樣式污染至其他官網元件。

### 4.1 色彩

```css
--curriculum-bg: #FFFFFF;
--curriculum-ink: #123A60;
--curriculum-brand: #194C7E;
--curriculum-accent: #289BB6;

--curriculum-tab-default: #F0F4F7;
--curriculum-tab-hover: #E3EDF4;
--curriculum-tab-active: #123A60;

--curriculum-text-default: #123A60;
--curriculum-text-active: #FFFFFF;
--curriculum-icon-default: #194C7E;
--curriculum-icon-active: #9ED9E5;
--curriculum-arrow-default: #7892A5;

--curriculum-panel-bg: #F3F6F8;
--curriculum-border: #DCE5EB;
--curriculum-divider: #D8E3EA;
--curriculum-focus: #194C7E;
--curriculum-image-fallback: #E5EEF3;
```

色彩分工：

- 深藍：標題、品牌、選取狀態。
- 淺灰藍：未選取項目、詳細課程背景。
- 青藍：圖示及局部視覺引導。
- 白色：留白及選取狀態文字。

不得將青藍色直接用於低對比的小字。

所有文字與互動元件應實際計算對比度，不得只憑肉眼判斷。

### 4.2 字體

```css
font-family:
  "Noto Sans TC",
  "PingFang TC",
  "Microsoft JhengHei",
  system-ui,
  sans-serif;
```

優先沿用網站已載入的相容中文字體。

不得重複下載字體或載入不必要的額外字重。

| Token | 寬版 | 中版 | 窄版 |
|---|---:|---:|---:|
| Section heading | 40px | 34px | 28px |
| Topic heading | 23px | 21px | 18px |
| Course name | 17px | 16px | 16px |
| Section heading weight | 750 | 750 | 750 |
| Topic heading weight | 650–700 | 650–700 | 650–700 |
| Course name weight | 400–500 | 400–500 | 400–500 |
| Section heading line-height | 1.25 | 1.25 | 1.3 |
| Topic heading line-height | 1.45 | 1.45 | 1.45 |
| Course name line-height | 1.65 | 1.65 | 1.65 |

字距使用正常值，不刻意壓縮中文字體。

不得為了容納長標題而將中階標題縮小至難以閱讀。

優先使用自然換行；應盡可能保留「企業參訪」、「業師指導」、「創業實戰」、「設計思考」、「跨校交流」、「品牌行銷」等語意單位。

不得使用省略號、截斷文字或固定單行標題。

### 4.3 間距系統

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
  5xl: 80px
```

原則上採用 4px 與 8px 基礎網格。

間距的用途是建立資訊層級與閱讀節奏，不得任意增加大量空白。

### 4.4 圓角

```yaml
radius:
  tab: 12px
  panel: 16px
  icon_background: 8px
  mobile_tab: 10px
  mobile_panel: 12px
```

預設不使用陰影。

除非既有官網具有一致的陰影系統，否則僅以色彩與細邊框建立區域關係。

---

## 5. 元件架構

```text
InteractiveCurriculumIndex
├── SectionContainer
│   ├── SectionHeading
│   └── CurriculumLayout
│       ├── TopicIndex
│       │   ├── TopicTab[experience]
│       │   │   ├── TopicIcon
│       │   │   ├── TopicLabel
│       │   │   └── ChevronIndicator
│       │   ├── TopicTab[innovation]
│       │   └── TopicTab[skills]
│       └── DetailRegion
│           └── ActiveTopicPanel
│               ├── ContextualPhoto
│               └── CourseList
│                   └── CourseItem[]
```

同一時間只能顯示一組課程詳細內容。

三個 TopicTab 必須始終存在於同一個索引區域。

不得將照片插入三個 TopicTab 之間。

不得讓選取狀態改變 TopicTab 的排列順序。

---

## 6. 響應式版面

優先採用 CSS Container Queries，以元件本身可用寬度決定排版，而非只判斷瀏覽器 viewport。

如果現有網站框架不適合容器查詢，允許使用等效方式，但必須通過狹窄容器測試。

以下 W 代表課程區塊外層容器的可用寬度。

### 6.1 大型桌機：W ≥ 1000px

```yaml
section:
  max_width: 1200px
  margin_inline: auto
  padding_inline: 32px
  padding_block: 80px

heading:
  margin_bottom: 32px

layout:
  display: grid
  columns: "minmax(0, 0.85fr) minmax(0, 1.15fr)"
  gap: 32px
  align_items: start

index:
  direction: vertical
  gap: 12px

tab:
  min_height: 96px
  padding_inline: 20px
  padding_block: 20px

panel:
  width: 100%
  border_radius: 16px
  image_aspect_ratio: "16:9"
  content_padding: 24px
```

索引與展示區頂端必須對齊。

左側索引不需要為了對齊右側展示區而強制拉伸高度。

超寬螢幕仍維持最大內容寬度，不任意擴展照片。

### 6.2 中型容器：W 760–999px

維持左側索引與右側展示區。

```yaml
section:
  padding_inline: 24px
  padding_block: 64px

heading:
  margin_bottom: 28px

layout:
  columns: "minmax(0, 0.9fr) minmax(0, 1.1fr)"
  gap: 20px

index:
  gap: 10px

tab:
  min_height: 88px
  padding_inline: 16px
  padding_block: 16px

panel:
  content_padding: 20px
```

允許主題自然換行。

若內容容器不足以容納兩欄，必須改成單欄，而不是強制縮小文字。

### 6.3 窄型容器：W 480–759px

改為單欄。

排列順序固定為大標題、三個索引項目、詳細展示區。

```yaml
section:
  padding_inline: 20px
  padding_block: 48px

heading:
  margin_bottom: 24px

layout:
  display: grid
  columns: "minmax(0, 1fr)"
  gap: 20px

index:
  gap: 10px

tab:
  min_height: 76px
  padding_inline: 16px
  padding_block: 12px

panel:
  content_padding: 20px
  image_aspect_ratio: "16:9"
```

### 6.4 手機：W 320–479px

```yaml
section:
  padding_inline: 16px
  padding_block: 40px

heading:
  font_size: 28px
  margin_bottom: 20px

index:
  display: flex
  direction: column
  gap: 10px

tab:
  min_height: 76px
  padding_inline: 14px
  padding_block: 12px
  icon_size: 26px
  chevron_size: 18px
  internal_gap: 12px

layout:
  gap: 16px

panel:
  border_radius: 12px
  content_padding: 16px
  image_aspect_ratio: "16:9"
```

手機排版必須符合以下要求：

- 三個索引項目位於任何照片之前。
- 從大標題頂端到第三個索引底端，在 390px 寬度及預設字體大小下，目標不超過 330px。
- 不得為達到高度目標而截斷文字或降低可讀性。
- 不需要水平捲動。
- 不使用橫向滑動分頁。
- 不使用漢堡選單隱藏主題。
- 不因切換主題而改變索引區域高度。
- 不因切換主題而自動捲動頁面。

### 6.5 320px 以下及放大閱讀

允許版面自然向下延伸。

不得設定整個元件的最小寬度為 320px。

文字放大或瀏覽器縮放時，可改用單欄及更高的索引項目。

可讀性優先於固定高度及視覺對稱。

---

## 7. TopicTab 詳細規格

### 7.1 內部構圖

每一個 TopicTab 由三個水平排列區域構成：

1. 固定尺寸的語意圖示。
2. 可彈性換行的完整主題名稱。
3. 固定尺寸的方向指示符。

### 7.2 圖示

```yaml
icons:
  library: Lucide or existing equivalent
  stroke_width: 1.8
  desktop_size: 28px
  mobile_size: 26px
  experience: briefcase-business
  innovation: network
  skills: presentation
```

### 7.3 點擊範圍

整個 TopicTab 都必須可點擊，使用真正的 `button` 元素。

### 7.4 狀態設計

| State | Background | Text | Icon |
|---|---|---|---|
| Default | #F0F4F7 | #123A60 | #194C7E |
| Hover | #E3EDF4 | #123A60 | #194C7E |
| Active | #123A60 | #FFFFFF | #9ED9E5 |
| Active hover | #123A60 | #FFFFFF | #9ED9E5 |
| Pressed | 對應背景略微加深 | 保持對比 | 保持對比 |
| Focus visible | 保留原狀態 | 保留原狀態 | 保留原狀態 |

### 7.5 Chevron

- 未選取：低強調度的右向 chevron。
- 已選取：高對比右向 chevron。
- 手機可將 chevron 統一指向下方，暗示共用內容位於索引之下。

---

## 8. DetailRegion 詳細展示區

照片與課程清單視為同一個內容單元，位於統一外框圓角內（桌機 16px，手機 12px），不設內部捲動區域，切換時透過預留圖片比例與合理的清單最小高度降低版面位移。

---

## 9. 完整互動行為 & 10. 動態設計

```yaml
initial_state:
  active_id: experience
  focused_id: null
  is_visible: false
  initialized: true

motion:
  hover_duration: 140ms
  selection_duration: 160ms
  image_enter_duration: 180ms
  course_enter_duration: 140ms
  easing: "cubic-bezier(0.2, 0, 0, 1)"
  max_content_translation: 3px
  autoplay: false
  looping: false
```

- Hover 不切換內容，僅精確指標裝置生效。
- 重複點擊已選取主題為 No-op。
- 快速連續切換以最後一次選取優先，無競態與殘留狀態。
- 視窗縮放保留 `activeId` 與焦點；支援 `prefers-reduced-motion: reduce`。

---

## 11–13. 攝影與圖片工程規格

- 16:9 比例，響應式尺寸與格式（AVIF / WebP / JPEG），預先保留長寬比，建立 focal point 與 `is-fallback` 載入失敗救援畫面。
- `permission_verified` 預設 `false` 直至人工確認。

---

## 14–16. 無障礙、程式架構與效能

- Manual Activation Tabs（WAI-ARIA APG）：`role="tablist"` (`aria-orientation="vertical"`)、`role="tab"`、`role="tabpanel"`、`ArrowUp` / `ArrowDown` / `Home` / `End` 僅移動焦點（roving tabindex），`Enter` / `Space` 才啟動。
- `:focus-visible` `2px` 外框、`3px` offset、不被父容器裁切。
- WCAG 2.2 AA 對比度要求（一般文字 ≥ 4.5:1，大字與重要操作 UI ≥ 3:1）。
- 無 JavaScript 時保留全部群組、照片與課程可讀結構。

---

## 17–21. 驗收矩陣、截圖審視與完成定義

- 19 個 viewport 寬度 × 3 主題 × Chromium / Firefox / WebKit 自動化驗收。
- 8 張桌機／平板／手機／小螢幕實機渲染截圖審視。
- 真人 10 秒鐘理解測試於尚未執行前須獨立標註為 `human_validation_pending`。
