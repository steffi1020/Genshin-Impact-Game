# 原神同人：提瓦特心動紀事

**Teyvat: Chronicles of the Heart · 蒙德篇 · V0.1.0**

非官方、非營利的英語學習視覺小說。玩家從琴的辦公室出發，加入調查小隊，成為阿貝多的研究助手。英文對話、中文意向選擇與英文造句融入研究室、圖書館、雪山及正式任職考核。依阿貝多好感與遊戲內英文學習表現，可進入四種結局。

## Portfolio｜技術摘要

- **Modular web application:** HTML/CSS/JavaScript; independent modules for narrative, learning, state, save data and UI.
- **Data-driven interaction:** structured story nodes, question bank, affection/learning score logic and four endings.
- **Client-side persistence:** three manual save slots, autosave, achievements, learning records and CSV export using browser storage.
- **Quality assurance:** Node.js built-in test runner, GitHub Actions workflow, and checks for branching, scoring, save data and asset paths.
- **Deployment:** static website architecture, with no server-side model inference or paid API required.

本作為非官方英語學習課程作品，適合展示前端互動、資料結構、模組化開發與測試。原始碼 repository 目前為私人；公開展示仍須確認素材授權。

## 遊玩方式

直接雙擊 `index.html` 即可開啟，不需要安裝 Node.js、npm 或啟動後端。若瀏覽器對 `file://` 儲存有限制，請改用本機靜態伺服器開啟；不同來源的 localStorage 不會自動同步。

- 點擊對話框、按空白鍵或 Enter 推進；按 Esc 返回主選單。
- 劇情選項先選中文意思，再依序點擊英文單字。已選單字可點擊取消。
- 句子排序、單字、文法、閱讀、情境與聽力題都與劇情相關。點擊英文對話中的單字可查本地詞典及聽發音。
- AUTO 自動播放一般對話；SKIP 略過一般對話，必要題目無法跳過。
- SAVE/LOAD 管理三個手動存檔；另有一個自動存檔。LOG 顯示對話歷史。
- 主選單可查看回憶、成就與學習日誌；錯題可複習並匯出 CSV。
- 設定包含背景音樂、語音、速度、翻譯、減少動畫及全螢幕。背景音樂在首次點擊後嘗試播放；瀏覽器若不支援 TTS 會顯示提示。

## 專案架構

只有一個 HTML 入口。`data/` 放角色、設定、劇情、題庫及結局資料；`js/` 放狀態、學習、存檔、音訊、成就、介面與控制邏輯；`css/` 放樣式；`assets/` 放使用者提供的素材。普通腳本標籤按順序載入，不使用本地 JSON fetch 或 ES module，適用於 `file://` 與靜態託管。詳見 [ARCHITECTURE.md](ARCHITECTURE.md) 與 [GDD.md](GDD.md)。

好感度由劇情選項決定，英文答錯不扣好感。英文能力是**遊戲內學習表現分數**，不是語言能力認證。首次答對獲分最多；使用提示或重試得分較低，同一題只計分一次。門檻與分數都在 `data/settings.js`。只有完成主線正式考核後才判定結局。

## 測試

安裝 Node.js 的開發者可執行：

```sh
node --test tests/*.test.cjs
```

測試檢查素材路徑、節點與題目 ID、造句正規化與重複單字、分數與四結局、三格存檔與損毀資料、CG/成就持久化、CSV 轉義等。玩家不需要 Node.js。GitHub Actions 會在 push 或 pull request 時執行同樣測試。

## 靜態部署

GitHub Pages：將整個專案推送到 Repository，於 Settings → Pages 選擇從分支根目錄部署。Render Static Site：連接 Repository，Build Command 留空，Publish Directory 設為 `.`。素材、`index.html`、`data/`、`js/`、`css/` 必須一起上傳。部署前先完成素材授權檢查。目前已建立私人 GitHub repository；本次文件整理未重新驗證外部部署的即時可用性。

## 素材與聲明

本作是非官方、非營利的同人英語學習作品，不代表《原神》官方。世界觀、角色及現有《原神》相關素材之權利屬原權利人。劇情為同人創作，不代表官方故事。使用者提供的素材，其個別作者、來源與授權狀態待補充。非營利與標註來源不等同取得公開發布授權。詳見 [ASSET_CREDITS.md](ASSET_CREDITS.md)。
