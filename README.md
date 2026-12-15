# 臺大社會創新社｜NTU Net Impact Club

**跨校組隊 × 業師指導 × 創業競賽**

與跨領域夥伴一起探索真實社會議題，運用創業思維與商業模式，創造社會影響力。

[官方網站](https://ntuniclub.github.io/) · [Instagram](https://www.instagram.com/ntu_net_impact/) · [Facebook](https://www.facebook.com/NTUNetImpact/) · [Threads](https://www.threads.com/@ntu_net_impact) · [Linktree](https://linktr.ee/ntuniclub)

## 關於我們

臺大社會創新社（NTUNI）是國際非營利組織 [Net Impact](https://www.netimpact.org/) 的臺大分會。我們連結不同校系與背景的學生，透過課程、工作坊、企業參訪、專案實作與跨界交流，探索社會及永續議題，培養解決真實問題的能力。

- **Connect｜連結**：認識跨校夥伴、社會企業創辦人、NGO 實務者及業師。
- **Learn｜學習**：透過設計思考、AI、簡報敘事與社群行銷等課程，建立實作能力。
- **Act｜行動**：將所學運用於專案、創業競賽及真實場域的挑戰。

## 官網導覽

| 頁面 | 內容 |
| --- | --- |
| [首頁](https://ntuniclub.github.io/#/) | 社團特色、學期課程、講者與合作夥伴、校友與幹部心得、社員學習回饋、歷屆社課問卷回饋及常見問題 |
| [社課規劃](https://ntuniclub.github.io/#/course) | 學期課程、主題分類與社課資訊 |
| [專案實作](https://ntuniclub.github.io/#/projects) | 社會創新專案的探索、共創與驗證方法 |
| [加入我們](https://ntuniclub.github.io/#/recruit) | 社員招募資訊與常見問題 |
| [關於我們](https://ntuniclub.github.io/#/about-us) | 社團理念、國際組織及聯絡方式 |
| [活動紀錄](https://ntuniclub.github.io/#/activities) | 社課、交流及活動剪影 |
| [學習資源](https://ntuniclub.github.io/#/resources) | 社會創新、永續及職涯探索資源 |

歷屆專案案例、完整活動紀錄、學習資源及現任幹部名單將隨社團資料整理持續更新。

## 2027 春季課程規劃

學期課程涵蓋三大方向，共 11 項課程與活動：

| 課程方向 | 內容 |
| --- | --- |
| 企業參訪、業師指導與創業實戰 | 社會企業實地參訪、業師專題指導、一日社會創新創業戰鬥營 |
| 社會創新、設計思考與跨校交流 | 社會創新創業入門、社會企業專題演講、設計思考工作坊、跨校創業發想交流 |
| AI、簡報與品牌行銷 | AI 融入創業實戰、迎新創意故事力、簡報與說故事、社群行銷與個人品牌 |

固定社課時間為每週三 19:00–21:00；特殊活動、講師及場地以[官方公告](https://www.instagram.com/ntu_net_impact/)為準。

## 網站開發與維護

本網站採用 HTML、CSS 與原生 JavaScript，使用雜湊路由（hash routing），由 GitHub Pages 提供靜態網站服務，不需要額外的前端建置流程。網站包含響應式版面、互動式課程索引、校友與幹部心得、社員學習回饋輪播、歷屆社課問卷回饋與行動裝置導覽。

### 專案結構

```text
.
├── index.html                         # 網站入口、路由、各頁內容及共用樣式
├── assets/                            # 社團照片、標誌及網站素材
├── components/
│   ├── HomeHero/                      # 首頁首屏
│   ├── InteractiveCurriculumIndex/    # 互動式學期課程
│   └── Testimonials/                  # 心得輪播與歷屆社課問卷回饋
└── docs/                              # 設計規格、素材清單與驗證報告
```

### 本機預覽

需安裝 Git 與 Python 3。

```bash
git clone https://github.com/ntuniclub/ntuniclub.github.io.git
cd ntuniclub.github.io
python3 -m http.server 8000
```

開啟 [http://localhost:8000](http://localhost:8000/) 即可預覽網站。

### 內容更新位置

| 更新項目 | 檔案 |
| --- | --- |
| 首頁首屏與主要行動按鈕 | [HomeHero.js](components/HomeHero/HomeHero.js) |
| 學期課程、分類、時間及圖片設定 | [curriculum.data.js](components/InteractiveCurriculumIndex/curriculum.data.js) |
| 校友、幹部與社員心得、歷屆社課問卷回饋及來源 | [Testimonials.js](components/Testimonials/Testimonials.js) |
| 社團介紹、招募、專案、FAQ 與社群連結 | [index.html](index.html) |
| 網站圖片與標誌 | [assets/](assets/) |

各元件的樣式存放於對應目錄。更新學期資訊時，請同步確認首頁首屏、課程頁及招募頁的日期與文案。

### 測試與部署

現有首頁首屏與課程索引測試使用 Python Playwright，涵蓋桌機、平板及手機尺寸，以及 Chromium、Firefox、WebKit 瀏覽器。

```bash
python3 -m pip install playwright
python3 -m playwright install
NTUNI_HERO_SCREENSHOT_DIR=/tmp/ntuni-hero python3 components/HomeHero/home-hero.test.py
NTUNI_SCREENSHOT_DIR=/tmp/ntuni-curriculum python3 components/InteractiveCurriculumIndex/curriculum.test.py
```

相關設計及驗證文件：

- [學期課程設計規格](docs/curriculum-design-spec.md)
- [學期課程圖片清單](docs/curriculum-photo-manifest.json)
- [學期課程驗證報告](docs/curriculum-validation-report.md)
- [首頁首屏驗證報告](docs/home-hero-validation-report.md)

發布來源為 `main` 分支根目錄；更新後請檢查 GitHub Pages 部署狀態及正式網站，並確認各裝置版面、導覽、圖片、課程切換與外部連結正常。

## 素材與授權

網站中的社團照片、心得、合作夥伴標誌及第三方素材，各自適用其權利歸屬與授權條件。公開原始碼不代表所有內容均可自由重製或再散布。新增素材時，請確認來源、使用許可及必要的署名，並保留原始資料連結。

## 聯絡我們

- 電子郵件：[NTUNIclub@gmail.com](mailto:NTUNIclub@gmail.com)
- Instagram：[@ntu_net_impact](https://www.instagram.com/ntu_net_impact/)
- Facebook：[臺大社會創新社](https://www.facebook.com/NTUNetImpact/)
- Threads：[@ntu_net_impact](https://www.threads.com/@ntu_net_impact)
- 其他連結：[Linktree](https://linktr.ee/ntuniclub)

---

NTU Net Impact Club · Connect, Learn, Act
