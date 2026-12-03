# 架構

`index.html` 依序載入 `data/` 與 `js/` 的普通腳本，支援雙擊開啟。`css/` 管理選單、遊戲及響應式視覺。`data/story/` 存劇情節點，`data/questions/` 存題目，`data/endings/` 存結局，`data/characters.js` 存角色與素材。`js/engine.js` 推進節點，`learning.js` 處理題目與評分，`state.js` 建立狀態，`save.js` 管存檔，`ui.js` 管 DOM，`app.js` 綁事件。

狀態包含 `version`, `playerName`, `team`, `route`, `nodeId`, `chapter`, `scene`, `affection`（按角色）, `english`, `choices`, `answers`, `pendingHints`, `pendingTokens`, `completed`, `minutesPlayed`。劇情節點以唯一 `id`，`type`（line/choice/question/ending）、`next`、`background`、`actors`、`chapter` 描述。選項的 `options` 各有中文 `label`、英文排序答案 `sentence`、`affection` 與回應。題目有唯一 `id`, `type`, `level`, `chapter`, `prompt`, `options`, `answer`, `explanation`, `words`。

手動存檔 3 格，加一格自動存檔，localStorage 內容含版本及完整狀態。CG、成就、設定獨立保存。判定只在終章 `ending` 節點執行。未來加角色時新增角色資料、劇情與題庫，並在部門選擇中啟用，現有引擎無需複製。若瀏覽器禁止儲存，遊戲仍可在本次頁面操作，但刷新即失去進度。
