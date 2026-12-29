# 開發進度

## 目前階段

- [x] Phase 0：檢查空白專案與 41 個既有素材檔，原樣複製至可寫工作區；建立核心文件及來源聲明。
- [x] Phase 1：單一 HTML 入口、動態主選單、場景與立繪、逐字對話、背景音樂、遊戲狀態。
- [x] Phase 2：中文意向選項、英文句子排序、詞典與 TTS、五種其他題型、作答紀錄及雙數值。
- [x] Phase 3：從琴的辦公室到正式考核的阿貝多主線，以及四象限結局。其他部門顯示敬請期待。
- [x] Phase 4：三個手動存檔與自動存檔、CG 回憶、成就、學習日誌、錯題複習、CSV 匯出及設定。
- [x] Phase 5：響應式畫面、減少動畫、Node 內建測試及 README。

## 已知問題與下一步

遊戲程式與文件已同步至桌面 `Genshin-Impact-Game` 原專案，現有 `assets/` 完全未覆蓋。工作區的 41 個素材檔與來源 SHA-256 均相同。背景改用入口相對路徑直接寫入各畫面樣式；選單為 `mondstadt.png`，序章為 `jean_office.png`，後續依劇情切換。兩處專案執行 `node --test tests/*.test.cjs` 均 10 項通過，含背景路徑、四條完整劇情路徑與普通腳本初始化；所有 JavaScript 經 `node --check` 通過。瀏覽器 UI 測試未完成：自動化瀏覽器依安全政策拒絕開啟 `file://`，禁止以其他瀏覽器途徑繞過，因此雙擊開啟與正式網站環境仍需人工驗收。下一步請人工開啟桌面 `index.html` 確認主畫面和劇情背景、音訊與實際遊玩時間；部署前需確認素材公開發布授權。

本次新增/修改：`index.html`、`css/main.css`、`data/`、`js/`、`tests/game.test.cjs`、`.github/workflows/test.yml`、`.gitignore`、`AGENTS.md`、`GDD.md`、`ARCHITECTURE.md`、`ASSET_CREDITS.md`、`ROADMAP.md`、`README.md`；`assets/` 由桌面原始目錄原樣複製。

## GitHub 準備

- [x] 檢查桌面專案的 Git：原有 `master` 與其他專案的 `origin`，已保留舊歷史。
- [x] 檢查 `.gitignore`、敏感資訊與暫存檔，必要的 HTML、CSS、JavaScript、圖片與音樂均未排除。
- [x] 在桌面專案建立獨立的 `main` 根提交，包含 65 個目前檔案。
- [x] 連接 GitHub 帳戶 `steffi1020`；本機 `origin` 已準備指向該帳戶預定的新 Repository，舊遠端改名保留為 `legacy-origin`。
- [x] 建立私人 `steffi1020/Genshin-Impact-Game` Repository，推送 `main`。GitHub 遠端目錄確認 65 個檔案（其中素材 41 個），入口、樣式、腳本、背景音樂與三張結局 CG 均存在；本機與遠端提交一致。未部署網站。公開部署前仍須完成素材授權檢查。

## 求職作品集整理（2026-12-30）

- 補充 README 技術摘要，更新遠端 repository 已建立的狀態。
- 本次僅修改文件，未變更程式、素材及 repository 可見性；未重新執行既有功能測試或驗證外部部署。素材公開權限仍待確認。
