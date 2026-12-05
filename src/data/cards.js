// 事業 On the Rocks 卡牌資料（草稿，待調整）
// id: 唯一識別碼
// category: 六大類之一 — 使命意義 / 能力成長 / 工作型態 / 合作關係 / 回報條件 / 影響聲望
// card_name: 顯示在卡面上的價值描述
//
// 要修改卡牌，直接改下面的文字即可；總數維持 54 張（每類 9 張）最符合「54 張，3 分鐘」的文案。

export const CATEGORIES = [
  '使命意義',
  '能力成長',
  '工作型態',
  '合作關係',
  '回報條件',
  '影響聲望',
]

export const cards = [
  // 使命意義
  { id: 'C001', category: '使命意義', card_name: '做的事對社會有正面影響' },
  { id: 'C002', category: '使命意義', card_name: '事業與我的核心價值一致' },
  { id: 'C003', category: '使命意義', card_name: '每天做的事讓我有意義感' },
  { id: 'C004', category: '使命意義', card_name: '能幫助別人解決真實的問題' },
  { id: 'C005', category: '使命意義', card_name: '做自己真心相信的產品 / 服務' },
  { id: 'C006', category: '使命意義', card_name: '能留下代表作或長久的成果' },
  { id: 'C007', category: '使命意義', card_name: '有清楚的使命與願景' },
  { id: 'C008', category: '使命意義', card_name: '不為了賺錢而違背良心' },
  { id: 'C009', category: '使命意義', card_name: '能在工作裡活出真實的自己' },

  // 能力成長
  { id: 'C010', category: '能力成長', card_name: '持續學習、不斷精進專業' },
  { id: 'C011', category: '能力成長', card_name: '有機會挑戰自己的極限' },
  { id: 'C012', category: '能力成長', card_name: '有導師或前輩願意帶我' },
  { id: 'C013', category: '能力成長', card_name: '累積別人拿不走的專業能力' },
  { id: 'C014', category: '能力成長', card_name: '犯錯了也有空間修正與成長' },
  { id: 'C015', category: '能力成長', card_name: '能跨領域嘗試、發展第二專長' },
  { id: 'C016', category: '能力成長', card_name: '能得到具體的回饋與指導' },
  { id: 'C017', category: '能力成長', card_name: '看得見自己一年前後的進步' },
  { id: 'C018', category: '能力成長', card_name: '有時間充電與反思' },

  // 工作型態
  { id: 'C019', category: '工作型態', card_name: '時間彈性、能自己安排' },
  { id: 'C020', category: '工作型態', card_name: '可以遠端、在喜歡的地方工作' },
  { id: 'C021', category: '工作型態', card_name: '工作與生活能夠平衡' },
  { id: 'C022', category: '工作型態', card_name: '做自己有熱情的工作內容' },
  { id: 'C023', category: '工作型態', card_name: '工作內容多元、不單調' },
  { id: 'C024', category: '工作型態', card_name: '自己當老闆、自己做決定' },
  { id: 'C025', category: '工作型態', card_name: '穩定、可預期的工作節奏' },
  { id: 'C026', category: '工作型態', card_name: '壓力在可承受的範圍內' },
  { id: 'C027', category: '工作型態', card_name: '有足夠的休息與假期' },

  // 合作關係
  { id: 'C028', category: '合作關係', card_name: '夥伴之間互信、坦誠溝通' },
  { id: 'C029', category: '合作關係', card_name: '團隊氛圍好、同事像朋友' },
  { id: 'C030', category: '合作關係', card_name: '主管或合夥人值得尊敬' },
  { id: 'C031', category: '合作關係', card_name: '意見被聽見、被尊重' },
  { id: 'C032', category: '合作關係', card_name: '衝突時能理性討論、不甩鍋' },
  { id: 'C033', category: '合作關係', card_name: '夥伴的價值觀與我相近' },
  { id: 'C034', category: '合作關係', card_name: '能與優秀的人一起共事' },
  { id: 'C035', category: '合作關係', card_name: '分工清楚、各自負責' },
  { id: 'C036', category: '合作關係', card_name: '願意互相支援、一起扛責任' },

  // 回報條件
  { id: 'C037', category: '回報條件', card_name: '收入穩定、足以安心生活' },
  { id: 'C038', category: '回報條件', card_name: '高收入、高報酬' },
  { id: 'C039', category: '回報條件', card_name: '有股權 / 分紅 / 長期收益' },
  { id: 'C040', category: '回報條件', card_name: '福利與保障完整' },
  { id: 'C041', category: '回報條件', card_name: '努力能被看見、被公平回報' },
  { id: 'C042', category: '回報條件', card_name: '能累積資產、達到財務自由' },
  { id: 'C043', category: '回報條件', card_name: '薪資透明、升遷制度明確' },
  { id: 'C044', category: '回報條件', card_name: '有退路與安全感' },
  { id: 'C045', category: '回報條件', card_name: '有機會讓收益放大數倍' },

  // 影響聲望
  { id: 'C046', category: '影響聲望', card_name: '在業界有名聲與口碑' },
  { id: 'C047', category: '影響聲望', card_name: '擁有決策權與話語權' },
  { id: 'C048', category: '影響聲望', card_name: '被家人朋友認可與肯定' },
  { id: 'C049', category: '影響聲望', card_name: '有頭銜與社會地位' },
  { id: 'C050', category: '影響聲望', card_name: '能影響很多人' },
  { id: 'C051', category: '影響聲望', card_name: '建立自己的個人品牌' },
  { id: 'C052', category: '影響聲望', card_name: '擁有人脈與資源網絡' },
  { id: 'C053', category: '影響聲望', card_name: '讓自己的名字被記住' },
  { id: 'C054', category: '影響聲望', card_name: '能成為別人的榜樣' },
]
