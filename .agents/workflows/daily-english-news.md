---
description: 每天依照 NotebookLM 當日來源，自動生成 3 篇具備「都會生存」風格的深度時尚文章。---

1.Command: /generate-atis-post
Activation: 當我輸入此指令時，請按順序執行以下 Agents。

2. 執行順序 (Execution Pipeline)
Step 0: Planning & Orchestration (00_agency_director.md)
Input: NotebookLM 提供的當日來源摘要。
Action: 從來源中挑選 3 個具備品牌深度的獨立主題，分別為其設定導向。
Output: 3 份獨立的執行簡報（The Briefs）。
接下來的 Step 1 至 Step 6 將針對這 3 個主題獨立執行一次運算，最終產出 3 篇文章。

Step 1: SEO Strategy (01_seo_specialist.md)
Input: 執行簡報與 NotebookLM 原始來源。
Action: 進行實體 SEO 分析 (Entity-Based SEO)，產出 JSON 格式數據。
Output: 語義索引 JSON (focus_keyword, seo_entities, meta_description)。

Step 2: Editorial Writing (02_journalist.md)
Input: 接收 Step 1 的 JSON。
Action: 按照敘事弧線 (Narrative Arc) 撰寫 922 字以上深度報導。
Output: 文章各部分內容 JSON (intro, h2_titles, content_p2 等)。

Step 3: Quality Assurance Gate (00_agency_director.md)
Input: 接收 Step 2 的內容 JSON。
Action: 進行 Reality Check。審核事實密度、品牌一致性，剔除 AI 冗贅詞。
Output: 批准發布 (Approved) 或修改建議 (Revision Memo)。

Step 4: Visual Direction (03_photographer.md)
Input: 接收批准後的內容描述。
Action: 生成故事板對齊 (Visual Storyboarding) 的實拍質感 DALL-E 3 指令。
Output: 替換完圖片網址的最終 HTML。

Step 5: Final Verification (00_agency_director.md)
Input: 最終 HTML 與圖片。
Action: 進行視覺與文字的最終核對，確認整體「都會生存」風格達成度。
Output: Final Sign-off。

Step 6: WordPress Draft Publisher
Input: Final Signed-off HTML。
Action: 讀取 `.env` 並使用 REST API 建立草稿。
Output: 提供預覽與編輯連結。

3. 環境與前置設定要求 (Environment & Setup Requirements)
- WordPress 需開啟對應的 Rank Math 欄位 `show_in_rest` 權限。
- 登入與驗證資訊：將自動從根目錄的 `.env` 檔讀取 `WP_USERNAME` 及 `WP_APP_PASSWORD`。
- WordPress REST API Posts Endpoint: `[WP_SITE_URL]/wp-json/wp/v2/posts`