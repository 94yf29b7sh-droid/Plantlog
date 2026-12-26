# 植物照護（plantlog）

照顧完按一下，記錄澆水、換水、施肥、整理、秤重的時間。iPhone／Android 加到主畫面使用。

## 網址
- App：`https://94yf29b7sh-droid.github.io/Plantlog/plantlog/`
- 照片頁：`https://94yf29b7sh-droid.github.io/Plantlog/plantlog/photos/`
- repo 最外層的 `index.html` 只會跳轉到 App，不要放程式。

## 檔案
- `index.html`：整個 App（畫面、提醒規則、同步）
- `sw.js`：離線快取。每次改版把第一行的 `plantlog-vN` 加 1，手機回到 App 時會自己載入新版
- `photos/`：植物照片頁

## 資料放在哪
- **Google 試算表「植物照護記錄」**：植物、紀錄、照片清單。透過 Apps Script 網頁應用程式同步，兩支手機共用
- **每支手機本機**：試算表的一份副本，加上還沒上傳的修改（離線也能記）
- 改程式不會動到資料；會改到資料的只有同步和匯入

## 匯入
- **匯入植物設定**：只更新名稱、天數、肥料、備註等設定，紀錄完全不動。平常改設定用這個
- **整份還原備份**：植物和紀錄全部換成備份檔，試算表也一起換掉。只在資料壞掉時用

## 提醒規則
低溫門檻、多肉澆水規則都在 `index.html` 裡，**用植物名稱判斷**（`COLD_RULES`、`SUCC_RULES`）。
新植物如果名稱對不到：室外植物不會有低溫提醒、多肉會套用玉露的規則，要把名稱加進規則裡。
