// 版本專屬的文字設定。
// 要做新的 On the Rocks 版本時，只需要改這個檔案 + src/data/cards.js。

export const siteConfig = {
  // localStorage 的 key（不同版本請用不同名稱，避免互相覆蓋進度）
  storageKey: 'cotr-state-v1',

  // 瀏覽器分頁標題
  pageTitle: '事業 On the Rocks',

  // 首頁
  eyebrow: 'Career, Straight Up',
  titleLines: ['事業', 'On the Rocks'],
  homeCopy: [
    '54 張，3 分鐘。',
    '不准想太久，不准回頭，不准裝成熟。',
    '請憑第一直覺選：這是你在事業裡想留下的，還是可以放掉的？',
  ],

  // Top 3 具體化頁的提問
  detailQuestion: '對你來說，具體要怎麼做 / 看到什麼，才算符合這個價值？',

  // 最終結果頁底部提示
  finalNote: '請截圖這一頁，現場出示給 Heidi。',
}
