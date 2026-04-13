---
description: 每日自動生成 3 篇專為 Atisamani (繁中) 或 Pulse & Co (英文) 設計的高端時尚文章。
---

# 執行指令 (Command)
- `/generate-atis-post`: 啟動 Atisamani (機能服飾) 寫稿流程。
- `/generate-pulse-post`: 啟動 Pulse & Co (飾品) 寫稿流程。

# 執行規則 (Execution Protocol)
當啟動指令時，請務必先讀取以下規則：

## 1. 讀取核心規則 (Common Rules)
- `d:\artis.com\auto-post\.agents\rules\common\00_director.md`
- `d:\artis.com\auto-post\.agents\rules\common\01_seo.md`
- `d:\artis.com\auto-post\.agents\rules\common\02_journalist.md`
- `d:\artis.com\auto-post\.agents\rules\common\03_photographer.md`

## 2. 讀取品牌私有規則 (Private Rules)
依據指令選擇對應資料夾：
- **Atisamani**: `.agents/rules/atisamani/`
- **Pulse & Co**: `.agents/rules/pulse-co/`

# 執行流程 (Pipeline)
1. **Step 0: Orchestration**: 提取 NotebookLM 來源，根據 [PRIVATE] 品牌風格挑選 3 個主題。
2. **Step 1: SEO Strategy**: 生成符合語音實體與品牌語言的 JSON。
3. **Step 2: Editorial Writing**: 撰寫 1,300 漢字 (Atis) 或 900 英文單詞 (Pulse) 的深度報導。
4. **Step 3: Quality Gate**: 審查事實密度與品牌一致性。
5. **Step 4: Visual Direction**: 生成 3 張唯一且不重複的 DALL-E 3 攝影指令。
6. **Step 5: Sign-off & Publish**: 生成 WordPress HTML 並通過 REST API 上傳草稿。
