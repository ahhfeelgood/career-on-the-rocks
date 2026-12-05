# 事業 On the Rocks

一個手機優先的互動體驗網站：54 張卡牌、3 分鐘、第一直覺篩選出你在事業裡真正在乎的價值。不是表單，是一張一張出現的卡牌體驗。

## 體驗流程

1. **首頁**：說明規則，按 GO 開始。
2. **Round 1**：54 張卡一次一張，直覺選「留下」或「放掉」，不能回頭。
3. **Round 1 結果**：顯示留下的卡牌清單（唯讀）。
4. **Round 2**：從留下的卡牌中，反覆勾選出 Top 10（上限 10 張）。
5. **Top 10 觀照頁**：清單 + 六大類統計。
6. **Round 3**：從 Top 10 中，反覆勾選出 Top 3（上限 3 張）。
7. **Top 3 具體化**：針對每張 Top 3，填寫「另一半具體要怎麼做」。
8. **最終結果頁**：Top 3 + 具體化回答 + Top 10 清單 + 六大類統計，底部提示截圖出示。

所有作答狀態存在瀏覽器 `localStorage`，重新整理頁面不會遺失進度；最終結果頁有「重新開始」可清空重來。

## 專案結構

```
career-on-the-rocks/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx            # React 進入點
│   ├── App.jsx              # 畫面路由 / 狀態機（screen state machine）
│   ├── App.css              # 全站樣式（卡牌、按鈕、統計條等）
│   ├── index.css            # 全域重置 / 字體 / 色彩變數
│   ├── config.js            # 版本專屬文字（標題、首頁文案、具體化提問、結尾提示）
│   ├── data/
│   │   └── cards.js         # 54 張卡牌資料（id / category / card_name）
│   └── components/
│       ├── Home.jsx
│       ├── Round1.jsx
│       ├── Round1Result.jsx
│       ├── Round2.jsx
│       ├── Top10Result.jsx
│       ├── Round3.jsx
│       ├── Top3Detail.jsx
│       └── FinalResult.jsx
```

## 卡牌資料格式

`src/data/cards.js` 匯出 `cards`（陣列）與 `CATEGORIES`（六大類名稱）：

```js
export const cards = [
  { id: 'C001', category: '人生價值', card_name: '對生小孩有共識' },
  // ...
]
```

六大類為：使命意義 / 能力成長 / 工作型態 / 合作關係 / 回報條件 / 影響聲望。
若要更新卡牌內容，直接編輯這個檔案即可，所有畫面都是依這份資料動態渲染。

## 安裝與啟動

需要 Node.js（建議 v18 以上）。

```bash
# 安裝套件
npm install

# 啟動開發伺服器（預設 http://localhost:5173）
npm run dev

# 打包正式版
npm run build

# 預覽打包後的正式版
npm run preview
```

用手機測試：`npm run dev` 啟動後，確認手機和電腦在同一個 Wi-Fi，用電腦顯示的區網網址（例如 `http://192.168.x.x:5173`）在手機瀏覽器開啟即可。

## 製作其他版本

本專案的機制與畫面都與「愛情 On the Rocks」相同。要做新版本，只需修改：

- `src/config.js`：標題、首頁文案、Top 3 具體化提問、結尾提示、localStorage key
- `src/data/cards.js`：六大類與 54 張卡牌
