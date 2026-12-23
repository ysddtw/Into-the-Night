# 應聲倒地 On the Floor | 冬夜

正式網址為 https://ysddtw.github.io/Into-the-Night/ 。單曲頁保留 11 個作品與購買連結，手機版在封面與直排歌名下方顯示單行說明。

## 預覽和部署

- 根目錄的 `index.html` 為單檔離線預覽，圖片已內嵌。
- `Into-the-Night-Pages.zip` 是獨立的靜態發布包。解壓後的 `index.html`、`img/`、`logo.jpg`、`favicon.ico`、`robots.txt` 和 `.nojekyll` 屬於同一個發布根目錄，不需安裝 Node 或編譯。推送到 main 分支時，GitHub Actions 會執行 Nuxt 靜態建置，並將結果發布到 gh-pages 分支。
- `site.mjs` 是 Nuxt、預覽檔和靜態發布包共用的網站資訊。網址可使用環境變數 `NUXT_PUBLIC_SITE_URL` 調整。
- `public/logo.jpg` 沿用《耳東有爾》EP 的團徽，作為分頁圖示和社群預覽圖。備用 `favicon.ico` 也使用相同團徽。
- `public/img/title.png` 是主視覺的直排歌名標準字。下方說明使用一般文字，手機版維持單行。
- `app/platforms.json` 控制平台名稱、網址和圖示。平台圖檔保留 EP 的原始命名及大小寫。

## 開發指令

建議使用 Node.js 22.13 以上或 24 LTS。依賴版本由 package-lock.json 鎖定。

| 指令 | 用途 |
| --- | --- |
| `npm ci` | 安裝相依套件 |
| `npm run dev` | 啟動 Nuxt 開發環境 |
| `npm run preview:html` | 重建獨立預覽 |
| `npm run build:pages` | 將 Vue 範本及素材輸出至 pages 目錄 |
| `npm run generate` | 使用 Nuxt 產生完整靜態站 |

靜態發布包以 Vue 伺服器端渲染輸出 HTML。更新範本、素材或連結後請重建，避免使用舊預覽。
